export const metadata = {
  title: 'Términos y Condiciones | ArtVentura',
}

export default function Terminos() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-8">Términos y Condiciones</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700">
            Al acceder y usar este sitio web, aceptas estar vinculado por estos términos y condiciones.
          </p>
          <h2 className="text-2xl font-bold mt-8">Uso Aceptable</h2>
          <p className="text-gray-700">
            Te comprometes a usar este sitio solo para propósitos legales y de manera que no infrinja
            los derechos de otros ni restrinja su uso y disfrute.
          </p>
          <h2 className="text-2xl font-bold mt-8">Propiedad Intelectual</h2>
          <p className="text-gray-700">
            Todo el contenido de este sitio es propiedad de ArtVentura o sus proveedores de contenido
            y está protegido por leyes internacionales de derechos de autor.
          </p>
        </div>
      </div>
    </div>
  )
}
