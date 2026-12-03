import { ExternalLink } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <Section id="projects" title="Projets" subtitle="Des réalisations concrètes">
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-arcanum-gold/60"
          >
            <h3 className="text-2xl font-bold text-arcanum-gold">{project.name}</h3>
            <p className="mt-1 text-arcanum-white">{project.tagline}</p>
            <p className="mt-4 text-arcanum-gray">{project.context}</p>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-arcanum-gold">
              Objectifs
            </h4>
            <ul className="mt-2 list-inside list-disc space-y-1 text-arcanum-gray">
              {project.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-arcanum-gold">
              Fonctionnalités
            </h4>
            <ul className="mt-2 list-inside list-disc space-y-1 text-arcanum-gray">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-arcanum-gold">
              Technologies
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-arcanum-gold/40 px-3 py-1 text-sm text-arcanum-gray"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-4 pt-6">
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-arcanum-gold hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Code source
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-arcanum-gold hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Démonstration
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
