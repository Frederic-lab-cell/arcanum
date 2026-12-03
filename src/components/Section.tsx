import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
}

export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            <span className="text-arcanum-gold">{title}</span>
          </h2>
          {subtitle && <p className="mt-3 text-arcanum-gray">{subtitle}</p>}
          <div className="mx-auto mt-4 h-0.5 w-16 bg-arcanum-gold" />
        </header>
        {children}
      </div>
    </section>
  )
}
