/* ==========================================================================
   MESI cache-coherence simulator — pure simulation logic, separated from UI.

   Models a snooping-bus system: N cores, each with a private cache line for
   a single tracked memory address. States: I (Invalid), S (Shared),
   E (Exclusive), M (Modified).

   Pure helper functions make it straightforward to unit-test with Node.
   No React, no DOM, no external side effects.
   ========================================================================== */

export const STATES = ['I', 'S', 'E', 'M'];

const DEFAULT_ADDRESS = 0x1000;

export function createSystem(numCores = 4, address = DEFAULT_ADDRESS) {
  return {
    numCores,
    address,
    memoryValue: 0,
    caches: Array.from({ length: numCores }, () => ({
      state: 'I',
      value: null,
      address: null,
    })),
    log: [],
    stepCount: 0,
  };
}

export function cloneSystem(sys) {
  return {
    numCores: sys.numCores,
    address: sys.address,
    memoryValue: sys.memoryValue,
    caches: sys.caches.map((c) => ({ ...c })),
    log: sys.log.map((e) => ({ ...e })),
    stepCount: sys.stepCount,
  };
}

function recordEvent(sys, type, core, detail) {
  sys.log.unshift({
    id: `${sys.stepCount}-${sys.log.length}`,
    type,
    core: core != null ? core : null,
    address: sys.address,
    detail,
    time: sys.stepCount,
  });
}

/* ------------------------------------------------------------------ */
/*  Snooped bus transactions (apply to every core except initiator)   */
/* ------------------------------------------------------------------ */

function snoopBusRd(sys, initiator) {
  let sharedFound = false;
  for (let i = 0; i < sys.numCores; i++) {
    if (i === initiator) continue;
    const c = sys.caches[i];
    if (c.address !== sys.address || c.state === 'I') continue;
    sharedFound = true;
    if (c.state === 'E') {
      c.state = 'S';
      recordEvent(sys, 'snoop', i, 'BusRd snoop: E → S (supplied clean data)');
    } else if (c.state === 'M') {
      sys.memoryValue = c.value;
      c.state = 'S';
      recordEvent(sys, 'snoop', i, `BusRd snoop: M → S (write-back ${c.value} to memory)`);
    } else if (c.state === 'S') {
      recordEvent(sys, 'snoop', i, 'BusRd snoop: S retained (sharer present)');
    }
  }
  return sharedFound;
}

function snoopBusRdX(sys, initiator) {
  for (let i = 0; i < sys.numCores; i++) {
    if (i === initiator) continue;
    const c = sys.caches[i];
    if (c.address !== sys.address || c.state === 'I') continue;
    const from = c.state;
    if (from === 'M') {
      sys.memoryValue = c.value;
      c.state = 'I';
      c.value = null;
      c.address = null;
      recordEvent(sys, 'snoop', i, `BusRdX snoop: M → I (write-back ${sys.memoryValue} + invalidated)`);
    } else {
      c.state = 'I';
      c.value = null;
      c.address = null;
      recordEvent(sys, 'snoop', i, `BusRdX snoop: ${from} → I (invalidated)`);
    }
  }
}

function snoopBusUpgr(sys, initiator) {
  for (let i = 0; i < sys.numCores; i++) {
    if (i === initiator) continue;
    const c = sys.caches[i];
    if (c.address !== sys.address || c.state === 'I') continue;
    const from = c.state;
    c.state = 'I';
    c.value = null;
    c.address = null;
    recordEvent(sys, 'snoop', i, `BusUpgr snoop: ${from} → I (invalidated)`);
  }
}

/* ------------------------------------------------------------------ */
/*  Public operations (validate core index and mutate a passed clone) */
/* ------------------------------------------------------------------ */

function assertValidCore(sys, coreIdx) {
  if (!Number.isInteger(coreIdx) || coreIdx < 0 || coreIdx >= sys.numCores) {
    throw new RangeError(`Invalid core index ${coreIdx} (expected 0..${sys.numCores - 1})`);
  }
}

export function coreRead(sys, coreIdx) {
  assertValidCore(sys, coreIdx);
  const c = sys.caches[coreIdx];
  const addr = sys.address;

  if (c.address === addr && c.state !== 'I') {
    recordEvent(sys, 'hit', coreIdx, `PrRd hit: state ${c.state} retained (value ${c.value})`);
    sys.stepCount += 1;
    return sys;
  }

  recordEvent(sys, 'bus', coreIdx, `BusRd issued for 0x${addr.toString(16).toUpperCase()}`);
  const sharedFound = snoopBusRd(sys, coreIdx);

  c.address = addr;
  c.value = sys.memoryValue;
  if (sharedFound) {
    c.state = 'S';
    recordEvent(sys, 'grant', coreIdx, `I → S (value ${c.value}, shared)`);
  } else {
    c.state = 'E';
    recordEvent(sys, 'grant', coreIdx, `I → E (value ${c.value}, exclusive from memory)`);
  }

  sys.stepCount += 1;
  return sys;
}

