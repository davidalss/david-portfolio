"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpRight,
  ArrowUp,
  Database,
  Workflow,
  BarChart3,
  Container,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  TrendingDown,
  Layers,
  Award,
} from "lucide-react"

type TabKey = "dados" | "rpa" | "bi" | "devops" | "formacao"

const TABS: Record<
  TabKey,
  {
    label: string
    icon: typeof Database
    title: string
    description: string
    bullets: string[]
    stack: string[]
  }
> = {
  dados: {
    label: "Dados & Lakehouse",
    icon: Database,
    title: "Pipelines ETL/ELT e camadas analíticas",
    description:
      "Estruturação de bases governadas separando ingestão bruta, tratamento tipado e tabelas prontas para consumo de BI.",
    bullets: [
      "Modelagem dimensional (Star Schema) em SQL para alto volume de consultas",
      "Rotinas em Python e SQL integrando MySQL, PostgreSQL e SQL Server",
      "Acreditação Databricks Fundamentals (Lakehouse e Unity Catalog)",
    ],
    stack: ["Python", "SQL", "Databricks", "Lakehouse", "PostgreSQL", "MySQL", "SQL Server"],
  },
  rpa: {
    label: "RPA & APIs",
    icon: Workflow,
    title: "Integração direta com ERPs e sistemas derivados de SAP",
    description:
      "Automação operacional com Playwright e migração de extrações de interface para chamadas HTTP/REST determinísticas.",
    bullets: [
      "Mapeamento de endpoints internos e consumo via requisições autenticadas",
      "Eliminação de falhas intermitentes em coletas de sistemas corporativos e MES",
      "Ingestão diária conectando SharePoint e Power Automate direto ao BI",
    ],
    stack: ["Playwright", "APIs REST", "HTTP", "SAP / ERPs", "Power Automate", "SharePoint"],
  },
  bi: {
    label: "BI & Custos",
    icon: BarChart3,
    title: "Modelagem analítica, custos corporativos e KPIs",
    description:
      "Painéis gerenciais desenhados para tomada de decisão executiva em operações industriais e serviços.",
    bullets: [
      "Controle analítico de custos diretos, indiretos, programados e voláteis",
      "Dashboards em produção no Qlik e Power BI reportados à liderança e matriz",
      "Otimização de medidas DAX e consultas SQL para atualização confiável",
    ],
    stack: ["Power BI", "Qlik", "Looker Studio", "DAX", "Custos & KPIs", "Excel Avançado"],
  },
  devops: {
    label: "DevOps & CI/CD",
    icon: Container,
    title: "Ambientes containerizados e entrega contínua",
    description:
      "Serviços, coletores e pipelines empacotados em containers para rodar de forma reproduzível fora de máquinas locais.",
    bullets: [
      "Orquestração de múltiplos serviços com Docker e Docker Compose em Linux",
      "Esteiras de validação, testes e deploy contínuo via Git e GitHub Actions",
      "Desenvolvimento de APIs e portais internos com FastAPI, Flask e Next.js",
    ],
    stack: ["Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD", "FastAPI", "Flask", "Linux"],
  },
  formacao: {
    label: "Formação",
    icon: GraduationCap,
    title: "Formação acadêmica e acreditações",
    description:
      "Combinação de base técnica industrial, graduação em tecnologia e certificações focadas em dados e governança.",
    bullets: [
      "Tecnólogo em Análise e Desenvolvimento de Sistemas — Anhanguera (3º/4º período · 2025 – 2027)",
      "Técnico em Análise e Controle de Qualidade — SENAI (2017 – 2018)",
      "Databricks Fundamentals & Generative AI Fundamentals — Databricks Academy (2026)",
      "Estatística Aplicada (ENAP, 2025) · LGPD (Fundação Bradesco, 2025) · Git & SOLID (DIO, 2025)",
    ],
    stack: ["ADS Anhanguera", "SENAI", "Databricks Academy", "ENAP", "LGPD", "Inglês Intermediário"],
  },
}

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
  { label: "Ingestão API/RPA", pct: 96, tag: "Bronze" },
  { label: "Tratamento SQL/Py", pct: 92, tag: "Silver" },
  { label: "Modelagem BI/KPI", pct: 98, tag: "Gold" },
  { label: "CI/CD & Docker", pct: 90, tag: "Prod" },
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
    logoClass: "h-7 w-auto object-contain",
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
    logoClass: "h-8 w-8 rounded object-contain bg-white p-0.5",
    period: "Set 2023 – Fev 2026",
    role: "Analista de Qualidade · Automação e Sistemas",
    location: "São José dos Pinhais, PR",
    description:
      "Evolução de Inspetor a Analista liderando a frente digital da Qualidade: dashboards em Power BI + SQL (-30% no tempo de análise de RNCs), portal interno de documentos, aplicativo em Power Apps integrado a APIs e ERP TOTVS. Reconhecido no Hall da Fama (Q2 2025) e programa High Potential 2025.",
    stack: ["Power BI", "SQL", "Power Apps", "Python", "JavaScript", "C#", "TOTVS", "APIs"],
  },
  {
    company: "AGP Group",
    logo: "/logos/agp.png",
    logoClass: "h-8 w-8 rounded object-contain bg-white p-0.5",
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
    badge: "Web · Performance",
    title: "Portfólio de Dados (Este Site)",
    description:
      "Interface monocromática escura inspirada no design system Geist/Vercel, com foco em performance (60fps), transições suaves no scroll, métricas técnicas e arquitetura enxuta em Next.js App Router.",
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Geist"],
    liveUrl: "https://davidalisson.vercel.app",
    repoUrl: "https://github.com/davidalss/david-portfolio",
  },
  {
    badge: "GitHub · Perfil & Código",
    title: "Repositórios & Perfil Técnico",
    description:
      "Acompanhe meus próximos repositórios públicos de engenharia de dados (pipeline Lakehouse Medallion com Docker + Pytest + GitHub Actions e benchmark de migração RPA para APIs REST).",
    stack: ["Python", "SQL", "Lakehouse", "Playwright", "Docker", "GitHub Actions"],
    repoUrl: "https://github.com/davidalss",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
}

