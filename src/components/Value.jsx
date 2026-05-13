import { motion } from 'framer-motion'
import { valueItems } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Value() {
  return (
    <section id="diferenciales" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Lo que aporto" title="Perfil junior con proyectos reales y foco en entregar valor" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {valueItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article key={item.title} className="glass-card neon-border rounded-3xl p-6" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <div className="mb-5 inline-flex rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-200"><Icon size={23} /></div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Value
