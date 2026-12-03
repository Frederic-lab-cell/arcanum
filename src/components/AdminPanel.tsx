import { useId, useState } from 'react'
import type { ChangeEvent, ReactNode } from 'react'
import { Download, Plus, RotateCcw, Save, Trash2, Upload, X } from 'lucide-react'
import { content, defaults, STORAGE_KEY } from '../data/profile'
import type { ContentData, Skill, SkillCategory, SkillLevel } from '../data/profile'
import PhotoField from './PhotoField'

type Tab = 'profile' | 'contact' | 'about' | 'education' | 'skills' | 'projects' | 'experience'

const tabs: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'Profil' },
  { id: 'contact', label: 'Contact' },
  { id: 'about', label: 'À propos' },
  { id: 'education', label: 'Formations' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Expériences' },
]

const inputClass =
  'w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-arcanum-white placeholder:text-arcanum-gray focus:border-arcanum-gold focus:outline-none'

const levelPattern = /^(.*)\s\((Débutant|Intermédiaire|Avancé)\)$/

function skillsToText(skills: Skill[]): string {
  return skills.map((s) => (s.level ? `${s.name} (${s.level})` : s.name)).join('\n')
}

function parseSkills(text: string): Skill[] {
  return text.split('\n').map((line) => {
    const match = levelPattern.exec(line)
    return match ? { name: match[1], level: match[2] as SkillLevel } : { name: line }
  })
}

function updateAt<T>(list: T[], index: number, patch: Partial<T>): T[] {
  return list.map((item, i) => (i === index ? { ...item, ...patch } : item))
}

function removeAt<T>(list: T[], index: number): T[] {
  return list.filter((_, i) => i !== index)
}

// Nettoie les lignes vides avant l'enregistrement
function clean(data: ContentData): ContentData {
  const lines = (list: string[]) => list.map((s) => s.trim()).filter(Boolean)
  return {
    ...data,
    about: {
      ...data.about,
      paragraphs: lines(data.about.paragraphs),
      interests: lines(data.about.interests),
    },
    skillCategories: data.skillCategories.map((c) => ({
      ...c,
      skills: c.skills
        .map((s) => ({ ...s, name: s.name.trim() }))
        .filter((s) => s.name.length > 0),
    })),
    projects: data.projects.map((p) => ({
      ...p,
      objectives: lines(p.objectives),
      features: lines(p.features),
      technologies: lines(p.technologies),
    })),
  }
}

interface FieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  rows?: number
  hint?: string
}

function Field({ label, value, onChange, multiline = false, rows = 3, hint }: FieldProps) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-arcanum-gray">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {hint && <p className="mt-1 text-xs text-arcanum-gray">{hint}</p>}
    </div>
  )
}

interface LinesFieldProps {
  label: string
  value: string[]
  onChange: (value: string[]) => void
  rows?: number
  hint?: string
}

function LinesField({ label, value, onChange, rows = 4, hint = 'Une entrée par ligne' }: LinesFieldProps) {
  return (
    <Field
      label={label}
      value={value.join('\n')}
      onChange={(v) => onChange(v.split('\n'))}
      multiline
      rows={rows}
      hint={hint}
    />
  )
}

function ItemCard({
  title,
  onRemove,
  children,
}: {
  title: string
  onRemove: () => void
  children: ReactNode
}) {
  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-arcanum-gold">{title}</h3>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1 text-sm text-red-400 hover:underline"
        >
          <Trash2 className="h-4 w-4" />
          Supprimer
        </button>
      </div>
      {children}
    </div>
  )
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-arcanum-gold px-4 py-2 text-sm font-semibold text-arcanum-gold hover:bg-arcanum-gold/10"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  )
}

