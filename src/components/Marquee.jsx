import { motion } from 'framer-motion'

const items = [
  'Nails', '✦', 'Lash Extensions', '✦', 'Brow Shaping', '✦',
  'Tattoo Studio', '✦', 'Hair Styling', '✦', 'Waxing', '✦',
  'Piercings', '✦', 'Beauty Training', '✦', 'Content Studio', '✦',
]

const doubled = [...items, ...items]

export default function Marquee() {
  return (
    <div className="py-4 overflow-hidden relative"
      style={{ background: 'linear-gradient(135deg, #FF4F87, #c83372)' }}>
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #FF4F87, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #c83372, transparent)' }} />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        className="flex whitespace-nowrap"
      >
        {doubled.map((item, i) => (
          <span key={i} className="text-white/85 text-xs tracking-widest2 uppercase font-body px-6">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