export function coreWrite(sys, coreIdx, value) {
  assertValidCore(sys, coreIdx);
  const numValue = Number.isFinite(Number(value)) ? Number(value) : 0;
  const c = sys.caches[coreIdx];
  const addr = sys.address;

  if (c.address === addr && c.state === 'M') {
    c.value = numValue;
    recordEvent(sys, 'hit', coreIdx, `PrWr hit: M retained, value → ${numValue}`);
    sys.stepCount += 1;
    return sys;
  }

  if (c.address === addr && c.state === 'E') {
    c.state = 'M';
    c.value = numValue;
    recordEvent(sys, 'upgrade', coreIdx, `PrWr silent upgrade: E → M (no bus traffic, value → ${numValue})`);
    sys.stepCount += 1;
    return sys;
  }

  if (c.address === addr && c.state === 'S') {
    recordEvent(sys, 'bus', coreIdx, 'BusUpgr issued (invalidating sharers)');
    snoopBusUpgr(sys, coreIdx);
    c.state = 'M';
    c.value = numValue;
    recordEvent(sys, 'grant', coreIdx, `S → M (exclusive ownership, value → ${numValue})`);
    sys.stepCount += 1;
    return sys;
  }

  recordEvent(sys, 'bus', coreIdx, `BusRdX issued for 0x${addr.toString(16).toUpperCase()}`);
  snoopBusRdX(sys, coreIdx);
  c.address = addr;
  c.state = 'M';
  c.value = numValue;
  recordEvent(sys, 'grant', coreIdx, `I → M (exclusive ownership, value → ${numValue})`);
  sys.stepCount += 1;
  return sys;
}

export function resetSystem(sys) {
  for (let i = 0; i < sys.numCores; i++) {
    sys.caches[i] = { state: 'I', value: null, address: null };
  }
  sys.memoryValue = 0;
  sys.log = [];
  sys.stepCount = 0;
  recordEvent(sys, 'reset', null, 'System reset: all caches invalidated, memory = 0');
  return sys;
}

/* ------------------------------------------------------------------ */
/*  Coherence invariants & derived view helpers                       */
/* ------------------------------------------------------------------ */

export function modifiedOwner(sys) {
  return sys.caches.findIndex((c) => c.state === 'M');
}

export function sharedCores(sys) {
  return sys.caches
    .map((c, i) => ({ core: i, ...c }))
    .filter((c) => c.state === 'S');
}

export function memoryStale(sys) {
  const m = modifiedOwner(sys);
  return m !== -1 && sys.caches[m].value !== sys.memoryValue;
}

export function checkInvariants(sys) {
  const violations = [];
  const valid = sys.caches
    .map((c, i) => ({ core: i, ...c }))
    .filter((c) => c.state !== 'I');
  const mCores = valid.filter((c) => c.state === 'M');
  const eCores = valid.filter((c) => c.state === 'E');
  const sCores = valid.filter((c) => c.state === 'S');

  if (mCores.length > 1) {
    violations.push(`Multiple Modified owners: ${mCores.map((c) => `Core ${c.core}`).join(', ')}`);
  }
  if (eCores.length > 1) {
    violations.push(`Multiple Exclusive owners: ${eCores.map((c) => `Core ${c.core}`).join(', ')}`);
  }
  if (mCores.length === 1 && valid.length > 1) {
    violations.push(`Modified Core ${mCores[0].core} coexists with another valid copy`);
  }
  if (eCores.length === 1 && valid.length > 1) {
    violations.push(`Exclusive Core ${eCores[0].core} coexists with another valid copy`);
  }
  for (const c of eCores) {
    if (c.value !== sys.memoryValue) {
      violations.push(`Exclusive Core ${c.core} (${c.value}) differs from memory (${sys.memoryValue})`);
    }
  }
  for (const c of sCores) {
    if (c.value !== sys.memoryValue) {
      violations.push(`Shared Core ${c.core} (${c.value}) differs from memory (${sys.memoryValue})`);
    }
  }
  sys.caches.forEach((c, i) => {
    if (c.state === 'I' && c.value !== null) {
      violations.push(`Invalid Core ${i} retains non-null value ${c.value}`);
    }
  });

  return { ok: violations.length === 0, violations };
}

export default {
  STATES,
  createSystem,
  cloneSystem,
  coreRead,
  coreWrite,
  resetSystem,
  modifiedOwner,
  sharedCores,
  memoryStale,
  checkInvariants,
};
