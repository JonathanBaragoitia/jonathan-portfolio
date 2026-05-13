import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeader from './SectionHeader'

function Education() {
  return (
    <section id="formacion" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Formacion" title="Base tecnica full-stack orientada a aplicaciones web" />
        <motion.article className="glass-card neon-border mx-auto max-w-4xl rounded-3xl p-7 md:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55 }}>
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <div className="h-fit rounded-2xl border border-violet-300/20 bg-violet-300/10 p-3 text-violet-200"><GraduationCap size={26} /></div>
              <div>
                <h3 className="text-2xl font-semibold text-white">Grado Superior en Desarrollo de Aplicaciones Web (DAW)</h3>
                <p className="mt-1 text-violet-200">IES Euroformac, Madrid</p>
              </div>
            </div>
            <p className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">2023 - 2025</p>
          </div>
          <p className="mt-8 leading-8 text-slate-300">
            Formacion en programacion orientada a objetos, backend, frontend, bases de datos relacionales, arquitectura cliente-servidor, APIs REST, Git y desarrollo full-stack.
          </p>
        </motion.article>
      </div>
    </section>
  )
}

export default Education
