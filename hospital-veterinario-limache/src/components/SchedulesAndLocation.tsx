import { motion } from "framer-motion"
import { Clock, MapPin, Car, CheckCircle2, Moon, Sun, Coffee, Navigation } from "lucide-react"
import { ADDRESS, SCHEDULE } from "../config/siteConfig"

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

export const SchedulesAndLocation = () => {
  return (
    <section id="horarios" className="section" style={{ backgroundColor: "var(--slate-50)" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><Clock width={16} height={16} /> Horarios & Ubicación</span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>Atención diurna y urgencias nocturnas</h2>
          <p>Te esperamos en el corazón de Limache, con amplio horario y urgencias todos los días.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: schedules */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              style={{ background: "#fff", borderRadius: "var(--radius-xl)", border: "1px solid var(--slate-100)", boxShadow: "var(--shadow)", padding: "1.75rem" }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: "1.25rem" }}>
                <span style={{ width: 40, height: 40, borderRadius: "0.8rem", background: "var(--blue-50)", color: "var(--blue)", display: "grid", placeItems: "center" }}>
                  <Sun width={20} height={20} />
                </span>
                <div>
                  <h3 className="text-lg" style={{ color: "var(--navy)" }}>Atención Diurna</h3>
                  <p className="text-xs" style={{ color: "var(--slate-400)" }}>Lunes a Domingo</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between" style={{ paddingBottom: "0.75rem", borderBottom: "1px dashed var(--slate-200)" }}>
                  <span className="text-sm" style={{ color: "var(--slate-600)" }}>Mañana</span>
                  <span className="font-bold" style={{ color: "var(--navy)" }}>{SCHEDULE.dayMorning} hrs</span>
                </div>
                <div className="flex items-center justify-between" style={{ paddingBottom: "0.75rem", borderBottom: "1px dashed var(--slate-200)" }}>
                  <span className="text-sm" style={{ color: "var(--slate-600)" }}>Tarde</span>
                  <span className="font-bold" style={{ color: "var(--navy)" }}>{SCHEDULE.dayAfternoon} hrs</span>
                </div>
                <div className="flex items-center gap-2" style={{ background: "var(--slate-50)", borderRadius: "0.6rem", padding: "0.7rem 0.9rem" }}>
                  <Coffee width={16} height={16} style={{ color: "var(--amber-600)" }} />
                  <span className="text-sm" style={{ color: "var(--slate-600)" }}>
                    <strong>Colación:</strong> {SCHEDULE.lunchStart} a {SCHEDULE.lunchEnd} hrs
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ background: "linear-gradient(135deg, var(--amber) 0%, var(--amber-600) 100%)", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-amber)", padding: "1.75rem", color: "#fff", position: "relative", overflow: "hidden" }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: "0.75rem" }}>
                <Moon width={20} height={20} />
                <h3 className="text-lg" style={{ color: "#fff" }}>Urgencias Nocturnas</h3>
              </div>
              <p className="text-3xl font-black" style={{ lineHeight: 1.1, marginBottom: "0.35rem" }}>{SCHEDULE.emergencyStart} a {SCHEDULE.emergencyEnd} hrs</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.92)", marginBottom: "1.25rem" }}>Todos los días, incluidos fines de semana y feriados.</p>
              <a href="https://wa.me/56988373192?text=Hola%20HCV%20Limache,%20es%20una%20URGENCIA%20NOCTURNA.%20Necesito%20atenci%C3%B3n%20inmediata" target="_blank" rel="noopener noreferrer" className="btn btn-block" style={{ background: "#fff", color: "var(--amber-600)" }}>
                <WhatsAppIcon /> WhatsApp Urgencias
              </a>
            </motion.div>

            <div style={{ background: "#fff", borderRadius: "var(--radius-xl)", border: "1px solid var(--slate-100)", padding: "1.5rem" }}>
              <h3 className="font-bold" style={{ color: "var(--navy)", marginBottom: "0.9rem" }}>Atención sin espera</h3>
              <ul className="flex flex-col gap-2">
                {["Consultas sin hora previa en horario diurno", "Equipo médico multidisciplinario", "Estacionamiento disponible en el sector", "Más de 6 años de trayectoria en Limache"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm" style={{ color: "var(--slate-600)" }}>
                    <CheckCircle2 width={16} height={16} style={{ color: "#16a34a", flexShrink: 0 }} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: location */}
          <motion.div
            id="ubicacion"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ background: "var(--navy)", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-navy)", padding: "1.75rem", color: "#fff", position: "relative", overflow: "hidden" }}
          >
            <div className="pointer-events-none" style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(29,112,184,0.35)", filter: "blur(40px)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div className="flex items-center gap-2" style={{ marginBottom: "1.25rem" }}>
                <MapPin width={20} height={20} style={{ color: "var(--amber)" }} />
                <h3 className="text-xl" style={{ color: "#fff" }}>Cómo llegar</h3>
              </div>

              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "var(--radius)", padding: "1.1rem", marginBottom: "1rem", border: "1px solid rgba(255,255,255,0.14)" }}>
                <p className="font-bold" style={{ color: "#fff" }}>{ADDRESS.street}, {ADDRESS.locals}</p>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{ADDRESS.city}, {ADDRESS.region}, {ADDRESS.country}</p>
                <p className="text-xs flex items-center gap-1" style={{ color: "rgba(255,255,255,0.6)", marginTop: "0.5rem" }}>
                  <Car width={14} height={14} /> Fácil acceso y estacionamiento
                </p>
              </div>

              {/* stylized map placeholder */}
              <div style={{ height: 190, borderRadius: "var(--radius)", marginBottom: "1.25rem", background: "linear-gradient(135deg, #1d70b8, #0d3b66)", border: "1px solid rgba(255,255,255,0.15)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                  <span style={{ display: "inline-grid", placeItems: "center", width: 48, height: 48, borderRadius: "50%", background: "var(--amber)", color: "#fff", boxShadow: "0 10px 30px rgba(245,158,11,0.5)" }}>
                    <MapPin width={24} height={24} />
                  </span>
                  <p className="text-xs font-semibold" style={{ color: "#fff", marginTop: "0.5rem" }}>HCV Limache</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a href={ADDRESS.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-block" style={{ background: "#fff", color: "var(--navy)" }}>
                  <Navigation width={18} height={18} /> Abrir en Google Maps
                </a>
                <a href={ADDRESS.wazeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light btn-block">
                  <Car width={18} height={18} /> Abrir en Waze
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}