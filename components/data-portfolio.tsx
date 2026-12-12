"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Container,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  TrendingDown,
  Workflow,
} from "lucide-react"

const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "atuacao", label: "Atuação" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
]

const KPI_METRICS = [
  {
    value: "-30%",
    label: "Tempo de análise",
    detail: "Redução real em RNCs com Power BI + SQL",
    icon: TrendingDown,
  },
  {
    value: "3",
    label: "Indústrias",
    detail: "LG Electronics, WAP e AGP Group",
    icon: Layers,
  },
  {
    value: "2x",
    label: "Databricks",
    detail: "Lakehouse & GenAI Fundamentals (2026)",
    icon: Award,
  },
  {
    value: "100%",
    label: "Containerizado",
    detail: "Pipelines em Docker + CI/CD sem máquina local",
    icon: CheckCircle2,
  },
]

const PIPELINE_BARS = [
  { label: "Ingestão API / RPA", pct: 96, tag: "Bronze" },
  { label: "Tratamento SQL / Python", pct: 92, tag: "Silver" },
  { label: "Modelagem BI / KPIs", pct: 98, tag: "Gold" },
  { label: "Docker & GitHub Actions", pct: 91, tag: "Prod" },
]

const PILLARS = [
  {
    icon: Database,
    title: "Dados & Lakehouse",
    description:
      "Pipelines ETL/ELT em Python e SQL estruturados em camadas Bronze, Silver e Gold com governança e modelagem dimensional (Star Schema).",
    stack: ["Python", "SQL", "Databricks", "PostgreSQL", "MySQL", "SQL Server"],
  },
  {
    icon: Workflow,
    title: "RPA & APIs Corporativas",
    description:
      "Automação com Playwright e migração de extrações frágeis de interface para chamadas diretas via APIs REST/HTTP em sistemas derivados de SAP e MES.",
    stack: ["Playwright", "APIs REST", "HTTP", "SAP / ERPs", "SharePoint", "Power Automate"],
  },
  {
    icon: BarChart3,
    title: "Business Intelligence & Custos",
    description:
      "Dashboards gerenciais no Qlik e Power BI focados em custos (diretos, indiretos, programados e voláteis) e KPIs executivos para liderança e matriz.",
    stack: ["Power BI", "Qlik", "Looker Studio", "DAX", "Excel Avançado"],
  },
  {
    icon: Container,
    title: "DevOps, Containers & CI/CD",
    description:
      "Empacotamento de pipelines, coletores e APIs internas em Docker e Docker Compose com testes automatizados e deploy contínuo via GitHub Actions.",
    stack: ["Docker", "Docker Compose", "Git", "GitHub Actions", "FastAPI", "Linux"],
  },
]

const TECH_GROUPS = [
  {
    title: "Dados, BI & Lakehouse",
    items: [
      "Python",
      "SQL",
      "Databricks",
      "Azure",
      "Lakehouse",
      "ETL / ELT",
      "Power BI",
      "Qlik",
      "Looker Studio",
      "DAX",
      "Governança de Dados",
    ],
  },
  {
    title: "Automação, APIs & Bancos",
    items: [
      "Playwright",
      "RPA",
      "APIs REST / HTTP",
      "SAP / ERPs",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Power Automate",
      "SharePoint",
      "Power Apps",
    ],
  },
  {
    title: "Engenharia & DevOps",
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "FastAPI",
      "Flask",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Linux",
    ],
  },
]

