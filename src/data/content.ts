import { SiteContent } from '@/types'

export const content: SiteContent = {
  logo: {
    src: '/images/art_ventura.svg',
    alt: 'ArtVentura Logo',
    href: '/',
  },
  social: {
    instagram: 'https://www.instagram.com/art.__.venture?igsh=MTFxcGh3bjM4bXRxOA==',
    spotify: 'https://open.spotify.com/episode/0oLLJE5P8OsQVomMeqRpdg',
  },
  slider: [
    {
      id: 1,
      title: 'Bienvenido a ArtVentura',
      subtitle: 'Descubre la creación de un videojuego único',
      image: '/images/art_ventura_1.jpg',
      cta: { text: 'Ver más', href: '/sobre' },
    },
    {
      id: 2,
      title: 'Nuestra Misión',
      subtitle: 'Conectar arte y juego en una experiencia inmersiva',
      image: '/images/slide2.jpg',
      cta: { text: 'Blog', href: '/blog' },
    },
    {
      id: 3,
      title: 'Explora ArtVentura',
      subtitle: 'El videojuego que mezcla creatividad y aventura',
      image: '/images/slide3.jpg',
      cta: { text: 'Descubrir', href: '/artventura' },
    },
  ],
  cards: [
    {
      id: 'game',
      title: 'ArtVentura: El Videojuego',
      text: 'Una experiencia inmersiva que fusiona arte visual con mecánicas de juego innovadoras. Diseñado para jugadores que buscan algo diferente y memorable.',
      features: ['Mundo abierto artístico', 'Mecánicas únicas', 'Narrativa cautivadora', 'Visual impactante'],
      cta: { text: 'Más información', href: 'https://global.julianseditor.com/app/GD%3A4334770%3A2/?p=eyJyb29tSWQiOiIiLCJyb2xlSWQiOiI0MzM0NzcwIiwibmFtZSI6ImFydHZlbnR1cmUiLCJjb3JlVmVyIjoiMy4yMi43NytidWlsZC4yMDMiLCJtb2RlIjoiMSIsImdhbWVJZCI6IkdEOjQzMzQ3NzA6MiJ9&tap=1' },
    },
    {
      id: 'site',
      title: 'Nuestro Portal',
      text: 'Un espacio dedicado a compartir el detrás de cámaras, avances del desarrollo y conexión directa con nuestra comunidad creativa.',
      features: ['Blog actualizado', 'Galería de arte', 'Comunidad activa', 'Recursos exclusivos'],
      cta: { text: 'Explorar', href: '/#inicio' },
    },
  ],
  videos: [
    {
      id: 'v1',
      title: 'Trailer Oficial',
      description: 'Descubre el primer trailer oficial de ArtVentura',
      src: '/videos/trailer.mp4',
      poster: '/images/trailer-poster.jpg',
    },
    {
      id: 'v2',
      title: 'Gameplay en Vivo',
      description: 'Sesión de gameplay mostrando mecánicas principales',
      src: '/videos/gameplay.mp4',
      poster: '/images/gameplay-poster.jpg',
    },
    {
      id: 'v3',
      title: 'Detrás de Cámaras',
      description: 'El proceso creativo y desarrollo de ArtVentura',
      src: '/videos/behind.mp4',
      poster: '/images/behind-poster.jpg',
    },
  ],
}
