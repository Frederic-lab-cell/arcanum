import { Download, Target } from 'lucide-react'
import Section from './Section'
import { about, contactInfo } from '../data/profile'

export default function About() {
  return (
    <Section id="about" title="À propos" subtitle="Qui suis-je ?">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-arcanum-gray">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <a
            href={contactInfo.cvUrl}
            download
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-arcanum-gold px-6 py-3 font-semibold text-arcanum-black transition hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Télécharger mon CV
          </a>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-3 font-semibold text-arcanum-gold">Domaines d'intérêt</h3>
            <ul className="space-y-2 text-arcanum-gray">
              {about.interests.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-arcanum-gold">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-arcanum-gold">
              <Target className="h-4 w-4" />
              Objectifs professionnels
            </h3>
            <p className="text-arcanum-gray">{about.goals}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
