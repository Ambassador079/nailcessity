import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'

const { testimonials } = SITE_CONFIG

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = useCallback((direction) => {
    setDir(direction)
    setCurrent((p) => (p + direction + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 6000)
    return () => clearInterval(t)
  }, [go, paused])

  const prev = testimonials[(current - 1 + testimonials.length) % testimonials.length]
  const next = testimonials[(current + 1) % testimonials.length]

  return (
    <section className="py-32 bg-noir-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">Client Stories</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light">
            Real Women,<br />
            <span className="italic" style={{ color: '#FF4F87' }}>Real Results.</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Ghost cards for depth */}
          <div className="hidden lg:block absolute left-0 top-8 w-64 opacity-20 scale-90 origin-right pointer-events-none z-0">
            <TestimonialCard t={prev} mini />
          </div>
          <div className="hidden lg:block absolute right-0 top-8 w-64 opacity-20 scale-90 origin-left pointer-events-none z-0">
            <TestimonialCard t={next} mini />
          </div>

          {/* Main card */}
          <div className="relative z-10 mx-auto max-w-2xl">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                initial={{ opacity: 0, x: dir * 100, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -100, scale: 0.96 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              >
                <TestimonialCard t={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={() => go(-1)}
              className="w-11 h-11 rounded-full border border-white/10 hover:border-pink-400/50 flex items-center justify-center text-champagne/40 hover:text-pink-400 transition-all duration-200 hover:bg-pink-400/5"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i) }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 h-2' : 'w-2 h-2 bg-white/15 hover:bg-white/30'
                  }`}
                  style={i === current ? { background: 'linear-gradient(90deg, #FF4F87, #c83372)' } : {}}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-11 h-11 rounded-full border border-white/10 hover:border-pink-400/50 flex items-center justify-center text-champagne/40 hover:text-pink-400 transition-all duration-200 hover:bg-pink-400/5"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ t, mini = false }) {
  return (
    <motion.div
      whileHover={mini ? {} : { y: -4 }}
      transition={{ duration: 0.3 }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.09)',
        boxShadow: mini ? 'none' : '0 24px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,79,135,0.06)',
      }}
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #FF4F87 40%, #F8BBD9 70%, transparent)' }} />

      <div className={`p-8 ${mini ? 'p-6' : 'md:p-10'}`}>
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} size={14} className="fill-current" style={{ color: '#FF4F87' }} />
          ))}
        </div>

        {/* Quote icon */}
        <div className="mb-4">
          <Quote size={24} className="opacity-20" style={{ color: '#FF4F87' }} />
        </div>

        {/* Text */}
        <blockquote className="font-display text-xl md:text-2xl font-light text-champagne-light leading-relaxed italic mb-8">
          {t.text}
        </blockquote>

        {/* Client info */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/8">
          {t.photo ? (
            <img
              src={t.photo}
              alt={t.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-pink-400/20"
            />
          ) : (
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-display text-lg font-medium"
              style={{ background: 'linear-gradient(135deg, #FF4F87, #c83372)' }}>
              {t.name[0]}
            </div>
          )}
          <div>
            <p className="text-champagne font-body text-sm font-semibold tracking-wide">{t.name}</p>
            <p className="text-champagne/40 text-xs tracking-widest uppercase font-body mt-0.5">{t.service}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
