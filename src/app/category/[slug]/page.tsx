
"use client";

import { useParams } from 'next/navigation';
import { PRODUCTS } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CategoryPage() {
  const { slug } = useParams();
  
  // Map slugs to display names or categories
  const categoryMap: Record<string, string> = {
    'jewellery': 'Jewellery',
    'bags': 'Bags',
    'accessories': 'Accessories',
    'rare-finds': 'Rare Finds',
    'limited-editions': 'Limited Editions',
    'global-finds': 'Global Finds'
  };

  const categoryName = categoryMap[slug as string] || 'Collection';
  
  // Filter products by category or rare/limited flags
  const filteredProducts = PRODUCTS.filter(p => {
    if (slug === 'rare-finds') return p.isRare;
    if (slug === 'limited-editions') return p.isLimited;
    return p.category.toLowerCase() === (slug as string).toLowerCase();
  });

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-12">
          <div className="flex flex-col gap-8">
            <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back to Home
            </Link>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold block">Category</span>
              <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl">{categoryName}</h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Exploring the world's most unique cultural artifacts, curated with intention and a deep appreciation for heritage.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4 border-2 border-dashed border-border/50">
            <p className="text-muted-foreground italic text-lg">No objects currently available in this specific discovery.</p>
            <Link href="/" className="text-accent uppercase tracking-widest text-xs font-bold hover:underline">
              Explore All Discoveries
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
