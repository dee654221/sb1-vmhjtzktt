import React from 'react';
import HeroCarousel from './HeroCarousel';
import CategoryGrid from './CategoryGrid';
import FeaturedProducts from './FeaturedProducts';

export default function HomePage() {
  return (
    <main>
      <HeroCarousel />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryGrid />
        <FeaturedProducts />
      </div>
    </main>
  );
}