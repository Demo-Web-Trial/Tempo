import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand" style={{ textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Link to="/" className="brand-logo" style={{ marginBottom: '16px' }}>
            <span className="logo-t">T</span>
            <span className="logo-text">Tempo<span>Trades</span></span>
          </Link>
          <p className="footer-desc" style={{ maxWidth: '400px', margin: '0 auto' }}>
            Do you know what T stands for in Tempo?<br/>The Money Making Machine
          </p>
        </div>
      </div>
      <div className="footer-bottom container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Privacy Policy</Link>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Terms of Service</Link>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Refund Policy</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} TempoTrades. All rights reserved.</p>
        <p className="risk-text">
          Futures and forex trading contains substantial risk and is not for every investor. An investor could potentially lose all or more than the initial investment. Risk capital is money that can be lost without jeopardizing ones' financial security or life style. Only risk capital should be used for trading and only those with sufficient risk capital should consider trading. Past performance is not necessarily indicative of future results.
        </p>
      </div>
    </footer>
  );
}
