import { motion } from "framer-motion"
import type { ElementType, SVGProps } from "react"
import { Stethoscope, Microscope, Camera, Bed, User, Home, AlertCircle, ArrowRight, Moon } from "lucide-react"
import { SERVICES } from "../config/siteConfig"

const serviceIconMap: Record<string, ElementType> = {
  Stethoscope,
  Microscope,
  Camera,
  Bed,
  User,
  Home,
  AlertCircle,
}

const WhatsAppIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

export const ServicesSection = () => {
  return (
    <section id="servicios" className="section" style={{ backgroundColor: "var(--slate-50)" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <Stethoscope width={16} height={16} /> Servicios clínicos
          </span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>Todo lo que tu mascota necesita</h2>
          <p>Atención veterinaria integral con tecnología profesional y un enfoque cercano en Limache.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = serviceIconMap[service.icon] ?? Stethoscope
            const isEmergency = service.id === "7"
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="card"
                style={{
                  padding: "1.6rem",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  borderColor: isEmergency ? "var(--amber-100)" : undefined,
                  background: isEmergency ? "linear-gradient(180deg, var(--amber-50), #fff)" : undefined,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.1rem" }}>
                  <span
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: "1rem",
                      display: "grid",
                      placeItems: "center",
                      background: isEmergency ? "var(--amber)" : "var(--blue-50)",
                      color: isEmergency ? "#fff" : "var(--blue)",
                      boxShadow: isEmergency ? "0 10px 24px rgba(245,158,11,0.35)" : "0 8px 20px rgba(29,112,184,0.14)",
                    }}
                  >
                    <Icon width={26} height={26} />
                  </span>
                  {isEmergency && (
                    <span className="badge badge-amber" style={{ fontSize: "0.7rem" }}>
                      <Moon width={13} height={13} /> 20:00–08:00
                    </span>
                  )}
                </div>

                <h3 className="text-xl" style={{ marginBottom: "0.5rem", color: isEmergency ? "var(--amber-600)" : "var(--navy)" }}>
                  {service.title}
                </h3>
                <p className="text-sm" style={{ color: "var(--slate-500)", flexGrow: 1, marginBottom: "1.25rem" }}>
                  {service.description}
                </p>

                <a
                  href={`https://wa.me/56988373192?text=${encodeURIComponent(service.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{
                    alignSelf: "flex-start",
                    background: isEmergency ? "var(--amber)" : "var(--navy)",
                    color: "#fff",
                    boxShadow: isEmergency ? "0 10px 24px rgba(245,158,11,0.32)" : "0 10px 24px rgba(13,59,102,0.22)",
                  }}
                  aria-label={`Consultar por ${service.title}`}
                >
                  {isEmergency ? <><WhatsAppIcon width={15} height={15} /> Urgencia por WhatsApp</> : <><WhatsAppIcon width={15} height={15} /> Consultar por WhatsApp</>}
                  <ArrowRight width={15} height={15} />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}