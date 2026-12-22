import { useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import { Wrench, ShieldCheck, Gauge, Clock, CheckCircle2, MessageCircle, MapPin, Phone, Car } from 'lucide-react'

const MULTIPLIERS = { Sedán: 1, SUV: 1.2, 'Pick-up': 1.35 }

const SERVICES = [
  { id: 'aceite', name: 'Cambio de aceite sintético', desc: 'Aceite 5W-30 + filtro + revisión de niveles', base: 1150 },
  { id: 'afinacion', name: 'Afinación mayor', desc: 'Bujías, filtros de aire/gasolina y limpieza de inyectores', base: 2400 },
  { id: 'frenos', name: 'Servicio de frenos', desc: 'Balatas delanteras, rectificado y revisión de líquido', base: 1850 },
  { id: 'obd', name: 'Escaneo computarizado OBD-II', desc: 'Diagnóstico electrónico de motor y sensores', base: 450 },
  { id: 'suspension', name: 'Suspensión y alineación', desc: 'Revisión de amortiguadores, rótulas y balanceo', base: 1350 },
]

const STEPS = [
  { n: '01', title: 'Cotiza en línea', desc: 'Elige tu vehículo y los servicios que necesitas para ver un estimado al instante.' },
  { n: '02', title: 'Agenda por WhatsApp', desc: 'Te confirmamos disponibilidad para recibir tu auto el mismo día en Saltillo.' },
  { n: '03', title: 'Diagnóstico claro', desc: 'Antes de cambiar cualquier pieza te enviamos foto y presupuesto exacto.' },
  { n: '04', title: 'Entrega garantizada', desc: 'Tu vehículo sale probado y con garantía por escrito de 90 días.' },
]

export default function App() {
  const [vehicle, setVehicle] = useState('Sedán')
  const [selected, setSelected] = useState(['aceite', 'obd'])

  const toggle = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const mult = MULTIPLIERS[vehicle]
  const chosenItems = SERVICES.filter((s) => selected.includes(s.id))
  const total = Math.round(chosenItems.reduce((sum, s) => sum + s.base * mult, 0))

  const handleQuote = () => {
    const names = chosenItems.map((s) => s.name).join(', ') || 'diagnóstico general'
    const msg = `Hola Carranza Automotriz, quiero cotizar para mi *${vehicle}*: ${names}. Estimado en web: $${total.toLocaleString('es-MX')} MXN.`
    window.open(`https://wa.me/528440000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="demo-banner">
        Sitio de demostración interactivo — Diseño web para talleres automotrices en Saltillo
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#inicio" className="brand">
            <span className="brand-mark"><Wrench size={20} /></span>
            <span>CARRANZA AUTOMOTRIZ</span>
          </a>
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#cotizador">Cotizador</a>
            <a href="#proceso">Proceso</a>
            <a href="#ubicacion">Ubicación</a>
          </nav>
          <a href="#cotizador" className="btn btn-accent">Cotizar ahora</a>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="eyebrow"><Gauge size={15} /> Saltillo, Coahuila · Diagnóstico profesional</span>
              <h1>Tu auto en orden, <span>sin sorpresas</span> en la cuenta.</h1>
              <p>Mecánica general, afinaciones, frenos, suspensión y escaneo computarizado con garantía por escrito y cotización rápida por WhatsApp.</p>
              <div className="hero-actions">
                <a href="#cotizador" className="btn btn-accent"><Car size={18} /> Calcular estimado</a>
                <a href="#ubicacion" className="btn btn-ghost">Ver ubicación</a>
              </div>
            </motion.div>

            <motion.div className="hero-panel" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
              <div className="hero-panel-item"><ShieldCheck size={22} color="#fb923c" /><div><strong>Garantía de 90 días</strong><span>Por escrito en mano de obra y refacciones</span></div></div>
              <div className="hero-panel-item"><Gauge size={22} color="#60a5fa" /><div><strong>Escáner OBD-II profesional</strong><span>Lectura precisa para todas las marcas</span></div></div>
              <div className="hero-panel-item"><Clock size={22} color="#4ade80" /><div><strong>Entrega mismo día</strong><span>En afinaciones, aceite y frenos básicos</span></div></div>
            </motion.div>
          </div>
        </section>

        <section className="trust-bar">
          <div className="container trust-grid">
            <div className="trust-item"><strong>12+ años</strong><span>En Saltillo</span></div>
            <div className="trust-item"><strong>90 días</strong><span>Garantía escrita</span></div>
            <div className="trust-item"><strong>Multimarca</strong><span>Gasolina e híbridos</span></div>
            <div className="trust-item"><strong>4.8 / 5</strong><span>Calificación local</span></div>
          </div>
        </section>

        <section id="cotizador" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Cotizador rápido de servicio</h2>
              <p>Selecciona tu tipo de vehículo y los servicios que necesitas para obtener un estimado aproximado.</p>
            </div>

            <div className="calc-grid">
              <div className="card">
                <h3 style={{ fontSize: '1.4rem', marginBottom: 12 }}>1. Tipo de vehículo</h3>
                <div className="vehicle-tabs" role="radiogroup" aria-label="Tipo de vehículo">
                  {Object.keys(MULTIPLIERS).map((v) => (
                    <button key={v} className={`v-btn ${vehicle === v ? 'active' : ''}`} onClick={() => setVehicle(v)}>
                      {v}
                    </button>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: 12 }}>2. Selecciona servicios</h3>
                <div className="service-list">
                  {SERVICES.map((s) => {
                    const isSel = selected.includes(s.id)
                    const price = Math.round(s.base * mult)
                    return (
                      <button key={s.id} className={`service-row ${isSel ? 'selected' : ''}`} onClick={() => toggle(s.id)}>
                        <div>
                          <strong>{s.name}</strong>
                          <span>{s.desc}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span className="mono" style={{ fontWeight: 700, color: 'var(--ink)' }}>${price.toLocaleString('es-MX')}</span>
                          <CheckCircle2 size={20} color={isSel ? '#ea580c' : '#cbd5e1'} />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <aside className="summary-card">
                <span style={{ color: '#94a3b8', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 700 }}>Estimado aproximado · {vehicle}</span>
                <AnimatePresence mode="wait">
                  <motion.div key={`${vehicle}-${total}`} className="total-price mono" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                    ${total.toLocaleString('es-MX')} MXN
                  </motion.div>
                </AnimatePresence>
                <p style={{ color: '#94a3b8', fontSize: '0.84rem' }}>*Precio de referencia sujeto a revisión física y marca del vehículo.</p>
                <ul className="summary-list">
                  {chosenItems.length === 0 && <li><span>Sin servicios seleccionados</span></li>}
                  {chosenItems.map((s) => (
                    <li key={s.id}>
                      <span>{s.name}</span>
                      <span className="mono">${Math.round(s.base * mult).toLocaleString('es-MX')}</span>
                    </li>
                  ))}
                </ul>
                <button className="btn btn-accent" style={{ width: '100%' }} onClick={handleQuote}>
                  <MessageCircle size={18} /> Cotizar por WhatsApp
                </button>
              </aside>
            </div>
          </div>
        </section>

        <section id="proceso" className="section" style={{ background: '#eff6ff' }}>
          <div className="container">
            <div className="section-head">
              <h2>Cómo trabajamos</h2>
              <p>Cuatro pasos claros para que siempre sepas qué se le hace a tu auto.</p>
            </div>
            <div className="steps-grid">
              {STEPS.map((st, idx) => (
                <motion.article
                  key={st.n}
                  className="step-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                >
                  <span className="step-num mono">PASO {st.n}</span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="ubicacion" className="section">
          <div className="container">
            <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
              <div style={{ display: 'flex', gap: 12 }}><MapPin color="var(--accent)" /><div><strong>Ubicación</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>Blvd. Venustiano Carranza, Saltillo, Coah.</div></div></div>
              <div style={{ display: 'flex', gap: 12 }}><Clock color="var(--accent)" /><div><strong>Horario</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>Lun–Vie 8:30–18:30 h · Sáb 9:00–14:00 h</div></div></div>
              <div style={{ display: 'flex', gap: 12 }}><Phone color="var(--accent)" /><div><strong>WhatsApp</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>+52 844 000 0000 (muestra)</div></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p><strong>Carranza Automotriz</strong> · Saltillo, Coahuila · Sitio de demostración creado en React + Framer Motion</p>
        </div>
      </footer>

      <a className="wa-float" href="https://wa.me/528440000000" target="_blank" rel="noopener noreferrer" aria-label="Cotizar por WhatsApp">
        <MessageCircle size={26} />
      </a>
    </MotionConfig>
  )
}
