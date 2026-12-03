import Section from './Section'
import { experiences } from '../data/profile'

export default function Experience() {
  return (
    <Section id="experience" title="Expériences" subtitle="Parcours et réalisations">
      <ol className="mx-auto max-w-3xl space-y-8 border-l border-arcanum-gold/40 pl-8">
        {experiences.map((item) => (
          <li key={item.title} className="relative">
            <span className="absolute -left-[2.55rem] top-1.5 h-3 w-3 rounded-full bg-arcanum-gold" />
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-arcanum-gold">{item.organization}</p>
            <p className="text-sm text-arcanum-gray">{item.period}</p>
            <p className="mt-2 text-arcanum-gray">{item.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
