import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

function About() {
  return (
    <section id="sobre-mi" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Perfil profesional" title="Backend, automatizacion e IA aplicada con criterio de producto">
          Desarrollador de software con interes en backend, automatizacion e inteligencia artificial aplicada al desarrollo. Experiencia construyendo aplicaciones web completas con Python, Django y React, ademas de conocimientos en Java, APIs REST y arquitectura cliente-servidor.
        </SectionHeader>
        <motion.div className="glass-card neon-border mx-auto max-w-4xl rounded-3xl p-7 md:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55 }}>
          <p className="text-lg leading-8 text-slate-200 md:text-xl md:leading-9">
            Soy desarrollador de software especializado en backend, APIs REST y aplicaciones full-stack. Me interesa especialmente la integracion de inteligencia artificial en productos reales, la automatizacion de procesos y la construccion de herramientas utiles, mantenibles y escalables.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {['Resolucion de problemas', 'Buenas practicas', 'Aprendizaje constante'].map((item) => (
              <div key={item} className="rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.04] p-4 text-sm font-medium text-cyan-100">{item}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
