import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'

const { hero, address } = SITE_CONFIG

export default function Hero() {
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveImg((p) => (p + 1) % hero.images.length), 5000)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const headlineParts = hero.headline.split('\n')

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeImg}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={hero.images[activeImg]}
            alt="Nailcessity Beauty Studio"
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, #111111 0%, rgba(17,17,17,0.65) 50%, rgba(17,17,17,0.25) 100%)' }} />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(17,17,17,0.80) 0%, transparent 60%)' }} />
          {/* Subtle pink vignette */}
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(255,79,135,0.04), transparent)' }} />
        </motion.div>
      </AnimatePresence>

      {/* Decorative vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-20 opacity-50"
          style={{ background: 'linear-gradient(to bottom, transparent, #FF4F87)' }} />
        <span
          className="text-champagne/30 text-xs tracking-widest3 uppercase font-body"
          style={{ writingMode: 'vertical-rl' }}
        >
          Luxury Beauty Studio
        </span>
        <div className="w-px h-20 opacity-50"
          style={{ background: 'linear-gradient(to top, transparent, #FF4F87)' }} />
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-32 right-8 hidden md:flex flex-col gap-2 z-10">
        {hero.images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveImg(i)}
            className={`rounded-full transition-all duration-300 ${
              i === activeImg ? 'h-8 w-1.5' : 'h-3 w-1.5 bg-white/20'
            }`}
            style={i === activeImg ? { background: 'linear-gradient(to bottom, #FF4F87, #c83372)' } : {}}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-32 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="section-label mb-6"
          >
            ✦ {address}
          </motion.p>

          {/* Headline */}
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-light text-champagne-light leading-none mb-8">
            {headlineParts.map((part, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.7, ease: 'easeOut' }}
                className="block"
              >
                {i === 0 ? (
                  <>
                    <span className="italic" style={{ color: '#FF4F87' }}>{part.split(' ')[0]}</span>
                    {' '}
                    <span>{part.split(' ').slice(1).join(' ')}</span>
                  </>
                ) : (
                  part
                )}
              </motion.span>
            ))}
          </h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-champagne/50 text-sm tracking-widest uppercase font-body mb-10"
          >
            {hero.sub}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button onClick={() => scrollTo('#booking')} className="btn-primary">
              {hero.ctaBook}
            </button>
            <button onClick={() => scrollTo('#services')} className="btn-ghost">
              {hero.ctaServices}
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo('#services')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-champagne/40 hover:text-champagne transition-colors"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  )
}
