import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { Header, Footer } from '@/components';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ArtVentura | Videojuego Artístico',
  description: 'Descubre ArtVentura, una experiencia inmersiva que mezcla arte visual con mecánicas de juego innovadoras.',
  keywords: ['videojuego', 'arte', 'aventura', 'ArtVentura'],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://artventura.com',
    siteName: 'ArtVentura',
  },
  icons: {
    icon: '/artventura.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.className}>
      <body>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
