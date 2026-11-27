import { motion } from "framer-motion"
import { Award, Moon, Users, Star } from "lucide-react"

const stats = [
  { id: "1", icon: Award, value: "+6", label: "Años cuidando mascotas", sub: "en Limache", tone: "amber" },
  { id: "2", icon: Moon, value: "20:00–08:00", label: "Urgencias nocturnas", sub: "Todos los días", tone: "navy" },
  { id: "3", icon: Users, value: "Equipo", label: "Médicos especialistas", sub: "Multidisciplinario", tone: "blue" },
  { id: "4", icon: Star, value: "5.0", label: "Valoración de tutores", sub: "Reseñas locales", tone: "amber" },
]

const toneMap: Record<string, { bg: string; fg: string }> = {
  amber: { bg: "var(--amber-50)", fg: "var(--amber-600)" },
  navy: { bg: "var(--navy)", fg: "#fff" },
  blue: { bg: "var(--blue-50)", fg: "var(--blue)" },
}

export const TrustBar = () => {
  return (
    <section style={{ backgroundColor: "#fff", borderBottom: "1px solid var(--slate-100)" }}>
      <div className="container" style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => {
            const Icon = s.icon
            const tone = toneMap[s.tone]
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="card"
                style={{ padding: "1.25rem", display: "flex", alignItems: "center", gap: "0.9rem" }}
              >
                <span style={{ width: 46, height: 46, borderRadius: "0.85rem", background: tone.bg, color: tone.fg, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon width={22} height={22} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <p className="font-black" style={{ color: "var(--navy)", fontSize: "1.05rem", lineHeight: 1.1 }}>{s.value}</p>
                  <p className="text-xs font-semibold" style={{ color: "var(--slate-700)" }}>{s.label}</p>
                  <p className="text-xs" style={{ color: "var(--slate-400)" }}>{s.sub}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}