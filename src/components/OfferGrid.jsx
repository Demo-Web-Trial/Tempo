import { Check } from 'lucide-react';
import './OfferGrid.css';

export default function OfferGrid() {
  return (
    <section className="offer-section" id="offer">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Join The Premium Discord</h2>
          <p className="section-subtitle">Live entries, real-time breakdowns, and daily mentorship.</p>
        </div>
        
        <div className="offer-grid" style={{ display: 'flex', justifyContent: 'center' }}>
          {/* Course Plan */}

          {/* Discord Plan */}
          <div className="offer-card glow-box premium-card" style={{ maxWidth: '500px', width: '100%' }}>
            <div className="popular-badge">Now Open</div>
            <div className="offer-type">Community & Signals</div>
            <h3 className="offer-name">Premium Discord</h3>
            <div className="offer-price">$80 <span>/ month</span></div>
            <p className="offer-desc">Live entries, exits, and real-time breakdowns. Trade alongside a community of funded traders every single day.</p>
            
            <ul className="feature-list">
              <li><Check size={18} className="check-icon" /> Daily Live Trading Voice Chats</li>
              <li><Check size={18} className="check-icon" /> Exact Entries & Exits Alerts</li>
              <li><Check size={18} className="check-icon" /> Pre-market analysis & Watchlists</li>
              <li><Check size={18} className="check-icon" /> 1-on-1 Q&A sessions</li>
            </ul>
            
            <a href="https://whop.com/checkout/6MmUiWzSFT3eK4ezCN-ITaF-CvzL-hhTp-Q3fNxbsW4bqf/" target="_blank" rel="noopener noreferrer" className="btn-primary offer-btn glow-btn golden-btn text-black flex justify-center text-center">Start 7-Day Free Trial</a>
            <p className="trial-text">Cancel anytime. Code: <strong>TempoTrades</strong> for 10% off.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
