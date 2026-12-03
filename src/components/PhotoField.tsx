import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'

const MAX_SIDE = 600
const MAX_FILE_BYTES = 15 * 1024 * 1024

// Recadre l'image en carré (centre) et la réduit pour le stockage
function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      const side = Math.min(img.width, img.height)
      const sx = (img.width - side) / 2
      const sy = (img.height - side) / 2
      const size = Math.min(MAX_SIDE, side)

      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      URL.revokeObjectURL(url)

      if (!ctx) {
        reject(new Error('canvas indisponible'))
        return
      }
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image illisible'))
    }

    img.src = url
  })
}

interface PhotoFieldProps {
  value?: string
  onChange: (value: string) => void
}

export default function PhotoField({ value, onChange }: PhotoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Choisis un fichier image (JPG, PNG ou WebP).')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('Image trop lourde (15 Mo maximum).')
      return
    }

    try {
      onChange(await resizeImage(file))
      setError('')
    } catch {
      setError("Impossible de lire cette image. Essaie un autre fichier.")
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm text-arcanum-gray">Photo de profil</p>
      <div className="flex flex-wrap items-center gap-4">
        {value ? (
          <img
            src={value}
            alt="Aperçu de la photo de profil"
            className="h-24 w-24 rounded-full border-2 border-arcanum-gold object-cover"
          />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-white/20 text-xs text-arcanum-gray">
            Aucune photo
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-arcanum-gold px-4 py-2 text-sm font-semibold text-arcanum-gold hover:bg-arcanum-gold/10"
          >
            <ImagePlus className="h-4 w-4" />
            Choisir une photo
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm text-red-400 hover:border-red-400"
            >
              <Trash2 className="h-4 w-4" />
              Supprimer
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFile}
          className="hidden"
        />
      </div>
      <p className="mt-2 text-xs text-arcanum-gray">
        L'image est recadrée en carré au centre. Clique sur « Enregistrer » pour l'appliquer au site.
      </p>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  )
}