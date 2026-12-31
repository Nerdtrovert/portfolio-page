import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { FEATURED_PROJECTS } from '@/data/projects';

const p = FEATURED_PROJECTS.find((x) => x.id === 'mini-shell');

export default function MiniShellCaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={p.title}
      subtitle="Lightweight POSIX command-line interpreter written in C17"
      stack={p.stack}
      badge={p.badge}
      github={p.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-MINI-SHELL"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p dangerouslySetInnerHTML={{ __html: p.body }} />

      <h3>Architecture &amp; Modules</h3>
      <ul>
        <li><strong>Parser (<code>parser.c</code>):</strong> Tokenizes user input into a <code>Command</code> struct holding left/right argument vectors (<code>argv1</code>, <code>argv2</code>), redirection flag, pipe flag, and output filename.</li>
        <li><strong>Built-ins (<code>builtin.c</code>):</strong> Executes <code>cd</code> and <code>exit</code> directly in the shell process so directory changes persist in the parent.</li>
        <li><strong>Pipelines (<code>pipe.c</code>):</strong> Creates a pipe, forks two children, redirects stdin/stdout via <code>dup2()</code>, and strictly closes unused pipe ends in parent and children to prevent read blocking.</li>
        <li><strong>Executor (<code>executor.c</code>):</strong> Handles simple commands with optional <code>&gt;</code> output redirection (<code>open()</code> + <code>dup2()</code>) and synchronizes child exit via <code>waitpid()</code>.</li>
      </ul>

      <h3>Evolution &amp; Build</h3>
      <p>
        Built strictly with <code>-Wall -Wextra -Werror</code> via GNU Make. Evolved from v1.0
        (<code>fork</code>/<code>execvp</code>, built-ins, REPL) to v1.1 (output redirection and single-stage pipes).
      </p>
    </CaseStudyPage>
  );
}
