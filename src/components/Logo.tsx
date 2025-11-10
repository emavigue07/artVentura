'use client'

import Link from 'next/link'
import Image from 'next/image'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  href?: string
}

export function Logo({
  href = '/',
  size = 'md',
  className = '',
}: LogoProps) {
  const sizeMap = {
    sm: { width: 32, height: 32 },
    md: { width: 40, height: 40 },
    lg: { width: 50, height: 50 },
  }

  const dimensions = sizeMap[size]

  return (
    <Link href={href} className={`flex items-center ${className}`}>
      <div className="relative" style={{ width: dimensions.width, height: dimensions.height }}>
        <Image
          src="/art_ventura.svg"
          alt="ArtVentura Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <span className="ml-2 font-bold text-lg text-primary hidden sm:inline">ArtVentura</span>
    </Link>
  )
}
