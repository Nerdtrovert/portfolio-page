import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  createSystem,
  coreRead,
  coreWrite,
  resetSystem,
  modifiedOwner,
  sharedCores,
  memoryStale,
  checkInvariants,
} from './mesi.js';

describe('MESI snooping-bus state machine', () => {
  it('transitions I -> E on first cold read and keeps invariants valid', () => {
    const sys = createSystem(4, 0x1000);
    coreRead(sys, 0);
    assert.equal(sys.caches[0].state, 'E');
    assert.equal(sys.caches[0].value, 0);
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('transitions E -> S on second core read', () => {
    const sys = createSystem(4, 0x1000);
    coreRead(sys, 0);
    coreRead(sys, 1);
    assert.equal(sys.caches[0].state, 'S');
    assert.equal(sys.caches[1].state, 'S');
    assert.deepEqual(sharedCores(sys).map((c) => c.core), [0, 1]);
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('performs silent E -> M upgrade without bus traffic', () => {
    const sys = createSystem(4, 0x1000);
    coreRead(sys, 0);
    const logsBefore = sys.log.length;
    coreWrite(sys, 0, 42);
    assert.equal(sys.caches[0].state, 'M');
    assert.equal(sys.caches[0].value, 42);
    assert.equal(memoryStale(sys), true);
    assert.equal(modifiedOwner(sys), 0);
    assert.equal(sys.log.length, logsBefore + 1);
    assert.equal(sys.log[0].type, 'upgrade');
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('writes back M -> S on another core read and clears stale memory', () => {
    const sys = createSystem(4, 0x1000);
    coreWrite(sys, 2, 99);
    assert.equal(memoryStale(sys), true);
    coreRead(sys, 0);
    assert.equal(sys.memoryValue, 99);
    assert.equal(sys.caches[2].state, 'S');
    assert.equal(sys.caches[0].state, 'S');
    assert.equal(sys.caches[0].value, 99);
    assert.equal(memoryStale(sys), false);
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('invalidates all sharers on BusUpgr with accurate from-state logging', () => {
    const sys = createSystem(4, 0x1000);
    coreRead(sys, 0);
    coreRead(sys, 1);
    coreRead(sys, 2);
    coreWrite(sys, 1, 77);
    assert.equal(sys.caches[1].state, 'M');
    assert.equal(sys.caches[0].state, 'I');
    assert.equal(sys.caches[2].state, 'I');
    const snoopLogs = sys.log.filter((e) => e.detail.includes('BusUpgr snoop'));
    assert.equal(snoopLogs.length, 2);
    assert.ok(snoopLogs.every((e) => e.detail.includes('S → I')));
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('writes back M owner and invalidates it on remote BusRdX write miss', () => {
    const sys = createSystem(4, 0x1000);
    coreWrite(sys, 0, 55);
    coreWrite(sys, 3, 88);
    assert.equal(sys.memoryValue, 55);
    assert.equal(sys.caches[0].state, 'I');
    assert.equal(sys.caches[0].value, null);
    assert.equal(sys.caches[3].state, 'M');
    assert.equal(sys.caches[3].value, 88);
    const snoop = sys.log.find((e) => e.detail.includes('BusRdX snoop'));
    assert.ok(snoop?.detail.includes('M → I'));
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('resets all caches to Invalid and zeroes memory', () => {
    const sys = createSystem(4, 0x1000);
    coreWrite(sys, 0, 123);
    resetSystem(sys);
    assert.equal(sys.memoryValue, 0);
    assert.equal(sys.stepCount, 0);
    assert.ok(sys.caches.every((c) => c.state === 'I' && c.value === null));
    assert.equal(checkInvariants(sys).ok, true);
  });

  it('rejects out-of-range core indices', () => {
    const sys = createSystem(4, 0x1000);
    assert.throws(() => coreRead(sys, 4), RangeError);
    assert.throws(() => coreWrite(sys, -1, 10), RangeError);
  });

  it('detects injected SWMR invariant violation', () => {
    const sys = createSystem(4, 0x1000);
    coreWrite(sys, 0, 10);
    sys.caches[1] = { state: 'M', value: 20, address: 0x1000 };
    const result = checkInvariants(sys);
    assert.equal(result.ok, false);
    assert.ok(result.violations.length >= 1);
  });
});
