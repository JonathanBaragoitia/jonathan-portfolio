import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionHeader from './SectionHeader'
import { GitHubIcon } from './SocialIcons'

function Projects() {
  return (
    <section id="proyectos" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeader eyebrow="Proyectos destacados" title="Portfolio técnico con foco en backend, producto e IA aplicada">
          Proyectos pensados para mostrar criterio técnico, arquitectura cliente-servidor y capacidad de construir soluciones completas.
        </SectionHeader>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.name} className="group glass-card neon-border relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 md:p-8" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.06 }}>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent opacity-60" />
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">Proyecto 0{index + 1}</p>
                  <h3 className="text-2xl font-semibold text-white md:text-3xl">{project.name}</h3>
                </div>
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">GitHub</div>
              </div>

              <p className="leading-8 text-slate-300">{project.description}</p>

              {project.features && (
                <ul className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-2 size-1.5 rounded-full bg-cyan-300" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 grid gap-3">
                {project.details.map((detail) => (
                  <div key={detail.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">{detail.label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{detail.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-100">{tech}</span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Abrir repositorio GitHub de ${project.name}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950">
                  <GitHubIcon size={17} /> GitHub
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Ver detalles de ${project.name}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-300/40 hover:text-violet-200 focus:outline-none focus:ring-2 focus:ring-violet-300/60">
                  Ver detalles en GitHub <ExternalLink size={17} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
