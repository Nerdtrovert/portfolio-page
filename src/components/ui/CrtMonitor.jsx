import { useState, useEffect, useRef, useCallback } from 'react';
import { ResetSwitch, TestPad } from '@/components/ui/Switches.jsx';
import {
  WORKSTATION_MODES,
  WORKSTATION_PROJECTS,
  WORKSTATION_RESEARCH,
  WORKSTATION_SYSTEM,
} from '@/data/workstation.js';

/* --- Functional Vintage CRT Workstation (hero centerpiece).
   Modes: PROJECTS (directory), RESEARCH, SYSTEM.
   Supports mouse, touch scrolling, and keyboard navigation (Arrow Up/Down,
   Enter to inspect/open, Escape to return to directory) scoped to CRT focus.
   SRC button toggles between the workstation and the preserved portrait. --- */
const MONITOR_MODES = [
  { id: 'green', label: 'GREEN PHOSPHOR', className: 'mode-green', color: '#4ade80' },
  { id: 'amber', label: 'AMBER PHOSPHOR', className: 'mode-amber', color: '#fbbf24' },
  { id: 'bw', label: 'MONOCHROME', className: 'mode-bw', color: '#e2e8f0' },
  { id: 'color', label: 'COOL PHOSPHOR', className: 'mode-color', color: '#a5b4fc' },
];

