import { InstagramIcon, TikTokIcon, YouTubeIcon, DiscordIcon, WhopIcon } from './SvgIcons';
import './SocialSidebar.css';

export default function SocialSidebar() {
  return (
    <div className="social-sidebar">
      <a href="https://www.instagram.com/tempoict?igsh=M3RsZXcyNW11cHdt" target="_blank" rel="noopener noreferrer" className="social-icon">
        <InstagramIcon size={24} />
      </a>
      <a href="https://www.tiktok.com/@tempotrades?_r=1&_t=ZS-94q09jZEM5P" target="_blank" rel="noopener noreferrer" className="social-icon">
        <TikTokIcon size={24} />
      </a>
      <a href="https://discord.gg/3ddzKca35" target="_blank" rel="noopener noreferrer" className="social-icon">
        <DiscordIcon size={24} />
      </a>
      <a href="https://www.youtube.com/@TempoTrades" target="_blank" rel="noopener noreferrer" className="social-icon">
        <YouTubeIcon size={24} />
      </a>
      <a href="https://whop.com/joined/tempotrades/" target="_blank" rel="noopener noreferrer" className="social-icon">
        <WhopIcon size={22} />
      </a>
    </div>
  );
}
