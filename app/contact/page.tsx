import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"

export const metadata = {
  title: "Contato · David Alisson",
  description: "Entre em contato com David Alisson para oportunidades em dados, APIs e IA aplicada.",
  robots: { index: false, follow: false },
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactHero />
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </div>
  )
}
