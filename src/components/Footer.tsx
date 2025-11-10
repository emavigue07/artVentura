'use client'

import Link from 'next/link'
import { SocialIcon } from './SocialIcon'
import { content } from '@/data/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">ArtVentura</h3>
            <p className="text-sm">
              Un proyecto creativo que mezcla arte y videojuegos en una experiencia única e inmersiva.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sobre" className="hover:text-primary transition-colors">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="https://global.julianseditor.com/app/GD%3A4334770%3A2/?p=eyJyb29tSWQiOiIiLCJyb2xlSWQiOiI0MzM0NzcwIiwibmFtZSI6ImFydHZlbnR1cmUiLCJjb3JlVmVyIjoiMy4yMi43NytidWlsZC4yMDMiLCJtb2RlIjoiMSIsImdhbWVJZCI6IkdEOjQzMzQ3NzA6MiJ9&tap=1" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                  ArtVentura
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Síguenos</h3>
            <div className="flex gap-4">
              <SocialIcon icon="instagram" href={content.social.instagram} />
              <SocialIcon icon="spotify" href={content.social.spotify} />
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm">
              © {currentYear} ArtVentura. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <Link href="/privacidad" className="hover:text-primary transition-colors">
                Política de Privacidad
              </Link>
              <Link href="/terminos" className="hover:text-primary transition-colors">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
