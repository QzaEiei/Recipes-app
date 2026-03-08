'use client'

import { useState, useRef } from 'react'
import RecipeCard from './RecipeCard'
import { RECIPES } from '../data/recipes'

export default function RecommendedRecipes() {
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const carouselRef = useRef(null)

  const handleScroll = () => {
    if (!carouselRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  const scroll = (direction) => {
    if (!carouselRef.current) return
    const amount = direction === 'left' ? -280 : 280
    carouselRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <>
      {/* Section */}
      <section className="bg-[#FDF6EC] relative w-full bg-pattern py-10 md:py-16 overflow-hidden" style={{ borderRadius: '16px 16px 320px 320px' }}>
        

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Header */}
          <div className="mb-8 md:mb-10">
            <p
              className="text-4xl font-light uppercase mb-1"
              style={{ color: '#C41E3A', fontFamily: 'var(--font-dm-sans)' }}
            >
              RECOMMENDED
            </p>
            <h2
              className="text-4xl md:text-5xl text-[#C41E3A] leading-tight"
              style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic', fontWeight: 400 }}
            >
              Recipes
            </h2>
            <div className="mt-2 w-12 h-0.5 rounded-full bg-brand-gold" />
          </div>

          {/* Carousel wrapper */}
          <div className="relative">
            
            {/* Left arrow */}
            <button
              onClick={() => scroll('left')}
              className={`
                absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
                w-10 h-10 rounded-full shadow-lg bg-white border border-gray-100
                flex items-center justify-center transition-all duration-200
                hover:bg-brand-red hover:text-white hover:border-brand-red
                ${canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
              aria-label="Scroll left"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Right arrow */}
            <button
              onClick={() => scroll('right')}
              className={`
                absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
                w-10 h-10 rounded-full shadow-lg bg-white border border-gray-100
                flex items-center justify-center transition-all duration-200
                hover:bg-brand-red hover:text-white hover:border-brand-red
                ${canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
              aria-label="Scroll right"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Cards scroll container */}
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="carousel-scroll flex gap-4 overflow-x-auto pb-4 scroll-smooth"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {RECIPES.map((recipe, index) => (
                <div
                  key={recipe.id}
                  className="animate-slide-in opacity-0"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'forwards',
                    scrollSnapAlign: 'start',
                  }}
                >
                  <RecipeCard recipe={recipe} onClick={setSelectedRecipe} />
                </div>
              ))}
            </div>

            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-4 w-6 bg-gradient-to-r from-[#FDF6EC] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-4 w-10 bg-gradient-to-l from-[#FDF6EC] to-transparent pointer-events-none" />
          </div>

          {/* Scroll indicator dots */}
          <div className="flex justify-center gap-1.5 mt-5">
            {RECIPES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!carouselRef.current) return
                  const cardWidth = 240
                  carouselRef.current.scrollTo({ left: i * cardWidth, behavior: 'smooth' })
                }}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300 hover:bg-brand-red"
                style={{ backgroundColor: i === 0 ? '#C41E3A' : '#d8cfc5' }}
                aria-label={`Go to recipe ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>


    </>
  )
}
