import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { FEATURED_PROJECTS } from '@/data/projects';

const p = FEATURED_PROJECTS.find((x) => x.id === 'mini-redis');

export default function MiniRedisCaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={p.title}
      subtitle="Modular C++17 in-memory key-value TCP server (v2.5.5)"
      stack={p.stack}
      badge={p.badge}
      github={p.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-MINI-REDIS"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p dangerouslySetInnerHTML={{ __html: p.body }} />

      <h3>Problem &amp; Goal</h3>
      <p>
        Built to understand how an in-memory database server operates below client libraries —
        TCP socket framing, command parsing, hash-table storage, and disk persistence — before
        reading production database codebases.
      </p>

      <h3>Architecture (v1 → v2)</h3>
      <p>
        Started as a monolithic prototype (v1) combining sockets, parsing, and storage in one loop,
        then refactored into a layered design (v2):
      </p>
      <ul>
        <li><strong>TCP Socket Server (<code>main.cpp</code>):</strong> Blocking <code>accept()</code>/<code>recv()</code> loop on port 8080 buffering newline-delimited frames; handles one client session at a time until disconnect or <code>EXIT</code>.</li>
        <li><strong>Parser (<code>Parser.cpp</code>):</strong> Splits command token, optional key argument, and trailing value (allowing spaces in values) using <code>std::optional</code>.</li>
        <li><strong>Command Executor (<code>CommandExecutor.cpp</code>):</strong> Dispatches <code>SET</code>, <code>GET</code>, <code>DEL</code>, <code>EXISTS</code>, <code>LIST</code>, <code>COUNT</code>, <code>CLEAR</code>, <code>SAVE</code>, <code>LOAD</code>, <code>HELP</code>, and <code>EXIT</code>.</li>
        <li><strong>Storage &amp; Persistence (<code>Storage.cpp</code>):</strong> <code>std::unordered_map&lt;std::string, std::string&gt;</code> for average O(1) lookup, plus <code>SAVE</code>/<code>LOAD</code> serialization to <code>redis.txt</code> (one <code>key,value</code> pair per line).</li>
      </ul>

      <h3>Current Limitations</h3>
      <ul>
        <li>Single-client-at-a-time blocking server (other connections wait in the listen backlog).</li>
        <li>Plain-text newline-delimited protocol rather than RESP; commands are case-sensitive.</li>
        <li>Manual <code>SAVE</code>/<code>LOAD</code> persistence; data is not auto-loaded on startup.</li>
      </ul>
    </CaseStudyPage>
  );
}
