import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { InstagramIcon, TikTokIcon, YouTubeIcon, DiscordIcon, WhopIcon } from './SvgIcons';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'glass scrolled' : ''}`}>
      <div className="top-banner">
        <a href="https://www.instagram.com/tempoict?igsh=M3RsZXcyNW11cHdt" target="_blank" rel="noopener noreferrer" className="hover-float" style={{color: '#E1306C'}} aria-label="Instagram">
          <InstagramIcon size={16} />
        </a>
        <a href="https://www.tiktok.com/@tempotrades?_r=1&_t=ZS-94q09jZEM5P" target="_blank" rel="noopener noreferrer" className="hover-float" style={{color: '#fff'}} aria-label="TikTok">
          <TikTokIcon size={16} />
        </a>
        <a href="https://discord.gg/3ddzKca35" target="_blank" rel="noopener noreferrer" className="hover-float" style={{color: '#5865F2'}} aria-label="Discord">
          <DiscordIcon size={16} />
        </a>
        <a href="https://www.youtube.com/@TempoTrades" target="_blank" rel="noopener noreferrer" className="hover-float" style={{color: '#FF0000'}} aria-label="YouTube">
          <YouTubeIcon size={16} />
        </a>
        <a href="https://whop.com/joined/tempotrades/" target="_blank" rel="noopener noreferrer" className="hover-float" style={{color: '#FF5A00'}} aria-label="Whop">
          <WhopIcon size={16} />
        </a>
      </div>
      <div className="container nav-content">
        <Link to="/" className="brand-logo">
          <span className="logo-t">T</span>
          <span className="logo-text">Tempo<span>Trades</span></span>
        </Link>
        
        <div className="desktop-nav">
          <Link to="/indicator" className="nav-link hover-float golden-text" style={{ textTransform: 'uppercase' }}>Indicator</Link>
          <Link to="/prop-firms" className="nav-link hover-float golden-text" style={{ textTransform: 'uppercase' }}>Prop Firms</Link>
          <Link to="/giveaway" className="nav-link hover-float golden-text" style={{ textTransform: 'uppercase' }}>Giveaway</Link>
          <Link to="/reviews" className="nav-link hover-float golden-text" style={{ textTransform: 'uppercase' }}>Reviews</Link>
          <Link to="/login" className="btn-primary join-btn hover-float">Log In</Link>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} color="#fff"/> : <Menu size={28} color="#fff"/>}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/indicator" className="mobile-link golden-text" style={{ textTransform: 'uppercase' }} onClick={() => setMobileMenuOpen(false)}>Indicator</Link>
          <Link to="/prop-firms" className="mobile-link golden-text" style={{ textTransform: 'uppercase' }} onClick={() => setMobileMenuOpen(false)}>Prop Firms</Link>
          <Link to="/giveaway" className="mobile-link golden-text" style={{ textTransform: 'uppercase' }} onClick={() => setMobileMenuOpen(false)}>Giveaway</Link>
          <Link to="/reviews" className="mobile-link golden-text" style={{ textTransform: 'uppercase' }} onClick={() => setMobileMenuOpen(false)}>Reviews</Link>
          <Link to="/login" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
        </div>
      )}
    </nav>
  );
}
