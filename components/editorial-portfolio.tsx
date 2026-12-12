"use client"

import { useState } from "react"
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
  Award,
  ExternalLink,
} from "lucide-react"

type PillarKey = "dados" | "rpa" | "bi" | "devops" | "formacao"

const PILLARS: Record<
  PillarKey,
  {
    label: string
    icon: typeof Database
    title: string
    summary: string
    points: string[]
    tags: string[]
  }
> = {
  dados: {
    label: "Dados & Lakehouse",
    icon: Database,
    title: "Pipelines ETL/ELT com governança real",
    summary:
      "Estruturo rotinas em Python e SQL separando dado bruto, camada tratada e tabela pronta para indicador (Bronze, Silver e Gold). O objetivo é simples: parar de reconstruir regra de negócio toda vez que alguém pede um corte novo.",
    points: [
      "Modelagem dimensional (Star Schema) voltada a performance e clareza analítica",
      "Ingestão automatizada e validação de integridade em MySQL, PostgreSQL e SQL Server",
      "Certificação oficial Databricks Fundamentals (Lakehouse & Unity Catalog)",
    ],
    tags: ["Python", "SQL", "Databricks", "Lakehouse", "PostgreSQL", "MySQL", "SQL Server"],
  },
  rpa: {
    label: "RPA & APIs",
    icon: Workflow,
    title: "Menos clique frágil em tela, mais API direta",
    summary:
      "Automação de tela (Playwright) resolve rápido quando não existe endpoint, mas quebra na primeira mudança de layout. Sempre que possível, mapeio as requisições HTTP e migro a coleta para APIs REST diretas.",
    points: [
      "Integração com sistemas corporativos derivados de SAP, ERPs e plataformas MES",
      "Pipelines diários conectando SharePoint e ecossistema Microsoft direto ao BI",
      "Sessões persistentes, tratamento de falhas e logs estruturados para diagnóstico rápido",
    ],
    tags: ["Playwright", "APIs REST", "HTTP", "SAP / ERPs", "Power Automate", "SharePoint"],
  },
  bi: {
    label: "BI & Custos",
    icon: BarChart3,
    title: "Dashboards que respondem decisão de custo",
    summary:
      "Gráfico bonito sem contexto não ajuda ninguém. Modelo indicadores gerenciais separando custos diretos, indiretos, programados e voláteis para que liderança e times operacionais enxerguem exatamente onde agir.",
    points: [
      "Desenvolvimento e manutenção de painéis executivos no Qlik e Power BI",
      "Redução real de 30% no tempo de análise de não conformidades em ambiente industrial",
      "Medidas DAX, consultas SQL otimizadas e padronização de KPIs entre áreas",
    ],
    tags: ["Power BI", "Qlik", "Looker Studio", "DAX", "Custos & KPIs", "Excel Avançado"],
  },
  devops: {
    label: "DevOps & CI/CD",
    icon: Container,
    title: "Dado em produção sem depender de notebook ligado",
    summary:
      "Um dos piores gargalos em times de BI é o script que só roda na máquina de alguém às 7h da manhã. Empacoto coletores, pipelines e serviços em Docker com versionamento em Git e esteiras de CI/CD.",
    points: [
      "Ambientes reproduzíveis em Linux com Docker e Docker Compose",
      "Validação automática e deploys contínuos usando GitHub Actions",
      "APIs internas e serviços web de suporte em FastAPI, Flask e Node.js",
    ],
    tags: ["Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD", "FastAPI", "Flask", "Linux"],
  },
  formacao: {
    label: "Formação & Certificações",
    icon: GraduationCap,
    title: "Base acadêmica + certificações aplicadas",
    summary:
      "Combino formação técnica industrial com graduação em tecnologia e acreditações práticas em arquitetura de dados, estatística e governança.",
    points: [
      "Tecnólogo em Análise e Desenvolvimento de Sistemas — Anhanguera (3º de 4 períodos · 2025 – 2027)",
      "Técnico em Análise e Controle de Qualidade — SENAI (2017 – 2018)",
      "Databricks Fundamentals & Generative AI Fundamentals — Databricks Academy (2026)",
      "Estatística Aplicada (ENAP, 2025) · LGPD (Fundação Bradesco, 2025) · Git/SOLID (DIO, 2025)",
    ],
    tags: ["ADS Anhanguera", "SENAI", "Databricks Academy", "ENAP", "LGPD", "Inglês Intermediário"],
  },
}

