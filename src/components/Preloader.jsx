import { useState, useEffect } from 'react';
import './Preloader.css';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show logo, hold, then fade
    const timer = setTimeout(() => setLoading(false), 1500); 
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className={`preloader-wrapper ${!loading ? 'hide' : ''}`}>
      <div className="preloader-content">
        <img src="/tempo-t-logo.png" alt="T" className="big-t-img" />
      </div>
    </div>
  );
}
