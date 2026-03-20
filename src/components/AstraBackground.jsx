import React from 'react';

export default function AstraBackground() {
  return (
    <div 
      className="video-background-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundColor: '#000'
      }}
    >
      <iframe 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '100vw',
          height: '100vh',
          /* The scale trick prevents edge letterboxing and hides YouTube branding/UI that might flash */
          transform: 'translate(-50%, -50%) scale(1.5) scaleX(1.1) scaleY(1.1)', 
          pointerEvents: 'none',
          border: 'none',
          opacity: 0.8
        }}
        src="https://www.youtube.com/embed/saJJOLTk05A?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=saJJOLTk05A&modestbranding=1&playsinline=1"
        allow="autoplay; encrypted-media"
        title="Background Video"
      />
      {/* Dark overlay to ensure text readability */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(11, 14, 20, 0.7), rgba(11, 14, 20, 0.95))',
          zIndex: 1
        }}
      />
    </div>
  );
}
