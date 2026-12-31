/* --- Floating Nokia 5110 style LCD scroll progress meter --- */
export default function FloatingLcdMeter({ scrollProgress = 0, scrollY = 0 }) {
  const tempVal = (24.8 + Math.sin(scrollY / 350) * 0.7).toFixed(1);

  return (
    <div className="floating-lcd-meter" aria-hidden="true">
      <div className="lcd-glass">
        <div className="lcd-row">POS: <span id="lcd-scroll">{String(scrollProgress).padStart(2, '0')}</span>% // CH0</div>
        <div className="lcd-row">VCC:5.0V TMP:<span id="lcd-temp">{tempVal}</span>C</div>
      </div>
      <div className="lcd-screws">
        <span className="lcd-screw tl">+</span>
        <span className="lcd-screw tr">+</span>
        <span className="lcd-screw bl">+</span>
        <span className="lcd-screw br">+</span>
      </div>
    </div>
  );
}
