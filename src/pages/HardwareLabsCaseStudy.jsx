import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { FEATURED_PROJECTS } from '@/data/projects';

const p = FEATURED_PROJECTS.find((x) => x.id === 'hardware-labs');

export default function HardwareLabsCaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={p.title}
      subtitle="Incremental C++17 RV32I reference model — Fetch, Decode & Execute"
      stack={p.stack}
      badge={p.badge}
      github={p.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-RV32I-LAB"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p dangerouslySetInnerHTML={{ __html: p.body }} />

      <h3>Implemented Baseline</h3>
      <ul>
        <li><strong>Memory:</strong> Byte-addressable <code>Memory</code> class with bounds-checked byte access and little-endian 32-bit instruction fetch.</li>
        <li><strong>CPU State:</strong> 32-register file + <code>pc</code> (advances by 4 bytes per instruction), enforcing immutable <code>x0</code> through <code>write_reg</code>.</li>
        <li><strong>Decoder (<code>decode.cpp</code>):</strong> Extracts fields across R, I, S, B, U, and J opcode classes with signed immediate reconstruction for I-, S-, B-, and J-type encodings.</li>
        <li><strong>Executor:</strong> Explicit decode/execute boundary returning <code>DecodedInstruction</code>; executes arithmetic subset (<code>ADDI</code>, <code>ADD</code>, <code>SUB</code>).</li>
      </ul>

      <h3>Explicitly Not Yet Implemented</h3>
      <ul>
        <li>Data-memory writes from execution (loads/stores).</li>
        <li>Branches, jumps, and full RV32I instruction coverage.</li>
        <li>Automated regression test suite.</li>
      </ul>
      <p>
        Kept intentionally small and inspectable as a functional reference model — not a
        cycle-accurate simulator.
      </p>
    </CaseStudyPage>
  );
}
