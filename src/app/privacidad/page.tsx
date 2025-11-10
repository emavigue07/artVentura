export const metadata = {
  title: 'Política de Privacidad | ArtVentura',
}

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-8">Política de Privacidad</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700">
            Esta política describe cómo ArtVentura recopila, usa y protege tu información personal.
            Nos comprometemos a proteger tu privacidad y a ser transparente sobre nuestras prácticas.
          </p>
          <h2 className="text-2xl font-bold mt-8">Información que Recopilamos</h2>
          <p className="text-gray-700">
            Recopilamos información limitada necesaria para mejorar tu experiencia en nuestro sitio.
          </p>
          <h2 className="text-2xl font-bold mt-8">Cómo Usamos tu Información</h2>
          <p className="text-gray-700">
            Tu información se usa únicamente para proporcionar y mejorar nuestros servicios.
          </p>
        </div>
      </div>
    </div>
  )
}
