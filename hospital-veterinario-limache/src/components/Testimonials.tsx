import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { TESTIMONIALS } from "../config/siteConfig"

export const TestimonialsSection = () => {
  return (
    <section className="section" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><Star width={16} height={16} /> Testimonios</span>
          <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem" }}>Lo que dicen nuestros tutores</h2>
          <p>Familias de Limache y alrededores que confían en HCV Limache.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="card"
              style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}
            >
              <Quote width={30} height={30} style={{ color: "var(--blue-100)", marginBottom: "0.75rem" }} />
              <div className="flex items-center gap-1" style={{ marginBottom: "0.85rem" }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} width={15} height={15} style={{ color: "var(--amber)" }} fill="var(--amber)" />
                ))}
                <span className="text-xs" style={{ color: "var(--slate-400)", marginLeft: "0.4rem" }}>{t.location}</span>
              </div>
              <p className="text-sm" style={{ color: "var(--slate-600)", lineHeight: 1.7, flexGrow: 1, marginBottom: "1.25rem" }}>
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <span style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--blue-50)", color: "var(--blue)", display: "grid", placeItems: "center", fontWeight: 800 }}>
                  {t.author.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold" style={{ color: "var(--navy)" }}>{t.author}</p>
                  <p className="text-xs" style={{ color: "var(--slate-400)" }}>Tutor de mascota</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}