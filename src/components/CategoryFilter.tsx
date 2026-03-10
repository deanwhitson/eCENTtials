'use client'

import { useState } from 'react'

type Category = 'All' | 'Cleaning' | 'Food' | 'Bathroom' | 'Kitchen'

interface CategoryFilterProps {
  selectedCategory: Category
  onCategoryChange: (category: Category) => void
}

const categories: Category[] = ['All', 'Cleaning', 'Food', 'Bathroom', 'Kitchen']

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
            selectedCategory === category
              ? 'bg-minimal-black text-minimal-white'
              : 'bg-minimal-white border border-gray-200 text-minimal-black hover:border-minimal-black'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
