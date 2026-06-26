import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Trash2, CheckCircle2, Clock, Filter,
  BarChart3, Users, Calendar, MessageCircle, ChevronDown, X,
  RefreshCw
} from 'lucide-react'
import {
  getBookings, deleteBooking, markCompleted, formatTimestamp
} from '../utils/bookings.js'
import { SITE_CONFIG } from '../config.js'

const STATUS_COLORS = {
  pending: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  completed: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [search, setSearch] = useState('')
  const [filterService, setFilterService] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const load = useCallback(() => setBookings(getBookings()), [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id) => {
    deleteBooking(id)
    setConfirmDelete(null)
    load()
  }

  const handleComplete = (id) => {
    markCompleted(id)
    load()
  }

  // Services list for filter
  const serviceNames = ['All', ...new Set(bookings.map((b) => b.service).filter(Boolean))]

  // Filtered bookings
  const filtered = bookings.filter((b) => {
    const matchSearch =
      !search ||
      b.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      b.phone?.includes(search) ||
      b.service?.toLowerCase().includes(search.toLowerCase())
    const matchService = filterService === 'All' || b.service === filterService
    const matchStatus = filterStatus === 'All' || b.status === filterStatus
    return matchSearch && matchService && matchStatus
  })

  // Stats
  const total = bookings.length
  const pending = bookings.filter((b) => b.status === 'pending').length
  const completed = bookings.filter((b) => b.status === 'completed').length

  const inputCls =
    'bg-noir-50 border border-white/8 text-champagne-light text-sm px-4 py-2.5 outline-none focus:border-blush-500 transition-colors font-body placeholder-champagne/20'

  return (
    <div className="min-h-screen bg-noir-300">
      {/* Header */}
      <header className="bg-noir-50 border-b border-white/8 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blush-600 rounded-full flex items-center justify-center">
            <span className="font-display text-white text-sm font-bold">N</span>
          </div>
          <div>
            <h1 className="font-display text-xl text-champagne-light font-light leading-none">
              Nailcessity Admin
            </h1>
            <p className="text-champagne/30 text-xs font-body mt-0.5">Booking Management Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={load}
            className="flex items-center gap-2 text-champagne/40 hover:text-champagne text-xs font-body transition-colors"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
          <a
            href="/"
            className="text-champagne/30 hover:text-blush-400 text-xs font-body tracking-wide transition-colors"
          >
            ← Back to Site
          </a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Bookings', value: total, icon: BarChart3, color: 'text-blush-400' },
            { label: 'Pending', value: pending, icon: Clock, color: 'text-amber-400' },
            { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-emerald-400' },
            { label: 'WhatsApp', value: SITE_CONFIG.phone, icon: MessageCircle, color: 'text-green-400' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-noir-50 border border-white/8 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className={`font-display text-3xl font-light mb-1 ${stat.color}`}>{stat.value}</p>
              <p className="text-champagne/30 text-xs font-body uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, phone, or service..."
              className={`${inputCls} w-full pl-10`}
            />
          </div>

          {/* Service filter */}
          <div className="relative">
            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className={`${inputCls} pr-8 appearance-none min-w-[180px] cursor-pointer`}
            >
              {serviceNames.map((s) => (
                <option key={s} value={s}>{s === 'All' ? 'All Services' : s}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-champagne/30 pointer-events-none" />
          </div>

          {/* Status filter */}
          <div className="flex gap-1">
            {['All', 'pending', 'completed'].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-4 py-2 text-xs font-body uppercase tracking-widest border transition-colors ${
                  filterStatus === s
                    ? 'bg-blush-600 border-blush-600 text-white'
                    : 'border-white/8 text-champagne/40 hover:text-champagne hover:border-white/20'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <Calendar size={40} className="text-champagne/10 mx-auto mb-4" />
            <p className="font-display text-2xl font-light text-champagne/20 mb-2">No bookings found</p>
            <p className="text-champagne/20 text-sm font-body">
              {bookings.length === 0
                ? 'Bookings submitted via the website will appear here.'
                : 'Try adjusting your search or filters.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-champagne/30 text-xs font-body mb-4">
              Showing {filtered.length} of {total} booking{total !== 1 ? 's' : ''}
            </p>

            <AnimatePresence>
              {filtered.map((booking, i) => {
                const sc = STATUS_COLORS[booking.status] || STATUS_COLORS.pending
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.03 }}
                    className="bg-noir-50 border border-white/8 hover:border-white/15 transition-colors"
                  >
                    <div className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      {/* Left info */}
                      <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Customer */}
                        <div>
                          <p className="text-xs text-champagne/30 uppercase tracking-widest font-body mb-1">Customer</p>
                          <p className="text-champagne font-body text-sm font-medium">{booking.fullName}</p>
                          <a
                            href={`https://wa.me/${booking.phone?.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-champagne/40 hover:text-green-400 font-body transition-colors"
                          >
                            {booking.phone}
                          </a>
                          {booking.email && (
                            <p className="text-xs text-champagne/30 font-body">{booking.email}</p>
                          )}
                        </div>

                        {/* Service */}
                        <div>
                          <p className="text-xs text-champagne/30 uppercase tracking-widest font-body mb-1">Service</p>
                          <p className="text-blush-400 font-body text-sm">{booking.service}</p>
                        </div>

                        {/* Date */}
                        <div>
                          <p className="text-xs text-champagne/30 uppercase tracking-widest font-body mb-1">Preferred Date</p>
                          <p className="text-champagne/70 font-body text-sm">
                            {booking.date ? new Date(booking.date + 'T00:00:00').toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                          </p>
                          <p className="text-xs text-champagne/25 font-body mt-1">{formatTimestamp(booking.timestamp)}</p>
                        </div>

                        {/* Notes */}
                        <div>
                          <p className="text-xs text-champagne/30 uppercase tracking-widest font-body mb-1">Notes</p>
                          <p className="text-champagne/50 font-body text-xs leading-relaxed line-clamp-2">
                            {booking.notes || '—'}
                          </p>
                        </div>
                      </div>

                      {/* Right actions */}
                      <div className="flex flex-row sm:flex-col items-center gap-2 flex-shrink-0">
                        {/* Status badge */}
                        <span className={`px-3 py-1 text-xs font-body tracking-widest uppercase border rounded-sm ${sc.bg} ${sc.text} ${sc.border}`}>
                          {booking.status}
                        </span>

                        <div className="flex gap-2 mt-1">
                          {/* Complete */}
                          {booking.status !== 'completed' && (
                            <button
                              onClick={() => handleComplete(booking.id)}
                              title="Mark as completed"
                              className="w-8 h-8 border border-white/10 hover:border-emerald-500 flex items-center justify-center text-champagne/30 hover:text-emerald-400 transition-all"
                            >
                              <CheckCircle2 size={14} />
                            </button>
                          )}

                          {/* WhatsApp */}
                          <a
                            href={`https://wa.me/${booking.phone?.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Message on WhatsApp"
                            className="w-8 h-8 border border-white/10 hover:border-green-500 flex items-center justify-center text-champagne/30 hover:text-green-400 transition-all"
                          >
                            <MessageCircle size={14} />
                          </a>

                          {/* Delete */}
                          <button
                            onClick={() => setConfirmDelete(booking.id)}
                            title="Delete booking"
                            className="w-8 h-8 border border-white/10 hover:border-red-500 flex items-center justify-center text-champagne/30 hover:text-red-400 transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-noir-300/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setConfirmDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-noir-50 border border-white/10 p-8 max-w-sm w-full"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl text-champagne-light font-light">Delete Booking?</h3>
                <button onClick={() => setConfirmDelete(null)} className="text-champagne/30 hover:text-champagne">
                  <X size={16} />
                </button>
              </div>
              <p className="text-champagne/50 text-sm font-body leading-relaxed mb-6">
                This action cannot be undone. The booking will be permanently removed from your records.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleDelete(confirmDelete)}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white text-sm font-body py-2.5 transition-colors"
                >
                  Yes, Delete
                </button>
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="flex-1 border border-white/10 text-champagne/50 hover:text-champagne text-sm font-body py-2.5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
