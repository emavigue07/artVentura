import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ArtVentura | El Juego',
  description: 'Explora el mundo de ArtVentura y descubre su propuesta única',
}

export default function ArtVenturaPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-8">ArtVentura: El Videojuego</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">¿Qué es ArtVentura?</h2>
            <p className="text-gray-700 leading-relaxed">
              ArtVentura es una experiencia de juego revolucionaria que combina arte visual de clase mundial
              con mecánicas de gameplay innovadoras. Es más que un juego; es una aventura artística.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Características Principales</h2>
            <ul className="space-y-3">
              {['Mundo abierto artístico y explorable', 'Mecánicas únicas y revolucionarias', 'Narrativa cautivadora con múltiples finales', 'Dirección de arte impactante y envolvente', 'Experiencia multisensorial inmersiva'].map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Género y Estilo</h2>
            <p className="text-gray-700 leading-relaxed">
              ArtVentura desafía la clasificación tradicional de géneros. Es una fusión de aventura, puzzle,
              exploración y narrativa interactiva, todo envuelto en un viaje visual extraordinario.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Plataformas</h2>
            <p className="text-gray-700 leading-relaxed">
              Actualmente en desarrollo para PC y consolas. Estamos trabajando para traer ArtVentura a tantas
              plataformas como sea posible, asegurando que más jugadores puedan experimentar esta aventura única.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
