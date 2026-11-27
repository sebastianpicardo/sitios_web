import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, MessageCircle, Phone } from "lucide-react"
import { FAQS, CONTACT } from "../config/siteConfig"

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

export const FAQSection = () => {
  const [open, setOpen] = React.useState(0)

  return (
    <section className="section" style={{ backgroundColor: "var(--slate-50)" }}>
      <div className="container" style={{ maxWidth: "52rem" }}>
        <div className="section-head">
          <span className="eyebrow"><MessageCircle width={16} height={16} /> Preguntas frecuentes</span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>Resolvemos tus dudas</h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={faq.id} className="card" style={{ padding: 0, overflow: "hidden" }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex items-center justify-between w-full"
                  style={{ padding: "1.1rem 1.35rem", textAlign: "left", fontWeight: 700, color: "var(--navy)", gap: "1rem" }}
                >
                  <span>{faq.question}</span>
                  <ChevronDown width={20} height={20} style={{ color: isOpen ? "var(--blue)" : "var(--slate-400)", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .3s", flexShrink: 0 }} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="text-sm" style={{ padding: "0 1.35rem 1.25rem", color: "var(--slate-500)", lineHeight: 1.7 }}>
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div style={{ marginTop: "2.5rem", borderRadius: "var(--radius-xl)", background: "linear-gradient(135deg, var(--navy), var(--blue))", padding: "2rem", textAlign: "center", color: "#fff", boxShadow: "var(--shadow-navy)" }}>
          <h3 className="text-2xl" style={{ color: "#fff", marginBottom: "0.4rem" }}>¿Necesitas ayuda ahora?</h3>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.8)", marginBottom: "1.25rem" }}>Escríbenos y te respondemos al instante.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={`tel:${CONTACT.phone}`} className="btn btn-ghost-light">
              <Phone width={18} height={18} /> Llamar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}