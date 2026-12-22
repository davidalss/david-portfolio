"use client"

import { useCallback, useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  Bot,
  Container,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  TrendingDown,
  Workflow,
} from "lucide-react"
import { IntroLoader } from "@/components/intro-loader"
import { ParticleStage, type ParticleSymbol } from "@/components/particle-stage"
import { SpotlightCard } from "@/components/spotlight-card"
import { AmberMatrixRain } from "@/components/amber-matrix-rain"

const NAV_ITEMS = [
  { id: "inicio", label: "INÍCIO", mobileVisible: true },
  { id: "atuacao", label: "ATUAÇÃO", mobileVisible: false },
  { id: "frentes", label: "FRENTES", mobileVisible: true },
  { id: "cases", label: "CASES", mobileVisible: true },
  { id: "trajetoria", label: "TRAJETÓRIA", mobileVisible: true },
  { id: "tecnologias", label: "STACK", mobileVisible: false },
  { id: "contato", label: "CONTATO", mobileVisible: true },
]

const SECTION_TO_SYMBOL: Record<string, ParticleSymbol> = {
  inicio: 0, // Olho 3D realista com piscada por oclusão
  atuacao: 1, // Cilindro de banco de dados 3D volumétrico
  frentes: 2, // Símbolo de código </> 3D extrudado
  cases: 3, // Gráfico de barras 3D volumétrico (6 faces)
  trajetoria: 4, // Globo orbital 3D (evolução profissional)
  tecnologias: 5, // Cubo / Tesseract 3D (infra, Docker, IA)
  contato: 5, // Esmaece suavemente para o Amber Matrix Rain
}

const KPI_METRICS = [
  {
    value: "-30%",
    label: "Tempo de análise",
    detail: "Redução obtida na WAP automatizando rotinas antes feitas na mão com SQL e Power BI.",
    icon: TrendingDown,
  },
  {
    value: "3",
    label: "Indústrias",
    detail: "Experiência prática em produção na LG Electronics, WAP e AGP Group.",
    icon: Layers,
  },
  {
    value: "2",
    label: "Certificações Databricks",
    detail: "Academy Accreditation em Databricks Fundamentals e Generative AI Fundamentals em 2026.",
    icon: Award,
  },
  {
    value: "CI/CD",
    label: "Entrega em produção",
    detail: "APIs e rotinas rodando em Docker e Docker Compose com testes em pytest e checagem com ruff.",
    icon: Container,
  },
]

const WORK_FRONTS = [
  {
    icon: Database,
    title: "Banco de dados central e ETL",
    description:
      "Estruturação do banco de dados central da área em MySQL para concentrar as bases espalhadas e alimentar pipelines de ETL em Python e SQL com modelagem pronta para BI.",
    stack: ["MySQL", "SQL", "Python", "Pandas", "ETL", "Modelagem para BI"],
  },
  {
    icon: Bot,
    title: "Assistente interno com LLM e RAG",
    description:
      "Integração com a API interna de LLM usando RAG sobre documentos e critérios operacionais. Antes de responder, o sistema consulta a base real em SQL e Python (grounding determinístico), trazendo números verificados em vez de deixar o modelo chutar.",
    stack: ["LLMs", "RAG", "Grounding Determinístico", "SQL", "Python", "FastAPI"],
  },
  {
    icon: Workflow,
    title: "APIs REST, automação e BI",
    description:
      "Criação de APIs REST em Flask e FastAPI, automação de coletas repetitivas com RPA e Playwright, e construção de dashboards gerenciais em Power BI e Qlik para apoiar decisões diárias.",
    stack: ["Flask", "FastAPI", "APIs REST", "Playwright", "Power BI", "Qlik"],
  },
  {
    icon: Container,
    title: "Infraestrutura, Docker e CI/CD",
    description:
      "Empacotamento dos serviços em Docker e Docker Compose atrás de Nginx, com versionamento em Git e GitHub, testes automatizados em pytest e validação de código com ruff.",
    stack: ["Docker", "Docker Compose", "Nginx", "pytest", "ruff", "Git e GitHub"],
  },
]

