
"use client";

import { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from '@/lib/data';
import { MapPin, ArrowRight, X, Globe, Maximize2, Minimize2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// High-fidelity coordinate mapping for product origins
// These are percentages relative to the map container
const ORIGIN_COORDS: Record<string, { top: number; left: number }> = {
  "Pushkar, Rajasthan": { top: 48, left: 70 },
  "Fes, Morocco": { top: 42, left: 48 },
  "Varanasi, India": { top: 50, left: 72 },
  "Kathmandu Valley, Nepal": { top: 46, left: 74 },
  "Oaxaca, Mexico": { top: 52, left: 22 },
  "Cusco, Peru": { top: 68, left: 28 },
};

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  // Group products by coordinates
  const mapMarkers = useMemo(() => {
    return PRODUCTS.map(product => ({
      ...product,
      coords: ORIGIN_COORDS[product.origin] || { top: 50, left: 50 }
    }));
  }, []);

  const handleMarkerClick = (product: typeof PRODUCTS[0]) => {
    setSelectedLocation(product);
    setIsZoomed(true);
  };

  const handleClose = () => {
    setSelectedLocation(null);
    setIsZoomed(false);
  };

  // Calculate transform for the zoom effect
  const getMapStyle = () => {
    if (!isZoomed || !selectedLocation) {
      return {
        transform: 'scale(1) translate(0, 0)',
        transition: 'transform 1.2s cubic-bezier(0.33, 1, 0.68, 1)'
      };
    }

    const coords = ORIGIN_COORDS[selectedLocation.origin] || { top: 50, left: 50 };
    // Center the location by shifting the map
    // We want the coordinate to be at 50%, 50% of the viewport
    const translateX = 50 - coords.left;
    const translateY = 50 - coords.top;
    
    return {
      transform: `scale(2.5) translate(${translateX}%, ${translateY}%)`,
      transition: 'transform 1.5s cubic-bezier(0.33, 1, 0.68, 1)'
    };
  };

  return (
    <div className="min-h-screen bg-[#0f0e0d] text-background flex flex-col overflow-hidden">
      {/* Editorial Header */}
      <div className="container mx-auto px-4 md:px-8 pt-12 pb-8 z-30 pointer-events-none">
        <div className="max-w-3xl space-y-6 pointer-events-auto">
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The World of Nomadstyle</span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">Discoveries Map</h1>
          <p className="text-background/60 text-lg md:text-xl leading-relaxed max-w-2xl border-l border-accent/30 pl-8 italic">
            Trace the origins of our collection. Select a discovery to journey into the cultural landscape where it was born.
          </p>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="flex-1 relative overflow-hidden bg-[#0a0a0a] cursor-grab active:cursor-grabbing">
        {/* World Map Background Container */}
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={getMapStyle()}
        >
          <div className="relative w-[1800px] aspect-[2/1] opacity-80 transition-opacity duration-1000">
            {/* Real-world topographical map image placeholder hint */}
            <Image 
              src="https://picsum.photos/seed/highresmap/2400/1200"
              alt="World Map Topography"
              fill
              className="object-cover brightness-[0.4] contrast-[1.2] sepia-[0.2]"
              priority
              data-ai-hint="satellite worldmap"
            />
            
            {/* SVG Overlay for stylized continent borders and color */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none mix-blend-overlay opacity-40" 
              viewBox="0 0 1000 500" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill="#6B4D2E">
                {/* North America */}
                <path d="M50,100 L150,80 L250,150 L280,250 L200,300 L100,280 L50,200 Z" fill="#8B5E3C" />
                {/* South America */}
                <path d="M250,320 L350,350 L320,480 L280,480 L220,380 Z" fill="#993333" />
                {/* Africa */}
                <path d="M450,200 L550,180 L600,250 L580,380 L500,420 L450,350 L420,250 Z" fill="#6B4D2E" />
                {/* Eurasia */}
                <path d="M450,180 L600,80 L850,100 L950,250 L850,350 L700,320 L600,250 Z" fill="#5D4037" />
                {/* Australia */}
                <path d="M800,380 L900,380 L920,450 L820,460 Z" fill="#A1887F" />
              </g>
            </svg>

            {/* Markers placed relative to the zooming map */}
            <div className="absolute inset-0 pointer-events-auto">
              {mapMarkers.map((product) => (
                <button
                  key={product.id}
                  className={cn(
                    "absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 group",
                    selectedLocation?.id === product.id ? 'scale-150' : 'hover:scale-125'
                  )}
                  style={{ top: `${product.coords.top}%`, left: `${product.coords.left}%` }}
                  onClick={() => handleMarkerClick(product)}
                >
                  <div className="relative">
                    <div className={cn(
                      "w-3 h-3 rounded-full border border-background/40 transition-all duration-500",
                      selectedLocation?.id === product.id ? 'bg-accent shadow-[0_0_30px_rgba(153,51,51,0.8)] scale-125' : 'bg-background/60 group-hover:bg-accent'
                    )} />
                    <div className={cn(
                      "absolute -inset-2 rounded-full animate-ping opacity-20 pointer-events-none",
                      selectedLocation?.id === product.id ? 'bg-accent' : 'bg-background'
                    )} />
                  </div>
                  
                  {/* Tooltip Label (Small relative to zoom) */}
                  <span className={cn(
                    "absolute top-full mt-4 left-1/2 -translate-x-1/2 text-[6px] uppercase tracking-[0.25em] font-bold whitespace-nowrap px-3 py-1 bg-[#1a1918] text-background transition-all duration-500",
                    selectedLocation?.id === product.id ? 'opacity-100 translate-y-0 scale-50' : 'opacity-0 -translate-y-2 scale-50 group-hover:opacity-100 group-hover:translate-y-0'
                  )}>
                    {product.origin}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Discovery Detail Panel */}
        {selectedLocation && (
          <div className="absolute bottom-8 left-4 right-4 md:left-auto md:right-12 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-40 w-full max-w-lg animate-in fade-in slide-in-from-right-12 duration-1000">
            <Card className="bg-[#141312] text-background border-none rounded-none shadow-[0_40px_80px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden group">
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 z-50 bg-[#1a1918]/90 backdrop-blur-md text-background hover:text-accent transition-all p-2 rounded-full border border-white/10"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-[450px] overflow-hidden">
                  <Image 
                    src={selectedLocation.image} 
                    alt={selectedLocation.name} 
                    fill 
                    className="object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent pointer-events-none md:hidden" />
                </div>
                
                <CardContent className="p-8 md:p-10 flex flex-col justify-center space-y-8 bg-[#141312]">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold block">{selectedLocation.origin}</span>
                    <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl leading-tight">{selectedLocation.name}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-background/60 text-sm md:text-base leading-relaxed italic border-l border-white/10 pl-6">
                      "{selectedLocation.story.substring(0, 180)}..."
                    </p>
                  </div>
                  
                  <div className="pt-6">
                    <Link href={`/product/${selectedLocation.slug}`}>
                      <Button className="w-full h-14 rounded-none bg-primary hover:bg-accent text-white transition-all uppercase tracking-[0.3em] text-[10px] font-bold gap-3 group/btn">
                        Enter This Story 
                        <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Map Controls */}
        <div className="absolute bottom-12 left-8 z-30 flex flex-col gap-4">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setIsZoomed(!isZoomed)}
            className="w-12 h-12 rounded-full bg-white/5 border-white/10 hover:bg-accent hover:border-accent text-white transition-all"
          >
            {isZoomed ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="w-12 h-12 rounded-full bg-white/5 border-white/10 hover:bg-accent hover:border-accent text-white transition-all"
          >
            <Globe className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Region Fast-Travel Bar */}
      <div className="bg-[#0a0a0a] text-background py-16 border-t border-white/5 z-20">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center justify-center gap-12 text-center md:text-left">
              <div className="flex items-center gap-4 text-accent">
                <div className="w-8 h-px bg-accent/30 hidden md:block" />
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Quick Discovery</span>
              </div>
              <div className="flex flex-wrap gap-x-12 gap-y-6 justify-center max-w-5xl">
                {Array.from(new Set(PRODUCTS.map(p => p.origin))).map((origin) => {
                  const representativeProduct = PRODUCTS.find(p => p.origin === origin);
                  return (
                    <button 
                      key={origin}
                      onClick={() => representativeProduct && handleMarkerClick(representativeProduct)}
                      className={cn(
                        "text-[10px] uppercase tracking-[0.3em] font-bold pb-2 border-b transition-all duration-700",
                        selectedLocation?.origin === origin ? 'border-accent text-accent' : 'border-transparent text-background/40 hover:text-background hover:border-accent/40'
                      )}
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
