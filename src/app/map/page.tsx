"use client";

import { useState } from 'react';
import { PRODUCTS } from '@/lib/data';
import { MapPin, ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);

  // Simple mock coordinates for display
  const locations = [
    { id: '1', top: '55%', left: '72%', product: PRODUCTS[0] }, // India
    { id: '2', top: '48%', left: '46%', product: PRODUCTS[1] }, // Morocco
    { id: '3', top: '52%', left: '70%', product: PRODUCTS[2] }, // Varanasi
    { id: '4', top: '50%', left: '73%', product: PRODUCTS[3] }, // Nepal
    { id: '5', top: '52%', left: '26%', product: PRODUCTS[4] }, // Mexico
    { id: '6', top: '65%', left: '28%', product: PRODUCTS[5] }, // Peru
  ];

  return (
    <div className="min-h-screen bg-foreground text-background flex flex-col">
      <div className="container mx-auto px-4 md:px-8 pt-12 pb-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The World of Nomadstyle</span>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl mt-4">Discoveries Map</h1>
          <p className="mt-6 text-background/60 text-lg leading-relaxed">
            Every object we curate has a home. Trace the origins of our collection and explore the cultural landscapes where these traditions were born.
          </p>
        </div>
      </div>

      <div className="flex-1 relative bg-[#1a1a1a] overflow-hidden border-y border-background/10">
        {/* Simplified Map SVG for demonstration */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
             <path d="M100,200 L150,220 L200,180 L300,250 L400,220 L500,280 L600,240 L700,200 L800,220 L900,180" stroke="white" strokeWidth="0.5" fill="none" />
             <path d="M150,300 L250,350 L350,320 L450,400 L550,380 L650,420 L750,380 L850,400" stroke="white" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        {/* Map Markers */}
        {locations.map((loc) => (
          <button
            key={loc.id}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group ${selectedLocation?.id === loc.product.id ? 'scale-150' : 'hover:scale-125'}`}
            style={{ top: loc.top, left: loc.left }}
            onClick={() => setSelectedLocation(loc.product)}
          >
            <div className="relative">
              <div className={`w-3 h-3 rounded-full ${selectedLocation?.id === loc.product.id ? 'bg-accent scale-125' : 'bg-background/40 group-hover:bg-accent'} transition-colors`} />
              <div className={`absolute inset-0 rounded-full animate-ping opacity-30 ${selectedLocation?.id === loc.product.id ? 'bg-accent' : 'bg-background'}`} />
            </div>
            <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 px-2 py-1">
              {loc.product.origin}
            </span>
          </button>
        ))}

        {/* Info Panel */}
        {selectedLocation && (
          <div className="absolute bottom-8 left-4 right-4 md:left-auto md:right-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 w-full max-w-md animate-in fade-in slide-in-from-right-8 duration-500">
            <Card className="bg-background text-foreground border-none rounded-none shadow-2xl relative overflow-hidden">
              <button 
                onClick={() => setSelectedLocation(null)}
                className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur hover:text-accent transition-colors p-1"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative h-64">
                <Image 
                  src={selectedLocation.image} 
                  alt={selectedLocation.name} 
                  fill 
                  className="object-cover"
                />
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-accent font-bold">{selectedLocation.origin}</span>
                  <h3 className="font-headline text-3xl">{selectedLocation.name}</h3>
                </div>
                <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                  {selectedLocation.story}
                </p>
                <Link href={`/product/${selectedLocation.slug}`}>
                  <Button className="w-full h-12 rounded-none bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold mt-4">
                    View Discovery <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="bg-background text-foreground py-12">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-wrap gap-x-12 gap-y-6 justify-center">
              {PRODUCTS.map((p) => (
                <button 
                  key={p.id}
                  onClick={() => setSelectedLocation(p)}
                  className={`text-[10px] uppercase tracking-[0.2em] font-bold pb-1 border-b transition-all ${selectedLocation?.id === p.id ? 'border-accent text-accent' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                  {p.origin}
                </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
