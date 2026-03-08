'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function RecipeCard({ recipe, onClick }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="group relative flex-shrink-0 w-56 md:w-64 cursor-pointer"
      onClick={() => onClick(recipe)}
    >
      {/* Card Container */}
      <div className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-white transform hover:-translate-y-2">
        
        {/* Image */}
        <div className="relative h-40 md:h-44 overflow-hidden">
          {!imgError ? (
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImgError(true)}
              sizes="(max-width: 768px) 224px, 256px"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
              <span className="text-4xl">🍽️</span>
            </div>
          )}

          {/* Tag Badge */}
          <div
            className="absolute top-3 left-3 px-2 py-0.5 text-white text-[10px] font-semibold tracking-widest rounded-full"
            style={{ backgroundColor: recipe.tagColor, fontFamily: 'var(--font-dm-sans)' }}
          >
            {recipe.tag}
          </div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          

        </div>

        {/* Content */}
        <div className="p-4">
          <h3
            className="font-bold text-sm md:text-base text-gray-900 tracking-wide truncate"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            {recipe.title}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5 truncate">{recipe.subtitle}</p>

          {/* Meta */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <ClockIcon />
              <span>{recipe.time}</span>
            </div>
            <div className="w-px h-3 bg-gray-200" />
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <PersonIcon />
              <span>{recipe.servings}</span>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div
            className="mt-3 h-0.5 rounded-full w-8 group-hover:w-full transition-all duration-500"
            style={{ backgroundColor: recipe.tagColor }}
          />
        </div>
      </div>
    </div>
  )
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
