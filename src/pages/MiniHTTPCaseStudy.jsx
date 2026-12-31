import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { FEATURED_PROJECTS } from '@/data/projects';

const p = FEATURED_PROJECTS.find((x) => x.id === 'mini-http');

export default function MiniHTTPCaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={p.title}
      subtitle="Hand-built HTTP/1.1 static-file server in C over POSIX TCP sockets"
      stack={p.stack}
      badge={p.badge}
      github={p.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-MINI-HTTP"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p dangerouslySetInnerHTML={{ __html: p.body }} />
      <p dangerouslySetInnerHTML={{ __html: p.body2 }} />

      <h3>Incremental Concurrency Stages</h3>
      <ul>
        <li><strong>Stage 1 — Multi-process (<code>fork()</code>):</strong> Parent listens and forks a child per client; closes unused FDs on both sides and reaps children with <code>SIGCHLD</code> + <code>waitpid()</code>. Taught process isolation and FD leak risks.</li>
        <li><strong>Stage 2 — <code>select()</code> Event Loop:</strong> Single-process non-blocking sockets with per-client state machines tracking read/write readiness and partial <code>send()</code> offsets. Exposed <code>fd_set</code> copying and fixed-size limits.</li>
        <li><strong>Stage 3 — <code>poll()</code> Event Loop:</strong> Replaced <code>select()</code> with a contiguous <code>struct pollfd</code> array, transitioning between <code>POLLIN</code>/<code>POLLOUT</code> in place and compacting closed slots in O(1) via swap-with-last.</li>
        <li><strong>Stage 4 — Parser Hardening:</strong> Strict request-line validation and overflow-safe parsing.</li>
        <li><strong>Stage 5 — Current Server:</strong> <code>poll()</code>-based static file server supporting <code>GET</code>/<code>HEAD</code>, MIME types, partial writes, and 4 KiB file streaming.</li>
      </ul>

      <h3>Key Scope Note</h3>
      <p>
        Built explicitly as a systems-programming learning server to study socket lifecycle,
        I/O multiplexing, and partial stream I/O — not a replacement for Nginx or a production HTTP server.
      </p>
    </CaseStudyPage>
  );
}
