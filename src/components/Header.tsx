'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'
import { content } from '@/data/content'

const navItems = [
  { label: 'Sobre nosotros', href: '/sobre' },
  { label: 'Blog', href: '/blog' },
  { label: 'ArtVentura', href: 'https://global.julianseditor.com/app/GD%3A4334770%3A2/?p=eyJyb29tSWQiOiIiLCJyb2xlSWQiOiI0MzM0NzcwIiwibmFtZSI6ImFydHZlbnR1cmUiLCJjb3JlVmVyIjoiMy4yMi43NytidWlsZC4yMDMiLCJtb2RlIjoiMSIsImdhbWVJZCI6IkdEOjQzMzQ3NzA6MiJ9&tap=1' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Logo size="md" href="/" />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-700 hover:text-primary transition-colors duration-300"
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex gap-4">
            <SocialIcon icon="instagram" href={content.social.instagram} />
            <SocialIcon icon="spotify" href={content.social.spotify} />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-gray-50 border-t transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 text-gray-700 hover:text-primary transition-colors"
              onClick={() => setMenuOpen(false)}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <SocialIcon icon="instagram" href={content.social.instagram} />
            <SocialIcon icon="spotify" href={content.social.spotify} />
          </div>
        </div>
      </div>
    </header>
  )
}