interface CaseStudy {
  id: string
  badge: string
  confidential?: boolean
  confidentialNote?: string
  title: string
  problem: string
  decision: string
  architecture: string
  result: string
  stack: string[]
  image?: string
  imageAlt?: string
  liveUrl?: string
  repoUrl?: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "central-dados",
    badge: "CASE CORPORATIVO · SANITIZADO",
    confidential: true,
    confidentialNote: "Arquitetura resumida sem nomes internos de sistemas ou telas",
    title: "Banco de dados central, APIs REST e pipelines de ETL",
    problem:
      "Os dados da área ficavam espalhados em extrações manuais e planilhas isoladas, gerando retrabalho diário e atraso na atualização dos painéis.",
    decision:
      "Criar um banco central em MySQL para concentrar as fontes, trocar coletas manuais por APIs REST e Playwright, e padronizar toda a carga em rotinas Python e SQL.",
    architecture:
      "Serviços containerizados em Docker e Docker Compose atrás de Nginx, backend em Flask e FastAPI, banco MySQL com migrações controladas e esteira de testes com pytest e ruff.",
    result:
      "Base única alimentando Power BI e Qlik de forma previsível, reduzindo trabalho manual repetitivo e facilitando a manutenção pela equipe.",
    stack: ["MySQL", "Python", "SQL", "Flask", "FastAPI", "Playwright", "Docker", "Nginx", "CI/CD"],
  },
  {
    id: "assistente-rag",
    badge: "CASE CORPORATIVO · IA APLICADA",
    confidential: true,
    confidentialNote: "Arquitetura sanitizada sem exposição de documentos ou números internos",
    title: "Assistente interno com LLM, RAG e grounding determinístico",
    problem:
      "Consultar regras operacionais em documentos longos e cruzar essas regras com números da base exigia alternar entre arquivos, planilhas e filtros de BI.",
    decision:
      "Integrar a API interna de LLM com RAG sobre documentos e critérios operacionais, separando a busca de dados da geração de texto por meio de grounding determinístico.",
    architecture:
      "Roteamento de intenção em Python, consultas parametrizadas diretamente na base SQL, recuperação dos trechos de documentos relevantes e resposta final montada pelo LLM apenas com o contexto validado.",
    result:
      "Respostas auditáveis baseadas em dados reais da operação, sem invenção de números e respeitando a segurança da rede interna.",
    stack: ["Python", "FastAPI", "SQL", "LLMs", "RAG", "Grounding Determinístico", "Docker"],
  },
  {
    id: "andrade-barber",
    badge: "PROJETO NO AR · PÚBLICO",
    title: "Andrade Barber, agendamentos e pagamentos",
    problem:
      "Agendamentos por mensagem geravam conflitos de horário, perda de controle sobre planos mensais e dificuldade para confirmar pagamentos.",
    decision:
      "Construir uma aplicação web completa com cálculo automático de horários livres, gestão de planos recorrentes e integração com webhooks de pagamento.",
    architecture:
      "Frontend e rotas em Next.js com React e TypeScript, banco PostgreSQL, integração de webhooks de pagamento e ambiente empacotado em Docker.",
    result:
      "Sistema no ar atendendo agendamentos reais online, com código de vitrine publicado no GitHub sem dados privados de back-office.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    image: "/projects/andrade-barber.png",
    imageAlt: "Tela real do site Andrade Barber em produção",
    liveUrl: "https://andradebarber.com.br/",
    repoUrl: "https://github.com/davidalss/andrade-barber-showcase",
  },
  {
    id: "psicologa-sandra",
    badge: "PROJETO NO AR · PÚBLICO",
    title: "Site profissional de psicologia, Sandra Lopes",
    problem:
      "A profissional precisava de uma presença digital clara para apresentar especialidades clínicas e converter visitas em agendamentos sem depender só de redes sociais.",
    decision:
      "Desenvolver uma página rápida, leve em celular e direta ao ponto, com hierarquia limpa de leitura e chamadas claras para contato.",
    architecture:
      "Aplicação responsiva em Next.js, React, TypeScript e Tailwind CSS publicada na Vercel com foco em carregamento rápido e SEO.",
    result:
      "Site publicado em produção com navegação leve no celular e canal direto de agendamento para novos pacientes.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/projects/psicologa-sandra.png",
    imageAlt: "Tela real do site profissional da psicóloga Sandra Lopes",
    liveUrl: "https://psicologasandralopes.vercel.app",
  },
  {
    id: "trace2api",
    badge: "OPEN SOURCE · GITHUB",
    title: "trace2api, compilador Process-to-API",
    problem:
      "Robôs de clique em navegador quebram fácil com qualquer mudança de tela e exigem manutenção constante.",
    decision:
      "Criar uma ferramenta que grava o fluxo no navegador uma única vez, mapeia os cliques para as requisições HTTP reais e gera o cliente pronto em Python.",
    architecture:
      "CLI em Python que captura o tráfego de rede, sanitiza credenciais automaticamente e gera código Python com Pandas pronto para rodar sem navegador.",
    result:
      "Ferramenta open source publicada no GitHub para acelerar a troca de automações frágeis de tela por chamadas HTTP diretas.",
    stack: ["Python", "Pandas", "HTTP / REST", "Playwright", "Automação"],
    repoUrl: "https://github.com/davidalss/trace2api",
  },
  {
    id: "pbip-impact",
    badge: "OPEN SOURCE · GITHUB",
    title: "PBIP Impact Analyzer, rastreio de impacto no Power BI",
    problem:
      "Alterar uma coluna em uma query SQL frequentemente quebrava medidas DAX, filtros ou visuais do Power BI só depois da publicação.",
    decision:
      "Desenvolver um analisador estático que lê a alteração em SQL ou Git diff e aponta exatamente o que será afetado no projeto PBIP antes do deploy.",
    architecture:
      "Parser em Python que cruza mudanças de schema SQL com Power Query M, regras de RLS, medidas DAX e definições de visuais PBIR e Deneb.",
    result:
      "Ferramenta open source para prevenir quebras silenciosas em relatórios Power BI antes de subir alterações no banco.",
    stack: ["Python", "SQL", "Power BI (PBIP)", "Power Query M", "DAX", "Git"],
    repoUrl: "https://github.com/davidalss/pbip-impact-analyzer",
  },
]

