import { useEffect, useRef } from 'react';

/* --- Hand-drawn circuit schematic (hero background canvas).
   Clean, lightweight, respects prefers-reduced-motion. --- */
export default function SchematicCanvas({ className = 'network-canvas' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let traces = [];
    let progress = prefersReduced ? 1 : 0;
    let startTime = null;

    const getStroke = () =>
      getComputedStyle(document.body).getPropertyValue('--muted').trim() || '#5f5a53';
    const getAccent = () =>
      getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#b76545';
    const getSecondary = () =>
      getComputedStyle(document.body).getPropertyValue('--secondary').trim() || '#2563eb';

    const buildTraces = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.42;
      const rx = Math.min(180, canvas.width * 0.38);
      const ry = Math.min(185, canvas.height * 0.3);

      traces = [
        {
          type: 'resistor',
          label: 'R1 10K',
          points: [
            { x: cx - rx * 0.72, y: cy - 35 },
            { x: cx - rx * 1.05, y: cy - 35 },
            { x: cx - rx * 1.05, y: cy - ry * 0.8 },
          ],
          compIndex: 0,
          particles: [],
          timer: 40,
        },
        {
          type: 'led',
          label: 'D1',
          points: [
            { x: cx + rx * 0.72, y: cy + 20 },
            { x: cx + rx * 1.05, y: cy + 20 },
            { x: cx + rx * 1.05, y: cy + ry * 0.65 },
          ],
          compIndex: 0,
          particles: [],
          timer: 10,
        },
        {
          type: 'capacitor',
          label: 'C1 10uF',
          points: [
            { x: cx - 55, y: cy - ry * 0.85 },
            { x: cx - 125, y: cy - ry * 0.85 },
          ],
          compIndex: 0,
          particles: [],
          timer: 65,
        },
        {
          type: 'wire',
          label: 'GND',
          points: [
            { x: cx + 45, y: cy - ry * 0.85 },
            { x: cx + 120, y: cy - ry * 0.85 },
          ],
          compIndex: -1,
          particles: [],
          timer: 30,
        },
      ];
    };

    const drawComponent = (type, label, x, y, horizontal, stroke, secondary) => {
      ctx.save();
      ctx.translate(x, y);
      if (!horizontal) ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (type === 'resistor') {
        ctx.moveTo(-20, 0); ctx.lineTo(-12, 0);
        ctx.lineTo(-9, -4); ctx.lineTo(-5, 4);
        ctx.lineTo(-1, -4); ctx.lineTo(3, 4);
        ctx.lineTo(7, -4); ctx.lineTo(10, 4);
        ctx.lineTo(12, 0); ctx.lineTo(20, 0);
      } else if (type === 'capacitor') {
        ctx.moveTo(-18, 0); ctx.lineTo(-4, 0);
        ctx.moveTo(-4, -7); ctx.lineTo(-4, 7);
        ctx.moveTo(4, -7); ctx.lineTo(4, 7);
        ctx.moveTo(4, 0); ctx.lineTo(18, 0);
      } else if (type === 'led') {
        ctx.moveTo(-18, 0); ctx.lineTo(-5, 0);
        ctx.moveTo(-5, -5); ctx.lineTo(5, 0); ctx.lineTo(-5, 5); ctx.closePath();
        ctx.moveTo(5, -5); ctx.lineTo(5, 5);
        ctx.moveTo(5, 0); ctx.lineTo(18, 0);
      }
      ctx.stroke();
      ctx.font = "10px 'Share Tech Mono', monospace";
      ctx.fillStyle = secondary;
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, -11);
      ctx.restore();
    };

    const packets = ['0', '1', 'TX', 'RX', 'CLK', 'CS'];

    const renderFrame = (timestamp) => {
      if (!prefersReduced) {
        if (!startTime) startTime = timestamp;
        progress = Math.min((timestamp - startTime) / 1400, 1);
      }

      const stroke = getStroke();
      const accent = getAccent();
      const secondary = getSecondary();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      traces.forEach((trace) => {
        ctx.strokeStyle = stroke;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.4;
        const segments = trace.points.length - 1;
        const target = progress * segments;

        for (let i = 0; i < segments; i++) {
          if (i > target) continue;
          const p0 = trace.points[i];
          const p1 = trace.points[i + 1];
          const isGrowing = i === Math.floor(target) && progress < 1;
          const f = isGrowing ? target - i : 1;
          const xEnd = p0.x + (p1.x - p0.x) * f;
          const yEnd = p0.y + (p1.y - p0.y) * f;

          if (i === trace.compIndex && !isGrowing) {
            const mx = (p0.x + p1.x) / 2;
            const my = (p0.y + p1.y) / 2;
            const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(mx - Math.cos(angle) * 18, my - Math.sin(angle) * 18);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(mx + Math.cos(angle) * 18, my + Math.sin(angle) * 18);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
            drawComponent(trace.type, trace.label, mx, my, Math.abs(p1.x - p0.x) > Math.abs(p1.y - p0.y), stroke, secondary);
          } else {
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(xEnd, yEnd);
            ctx.stroke();
          }
        }

        const startPt = trace.points[0];
        ctx.fillStyle = secondary;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(startPt.x, startPt.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (progress >= 1) {
          const endPt = trace.points[trace.points.length - 1];
          ctx.beginPath();
          ctx.arc(endPt.x, endPt.y, 2.5, 0, Math.PI * 2);
          ctx.fill();

          if (!prefersReduced) {
            trace.timer += 0.4;
            if (trace.timer > 95) {
              trace.particles.push({
                segment: 0,
                progress: 0,
                speed: 0.008 + Math.random() * 0.006,
                val: packets[Math.floor(Math.random() * packets.length)],
              });
              trace.timer = 0;
            }
            ctx.globalAlpha = 0.85;
            ctx.font = "bold 9px 'Share Tech Mono', monospace";
            ctx.fillStyle = accent;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let p = trace.particles.length - 1; p >= 0; p--) {
              const part = trace.particles[p];
              part.progress += part.speed;
              if (part.progress >= 1) {
                part.progress = 0;
                part.segment += 1;
              }
              if (part.segment >= trace.points.length - 1) {
                trace.particles.splice(p, 1);
                continue;
              }
              if (part.segment === trace.compIndex && part.progress > 0.25 && part.progress < 0.75) continue;
              const p0 = trace.points[part.segment];
              const p1 = trace.points[part.segment + 1];
              ctx.fillText(part.val, p0.x + (p1.x - p0.x) * part.progress, p0.y + (p1.y - p0.y) * part.progress);
            }
          }
        }
      });

      ctx.globalAlpha = 1;
      if (!prefersReduced) rafId = requestAnimationFrame(renderFrame);
    };

    buildTraces();
    renderFrame(performance.now());
    const onResize = () => {
      buildTraces();
      if (prefersReduced) renderFrame(performance.now());
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
