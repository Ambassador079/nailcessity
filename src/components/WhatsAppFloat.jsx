import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl transition-colors"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} className="text-white" />

      {/* Pulse ring */}
      <motion.span
        animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
        className="absolute inset-0 rounded-full bg-green-400"
      />
    </motion.a>
  )
}
