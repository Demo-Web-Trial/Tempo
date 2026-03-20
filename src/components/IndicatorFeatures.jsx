import { useState } from 'react';
import { Target, CheckCircle, BarChart, Settings, Award, ChevronDown } from 'lucide-react';

export default function IndicatorFeatures() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const features = [
    {
      icon: <Target size={24} />,
      title: "All IFVG & FVG in Real-Time",
      desc: "Instantly marks out all Inversion Fair Value Gaps and standard FVGs so you never miss a zone."
    },
    {
      icon: <BarChart size={24} />,
      title: "SMT Automatically Mapped",
      desc: "Smart Money Technique divergence automatically identified and highlighted on your chart."
    },
    {
      icon: <Award size={24} />,
      title: "Built-in Tempo Rating Guide",
      desc: "Not all setups are equal. Built-in grading helps you take only A+ setups."
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Automatic Sizing Tool",
      desc: "Calculates your exact lot size based on your risk parameters parameters instantly."
    },
    {
      icon: <Settings size={24} />,
      title: "20+ Customizable Settings",
      desc: "Ultimate clarity. Adjust colors, lines, and alerts to perfectly match your trading style."
    }
  ];

  return (
    <div className="indicator-text fade-in" style={{ padding: '60px 0', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <h2 className="section-title">Tempo's <span className="text-glow">IFVG Mastery Tool</span></h2>
      <p className="section-subtitle">
        Use the exact indicator that Tempo Trades uses every day that helped him become a profitable trader. Access the ultimate edge.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '700px', margin: '40px auto 0 auto', textAlign: 'left' }}>
        {features.map((f, i) => (
          <div 
            key={i} 
            className="ind-feature-card glow-box hover-float" 
            onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
            style={{ 
              cursor: 'pointer', 
              padding: '24px', 
              borderRadius: '16px', 
              display: 'flex', 
              flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ padding: '12px', background: 'rgba(29, 78, 216, 0.1)', borderRadius: '12px', color: 'var(--golden-main)' }}>
                  {f.icon}
                </div>
                <h3 className="golden-text" style={{ fontSize: '24px', margin: 0, fontWeight: '800' }}>{f.title}</h3>
              </div>
              <ChevronDown 
                size={24} 
                style={{ 
                  color: 'var(--golden-main)', 
                  transform: expandedIndex === i ? 'rotate(180deg)' : 'rotate(0deg)', 
                  transition: 'transform 0.3s ease' 
                }} 
              />
            </div>
            
            <div style={{
              maxHeight: expandedIndex === i ? '200px' : '0px',
              opacity: expandedIndex === i ? 1 : 0,
              overflow: 'hidden',
              transition: 'all 0.3s ease-in-out',
              marginTop: expandedIndex === i ? '16px' : '0px',
              paddingLeft: '68px'
            }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', lineHeight: '1.6', margin: 0 }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="indicator-ctas" style={{ justifyContent: 'center', marginTop: '40px' }}>
        <a href="https://whop.com/checkout/plan_b9t4D3C5n7T8R" target="_blank" rel="noopener noreferrer" className="btn-primary hero-btn">
          Get The Indicator Now
        </a>
      </div>
    </div>
  );
}
