import { ArrowRight, PlayCircle } from 'lucide-react';
import VideoIntro from './VideoIntro';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>
      
      <div className="container hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: '80px', position: 'relative', zIndex: 10 }}>
        <div className="badge fade-in" style={{ animationDelay: '0.1s', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
          <span className="live-dot"></span>
          Now accepting new members
        </div>
        
        <h1 className="hero-title fade-in" style={{ animationDelay: '0.2s', alignSelf: 'center' }}>
          Master the Markets with <br/> 
          <span className="text-glow golden-text">Precision & Edge</span>
        </h1>
        
        <p className="hero-subtitle fade-in" style={{ animationDelay: '0.3s', maxWidth: '600px', margin: '0 auto 16px auto' }}>
          Steal the exact strategies that took countless traders to guaranteed success. No fluff. Just proven IFVG execution and live mentorship.
        </p>

        <div className="fade-in" style={{ animationDelay: '0.4s', width: '100%', maxWidth: '800px', margin: '0 auto 32px auto' }}>
          <VideoIntro />
        </div>
        
        <div className="hero-ctas fade-in" style={{ animationDelay: '0.5s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '100%', maxWidth: '350px', margin: '0 auto' }}>
          <a href="https://whop.com/checkout/6MmUiWzSFT3eK4ezCN-ITaF-CvzL-hhTp-Q3fNxbsW4bqf/" target="_blank" rel="noopener noreferrer" className="btn-primary golden-btn w-full hover-float" style={{ fontSize: '20px', padding: '16px 24px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>
            Start Free Trial <PlayCircle size={22} style={{marginLeft: '12px'}}/>
          </a>
          <a href="https://discord.gg/3ddzKca35" target="_blank" rel="noopener noreferrer" className="hover-float" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', textDecoration: 'underline', marginTop: '4px' }}>
            join free discord
          </a>
        </div>
      </div>
    </section>
  );
}
