import { Brain, Briefcase, Code2, Database, Server, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Section from './Section'
import { skillCategories } from '../data/profile'
import type { SkillCategory } from '../data/profile'

const icons: Record<SkillCategory['iconName'], LucideIcon> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  ai: Brain,
  tools: Wrench,
  management: Briefcase,
}

export default function Skills() {
  return (
    <Section id="skills" title="Compétences" subtitle="Techniques et managériales">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => {
          const Icon = icons[category.iconName]
          return (
            <article
              key={category.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-arcanum-gold/60"
            >
              <Icon className="mb-4 h-7 w-7 text-arcanum-gold" />
              <h3 className="mb-4 text-lg font-semibold">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-full border border-arcanum-gold/40 px-3 py-1 text-sm text-arcanum-gray"
                  >
                    {skill.name}
                    {skill.level && <span className="ml-1 text-arcanum-gold">· {skill.level}</span>}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
