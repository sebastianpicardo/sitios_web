import { motion } from "framer-motion"
import type { SVGProps } from "react"
import { Users, Award, Star, CheckCircle2 } from "lucide-react"
import { CONTACT } from "../config/siteConfig"

const InstagramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="17.5" x2="17.51" y2="17.5" />
  </svg>
)

const cards = [
  { icon: Award, value: "6+", label: "Años en Limache", tone: "amber" },
  { icon: Users, value: "Equipo", label: "Médicos especialistas", tone: "blue" },
  { icon: Star, value: "5.0", label: "Valoración de tutores", tone: "amber" },
]

const toneMap: Record<string, { bg: string; fg: string }> = {
  amber: { bg: "var(--amber-50)", fg: "var(--amber-600)" },
  blue: { bg: "var(--blue-50)", fg: "var(--blue)" },
}

export const CommunitySection = () => {
  return (
    <section className="section" style={{ backgroundColor: "var(--slate-50)" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><InstagramIcon className="w-4 h-4" style={{ width: 16, height: 16 }} /> Comunidad</span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>+6 años cuidando a Limache</h2>
          <p>Más de media década acompañando a las familias y sus mascotas. Síguenos para consejos, casos de alta y novedades.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" style={{ marginBottom: "2.5rem" }}>
          {cards.map((c, i) => {
            const Icon = c.icon
            const tone = toneMap[c.tone]
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="card"
                style={{ padding: "1.75rem", textAlign: "center" }}
              >
                <span style={{ width: 60, height: 60, borderRadius: "50%", background: tone.bg, color: tone.fg, display: "grid", placeItems: "center", margin: "0 auto 1rem" }}>
                  <Icon width={28} height={28} />
                </span>
                <p className="text-3xl font-black" style={{ color: "var(--navy)" }}>{c.value}</p>
                <p className="text-sm" style={{ color: "var(--slate-500)" }}>{c.label}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          style={{ borderRadius: "var(--radius-2xl)", background: "linear-gradient(135deg, var(--navy), var(--blue))", padding: "clamp(2rem, 5vw, 3.5rem)", color: "#fff", position: "relative", overflow: "hidden", boxShadow: "var(--shadow-navy)" }}
        >
          <div className="pointer-events-none" style={{ position: "absolute", top: -50, right: -30, width: 220, height: 220, borderRadius: "50%", background: "rgba(245,158,11,0.22)", filter: "blur(50px)" }} />
          <div className="grid lg:grid-cols-2 gap-8 items-center" style={{ position: "relative", zIndex: 1 }}>
            <div>
              <span className="badge badge-light" style={{ marginBottom: "1rem" }}>
                <InstagramIcon style={{ width: 15, height: 15 }} /> @hcvlimache
              </span>
              <h3 className="text-3xl" style={{ color: "#fff", marginBottom: "0.75rem" }}>Síguenos en Instagram</h3>
              <p style={{ color: "rgba(255,255,255,0.82)", marginBottom: "1.5rem" }}>
                Casos de alta, consejos de cuidado, promociones y todo lo que pasa en HCV Limache. Únete a nuestra comunidad de tutores responsables.
              </p>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: "#fff", color: "var(--navy)" }}>
                <InstagramIcon style={{ width: 18, height: 18 }} /> Ver @hcvlimache
              </a>
            </div>
            <ul className="flex flex-col gap-2">
              {["Casos de recuperación y altas", "Consejos de salud preventiva", "Promociones y novedades", "Contenido educativo para tutores"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>
                  <CheckCircle2 width={16} height={16} style={{ color: "var(--amber)" }} /> {t}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}