const EXPERIENCES = [
  {
    company: "LG Electronics",
    logo: "/logos/lg.png",
    logoClass: "h-6 w-auto object-contain",
    period: "Mai 2026 – Atual",
    role: "Analista de Dados Pleno",
    location: "Fazenda Rio Grande, PR",
    description:
      "Atuação na área de Services e Custos: pipelines ETL/ELT em Python e SQL com camadas Lakehouse (Databricks), migração de coletas manuais de sistemas derivados de SAP/MES para APIs REST/HTTP, dashboards gerenciais no Qlik e Power BI e serviços empacotados em Docker com CI/CD.",
    stack: ["Python", "SQL", "Databricks", "Power BI", "Qlik", "RPA", "APIs REST", "Docker", "CI/CD"],
  },
  {
    company: "WAP | WAAW by Alok",
    logo: "/logos/wap.png",
    logoClass: "h-7 w-7 rounded bg-white object-contain p-0.5",
    period: "Set 2023 – Fev 2026",
    role: "Analista de Qualidade · Automação e Sistemas",
    location: "São José dos Pinhais, PR",
    description:
      "Evolução de Inspetor a Analista liderando a digitalização da Qualidade: dashboards em Power BI + SQL (-30% no tempo de análise de RNCs), portal interno de documentos e aplicativo em Power Apps integrado a APIs e ERP TOTVS. Hall da Fama (Q2 2025) e programa High Potential 2025.",
    stack: ["Power BI", "SQL", "Power Apps", "Python", "JavaScript", "C#", "TOTVS", "APIs"],
  },
  {
    company: "AGP Group",
    logo: "/logos/agp.png",
    logoClass: "h-7 w-7 rounded bg-white object-contain p-0.5",
    period: "Jul 2021 – Abr 2023",
    role: "Inspetor de Qualidade II · Sistemas",
    location: "São José dos Pinhais, PR",
    description:
      "Automação de relatórios e indicadores operacionais cruzando dados da linha de produção extraídos de SAP, SAGA e Sênior, além de análises de causa raiz (RCA) e suporte a auditorias ISO 9001 e IATF 16949.",
    stack: ["SAP", "SAGA", "Sênior", "Excel Avançado", "Indicadores", "ISO 9001", "IATF 16949"],
  },
]

const PROJECTS = [
  {
    badge: "Produção · Showcase Público",
    title: "Andrade Barber — Agendamentos & APIs",
    description:
      "Sistema web completo com cálculo dinâmico de disponibilidade, planos recorrentes, webhooks de pagamento (sandbox, PagBank e Mercado Pago), bot WhatsApp e PWA. Repositório público sanitizado sem back-office administrativo.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Webhooks"],
    liveUrl: "https://andrade-barber-showcase.vercel.app",
    repoUrl: "https://github.com/davidalss/andrade-barber-showcase",
  },
  {
    badge: "Web · Performance 60fps",
    title: "Portfólio de Dados (Este Site)",
    description:
      "Interface monocromática escura com tipografia Geist, fluxo 100% por scroll, animações leves aceleradas por GPU e métricas reais de atuação em dados.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Geist"],
    liveUrl: "https://davidalisson.vercel.app",
    repoUrl: "https://github.com/davidalss/david-portfolio",
  },
  {
    badge: "GitHub · Engenharia de Dados",
    title: "Repositórios & Perfil Técnico",
    description:
      "Código aberto, automações e próximos projetos de portfólio em engenharia de dados (pipeline Lakehouse Medallion com Docker + Pytest + GitHub Actions e benchmark RPA → API REST).",
    stack: ["Python", "SQL", "Lakehouse", "Playwright", "Docker", "GitHub Actions"],
    repoUrl: "https://github.com/davidalss",
  },
]

