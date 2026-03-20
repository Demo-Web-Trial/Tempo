import { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import './UrgencyBanner.css';

export default function UrgencyBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 12
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev; // timer hits zero
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="urgency-banner">
      <div className="container urgency-content">
        <div className="urgency-text">
          <AlertTriangle size={20} className="warning-icon" />
          <span><strong>Limited Spots Remaining:</strong> Next mentorship cohort closes soon.</span>
        </div>
        
        <div className="countdown">
          <div className="time-block">
            <span className="time-val">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="time-label">HRS</span>
          </div>
          <span className="time-sep">:</span>
          <div className="time-block">
            <span className="time-val">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="time-label">MIN</span>
          </div>
          <span className="time-sep">:</span>
          <div className="time-block">
            <span className="time-val">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="time-label">SEC</span>
          </div>
        </div>
        
        <a href="#offer" className="btn-primary banner-btn">Claim Your Spot</a>
      </div>
    </div>
  );
}
