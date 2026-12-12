import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "David Alisson — Analista de Dados Pleno | BI, ETL, Lakehouse & Automação",
  description:
    "Analista de Dados Pleno na LG Electronics. Engenharia de pipelines ETL/ELT, arquitetura Lakehouse, Databricks, Power BI, Qlik, RPA, APIs REST, Docker e CI/CD.",
  keywords: [
    "Analista de Dados Pleno",
    "Data Analytics",
    "Python",
    "SQL",
    "Databricks",
    "Lakehouse",
    "Power BI",
    "Qlik",
    "RPA",
    "Docker",
    "CI/CD",
  ],
  authors: [{ name: "David Alisson" }],
  openGraph: {
    title: "David Alisson — Analista de Dados Pleno",
    description:
      "Engenharia de pipelines, Lakehouse, Databricks, Power BI, Qlik, RPA via APIs REST, Docker e CI/CD.",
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
      <body className="bg-[#0B0B18] font-sans text-[#FAFAFF] antialiased selection:bg-[#0000F2]/50 selection:text-white">
        {children}
      </body>
    </html>
  )
}
