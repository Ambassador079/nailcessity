// ============================================================
// NAILCESSITY BEAUTY STUDIO — SITE CONFIGURATION
// Edit everything here. One file controls the entire site.
// ============================================================

export const SITE_CONFIG = {
  // ── Business Identity ────────────────────────────────────
  businessName: "Nailcessity Beauty Studio",
  tagline: "Where Beauty Becomes Art",
  subTagline:
    "Premium beauty services crafted for women who demand excellence.",
  description:
    "Lagos's premier luxury beauty destination — nails, lash extensions, brows, tattoos, hair, waxing, piercings, and professional beauty training.",

  // ── Logo ─────────────────────────────────────────────────
  // To use a custom logo, set one of these options:
  // Option 1: Import an SVG component and set logoSvg: LogoComponent
  // Option 2: Set logoUrl to a PNG/SVG image URL, e.g. logoUrl: '/logo.png'
  // Option 3: Leave both null to use the default text logo
  logoUrl: null, // e.g. 'https://example.com/logo.png' or '/logo.svg'
  logoSvg: null, // e.g. import MyLogo from './assets/logo.svg?react' then set here
  // Logo container dimensions (controls the reserved space for the logo)
  logoWidth: 140, // px
  logoHeight: 36, // px

  // ── Contact ──────────────────────────────────────────────
  phone: "07057242504",
  whatsappNumber: "2347057242504", // Format: country code + number (no + or spaces)
  email: "hello@nailcessity.com",
  address: "Lead City University", // ← EDITABLE: change location here

  // ── Social Media ─────────────────────────────────────────
  social: {
    instagram: "https://instagram.com/nailcessity",
    tiktok: "https://tiktok.com/@nailcessity",
    snapchat: "https://snapchat.com/add/nailcessity",
    whatsapp: "https://wa.me/2347057242504",
  },

  // ── Colors ───────────────────────────────────────────────
  // These are used for CSS variables; also update tailwind.config.js for utility classes
  colors: {
    black: "#111111",
    softPink: "#FF4F87",
    rosePink: "#F8BBD9",
    white: "#ffffff",
    lightGray: "#f5f0f3",
  },

  // ── Hero Section ─────────────────────────────────────────
  hero: {
    headline: "Beauty Is Not\nA Luxury—\nIt's A Right.",
    sub: "Nails · Lash · Brows · Tattoos · Hair · Training",
    ctaBook: "Book Your Experience",
    ctaServices: "Explore Services",
    // REPLACE: swap these URLs with real hero images
    images: [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80",
      "https://images.unsplash.com/photo-1560869713-bf919ccc4a38?w=1200&q=80",
    ],
  },

  // ── Booking Section Background ───────────────────────────
  // REPLACE: set a beauty-related background image for the booking section
  bookingBg:
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1600&q=80",

  // ── Services ─────────────────────────────────────────────
  services: [
    {
      id: "nails",
      name: "Nail Art & Extensions",
      shortName: "Nails",
      icon: "💅",
      description:
        "Gel, acrylic, dip powder, nail art, press-ons — designed to match your personality and last.",
      // REPLACE: swap image URLs with real service photos
      image:
        "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
      accent: "#FF4F87",
    },
    {
      id: "lash",
      name: "Lash Extensions",
      shortName: "Lash",
      icon: "✨",
      description:
        "Classic, hybrid, volume, and mega volume lashes that open your eyes to a new you.",
      image:
        "https://images.unsplash.com/photo-1560869713-bf919ccc4a38?w=800&q=80",
      accent: "#e97aaa",
    },
    {
      id: "brows",
      name: "Brow Shaping & Tinting",
      shortName: "Brows",
      icon: "🎨",
      description:
        "Microblading, lamination, tinting, and threading — your brows, perfectly defined.",
      image:
        "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80",
      accent: "#c83372",
    },
    {
      id: "piercings",
      name: "Piercings",
      shortName: "Piercings",
      icon: "💎",
      description:
        "Ear, nose, and body piercings using sterile, professional-grade equipment and premium jewelry.",
      image:
        "https://images.unsplash.com/photo-1590739293931-a34e11e15f43?w=800&q=80",
      accent: "#F8BBD9",
    },
    {
      id: "waxing",
      name: "Waxing",
      shortName: "Waxing",
      icon: "🌸",
      description:
        "Full-body waxing services using premium wax formulas — smooth, clean, and long-lasting.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
      accent: "#dd518e",
    },
    {
      id: "tattoo",
      name: "Tattoo Studio",
      shortName: "Tattoo",
      icon: "🖋️",
      description:
        "Fine line, black & grey, and colour tattoos by seasoned artists. Your skin, your canvas.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      accent: "#FF4F87",
    },
    {
      id: "hair",
      name: "Hair Styling",
      shortName: "Hair",
      icon: "👑",
      description:
        "Braids, weaves, natural styles, treatments, and everything in between. Crown worthy.",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
      accent: "#c83372",
    },
    {
      id: "manicure",
      name: "Manicure & Pedicure",
      shortName: "Mani/Pedi",
      icon: "🌺",
      description:
        "Relaxing, thorough nail care treatments that leave your hands and feet looking and feeling pristine.",
      image:
        "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
      accent: "#e97aaa",
    },
    {
      id: "training",
      name: "Beauty Training",
      shortName: "Training",
      icon: "🎓",
      description:
        "Professional courses in nails, lash application, brow techniques, and more. Learn from the best.",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
      accent: "#FF4F87",
    },
    {
      id: "content-studio",
      name: "Photo Content Studio",
      shortName: "Content Studio",
      icon: "📸",
      description:
        "Rent our curated photo studio for content creation, brand shoots, and personal portfolios.",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80",
      accent: "#c83372",
    },
  ],

  // ── Testimonials ─────────────────────────────────────────
  testimonials: [
    {
      id: 1,
      name: "Adaeze O.",
      service: "Nail Art & Extensions",
      text: "Genuinely the best nail experience I have ever had in Lagos. The attention to detail is unreal — my set lasted a full month with zero lifting. Nailcessity is my go-to, always.",
      rating: 5,
      // REPLACE: swap these photo URLs with real client photos or avatars
      photo:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Funmi B.",
      service: "Lash Extensions",
      text: "I have been wearing lashes for years but the volume set I got here completely changed the game. Natural, full, and still looking perfect three weeks later. The girls here know their craft.",
      rating: 5,
      photo:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Chisom A.",
      service: "Beauty Training",
      text: "Completed the nail tech course and I am now fully booked every week. The instructors are patient, knowledgeable, and genuinely invested in your success. Worth every kobo.",
      rating: 5,
      photo:
        "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=150&h=150&fit=crop&q=80",
    },
    {
      id: 4,
      name: "Temi L.",
      service: "Tattoo Studio",
      text: "Got a fine-line piece on my collarbone. The artist was precise, clean, and incredibly calming throughout. Healed perfectly. I am already planning my next one.",
      rating: 5,
      photo:
        "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=150&h=150&fit=crop&q=80",
    },
    {
      id: 5,
      name: "Blessing K.",
      service: "Brow Shaping",
      text: "My brows were a complete disaster before Nailcessity. One session and they are now my favourite feature. The lamination looks so natural and defined. I will not go anywhere else.",
      rating: 5,
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
    },
  ],

  // ── Gallery ──────────────────────────────────────────────
  // REPLACE: swap these URLs with real salon photos
  gallery: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
      alt: "Nail art",
      category: "Nails",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1560869713-bf919ccc4a38?w=600&q=80",
      alt: "Lash extensions",
      category: "Lash",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80",
      alt: "Brow tinting",
      category: "Brows",
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
      alt: "Hair styling",
      category: "Hair",
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
      alt: "Tattoo art",
      category: "Tattoo",
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&q=80",
      alt: "Content studio",
      category: "Studio",
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
      alt: "Spa treatment",
      category: "Waxing",
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1590739293931-a34e11e15f43?w=600&q=80",
      alt: "Ear piercing",
      category: "Piercings",
    },
    {
      id: 9,
      url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
      alt: "Gel nails",
      category: "Nails",
    },
  ],

  // ── About ────────────────────────────────────────────────
  about: {
    headline: "We Don't Just Do Beauty.\nWe Do It Better.",
    body: "Nailcessity Beauty Studio was founded on a single belief: every woman deserves to be treated like royalty. We built a space where skill meets soul — where you walk in as a client and leave as the most confident version of yourself. Every technician on our team is professionally trained, detail-obsessed, and deeply passionate about their craft. From the cleanest acrylic set to the most intricate fine-line tattoo — we do not cut corners, and we never rush perfection.",
    stats: [
      { value: "500+", label: "Happy Clients" },
      { value: "10", label: "Services Offered" },
      { value: "3+", label: "Years of Excellence" },
      { value: "100%", label: "Hygiene Standards" },
    ],
    // REPLACE: swap with a real team/studio image
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80",
  },

  // ── FAQ ──────────────────────────────────────────────────
  faqs: [
    {
      q: "How do I book an appointment?",
      a: "Fill out our booking form on this page and we will send you a WhatsApp confirmation within minutes. You can also message us directly on WhatsApp at 07057242504.",
    },
    {
      q: "Do I need to pay a deposit to book?",
      a: "Yes — a small deposit is required to secure your slot. The balance is paid on the day of your appointment. Details are confirmed via WhatsApp once you book.",
    },
    {
      q: "How long do lash extensions last?",
      a: "With proper care, lash extensions last 3–5 weeks. We recommend a fill every 2–3 weeks to keep them looking full and fresh.",
    },
    {
      q: "Are your products safe for sensitive skin?",
      a: "Absolutely. We use premium, dermatologist-tested products. If you have known allergies, please mention them when booking and we will recommend the safest options for you.",
    },
    {
      q: "Do you offer group bookings for events?",
      a: "Yes! We love bridal parties, birthday glam sessions, and corporate events. Contact us via WhatsApp to discuss group packages and availability.",
    },
    {
      q: "What is included in the beauty training courses?",
      a: "Our courses cover theory, practical technique, product knowledge, client communication, and business basics. Certificates are awarded upon completion. Courses run on a flexible schedule.",
    },
    {
      q: "How long does a full nail set take?",
      a: "A standard acrylic or gel set takes 1.5–2 hours depending on the design. Intricate nail art can take up to 3 hours. We recommend booking with enough buffer time.",
    },
  ],
};
