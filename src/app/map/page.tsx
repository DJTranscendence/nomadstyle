
"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS } from '@/lib/data';
import { MapPin, ArrowRight, X, Globe } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Coordinate mapping for product origins adjusted for the SVG map projection
const ORIGIN_COORDS: Record<string, { top: string; left: string }> = {
  "Pushkar, Rajasthan": { top: '52%', left: '71%' },
  "Fes, Morocco": { top: '44%', left: '47%' },
  "Varanasi, India": { top: '50%', left: '72%' },
  "Kathmandu Valley, Nepal": { top: '48%', left: '74%' },
  "Oaxaca, Mexico": { top: '54%', left: '22%' },
  "Cusco, Peru": { top: '68%', left: '28%' },
};

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);

  // Group products by coordinates
  const mapMarkers = useMemo(() => {
    return PRODUCTS.map(product => ({
      ...product,
      coords: ORIGIN_COORDS[product.origin] || { top: '50%', left: '50%' }
    }));
  }, []);

  return (
    <div className="min-h-screen bg-foreground text-background flex flex-col">
      {/* Editorial Header */}
      <div className="container mx-auto px-4 md:px-8 pt-12 pb-12">
        <div className="max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The World of Nomadstyle</span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">Discoveries Map</h1>
          <p className="text-background/60 text-lg md:text-xl leading-relaxed max-w-2xl border-l border-accent/30 pl-8 italic">
            Every object we curate has a home. Trace the origins of our collection and explore the cultural landscapes where these traditions were born.
          </p>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="flex-1 relative bg-[#0a0a0a] overflow-hidden border-y border-background/5 min-h-[600px]">
        {/* World Map SVG Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center p-12">
          <svg 
            className="w-full h-full max-w-6xl" 
            viewBox="0 0 1000 500" 
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Simplified World Map Paths */}
            <path d="M180,140 L200,120 L240,110 L280,120 L320,100 L360,90 L400,100 L440,120 L480,110 L520,130 L560,120 L600,100 L640,110 L680,130 L720,120 L760,140 L800,160 L840,180 L880,200 L920,220 L940,260 L920,300 L880,320 L840,300 L800,320 L760,340 L720,360 L680,380 L640,400 L600,420 L560,400 L520,380 L480,360 L440,340 L400,320 L360,340 L320,360 L280,380 L240,400 L200,420 L160,400 L120,380 L80,360 L40,340 L20,300 L40,260 L80,240 L120,220 L160,200 Z" opacity="0.1" />
            <path d="M250,150 Q280,100 350,120 T450,150 T550,120 T650,150 T750,120" stroke="white" strokeWidth="0.5" fill="none" className="opacity-10" />
            {/* North America */}
            <path d="M50,100 L150,100 L250,150 L280,250 L200,300 L100,280 L50,200 Z" />
            {/* South America */}
            <path d="M250,320 L350,350 L320,480 L280,480 L220,380 Z" />
            {/* Africa */}
            <path d="M450,200 L550,180 L600,250 L580,380 L500,420 L450,350 L420,250 Z" />
            {/* Eurasia */}
            <path d="M450,180 L600,80 L850,100 L950,250 L850,350 L700,320 L600,250 Z" />
            {/* Australia */}
            <path d="M800,380 L900,380 L920,450 L820,460 Z" />
          </svg>
        </div>

        {/* Dynamic Map Markers */}
        {mapMarkers.map((product) => (
          <button
            key={product.id}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 group 
              ${selectedLocation?.id === product.id ? 'scale-150' : 'hover:scale-125'}`}
            style={{ top: product.coords.top, left: product.coords.left }}
            onClick={() => setSelectedLocation(product)}
          >
            <div className="relative">
              <div className={`w-4 h-4 rounded-full border-2 border-background/20 transition-all duration-500
                ${selectedLocation?.id === product.id ? 'bg-accent scale-110 shadow-[0_0_20px_rgba(255,0,0,0.5)]' : 'bg-background/30 group-hover:bg-accent'}`} 
              />
              <div className={`absolute inset-0 rounded-full animate-ping opacity-20 pointer-events-none
                ${selectedLocation?.id === product.id ? 'bg-accent' : 'bg-background'}`} 
              />
            </div>
            
            {/* Tooltip Label */}
            <span className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.2em] font-bold whitespace-nowrap px-3 py-1 bg-background text-foreground transition-all duration-300
              ${selectedLocation?.id === product.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}>
              {product.origin}
            </span>
          </button>
        ))}

        {/* Selected Discovery Detail Panel */}
        {selectedLocation && (
          <div className="absolute bottom-8 left-4 right-4 md:left-auto md:right-12 md:top-1/2 md:-translate-y-1/2 z-20 w-full max-w-lg animate-in fade-in slide-in-from-right-12 duration-700">
            <Card className="bg-background text-foreground border-none rounded-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <button 
                onClick={() => setSelectedLocation(null)}
                className="absolute top-6 right-6 z-20 bg-background/90 backdrop-blur-md hover:text-accent transition-all p-2 rounded-full border border-border/50"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <Image 
                    src={selectedLocation.image} 
                    alt={selectedLocation.name} 
                    fill 
                    className="object-cover transition-transform duration-[2000ms] hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none md:hidden" />
                </div>
                
                <CardContent className="p-8 md:p-10 space-y-6 bg-background">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold block">{selectedLocation.origin}</span>
                    <h3 className="font-headline text-3xl md:text-4xl leading-tight">{selectedLocation.name}</h3>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4 italic">
                    "{selectedLocation.story}"
                  </p>
                  
                  <div className="pt-4 border-t border-border/50">
                    <Link href={`/product/${selectedLocation.slug}`}>
                      <Button className="w-full h-12 rounded-none bg-primary hover:bg-accent transition-all uppercase tracking-[0.2em] text-[10px] font-bold">
                        Enter This Story <ArrowRight className="ml-2 h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Region Fast-Travel Bar */}
      <div className="bg-background text-foreground py-16 border-t border-border/5">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center justify-center gap-12 text-center md:text-left">
              <div className="flex items-center gap-3 text-accent">
                <Globe className="h-5 w-5 animate-spin-slow" />
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Jump to Region</span>
              </div>
              <div className="flex flex-wrap gap-x-10 gap-y-6 justify-center max-w-4xl">
                {Array.from(new Set(PRODUCTS.map(p => p.origin))).map((origin) => {
                  const representativeProduct = PRODUCTS.find(p => p.origin === origin);
                  return (
                    <button 
                      key={origin}
                      onClick={() => representativeProduct && setSelectedLocation(representativeProduct)}
                      className={`text-[10px] uppercase tracking-[0.25em] font-bold pb-2 border-b-2 transition-all duration-500
                        ${selectedLocation?.origin === origin ? 'border-accent text-accent' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-accent/30'}`}
                    >
                      {origin}
                    </button>
                  );
                })}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
