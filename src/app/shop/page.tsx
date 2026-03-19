"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS, ARTISANS, CATEGORIES } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search, SlidersHorizontal, X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DiscoveryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedOrigin, setSelectedOrigin] = useState('all');
  const [selectedArtisan, setSelectedArtisan] = useState('all');
  const [priceRange, setPriceRange] = useState([1000]);

  // Derive unique origins from products
  const origins = useMemo(() => {
    const allOrigins = PRODUCTS.map(p => p.origin);
    return Array.from(new Set(allOrigins)).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.story.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesOrigin = selectedOrigin === 'all' || product.origin === selectedOrigin;
      const matchesArtisan = selectedArtisan === 'all' || product.artisanId === selectedArtisan;
      const matchesPrice = product.price <= priceRange[0];

      return matchesSearch && matchesCategory && matchesOrigin && matchesArtisan && matchesPrice;
    });
  }, [searchTerm, selectedCategory, selectedOrigin, selectedArtisan, priceRange]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedOrigin('all');
    setSelectedArtisan('all');
    setPriceRange([1000]);
  };

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-12 mb-16">
          <div className="flex flex-col gap-8">
            <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back to Home
            </Link>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold block">The Collective</span>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">Global Discovery</h1>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-end bg-secondary/20 p-8">
            <div className="space-y-3">
              <Label className="uppercase tracking-widest text-[10px] font-bold">Search Objects</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Keywords..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-none border-border bg-background focus-visible:ring-accent" 
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="uppercase tracking-widest text-[10px] font-bold">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="rounded-none border-border bg-background">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {CATEGORIES.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="uppercase tracking-widest text-[10px] font-bold">Region of Origin</Label>
              <Select value={selectedOrigin} onValueChange={setSelectedOrigin}>
                <SelectTrigger className="rounded-none border-border bg-background">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  {origins.map(origin => (
                    <SelectItem key={origin} value={origin}>{origin}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="uppercase tracking-widest text-[10px] font-bold">Master Artisan</Label>
              <Select value={selectedArtisan} onValueChange={setSelectedArtisan}>
                <SelectTrigger className="rounded-none border-border bg-background">
                  <SelectValue placeholder="All Creators" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Creators</SelectItem>
                  {ARTISANS.map(artisan => (
                    <SelectItem key={artisan.id} value={artisan.id}>{artisan.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="lg:col-span-3 space-y-6 pt-4">
              <div className="flex justify-between items-center">
                <Label className="uppercase tracking-widest text-[10px] font-bold">Price Point (Up to ${priceRange[0]})</Label>
              </div>
              <Slider 
                value={priceRange} 
                max={1000} 
                step={10} 
                onValueChange={setPriceRange}
                className="py-4"
              />
            </div>

            <div className="flex justify-end">
              <Button 
                variant="ghost" 
                onClick={resetFilters}
                className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-accent gap-2 h-10"
              >
                <X className="h-3 w-3" /> Reset Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-border/50 pb-4">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
              Showing {filteredProducts.length} unique finds
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center space-y-6 border-2 border-dashed border-border/50">
              <div className="space-y-2">
                <p className="font-headline text-2xl italic">No discoveries match your current criteria.</p>
                <p className="text-muted-foreground text-sm">Try widening your search or resetting the filters.</p>
              </div>
              <Button 
                onClick={resetFilters}
                className="rounded-none bg-primary hover:bg-accent text-xs uppercase tracking-widest font-bold h-12 px-8"
              >
                View Full Collection
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
