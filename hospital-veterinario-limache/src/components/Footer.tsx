import { motion } from "framer-motion"
import type { SVGProps } from "react"
import { Mail, MapPin, Moon } from "lucide-react"
import { ADDRESS, CONTACT, SCHEDULE } from "../config/siteConfig"

const WhatsAppIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

const InstagramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="17.5" x2="17.51" y2="17.5" />
  </svg>
)

export const Footer = () => {
  return (
    <>
      <footer style={{ background: "var(--navy-900)", color: "#fff" }}>
        <div className="container" style={{ paddingTop: "4rem", paddingBottom: "2rem" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10" style={{ marginBottom: "3rem" }}>
            <div>
              <div className="flex items-center gap-3" style={{ marginBottom: "1rem" }}>
                <span style={{ width: 44, height: 44, borderRadius: "0.8rem", background: "linear-gradient(135deg, var(--blue), #2b86d0)", display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: "0.9rem" }}>HCV</span>
                <div>
                  <p className="font-bold" style={{ color: "#fff", lineHeight: 1.1 }}>Hospital Clínico</p>
                  <p className="font-bold" style={{ color: "#fff", lineHeight: 1.1 }}>Veterinario Limache</p>
                </div>
              </div>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>
                {ADDRESS.street}, {ADDRESS.locals}, {ADDRESS.city}, {ADDRESS.region}, {ADDRESS.country}
              </p>
            </div>

            <div>
              <h4 className="font-bold" style={{ color: "#fff", marginBottom: "1rem", fontSize: "0.95rem" }}>Enlaces</h4>
              <ul className="flex flex-col gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                <li><a href="#servicios" style={{ color: "inherit" }}>Servicios</a></li>
                <li><a href="#agendar" style={{ color: "inherit" }}>Agendar Hora</a></li>
                <li><a href="#horarios" style={{ color: "inherit" }}>Horarios y Urgencias</a></li>
                <li><a href="#guiayuda" style={{ color: "inherit" }}>Guía de Ayuda</a></li>
                <li><a href="#ubicacion" style={{ color: "inherit" }}>Ubicación</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold" style={{ color: "#fff", marginBottom: "1rem", fontSize: "0.95rem" }}>Contacto</h4>
              <ul className="flex flex-col gap-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <li className="flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" style={{ width: 16, height: 16, color: "var(--amber)" }} />
                  <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>{CONTACT.whatsapp}</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail style={{ width: 16, height: 16, color: "var(--amber)" }} />
                  <a href={`mailto:${CONTACT.email}`} style={{ color: "inherit" }}>{CONTACT.email}</a>
                </li>
                <li className="flex items-center gap-2">
                  <InstagramIcon style={{ width: 16, height: 16, color: "var(--amber)" }} />
                  <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>{CONTACT.instagram}</a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin style={{ width: 16, height: 16, color: "var(--amber)" }} />
                  <span>{ADDRESS.street}, {ADDRESS.locals}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold" style={{ color: "#fff", marginBottom: "1rem", fontSize: "0.95rem" }}>Horarios</h4>
              <ul className="flex flex-col gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                <li className="flex justify-between gap-2"><span>Lun–Dom</span><span className="font-semibold" style={{ color: "#fff" }}>{SCHEDULE.dayMorning}</span></li>
                <li className="flex justify-between gap-2"><span>Lun–Dom</span><span className="font-semibold" style={{ color: "#fff" }}>{SCHEDULE.dayAfternoon}</span></li>
                <li className="flex justify-between gap-2"><span>Colación</span><span>{SCHEDULE.lunchStart}–{SCHEDULE.lunchEnd}</span></li>
                <li className="flex items-center justify-between gap-2" style={{ color: "var(--amber-200)" }}>
                  <span className="flex items-center gap-1"><Moon style={{ width: 14, height: 14 }} /> Urgencias</span>
                  <span className="font-semibold">{SCHEDULE.emergencyStart}–{SCHEDULE.emergencyEnd}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3" style={{ paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)", fontSize: "0.85rem" }}>
            <p>© 2024 Hospital Clínico Veterinario Limache. Todos los derechos reservados.</p>
            <div className="flex items-center gap-3">
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: "rgba(255,255,255,0.7)" }}><InstagramIcon style={{ width: 18, height: 18 }} /></a>
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ color: "rgba(255,255,255,0.7)" }}><WhatsAppIcon style={{ width: 18, height: 18 }} /></a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <motion.a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp HCV Limache"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 16 }}
        whileHover={{ scale: 1.08 }}
        style={{ position: "fixed", bottom: "1.25rem", right: "1.25rem", zIndex: 50, display: "flex", alignItems: "center", gap: "0.5rem", background: "linear-gradient(135deg, #1faa5a, #128c46)", color: "#fff", padding: "0.85rem 1rem", borderRadius: "9999px", boxShadow: "0 16px 40px rgba(18,140,70,0.45)", fontWeight: 700, fontSize: "0.85rem" }}
      >
        <WhatsAppIcon style={{ width: 24, height: 24 }} />
        <span className="hidden sm:inline">WhatsApp</span>
        <span style={{ position: "absolute", top: -6, right: -6, background: "var(--amber)", color: "var(--navy-900)", fontSize: "0.6rem", fontWeight: 800, borderRadius: "9999px", padding: "0.15rem 0.4rem", boxShadow: "0 4px 10px rgba(245,158,11,0.5)" }}>24/7</span>
      </motion.a>
    </>
  )
}