const EXPERIENCES = [
  {
    company: "LG Electronics",
    logo: "/logos/lg.png",
    logoClass: "h-6 w-auto object-contain",
    period: "Mai 2026 até o momento",
    role: "Analista de Dados Pleno",
    location: "Curitiba e Região, PR",
    description:
      "Estruturo o banco de dados central da área em MySQL para concentrar os dados e alimentar os pipelines de ETL em Python e SQL. Desenvolvo APIs REST em Flask e FastAPI, dashboards em Power BI e Qlik e, em paralelo, trabalho na integração de LLMs via API interna da empresa com RAG sobre documentos e critérios operacionais, conectando o modelo diretamente aos dados reais da base com grounding determinístico em SQL e Python.",
    stack: ["MySQL", "Python", "SQL", "ETL", "Flask", "FastAPI", "Power BI", "Qlik", "LLMs e RAG", "Docker"],
  },
  {
    company: "WAP | WAAW by Alok",
    logo: "/logos/wap.png",
    logoClass: "h-7 w-7 rounded bg-white object-contain p-0.5",
    period: "Set 2023 a Fev 2026",
    role: "Analista de Automação, BI e Sistemas",
    location: "São José dos Pinhais, PR",
    description:
      "Automatizei rotinas de análise que antes eram feitas manualmente, cortando cerca de 30% do tempo gasto nesse processo com dashboards em Power BI e consultas SQL. Também desenvolvi um portal interno e integrações com APIs e ERP TOTVS. Esse trabalho foi reconhecido no Hall da Fama e me levou à seleção para o programa High Potential em 2025.",
    stack: ["Power BI", "SQL", "Python", "APIs REST", "TOTVS", "Automação"],
  },
  {
    company: "AGP Group",
    logo: "/logos/agp.png",
    logoClass: "h-7 w-7 rounded bg-white object-contain p-0.5",
    period: "Jul 2021 a Abr 2023",
    role: "Analista Operacional de Dados e Sistemas",
    location: "São José dos Pinhais, PR",
    description:
      "Automatizei relatórios operacionais cruzando dados de produção extraídos de SAP, SAGA e Sênior, reduzindo o esforço manual de consolidação e acelerando o acompanhamento diário da operação.",
    stack: ["SAP", "SAGA", "Sênior", "Relatórios Automatizados", "Análise de Dados"],
  },
]

