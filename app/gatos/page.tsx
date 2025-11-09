// ...existing code...
'use client'

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Gatos() {
  const [gatos, setGatos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function cats() {
    setLoading(true)
    setError(null)
    try {
      const api = await fetch('https://api.thecatapi.com/v1/images/search?limit=10')
      const data = await api.json()
      // anexa novos gatinhos à lista atual
      setGatos(prev => [...prev, ...data])
    } catch (err) {
      console.error(err)
      setError("Erro ao buscar os gatinhos")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cats()
  }, [])

  return (
    <div className="min-h-screen bg-purple-400 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-black drop-shadow-md">Esses são os nossos Gatinhos</h1>
        </header>

        {error && <div className="text-red-600 text-center mb-4">{error}</div>}

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gatos.map((gato: any) => (
            <article
              key={gato.id}
              className="bg-purple-200 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-200"
            >
              <img
                src={gato.url}
                alt={`Gato ${gato.id}`}
                loading="lazy"
                className="w-full h-56 object-cover"
              />
              <div className="p-3">
                <div className="text-sm text-black/80">🐾🐾🐾🐾🐾🐾🐾</div>
              </div>
            </article>
          ))}

          {loading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={`skeleton-${i}`} className="rounded-lg bg-purple-200 animate-pulse h-56"></div>
            ))}
        </section>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={cats}
            disabled={loading}
            className="px-5 py-2 rounded-lg cursor-pointer text-white font-semibold bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
            aria-busy={loading}
          >
            {loading ? "Carregando..." : "Carregar mais Gatinhos"}
          </button>

          <Link
            href="/"
            className="px-5 py-2 rounded-lg bg-white text-black font-medium shadow-sm hover:opacity-90"
          >
            Voltar
          </Link>
        </div>
      </div>
    </div>
  )
}
// ...existing code...