'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Logo as LogoType } from '@/types'
import { content } from '@/data/content'

interface LogoProps extends Partial<LogoType> {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Logo({
  src = content.logo.src,
  alt = content.logo.alt,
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
          src={src}
          alt={alt}
          fill
          className="object-contain"
          priority
        />
      </div>
      <span className="ml-2 font-bold text-lg text-primary hidden sm:inline">ArtVentura</span>
    </Link>
  )
}
