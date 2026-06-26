import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MessageCircle, ChevronDown, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '../config.js'
import { saveBooking, buildWhatsAppMessage } from '../utils/bookings.js'

const { services, whatsappNumber, bookingBg } = SITE_CONFIG

const INITIAL = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  notes: '',
}

export default function Booking() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required.'
    if (!form.phone.trim()) e.phone = 'Phone number is required.'
    if (!form.service) e.service = 'Please select a service.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  const handleSubmit = () => {
    if (!validate()) return
    saveBooking(form)
    const msg = buildWhatsAppMessage(form)
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`
    setWhatsappUrl(url)
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm(INITIAL)
    setErrors({})
    setSubmitted(false)
    setWhatsappUrl('')
  }

  const inputBase =
    'w-full bg-white/5 border text-champagne-light font-body text-sm px-4 py-3.5 outline-none transition-all duration-200 placeholder-champagne/25 rounded-xl backdrop-blur-sm focus:bg-white/8'

  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-400/60 focus:border-red-400' : 'border-white/10 focus:border-pink-400/60 focus:shadow-[0_0_0_3px_rgba(255,79,135,0.08)]'}`

  return (
    <section
      id="booking"
      className="relative py-32 overflow-hidden"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0">
        <img
          src={bookingBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-noir-300/96 via-noir-300/90 to-blush-900/80" />
        {/* Pink glow blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF4F87, transparent)' }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-8 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F8BBD9, transparent)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-24"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <Sparkles size={12} className="text-pink-400" />
              <span className="section-label">Reserve Your Spot</span>
            </div>

            <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light leading-tight mb-8">
              Ready for Your<br />
              <span className="italic" style={{ color: '#FF4F87' }}>Glow Up?</span>
            </h2>

            <div className="w-16 h-px mb-8" style={{ background: 'linear-gradient(90deg, #FF4F87, transparent)' }} />

            <p className="text-champagne/55 text-sm font-body leading-relaxed mb-10">
              Fill out the form and we'll connect with you on WhatsApp to confirm your appointment,
              discuss your needs, and finalise your booking. Quick, easy, and personal.
            </p>

            <div className="space-y-6">
              {[
                { step: '01', text: 'Fill out your details on the right.' },
                { step: '02', text: 'Get a pre-filled WhatsApp message ready to send.' },
                { step: '03', text: 'We confirm your slot and deposit details.' },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4 group">
                  <span className="font-display text-xl font-light leading-none mt-0.5 flex-shrink-0"
                    style={{ color: '#FF4F87' }}>
                    {s.step}
                  </span>
                  <p className="text-champagne/50 text-sm font-body leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp CTA */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 text-champagne/40 hover:text-champagne text-sm font-body transition-colors group"
            >
              <MessageCircle size={16} className="text-green-400 group-hover:scale-110 transition-transform" />
              Or message us directly on WhatsApp
            </a>
          </motion.div>

          {/* Right form — glass card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              {/* ── CONFIRMATION SCREEN ─────────────────────────────── */}
              {submitted ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative p-10 text-center rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,79,135,0.08)',
                  }}
                >
                  <div className="absolute inset-x-0 top-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, #FF4F87, transparent)' }} />

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
                    style={{ background: 'linear-gradient(135deg, rgba(255,79,135,0.15), rgba(200,51,114,0.1))' }}
                  >
                    <CheckCircle size={36} style={{ color: '#FF4F87' }} />
                  </motion.div>

                  <h3 className="font-display text-3xl font-light text-champagne-light mb-3">
                    Booking Received!
                  </h3>
                  <p className="text-champagne/55 text-sm font-body leading-relaxed mb-2">
                    Hey <strong className="text-champagne">{form.fullName}</strong>! Your booking for{' '}
                    <strong style={{ color: '#FF4F87' }}>{form.service}</strong> has been logged.
                  </p>
                  <p className="text-champagne/40 text-sm font-body leading-relaxed mb-8">
                    Click below to send us your details on WhatsApp. We'll confirm your
                    appointment within minutes.
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 w-full py-4 rounded-xl font-body font-medium text-sm text-white transition-all duration-300 mb-4"
                    style={{
                      background: 'linear-gradient(135deg, #FF4F87, #c83372)',
                      boxShadow: '0 8px 32px rgba(255,79,135,0.35)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 40px rgba(255,79,135,0.5)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,79,135,0.35)'}
                  >
                    <MessageCircle size={16} />
                    Continue to WhatsApp
                  </a>

                  <button
                    onClick={handleReset}
                    className="text-champagne/30 hover:text-champagne/60 text-xs font-body tracking-wide uppercase transition-colors"
                  >
                    Make another booking
                  </button>
                </motion.div>
              ) : (
                /* ── BOOKING FORM ────────────────────────────────────── */
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,79,135,0.06)',
                  }}
                >
                  {/* Top shimmer line */}
                  <div className="absolute inset-x-0 top-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, #FF4F87 40%, #F8BBD9 60%, transparent)' }} />

                  <div className="p-8 md:p-10 space-y-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Full Name <span style={{ color: '#FF4F87' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass('fullName')}
                      />
                      {errors.fullName && (
                        <p className="text-red-400 text-xs mt-1.5 font-body">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Phone Number <span style={{ color: '#FF4F87' }}>*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="08012345678"
                        className={inputClass('phone')}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1.5 font-body">{errors.phone}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Email Address <span className="text-champagne/25 normal-case tracking-normal">(Optional)</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClass('email')}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Service <span style={{ color: '#FF4F87' }}>*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className={`${inputClass('service')} appearance-none pr-10 cursor-pointer`}
                          style={{ colorScheme: 'dark' }}
                        >
                          <option value="" disabled>Select a service...</option>
                          {services.map((s) => (
                            <option key={s.id} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                        <ChevronDown
                          size={14}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-champagne/30 pointer-events-none"
                        />
                      </div>
                      {errors.service && (
                        <p className="text-red-400 text-xs mt-1.5 font-body">{errors.service}</p>
                      )}
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Preferred Date <span className="text-champagne/25 normal-case tracking-normal">(Optional)</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={inputClass('date')}
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-champagne/45 font-body mb-2">
                        Additional Notes <span className="text-champagne/25 normal-case tracking-normal">(Optional)</span>
                      </label>
                      <textarea
                        name="notes"
                        value={form.notes}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any specific designs, health concerns, or special requests..."
                        className={`${inputClass('notes')} resize-none`}
                      />
                    </div>

                    {/* Submit */}
                    <motion.button
                      onClick={handleSubmit}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-body font-semibold text-sm text-white mt-2 transition-all duration-300"
                      style={{
                        background: 'linear-gradient(135deg, #FF4F87 0%, #c83372 100%)',
                        boxShadow: '0 8px 32px rgba(255,79,135,0.30)',
                      }}
                    >
                      <MessageCircle size={16} />
                      Book via WhatsApp
                    </motion.button>

                    <p className="text-champagne/20 text-xs text-center font-body pt-1">
                      Your info is stored locally and sent directly to us via WhatsApp.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
