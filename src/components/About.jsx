import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

function About() {
  return (
    <section id="sobre-mi" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Perfil profesional" title="Backend, automatización e IA aplicada con criterio de producto">
          Desarrollador de software con interés en backend, automatización e inteligencia artificial aplicada al desarrollo. Experiencia construyendo aplicaciones web completas con Python, Django y React, además de conocimientos en Java, APIs REST y arquitectura cliente-servidor.
        </SectionHeader>
        <motion.div className="glass-card neon-border mx-auto max-w-4xl rounded-3xl p-7 md:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55 }}>
          <p className="text-lg leading-8 text-slate-200 md:text-xl md:leading-9">
            Soy desarrollador de software especializado en backend, APIs REST y aplicaciones full-stack. Me interesa especialmente la integración de inteligencia artificial en productos reales, la automatización de procesos y la construcción de herramientas útiles, mantenibles y escalables.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {['Resolución de problemas', 'Buenas prácticas', 'Aprendizaje constante'].map((item) => (
              <div key={item} className="rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.04] p-4 text-sm font-medium text-cyan-100">{item}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
