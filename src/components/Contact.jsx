import { motion } from 'framer-motion'
import { FileText, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28">
      <div className="section-shell">
        <motion.div className="glass-card neon-border relative overflow-hidden rounded-[2rem] p-7 text-center md:p-12" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6 }}>
          <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent" />
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-300">Contacto</p>
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
            ¿Buscas un perfil junior con base técnica sólida, proyectos reales y ganas de aportar desde el primer día?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Estoy abierto a oportunidades como Software Developer, Backend Developer o Full Stack Developer con foco en Python, FastAPI, React, APIs REST e IA aplicada.
          </p>

          <div className="mx-auto mt-7 max-w-3xl rounded-3xl border border-cyan-300/15 bg-cyan-300/[0.05] p-5 text-left md:p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">Qué busco</p>
            <p className="leading-8 text-slate-200">
              Busco incorporarme a un equipo donde pueda aportar en backend, APIs REST, automatización y desarrollo full-stack, aprendiendo de perfiles con más experiencia y entregando valor desde el primer día.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-slate-300">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 hover:text-cyan-200" aria-label="Enviar email a Jonathan Higes Baragoitia">
              <Mail size={16} /> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 hover:text-cyan-200" aria-label="Abrir GitHub de Jonathan Higes Baragoitia">
              <GitHubIcon size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 hover:text-violet-200" aria-label="Abrir LinkedIn de Jonathan Higes Baragoitia">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
          </div>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-slate-950">
              <Mail size={18} /> Contactar por email
            </a>
            <a href={profile.cv} download className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-6 py-3 font-semibold text-emerald-100 transition hover:border-emerald-200/60 hover:bg-emerald-300/15 focus:outline-none focus:ring-2 focus:ring-emerald-300/60">
              <FileText size={18} /> Descargar CV
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-6 py-3 font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15 focus:outline-none focus:ring-2 focus:ring-cyan-300/60">
              <GitHubIcon size={18} /> Ver GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