const TECH_GROUPS = [
  {
    category: "Dados, BI & Lakehouse",
    items: [
      "Python",
      "SQL",
      "Databricks",
      "Azure",
      "Arquitetura Lakehouse",
      "ETL / ELT",
      "Power BI",
      "Qlik",
      "Looker Studio",
      "DAX",
      "Modelagem Dimensional",
      "Governança de Dados",
    ],
  },
  {
    category: "RPA, APIs & Bancos",
    items: [
      "Playwright",
      "APIs REST / HTTP",
      "Integrações SAP / ERP",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Power Automate",
      "SharePoint",
      "PowerApps",
    ],
  },
  {
    category: "Engenharia, Web & DevOps",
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

const TIMELINE = [
  {
    period: "Mai 2026 – Atual",
    role: "Analista de Dados Pleno",
    place: "Indústria · Engenharia de Dados, Custos & BI",
    description:
      "Estruturo pipelines ETL/ELT em Python e SQL com camadas de Lakehouse, migro coletas manuais de sistemas derivados de SAP/ERPs para integrações diretas via APIs REST/HTTP, mantenho dashboards executivos de custos e KPIs no Qlik e Power BI e empacoto os serviços em Docker com CI/CD.",
    stack: ["Python", "SQL", "Databricks", "Power BI", "Qlik", "RPA", "APIs REST", "Docker", "CI/CD"],
  },
  {
    period: "Ago 2025 – Fev 2026",
    role: "Analista de Qualidade · Automação e Sistemas",
    place: "WAP | WAAW by Alok",
    description:
      "Liderei a modernização digital da área de Qualidade, criando um portal interno de documentos e dashboards em Power BI + SQL que cortaram em 30% o tempo de análise de não conformidades. Reconhecido no Hall da Fama (Q2 2025) e selecionado para o programa High Potential 2025.",
    stack: ["Power BI", "SQL", "Automação", "Portal Interno", "SGQ", "KPIs"],
  },
  {
    period: "Jul 2024 – Ago 2025",
    role: "Técnico em Qualidade · Sistemas e Dados",
    place: "WAP | WAAW by Alok",
    description:
      "Desenvolvi aplicativo de inspeção em Power Apps conectado ao Power BI, integrações com APIs externas e rotinas automatizadas em Python, JavaScript e C# para relatórios operacionais e rastreabilidade no ERP TOTVS.",
    stack: ["Power Apps", "Power BI", "Python", "JavaScript", "C#", "TOTVS", "APIs"],
  },
  {
    period: "Jul 2021 – Abr 2023",
    role: "Inspetor de Qualidade II · Sistemas",
    place: "AGP Group",
    description:
      "Onde tudo começou: no chão de fábrica cruzando dados de produção em SAP, SAGA e Sênior para automatizar relatórios e indicadores operacionais, além de conduzir auditorias ISO 9001 e IATF 16949.",
    stack: ["SAP", "SAGA", "Sênior", "Indicadores", "ISO 9001", "IATF 16949"],
  },
]

const PROJECTS = [
  {
    tag: "FULL-STACK · PUBLIC SHOWCASE",
    title: "Andrade Barber — Plataforma de Agendamentos & APIs",
    description:
      "Sistema web completo de barbearia com cálculo dinâmico de disponibilidade, planos mensais recorrentes, estrutura de checkout/webhooks de pagamento (sandbox, PagBank e Mercado Pago), bot de WhatsApp e PWA. Versão pública sanitizada mantendo o back-office administrativo em repositório privado.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Webhooks", "WhatsApp Bot"],
    liveUrl: "https://andrade-barber-showcase.vercel.app",
    repoUrl: "https://github.com/davidalss/andrade-barber-showcase",
  },
  {
    tag: "DATA ENGINEERING · ARQUITETURA",
    title: "Pipelines ETL/Lakehouse & Governança",
    description:
      "Arquitetura em camadas (Bronze, Silver e Gold) desenhada em Python e SQL para centralizar extrações corporativas, validar qualidade dos dados e servir modelos dimensionais confiáveis para Power BI e Qlik — tudo rodando em containers Docker sem dependência de máquinas locais.",
    stack: ["Python", "SQL", "Lakehouse", "Databricks", "Docker", "CI/CD", "Pytest"],
    repoUrl: "https://github.com/davidalss",
  },
  {
    tag: "AUTOMATION · ENGENHARIA",
    title: "Migração de RPA de Tela para APIs REST",
    description:
      "Padrão de engenharia para substituir automações frágeis de interface (Playwright clicando em menus e grids) por chamadas HTTP determinísticas com renovação automática de sessão, reduzindo drasticamente falhas intermitentes em sistemas corporativos derivados de SAP e MES.",
    stack: ["Python", "Playwright", "APIs REST", "HTTP", "SAP / MES", "Logs JSON"],
    repoUrl: "https://github.com/davidalss",
  },
]

export function EditorialPortfolio() {
  const [activePillar, setActivePillar] = useState<PillarKey>("dados")
  const current = PILLARS[activePillar]
  const CurrentIcon = current.icon

  return (
    <div id="inicio" className="min-h-screen bg-[#120E0B] text-[#F5EFE6]">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#2A2019] bg-[#120E0B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#inicio"
            className="font-editorial text-lg tracking-wide text-[#F5EFE6] transition-colors hover:text-[#F37021]"
          >
            David Pedro<span className="text-[#F37021]">.</span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm text-[#A69B8D] md:flex">
            <a href="#sobre" className="transition-colors hover:text-[#F5EFE6]">
              Sobre
            </a>
            <a href="#tecnologias" className="transition-colors hover:text-[#F5EFE6]">
              Tecnologias
            </a>
            <a href="#trajetoria" className="transition-colors hover:text-[#F5EFE6]">
              Trajetória
            </a>
            <a href="#projetos" className="transition-colors hover:text-[#F5EFE6]">
              Projetos
            </a>
            <a
              href="#contato"
              className="rounded border border-[#3B2D22] bg-[#1A1410] px-3.5 py-1.5 text-[#F5EFE6] transition-colors hover:border-[#F37021] hover:text-[#F37021]"
            >
              Contato
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* HERO */}
        <section className="relative border-b border-[#261D17] py-20 md:py-28">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2E241C] bg-[#1A1410] px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#C7BBAE] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#F37021]" />
            <span>Analista de Dados Pleno · Curitiba, PR</span>
          </div>

          <h1 className="font-editorial text-4xl leading-[1.08] font-normal tracking-tight text-[#F5EFE6] sm:text-6xl">
            David Pedro
          </h1>

          <div className="my-6 h-[2px] w-16 bg-[#F37021]" />

          <p className="max-w-2xl text-lg leading-relaxed text-[#C2B7AA] sm:text-xl">
            Saí da rotina de chão de fábrica e qualidade industrial para construir pipelines de dados,
            arquitetura Lakehouse, integrações via APIs REST e dashboards executivos que rodam em
            produção com Docker e CI/CD.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded bg-[#F37021] px-5 py-2.5 text-sm font-semibold text-[#120E0B] transition-colors hover:bg-[#ff7f32]"
            >
              Ver projetos
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#trajetoria"
              className="inline-flex items-center gap-2 rounded border border-[#36291F] bg-[#1A1410] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#F37021]/70"
            >
              Minha trajetória
            </a>
            <div className="ml-0 flex items-center gap-2 sm:ml-2">
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded border border-[#2E241C] bg-[#1A1410] p-2.5 text-[#A69B8D] transition-colors hover:border-[#F37021]/60 hover:text-[#F5EFE6]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded border border-[#2E241C] bg-[#1A1410] p-2.5 text-[#A69B8D] transition-colors hover:border-[#F37021]/60 hover:text-[#F5EFE6]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:david.alisson92@outlook.com"
                aria-label="E-mail"
                className="rounded border border-[#2E241C] bg-[#1A1410] p-2.5 text-[#A69B8D] transition-colors hover:border-[#F37021]/60 hover:text-[#F5EFE6]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* SOBRE — Interactive Pillar Tabs (inspired by nayetdet.dev) */}
        <section id="sobre" className="border-b border-[#261D17] py-16 md:py-20">
          <div className="mb-8">
            <p className="font-code text-xs tracking-[0.22em] text-[#F37021] uppercase">01 · Sobre</p>
            <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#F5EFE6] sm:text-3xl">
              Como conecto engenharia, automação e decisão de negócio
            </h2>
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Áreas de atuação">
            {(Object.keys(PILLARS) as PillarKey[]).map((key) => {
              const item = PILLARS[key]
              const isActive = activePillar === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePillar(key)}
                  className={`cursor-pointer rounded border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "border-[#F37021] bg-[#F37021]/15 text-[#F5EFE6]"
                      : "border-[#2E241C] bg-[#1A1410] text-[#A69B8D] hover:border-[#4A3A2D] hover:text-[#F5EFE6]"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="rounded-lg border border-[#2E241C] bg-[#1A1410] p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded border border-[#3B2D22] bg-[#120E0B] text-[#F37021]">
                <CurrentIcon className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#F5EFE6] sm:text-xl">
                {current.title}
              </h3>
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-[#C2B7AA] sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[#D8CFC4]">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F37021]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[#2A2019] pt-5">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-code rounded border border-[#33271E] bg-[#120E0B] px-2.5 py-1 text-xs text-[#C7BBAE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* TECNOLOGIAS */}
        <section id="tecnologias" className="border-b border-[#261D17] py-16 md:py-20">
          <div className="mb-8">
            <p className="font-code text-xs tracking-[0.22em] text-[#F37021] uppercase">
              02 · Tecnologias
            </p>
            <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#F5EFE6] sm:text-3xl">
              Ferramentas que entram em produção no meu dia a dia
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {TECH_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-[#2E241C] bg-[#1A1410] p-6"
              >
                <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-[#F5EFE6] uppercase">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#31261D] bg-[#120E0B] px-2.5 py-1 text-xs text-[#C7BBAE] transition-colors hover:border-[#F37021]/50 hover:text-[#F5EFE6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRAJETÓRIA */}
        <section id="trajetoria" className="border-b border-[#261D17] py-16 md:py-20">
          <div className="mb-10">
            <p className="font-code text-xs tracking-[0.22em] text-[#F37021] uppercase">
              03 · Trajetória
            </p>
            <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#F5EFE6] sm:text-3xl">
              Da linha de produção à engenharia e análise de dados
            </h2>
          </div>

          <div className="relative space-y-8 border-l border-[#2E241C] pl-6 sm:pl-8">
            {TIMELINE.map((item, idx) => (
              <article key={item.period} className="relative">
                <span
                  className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-[37px] ${
                    idx === 0
                      ? "border-[#F37021] bg-[#F37021]"
                      : "border-[#7A6F63] bg-[#120E0B]"
                  }`}
                />
                <div className="rounded-lg border border-[#2A2019] bg-[#1A1410]/80 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-semibold text-[#F5EFE6]">
                      {item.role}
                    </h3>
                    <span className="font-code text-xs text-[#F37021]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#A69B8D]">{item.place}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7BBAE]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="font-code rounded bg-[#120E0B] px-2 py-0.5 text-[11px] text-[#A69B8D]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="border-b border-[#261D17] py-16 md:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-code text-xs tracking-[0.22em] text-[#F37021] uppercase">
                04 · Projetos &amp; Arquiteturas
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#F5EFE6] sm:text-3xl">
                Entregas selecionadas
              </h2>
            </div>
            <a
              href="https://github.com/davidalss"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#A69B8D] transition-colors hover:text-[#F37021]"
            >
              Ver GitHub completo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-lg border border-[#2E241C] bg-[#1A1410] p-6 transition-colors hover:border-[#F37021]/50"
              >
                <div>
                  <p className="font-code text-[11px] tracking-widest text-[#F37021] uppercase">
                    {project.tag}
                  </p>
                  <h3 className="font-heading mt-2 text-lg font-semibold text-[#F5EFE6]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B8ADA0]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-code rounded border border-[#2E241C] bg-[#120E0B] px-2 py-0.5 text-[11px] text-[#A69B8D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-[#2A2019] pt-4 text-xs font-medium">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#F37021] transition-colors hover:text-[#ff8a47]"
                      >
                        Demo ao vivo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#C7BBAE] transition-colors hover:text-[#F5EFE6]"
                    >
                      Código no GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="py-16 md:py-20">
          <div className="rounded-lg border border-[#2E241C] bg-[#1A1410] p-8 sm:p-10">
            <p className="font-code text-xs tracking-[0.22em] text-[#F37021] uppercase">
              05 · Contato
            </p>
            <h2 className="font-heading mt-2 text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
              Vamos conversar sobre dados, automação ou novos projetos
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8ADA0] sm:text-base">
              Aberto a trocas técnicas sobre engenharia de dados, BI, arquitetura Lakehouse, RPA e
              oportunidades em tecnologia.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="mailto:david.alisson92@outlook.com"
                className="inline-flex items-center gap-2 rounded bg-[#F37021] px-5 py-2.5 text-sm font-semibold text-[#120E0B] transition-colors hover:bg-[#ff7f32]"
              >
                <Mail className="h-4 w-4" />
                david.alisson92@outlook.com
              </a>
              <a
                href="https://www.linkedin.com/in/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#36291F] bg-[#120E0B] px-4 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#F37021]/60"
              >
                <Linkedin className="h-4 w-4 text-[#F37021]" />
                LinkedIn
              </a>
              <a
                href="https://github.com/davidalss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#36291F] bg-[#120E0B] px-4 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#F37021]/60"
              >
                <Github className="h-4 w-4 text-[#F37021]" />
                GitHub
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#2A2019] pt-5 text-xs text-[#8C7E70]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F37021]" />
                Curitiba, PR — Brasil
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#F37021]" />
                Databricks Certified Fundamentals · GenAI Fundamentals
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#261D17] py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#8C7E70]">
          <p>© {new Date().getFullYear()} David Pedro. Menos planilha manual, mais dado em produção.</p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 text-[#A69B8D] transition-colors hover:text-[#F37021]"
          >
            Voltar ao início
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