export default function AdminPanel() {
  const [draft, setDraft] = useState<ContentData>(() => structuredClone(content))
  const [tab, setTab] = useState<Tab>('profile')
  const [message, setMessage] = useState('')

  const set = <K extends keyof ContentData>(key: K, value: ContentData[K]) =>
    setDraft((d) => ({ ...d, [key]: value }))

  const close = () => {
    window.location.hash = ''
  }

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean(draft)))
      window.location.href = window.location.pathname
    } catch {
      setMessage("Impossible d'enregistrer dans ce navigateur.")
    }
  }

  const reset = () => {
    if (!window.confirm('Revenir au contenu du fichier content.json ? Tes modifications locales seront perdues.')) {
      return
    }
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // rien à supprimer
    }
    window.location.href = window.location.pathname
  }

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(clean(draft), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'content.json'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('content.json exporté (dossier Téléchargements).')
  }

  const importJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const parsed: unknown = JSON.parse(await file.text())
      if (!parsed || typeof parsed !== 'object') throw new Error('invalide')
      setDraft({ ...defaults, ...(parsed as Partial<ContentData>) })
      setMessage('Fichier importé. Clique sur « Enregistrer » pour appliquer.')
    } catch {
      setMessage('Fichier invalide : choisis un content.json exporté depuis ce panneau.')
    }
  }

  const buttonClass =
    'inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm text-arcanum-white hover:border-arcanum-gold hover:text-arcanum-gold'

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-arcanum-black">
      <div className="mx-auto max-w-4xl px-6 pt-8">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-arcanum-gold">Modifier mon profil</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="text-arcanum-gray hover:text-arcanum-gold"
          >
            <X className="h-6 w-6" />
          </button>
        </header>

        <p className="mb-6 rounded-lg border border-arcanum-gold/30 bg-arcanum-gold/5 p-3 text-sm text-arcanum-gray">
          Les modifications sont enregistrées dans ce navigateur. Pour les publier pour tous les
          visiteurs : « Exporter », puis remplace le fichier src/data/content.json du projet.
        </p>

        <nav className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-1.5 text-sm ${
                tab === t.id
                  ? 'bg-arcanum-gold font-semibold text-arcanum-black'
                  : 'border border-white/20 text-arcanum-gray hover:text-arcanum-gold'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 space-y-4 pb-8">
          {tab === 'profile' && (
            <>
              <PhotoField
                value={draft.profile.photo}
                onChange={(v) => set('profile', { ...draft.profile, photo: v })}
              />
              <Field label="Nom complet" value={draft.profile.name} onChange={(v) => set('profile', { ...draft.profile, name: v })} />
              <Field label="Nom du site" value={draft.profile.brand} onChange={(v) => set('profile', { ...draft.profile, brand: v })} />
              <Field label="Slogan" value={draft.profile.slogan} onChange={(v) => set('profile', { ...draft.profile, slogan: v })} />
              <Field label="Titre professionnel" value={draft.profile.title} onChange={(v) => set('profile', { ...draft.profile, title: v })} />
              <Field label="Phrase d'accroche" value={draft.profile.tagline} multiline onChange={(v) => set('profile', { ...draft.profile, tagline: v })} />
            </>
          )}

          {tab === 'contact' && (
            <>
              <Field label="E-mail" value={draft.contactInfo.email} onChange={(v) => set('contactInfo', { ...draft.contactInfo, email: v })} />
              <Field label="Lien LinkedIn" value={draft.contactInfo.linkedin} onChange={(v) => set('contactInfo', { ...draft.contactInfo, linkedin: v })} />
              <Field label="Lien GitHub" value={draft.contactInfo.github} onChange={(v) => set('contactInfo', { ...draft.contactInfo, github: v })} />
              <Field label="Localisation" value={draft.contactInfo.location} onChange={(v) => set('contactInfo', { ...draft.contactInfo, location: v })} />
              <Field
                label="Chemin du CV"
                value={draft.contactInfo.cvUrl}
                hint="Le fichier doit être dans le dossier public/ (ex. /cv.pdf)"
                onChange={(v) => set('contactInfo', { ...draft.contactInfo, cvUrl: v })}
              />
            </>
          )}

          {tab === 'about' && (
            <>
              <LinesField label="Présentation (un paragraphe par ligne)" value={draft.about.paragraphs} rows={6} onChange={(v) => set('about', { ...draft.about, paragraphs: v })} />
              <LinesField label="Domaines d'intérêt" value={draft.about.interests} onChange={(v) => set('about', { ...draft.about, interests: v })} />
              <Field label="Objectifs professionnels" value={draft.about.goals} multiline onChange={(v) => set('about', { ...draft.about, goals: v })} />
            </>
          )}

          {tab === 'education' && (
            <>
              {draft.education.map((item, i) => (
                <ItemCard key={i} title={item.degree || 'Nouvelle formation'} onRemove={() => set('education', removeAt(draft.education, i))}>
                  <Field label="Diplôme" value={item.degree} onChange={(v) => set('education', updateAt(draft.education, i, { degree: v }))} />
                  <Field label="Établissement" value={item.school} onChange={(v) => set('education', updateAt(draft.education, i, { school: v }))} />
                  <Field label="Période" value={item.period} onChange={(v) => set('education', updateAt(draft.education, i, { period: v }))} />
                  <Field label="Description" value={item.description} multiline onChange={(v) => set('education', updateAt(draft.education, i, { description: v }))} />
                </ItemCard>
              ))}
              <AddButton
                label="Ajouter une formation"
                onClick={() => set('education', [...draft.education, { degree: '', school: '', period: '', description: '' }])}
              />
            </>
          )}

          {tab === 'skills' && (
            <>
              {draft.skillCategories.map((category, i) => (
                <ItemCard key={i} title={category.title || 'Nouvelle catégorie'} onRemove={() => set('skillCategories', removeAt(draft.skillCategories, i))}>
                  <Field label="Titre de la catégorie" value={category.title} onChange={(v) => set('skillCategories', updateAt(draft.skillCategories, i, { title: v }))} />
                  <div>
                    <label className="mb-1 block text-sm text-arcanum-gray">Icône</label>
                    <select
                      value={category.iconName}
                      onChange={(e) =>
                        set('skillCategories', updateAt(draft.skillCategories, i, { iconName: e.target.value as SkillCategory['iconName'] }))
                      }
                      className={inputClass}
                    >
                      <option value="frontend">Code (frontend)</option>
                      <option value="backend">Serveur (backend)</option>
                      <option value="database">Base de données</option>
                      <option value="ai">Intelligence artificielle</option>
                      <option value="tools">Outils</option>
                      <option value="management">Gestion</option>
                    </select>
                  </div>
                  <Field
                    label="Compétences"
                    value={skillsToText(category.skills)}
                    multiline
                    rows={5}
                    hint="Une compétence par ligne. Niveau optionnel entre parenthèses : React (Intermédiaire). Niveaux : Débutant, Intermédiaire, Avancé."
                    onChange={(v) => set('skillCategories', updateAt(draft.skillCategories, i, { skills: parseSkills(v) }))}
                  />
                </ItemCard>
              ))}
              <AddButton
                label="Ajouter une catégorie"
                onClick={() => set('skillCategories', [...draft.skillCategories, { title: '', iconName: 'tools', skills: [] }])}
              />
            </>
          )}

          {tab === 'projects' && (
            <>
              {draft.projects.map((project, i) => (
                <ItemCard key={i} title={project.name || 'Nouveau projet'} onRemove={() => set('projects', removeAt(draft.projects, i))}>
                  <Field label="Nom du projet" value={project.name} onChange={(v) => set('projects', updateAt(draft.projects, i, { name: v }))} />
                  <Field label="Sous-titre" value={project.tagline} onChange={(v) => set('projects', updateAt(draft.projects, i, { tagline: v }))} />
                  <Field label="Contexte et problématique" value={project.context} multiline rows={4} onChange={(v) => set('projects', updateAt(draft.projects, i, { context: v }))} />
                  <LinesField label="Objectifs" value={project.objectives} onChange={(v) => set('projects', updateAt(draft.projects, i, { objectives: v }))} />
                  <LinesField label="Fonctionnalités" value={project.features} onChange={(v) => set('projects', updateAt(draft.projects, i, { features: v }))} />
                  <LinesField label="Technologies" value={project.technologies} onChange={(v) => set('projects', updateAt(draft.projects, i, { technologies: v }))} />
                  <Field label="Résultats obtenus" value={project.results} multiline onChange={(v) => set('projects', updateAt(draft.projects, i, { results: v }))} />
                  <Field label="Lien du code source" value={project.codeUrl ?? ''} onChange={(v) => set('projects', updateAt(draft.projects, i, { codeUrl: v }))} />
                  <Field label="Lien de la démonstration" value={project.demoUrl ?? ''} onChange={(v) => set('projects', updateAt(draft.projects, i, { demoUrl: v }))} />
                </ItemCard>
              ))}
              <AddButton
                label="Ajouter un projet"
                onClick={() =>
                  set('projects', [
                    ...draft.projects,
                    { name: '', tagline: '', context: '', objectives: [], features: [], technologies: [], results: '', codeUrl: '', demoUrl: '' },
                  ])
                }
              />
            </>
          )}

          {tab === 'experience' && (
            <>
              {draft.experiences.map((item, i) => (
                <ItemCard key={i} title={item.title || 'Nouvelle expérience'} onRemove={() => set('experiences', removeAt(draft.experiences, i))}>
                  <Field label="Intitulé" value={item.title} onChange={(v) => set('experiences', updateAt(draft.experiences, i, { title: v }))} />
                  <Field label="Organisation" value={item.organization} onChange={(v) => set('experiences', updateAt(draft.experiences, i, { organization: v }))} />
                  <Field label="Période" value={item.period} onChange={(v) => set('experiences', updateAt(draft.experiences, i, { period: v }))} />
                  <Field label="Description" value={item.description} multiline rows={4} onChange={(v) => set('experiences', updateAt(draft.experiences, i, { description: v }))} />
                </ItemCard>
              ))}
              <AddButton
                label="Ajouter une expérience"
                onClick={() => set('experiences', [...draft.experiences, { title: '', organization: '', period: '', description: '' }])}
              />
            </>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-white/10 bg-arcanum-black/95 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={save}
            className="inline-flex items-center gap-2 rounded-lg bg-arcanum-gold px-5 py-2 text-sm font-semibold text-arcanum-black hover:brightness-110"
          >
            <Save className="h-4 w-4" />
            Enregistrer
          </button>
          <button type="button" onClick={exportJson} className={buttonClass}>
            <Download className="h-4 w-4" />
            Exporter
          </button>
          <label className={`${buttonClass} cursor-pointer`}>
            <Upload className="h-4 w-4" />
            Importer
            <input type="file" accept="application/json,.json" onChange={importJson} className="hidden" />
          </label>
          <button type="button" onClick={reset} className={buttonClass}>
            <RotateCcw className="h-4 w-4" />
            Réinitialiser
          </button>
          {message && <p className="text-sm text-arcanum-gray">{message}</p>}
        </div>
      </div>
    </div>
  )
}