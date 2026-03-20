import React from 'react';

// === Social Icons ===
export const InstagramIcon = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export const TikTokIcon = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
  </svg>
);

export const YouTubeIcon = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff"></polygon>
  </svg>
);

export const DiscordIcon = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 127.14 96.36" fill="currentColor" className={className}>
    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a67.59,67.59,0,0,1-10.87,5.19,77.7,77.7,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.16,46,96.06,53,91.08,65.69,84.69,65.69Z" />
  </svg>
);

export const WhopIcon = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="2 7 8 18 12 9 16 18 22 7"></polyline>
  </svg>
);

// === Prop Firm SVG Logos (Brand-Accurate) ===

// APEX — Blue triangle with signature branding
export const ApexLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 22h20L12 2z" fill="#2563EB" />
      <path d="M12 9l-4.5 9h9L12 9z" fill="#1E40AF" />
    </svg>
    <span style={{ fontSize: '22px', fontWeight: '800', color: '#fff', letterSpacing: '3px' }}>APEX</span>
  </div>
);

// TOPSTEP — Gold shield with blue crown (brand colors: #D4A843 gold, #4A7AB5 blue)
export const TopstepLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="36" height="40" viewBox="0 0 36 40" fill="none">
      {/* Shield */}
      <path d="M18 38C18 38 3 30 3 16V6l15-4 15 4v10c0 14-15 22-15 22z" fill="none" stroke="#D4A843" strokeWidth="2.5"/>
      {/* Crown */}
      <path d="M10 8l3-5 5 3 5-3 3 5" fill="none" stroke="#4A7AB5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Bar chart inside shield */}
      <rect x="11" y="18" width="4" height="10" rx="1" fill="#D4A843" opacity="0.8"/>
      <rect x="16" y="14" width="4" height="14" rx="1" fill="#D4A843"/>
      <rect x="21" y="20" width="4" height="8" rx="1" fill="#D4A843" opacity="0.6"/>
    </svg>
    <span style={{ fontSize: '22px', fontWeight: '800', color: '#fff', letterSpacing: '1px' }}>topstep</span>
  </div>
);

// MFF — My Funded Futures (green accent)
export const MFFLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
    <span style={{ fontWeight: '500', fontSize: '22px', color: '#fff' }}>My</span>
    <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#10B981' }}>Funded</span>
    <span style={{ fontWeight: '500', fontSize: '22px', color: '#fff' }}>Futures</span>
  </div>
);

// BULENOX — Dark blue circle with "b" (brand: #1B3A5C)
export const BulenoxLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="17" fill="#1B3A5C" />
      <text x="18" y="24" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold" fill="#fff">b</text>
    </svg>
    <span style={{ fontSize: '22px', fontWeight: '700', color: '#1B3A5C', letterSpacing: '1px' }}>bulenox</span>
  </div>
);

// TRADEIFY — Green bar chart icon
export const TradeifyLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="12" width="4" height="8" rx="1" fill="#10B981"/>
      <rect x="10" y="6" width="4" height="14" rx="1" fill="#10B981"/>
      <rect x="16" y="9" width="4" height="11" rx="1" fill="#10B981"/>
    </svg>
    <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#fff' }}>tradeify</span>
  </div>
);

// TAKEPROFIT — White + Green text combo
export const TakeProfitLogo = ({ className }) => (
  <div className={className} style={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}>
    <div style={{ display: 'flex', gap: '4px', color: '#fff', fontSize: '18px', fontWeight: '600' }}>
      TAKE<span style={{ color: '#10B981' }}>PROFIT</span>
    </div>
    <span style={{ fontSize: '11px', letterSpacing: '2px', color: '#999' }}>TRADER</span>
  </div>
);
