import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config.js";

export default function Contact() {
  const { businessName, phone, email, address, social } = SITE_CONFIG;

  return (
    <section id="contact" className="py-28 bg-noir-300 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-6">Find Us</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-champagne-light leading-tight mb-8">
              Let's Talk
              <br />
              <span className="italic" style={{ color: "#FF4F87" }}>
                Beauty.
              </span>
            </h2>

            <p className="text-champagne/50 text-sm font-body leading-relaxed mb-10 max-w-sm">
              Have questions about a service, pricing, or training? Reach out —
              we're friendly, fast, and obsessed with beauty.
            </p>

            <div className="space-y-4">
              {[
                {
                  href: `tel:${phone}`,
                  icon: Phone,
                  label: "Call / WhatsApp",
                  value: phone,
                  hoverColor: "#FF4F87",
                },
                {
                  href: `mailto:${email}`,
                  icon: Mail,
                  label: "Email",
                  value: email,
                  hoverColor: "#FF4F87",
                },
                {
                  href: null,
                  icon: MapPin,
                  label: "Location",
                  value: address,
                  hoverColor: null,
                },
              ].map(({ href, icon: Icon, label, value, hoverColor }) => {
                const El = href ? "a" : "div";
                return (
                  <El
                    key={label}
                    href={href}
                    className="flex items-center gap-4 group p-4 rounded-xl transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <div className="w-10 h-10 rounded-xl border border-white/10 group-hover:border-pink-400/30 flex items-center justify-center transition-all duration-200 flex-shrink-0">
                      <Icon
                        size={14}
                        className="text-champagne/40 group-hover:text-pink-400 transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-champagne/30 uppercase tracking-widest font-body mb-0.5">
                        {label}
                      </p>
                      <p className="text-champagne font-body text-sm">
                        {value}
                      </p>
                    </div>
                  </El>
                );
              })}
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-10">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 hover:border-pink-400/40 flex items-center justify-center text-champagne/40 hover:text-pink-400 transition-all hover:bg-pink-400/5"
              >
                <Instagram size={14} />
              </a>
              <a
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 hover:border-green-500/50 flex items-center justify-center text-champagne/40 hover:text-green-400 transition-all hover:bg-green-400/5"
              >
                <MessageCircle size={14} />
              </a>
              <a
                href={social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 hover:border-pink-400/40 flex items-center justify-center text-champagne/40 hover:text-pink-400 transition-all hover:bg-pink-400/5 text-xs font-bold font-body"
              >
                TT
              </a>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden lg:flex flex-col justify-center items-center gap-6"
          >
            <div
              className="font-display text-[10rem] font-light leading-none select-none text-center"
              style={{ color: "rgba(255,255,255,0.03)" }}
            >
              NBS
            </div>
            <div
              className="w-px h-32"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, #FF4F87, transparent)",
              }}
            />
            <p
              className="text-champagne/20 text-xs tracking-widest uppercase font-body"
              style={{ writingMode: "vertical-rl" }}
            >
              {businessName}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
