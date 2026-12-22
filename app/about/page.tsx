import { AboutHero } from "@/components/about-hero"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Education } from "@/components/education"
import { Languages } from "@/components/languages"

export const metadata = {
  title: "Sobre · David Alisson",
  description: "Trajetória e experiência técnica de David Alisson em dados, ETL, APIs REST e IA aplicada.",
  robots: { index: false, follow: false },
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutHero />
      <Experience />
      <Skills />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Education />
        <Languages />
      </div>
    </div>
  )
}
