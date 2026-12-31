import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import MESISimulatorUI from '@/components/MESISimulatorUI.jsx';
import { CURRENT_WORK } from '@/data/projects';

const mesi = CURRENT_WORK.find((c) => c.id === 'mesi');

export default function MESICaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={mesi.title}
      subtitle="Detection capabilities and blind spots across eight MESI fault models"
      stack={mesi.stack}
      badge={mesi.badge}
      github={mesi.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-MESI-VERIF"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p>{mesi.body}</p>
      <p className="collab-note"><em>{mesi.collabNote}</em></p>

      <h3>Verification Architecture &amp; Ownership Boundary</h3>
      <figure className="arch-diagram">
        <svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MESI cache coherence verification architecture diagram">
          <rect x="12" y="18" width="175" height="90" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 2" />
          <text x="24" y="38" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor" fontWeight="700">SIMULATOR (TEAMMATE)</text>
          <text x="24" y="58" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">Multi-core MESI</text>
          <text x="24" y="75" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">Schedule &amp; bus model</text>
          <text x="24" y="92" fontSize="10" fontFamily="Share Tech Mono, monospace" fill="currentColor">Functional (non-cycle)</text>

          <rect x="235" y="18" width="215" height="90" rx="4" fill="none" stroke="#b76545" strokeWidth="1.7" />
          <text x="247" y="38" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="#b76545" fontWeight="700">VERIFICATION ENGINE (ME)</text>
          <text x="247" y="58" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">[I] Structural Invariants</text>
          <text x="247" y="75" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">[D] Reference Data Model</text>
          <text x="247" y="92" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">[T] Transition Conformance</text>

          <rect x="498" y="18" width="170" height="90" rx="4" fill="none" stroke="#4d7c0f" strokeWidth="1.5" />
          <text x="510" y="38" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="#4d7c0f" fontWeight="700">EXPERIMENTS (ME)</text>
          <text x="510" y="58" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">8 Fault Models</text>
          <text x="510" y="75" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">432 Campaigns</text>
          <text x="510" y="92" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">323 GTest Checks</text>

          <line x1="187" y1="63" x2="235" y2="63" stroke="currentColor" strokeWidth="1.4" />
          <polygon points="229,59 235,63 229,67" fill="currentColor" />
          <line x1="450" y1="63" x2="498" y2="63" stroke="#b76545" strokeWidth="1.4" />
          <polygon points="492,59 498,63 492,67" fill="#b76545" />

          <rect x="12" y="128" width="656" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <text x="24" y="148" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="currentColor">7 Checker Ablation Combos: I, D, T, I+D, I+T, D+T, I+D+T → 3,024 recorded observations (CSV)</text>
        </svg>
        <figcaption className="arch-caption">Fig 1. Collaborative separation between baseline simulator and verification framework.</figcaption>
      </figure>

      <h3>Interactive MESI Protocol Simulator</h3>
      <p>
        Educational simulation of a snooping-bus MESI protocol across 4 cores. Every button runs
        real transitions (<code>BusRd</code>, <code>BusRdX</code>, <code>BusUpgr</code>, write-backs,
        invalidations, and silent <code>E → M</code> upgrades) with live invariant verification.
      </p>
      <MESISimulatorUI />

      <h3>What I Built &amp; Investigated</h3>
      <ul>
        {mesi.panelA.map((item, i) => (
          <li key={i}><strong>{item.strong}:</strong> {item.p}</li>
        ))}
      </ul>

      <h3>Key Findings &amp; Scope Boundaries</h3>
      <ul>
        {mesi.panelB.map((item, i) => (
          <li key={i}><strong>{item.strong}:</strong> {item.p}</li>
        ))}
      </ul>

      <h3>Attribution</h3>
      <p>
        The baseline cache simulator was built collaboratively by a project teammate. The C++17
        verification engine (invariant, reference-data, and transition checkers), bounded schedule/state
        exploration, fault-injection campaigns (432 campaigns / 3,024 checker-ablation observations),
        and experimental analysis are my contributions.
      </p>
    </CaseStudyPage>
  );
}
