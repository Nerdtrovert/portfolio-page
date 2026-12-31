import CaseStudyPage from '@/components/CaseStudyPage.jsx';
import { FEATURED_PROJECTS } from '@/data/projects';

const p = FEATURED_PROJECTS.find((x) => x.id === 'edge-ai');

export default function EdgeAICaseStudy({ navigate, darkMode, toggleTheme }) {
  return (
    <CaseStudyPage
      title={p.title}
      subtitle="On-device TinyML condition monitoring on ESP32 (Machine Hawk)"
      stack={p.stack}
      badge={p.badge}
      github={p.github}
      githubLabel="View repository on GitHub →"
      silkscreen="DOC-EDGE-AI"
      navigate={navigate}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    >
      <p dangerouslySetInnerHTML={{ __html: p.body }} />

      <h3>Pipeline Architecture</h3>
      <ul>
        <li><strong>Multi-Sensor Acquisition:</strong> Reads temperature/humidity (DHT11) and triaxial acceleration/vibration (MPU6050) directly on ESP32.</li>
        <li><strong>Filtering &amp; Trend Forecasting:</strong> Smooths temperature samples with a moving average to estimate short-term trends.</li>
        <li><strong>On-Device Inference:</strong> Runs an Edge Impulse SDK / TensorFlow Lite Micro model locally for anomaly scoring without cloud-side inference.</li>
        <li><strong>Hybrid Decision Logic:</strong> Combines TinyML anomaly scores with deterministic temperature and trend thresholds to trip a 5 V safety isolation relay and status LED.</li>
        <li><strong>Telemetry &amp; RPC Override:</strong> Publishes diagnostics to ThingsBoard over Wi-Fi/MQTT (<code>PubSubClient</code>) and accepts cloud-to-device RPC commands for manual relay override.</li>
      </ul>

      <h3>Monorepo Components</h3>
      <p>
        Firmware written in modular OOP C++ (PlatformIO), paired with a Python MQTT backend
        (<code>health_engine.py</code>, <code>recommendation_engine.py</code>) and web dashboard.
      </p>
    </CaseStudyPage>
  );
}
