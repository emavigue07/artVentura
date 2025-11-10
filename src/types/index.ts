export interface Logo {
  src: string
  alt: string
  href: string
}

export interface SocialLinks {
  instagram: string
  spotify: string
}

export interface CTA {
  text: string
  href: string
}

export interface SliderSlide {
  id: number
  title: string
  subtitle: string
  image: string
  cta: CTA
}

export interface Card {
  id: string
  title: string
  text: string
  features: string[]
  cta: CTA
}

export interface Video {
  id: string
  title: string
  description: string
  src: string
  poster: string
}

export interface SiteContent {
  logo: Logo
  social: SocialLinks
  slider: SliderSlide[]
  cards: Card[]
  videos: Video[]
}
