import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "../config.js";

const { services } = SITE_CONFIG;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Services() {
  const [hovered, setHovered] = useState(null);

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-28 bg-noir-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20"
        >
          <div>
            <p className="section-label mb-4">What We Do</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light leading-tight">
              Every Service,
              <br />
              <span className="italic" style={{ color: "#FF4F87" }}>
                Elevated.
              </span>
            </h2>
          </div>
          <p className="text-champagne/50 text-sm font-body max-w-sm leading-relaxed">
            Ten premium services under one roof — from nails to training,
            crafted with precision and love.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={scrollToBooking}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl"
              style={{ minHeight: "320px" }}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    background:
                      hovered === service.id
                        ? "linear-gradient(to top, rgba(13,11,14,0.85) 0%, rgba(13,11,14,0.3) 60%, transparent 100%)"
                        : "linear-gradient(to top, rgba(13,11,14,0.75) 0%, rgba(13,11,14,0.45) 100%)",
                  }}
                />
              </div>

              {/* Pink glow on hover */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1px ${service.accent}40` }}
              />

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 w-full h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: service.accent }}
              />

              {/* Content */}
              <div
                className="relative z-10 p-6 flex flex-col h-full"
                style={{ minHeight: "320px" }}
              >
                {/* Icon
                <div className="text-2xl mb-2 opacity-80 group-hover:scale-110 transition-transform duration-300 w-fit">
                  {service.icon}
                </div> */}

                <div className="flex-1 flex flex-col justify-end">
                  <h3 className="font-display text-xl font-light text-champagne-light mb-1 leading-tight">
                    {service.name}
                  </h3>

                  <AnimatePresence>
                    {hovered === service.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-champagne/65 text-sm font-body leading-relaxed mt-2 mb-3">
                          {service.description}
                        </p>
                        <span
                          className="inline-flex items-center gap-2 text-xs tracking-wide uppercase font-body transition-colors"
                          style={{ color: service.accent }}
                        >
                          Book This <ArrowRight size={12} />
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
