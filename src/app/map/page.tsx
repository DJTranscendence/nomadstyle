
"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS } from '@/lib/data';
import { MapPin, ArrowRight, X, Globe, Maximize2, Minimize2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import placeholderData from '@/app/lib/placeholder-images.json';

// Coordinate mapping refined for standard Equirectangular projection
const ORIGIN_COORDS: Record<string, { top: number; left: number }> = {
  "Pushkar, Rajasthan": { top: 35.2, left: 70.7 },
  "Fes, Morocco": { top: 31.1, left: 48.6 },
  "Varanasi, India": { top: 35.9, left: 73.0 },
  "Kathmandu Valley, Nepal": { top: 34.6, left: 73.6 },
  "Oaxaca, Mexico": { top: 40.5, left: 23.1 },
  "Cusco, Peru": { top: 57.5, left: 30.0 },
};

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const mapImage = placeholderData.placeholderImages.find(img => img.id === 'world-map-high-res')?.imageUrl || "";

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
    // Multi-stage translation to bring markers to comfortable focal point
    const translateX = (50 - coords.left) * 0.8;
    const translateY = (50 - coords.top) * 0.8;
    
    return {
      transform: `scale(4.5) translate(${translateX}%, ${translateY}%)`,
    };
  };

  return (
    <div className="h-screen w-full bg-[#050505] text-white flex flex-col overflow-hidden relative">
      {/* Editorial Header - Overlay Style */}
      <div className="absolute top-0 left-0 right-0 p-12 z-30 pointer-events-none">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-6 pointer-events-auto">
            <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold drop-shadow-md">The World of Nomadstyle</span>
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none drop-shadow-lg">Discoveries Map</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl border-l border-accent/50 pl-8 italic backdrop-blur-[2px] bg-black/5 p-4 rounded-r-lg">
              Trace the origins of our collection on a vivid global landscape. Hover over a marker to see its origin, and select to journey into its cultural landscape.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map Canvas - Full Frame */}
      <div className="flex-1 relative overflow-hidden bg-[#050505] cursor-grab active:cursor-grabbing">
        {/* World Map Background Container */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-[2500ms] ease-in-out"
          style={getMapStyle()}
        >
          <div className="relative w-[3200px] h-[1600px] aspect-[2/1]">
            <Image 
              src={mapImage}
              alt="World Topographical Map"
              fill
              className="object-cover brightness-[0.8] contrast-[1.1] saturate-[1.1]"
              priority
              data-ai-hint="vivid world map"
            />
            
            {/* Grid Overlay for technical feel */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            
            {/* High-fidelity Markers */}
            <div className="absolute inset-0">
              {mapMarkers.map((product) => (
                <button
                  key={product.id}
                  className={cn(
                    "absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 group",
                    selectedLocation?.id === product.id ? 'scale-100' : 'hover:scale-125'
                  )}
                  style={{ top: `${product.coords.top}%`, left: `${product.coords.left}%` }}
                  onClick={() => handleMarkerClick(product)}
                  onMouseEnter={() => setHoveredId(product.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="relative flex items-center justify-center">
                    {/* The Sonar Pulse - Larger Core */}
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 border-white/90 transition-all duration-500",
                      selectedLocation?.id === product.id 
                        ? 'bg-accent shadow-[0_0_35px_rgba(153,51,51,1)]' 
                        : 'bg-white/60 backdrop-blur-md group-hover:bg-accent group-hover:border-accent'
                    )} />
                    
                    {/* Animated Pulse Rings */}
                    <div className={cn(
                      "absolute -inset-6 rounded-full animate-pulse border-2 border-accent/40 opacity-40 pointer-events-none",
                      (selectedLocation?.id === product.id || hoveredId === product.id) ? 'block' : 'hidden'
                    )} />
                    
                    {/* Floating Label - Show on hover or selection */}
                    <span className={cn(
                      "absolute top-full mt-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-500 bg-black/90 px-4 py-2 border border-white/20 backdrop-blur-md whitespace-nowrap rounded-sm shadow-2xl",
                      (selectedLocation?.id === product.id || hoveredId === product.id) 
                        ? 'opacity-100 translate-y-0 visible' 
                        : 'opacity-0 translate-y-2 invisible'
                    )}>
                      {product.origin}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Discovery Detail Panel */}
        {selectedLocation && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 md:left-auto md:right-16 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 z-40 w-[90%] max-w-2xl animate-in fade-in slide-in-from-bottom-8 md:slide-in-from-right-16 duration-1000">
            <Card className="bg-[#141312]/95 backdrop-blur-lg text-white border-none rounded-none shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative overflow-hidden group border border-white/5">
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 z-50 bg-black/50 backdrop-blur-md text-white hover:text-accent transition-all p-3 rounded-full border border-white/10"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="flex flex-col md:flex-row h-full">
                <div className="relative h-72 md:h-auto md:w-1/2 overflow-hidden">
                  <Image 
                    src={selectedLocation.image} 
                    alt={selectedLocation.name} 
                    fill 
                    className="object-cover transition-transform duration-[8000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent md:hidden" />
                </div>
                
                <CardContent className="p-10 md:p-14 md:w-1/2 flex flex-col justify-center space-y-8">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.5em] text-accent font-bold block">{selectedLocation.origin}</span>
                    <h3 className="font-headline text-4xl leading-tight">{selectedLocation.name}</h3>
                  </div>
                  
                  <p className="text-white/70 text-lg leading-relaxed italic border-l-2 border-accent/40 pl-8">
                    "{selectedLocation.story.substring(0, 180)}..."
                  </p>
                  
                  <div className="pt-6">
                    <Link href={`/product/${selectedLocation.slug}`}>
                      <Button className="w-full h-16 rounded-none bg-primary hover:bg-accent text-white transition-all uppercase tracking-[0.4em] text-xs font-bold gap-4 group/btn">
                        Enter This Story 
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Map Controls */}
        <div className="absolute bottom-16 left-12 z-30 flex flex-col gap-6">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setIsZoomed(!isZoomed)}
            className="w-14 h-14 rounded-full bg-white/10 border-white/20 hover:bg-accent hover:border-accent text-white transition-all backdrop-blur-xl shadow-2xl"
          >
            {isZoomed ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="w-14 h-14 rounded-full bg-white/10 border-white/20 hover:bg-accent hover:border-accent text-white transition-all backdrop-blur-xl shadow-2xl"
          >
            <Globe className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Region Fast-Travel Bar - Floating Editorial Style */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent text-white py-16 z-20">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row items-center justify-center gap-16">
              <div className="flex items-center gap-6 text-accent/80">
                <div className="w-12 h-px bg-accent/40 hidden md:block" />
                <span className="text-[10px] uppercase tracking-[0.6em] font-bold">Quick Discovery</span>
              </div>
              <div className="flex flex-wrap gap-x-12 gap-y-6 justify-center max-w-6xl">
                {Array.from(new Set(PRODUCTS.map(p => p.origin))).map((origin) => {
                  const representativeProduct = PRODUCTS.find(p => p.origin === origin);
                  return (representativeProduct && 
                    <button 
                      key={origin}
                      onClick={() => handleMarkerClick(representativeProduct)}
                      className={cn(
                        "text-[10px] uppercase tracking-[0.4em] font-bold pb-2 border-b-2 transition-all duration-500",
                        selectedLocation?.origin === origin ? 'border-accent text-accent' : 'border-transparent text-white/50 hover:text-white hover:border-white/30'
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
