import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://davidalisson.vercel.app"),
  title: "David Alisson · Dados, APIs & IA",
  description:
    "Analista de Dados Pleno na LG Electronics em Curitiba. Banco de dados central em MySQL, pipelines de ETL em Python e SQL, APIs REST, dashboards em Power BI e Qlik, e assistentes com LLM e RAG determinístico.",
  keywords: [
    "David Alisson",
    "Analista de Dados Pleno",
    "Engenharia de Dados",
    "Python",
    "SQL",
    "MySQL",
    "ETL",
    "LLM",
    "RAG",
    "Power BI",
    "Qlik",
    "APIs REST",
    "Docker",
    "CI/CD",
  ],
  authors: [{ name: "David Alisson" }],
  openGraph: {
    title: "David Alisson | Analista de Dados Pleno",
    description:
      "Banco de dados central, pipelines de ETL em Python e SQL, APIs REST, LLMs com RAG determinístico, Power BI, Qlik e Docker.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#060606] font-sans text-stone-100 antialiased selection:bg-amber-500/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  )
}
