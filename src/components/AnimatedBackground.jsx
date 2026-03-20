import './AnimatedBackground.css';

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">
      {/* Subtle neon grid */}
      <div className="neon-grid"></div>

      {/* Floating geometric shapes */}
      <div className="geo-shape shape-1"></div>
      <div className="geo-shape shape-2"></div>
      <div className="geo-shape shape-3"></div>
      <div className="geo-shape shape-4"></div>
      <div className="geo-shape shape-5"></div>
      <div className="geo-shape shape-6"></div>
      <div className="geo-shape shape-7"></div>
      <div className="geo-shape shape-8"></div>

      {/* Neon blue streaks */}
      <div className="streak streak-1"></div>
      <div className="streak streak-2"></div>
      <div className="streak streak-3"></div>
      <div className="streak streak-4"></div>
      <div className="streak streak-5"></div>
      <div className="streak streak-6"></div>
      <div className="streak streak-7"></div>

      {/* Diagonal streaks */}
      <div className="streak streak-diag-1"></div>
      <div className="streak streak-diag-2"></div>

      {/* Metallic vertical light rays */}
      <div className="light-ray ray-1"></div>
      <div className="light-ray ray-2"></div>
      <div className="light-ray ray-3"></div>
      <div className="light-ray ray-4"></div>
      <div className="light-ray ray-5"></div>

      {/* Ambient neon glows */}
      <div className="ambient-glow glow-tl"></div>
      <div className="ambient-glow glow-br"></div>
      <div className="ambient-glow glow-center"></div>
      <div className="ambient-glow glow-mid-left"></div>
    </div>
  );
}
