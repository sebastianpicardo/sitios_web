import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import { SITE_NAME, CONTACT } from "../config/siteConfig"

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#agendar", label: "Agendar Hora" },
  { href: "#horarios", label: "Horarios" },
  { href: "#guiayuda", label: "Guía de Ayuda" },
  { href: "#ubicacion", label: "Ubicación" },
]

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid var(--slate-100)" : "1px solid transparent",
          boxShadow: scrolled ? "0 6px 24px rgba(15,23,42,0.06)" : "none",
          transition: "all .3s ease",
        }}
      >
        <div className="container" style={{ height: "4.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Brand */}
          <a href="#top" className="flex items-center gap-3" aria-label={SITE_NAME}>
            <span
              style={{
                width: "2.6rem",
                height: "2.6rem",
                borderRadius: "0.8rem",
                background: "linear-gradient(135deg, var(--navy), var(--blue))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 900,
                fontSize: "0.95rem",
                letterSpacing: "-0.5px",
                boxShadow: "0 8px 20px rgba(13,59,102,0.3)",
              }}
            >
              HCV
            </span>
            <span className="hidden sm:block" style={{ lineHeight: 1.1 }}>
              <span className="block font-bold text-sm" style={{ color: scrolled ? "var(--navy)" : "#fff" }}>
                Hospital Clínico Veterinario
              </span>
              <span className="block text-xs font-semibold" style={{ color: scrolled ? "var(--blue)" : "rgba(255,255,255,0.85)", letterSpacing: "0.04em" }}>
                LIMACHE · +6 AÑOS
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: scrolled ? "var(--slate-600)" : "rgba(255,255,255,0.9)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  padding: "0.5rem 0.85rem",
                  borderRadius: "0.6rem",
                  transition: "all .2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = scrolled ? "var(--blue)" : "#fff"
                  e.currentTarget.style.backgroundColor = scrolled ? "var(--blue-50)" : "rgba(255,255,255,0.12)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = scrolled ? "var(--slate-600)" : "rgba(255,255,255,0.9)"
                  e.currentTarget.style.backgroundColor = "transparent"
                }}
              >
                {link.label}
              </a>
            ))}
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm" style={{ marginLeft: "0.5rem" }}>
              <WhatsAppIcon /> WhatsApp
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Abrir menú"
            style={{
              width: "2.6rem",
              height: "2.6rem",
              display: "grid",
              placeItems: "center",
              borderRadius: "0.7rem",
              color: scrolled ? "var(--navy)" : "#fff",
              border: scrolled ? "1px solid var(--slate-200)" : "1px solid rgba(255,255,255,0.35)",
              backgroundColor: scrolled ? "#fff" : "rgba(255,255,255,0.12)",
            }}
          >
            {isOpen ? <X width={20} height={20} /> : <Menu width={20} height={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden"
              style={{ backgroundColor: "#fff", borderTop: "1px solid var(--slate-100)", overflow: "hidden" }}
            >
              <div className="container py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    style={{ padding: "0.85rem 1rem", borderRadius: "0.7rem", fontWeight: 600, color: "var(--slate-700)" }}
                  >
                    {link.label}
                  </a>
                ))}
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-block mt-2">
                  <WhatsAppIcon /> WhatsApp {CONTACT.whatsapp}
                </a>
                <a href={`tel:${CONTACT.phone}`} className="btn btn-secondary btn-block mt-2">
                  <Phone /> Llamar ahora
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div id="top" />
    </>
  )
}