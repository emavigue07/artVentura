'use client'

import Link from 'next/link'
import { ArtventuraLogo } from './icons/artventura-logo'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  href?: string
}

export function Logo({
  size = 'md',
  className = '',
  href = '/',
}: LogoProps) {
  const sizeMap = {
    sm: { width: 112, height: 28 },
    md: { width: 140, height: 35 },
    lg: { width: 160, height: 40 },
  }

  const dimensions = sizeMap[size]

  return (
    <Link href={href} className={`flex items-center text-primary ${className}`}>
      <ArtventuraLogo width={dimensions.width} height={dimensions.height} />
      <span className="ml-2 font-bold text-lg text-primary hidden sm:inline">ArtVentura</span>
    </Link>
  )
}
