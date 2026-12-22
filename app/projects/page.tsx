import { ProjectsGrid } from "@/components/projects-grid"
import { ProjectsHero } from "@/components/projects-hero"

export const metadata = {
  title: "Projetos · David Alisson",
  description: "Cases de engenharia de dados, automação, APIs REST, LLMs e aplicações web de David Alisson.",
  robots: { index: false, follow: false },
}

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <ProjectsHero />
      <ProjectsGrid />
    </div>
  )
}
