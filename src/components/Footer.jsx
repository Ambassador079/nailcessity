import { SITE_CONFIG } from '../config.js'
import Logo from './Logo.jsx'

export default function Footer() {
  const { phone, social, businessName } = SITE_CONFIG
  const year = new Date().getFullYear()

  return (
    <footer className="bg-noir-300 border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <Logo />

          {/* Center */}
          <p className="text-champagne/20 text-xs font-body tracking-widest uppercase text-center">
            © {year} {businessName} · All rights reserved
          </p>

          {/* Phone */}
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-champagne/30 hover:text-pink-400 text-xs font-body tracking-wide transition-colors"
          >
            {phone}
          </a>
        </div>
      </div>
    </footer>
  )
}