export default function CrtMonitor({
  monitorImage,
  profileImage,
  onGlitch,
  darkMode,
  navigate,
  externalGlitch = false,
  className = 'oled-display cpu-socket',
}) {
  const [phosphorIdx, setPhosphorIdx] = useState(0);
  const [source, setSource] = useState('workstation'); // 'workstation' | 'portrait'
  const [booting, setBooting] = useState(true);
  const [glitch, setGlitch] = useState(false);

  const [wsMode, setWsMode] = useState('PROJECTS');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [detailEntry, setDetailEntry] = useState(null);

  const listRef = useRef(null);
  const itemRefs = useRef([]);

  const currentPhosphor = MONITOR_MODES[phosphorIdx] || MONITOR_MODES[0];
  const entries = wsMode === 'RESEARCH' ? WORKSTATION_RESEARCH : WORKSTATION_PROJECTS;

  const triggerBriefGlitch = useCallback(() => {
    setGlitch(true);
    setTimeout(() => setGlitch(false), 160);
  }, []);

  const cyclePhosphor = useCallback(() => {
    triggerBriefGlitch();
    setPhosphorIdx((i) => (i + 1) % MONITOR_MODES.length);
  }, [triggerBriefGlitch]);

  const toggleSource = useCallback(() => {
    triggerBriefGlitch();
    setSource((s) => (s === 'workstation' ? 'portrait' : 'workstation'));
  }, [triggerBriefGlitch]);

  const switchWsMode = useCallback((mode) => {
    setWsMode(mode);
    setSelectedIdx(0);
    setDetailEntry(null);
  }, []);

  const triggerReset = useCallback(() => {
    triggerBriefGlitch();
    setPhosphorIdx(0);
    setSource('workstation');
    setWsMode('PROJECTS');
    setSelectedIdx(0);
    setDetailEntry(null);
    onGlitch?.();
  }, [triggerBriefGlitch, onGlitch]);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 280);
    return () => clearTimeout(timer);
  }, []);

  /* Keep keyboard-selected row visible inside the CRT viewport only. */
  useEffect(() => {
    if (source !== 'workstation' || wsMode === 'SYSTEM' || detailEntry) return;
    const el = itemRefs.current[selectedIdx];
    const container = listRef.current;
    if (!el || !container) return;
    const elTop = el.offsetTop;
    const elBottom = elTop + el.offsetHeight;
    if (elTop < container.scrollTop) {
      container.scrollTop = elTop;
    } else if (elBottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = elBottom - container.clientHeight;
    }
  }, [selectedIdx, wsMode, detailEntry, source]);

  const handleOpenCaseStudy = useCallback(
    (entry) => {
      if (entry?.caseStudy && navigate) {
        navigate(entry.caseStudy);
      }
    },
    [navigate]
  );

  const handleLocateSection = useCallback(
    (entry) => {
      if (entry?.section && navigate) {
        navigate(entry.section);
      }
    },
    [navigate]
  );

  /* Keyboard interaction scoped strictly to the focused CRT screen. */
  const handleKeyDown = useCallback(
    (e) => {
      if (source !== 'workstation') return;
      if (e.key === 'Escape') {
        if (detailEntry) {
          e.preventDefault();
          setDetailEntry(null);
        }
        return;
      }
      if (wsMode === 'SYSTEM') return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!detailEntry) {
          setSelectedIdx((i) => (i + 1) % entries.length);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!detailEntry) {
          setSelectedIdx((i) => (i - 1 + entries.length) % entries.length);
        }
      } else if (e.key === 'Enter') {
        /* Only intercept Enter when focus is on the viewport itself (let buttons fire natively). */
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;
        e.preventDefault();
        if (detailEntry) {
          handleOpenCaseStudy(detailEntry);
        } else if (entries[selectedIdx]) {
          setDetailEntry(entries[selectedIdx]);
        }
      }
    },
    [source, wsMode, detailEntry, entries, selectedIdx, handleOpenCaseStudy]
  );

  const showGlitch = glitch || externalGlitch;
  const osdColor = darkMode ? currentPhosphor.color : undefined;

  return (
    <div className={`${className} ${booting ? 'crt-booting' : ''} ${showGlitch ? 'oled-glitch' : ''}`}>
      <div className="retro-monitor-wrapper">
        <img src={monitorImage} alt="Vintage CRT workstation monitor" className="retro-monitor-casing" />
        <div className="oled-screen-glass">
          <div className="crt-scanlines" aria-hidden="true" />
          <div className="crt-static-overlay" aria-hidden="true" />

          {source === 'portrait' && profileImage ? (
            <img
              src={profileImage}
              alt="Portrait of Prajwal Navada G P"
              className={`oled-photo ${currentPhosphor.className}`}
              loading="lazy"
            />
          ) : (
            <div
              className={`crt-ws ${currentPhosphor.className}`}
              tabIndex={0}
              role="region"
              aria-label="Interactive CRT project workstation. Use Arrow keys to browse, Enter to open, Escape to go back."
              onKeyDown={handleKeyDown}
            >
              {/* Mode tabs */}
              <div className="crt-ws-bar" role="tablist" aria-label="Workstation modes">
                {WORKSTATION_MODES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={wsMode === m}
                    className={`crt-ws-tab ${wsMode === m ? 'active' : ''}`}
                    onClick={() => switchWsMode(m)}
                  >
                    {m}
                  </button>
                ))}
                <span className="crt-ws-cursor" aria-hidden="true">_</span>
              </div>

              {/* Scrollable viewport */}
              <div className="crt-ws-body" ref={listRef}>
                {wsMode === 'SYSTEM' ? (
                  <dl className="crt-sys-list">
                    {WORKSTATION_SYSTEM.map((row) => (
                      <div className="crt-sys-row" key={row.key}>
                        <dt>{row.key}</dt>
                        <dd>
                          {row.href ? (
                            <a
                              href={row.href}
                              target={row.href.startsWith('mailto') ? undefined : '_blank'}
                              rel={row.href.startsWith('mailto') ? undefined : 'noreferrer'}
                            >
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : detailEntry ? (
                  <div className="crt-detail">
                    <div className="crt-detail-head">
                      <span className="crt-detail-title">{detailEntry.name}</span>
                      <span className="crt-badge">[{detailEntry.statusDetail}]</span>
                    </div>
                    <p className="crt-detail-summary">{detailEntry.summary}</p>
                    <p className="crt-detail-stack">{detailEntry.stack}</p>
                    <div className="crt-detail-actions">
                      <button
                        type="button"
                        className="crt-act-btn primary"
                        onClick={() => handleOpenCaseStudy(detailEntry)}
                      >
                        OPEN CASE →
                      </button>
                      <button
                        type="button"
                        className="crt-act-btn"
                        onClick={() => handleLocateSection(detailEntry)}
                      >
                        LOCATE
                      </button>
                      <button
                        type="button"
                        className="crt-act-btn"
                        onClick={() => setDetailEntry(null)}
                      >
                        BACK
                      </button>
                    </div>
                  </div>
                ) : (
                  <ul className="crt-dir-list" aria-label={`${wsMode} directory`}>
                    {entries.map((entry, i) => {
                      const selected = i === selectedIdx;
                      return (
                        <li key={entry.id}>
                          <button
                            ref={(el) => { itemRefs.current[i] = el; }}
                            type="button"
                            className={`crt-dir-item ${selected ? 'selected' : ''}`}
                            aria-current={selected ? 'true' : undefined}
                            onMouseEnter={() => setSelectedIdx(i)}
                            onFocus={() => setSelectedIdx(i)}
                            onClick={() => {
                              setSelectedIdx(i);
                              setDetailEntry(entry);
                            }}
                          >
                            <span className="crt-dir-prefix" aria-hidden="true">
                              {selected ? '>' : ' '}
                            </span>
                            <span className="crt-dir-name">{entry.name}</span>
                            <span className="crt-dir-status">{entry.status}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Compact status footer */}
              <div className="crt-ws-foot" aria-hidden="true">
                {wsMode === 'SYSTEM'
                  ? 'PN-01 // SPECS'
                  : detailEntry
                    ? 'ESC:DIR · CLICK:OPEN'
                    : `↑↓ SEL · ENTER (${selectedIdx + 1}/${entries.length})`}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="oled-pcb-footer">
        <div className="oled-info">
          <span>CRT-01 · {source === 'portrait' ? 'CAM' : wsMode}</span>
          <span
            className="screen-mode-osd"
            id="screen-mode-osd"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            style={osdColor ? { color: osdColor } : undefined}
          >
            {currentPhosphor.label}
          </span>
        </div>
        <div className="pcb-buttons">
          {profileImage ? (
            <button
              className="pcb-tactile-switch"
              type="button"
              onClick={toggleSource}
              aria-label={source === 'workstation' ? 'Show portrait on CRT' : 'Show workstation on CRT'}
              title="Toggle CRT source (Workstation / Portrait)"
            >
              <span className="switch-metal-base" aria-hidden="true">
                <span className="switch-plunger" style={{ background: '#4d7c0f' }} />
              </span>
              <span className="switch-label">SRC</span>
            </button>
          ) : null}
          <button
            className="pcb-tactile-switch"
            id="crt-mode-control"
            type="button"
            onClick={cyclePhosphor}
            aria-label={`Cycle CRT phosphor mode. Current mode: ${currentPhosphor.label}`}
            title="Cycle CRT phosphor mode"
          >
            <span className="switch-metal-base" aria-hidden="true">
              <span className="switch-plunger" style={{ background: '#2563eb' }} />
            </span>
            <span className="switch-label">MODE</span>
          </button>
          <ResetSwitch label="RST" title="Reset CRT workstation" onClick={triggerReset} />
        </div>
      </div>
      <TestPad id="TP_CRT" onTrigger={triggerReset} />
    </div>
  );
}
