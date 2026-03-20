import { MonitorPlay, Target, Crosshair, BarChart2, TrendingUp } from 'lucide-react';
import './WhatToExpect.css';

export default function WhatToExpect() {
  const points = [
    {
      icon: <MonitorPlay size={32} />,
      title: "Live Trading Daily",
      desc: "Trade live with me every weekday at 9:30am EST. Learn the backend process of a profitable trader—from psychology to my entire thought process going into every trade."
    },
    {
      icon: <Target size={32} />,
      title: "A Winning Strategy",
      desc: "Watch and learn the strategy that got me to profitability. That's also currently making me 33k monthly."
    },
    {
      icon: <Crosshair size={32} />,
      title: "Live Entries and Exits",
      desc: "Learn and master the knowledge behind a 6-figure trader. Understand the psychology behind every single entry and exit I take in the markets."
    },
    {
      icon: <BarChart2 size={32} />,
      title: "Technical Analysis",
      desc: "I will teach you technical analysis to get you miles ahead in profitability. From daily bias to different time frame analysis, ensuring success."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Long Term Trades",
      desc: "Follow my long term plan in life when it comes to the markets. See what I have thousands invested into that will set me up for the future."
    }
  ];

  return (
    <section className="expect-section" id="expect">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What To Expect</h2>
          <p className="section-subtitle">Everything you need to go from confused to consistently profitable.</p>
        </div>
        
        <div className="expect-grid">
          {points.map((point, index) => (
            <div className="expect-card glow-box hover-float" key={index}>
              <div className="expect-icon">{point.icon}</div>
              <h3 className="golden-text" style={{ fontSize: '20px', marginBottom: '8px' }}>{point.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
