import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'

export const profile = {
  name: 'Jonathan Higes Baragoitia',
  location: 'Madrid, Espana',
  email: 'jonathanbaragoitia@gmail.com',
  github: 'https://github.com/JonathanBaragoitia',
  linkedin: 'https://www.linkedin.com/in/jonathan-higes-baragoitia-b176ba12a/',
}

export const navItems = [
  { label: 'Sobre mi', href: '#sobre-mi' },
  { label: 'Stack', href: '#stack' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
]

export const skills = [
  {
    title: 'Backend',
    icon: Server,
    items: ['Python', 'FastAPI', 'Django', 'Java', 'Spring Boot', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Bases de datos',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy', 'Alembic'],
  },
  {
    title: 'DevOps / Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'GitHub Actions', 'Postman', 'VS Code'],
  },
  {
    title: 'IA & Automatizacion',
    icon: BrainCircuit,
    items: ['Ollama', 'LLMs locales', 'Automatizacion con Python', 'AI-assisted development'],
  },
]

export const projects = [
  {
    name: 'AI API Auditor',
    description:
      'Plataforma SaaS de auditoria inteligente de APIs OpenAPI/Swagger con FastAPI, React, PostgreSQL, Docker e integracion con LLM local mediante Ollama.',
    features: [
      'Analisis OpenAPI/Swagger',
      'Deteccion de riesgos tecnicos y de seguridad',
      'Dashboard ejecutivo',
      'Comparacion evolutiva de auditorias',
      'Autenticacion JWT',
      'Docker + PostgreSQL',
      'CI/CD con GitHub Actions',
    ],
    stack: ['FastAPI', 'React', 'PostgreSQL', 'Docker', 'Alembic', 'GitHub Actions', 'Ollama'],
    github: 'https://github.com/JonathanBaragoitia/ai-api-auditor',
  },
  {
    name: 'TaskPilot AI',
    description:
      'Aplicacion full-stack de gestion de tareas con asistencia de IA local, autenticacion, dashboard y arquitectura backend robusta.',
    stack: ['FastAPI', 'React', 'Ollama', 'JWT', 'SQLAlchemy', 'Docker'],
    github: 'https://github.com/JonathanBaragoitia/taskpilot-ai',
  },
  {
    name: 'FastAPI Monitoring Dashboard',
    description:
      'Herramienta de monitorizacion en tiempo real para servicios, latencia, uptime y metricas del sistema.',
    stack: ['FastAPI', 'Python', 'Docker', 'Chart.js', 'psutil'],
    github: 'https://github.com/JonathanBaragoitia/fastapi-monitoring-dashboard',
  },
  {
    name: 'Reportes Urbanos',
    description:
      'Aplicacion full-stack para reportar incidencias urbanas con Django, React, autenticacion, CRUD, filtros y gestion de datos.',
    stack: ['Django', 'React', 'Django REST Framework', 'SQLite/MySQL'],
    github: 'https://github.com/JonathanBaragoitia/Reportes-urbanos',
  },
]

export const valueItems = [
  {
    title: 'Backend orientado a APIs',
    text: 'Diseno endpoints claros, modelos de datos consistentes y flujos de autenticacion pensados para productos reales.',
    icon: GitBranch,
  },
  {
    title: 'Mentalidad de producto',
    text: 'Priorizo soluciones utiles, entendibles para el usuario y mantenibles para el equipo que las evoluciona.',
    icon: Rocket,
  },
  {
    title: 'IA aplicada a herramientas reales',
    text: 'Integro LLMs locales y automatizaciones donde aportan valor concreto, sin depender de artificios innecesarios.',
    icon: Sparkles,
  },
  {
    title: 'Testing, Docker y buenas practicas',
    text: 'Trabajo con entornos reproducibles, control de versiones y estructura de proyecto clara desde fases tempranas.',
    icon: ShieldCheck,
  },
]
