"use client";

import { useParams } from 'next/navigation';
import { ARTISANS, PRODUCTS } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, Award, History, Hammer } from 'lucide-react';
import { ProductCard } from '@/components/shared/ProductCard';

export default function ArtisanProfilePage() {
  const { id } = useParams();
  const artisan = ARTISANS.find((a) => a.id === id);
  
  if (!artisan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="font-headline text-2xl italic">Artisan not found in our records.</p>
          <Link href="/" className="text-xs uppercase tracking-widest font-bold text-accent">Return to Home</Link>
        </div>
      </div>
    );
  }

  const artisanProducts = PRODUCTS.filter(p => p.artisanId === artisan.id);

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-16">
          <ArrowLeft className="h-3 w-3" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Portrait Section */}
          <div className="lg:col-span-5 space-y-12">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted group">
              <Image 
                src={artisan.image} 
                alt={artisan.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 border-[20px] border-background/10 pointer-events-none" />
            </div>
            
            <div className="grid grid-cols-2 gap-8 border-y border-border/50 py-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <Award className="h-4 w-4" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Experience</span>
                </div>
                <p className="font-headline text-2xl italic">{artisan.yearsOfCraft} Years</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <MapPin className="h-4 w-4" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Studio</span>
                </div>
                <p className="font-headline text-2xl italic leading-tight">{artisan.location.split(',')[0]}</p>
              </div>
            </div>
          </div>

          {/* Biography Section */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The Creator</span>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">{artisan.name}</h1>
              <p className="text-xl md:text-2xl font-light text-muted-foreground italic border-l-2 border-accent pl-8 py-2">
                {artisan.role}
              </p>
            </div>

            <div className="space-y-12 max-w-2xl">
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <Hammer className="h-5 w-5 text-primary" />
                  <h2 className="font-headline text-3xl">Philosophy</h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {artisan.bio}
                </p>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <History className="h-5 w-5 text-primary" />
                  <h2 className="font-headline text-3xl">Heritage</h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {artisan.heritage}
                </p>
              </section>

              <div className="bg-secondary/20 p-8 space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Signature Specialty</span>
                <p className="font-headline text-xl italic">{artisan.specialty}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Works Section */}
        {artisanProducts.length > 0 && (
          <section className="mt-40 space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/50 pb-8">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The Portfolio</span>
                <h2 className="font-headline text-4xl md:text-6xl">Curated Works</h2>
              </div>
              <p className="text-muted-foreground max-w-xs text-sm italic">
                A selection of objects currently available from {artisan.name.split(' ')[0]}'s studio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {artisanProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
