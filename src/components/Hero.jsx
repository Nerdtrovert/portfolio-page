import { HERO, M2_MODULES, PENCIL_NOTE, CONTACTS } from '@/data/projects';
import { TestPad } from '@/components/ui/Switches.jsx';
import SchematicCanvas from '@/components/ui/SchematicCanvas.jsx';
import CrtMonitor from '@/components/ui/CrtMonitor.jsx';

export default function Hero({ poweredOn = false, monitorImage, profileImage, onGlitch, darkMode, navigate }) {
  const github = CONTACTS.find((c) => c.id === 'github');
  const email = CONTACTS.find((c) => c.id === 'email');

  return (
    <section id="home" className={`hero ${poweredOn ? 'powered-on' : ''}`} aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div className="hero-meta-row">
          <span className="availability-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{HERO.availability}</span>
          </span>
          <span className="unit-tag">{HERO.unitTag}</span>
        </div>
        <p className="eyebrow">{HERO.name} &nbsp;·&nbsp; {HERO.role}</p>
        <h1 id="hero-heading">{HERO.intro}</h1>
        <p className="hero-description">{HERO.description}</p>
        <div className="hero-actions">
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              navigate?.('#projects');
            }}
          >
            {HERO.projectsLabel}
          </a>
          <a href="/resume/resume.pdf" className="btn btn-secondary" target="_blank" rel="noreferrer">
            {HERO.resumeLabel}
          </a>
        </div>
        <div className="hero-quick-links" aria-label="Direct contact links">
          <a href={github.href} target="_blank" rel="noreferrer">GitHub ({github.value}) →</a>
          <a href={email.href}>{email.value}</a>
        </div>
      </div>

      <div className="hero-visual">
        <SchematicCanvas className="network-canvas" />
        <div className="board-layout">
          <CrtMonitor
            monitorImage={monitorImage}
            profileImage={profileImage}
            onGlitch={onGlitch}
            darkMode={darkMode}
            navigate={navigate}
          />
          <div className="expansion-slots">
            {M2_MODULES.map((m) => (
              <div className={`m2-module ${poweredOn ? 'powered-on' : ''}`} key={m.title} aria-label={m.title}>
                <div className="m2-connector" aria-hidden="true" />
                <div className="m2-sticker">
                  <span className="m2-label">{m.label}</span>
                  <strong className="m2-title">{m.title}</strong>
                  <p className="m2-desc">{m.desc}</p>
                </div>
                <div className="m2-screw" aria-hidden="true" />
                <TestPad id={m.testPad} onTrigger={onGlitch} />
              </div>
            ))}
          </div>
          <div className="margin-pencil-note">{PENCIL_NOTE}</div>
        </div>
      </div>
    </section>
  );
}
