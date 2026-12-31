import { useState, useCallback } from 'react';
import { ResetSwitch, ThemeSwitch } from '../ui/Switches.jsx';

const NAV_LINKS = [
  { href: '#focus', label: 'Focus' },
  { href: '#current-work', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Toolkit' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ logo, logoText, onGlobalReset, navigate, darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleLinkClick = useCallback(
    (href) => {
      closeMenu();
      navigate?.(href);
    },
    [navigate, closeMenu]
  );

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
        >
          <img src={logo} className="logo-img" alt="Prajwal Navada logo" width="32" height="32" />
          <span className="logo-text">{logoText}</span>
        </a>

        <div className="nav-controls">
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`} id="navLinks">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ResetSwitch label="RST" title="Replay boot sequence" onClick={onGlobalReset} />
          <ThemeSwitch darkMode={darkMode} toggleTheme={toggleTheme} />
        </div>

        <button
          type="button"
          className="hamburger"
          id="hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
