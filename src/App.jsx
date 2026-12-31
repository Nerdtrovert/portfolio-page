import { useState, useEffect, useCallback } from 'react';
import Home from './pages/Home.jsx';
import VCoreCaseStudy from './pages/VCoreCaseStudy.jsx';
import MESICaseStudy from './pages/MESICaseStudy.jsx';
import MiniRedisCaseStudy from './pages/MiniRedisCaseStudy.jsx';
import MiniHTTPCaseStudy from './pages/MiniHTTPCaseStudy.jsx';
import MiniShellCaseStudy from './pages/MiniShellCaseStudy.jsx';
import EdgeAICaseStudy from './pages/EdgeAICaseStudy.jsx';
import HardwareLabsCaseStudy from './pages/HardwareLabsCaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';

const ROUTES = {
  '/': { component: Home, title: 'Prajwal Navada G P | Systems & Embedded Engineer' },
  '/projects/v-core': { component: VCoreCaseStudy, title: 'V-Core Case Study | Prajwal Navada G P' },
  '/projects/mesi': { component: MESICaseStudy, title: 'MESI Cache Verification | Prajwal Navada G P' },
  '/projects/mini-redis': { component: MiniRedisCaseStudy, title: 'Mini-Redis | Prajwal Navada G P' },
  '/projects/mini-http': { component: MiniHTTPCaseStudy, title: 'Mini HTTP Server | Prajwal Navada G P' },
  '/projects/mini-shell': { component: MiniShellCaseStudy, title: 'Mini Shell | Prajwal Navada G P' },
  '/projects/edge-ai': { component: EdgeAICaseStudy, title: 'EdgeAI-Predict | Prajwal Navada G P' },
  '/projects/hardware-labs': { component: HardwareLabsCaseStudy, title: 'RV32I CPU Lab | Prajwal Navada G P' },
};

function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
      } catch {
        /* ignore storage errors */
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const route = ROUTES[path];
    document.title = route ? route.title : '404 — Page Not Found | Prajwal Navada G P';
  }, [path]);

  const navigate = useCallback(
    (to) => {
      if (!to) return;
      if (to.startsWith('#')) {
        const targetId = to.slice(1);
        if (path === '/') {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            window.history.replaceState({}, '', to);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } else {
          window.history.pushState({}, '', '/' + to);
          setPath('/');
          setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
        return;
      }

      const nextPath = normalizePath(to);
      if (nextPath !== path) {
        window.history.pushState({}, '', nextPath);
        setPath(nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [path]
  );

  const entry = ROUTES[path];
  const Component = entry ? entry.component : NotFound;

  return (
    <Component
      navigate={navigate}
      currentPath={path}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    />
  );
}
