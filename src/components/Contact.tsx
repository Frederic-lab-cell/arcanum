import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import Section from './Section'
import { contactInfo } from '../data/profile'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors: FormErrors = {}
    if (name.trim().length < 2) newErrors.name = 'Veuillez saisir votre nom.'
    if (!emailPattern.test(email.trim())) newErrors.email = 'Adresse e-mail invalide.'
    if (message.trim().length < 10) newErrors.message = 'Le message est trop court (10 caractères minimum).'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const subject = encodeURIComponent(`Contact portfolio ARCANUM — ${name.trim()}`)
    const body = encodeURIComponent(`${message.trim()}\n\n${name.trim()}\n${email.trim()}`)
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-arcanum-white placeholder:text-arcanum-gray focus:border-arcanum-gold focus:outline-none'

  return (
    <Section id="contact" title="Contact" subtitle="Discutons de votre projet">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-5 text-arcanum-gray">
          <a
            href={`mailto:${contactInfo.email}`}
            className="flex items-center gap-3 hover:text-arcanum-gold"
          >
            <Mail className="h-5 w-5 text-arcanum-gold" />
            {contactInfo.email}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-arcanum-gold" />
            {contactInfo.location}
          </p>
          <p>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-arcanum-gold hover:underline"
            >
              LinkedIn
            </a>
            {' · '}
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-arcanum-gold hover:underline"
            >
              GitHub
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm text-arcanum-gray">
              Nom
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              placeholder="Votre nom"
              maxLength={100}
            />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-arcanum-gray">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="vous@exemple.com"
              maxLength={150}
            />
            {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm text-arcanum-gray">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputClass}
              placeholder="Votre message"
              maxLength={2000}
            />
            {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-arcanum-gold px-6 py-3 font-semibold text-arcanum-black transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Envoyer
          </button>
        </form>
      </div>
    </Section>
  )
}
