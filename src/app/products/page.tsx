'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import CategoryFilter from '@/components/CategoryFilter'
import { useState } from 'react'
import { products, getProductsByCategory } from '@/data/products'
import { Product } from '@/types'

type Category = 'All' | 'Cleaning' | 'Food' | 'Bathroom' | 'Kitchen'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : getProductsByCategory(selectedCategory)

  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-light text-minimal-black mb-4">
            All Products
          </h1>
          <p className="text-minimal-grey-medium">
            Simple essentials for everyday life.
          </p>
        </div>

        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-minimal-grey-medium mb-4">
              No products found in this category.
            </p>
            <button 
              onClick={() => setSelectedCategory('All')}
              className="btn-secondary"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
                weight={product.weight}
                size={product.size}
                stockQuantity={product.stockQuantity}
              />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-sm text-minimal-grey-medium">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
