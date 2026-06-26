// ── Booking Storage Utilities (localStorage) ─────────────

const STORAGE_KEY = 'nailcessity_bookings'

export function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveBooking(booking) {
  const bookings = getBookings()
  const newBooking = {
    ...booking,
    id: `booking_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    status: 'pending', // 'pending' | 'completed'
  }
  bookings.unshift(newBooking)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  return newBooking
}

export function deleteBooking(id) {
  const bookings = getBookings().filter((b) => b.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function markCompleted(id) {
  const bookings = getBookings().map((b) =>
    b.id === id ? { ...b, status: 'completed' } : b
  )
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function formatTimestamp(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function buildWhatsAppMessage(booking) {
  const lines = [
    `✨ *New Booking Request — Nailcessity Beauty Studio*`,
    ``,
    `👤 *Name:* ${booking.fullName}`,
    `📱 *Phone:* ${booking.phone}`,
    booking.email ? `📧 *Email:* ${booking.email}` : null,
    `💅 *Service:* ${booking.service}`,
    booking.date ? `📅 *Preferred Date:* ${booking.date}` : null,
    booking.notes ? `📝 *Notes:* ${booking.notes}` : null,
    ``,
    `_Please confirm availability and deposit details. Thank you!_`,
  ]
  return lines.filter(Boolean).join('\n')
}
