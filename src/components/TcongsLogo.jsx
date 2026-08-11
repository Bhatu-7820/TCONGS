import React from 'react';

export default function TcongsLogo({ size = 'default', showText = true, className = '' }) {
  const iconSize = size === 'large' ? 48 : size === 'small' ? 28 : 36;
  const textSize = size === 'large' ? '1.4rem' : size === 'small' ? '0.85rem' : '1.05rem';
  const subSize = size === 'large' ? '0.7rem' : size === 'small' ? '0.5rem' : '0.6rem';

  return (
    <div className={`tcongs-logo-component ${className}`} style={{ display: 'flex', alignItems: 'center', gap: size === 'large' ? '0.85rem' : '0.6rem' }}>
      {/* SVG Logo Mark */}
      <svg width={iconSize} height={iconSize} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Orange triangle top-left */}
        <polygon points="15,8 30,8 22,22" fill="#F5A623" />
        {/* Red triangle */}
        <polygon points="28,18 42,18 35,35" fill="#E74C3C" />
        {/* Green triangle small */}
        <polygon points="8,20 18,20 13,30" fill="#7CB342" />
        {/* Gray square */}
        <rect x="42" y="18" width="14" height="14" fill="#9E9E9E" rx="1" />
        {/* Main "t" letterform in navy blue */}
        <path d="M20,35 L20,90 Q20,95 25,95 L50,95 Q55,95 55,90 L55,55 L70,55 L70,42 L20,42 Z" fill="#1A5276" />
        {/* Inner curve of t */}
        <path d="M35,55 L35,80 Q35,85 40,85 L50,85 Q52,85 52,82 L52,55 Z" fill="white" />
        {/* Orange dot accent */}
        <circle cx="78" cy="85" r="5" fill="#F5A623" />
      </svg>

      {/* Text */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: textSize,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: 'var(--color-brand-navy)',
          }}>TCONGS</span>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: subSize,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: 'var(--color-brand-orange)',
            marginTop: '2px',
          }}>INFOTECH</span>
        </div>
      )}
    </div>
  );
}
