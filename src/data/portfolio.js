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
  location: 'Madrid, España',
  email: 'jonathanbaragoitia@gmail.com',
  github: 'https://github.com/JonathanBaragoitia',
  linkedin: 'https://www.linkedin.com/in/jonathan-higes-baragoitia-b176ba12a/',
  cv: '/CV_Jonathan_Higes_Baragoitia.pdf',
}

export const navItems = [
  { label: 'Sobre mí', href: '#sobre-mi' },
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
    title: 'IA & Automatización',
    icon: BrainCircuit,
    items: ['Ollama', 'LLMs locales', 'Automatización con Python', 'AI-assisted development'],
  },
]

export const projects = [
  {
    name: 'AI API Auditor',
    description:
      'Plataforma SaaS de auditoría inteligente de APIs OpenAPI/Swagger con FastAPI, React, PostgreSQL, Docker e integración con LLM local mediante Ollama.',
    features: [
      'Análisis OpenAPI/Swagger',
      'Detección de riesgos técnicos y de seguridad',
      'Dashboard ejecutivo',
      'Comparación evolutiva de auditorías',
      'Autenticación JWT',
      'Docker + PostgreSQL',
      'CI/CD con GitHub Actions',
    ],
    details: [
      { label: 'Problema', text: 'Ayuda a revisar especificaciones OpenAPI y detectar riesgos antes de que lleguen a producción.' },
      { label: 'Arquitectura', text: 'Backend FastAPI, frontend React, persistencia PostgreSQL y despliegue reproducible con Docker.' },
      { label: 'Decisiones', text: 'Alembic para migraciones, JWT para autenticación y Ollama para análisis asistido por LLM local.' },
      { label: 'Próximos pasos', text: 'Mejorar scoring de riesgos, exportación de reportes y cobertura de tests automatizados.' },
    ],
    stack: ['FastAPI', 'React', 'PostgreSQL', 'Docker', 'Alembic', 'GitHub Actions', 'Ollama'],
    github: 'https://github.com/JonathanBaragoitia/ai-api-auditor',
  },
  {
    name: 'TaskPilot AI',
    description:
      'Aplicación full-stack de gestión de tareas con asistencia de IA local, autenticación, dashboard y arquitectura backend robusta.',
    details: [
      { label: 'Problema', text: 'Organiza tareas y aprovecha IA local para apoyar la planificación sin depender de servicios externos.' },
      { label: 'Arquitectura', text: 'API con FastAPI, cliente React, autenticación JWT y modelos persistidos con SQLAlchemy.' },
      { label: 'Funcionalidades', text: 'Gestión de tareas, dashboard, flujos autenticados e integración con Ollama.' },
      { label: 'Próximos pasos', text: 'Añadir tests de API, mejores estados de tarea y filtros avanzados.' },
    ],
    stack: ['FastAPI', 'React', 'Ollama', 'JWT', 'SQLAlchemy', 'Docker'],
    github: 'https://github.com/JonathanBaragoitia/taskpilot-ai',
  },
  {
    name: 'FastAPI Monitoring Dashboard',
    description:
      'Herramienta de monitorización en tiempo real para servicios, latencia, uptime y métricas del sistema.',
    details: [
      { label: 'Problema', text: 'Facilita controlar disponibilidad, latencia y señales básicas de salud de servicios.' },
      { label: 'Arquitectura', text: 'Servicio FastAPI en Python con métricas del sistema y visualización mediante Chart.js.' },
      { label: 'Funcionalidades', text: 'Monitorización de uptime, latencia y métricas de sistema apoyadas en psutil.' },
      { label: 'Próximos pasos', text: 'Añadir alertas configurables, histórico de métricas y paneles por servicio.' },
    ],
    stack: ['FastAPI', 'Python', 'Docker', 'Chart.js', 'psutil'],
    github: 'https://github.com/JonathanBaragoitia/fastapi-monitoring-dashboard',
  },
  {
    name: 'Reportes Urbanos',
    description:
      'Aplicación full-stack para reportar incidencias urbanas con Django, React, autenticación, CRUD, filtros y gestión de datos.',
    details: [
      { label: 'Problema', text: 'Permite registrar, consultar y gestionar incidencias urbanas desde una interfaz web.' },
      { label: 'Arquitectura', text: 'Backend Django REST Framework, frontend React y base de datos relacional.' },
      { label: 'Funcionalidades', text: 'CRUD, autenticación, filtros y gestión estructurada de reportes.' },
      { label: 'Próximos pasos', text: 'Añadir roles, estados de incidencia y mejoras en validación de formularios.' },
    ],
    stack: ['Django', 'React', 'Django REST Framework', 'SQLite/MySQL'],
    github: 'https://github.com/JonathanBaragoitia/Reportes-urbanos',
  },
]

export const valueItems = [
  {
    title: 'Backend orientado a APIs',
    text: 'Diseño endpoints claros, modelos de datos consistentes y flujos de autenticación pensados para productos reales.',
    icon: GitBranch,
  },
  {
    title: 'Mentalidad de producto',
    text: 'Priorizo soluciones útiles, entendibles para el usuario y mantenibles para el equipo que las evoluciona.',
    icon: Rocket,
  },
  {
    title: 'IA aplicada a herramientas reales',
    text: 'Integro LLMs locales y automatizaciones donde aportan valor concreto, sin depender de artificios innecesarios.',
    icon: Sparkles,
  },
  {
    title: 'Testing, Docker y buenas prácticas',
    text: 'Trabajo con entornos reproducibles, control de versiones y estructura de proyecto clara desde fases tempranas.',
    icon: ShieldCheck,
  },
]
