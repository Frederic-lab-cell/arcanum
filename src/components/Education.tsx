import { GraduationCap } from 'lucide-react'
import Section from './Section'
import { education } from '../data/profile'

export default function Education() {
  return (
    <Section id="education" title="Formations" subtitle="Un double parcours : informatique et gestion">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.degree}
            className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-arcanum-gold/60"
          >
            <GraduationCap className="mb-4 h-8 w-8 text-arcanum-gold" />
            <h3 className="text-xl font-semibold">{item.degree}</h3>
            <p className="mt-1 text-arcanum-gold">{item.school}</p>
            <p className="mt-1 text-sm text-arcanum-gray">{item.period}</p>
            <p className="mt-4 text-arcanum-gray">{item.description}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-arcanum-gray">
        Certifications et formations complémentaires : à venir.
      </p>
    </Section>
  )
}
