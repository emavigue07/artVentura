# ArtVentura - Aplicación Web Next.js

Una aplicación web moderna y responsiva para ArtVentura, un innovador videojuego que mezcla arte visual con mecánicas de juego revolucionarias.

## 🚀 Características

- **Menú Responsivo**: Navegación adaptable para móvil y desktop
- **Hero Slider**: Carrusel automático con transiciones suaves
- **Cards Informativas**: Diseño limpio y responsivo
- **Galería de Videos**: Reproducción integrada con controles
- **Accesibilidad**: ARIA roles y navegación por teclado
- **SEO Optimizado**: Meta tags y open graph
- **TypeScript**: Código tipado y seguro
- **Testing**: Jest + React Testing Library

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn

## 🔧 Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/artventura.git
   cd artventura
   ```

2. Instala las dependencias:
   ```bash
   npm install
   # o
   yarn install
   ```

3. Crea archivos de configuración:
   - Asegúrate de tener `tailwind.config.ts` y `postcss.config.js`

## 🏃 Ejecutar en Desarrollo

```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build para Producción

```bash
npm run build
npm start
# o
yarn build
yarn start
```

## 🧪 Testing

Ejecuta las pruebas unitarias:

```bash
npm test
# o en modo watch
npm run test:watch
```

## 🎨 Personalización

### Contenido
Modifica `data/content.ts` para actualizar:
- Logo y redes sociales
- Slides del hero
- Cards informativas
- Videos

### Estilos
- Tailwind CSS: `tailwind.config.ts`
- Estilos globales: `styles/globals.css`
- Colores: Tema primario e secundario en config

## 📱 Responsividad

La app está optimizada para:
- Móvil: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

## 🚀 Despliegue en Vercel

1. Pushea tu código a GitHub
2. Ve a [Vercel](https://vercel.com)
3. Conecta tu repositorio
4. Vercel detectará Next.js automáticamente
5. Click en Deploy

```bash
vercel
```

## 📁 Estructura del Proyecto

```
artventura/
├── app/                    # App Router
│   ├── layout.tsx         # Layout raíz
│   ├── page.tsx           # Página principal
│   ├── sobre/             # Página Sobre Nosotros
│   ├── blog/              # Página Blog
│   ├── artventura/        # Página del Juego
│   ├── privacidad/        # Política de Privacidad
│   └── terminos/          # Términos y Condiciones
├── components/            # Componentes reutilizables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── HeroSlider.tsx
│   ├── InfoCard.tsx
│   └── VideoCard.tsx
├── data/                  # Contenido y configuración
│   └── content.ts
├── types/                 # TypeScript types
│   └── index.ts
├── styles/               # Estilos globales
│   └── globals.css
├── __tests__/            # Tests unitarios
│   ├── Header.test.tsx
│   └── HeroSlider.test.tsx
├── public/               # Archivos estáticos
├── tailwind.config.ts    # Configuración Tailwind
├── tsconfig.json         # Configuración TypeScript
├── jest.config.js        # Configuración Jest
├── next.config.js        # Configuración Next.js
└── README.md            # Este archivo
```

## 🔗 Enlaces Externos

- **Instagram**: [art.__.venture](https://www.instagram.com/art.__.venture)
- **Spotify**: [Escúchanos](https://open.spotify.com/episode/0oLLJE5P8OsQVomMeqRpdg)
- **Juego**: [ArtVentura en Julian's Editor](https://global.julianseditor.com/app/GD%3A4334770%3A2/)

## ♿ Accesibilidad

- Navegación completa con teclado
- ARIA labels en elementos interactivos
- Contraste adecuado de colores
- Soporte para lectores de pantalla
- Pausar autoplay en interacción

## 🎯 Próximas Mejoras

- [ ] Dark mode completo
- [ ] Animaciones con Framer Motion
- [ ] Blog dinámico con CMS
- [ ] Sistema de comentarios
- [ ] Newsletter signup
- [ ] Análisis con Google Analytics

## 📝 Licencia

Este proyecto está bajo licencia MIT.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de abrir issues o PRs.

## 📞 Contacto

- Instagram: [@art.__.venture](https://www.instagram.com/art.__.venture)
- Web: [artventura.com](https://artventura.com)

---

Hecho con ❤️ para la comunidad creativa de videojuegos.# artVentura
# artVentura-web