export function DataPortfolio() {
  const [activeTab, setActiveTab] = useState<TabKey>("dados")
  const currentTab = TABS[activeTab]
  const TabIcon = currentTab.icon

  return (
    <div id="inicio" className="relative min-h-screen bg-[#0B0B18] text-[#FAFAFF]">
      {/* Subtle Hermes Agent ambient Klein Blue glow (pure CSS, 0 JS cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(0,0,242,0.28),rgba(25,25,47,0.12)_55%,transparent_100%)]"
      />

      {/* Sticky Minimal Navbar (nayetdet.dev + Hermes Agent glass) */}
      <header className="sticky top-0 z-50 border-b border-white/15 bg-[#0B0B18]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/20 bg-[#141428] font-mono-data text-xs font-bold text-[#6B8AFF]">
              &lt;/&gt;
            </span>
            <span>David Alisson</span>
          </a>

          <nav aria-label="Navegação" className="hidden items-center gap-6 text-sm text-[#A5A8C4] md:flex">
            <a href="#sobre" className="transition-colors hover:text-white">
              Sobre
            </a>
            <a href="#tecnologias" className="transition-colors hover:text-white">
              Tecnologias
            </a>
            <a href="#trajetoria" className="transition-colors hover:text-white">
              Trajetória
            </a>
            <a href="#projetos" className="transition-colors hover:text-white">
              Projetos
            </a>
            <a
              href="#contato"
              className="rounded-md border border-white/25 bg-[#0000F2] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1A24FF]"
            >
              Contato
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6">
        {/* HERO + DATA TELEMETRY PANEL */}
        <section className="border-b border-white/15 py-16 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141428]/90 px-3 py-1 text-xs text-[#D4D7EE]">
                <span className="h-2 w-2 rounded-full bg-[#4F6BFF] shadow-[0_0_8px_#4F6BFF]" />
                <span>Analista de Dados Pleno @ LG Electronics</span>
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-[#FAFAFF] sm:text-5xl">
                David Alisson
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A5A8C4] sm:text-lg">
                Engenharia de pipelines ETL/ELT, arquitetura Lakehouse, Business Intelligence
                (Power BI e Qlik), RPA via APIs REST e serviços de dados em Docker com CI/CD.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#0000F2] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(0,0,242,0.35)] transition-all hover:bg-[#1A24FF]"
                >
                  Ver projetos
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#trajetoria"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Experiência
                </a>
                <div className="flex items-center gap-2 pl-1">
                  <a
                    href="https://github.com/davidalss"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="rounded-md border border-white/15 bg-[#141428] p-2.5 text-[#A5A8C4] transition-colors hover:border-[#4F6BFF] hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/davidalss"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-md border border-white/15 bg-[#141428] p-2.5 text-[#A5A8C4] transition-colors hover:border-[#4F6BFF] hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="mailto:david.alisson92@outlook.com"
                    aria-label="E-mail"
                    className="rounded-md border border-white/15 bg-[#141428] p-2.5 text-[#A5A8C4] transition-colors hover:border-[#4F6BFF] hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Crisp Data Analytics Visual Panel */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-white/15 bg-[#141428]/90 p-5 shadow-[0_0_40px_rgba(0,0,242,0.12)] lg:col-span-5"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono-data text-xs text-[#A5A8C4]">DATA OPS · OVERVIEW</span>
                <span className="font-mono-data text-[11px] text-[#6B8AFF]">CURITIBA, PR</span>
              </div>

              <div className="space-y-3.5">
                {PIPELINE_BARS.map((bar, i) => (
                  <div key={bar.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-[#E2E4F5]">{bar.label}</span>
                      <span className="font-mono-data text-[11px] text-[#6B8AFF]">{bar.tag}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.pct}%` }}
                        transition={{ duration: 0.85, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0000F2] to-[#6B8AFF]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                  <img src="/logos/lg.png" alt="LG Electronics" className="h-5 w-auto object-contain opacity-95" />
                  <img src="/logos/wap.png" alt="WAP" className="h-5 w-5 rounded bg-white object-contain p-0.5 opacity-95" />
                  <img src="/logos/agp.png" alt="AGP Group" className="h-5 w-5 rounded bg-white object-contain p-0.5 opacity-95" />
                </div>
                <span className="font-mono-data text-[11px] text-[#8E92B2]">2021 – 2026</span>
              </div>
            </motion.div>
          </div>

          {/* KPI Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {KPI_METRICS.map((kpi, idx) => {
              const Icon = kpi.icon
              return (
                <motion.div
                  key={kpi.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="rounded-xl border border-white/15 bg-[#141428]/85 p-4 transition-colors hover:border-[#4F6BFF]/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-2xl font-semibold text-white">
                      {kpi.value}
                    </span>
                    <Icon className="h-4 w-4 text-[#6B8AFF]" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#E2E4F5]">{kpi.label}</p>
                  <p className="mt-0.5 text-[11px] text-[#9EA4C8]">{kpi.detail}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* SOBRE — Interactive Tabs with Smooth layoutId Transition */}
        <section id="sobre" className="border-b border-white/10 py-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
          >
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Sobre</h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Áreas em que atuo diretamente no ciclo completo de dados e automação corporativa.
            </p>

            <div className="mt-6 flex flex-wrap gap-2" role="tablist">
              {(Object.keys(TABS) as TabKey[]).map((key) => {
                const isActive = activeTab === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(key)}
                    className={`relative cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isActive ? "text-white" : "text-[#A5A8C4] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activePillarTab"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-md border border-white/25 bg-[#0000F2]"
                      />
                    )}
                    <span className="relative z-10">{TABS[key].label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-5 rounded-xl border border-white/15 bg-[#141428]/85 p-6 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0A] text-white">
                      <TabIcon className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{currentTab.title}</h3>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">
                    {currentTab.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                    {currentTab.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {currentTab.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono-data rounded border border-white/10 bg-[#0A0A0A] px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        {/* TECNOLOGIAS */}
        <section id="tecnologias" className="border-b border-white/10 py-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
          >
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Tecnologias
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Stack organizada por frente de atuação em produção.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {TECH_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-xl border border-white/15 bg-[#141428]/85 p-5"
                >
                  <h3 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#0A0A0A] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* TRAJETÓRIA COM LOGOS OFICIAIS */}
        <section id="trajetoria" className="border-b border-white/10 py-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
          >
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Trajetória
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Experiências em ambientes industriais conectando qualidade, dados e engenharia.
            </p>

            <div className="mt-8 space-y-5">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.company}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-xl border border-white/15 bg-[#141428]/85 p-6 transition-colors hover:border-[#4F6BFF]/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0A0A0A] p-2">
                        <img src={exp.logo} alt={exp.company} className={exp.logoClass} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white sm:text-lg">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-zinc-400">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-data rounded-md border border-white/10 bg-[#0A0A0A] px-2.5 py-1 text-xs text-zinc-300">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{exp.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-data rounded bg-[#0A0A0A] px-2 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="border-b border-white/10 py-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Projetos
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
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
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {PROJECTS.map((proj, idx) => (
                <motion.article
                  key={proj.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#141428]/85 p-6 transition-colors hover:border-[#4F6BFF]/60"
                >
                  <div>
                    <span className="font-mono-data text-[11px] text-zinc-400">{proj.badge}</span>
                    <h3 className="mt-2 text-base font-semibold text-white">{proj.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {proj.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-data rounded border border-white/10 bg-[#0A0A0A] px-2 py-0.5 text-[11px] text-zinc-400"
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
          </motion.div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="py-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="rounded-xl border border-white/15 bg-[#141428]/85 p-8 sm:p-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-white">Contato</h2>
            <p className="mt-2 max-w-xl text-sm text-[#A5A8C4]">
              Para oportunidades, projetos em dados/automação ou trocas técnicas, fale direto por
              e-mail ou LinkedIn.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:david.alisson92@outlook.com"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#0000F2] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1A24FF]"
              >
                <Mail className="h-4 w-4" />
                david.alisson92@outlook.com
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-zinc-500">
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
