import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'

const { faqs } = SITE_CONFIG

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-28 bg-noir-300">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Got Questions?</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light">
            We Have <span className="italic" style={{ color: '#FF4F87' }}>Answers.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="overflow-hidden rounded-xl transition-all duration-300"
              style={{
                background: open === i ? 'rgba(255,79,135,0.04)' : 'rgba(255,255,255,0.03)',
                border: open === i ? '1px solid rgba(255,79,135,0.15)' : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-6 py-5 px-6 text-left group"
              >
                <span className={`font-body text-base leading-snug transition-colors duration-200 ${
                  open === i ? 'text-champagne-light' : 'text-champagne/70 group-hover:text-champagne'
                }`}>
                  {faq.q}
                </span>
                <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                  open === i ? 'text-white' : 'border border-white/15 text-champagne/40'
                }`}
                  style={open === i ? { background: 'linear-gradient(135deg, #FF4F87, #c83372)' } : {}}>
                  {open === i ? <Minus size={12} /> : <Plus size={12} />}
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-champagne/55 font-body text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
