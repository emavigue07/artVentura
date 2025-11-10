'use client'

import Link from 'next/link'
import Image from 'next/image'

interface LogoProps {
  className?: string
  href?: string
}

export function Logo({
  className = '',
}: LogoProps) {

  return (
      <Image
        src="/images/art_ventura.svg"
        alt="ArtVentura Logo"
        width={140}
        height={35}
        priority
        className={className}
      />
  )
}
