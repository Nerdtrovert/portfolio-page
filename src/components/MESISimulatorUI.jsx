/* ==========================================================================
   MESI simulator UI — backed by the real, unit-testable state machine in
   src/utils/mesi.js. Every control triggers a genuine coherence transition.
   ========================================================================== */

import { useState, useCallback } from 'react';
import {
  createSystem,
  cloneSystem,
  coreRead,
  coreWrite,
  resetSystem,
  modifiedOwner,
  sharedCores,
  memoryStale,
  checkInvariants,
} from '@/utils/mesi.js';
import { ResetSwitch, TestPad } from '@/components/ui/Switches.jsx';

const NUM_CORES = 4;
const ADDRESSES = [0x1000, 0x2000, 0x3000];

const STATE_LABEL = { I: 'Invalid', S: 'Shared', E: 'Exclusive', M: 'Modified' };
const STATE_COLOR = {
  I: 'var(--muted)',
  S: 'var(--secondary)',
  E: 'var(--green)',
  M: 'var(--red)',
};

export default function MESISimulatorUI() {
  const [address, setAddress] = useState(ADDRESSES[0]);
  const [sys, setSys] = useState(() => createSystem(NUM_CORES, ADDRESSES[0]));
  const [writeInputs, setWriteInputs] = useState(() => [10, 20, 30, 40]);
  const [logExpanded, setLogExpanded] = useState(true);
  const [error, setError] = useState(null);

  const handleAddressChange = useCallback((nextAddr) => {
    setAddress(nextAddr);
    setSys(createSystem(NUM_CORES, nextAddr));
    setError(null);
  }, []);

  const executeRead = useCallback((coreIdx) => {
    try {
      setSys((prev) => coreRead(cloneSystem(prev), coreIdx));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const executeWrite = useCallback(
    (coreIdx) => {
      try {
        const raw = writeInputs[coreIdx];
        const parsed = Number(raw);
        if (!Number.isFinite(parsed)) {
          setError(`Invalid write value for Core ${coreIdx}. Enter a finite number.`);
          return;
        }
        setSys((prev) => coreWrite(cloneSystem(prev), coreIdx, parsed));
        setError(null);
      } catch (err) {
        setError(err.message);
      }
    },
    [writeInputs]
  );

  const updateWriteInput = useCallback((coreIdx, val) => {
    setWriteInputs((prev) => prev.map((v, i) => (i === coreIdx ? val : v)));
  }, []);

  const reset = useCallback(() => {
    setSys((prev) => resetSystem(cloneSystem(prev)));
    setError(null);
  }, []);

  const addressKey = `0x${sys.address.toString(16).toUpperCase()}`;
  const owner = modifiedOwner(sys);
  const shared = sharedCores(sys);
  const stale = memoryStale(sys);
  const invariants = checkInvariants(sys);

  return (
    <div className="mesi-sim" aria-label="Educational MESI cache-coherence simulator">
      <div className="mesi-header">
        <h4>Interactive MESI Snooping-Bus Simulation</h4>
        <p className="mesi-note">
          Educational simulation across <strong>{NUM_CORES} cores</strong> tracking address{' '}
          <code>{addressKey}</code>. Every operation executes a real protocol transition in{' '}
          <code>src/utils/mesi.js</code>.
        </p>
      </div>

      {/* Controls */}
      <div className="mesi-controls">
        <div className="mesi-control-group">
          <label htmlFor="mesi-addr">Tracked line</label>
          <select
            id="mesi-addr"
            value={address}
            onChange={(e) => handleAddressChange(Number(e.target.value))}
          >
            {ADDRESSES.map((a) => (
              <option key={a} value={a}>0x{a.toString(16).toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div className="mesi-control-group">
          <span className="mesi-control-label">Main memory</span>
          <span className={`mesi-mem-value ${stale ? 'mesi-stale' : ''}`}>
            {sys.memoryValue}{stale ? ' (stale — dirty copy in cache)' : ' (current)'}
          </span>
        </div>

        <div className="mesi-control-group">
          <span className="mesi-control-label">Steps</span>
          <span className="mesi-mem-value">{sys.stepCount}</span>
        </div>

        <ResetSwitch label="RST" title="Reset simulator to all Invalid" onClick={reset} />
      </div>

      {error ? (
        <div className="mesi-error" role="alert">{error}</div>
      ) : null}

      {/* Core grid */}
      <div className="mesi-core-grid">
        {sys.caches.map((c, i) => {
          const isOwner = i === owner;
          return (
            <div key={i} className={`mesi-core state-${c.state.toLowerCase()} ${isOwner ? 'mesi-owner' : ''}`}>
              <div className="mesi-core-header">
                <span className="mesi-core-id">CORE {i}</span>
                <span className="mesi-state-badge" style={{ color: STATE_COLOR[c.state] }}>
                  {c.state} · {STATE_LABEL[c.state]}
                </span>
              </div>
              <div className="mesi-core-body">
                <div className="mesi-row">
                  <span className="mesi-row-label">Line</span>
                  <span className="mesi-row-value">
                    {c.address != null ? `0x${c.address.toString(16).toUpperCase()}` : '—'}
                  </span>
                </div>
                <div className="mesi-row">
                  <span className="mesi-row-label">Value</span>
                  <span className="mesi-row-value">{c.value != null ? c.value : '—'}</span>
                </div>
              </div>
              <div className="mesi-core-ops">
                <button type="button" className="mesi-op-btn" onClick={() => executeRead(i)}>
                  PrRd
                </button>
                <button type="button" className="mesi-op-btn mesi-op-write" onClick={() => executeWrite(i)}>
                  PrWr
                </button>
                <input
                  type="number"
                  className="mesi-write-value"
                  aria-label={`Write value for Core ${i}`}
                  value={writeInputs[i]}
                  onChange={(e) => updateWriteInput(i, e.target.value)}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Coherence status & invariants */}
      <div className="mesi-status">
        <div>
          <span className="mesi-status-label">Modified owner: </span>
          <span className="mesi-status-value">{owner === -1 ? 'none' : `Core ${owner}`}</span>
        </div>
        <div>
          <span className="mesi-status-label">Shared holders: </span>
          <span className="mesi-status-value">
            {shared.length === 0 ? 'none' : shared.map((s) => `Core ${s.core}`).join(', ')}
          </span>
        </div>
        <div>
          <span className={`mesi-status-label ${stale ? 'mesi-stale-label' : ''}`}>Memory: </span>
          <span className={`mesi-status-value ${stale ? 'mesi-stale' : ''}`}>
            {stale ? 'STALE' : 'COHERENT'}
          </span>
        </div>
        <div>
          <span className="mesi-status-label">Invariants: </span>
          <span className={`mesi-status-value ${invariants.ok ? 'mesi-ok' : 'mesi-stale'}`}>
            {invariants.ok ? 'PASS' : `FAIL (${invariants.violations.length})`}
          </span>
        </div>
      </div>

      {/* Event log */}
      <div className="mesi-log">
        <div className="mesi-log-header">
          <span>Bus transaction log ({sys.log.length})</span>
          <button
            type="button"
            className="mesi-log-toggle"
            onClick={() => setLogExpanded((e) => !e)}
          >
            {logExpanded ? 'Collapse' : 'Expand'}
          </button>
        </div>
        <div className={`mesi-log-entries ${!logExpanded ? 'mesi-log-collapsed' : ''}`} role="log" aria-live="polite">
          {sys.log.map((entry) => (
            <div key={entry.id} className={`mesi-log-entry log-${entry.type}`}>
              <span className="mesi-log-core">{entry.core != null ? `CORE ${entry.core}` : 'BUS'}</span>
              <span className="mesi-log-type">{entry.detail}</span>
            </div>
          ))}
          {sys.log.length === 0 && (
            <span className="mesi-log-empty">No bus transactions yet — click PrRd or PrWr on any core.</span>
          )}
        </div>
      </div>

      <span className="silkscreen-label">SIM-MESI-EDU</span>
      <TestPad id="TP_SIM" />
    </div>
  );
}
