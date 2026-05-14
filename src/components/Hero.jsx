import { motion } from 'framer-motion'
import { ArrowDown, FileText, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-200">
            <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(74,222,128,0.9)]" />
            Developer junior / junior+ orientado a producto
          </div>
          <p className="mb-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={16} className="text-cyan-300" />
            {profile.location}
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-5 text-xl font-medium text-cyan-200 md:text-2xl">Software Developer | Backend & AI Applications</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Desarrollo aplicaciones full-stack, APIs REST y herramientas con IA aplicada usando Python, FastAPI, React y Docker.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#proyectos" aria-label="Ver proyectos destacados" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-950">
              Ver proyectos <ArrowDown size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Contactar por email con Jonathan Higes Baragoitia" className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-6 py-3 font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15 focus:outline-none focus:ring-2 focus:ring-cyan-300/60">
              <Mail size={18} /> Contactar
            </a>
            <a href={profile.cv} download aria-label="Descargar CV de Jonathan Higes Baragoitia" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-6 py-3 font-semibold text-emerald-100 transition hover:border-emerald-200/60 hover:bg-emerald-300/15 focus:outline-none focus:ring-2 focus:ring-emerald-300/60">
              <FileText size={18} /> Descargar CV
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Abrir GitHub de Jonathan Higes Baragoitia" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 font-semibold text-slate-200 transition hover:border-violet-300/40 hover:text-violet-200 focus:outline-none focus:ring-2 focus:ring-violet-300/60">
              <GitHubIcon size={18} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Abrir LinkedIn de Jonathan Higes Baragoitia" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 font-semibold text-slate-200 transition hover:border-emerald-300/40 hover:text-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-300/60">
              <LinkedInIcon size={18} /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-md" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}>
          <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="glass-card neon-border relative overflow-hidden rounded-[2rem] p-6">
            <div className="absolute right-6 top-6 rounded-full border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200"><Sparkles size={22} /></div>
            <div className="mb-10 flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-slate-400"><span className="h-px w-10 bg-cyan-300/60" /> Backend & AI stack</div>
            <div className="space-y-4 font-mono text-sm text-slate-300">
              <p><span className="text-emerald-300">jonathan@backend</span>:~$ stack --focus backend</p>
              <p className="text-cyan-200">Python FastAPI React Docker REST APIs</p>
              <p><span className="text-violet-300">focus</span>: API design + automation</p>
              <p><span className="text-emerald-300">ai</span>: local LLMs for practical tooling</p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 text-center">
              {['APIs', 'IA', 'Full-stack'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4"><p className="text-sm font-semibold text-white">{item}</p></div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
