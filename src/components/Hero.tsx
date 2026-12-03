import { ArrowRight, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center px-6 pt-24">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 md:flex-row md:justify-between">
        <div className="max-w-xl text-center md:text-left">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-arcanum-gold">
            {profile.slogan}
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{profile.name}</h1>
          <h2 className="mt-3 text-lg text-arcanum-gold sm:text-xl">{profile.title}</h2>
          <p className="mt-6 text-arcanum-gray">{profile.tagline}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-arcanum-gold px-6 py-3 font-semibold text-arcanum-black transition hover:brightness-110"
            >
              Découvrir mes projets
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-arcanum-gold px-6 py-3 font-semibold text-arcanum-gold transition hover:bg-arcanum-gold/10"
            >
              <Mail className="h-4 w-4" />
              Me contacter
            </a>
          </div>
        </div>

        {profile.photo ? (<img src={profile.photo} alt="Photo de profil" className="h-56 w-56 rounded-full border-2 border-arcanum-gold object-cover sm:h-72 sm:w-72" />) : (<div className="flex h-56 w-56 items-center justify-center rounded-full border-2 border-arcanum-gold bg-white/5 text-6xl font-bold text-arcanum-gold sm:h-72 sm:w-72">JF</div>)}
      </div>
    </section>
  )
}