const TECH_GROUPS = [
  {
    title: "Dados, Banco e BI",
    items: [
      "SQL",
      "MySQL",
      "Python",
      "Pandas",
      "ETL",
      "Modelagem de Dados para BI",
      "Power BI",
      "Qlik",
    ],
  },
  {
    title: "IA, APIs e Automação",
    items: [
      "LLMs",
      "RAG",
      "Grounding Determinístico",
      "Flask",
      "FastAPI",
      "APIs REST",
      "RPA",
      "Playwright",
    ],
  },
  {
    title: "Aplicações, Infra e Entrega",
    items: [
      "React",
      "TypeScript",
      "Node.js",
      "Docker",
      "Docker Compose",
      "Nginx",
      "CI/CD",
      "pytest",
      "ruff",
      "Git",
      "GitHub",
    ],
  },
]

const CREDENTIALS = [
  {
    title: "Análise e Desenvolvimento de Sistemas",
    org: "Anhanguera Educacional",
    meta: "Em andamento",
  },
  {
    title: "Academy Accreditation: Databricks Fundamentals",
    org: "Databricks Academy",
    meta: "Certificação, 2026",
  },
  {
    title: "Academy Accreditation: Generative AI Fundamentals",
    org: "Databricks Academy",
    meta: "Certificação, 2026",
  },
]

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function DataPortfolio() {
  const [introPhase, setIntroPhase] = useState<"intro" | "revealing" | "done">("intro")
  const [activeSection, setActiveSection] = useState("inicio")

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const handleIntroPhase = useCallback((phase: "intro" | "revealing" | "done") => {
    setIntroPhase(phase)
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
      { rootMargin: "-38% 0px -45% 0px" }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const activeSymbol: ParticleSymbol = SECTION_TO_SYMBOL[activeSection] ?? 0

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#060606] text-stone-100">
      {/* Intro animation (~2s): </> center, slash spins in, brackets open outward */}
      <IntroLoader onPhaseChange={handleIntroPhase} />

      {/* Top amber scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300"
      />

      {/* Lightweight Canvas 2D 3D-projected particle scene morphing on scroll */}
      <ParticleStage activeSymbol={activeSymbol} dimmed={activeSection === "contato"} />

      {/* Fixed social rail following the scroll across the entire page */}
      <aside
        aria-label="Links sociais fixos"
        className="fixed bottom-8 left-4 z-40 hidden flex-col items-center gap-3.5 rounded-full border border-amber-500/20 bg-[#0d0c0b]/85 px-2.5 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-md md:flex"
      >
        <a
          href="https://github.com/davidalss"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="text-stone-400 transition-colors hover:text-amber-400"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/davidalss"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="text-stone-400 transition-colors hover:text-amber-400"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href="mailto:david.alisson92@outlook.com"
          aria-label="E-mail"
          title="E-mail"
          className="text-stone-400 transition-colors hover:text-amber-400"
        >
          <Mail className="h-4 w-4" />
        </a>
        <span className="mt-1 h-8 w-[1.5px] rounded-full bg-gradient-to-b from-amber-400/70 to-transparent" />
      </aside>

      {/* Floating Centered Pill Navbar — OUTSIDE blurred wrapper so position:fixed never breaks */}
      <header className="fixed top-4 right-0 left-0 z-50 flex justify-center px-3">
        <nav
          aria-label="Navegação principal"
          className="flex max-w-full items-center gap-0.5 rounded-full border border-white/10 bg-[#0d0c0b]/85 px-2.5 py-2 shadow-2xl backdrop-blur-md sm:gap-1.5 sm:px-4"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 px-2 py-1 text-[10px] font-medium tracking-[0.11em] uppercase transition-colors sm:px-2.5 sm:text-[11px] sm:tracking-[0.13em] ${
                  item.mobileVisible ? "inline-flex" : "hidden sm:inline-flex"
                } ${isActive ? "text-amber-300" : "text-stone-400 hover:text-stone-100"}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navActiveLine"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute right-2 bottom-0 left-2 h-[1.5px] bg-gradient-to-r from-amber-400 to-orange-500"
                  />
                )}
              </a>
            )
          })}
        </nav>
      </header>

      {/* Main page wrapper with blur-to-focus reveal behind intro (clears filter when done) */}
      <motion.div
        initial={{ filter: "blur(12px)", opacity: 0.7 }}
        animate={{
          filter: introPhase === "intro" ? "blur(12px)" : "blur(0px)",
          opacity: introPhase === "intro" ? 0.7 : 1,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={introPhase === "done" ? { filter: "none" } : undefined}
        className="relative z-10 w-full"
      >
        {/* SECTION 1: HERO (Clean, breathable, full viewport without scrolling) */}
        <section
          id="inicio"
          className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 pt-20 pb-14 text-center sm:px-8"
        >
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center rounded-3xl px-4 py-8 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-[radial-gradient(ellipse_at_center,rgba(6,6,6,0.72)_0%,rgba(6,6,6,0.34)_56%,transparent_82%)]">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-[#0d0c0b]/75 px-3.5 py-1.5 text-xs font-medium text-amber-200/90 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>Analista de Dados Pleno · LG Electronics · Curitiba</span>
            </div>

            <h1 className="mt-6 text-5xl font-bold tracking-tight text-stone-50 sm:text-7xl md:text-8xl">
              David <span className="amber-glow-text">Alisson</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
              Transformo dados brutos em bancos estruturados, APIs, dashboards e IA aplicada.
            </p>

            <p className="font-mono-data mt-4 text-xs tracking-wide text-stone-400 sm:text-[13px]">
              Python · SQL · MySQL · ETL · Power BI · Qlik · LLMs &amp; RAG · Docker
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#cases"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-semibold text-stone-950 shadow-[0_0_26px_rgba(245,158,11,0.28)] transition-transform hover:scale-[1.02] hover:from-amber-300 hover:to-orange-400"
              >
                Ver projetos
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-[#0e0d0c]/85 px-5 py-3 text-sm font-medium text-stone-100 backdrop-blur-sm transition-colors hover:border-amber-400 hover:text-amber-200"
              >
                <Mail className="h-4 w-4 text-amber-400" />
                Entrar em contato
              </a>
            </div>

            {/* Mobile social strip (desktop uses fixed left rail) */}
            <div className="mt-6 flex items-center gap-4 md:hidden">
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 bg-[#0e0d0c]/85 p-2.5 text-stone-300 hover:border-amber-400/50 hover:text-amber-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 bg-[#0e0d0c]/85 p-2.5 text-stone-300 hover:border-amber-400/50 hover:text-amber-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:david.alisson92@outlook.com"
                aria-label="E-mail"
                className="rounded-full border border-white/10 bg-[#0e0d0c]/85 p-2.5 text-stone-300 hover:border-amber-400/50 hover:text-amber-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <a
            href="#atuacao"
            aria-label="Descer para atuação"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-stone-400 transition-colors hover:text-amber-300"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 2: ATUAÇÃO E NÚMEROS REAIS */}
        <section id="atuacao" className="relative w-full py-20 md:py-28">
          <div aria-hidden="true" className="bg-section-dots pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
            >
              <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                Atuação em números
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
                Resultados reais no dia a dia de dados
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
                Foco em tirar trabalho manual da frente das equipes, organizar a base onde o dado
                nasce e entregar respostas rápidas em dashboards, APIs e assistentes internos.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {KPI_METRICS.map((kpi, idx) => {
                const Icon = kpi.icon
                return (
                  <motion.div
                    key={kpi.label}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reveal}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                  >
                    <SpotlightCard innerClassName="p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-data text-3xl font-bold text-amber-400">
                          {kpi.value}
                        </span>
                        <Icon className="h-4 w-4 text-orange-400/80" />
                      </div>
                      <p className="mt-3 text-sm font-medium text-stone-100">{kpi.label}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-400">{kpi.detail}</p>
                    </SpotlightCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 3: FRENTES DE TRABALHO */}
        <section id="frentes" className="relative w-full py-20 md:py-28">
          <div aria-hidden="true" className="bg-section-mesh pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
            >
              <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                Frentes de trabalho
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
                Como eu construo o fluxo do dado
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
                Da estruturação do banco central em MySQL até o assistente interno com LLM e RAG
                conectado direto na base real.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {WORK_FRONTS.map((front, idx) => {
                const Icon = front.icon
                return (
                  <motion.div
                    key={front.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reveal}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                  >
                    <SpotlightCard className="h-full" innerClassName="p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="text-base font-semibold text-stone-50">{front.title}</h3>
                      </div>
                      <p className="mt-3.5 text-sm leading-relaxed text-stone-300">
                        {front.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {front.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-data rounded border border-white/10 bg-[#060606]/90 px-2.5 py-0.5 text-[11px] text-amber-200/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 4: CASES (Estudo de caso curto: Problema, Decisão, Arquitetura, Resultado) */}
        <section id="cases" className="relative w-full py-20 md:py-28">
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                  Estudos de caso e entregas
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
                  Projetos e cases reais
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-stone-400 sm:text-base">
                  Cada entrega resumida em problema, decisão técnica, arquitetura e resultado.
                </p>
              </div>
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-amber-300 transition-colors hover:text-amber-200"
              >
                github.com/davidalss
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((cs, idx) => (
                <motion.article
                  key={cs.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  variants={reveal}
                  transition={{ duration: 0.42, delay: (idx % 2) * 0.06 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full" innerClassName="flex flex-col justify-between p-6">
                    <div>
                      {cs.image && (
                        <div className="mb-5 overflow-hidden rounded-lg border border-white/10 bg-[#060606]">
                          <img
                            src={cs.image}
                            alt={cs.imageAlt || cs.title}
                            loading="lazy"
                            className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}

                      <span className="font-mono-data inline-block rounded border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[10px] tracking-wider text-amber-300">
                        {cs.badge}
                      </span>

                      <h3 className="mt-3 text-lg font-semibold text-stone-50">{cs.title}</h3>

                      <dl className="mt-4 space-y-2.5 text-xs leading-relaxed sm:text-sm">
                        <div>
                          <dt className="inline font-semibold text-amber-300">Problema: </dt>
                          <dd className="inline text-stone-300">{cs.problem}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-amber-300">Decisão: </dt>
                          <dd className="inline text-stone-300">{cs.decision}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-amber-300">Arquitetura: </dt>
                          <dd className="inline text-stone-300">{cs.architecture}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-amber-300">Resultado: </dt>
                          <dd className="inline text-stone-200">{cs.result}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6">
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {cs.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-data rounded border border-white/10 bg-[#060606] px-2 py-0.5 text-[11px] text-stone-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs font-medium">
                        {cs.liveUrl && (
                          <a
                            href={cs.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-amber-300 transition-colors hover:text-amber-200"
                          >
                            Abrir site no ar
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {cs.repoUrl && (
                          <a
                            href={cs.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-stone-300 transition-colors hover:text-amber-300"
                          >
                            Ver código no GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {cs.confidential && (
                          <span className="inline-flex items-center gap-1.5 text-stone-400">
                            <ShieldCheck className="h-3.5 w-3.5 text-amber-400/80" />
                            {cs.confidentialNote}
                          </span>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 5: TRAJETÓRIA E FORMAÇÃO */}
        <section id="trajetoria" className="relative w-full py-20 md:py-28">
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
            >
              <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                Trajetória profissional
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
                Experiência em produção
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-stone-400 sm:text-base">
                Empresas onde construí automações, bancos de dados, APIs e painéis para apoiar a
                operação.
              </p>
            </motion.div>

            <div className="mt-10 space-y-5">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.company}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                >
                  <SpotlightCard innerClassName="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#060606] p-2">
                          <img src={exp.logo} alt={exp.company} className={exp.logoClass} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-stone-50">{exp.role}</h3>
                          <p className="text-sm text-stone-400">
                            {exp.company}, {exp.location}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-data rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-200">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-stone-300">{exp.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-data rounded border border-white/10 bg-[#060606] px-2 py-0.5 text-[11px] text-stone-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </div>

            {/* Formação e Certificações */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
              className="mt-8"
            >
              <SpotlightCard innerClassName="p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-amber-400" />
                  <h3 className="text-xs font-semibold tracking-[0.16em] text-amber-300 uppercase">
                    Formação e Certificações
                  </h3>
                </div>
                <div className="divide-y divide-white/10">
                  {CREDENTIALS.map((cred) => (
                    <div
                      key={cred.title}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-stone-100">{cred.title}</p>
                        <p className="text-xs text-stone-400">{cred.org}</p>
                      </div>
                      <span className="font-mono-data text-xs text-amber-300/80">{cred.meta}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 6: TECNOLOGIAS */}
        <section id="tecnologias" className="relative w-full py-20 md:py-28">
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
            >
              <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                Stack real
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
                Tecnologias que uso no dia a dia
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-stone-400 sm:text-base">
                Ferramentas agrupadas por frente real de atuação em produção.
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
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full" innerClassName="p-6">
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-amber-300 uppercase">
                      {group.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#060606] px-2.5 py-1 text-xs text-stone-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <div className="section-divider" aria-hidden="true" />

        {/* SECTION 7: CONTATO (with scoped Amber Matrix Rain backdrop) */}
        <section id="contato" className="relative w-full overflow-hidden py-20 md:py-28">
          <AmberMatrixRain />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:pr-8 md:pl-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: 0.45 }}
            >
              <SpotlightCard innerClassName="p-8 sm:p-10">
                <span className="font-mono-data text-xs tracking-[0.2em] text-amber-400 uppercase">
                  Contato direto
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-50">
                  Vamos conversar
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
                  Aberto a conversas técnicas e oportunidades em engenharia de dados, análise de
                  dados, APIs e IA aplicada.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:david.alisson92@outlook.com"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-sm font-semibold text-stone-950 transition-transform hover:scale-[1.02]"
                  >
                    <Mail className="h-4 w-4" />
                    david.alisson92@outlook.com
                  </a>
                  <a
                    href="https://www.linkedin.com/in/davidalss"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#060606] px-4 py-2.5 text-sm font-medium text-stone-100 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                  >
                    <Linkedin className="h-4 w-4 text-amber-400" />
                    linkedin.com/in/davidalss
                  </a>
                  <a
                    href="https://github.com/davidalss"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#060606] px-4 py-2.5 text-sm font-medium text-stone-100 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                  >
                    <Github className="h-4 w-4 text-amber-400" />
                    github.com/davidalss
                  </a>
                </div>

                <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-stone-400">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  <span>Curitiba, Paraná, Brasil</span>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-stone-400 sm:px-8 md:pr-8 md:pl-20">
            <p>© {new Date().getFullYear()} David Alisson</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-amber-300"
              >
                github.com/davidalss
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-amber-300"
              >
                linkedin.com/in/davidalss
              </a>
              <a
                href="mailto:david.alisson92@outlook.com"
                className="transition-colors hover:text-amber-300"
              >
                david.alisson92@outlook.com
              </a>
              <a
                href="#inicio"
                className="inline-flex items-center gap-1 text-amber-300 transition-colors hover:text-amber-200"
              >
                Topo
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </motion.div>
    </div>
  )
}
