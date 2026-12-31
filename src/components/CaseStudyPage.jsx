import { ResetSwitch, ThemeSwitch, TestPad } from '@/components/ui/Switches.jsx';
import Footer from '@/components/layout/Footer.jsx';

/* --- Shared layout for case-study pages --- */
export default function CaseStudyPage({
  title,
  subtitle,
  stack,
  badge,
  github,
  githubLabel = 'View on GitHub →',
  navigate,
  darkMode,
  toggleTheme,
  silkscreen = 'DOC-CASE-STUDY',
  children,
}) {
  const goHome = (e) => {
    e.preventDefault();
    if (navigate) {
      navigate('/');
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="page-shell case-study-shell">
      <header className="navbar-wrap">
        <nav className="navbar" aria-label="Case study navigation">
          <a href="/" className="logo" onClick={goHome}>
            <span className="logo-text">← Back to workbench</span>
          </a>
          <div className="nav-controls">
            <ResetSwitch label="TOP" title="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <ThemeSwitch darkMode={darkMode} toggleTheme={toggleTheme} />
          </div>
        </nav>
      </header>

      <main className="case-study-page" aria-labelledby="case-study-heading">
        <article className="project-card featured-project powered-on case-study-card">
          <div className="project-topline">
            {badge ? <span className="project-badge">{badge}</span> : null}
            {stack ? <span className="project-stack">{stack}</span> : null}
          </div>
          <h1 id="case-study-heading" className="case-study-title">{title}</h1>
          {subtitle ? <p className="case-study-subtitle">{subtitle}</p> : null}
          <div className="case-study-content">{children}</div>
          {github ? (
            <div className="project-links" style={{ marginTop: '1.5rem' }}>
              <a href={github} target="_blank" rel="noreferrer">{githubLabel}</a>
              <a href="/" onClick={goHome}>← All projects</a>
            </div>
          ) : (
            <div className="project-links" style={{ marginTop: '1.5rem' }}>
              <a href="/" onClick={goHome}>← All projects</a>
            </div>
          )}
          <span className="silkscreen-label">{silkscreen}</span>
          <TestPad id="TP_DOC" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
