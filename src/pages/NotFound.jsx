import CaseStudyPage from '@/components/CaseStudyPage.jsx';

export default function NotFound({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title="Page not found"
      subtitle="404 — that address isn't mapped on this bench"
      stack="HTTP 404"
      badge="ADDRESS INVALID"
      silkscreen="ERR-404"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p>The requested route does not exist on this workbench. Check the URL or head back to the main index.</p>
    </CaseStudyPage>
  );
}
