import { useCallback } from 'react';

/* --- Tactile reset switch (ESP32-style RST button) --- */
export function ResetSwitch({ label = 'RST', title, onClick, className = '' }) {
  const handleClick = useCallback(
    (e) => {
      const plunger = e.currentTarget.querySelector('.switch-plunger');
      if (plunger) {
        plunger.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => {
          plunger.style.transform = 'translate(-50%, -50%)';
        }, 120);
      }
      onClick?.();
    },
    [onClick]
  );

  return (
    <button
      type="button"
      className={`pcb-tactile-switch ${className}`}
      onClick={handleClick}
      title={title}
      aria-label={title || label}
    >
      <span className="switch-metal-base" aria-hidden="true">
        <span className="switch-plunger" />
      </span>
      <span className="switch-label">{label}</span>
    </button>
  );
}

/* --- Theme toggle switch (NIGHT / DAY) --- */
export function ThemeSwitch({ darkMode = false, toggleTheme }) {
  const label = darkMode ? 'DAY' : 'NIGHT';
  const plungerBg = darkMode ? '#f59e0b' : '#b76545';
  return (
    <button
      type="button"
      className="pcb-tactile-switch theme-switch"
      onClick={toggleTheme}
      title={darkMode ? 'Switch to light notebook mode' : 'Switch to dark bench mode'}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={darkMode}
    >
      <span className="switch-metal-base" aria-hidden="true">
        <span className="switch-plunger" style={{ background: plungerBg }} />
      </span>
      <span className="switch-label" id="theme-switch-label">{label}</span>
    </button>
  );
}

/* --- Copper test pad (interactive, triggers brief short-circuit flash on its card) --- */
export function TestPad({ id, onTrigger, className = '' }) {
  const handleClick = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = e.currentTarget.closest('.project-card, .spotlight-card, .skill-group, .m2-module, .contact-card, .oled-display, .mesi-sim');
      if (card && !card.classList.contains('short-circuit-active')) {
        card.classList.add('short-circuit-active');
        setTimeout(() => card.classList.remove('short-circuit-active'), 420);
      }
      onTrigger?.(id);
    },
    [onTrigger, id]
  );

  if (!id) return null;

  return (
    <button
      type="button"
      className={`test-pad ${className}`}
      onClick={handleClick}
      title={`Pulse test point ${id}`}
      aria-label={`Trigger test point ${id}`}
    >
      {id}
    </button>
  );
}
