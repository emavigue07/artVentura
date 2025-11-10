'use client'

import Link from 'next/link'
import Image from 'next/image'

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  href?: string
}

export function Logo({
  size = 'md',
  className = '',
  href = '/',
}: LogoProps) {
  const sizeMap = {
    xs: { width: 96, height: 24 },
    sm: { width: 112, height: 28 },
    md: { width: 140, height: 35 },
    lg: { width: 160, height: 40 },
  }

  const dimensions = sizeMap[size]

  return (
    <Link href={href} className={`flex items-center text-primary ${className}`}>
      <Image
        src="/images/art_ventura.svg"
        alt="ArtVentura Logo"
        width={dimensions.width}
        height={dimensions.height}
        priority
      />
    </Link>
  )
}
