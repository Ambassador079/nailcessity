import { SITE_CONFIG } from '../config.js'

/**
 * Logo component — swap your logo without touching the layout.
 *
 * Priority:
 *   1. logoSvg  — pass an imported SVG React component in config.js
 *   2. logoUrl  — pass a PNG/SVG URL in config.js
 *   3. fallback — renders the styled text logo
 *
 * Container is always {logoWidth}×{logoHeight}px so layout never shifts.
 */
export default function Logo({ className = '' }) {
  const { businessName, logoUrl, logoSvg: LogoSvg, logoWidth, logoHeight } = SITE_CONFIG

  const containerStyle = {
    width: logoWidth,
    height: logoHeight,
    display: 'flex',
    alignItems: 'center',
  }

  if (LogoSvg) {
    return (
      <div style={containerStyle} className={className}>
        <LogoSvg style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
    )
  }

  if (logoUrl) {
    return (
      <div style={containerStyle} className={className}>
        <img
          src={logoUrl}
          alt={businessName}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    )
  }

  // Default text logo
  return (
    <div style={containerStyle} className={`items-center gap-2.5 ${className}`}>
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #FF4F87 0%, #c83372 100%)' }}>
        <span className="font-display text-white font-bold text-sm leading-none">N</span>
      </div>
      <span className="font-display text-champagne-light text-lg font-medium tracking-wide leading-none whitespace-nowrap">
        Nailcessity
      </span>
    </div>
  )
}
