import type React from "react"
import type { Metadata } from "next"
import { Outfit, Work_Sans, Playfair_Display, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
})

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "David Pedro — Analista de Dados Pleno | BI, ETL, Lakehouse & Automação",
  description:
    "Analista de Dados Pleno em Curitiba - PR. Engenharia de pipelines ETL/ELT, arquitetura Lakehouse, Power BI, Qlik, RPA, APIs REST, Docker e CI/CD.",
  keywords: [
    "Analista de Dados Pleno",
    "Engenharia de Dados",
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
  authors: [{ name: "David Pedro" }],
  openGraph: {
    title: "David Pedro — Analista de Dados Pleno",
    description:
      "Pipelines de dados, arquitetura Lakehouse, BI executivo, RPA via APIs REST e serviços em Docker com CI/CD.",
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
      className={`${outfit.variable} ${workSans.variable} ${playfair.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#120E0B] text-[#F5EFE6] antialiased selection:bg-[#F37021]/30 selection:text-[#F5EFE6]">
        {children}
      </body>
    </html>
  )
}
