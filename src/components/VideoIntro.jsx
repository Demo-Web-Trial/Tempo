import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import './VideoIntro.css';

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        // Unmute on first manual play to satisfy "clear volume" request
        videoRef.current.muted = false;
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <section className="video-section">
      <div className="container">
        <div className="video-header text-center">
          <h2 className="section-title">See Inside The Mentorship</h2>
          <p className="section-subtitle">Watch how we consistently pull profits from the market using IFVG.</p>
        </div>
        
        <div className="video-container glow-box" onClick={togglePlay}>
          <video 
            ref={videoRef}
            src="https://s3.us-east-2.amazonaws.com/assets.whop.com/uploads/2024-10-17/user_4131425_d726189f-75a0-486b-9a55-4e5cf3d66ebd.mp4#t=0.1"
            autoPlay 
            muted 
            loop 
            playsInline 
            controls={false} // Removed native controls to guarantee clicking anywhere toggles play/pause completely
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="main-video"
            style={{ cursor: 'pointer' }}
          ></video>
        </div>
      </div>
    </section>
  );
}
