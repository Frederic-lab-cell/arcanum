import defaultContent from './content.json'

export type SkillLevel = 'Débutant' | 'Intermédiaire' | 'Avancé'

export interface Skill {
  name: string
  level?: SkillLevel
}

export interface SkillCategory {
  title: string
  iconName: 'frontend' | 'backend' | 'database' | 'ai' | 'tools' | 'management'
  skills: Skill[]
}

export interface EducationItem {
  degree: string
  school: string
  period: string
  description: string
}

export interface ExperienceItem {
  title: string
  organization: string
  period: string
  description: string
}

export interface Project {
  name: string
  tagline: string
    photo?: string
  context: string
  objectives: string[]
  features: string[]
  technologies: string[]
  results: string
  codeUrl?: string
  demoUrl?: string
}

export interface ContentData {
  profile: {
    name: string
    brand: string
    slogan: string
    title: string
    tagline: string
    photo?: string
  }
  contactInfo: {
    email: string
    linkedin: string
    github: string
    location: string
    cvUrl: string
  }
  about: {
    paragraphs: string[]
    interests: string[]
    goals: string
  }
  education: EducationItem[]
  skillCategories: SkillCategory[]
  experiences: ExperienceItem[]
  projects: Project[]
}

export const STORAGE_KEY = 'arcanum-content-v1'

// Contenu livré avec le site (fichier src/data/content.json)
export const defaults = defaultContent as unknown as ContentData

// Contenu modifié depuis le panneau d'édition (stocké dans le navigateur)
function loadContent(): ContentData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') {
        return { ...defaults, ...(parsed as Partial<ContentData>) }
      }
    }
  } catch {
    // Stockage indisponible ou JSON invalide : on garde les valeurs par défaut
  }
  return defaults
}

export const content = loadContent()

export const profile = content.profile
export const contactInfo = content.contactInfo
export const about = content.about
export const education = content.education
export const skillCategories = content.skillCategories
export const experiences = content.experiences

export const navLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Formations', href: '#education' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

