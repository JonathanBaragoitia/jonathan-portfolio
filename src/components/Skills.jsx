import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Skills() {
  return (
    <section id="stack" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Stack tecnico" title="Tecnologias para construir APIs, dashboards y herramientas reales">
          Un stack practico para desarrollar backend, interfaces modernas, bases de datos y flujos con IA local.
        </SectionHeader>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {skills.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.article key={group.title} className="glass-card neon-border rounded-3xl p-6" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200"><Icon size={22} /></div>
                  <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300">{skill}</span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
