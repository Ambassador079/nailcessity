import { motion } from "framer-motion";
import { SITE_CONFIG } from "../config.js";

const { about } = SITE_CONFIG;

export default function About() {
  return (
    <section id="about" className="py-28 bg-noir-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src={about.image}
                alt="Nailcessity Beauty Studio interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-300/60 to-transparent" />
              {/* Pink shimmer overlay on edges */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ boxShadow: "inset 0 0 0 1px rgba(255,79,135,0.12)" }}
              />
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -right-6 -bottom-6 p-6 w-44 rounded-xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #FF4F87, #c83372)",
                boxShadow: "0 16px 48px rgba(255,79,135,0.4)",
              }}
            >
              <p className="font-display text-4xl font-light text-white leading-none mb-1">
                {about.stats[0].value}
              </p>
              <p className="text-xs text-white/70 uppercase tracking-widest font-body">
                {about.stats[0].label}
              </p>
            </motion.div>

            {/* Decorative line */}
            <div
              className="absolute -left-4 top-8 bottom-8 w-px"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, #FF4F87 30%, #FF4F87 70%, transparent)",
              }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-6">Our Story</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light leading-tight mb-8">
              {about.headline.split("\n").map((line, i) => (
                <span
                  key={i}
                  className={`block ${i === 1 ? "italic" : ""}`}
                  style={i === 1 ? { color: "#FF4F87" } : {}}
                >
                  {line}
                </span>
              ))}
            </h2>

            <div
              className="w-16 h-px mb-8"
              style={{
                background: "linear-gradient(90deg, #FF4F87, transparent)",
              }}
            />

            <p className="text-champagne/60 font-body text-base leading-relaxed mb-12">
              {about.body}
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6">
              {about.stats.slice(1).map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="relative p-4 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p
                    className="font-display text-3xl font-light mb-1"
                    style={{ color: "#FF4F87" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-champagne/40 uppercase tracking-widest font-body">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