const CREDENTIALS = [
  {
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "Anhanguera Educacional",
    meta: "3º de 4 períodos · 2025 – 2027",
  },
  {
    title: "Técnico em Análise e Controle de Qualidade",
    org: "SENAI",
    meta: "Concluído · 2017 – 2018",
  },
  {
    title: "Academy Accreditation — Databricks Fundamentals",
    org: "Databricks Academy",
    meta: "Lakehouse & Unity Catalog · 2026",
  },
  {
    title: "Academy Accreditation — Generative AI Fundamentals",
    org: "Databricks Academy",
    meta: "Certificação Oficial · 2026",
  },
  {
    title: "Estatística Aplicada · LGPD · Git & SOLID",
    org: "ENAP · Fundação Bradesco · DIO",
    meta: "2025",
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

/* Subtle topographic monochrome wave background inspired by nayetdet.dev */
function WaveBackground() {
  const lines = Array.from({ length: 18 }, (_, i) => i)
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      fill="none"
    >
      {lines.map((i) => {
        const y = 30 + i * 52
        return (
          <path
            key={i}
            d={`M -60 ${y} C 280 ${y - 42}, 520 ${y + 42}, 860 ${y - 12} C 1120 ${y - 54}, 1300 ${y + 24}, 1500 ${y - 28}`}
            stroke="white"
            strokeWidth="1"
          />
        )
      })}
    </svg>
  )
}

export function DataPortfolio() {
  const [showIntro, setShowIntro] = useState(true)
  const [activeSection, setActiveSection] = useState("inicio")

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 1150)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      {/* Top scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-white/80"
      />

      {/* Cinematic Intro Splash Animation (nayetdet.dev inspired) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro-curtain"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#050505]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <span className="font-mono-data text-2xl font-semibold tracking-tight text-white">
                &lt;/&gt;
              </span>
              <span className="font-mono-data text-xs tracking-[0.28em] text-zinc-400 uppercase">
                David Alisson · Data Analytics
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Centered Pill Navbar (exact nayetdet.dev pattern) */}
      <header className="fixed top-5 right-0 left-0 z-50 flex justify-center px-4">
        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0D0D0D]/85 px-3 py-2 shadow-2xl backdrop-blur-md sm:gap-2 sm:px-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative flex flex-col items-center px-2.5 py-1 text-xs font-medium transition-colors sm:text-[13px] ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`mt-1 h-1 w-1 rounded-full transition-all ${
                    isActive ? "scale-100 bg-white" : "scale-75 bg-zinc-700"
                  }`}
                />
              </a>
            )
          })}
        </nav>
      </header>

      {/* FULL-VIEWPORT HERO (nayetdet.dev centered display + subtle waves + bottom-left social rail) */}
      <section
        id="inicio"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-b border-white/10 px-6 text-center"
      >
        <WaveBackground />

        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="text-sm font-medium text-zinc-300 sm:text-base"
          >
            Analista de Dados Pleno @ LG Electronics
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.12 }}
            className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Olá, eu sou
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, delay: 1.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl"
          >
            David Alisson!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.38 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            Desenvolvo pipelines ETL/ELT, arquitetura Lakehouse, dashboards em Power BI e Qlik,
            automações RPA via APIs REST e serviços de dados em Docker com CI/CD.
          </motion.p>
        </div>

        {/* Bottom-left vertical social rail (exact nayetdet.dev detail) */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.45 }}
          className="absolute bottom-8 left-6 z-10 hidden flex-col items-center gap-4 sm:flex"
        >
          <a
            href="https://www.linkedin.com/in/davidalss"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-colors hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://github.com/davidalss"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-colors hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="mailto:david.alisson92@outlook.com"
            aria-label="E-mail"
            className="text-zinc-400 transition-colors hover:text-white"
          >
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>

        {/* Bottom-center scroll down indicator */}
        <motion.a
          href="#atuacao"
          aria-label="Rolar para baixo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 1.5, duration: 0.4 },
            y: { delay: 1.6, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </section>

      <main className="mx-auto max-w-5xl px-6">
        {/* 01 · DADOS EM NÚMEROS + ATUAÇÃO (100% VISÍVEL NO SCROLL, ZERO ABAS) */}
        <section id="atuacao" className="border-b border-white/10 py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Atuação &amp; Indicadores
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Números reais e frentes técnicas que conduzo no ciclo completo de dados.
            </p>
          </motion.div>

          {/* KPI Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {KPI_METRICS.map((kpi, idx) => {
              const Icon = kpi.icon
              return (
                <motion.div
                  key={kpi.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="rounded-xl border border-white/10 bg-[#0F0F0F] p-5 transition-colors hover:border-white/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-2xl font-semibold text-white sm:text-3xl">
                      {kpi.value}
                    </span>
                    <Icon className="h-4 w-4 text-zinc-500" />
                  </div>
                  <p className="mt-2 text-xs font-medium text-zinc-200">{kpi.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-500">{kpi.detail}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Data Ops Pipeline Visual Bar */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 rounded-xl border border-white/10 bg-[#0F0F0F] p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="font-mono-data text-xs text-zinc-400">
                ARQUITETURA DE DADOS EM PRODUÇÃO
              </span>
              <span className="font-mono-data text-xs text-zinc-500">
                Bronze → Silver → Gold → BI
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PIPELINE_BARS.map((bar, i) => (
                <div key={bar.label}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-zinc-200">{bar.label}</span>
                    <span className="font-mono-data text-[11px] text-zinc-500">{bar.tag}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.85, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4 Pillars Grid — ALL visible on scroll, zero hidden tabs */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="rounded-xl border border-white/10 bg-[#0F0F0F] p-6 transition-colors hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#050505] text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{pillar.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-data rounded border border-white/10 bg-[#050505] px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* 02 · TECNOLOGIAS */}
        <section id="tecnologias" className="border-b border-white/10 py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Tecnologias
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Ferramentas organizadas por frente de atuação em produção.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TECH_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-xl border border-white/10 bg-[#0F0F0F] p-6"
              >
                <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#050505] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 · TRAJETÓRIA COM LOGOS OFICIAIS */}
        <section id="trajetoria" className="border-b border-white/10 py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Trajetória
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Empresas onde atuei conectando qualidade industrial, engenharia de dados e automação.
            </p>
          </motion.div>

          <div className="mt-10 space-y-5">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.company}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-xl border border-white/10 bg-[#0F0F0F] p-6 transition-colors hover:border-white/25"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#050505] p-2">
                      <img src={exp.logo} alt={exp.company} className={exp.logoClass} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                      <p className="text-sm text-zinc-400">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-data rounded-md border border-white/10 bg-[#050505] px-2.5 py-1 text-xs text-zinc-300">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{exp.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-data rounded bg-[#050505] px-2 py-0.5 text-[11px] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Formação & Certificações — visível direto no scroll */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
            className="mt-12 rounded-xl border border-white/10 bg-[#0F0F0F] p-6"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap className="h-4 w-4 text-zinc-400" />
              <h3 className="text-sm font-semibold tracking-wider text-zinc-300 uppercase">
                Formação &amp; Certificações
              </h3>
            </div>
            <div className="divide-y divide-white/10">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{cred.title}</p>
                    <p className="text-xs text-zinc-400">{cred.org}</p>
                  </div>
                  <span className="font-mono-data text-xs text-zinc-500">{cred.meta}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 04 · PROJETOS */}
        <section id="projetos" className="border-b border-white/10 py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Projetos
              </h2>
              <p className="mt-3 text-sm text-zinc-400 sm:text-base">
                Aplicações publicadas e repositórios abertos no GitHub.
              </p>
            </div>
            <a
              href="https://github.com/davidalss"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              github.com/davidalss
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((proj, idx) => (
              <motion.article
                key={proj.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0F0F0F] p-6 transition-colors hover:border-white/25"
              >
                <div>
                  <span className="font-mono-data text-[11px] text-zinc-500">{proj.badge}</span>
                  <h3 className="mt-2 text-base font-semibold text-white">{proj.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{proj.description}</p>
                </div>

                <div className="mt-6">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-data rounded border border-white/10 bg-[#050505] px-2 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/10 pt-4 text-xs font-medium">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white transition-opacity hover:opacity-80"
                      >
                        Demo ao vivo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 05 · CONTATO */}
        <section id="contato" className="py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-white/10 bg-[#0F0F0F] p-8 sm:p-10"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-white">Contato</h2>
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Tem um projeto, vaga ou troca técnica em mente? Fale direto comigo.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="mailto:david.alisson92@outlook.com"
                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" />
                david.alisson92@outlook.com
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#050505] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#050505] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5" />
              <span>Curitiba, Paraná — Brasil</span>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} David Alisson.</p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
          >
            Voltar ao início
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
