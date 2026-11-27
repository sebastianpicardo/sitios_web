import { motion } from "framer-motion"
import { Droplet, AlertTriangle, Leaf, Sun, Bone, MessageCircle, HeartPulse } from "lucide-react"
import { ALERT_SIGNALS } from "../config/siteConfig"

const signalIconMap: Record<string, React.ElementType> = {
  Droplet,
  AlertTriangle,
  Leaf,
  Sun,
  Bone,
}

export const EmergencyGuideSection = () => {
  return (
    <section id="guiayuda" className="section" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" style={{ color: "var(--amber-600)" }}>
            <AlertTriangle width={16} height={16} /> Guía rápida para tutores
          </span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>¿Cuándo acudir de urgencia?</h2>
          <p>Señales de alerta que no debes ignorar. Si notas alguno de estos síntomas, contáctanos de inmediato.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALERT_SIGNALS.map((signal, i) => {
            const Icon = signalIconMap[signal.icon] ?? HeartPulse
            const urgent = signal.color === "accent"
            return (
              <motion.article
                key={signal.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="card"
                style={{ padding: "1.6rem", position: "relative", borderColor: urgent ? "var(--amber-100)" : undefined, display: "flex", flexDirection: "column" }}
              >
                {urgent && (
                  <span className="badge badge-amber" style={{ alignSelf: "flex-start", marginBottom: "0.9rem", fontSize: "0.68rem" }}>
                    <AlertTriangle width={12} height={12} /> Urgente
                  </span>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.9rem" }}>
                  <span style={{ width: 50, height: 50, borderRadius: "0.9rem", display: "grid", placeItems: "center", background: urgent ? "var(--amber-50)" : "var(--blue-50)", color: urgent ? "var(--amber-600)" : "var(--blue)", flexShrink: 0 }}>
                    <Icon width={24} height={24} />
                  </span>
                  <h3 className="font-bold" style={{ color: "var(--navy)", fontSize: "1.05rem" }}>{signal.title}</h3>
                </div>
                <p className="text-sm" style={{ color: "var(--slate-500)", flexGrow: 1, marginBottom: "1.1rem" }}>{signal.description}</p>
                <a
                  href={`https://wa.me/56988373192?text=${encodeURIComponent(signal.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{ alignSelf: "flex-start", background: urgent ? "var(--amber)" : "var(--navy)", color: "#fff", boxShadow: urgent ? "0 10px 24px rgba(245,158,11,0.3)" : "0 10px 24px rgba(13,59,102,0.2)" }}
                >
                  <MessageCircle width={15} height={15} /> Consultar por WhatsApp
                </a>
              </motion.article>
            )
          })}
        </div>

        <div style={{ marginTop: "2.5rem", borderRadius: "var(--radius-xl)", background: "linear-gradient(135deg, var(--navy), var(--blue))", padding: "2rem", color: "#fff", textAlign: "center", boxShadow: "var(--shadow-navy)" }}>
          <p className="text-sm font-bold uppercase" style={{ color: "var(--amber-200)", letterSpacing: "0.08em" }}>¿Emergencia ahora mismo?</p>
          <h3 className="text-2xl" style={{ color: "#fff", margin: "0.5rem 0 1.1rem" }}>Llámanos o escríbenos por WhatsApp</h3>
          <a href="https://wa.me/56988373192?text=Hola%20HCV%20Limache,%20tengo%20una%20emergencia%20veterinaria%20y%20necesito%20atenci%C3%B3n%20inmediata" target="_blank" rel="noopener noreferrer" className="btn btn-amber btn-lg">
            <MessageCircle width={18} height={18} /> WhatsApp de Emergencia
          </a>
        </div>
      </div>
    </section>
  )
}