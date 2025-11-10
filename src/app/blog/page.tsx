
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog | ArtVentura',
  description: 'Artículos y actualizaciones sobre el desarrollo de ArtVentura',
}

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'El Viaje Creativo de ArtVentura',
      excerpt: 'Descubre cómo nació la idea de ArtVentura y qué nos inspiró a crear este proyecto.',
      date: '2024-01-15',
    },
    {
      id: 2,
      title: 'Mecánicas Innovadoras: Reimaginando el Gameplay',
      excerpt: 'Exploramos las nuevas mecánicas de juego que hacen a ArtVentura única.',
      date: '2024-01-10',
    },
    {
      id: 3,
      title: 'El Proceso Artístico Detrás de ArtVentura',
      excerpt: 'Un vistazo profundo al diseño visual y la dirección de arte del proyecto.',
      date: '2024-01-05',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-12">Blog</h1>

        <div className="space-y-12">
          {posts.map((post) => (
            <article key={post.id} className="border-b pb-8">
              <h2 className="text-3xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-500 text-sm mb-4">
                {new Date(post.date).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              <p className="text-gray-700 mb-4">{post.excerpt}</p>
              <a href="#" className="text-primary font-semibold hover:text-opacity-80">
                Leer más →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
