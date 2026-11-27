import { motion } from "framer-motion"
import type { Variants } from "framer-motion"
import { Calendar, MapPin, Clock, Star, ShieldCheck, Award } from "lucide-react"
import { ADDRESS, SCHEDULE, IMAGES } from "../config/siteConfig"

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" as const } }),
}

export const HeroSection = () => {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(120% 120% at 85% 0%, #1d70b8 0%, #0d3b66 45%, #082744 100%)",
        paddingTop: "7.5rem",
        paddingBottom: "5rem",
      }}
    >
      {/* decorative glows */}
      <div className="pointer-events-none" style={{ position: "absolute", top: "-10%", right: "-5%", width: 520, height: 520, borderRadius: "50%", background: "rgba(245,158,11,0.16)", filter: "blur(90px)" }} />
      <div className="pointer-events-none" style={{ position: "absolute", bottom: "-15%", left: "-5%", width: 420, height: 420, borderRadius: "50%", background: "rgba(29,112,184,0.35)", filter: "blur(90px)" }} />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: text */}
          <div>
            <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
              <span className="badge badge-light">
                <span className="pulse-dot" />
                Urgencias Nocturnas · {SCHEDULE.emergencyStart} a {SCHEDULE.emergencyEnd} hrs (Todos los días)
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="show"
              className="text-4xl md:text-5xl lg:text-6xl"
              style={{ color: "#fff", marginTop: "1.5rem", marginBottom: "1.25rem" }}
            >
              Hospital Clínico
              <br />
              Veterinario{" "}
              <span style={{ color: "var(--amber)" }}>Limache</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="show"
              className="text-lg"
              style={{ color: "rgba(255,255,255,0.82)", maxWidth: "34rem", marginBottom: "2rem" }}
            >
              Atención clínica integral, diagnóstico por imágenes y urgencias en Limache. Más de
              <strong style={{ color: "#fff" }}> 6 años cuidando</strong> a las mascotas de nuestra comunidad, con trato humano y tecnología profesional.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} initial="hidden" animate="show" className="flex flex-wrap gap-3">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => {
                  const el = document.getElementById("agendar")
                  if (el) el.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <Calendar /> Agendar Hora Online
              </button>
              <a href="https://wa.me/56988373192?text=Hola%20HCV%20Limache,%20quiero%20agendar%20una%20hora%20para%20mi%20mascota" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
                <WhatsAppIcon /> WhatsApp +56 9 8837 3192
              </a>
            </motion.div>

            {/* mini trust row */}
            <motion.div variants={fadeUp} custom={4} initial="hidden" animate="show" className="flex flex-wrap gap-x-6 gap-y-3" style={{ marginTop: "2.25rem" }}>
              <span className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                <ShieldCheck width={18} height={18} style={{ color: "var(--amber)" }} /> Equipo multidisciplinario
              </span>
              <span className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                <Clock width={18} height={18} style={{ color: "var(--amber)" }} /> Lun–Dom {SCHEDULE.dayMorning}
              </span>
              <span className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                <MapPin width={18} height={18} style={{ color: "var(--amber)" }} /> {ADDRESS.street} {ADDRESS.locals}
              </span>
            </motion.div>
          </div>

          {/* RIGHT: visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            style={{ position: "relative" }}
          >
            <div style={{ position: "relative", borderRadius: "1.75rem", overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.18)" }}>
              <img
                src={IMAGES.hero}
                alt="Atención veterinaria profesional en HCV Limache"
                loading="eager"
                onError={(e) => {
                  const el = e.currentTarget as HTMLImageElement
                  el.src = "https://images.unsplash.com/photo-1583511655450-23989090a76e?w=1200&h=900&fit=crop"
                }}
                style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }}
              />
              {/* dark overlay for legibility */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,39,68,0.75) 0%, rgba(8,39,68,0.15) 45%, rgba(8,39,68,0) 70%)" }} />

              {/* rating chip */}
              <div style={{ position: "absolute", top: "1rem", left: "1rem", display: "flex", alignItems: "center", gap: "0.4rem", background: "rgba(255,255,255,0.95)", color: "var(--navy)", padding: "0.45rem 0.8rem", borderRadius: "9999px", fontWeight: 700, fontSize: "0.8rem", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>
                <Star width={15} height={15} style={{ color: "var(--amber)" }} fill="var(--amber)" /> 5.0 · Tutores locales
              </div>

              {/* caption */}
              <div style={{ position: "absolute", bottom: "1.25rem", left: "1.25rem", right: "1.25rem", color: "#fff" }}>
                <p className="font-semibold text-sm">Cuidado clínico avanzado</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.8)" }}>Consultas · Diagnóstico · Urgencias nocturnas</p>
              </div>
            </div>

            {/* floating key-data card */}
            <motion.div
              className="animate-float"
              style={{
                position: "absolute",
                bottom: "-1.75rem",
                left: "-1rem",
                background: "#fff",
                borderRadius: "1rem",
                padding: "0.9rem 1.1rem",
                boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
                display: "flex",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <span style={{ width: 34, height: 34, borderRadius: "0.7rem", background: "var(--amber-50)", color: "var(--amber-600)", display: "grid", placeItems: "center" }}>
                  <Award width={18} height={18} />
                </span>
                <div>
                  <p className="font-black text-sm" style={{ color: "var(--navy)" }}>+6 años</p>
                  <p className="text-xs" style={{ color: "var(--slate-500)" }}>en Limache</p>
                </div>
              </div>
              <span style={{ width: 1, height: 30, background: "var(--slate-200)" }} />
              <div>
                <p className="font-black text-sm" style={{ color: "var(--navy)" }}>Lun–Dom</p>
                <p className="text-xs" style={{ color: "var(--slate-500)" }}>Atención diurna</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}