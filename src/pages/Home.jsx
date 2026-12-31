import { useState, useEffect, useCallback } from 'react';

import {
  FOCUS_AREAS,
  CURRENT_WORK,
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  SKILL_GROUPS,
  EDUCATION,
  LEARNING,
  CONTACTS,
} from '@/data/projects';

import Navbar from '@/components/layout/Navbar.jsx';
import Footer from '@/components/layout/Footer.jsx';
import Hero from '@/components/Hero.jsx';
import FloatingLcdMeter from '@/components/ui/FloatingLcdMeter.jsx';
import ProjectCard, { SkillGroup, SpotlightCard, ContactCard } from '@/components/ProjectCard.jsx';
import { ResetSwitch } from '@/components/ui/Switches.jsx';

const ASSETS = {
  logo: '/assets/logo.png',
  logoText: 'Prajwal Navada G P',
  profile: '/assets/profile.jpg',
  monitor: '/assets/retro_monitor.png',
};

export default function Home({ navigate, darkMode, toggleTheme }) {
  const [poweredOn, setPoweredOn] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('pn-boot-seen');
    } catch {
      return false;
    }
  });
  const [bootPhase, setBootPhase] = useState('> INITIALIZING...');
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* --- Initial boot sequence (plays once per session, skips for reduced motion) --- */
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!overlayVisible || prefersReduced) {
      setOverlayVisible(false);
      setPoweredOn(true);
      return;
    }

    const t1 = setTimeout(() => setBootPhase('> CORES: 2/2 ONLINE'), 420);
    const t2 = setTimeout(() => setBootPhase('> BENCH: READY'), 820);
    const t3 = setTimeout(() => {
      setOverlayVisible(false);
      setPoweredOn(true);
      try {
        sessionStorage.setItem('pn-boot-seen', '1');
      } catch {
        /* ignore */
      }
    }, 1150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const triggerGlobalReset = useCallback(() => {
    setBootPhase('> REBOOTING BENCH...');
    setOverlayVisible(true);
    setPoweredOn(false);
    setTimeout(() => setBootPhase('> CORES: 2/2 ONLINE'), 400);
    setTimeout(() => setBootPhase('> BENCH: READY'), 750);
    setTimeout(() => {
      setOverlayVisible(false);
      setPoweredOn(true);
    }, 1050);
  }, []);

  /* --- Single scroll listener driving bus pulse CSS var + floating LCD meter --- */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.pageYOffset || document.documentElement.scrollTop;
          const total = document.documentElement.scrollHeight - window.innerHeight;
          setScrollY(y);
          setScrollProgress(total > 0 ? Math.round((y / total) * 100) : 0);
          document.documentElement.style.setProperty('--scroll-y', `${y}px`);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Scroll to hash anchor when landing directly on /#section */
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div id="fullscreen-glitch-overlay" aria-hidden="true" />

      {overlayVisible ? (
        <div id="power-on-overlay" role="status" aria-live="polite">
          <div className="lcd-boot-screen">
            <div className="lcd-line-1">&gt; PN-BIOS V3.00</div>
            <div className="lcd-line-2">{bootPhase}</div>
          </div>
        </div>
      ) : null}

      <div className="page-shell">
        <Navbar
          logo={ASSETS.logo}
          logoText={ASSETS.logoText}
          onGlobalReset={triggerGlobalReset}
          navigate={navigate}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero
            poweredOn={poweredOn}
            monitorImage={ASSETS.monitor}
            profileImage={ASSETS.profile}
            darkMode={darkMode}
            navigate={navigate}
          />

          {/* 1. Engineering Interests / Focus */}
          <section id="focus" className="section" aria-labelledby="focus-heading">
            <div className="margin-rst-switch">
              <ResetSwitch label="RST" title="Replay boot sequence" onClick={triggerGlobalReset} />
            </div>
            <div className="section-heading">
              <p className="section-tag">01 // Engineering Focus</p>
              <h2 id="focus-heading">Computer architecture, embedded firmware, and systems software.</h2>
            </div>
            <div className="spotlight-grid">
              {FOCUS_AREAS.map((area) => (
                <SpotlightCard
                  key={area.id}
                  poweredOn={poweredOn}
                  title={area.title}
                  body={area.body}
                  label={area.label}
                  testPad={area.testPad}
                />
              ))}
            </div>
          </section>

          {/* 2. Research & Experiments — V-Core & MESI */}
          <section id="current-work" className="section" aria-labelledby="current-work-heading">
            <div className="margin-rst-switch">
              <ResetSwitch label="RST" title="Replay boot sequence" onClick={triggerGlobalReset} />
            </div>
            <div className="section-heading">
              <p className="section-tag">02 // Research &amp; Experiments</p>
              <h2 id="current-work-heading">Multicore embedded characterization &amp; cache-coherence verification.</h2>
            </div>
            <div className="research-stack">
              {CURRENT_WORK.map((work) => (
                <ProjectCard
                  key={work.id}
                  featured
                  poweredOn={poweredOn}
                  badge={work.badge}
                  stack={work.stack}
                  title={work.title}
                  desc={work.body}
                  caseStudy={work.caseStudy}
                  navigate={navigate}
                  links={work.github ? { href: work.github, label: work.githubLabel } : undefined}
                  label={work.label}
                  testPad={work.testPad}
                  classNameOverride="vcore-workbench-card"
                >
                  {work.takeaway ? (
                    <p className="research-takeaway">{work.takeaway}</p>
                  ) : null}
                  {work.id === 'vcore' ? (
                    <div className="mini-arch-strip" role="img" aria-label="Simplified V-Core diagram: Core 0 system task communicates via poll or notify with Core 1 pinned compute task measured by rsr.ccount">
                      <svg viewBox="0 0 640 68" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="10" width="168" height="48" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
                        <text x="14" y="30" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="#b76545" fontWeight="700">CORE 0 · SYSTEM</text>
                        <text x="14" y="47" fontSize="10" fontFamily="Share Tech Mono, monospace" fill="currentColor">sys / event (prio 5)</text>

                        <line x1="170" y1="34" x2="238" y2="34" stroke="#b76545" strokeWidth="1.3" />
                        <polygon points="233,30 238,34 233,38" fill="#b76545" />
                        <text x="176" y="26" fontSize="9" fontFamily="Share Tech Mono, monospace" fill="#b76545">poll / notify</text>

                        <rect x="240" y="10" width="212" height="48" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
                        <text x="252" y="30" fontSize="10.5" fontFamily="Share Tech Mono, monospace" fill="#b76545" fontWeight="700">CORE 1 · COMPUTE</text>
                        <text x="252" y="47" fontSize="10" fontFamily="Share Tech Mono, monospace" fill="currentColor">worker (prio 6) · rsr.ccount</text>

                        <line x1="452" y1="34" x2="508" y2="34" stroke="#4d7c0f" strokeWidth="1.3" />
                        <polygon points="503,30 508,34 503,38" fill="#4d7c0f" />

                        <rect x="510" y="16" width="128" height="36" rx="3" fill="none" stroke="#4d7c0f" strokeWidth="1.3" />
                        <text x="522" y="38" fontSize="10" fontFamily="Share Tech Mono, monospace" fill="#4d7c0f" fontWeight="700">UART → raw/*.txt</text>
                      </svg>
                    </div>
                  ) : null}
                  {work.highlights ? (
                    <div className="metric-strip" aria-label={`${work.title} key metrics`}>
                      {work.highlights.map((m) => (
                        <div className="metric-cell" key={m.label}>
                          <span className="metric-val">{m.value}</span>
                          <span className="metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {work.collabNote ? (
                    <p className="collab-note"><em>{work.collabNote}</em></p>
                  ) : null}
                  <details className="research-details">
                    <summary className="research-details-toggle">
                      Experiment details &amp; status
                    </summary>
                    <div className="vcore-grid">
                      <div className="vcore-subpanel">
                        <span className="vcore-subpanel-title">{work.panelATitle}</span>
                        <ul>
                          {work.panelA.map((item, i) => (
                            <li key={i}>
                              <strong>{item.strong}</strong>
                              <p>{item.p}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="vcore-subpanel">
                        <span className="vcore-subpanel-title">{work.panelBTitle}</span>
                        <ul>
                          {work.panelB.map((item, i) => (
                            <li key={i}>
                              <strong>{item.strong}</strong>
                              <p>{item.p}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </details>
                  <div className="vcore-status-row">
                    <span className="lab-status-tag">
                      <span className="active-pulse-dot" aria-hidden="true" />
                      {work.status}
                    </span>
                  </div>
                </ProjectCard>
              ))}
            </div>
          </section>

          {/* 3. Featured Engineering Projects */}
          <section id="projects" className="section" aria-labelledby="projects-heading">
            <div className="margin-rst-switch">
              <ResetSwitch label="RST" title="Replay boot sequence" onClick={triggerGlobalReset} />
            </div>
            <div className="section-heading">
              <p className="section-tag">03 // Featured Projects</p>
              <h2 id="projects-heading">Systems software, embedded builds, and architecture labs.</h2>
            </div>
            <div className="featured-grid">
              {FEATURED_PROJECTS.map((p) => (
                <ProjectCard
                  key={p.id}
                  featured
                  poweredOn={poweredOn}
                  badge={p.badge}
                  stack={p.stack}
                  title={p.title}
                  desc={p.body}
                  desc2={p.body2}
                  focus={p.focus}
                  caseStudy={p.caseStudy}
                  navigate={navigate}
                  links={p.links || { href: p.github, label: p.githubLabel }}
                  label={p.label}
                  testPad={p.testPad}
                  classNameOverride={p.fullWidth ? 'architecture-labs' : undefined}
                />
              ))}
            </div>
          </section>

          {/* 4. Other Projects */}
          <section id="other-projects" className="section" aria-labelledby="other-projects-heading">
            <div className="section-heading">
              <p className="section-tag">04 // Other Builds</p>
              <h2 id="other-projects-heading">Exhibition telemetry, backend systems, and web applications.</h2>
            </div>
            <div className="project-grid">
              {OTHER_PROJECTS.map((p) => (
                <ProjectCard
                  key={p.id}
                  poweredOn={poweredOn}
                  stack={p.stack}
                  title={p.title}
                  desc={p.body}
                  links={p.links || { href: p.github, label: p.githubLabel }}
                  label={p.label}
                  testPad={p.testPad}
                />
              ))}
            </div>
          </section>

          {/* 5. Technical Toolkit */}
          <section id="skills" className="section" aria-labelledby="skills-heading">
            <div className="section-heading">
              <p className="section-tag">05 // Technical Toolkit</p>
              <h2 id="skills-heading">Tools across systems, embedded firmware, verification, and networking.</h2>
            </div>
            <div className="skill-categories">
              {SKILL_GROUPS.map((g) => (
                <SkillGroup
                  key={g.id}
                  primary={g.primary}
                  poweredOn={poweredOn}
                  label={g.label}
                  title={g.title}
                  skills={g.skills}
                  testPad={g.testPad}
                />
              ))}
            </div>
          </section>

          {/* 6. Education & Achievements */}
          <section id="education" className="section" aria-labelledby="education-heading">
            <div className="section-heading">
              <p className="section-tag">06 // Education &amp; Milestones</p>
              <h2 id="education-heading">Academic foundation and technical credentials.</h2>
            </div>
            <div className="spotlight-grid">
              {EDUCATION.map((edu) => (
                <SpotlightCard
                  key={edu.id}
                  poweredOn={poweredOn}
                  title={edu.title}
                  body={edu.lines.map((l) => `<p>${l}</p>`).join('')}
                  label={edu.label}
                  testPad={edu.testPad}
                />
              ))}
            </div>
          </section>

          {/* 7. Learning & Exploration */}
          <section id="learning" className="section" aria-labelledby="learning-heading">
            <div className="section-heading">
              <p className="section-tag">07 // Study Log</p>
              <h2 id="learning-heading">What's on the desk right now and what comes next.</h2>
            </div>
            <div className="spotlight-grid">
              {LEARNING.map((ex) => (
                <SpotlightCard
                  key={ex.id}
                  poweredOn={poweredOn}
                  title={ex.title}
                  body={`<p>${ex.body}</p>`}
                  label={ex.label}
                  testPad={ex.testPad}
                />
              ))}
            </div>
          </section>

          {/* 8. Contact */}
          <section id="contact" className="section" aria-labelledby="contact-heading">
            <div className="section-heading">
              <p className="section-tag">08 // Contact</p>
              <h2 id="contact-heading">Drop a packet. Let's talk systems.</h2>
            </div>
            <div className="contact-grid">
              {CONTACTS.map((c) => (
                <ContactCard
                  key={c.id}
                  poweredOn={poweredOn}
                  title={c.title}
                  value={c.value}
                  label={c.label}
                  href={c.href}
                  testPad={`TP_${c.id.toUpperCase()}`}
                />
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <FloatingLcdMeter scrollProgress={scrollProgress} scrollY={scrollY} />
    </>
  );
}
