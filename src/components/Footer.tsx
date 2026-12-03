import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-arcanum-gray">
      <p className="font-semibold tracking-[0.3em] text-arcanum-gold">{profile.brand}</p>
      <p className="mt-1">{profile.slogan}</p>
      <p className="mt-3">
        © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
      </p>
      {import.meta.env.DEV && (
        <p className="mt-4">
          <a href="#admin" className="text-arcanum-gold hover:underline">
            Modifier mon profil
          </a>
        </p>
      )}
    </footer>
  )
}
