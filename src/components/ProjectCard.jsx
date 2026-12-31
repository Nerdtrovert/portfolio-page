import { TestPad } from '@/components/ui/Switches.jsx';

/* --- Project card (RAM-stick / expansion module style) --- */
export default function ProjectCard({
  featured = false,
  poweredOn = true,
  badge,
  stack,
  title,
  desc,
  desc2,
  focus,
  caseStudy,
  navigate,
  links,
  testPad,
  onTestPad,
  label,
  classNameOverride,
  children,
}) {
  const linkList = Array.isArray(links)
    ? links
    : links?.href
      ? [links]
      : [];

  return (
    <article
      className={`project-card${featured ? ' featured-project' : ''}${poweredOn ? ' powered-on' : ''}${classNameOverride ? ' ' + classNameOverride : ''}`}
      aria-label={title}
    >
      {badge || stack ? (
        <div className="project-topline">
          {badge ? <span className="project-badge">{badge}</span> : null}
          {stack ? <span className="project-stack">{stack}</span> : null}
        </div>
      ) : null}
      <h3>{title}</h3>
      <p className="project-desc" dangerouslySetInnerHTML={{ __html: desc }} />
      {desc2 ? <p className="project-desc" dangerouslySetInnerHTML={{ __html: desc2 }} /> : null}
      {focus ? (
        <p className="project-desc project-focus">
          <strong>Focus:</strong> {focus}
        </p>
      ) : null}
      {children ? <div className="project-body-extra">{children}</div> : null}
      {(caseStudy || linkList.length > 0) ? (
        <div className="project-links">
          {caseStudy ? (
            <a
              href={caseStudy}
              className="case-study-link"
              onClick={(e) => {
                e.preventDefault();
                navigate?.(caseStudy);
              }}
            >
              Case study →
            </a>
          ) : null}
          {linkList.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      ) : null}
      {label ? <span className="silkscreen-label">{label}</span> : null}
      <TestPad id={testPad} onTrigger={onTestPad} />
    </article>
  );
}

/* --- Skill group (protoboard / breadboard module) --- */
export function SkillGroup({ primary = false, poweredOn = true, label, title, skills, testPad, onTestPad }) {
  return (
    <div className={`skill-group${primary ? ' primary-discipline' : ''}${poweredOn ? ' powered-on' : ''}`} aria-label={title}>
      <p className="skill-group-label">{title}</p>
      <div className="skill-list">
        {skills.map((s) => <span key={s}>{s}</span>)}
      </div>
      {label ? <span className="silkscreen-label">{label}</span> : null}
      <TestPad id={testPad} onTrigger={onTestPad} />
    </div>
  );
}

/* --- Spotlight card (IC package style) --- */
export function SpotlightCard({ poweredOn = true, title, body, label, testPad, onTestPad }) {
  return (
    <article className={`spotlight-card${poweredOn ? ' powered-on' : ''}`} aria-label={title}>
      <h3>{title}</h3>
      <div className="spotlight-body" dangerouslySetInnerHTML={{ __html: body }} />
      {label ? <span className="silkscreen-label">{label}</span> : null}
      <TestPad id={testPad} onTrigger={onTestPad} />
    </article>
  );
}

/* --- Contact card --- */
export function ContactCard({ poweredOn = true, title, value, label, href, onTestPad, testPad }) {
  const isMail = href.startsWith('mailto');
  return (
    <a
      className={`contact-card${poweredOn ? ' powered-on' : ''}`}
      href={href}
      target={isMail ? undefined : '_blank'}
      rel={isMail ? undefined : 'noreferrer'}
    >
      <span>{title}</span>
      <strong>{value}</strong>
      {label ? <span className="silkscreen-label">{label}</span> : null}
      <TestPad id={testPad} onTrigger={onTestPad} />
    </a>
  );
}
