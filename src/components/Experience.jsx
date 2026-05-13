import { motion } from 'framer-motion'
import { BriefcaseBusiness } from 'lucide-react'
import SectionHeader from './SectionHeader'

function Experience() {
  const tasks = [
    'Implementación y personalización de funcionalidades web con JavaScript, HTML y CSS.',
    'Integración de servicios web y APIs.',
    'Desarrollo de scripts en Python para automatización de procesos internos.',
    'Mantenimiento y optimización de plataforma WordPress.',
    'Mejora de interacción y experiencia de usuario.',
  ]

  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Experiencia" title="Experiencia web y automatización en entorno real" />
        <motion.article className="glass-card neon-border mx-auto max-w-4xl rounded-3xl p-7 md:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55 }}>
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <div className="h-fit rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200"><BriefcaseBusiness size={24} /></div>
              <div>
                <h3 className="text-2xl font-semibold text-white">Instituto de Smart Ageing</h3>
                <p className="mt-1 text-cyan-200">Web Developer</p>
              </div>
            </div>
            <p className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">Madrid | 2024 - 2025</p>
          </div>
          <ul className="mt-8 grid gap-3 text-slate-300">
            {tasks.map((task) => (
              <li key={task} className="flex gap-3 leading-7"><span className="mt-3 size-1.5 rounded-full bg-emerald-300" /><span>{task}</span></li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  )
}

export default Experience
