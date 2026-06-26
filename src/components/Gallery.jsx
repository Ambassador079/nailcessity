import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'

const { gallery } = SITE_CONFIG
const categories = ['All', ...new Set(gallery.map((g) => g.category))]

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = active === 'All' ? gallery : gallery.filter((g) => g.category === active)

  const openLightbox = (item) => {
    const index = filtered.findIndex((g) => g.id === item.id)
    setLightboxIndex(index)
  }

  const closeLightbox = () => setLightboxIndex(null)

  const goPrev = (e) => {
    e.stopPropagation()
    setLightboxIndex((p) => (p - 1 + filtered.length) % filtered.length)
  }

  const goNext = (e) => {
    e.stopPropagation()
    setLightboxIndex((p) => (p + 1) % filtered.length)
  }

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (lightboxIndex === null) return
    if (e.key === 'ArrowLeft') setLightboxIndex((p) => (p - 1 + filtered.length) % filtered.length)
    if (e.key === 'ArrowRight') setLightboxIndex((p) => (p + 1) % filtered.length)
    if (e.key === 'Escape') closeLightbox()
  }

  return (
    <section id="gallery" className="py-28 bg-noir-300" onKeyDown={handleKeyDown} tabIndex={-1}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Our Work</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light">
            The <span className="italic" style={{ color: '#FF4F87' }}>Portfolio</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-5 py-2.5 text-xs tracking-widest uppercase font-body transition-all duration-200 rounded-full border ${
                active === cat
                  ? 'text-white border-transparent'
                  : 'border-white/10 text-champagne/50 hover:border-champagne/30 hover:text-champagne'
              }`}
              style={active === cat ? {
                background: 'linear-gradient(135deg, #FF4F87, #c83372)',
                boxShadow: '0 4px 16px rgba(255,79,135,0.3)',
              } : {}}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => openLightbox(item)}
                className={`relative overflow-hidden cursor-pointer group rounded-xl ${
                  i % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                }`}
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-noir-300/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ZoomIn size={14} className="text-white/80" />
                    <span className="text-white text-xs tracking-widest uppercase font-body">{item.category}</span>
                  </div>
                </div>
                {/* Pink border on hover */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-pink-400/30 transition-all duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            style={{ background: 'rgba(13,11,14,0.97)', backdropFilter: 'blur(24px)' }}
          >
            {/* Close */}
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center text-champagne/60 hover:text-white transition-all z-20"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <X size={18} />
            </motion.button>

            {/* Prev */}
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={goPrev}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full flex items-center justify-center text-champagne/60 hover:text-white transition-all z-20"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Next */}
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={goNext}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full flex items-center justify-center text-champagne/60 hover:text-white transition-all z-20"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <ChevronRight size={20} />
            </motion.button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[82vh] w-full"
              >
                <img
                  src={filtered[lightboxIndex].url.replace('w=600', 'w=1200')}
                  alt={filtered[lightboxIndex].alt}
                  className="w-full max-h-[78vh] object-contain rounded-xl"
                  style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }}
                />
                <div className="flex items-center justify-between mt-4 px-1">
                  <p className="text-champagne/50 text-xs tracking-widest uppercase font-body">
                    {filtered[lightboxIndex].category} · {filtered[lightboxIndex].alt}
                  </p>
                  <p className="text-champagne/30 text-xs font-body">
                    {lightboxIndex + 1} / {filtered.length}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
