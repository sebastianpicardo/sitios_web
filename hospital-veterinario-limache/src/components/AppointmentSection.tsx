import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dog, Cat, Calendar, Sprout, Phone, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react"
import { CONTACT } from "../config/siteConfig"

interface FormData {
  tutorName: string
  petName: string
  petSpecies: "Perro" | "Gato" | "Otro"
  service: string
  preferredDay: string
  preferredBlock: "Mañana" | "Tarde"
  reason: string
}

const EMPTY: FormData = {
  tutorName: "",
  petName: "",
  petSpecies: "Perro",
  service: "",
  preferredDay: "",
  preferredBlock: "Mañana",
  reason: "",
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.543 4.363c-1.794-.002-3.49.641-4.762 1.761l-.053.047c-.013.011-1.293 1.113-1.472 1.418-.191.328-.288.896-.123 1.477.178.621.793 1.709 1.58 2.47.168.163.263.282.144.391l-.001.001-.014.005-.176.112a1 1 0 0 0-.045.05c-.536.68-.894 1.414-1.13 2.177-.168.542-.198 1.06-.067 1.548l.001.003c.117.435.389.801.787 1.071l.004.002c.415.281.873.51 1.364.662l.002.001c.468.144.945.207 1.425.207q1.085-.001 2.107-.646l.002-.001c1.507-.948 2.27-2.312 2.537-3.842l.001-.006c.053-.299.066-.594.004-.887l-.001-.006c-.055-.263-.265-.473-.451-.619-.533-.419-1.485-1.154-2.322-1.762l-.002-.001c-.036-.026-.078-.045-.12-.072a4 4 0 0 0-.15-.092c-.181-.1-.34-.202-.501-.282-.574-.286-1.127-.45-1.646-.45q-.817-.001-1.626.319l-.002-.001c-1.106.435-1.958 1.29-2.477 2.438l-.001.003c-.313.696-.469 1.438-.422 2.196l.001.006c.033.513.197 1.005.478 1.463l.001.002c.45.737 1.099 1.383 1.903 1.849l.002.001q1.182.721 2.448.978l.003-.001c1.115.227 2.252.237 3.372.035l.004-.001c1.44-.261 2.627-.839 3.52-1.719l.002-.002a23 23 0 0 0 1.569-1.604c.396-.455.703-.968.918-1.515.173-.442.27-.897.27-1.364 0-.61-.125-1.202-.363-1.766-.215-.51-.529-.978-.944-1.385l-.001-.001c-1.017-1.004-2.227-1.733-3.649-2.167l-.002-.001c-.465-.141-.942-.224-1.423-.225z" />
  </svg>
)

