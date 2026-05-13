import { motion } from 'framer-motion'
import { Radar } from 'lucide-react'

function Availability() {
  return (
    <section className="section-shell -mt-8 pb-10 md:-mt-14 md:pb-14" aria-label="Disponibilidad profesional">
      <motion.div
        className="glass-card neon-border flex flex-col items-start gap-4 rounded-3xl p-5 sm:flex-row sm:items-center md:p-6"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-200">
          <Radar size={22} />
        </div>
        <p className="text-base leading-7 text-slate-200 md:text-lg">
          <span className="font-semibold text-emerald-200">Disponible para oportunidades junior/junior+</span> como Backend Developer,
          Full Stack Developer o Software Developer en Madrid, remoto o híbrido.
        </p>
      </motion.div>
    </section>
  )
}

export default Availability
