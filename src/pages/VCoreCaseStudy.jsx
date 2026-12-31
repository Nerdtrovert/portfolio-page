import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { CURRENT_WORK, VCORE_EXPERIMENTS } from '@/data/projects';

const vcore = CURRENT_WORK.find((c) => c.id === 'vcore');

export default function VCoreCaseStudy({ navigate, darkMode, toggleTheme }) {
  const maxExp008 = Math.max(...VCORE_EXPERIMENTS.exp008.map((r) => r.meanUs));
  const maxExp011 = Math.max(...VCORE_EXPERIMENTS.exp011.map((r) => r.us));

  return (
    <CaseStudyPage
      title={vcore.title}
      subtitle="Measurement-first investigation of dual-core parallel computing on ESP32-WROOM-32"
      stack={vcore.stack}
      badge={vcore.badge}
      silkscreen="DOC-VCORE-EXP"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p>{vcore.body}</p>

      <h3>Hardware &amp; Measurement Setup</h3>
      <div className="spec-strip">
        {VCORE_EXPERIMENTS.hardware.map((item) => (
          <div className="spec-item" key={item.k}>
            <span className="spec-k">{item.k}</span>
            <span className="spec-v">{item.v}</span>
          </div>
        ))}
      </div>

      <h3>Execution &amp; Instrumentation Architecture</h3>
      <figure className="arch-diagram">
        <svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ESP32 dual-core V-Core instrumentation architecture diagram">
          <rect x="10" y="14" width="210" height="122" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="24" y="34" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="#b76545" fontWeight="700">CORE 0 · SYSTEM</text>
          <rect x="24" y="46" width="182" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 2" />
          <text x="34" y="66" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="currentColor">System / Event Task (prio 5)</text>
          <rect x="24" y="88" width="182" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 2" />
          <text x="34" y="108" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="currentColor">Producer / Sensor Handler</text>

          <rect x="280" y="14" width="210" height="122" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="294" y="34" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="#b76545" fontWeight="700">CORE 1 · COMPUTE</text>
          <rect x="294" y="46" width="182" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 2" />
          <text x="304" y="66" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="currentColor">Worker Task (pinned, prio 6)</text>
          <rect x="294" y="88" width="182" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 2" />
          <text x="304" y="108" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="currentColor">rsr.ccount (4.17 ns @ 240MHz)</text>

          <rect x="530" y="38" width="138" height="74" rx="4" fill="none" stroke="#4d7c0f" strokeWidth="1.5" />
          <text x="544" y="60" fontSize="11" fontFamily="Share Tech Mono, monospace" fill="#4d7c0f" fontWeight="700">CAPTURE</text>
          <text x="544" y="79" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">UART 115200</text>
          <text x="544" y="96" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">data/raw/*.txt</text>

          <line x1="220" y1="62" x2="280" y2="62" stroke="#b76545" strokeWidth="1.5" />
          <polygon points="274,58 280,62 274,66" fill="#b76545" />
          <text x="226" y="54" fontSize="9.5" fontFamily="Share Tech Mono, monospace" fill="#b76545">poll/notify</text>

          <line x1="490" y1="75" x2="530" y2="75" stroke="#4d7c0f" strokeWidth="1.5" />
          <polygon points="524,71 530,75 524,79" fill="#4d7c0f" />

          <rect x="10" y="150" width="480" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="24" y="168" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">ESP32-WROOM-32 · FreeRTOS SMP · Core-separated (B1/B2) vs Shared Core 0 (A1/A2)</text>
        </svg>
        <figcaption className="arch-caption">Fig 1. Core-separated vs shared-core execution setup (Experiments 008–011).</figcaption>
      </figure>

      <h3>Experiment 008 — Synchronization Latency (4 runs × 1,000 samples)</h3>
      <p>
        End-to-end request/acknowledgment latency across four configurations. Polling outperformed
        notification-wait; cross-core polling was fastest at <strong>18.825 µs</strong> mean.
      </p>
      <div className="bar-chart" role="list" aria-label="Experiment 008 mean latency in microseconds">
        {VCORE_EXPERIMENTS.exp008.map((row) => (
          <div className="bar-row" key={row.label} role="listitem">
            <div className="bar-meta">
              <span className="bar-label">{row.label}</span>
              <span className="bar-value">{row.meanUs.toFixed(3)} µs (max {row.maxUs} µs)</span>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${Math.round((row.meanUs / maxExp008) * 100)}%` }}
              />
            </div>
            <span className="bar-sub">Runs (µs): {row.runs}</span>
          </div>
        ))}
      </div>

      <h3>Experiment 010 — Partitioned Dual-Core Speedup (Median CCOUNT Cycles)</h3>
      <p>
        Integer dot-product workload. Dual-core overhead exceeds benefit at 256 elements; the
        crossover sits between 256 and 1,024 elements. Checksums match single-core reference for all sizes.
      </p>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Vector Size</th>
              <th>Single-Core (cycles)</th>
              <th>Dual-Core (cycles)</th>
              <th>Speedup</th>
              <th>Reduction</th>
            </tr>
          </thead>
          <tbody>
            {VCORE_EXPERIMENTS.exp010.map((row) => (
              <tr key={row.size}>
                <td>{row.size}</td>
                <td>{row.single.toLocaleString()}</td>
                <td>{row.dual.toLocaleString()}</td>
                <td><strong>{row.speedup}</strong></td>
                <td>{row.reduction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Experiment 011 — System/Compute Isolation (ABBA Counterbalanced)</h3>
      <p>
        Execution order <code>A1 → B1 → B2 → A2</code> controls for thermal/time drift (1,000 samples per
        phase). Under the tested configuration (priority-6 compute + priority-5 system task, 10 ms period),
        pinning compute to Core 1 prevented preemption on Core 0 and yielded a <strong>48.55×</strong>
        reduction in mean event latency.
      </p>
      <div className="bar-chart" role="list" aria-label="Experiment 011 ABBA mean latency in microseconds">
        {VCORE_EXPERIMENTS.exp011.map((row) => (
          <div className="bar-row" key={row.phase} role="listitem">
            <div className="bar-meta">
              <span className="bar-label">{row.phase}</span>
              <span className="bar-value">{row.us.toFixed(1)} µs ({row.cycles.toLocaleString()} cycles)</span>
            </div>
            <div className="bar-track">
              <div
                className={`bar-fill ${row.us < 100 ? 'bar-fill-green' : ''}`}
                style={{ width: `${Math.max(3, Math.round((row.us / maxExp011) * 100))}%` }}
              />
            </div>
            <span className="bar-sub">{row.note}</span>
          </div>
        ))}
      </div>

      <h3>CAEM Research Program Status (Experiments 015–017)</h3>
      <p>
        The coordination-aware execution model (CAEM) is active research. Failed and unvalidated
        models are explicitly recorded here — do not treat CAEM v0.5 or v0.8 as validated.
      </p>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Status</th>
              <th>Recorded Evidence</th>
            </tr>
          </thead>
          <tbody>
            {VCORE_EXPERIMENTS.caemStatus.map((row) => (
              <tr key={row.item}>
                <td><strong>{row.item}</strong></td>
                <td><code>{row.status}</code></td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Known Limitations</h3>
      <ul>
        {VCORE_EXPERIMENTS.limitations.map((lim, i) => (
          <li key={i}>{lim}</li>
        ))}
      </ul>

      <div className="vcore-status-row" style={{ marginTop: '1.2rem' }}>
        <span className="lab-status-tag">
          <span className="active-pulse-dot" aria-hidden="true" />
          {vcore.status}
        </span>
      </div>
    </CaseStudyPage>
  );
}