export const AppointmentSection = () => {
  const [step, setStep] = React.useState(1)
  const [data, setData] = React.useState<FormData>(EMPTY)

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }))

  const buildMessage = () => {
    const blockTime = data.preferredBlock === "Mañana" ? "09:30 - 13:30" : "15:00 - 19:30"
    return `Hola HCV Limache, quiero agendar una hora:\n\n👤 Tutor: ${data.tutorName}\n🐾 Mascota: ${data.petName} (${data.petSpecies})\n🏥 Servicio: ${data.service}\n📅 Día: ${data.preferredDay}\n⏰ Bloque: ${data.preferredBlock} (${blockTime})\n📝 Motivo: ${data.reason}\n\nQuedo atento a su confirmación.`
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(`${CONTACT.whatsappUrl}?text=${encodeURIComponent(buildMessage())}`, "_blank")
  }

  const SpeciesIcon = data.petSpecies === "Gato" ? Cat : data.petSpecies === "Otro" ? Sprout : Dog

  return (
    <section id="agendar" className="section" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left intro */}
          <div>
            <span className="eyebrow"><Calendar width={16} height={16} /> Agendamiento online</span>
            <h2 className="text-4xl md:text-5xl" style={{ marginTop: "0.75rem", marginBottom: "1rem" }}>
              Agenda la hora de tu mascota en 3 pasos
            </h2>
            <p style={{ color: "var(--slate-500)", marginBottom: "2rem", maxWidth: "30rem" }}>
              Completa el formulario y te confirmamos por WhatsApp al instante. Sin llamadas, sin esperas.
            </p>

            <ul className="flex flex-col gap-4">
              {[
                { n: "1", t: "Datos del tutor y mascota", d: "Cuéntanos quién eres y cómo se llama tu compañero." },
                { n: "2", t: "Día y bloque horario", d: "Elige mañana (09:30–13:30) o tarde (15:00–19:30)." },
                { n: "3", t: "Confirma por WhatsApp", d: "Recibimos tu solicitud con todos los datos listos." },
              ].map((s) => (
                <li key={s.n} className="flex items-start gap-4">
                  <span style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--navy)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flexShrink: 0 }}>{s.n}</span>
                  <div>
                    <p className="font-bold" style={{ color: "var(--navy)" }}>{s.t}</p>
                    <p className="text-sm" style={{ color: "var(--slate-500)" }}>{s.d}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="card" style={{ marginTop: "2rem", padding: "1.25rem", display: "flex", gap: "0.9rem", alignItems: "center", background: "var(--blue-50)", borderColor: "var(--blue-100)" }}>
              <Phone width={22} height={22} style={{ color: "var(--blue)" }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--navy)" }}>¿Prefieres llamar?</p>
                <a href={`tel:${CONTACT.phone}`} className="font-bold" style={{ color: "var(--blue)" }}>{CONTACT.whatsapp}</a>
              </div>
            </div>
          </div>

          {/* Right form card */}
          <div className="card" style={{ padding: "clamp(1.5rem, 4vw, 2.5rem)", borderColor: "var(--slate-100)", boxShadow: "var(--shadow-lg)" }}>
            {/* progress */}
            <div className="flex items-center gap-2" style={{ marginBottom: "1.75rem" }}>
              {[1, 2, 3].map((n) => (
                <React.Fragment key={n}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "0.8rem", fontWeight: 800, background: step >= n ? "var(--navy)" : "var(--slate-100)", color: step >= n ? "#fff" : "var(--slate-400)", transition: "all .25s" }}>
                      {step > n ? <CheckCircle2 width={16} height={16} /> : n}
                    </span>
                  </div>
                  {n < 3 && <div style={{ flex: 1, height: 2, background: step > n ? "var(--navy)" : "var(--slate-100)", transition: "all .25s" }} />}
                </React.Fragment>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="s1"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  onSubmit={(e) => { e.preventDefault(); if (data.tutorName && data.petName) setStep(2) }}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="label" htmlFor="tutor">Nombre del tutor *</label>
                    <input id="tutor" className="input" placeholder="Tu nombre completo" value={data.tutorName} onChange={(e) => set("tutorName", e.target.value)} required />
                  </div>
                  <div>
                    <label className="label" htmlFor="pet">Nombre de la mascota *</label>
                    <input id="pet" className="input" placeholder="Nombre de tu perro o gato" value={data.petName} onChange={(e) => set("petName", e.target.value)} required />
                  </div>
                  <div>
                    <span className="label">Especie</span>
                    <div className="flex gap-3">
                      {(["Perro", "Gato", "Otro"] as const).map((sp) => (
                        <button key={sp} type="button" className={`pill ${data.petSpecies === sp ? "pill-active" : ""}`} onClick={() => set("petSpecies", sp)}>
                          {sp === "Perro" && <Dog width={16} height={16} />}
                          {sp === "Gato" && <Cat width={16} height={16} />}
                          {sp === "Otro" && <Sprout width={16} height={16} />}
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block mt-2">
                    Continuar <ChevronRight width={18} height={18} />
                  </button>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="s2"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  onSubmit={(e) => { e.preventDefault(); if (data.service && data.preferredDay) setStep(3) }}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="label" htmlFor="service">Servicio requerido *</label>
                    <select id="service" className="select" value={data.service} onChange={(e) => set("service", e.target.value)} required>
                      <option value="">Selecciona un servicio</option>
                      <option>Consulta Médica</option>
                      <option>Radiografía</option>
                      <option>Ecografía</option>
                      <option>Hospitalización</option>
                      <option>Especialidad</option>
                      <option>Atención a Domicilio</option>
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="day">Día preferido *</label>
                    <input id="day" type="date" className="input" value={data.preferredDay} onChange={(e) => set("preferredDay", e.target.value)} required min={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div>
                    <span className="label">Bloque horario *</span>
                    <div className="flex gap-3">
                      <button type="button" className={`pill ${data.preferredBlock === "Mañana" ? "pill-active" : ""}`} onClick={() => set("preferredBlock", "Mañana")}>
                        <Calendar width={16} height={16} /> Mañana 09:30–13:30
                      </button>
                      <button type="button" className={`pill ${data.preferredBlock === "Tarde" ? "pill-active" : ""}`} onClick={() => set("preferredBlock", "Tarde")}>
                        <Calendar width={16} height={16} /> Tarde 15:00–19:30
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <button type="button" onClick={() => setStep(1)} className="text-sm font-semibold flex items-center gap-1" style={{ color: "var(--slate-500)" }}>
                      <ChevronLeft width={16} height={16} /> Volver
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Continuar <ChevronRight width={18} height={18} />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 3 && (
                <motion.form
                  key="s3"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  onSubmit={submit}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="label" htmlFor="reason">Motivo de la consulta *</label>
                    <textarea id="reason" className="textarea" placeholder="Describe brevemente el motivo o los síntomas de tu mascota" value={data.reason} onChange={(e) => set("reason", e.target.value)} required />
                  </div>
                  <div style={{ background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "var(--radius)", padding: "1rem", fontSize: "0.85rem", color: "var(--slate-600)" }}>
                    <strong style={{ color: "var(--navy)" }}>Resumen:</strong> {data.petName || "Tu mascota"} ({data.petSpecies}) · {data.service || "Servicio"} · {data.preferredBlock}
                  </div>
                  <button type="submit" className="btn btn-whatsapp btn-block btn-lg">
                    <WhatsAppIcon /> Confirmar por WhatsApp
                  </button>
                  <button type="button" onClick={() => setStep(2)} className="text-sm font-semibold self-center" style={{ color: "var(--slate-500)" }}>
                    <ChevronLeft width={16} height={16} style={{ display: "inline", verticalAlign: "middle" }} /> Volver atrás
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="text-xs flex items-center gap-1 justify-center" style={{ color: "var(--slate-400)", marginTop: "1rem" }}>
              <SpeciesIcon width={14} height={14} /> Tu solicitud se envía directo a nuestro WhatsApp oficial
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}