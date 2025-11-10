'use client'

import Link from 'next/link'
import { Card } from '@/types'

interface InfoCardProps extends Card {
  className?: string
}

export function InfoCard({ id, title, text, features, cta, className = '' }: InfoCardProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 ${className}`}
      role="article"
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{text}</p>

      {/* Features List */}
      <ul className="mb-6 space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center text-gray-700">
            <span className="w-2 h-2 bg-primary rounded-full mr-3" />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Link
        href={cta.href}
        className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
      >
        {cta.text}
      </Link>
    </div>
  )
}
