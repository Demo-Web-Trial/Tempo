import { CheckCircle, TrendingUp, Users } from 'lucide-react';
import './ProofSection.css';

export default function ProofSection() {
  return (
    <section className="proof-section" id="proof">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Verified Results. No BS.</h2>
          <p className="section-subtitle">Real traders, real accounts, real payouts generated using our signature IFVG strategies.</p>
        </div>

        <div className="metrics-grid">
          <div className="metric-card glow-box hover-float">
            <TrendingUp size={32} className="metric-icon" style={{color: 'var(--golden-main)'}} />
            <h3 className="golden-text" style={{fontSize: '48px', margin: '16px 0 8px 0'}}>82%</h3>
            <p>Average Win Rate</p>
          </div>
          <div className="metric-card glow-box hover-float">
            <CheckCircle size={32} className="metric-icon" style={{color: 'var(--golden-main)'}} />
            <h3 className="golden-text" style={{fontSize: '48px', margin: '16px 0 8px 0'}}>1:3</h3>
            <p>Min. Risk to Reward</p>
          </div>
          <div className="metric-card glow-box hover-float">
            <Users size={32} className="metric-icon" style={{color: 'var(--golden-main)'}} />
            <h3 className="golden-text" style={{fontSize: '48px', margin: '16px 0 8px 0'}}>5,000+</h3>
            <p>Active Members</p>
          </div>
        </div>

        <div className="payouts-gallery">
          <div className="gallery-header">
            <h3 className="golden-text" style={{fontSize: '28px'}}>Recent Member Payouts</h3>
          </div>
          <div className="payout-cards">
            {/* These are placeholders that would be replaced by actual screenshot images */}
            <div className="payout-proof glow-box">
              <div className="payout-amount golden-text">$12,450</div>
              <div className="payout-firm">Apex Funding</div>
              <div className="payout-user">@TrxderMike</div>
            </div>
            <div className="payout-proof glow-box">
              <div className="payout-amount golden-text">$8,200</div>
              <div className="payout-firm">Topstep</div>
              <div className="payout-user">@SarahFX</div>
            </div>
            <div className="payout-proof glow-box">
              <div className="payout-amount golden-text">$25,000</div>
              <div className="payout-firm">Alpha Futures</div>
              <div className="payout-user">@CapitalGains</div>
            </div>
          </div>
          <div className="trusted-banner">
            <p>"Trusted by 5,000+ traders globally to pass evaluations and keep live accounts."</p>
          </div>
        </div>
      </div>
    </section>
  );
}
