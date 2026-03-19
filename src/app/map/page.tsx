
"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS } from '@/lib/data';
import { MapPin, ArrowRight, X, Globe, Maximize2, Minimize2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Refined coordinate mapping for a standard world projection
// These are percentages: { top: vertical (0=North, 100=South), left: horizontal (0=West, 100=East) }
const ORIGIN_COORDS: Record<string, { top: number; left: number }> = {
  "Pushkar, Rajasthan": { top: 46, left: 70 },
  "Fes, Morocco": { top: 40, left: 48 },
  "Varanasi, India": { top: 48, left: 72 },
  "Kathmandu Valley, Nepal": { top: 44, left: 74 },
  "Oaxaca, Mexico": { top: 52, left: 22 },
  "Cusco, Peru": { top: 68, left: 28 },
};

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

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

  const getMapStyle = () => {
    if (!isZoomed || !selectedLocation) {
      return {
        transform: 'scale(1) translate(0, 0)',
      };
    }

    const coords = ORIGIN_COORDS[selectedLocation.origin] || { top: 50, left: 50 };
    // Center logic: Calculate shift to bring the coordinate to center (50, 50)
    const translateX = (50 - coords.left) * 0.8; // Dampened factor for scale
    const translateY = (50 - coords.top) * 0.8;
    
    return {
      transform: `scale(3.5) translate(${translateX}%, ${translateY}%)`,
    };
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col overflow-hidden">
      {/* Editorial Header */}
      <div className="container mx-auto px-4 md:px-8 pt-12 pb-8 z-30 pointer-events-none relative">
        <div className="max-w-3xl space-y-6 pointer-events-auto">
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The World of Nomadstyle</span>
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">Discoveries Map</h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl border-l border-accent/30 pl-8 italic">
            Trace the origins of our collection. Select a discovery to journey into the cultural landscape where it was born.
          </p>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="flex-1 relative overflow-hidden bg-[#050505]">
        {/* World Map Background Container */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-[2000ms] cubic-bezier(0.33, 1, 0.68, 1)"
          style={getMapStyle()}
        >
          <div className="relative w-[2000px] aspect-[2/1] transition-opacity duration-1000">
            {/* High-fidelity topographical/satellite map image */}
            <Image 
              src="https://picsum.photos/seed/world-sat/2400/1200"
              alt="World Topographical Map"
              fill
              className="object-cover brightness-[0.5] contrast-[1.1] saturate-[0.8]"
              priority
              data-ai-hint="satellite map"
            />
            
            {/* Grid Overlay for technical feel */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            
            {/* Markers */}
            <div className="absolute inset-0">
              {mapMarkers.map((product) => (
                <button
                  key={product.id}
                  className={cn(
                    "absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700",
                    selectedLocation?.id === product.id ? 'scale-100' : 'hover:scale-110'
                  )}
                  style={{ top: `${product.coords.top}%`, left: `${product.coords.left}%` }}
                  onClick={() => handleMarkerClick(product)}
                >
                  <div className="relative flex items-center justify-center">
                    <div className={cn(
                      "w-4 h-4 rounded-full border border-white/50 transition-all duration-500",
                      selectedLocation?.id === product.id 
                        ? 'bg-accent shadow-[0_0_20px_rgba(153,51,51,1)]' 
                        : 'bg-white/20 backdrop-blur-sm group-hover:bg-accent'
                    )} />
                    <div className={cn(
                      "absolute -inset-3 rounded-full animate-ping opacity-20 pointer-events-none",
                      selectedLocation?.id === product.id ? 'bg-accent block' : 'hidden'
                    )} />
                    
                    {/* Tiny label that appears when zoomed out or hovered */}
                    {!isZoomed && (
                      <span className="absolute top-full mt-2 text-[8px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/60 px-2 py-1">
                        {product.origin}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Discovery Detail Panel */}
        {selectedLocation && (
          <div className="absolute bottom-8 left-4 right-4 md:left-auto md:right-12 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-40 w-full max-w-xl animate-in fade-in slide-in-from-right-12 duration-1000">
            <Card className="bg-[#141312] text-white border-none rounded-none shadow-[0_40px_80px_-15px_rgba(0,0,0,0.9)] relative overflow-hidden group">
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 z-50 bg-black/50 backdrop-blur-md text-white hover:text-accent transition-all p-2 rounded-full border border-white/10"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="flex flex-col md:flex-row">
                <div className="relative h-64 md:h-auto md:w-1/2 overflow-hidden">
                  <Image 
                    src={selectedLocation.image} 
                    alt={selectedLocation.name} 
                    fill 
                    className="object-cover transition-transform duration-[5000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent md:hidden" />
                </div>
                
                <CardContent className="p-8 md:p-10 md:w-1/2 flex flex-col justify-center space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold block">{selectedLocation.origin}</span>
                    <h3 className="font-headline text-3xl leading-tight">{selectedLocation.name}</h3>
                  </div>
                  
                  <p className="text-white/60 text-sm leading-relaxed italic border-l border-accent/30 pl-6">
                    "{selectedLocation.story.substring(0, 150)}..."
                  </p>
                  
                  <div className="pt-4">
                    <Link href={`/product/${selectedLocation.slug}`}>
                      <Button className="w-full h-12 rounded-none bg-primary hover:bg-accent text-white transition-all uppercase tracking-[0.3em] text-[10px] font-bold gap-3 group/btn">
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
      <div className="bg-[#050505] text-white py-12 border-t border-white/5 z-20">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              <div className="flex items-center gap-4 text-accent/60">
                <div className="w-8 h-px bg-accent/30 hidden md:block" />
                <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Quick Discovery</span>
              </div>
              <div className="flex flex-wrap gap-x-10 gap-y-4 justify-center max-w-5xl">
                {Array.from(new Set(PRODUCTS.map(p => p.origin))).map((origin) => {
                  const representativeProduct = PRODUCTS.find(p => p.origin === origin);
                  return (representativeProduct && 
                    <button 
                      key={origin}
                      onClick={() => handleMarkerClick(representativeProduct)}
                      className={cn(
                        "text-[10px] uppercase tracking-[0.3em] font-bold pb-1 border-b-2 transition-all duration-500",
                        selectedLocation?.origin === origin ? 'border-accent text-accent' : 'border-transparent text-white/40 hover:text-white hover:border-white/20'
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
