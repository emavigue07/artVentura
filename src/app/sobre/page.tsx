import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre nosotros | ArtVentura',
  description: 'Conoce el equipo y la misión detrás de ArtVentura',
}

export default function SobreNosotros() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-8">Sobre ArtVentura</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestra Misión</h2>
            <p className="text-gray-700 leading-relaxed">
              ArtVentura es un proyecto innovador que busca fusionar el arte visual con las mecánicas de videojuegos.
              Nuestro objetivo es crear una experiencia inmersiva que desafíe los límites tradicionales del entretenimiento
              digital y ofrezca a los jugadores algo verdaderamente único.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestra Visión</h2>
            <p className="text-gray-700 leading-relaxed">
              Creemos que los videojuegos son arte. Son un medio para expresar ideas, emociones y crear mundos que
              trasciendan la pantalla. Con ArtVentura, buscamos demostrar que es posible crear experiencias lúdicas
              que sean visualmente impactantes, narrativamente profundas y mecánicamente innovadoras.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Público Objetivo</h2>
            <p className="text-gray-700 leading-relaxed">
              ArtVentura está diseñada para jugadores que buscan algo diferente. Para aquellos que aprecian el arte,
              que buscan narrativas profundas y que están dispuestos a explorar nuevas mecánicas de juego. Nuestro
              público objetivo son personas creativas, aventureras y con una mentalidad abierta.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">El Equipo</h2>
            <p className="text-gray-700 leading-relaxed">
              Somos un equipo apasionado de desarrolladores, artistas y diseñadores comprometidos con la excelencia.
              Cada miembro aporta su experiencia y creatividad para llevar ArtVentura a la vida.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
