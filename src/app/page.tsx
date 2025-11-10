'use client'

import { HeroSlider, InfoCard, VideoCard } from '@/components'
import { content } from '@/data/content'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider slides={content.slider} autoPlayInterval={5000} />

      {/* Info Cards Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Descubre ArtVentura</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {content.cards.map((card) => (
              <InfoCard key={card.id} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-16 px-4 bg-gray-50" id="inicio">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Contenido Audiovisual</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Explora nuestros videos para conocer más sobre ArtVentura, sus mecánicas y el proceso creativo detrás del proyecto.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para la aventura?</h2>
          <p className="text-lg mb-8 text-gray-100">
            Únete a nuestra comunidad y sé parte del desarrollo de ArtVentura.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={content.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Síguenos en Instagram
            </a>
            <a
              href={content.social.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary transition-colors"
            >
              Escúchanos en Spotify
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
