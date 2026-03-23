
"use client";

import { useState, useMemo, useCallback } from 'react';
import { PRODUCTS } from '@/lib/data';
import { ArrowRight, X, Globe, Maximize2, Minimize2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { GoogleMap, useJsApiLoader, OverlayView } from '@react-google-maps/api';

// Real-world coordinates for the product origins
const ORIGIN_COORDS: Record<string, { lat: number; lng: number }> = {
  "Pushkar, Rajasthan": { lat: 26.4897, lng: 74.5511 },
  "Fes, Morocco": { lat: 34.0331, lng: -5.0003 },
  "Varanasi, India": { lat: 25.3176, lng: 82.9739 },
  "Kathmandu Valley, Nepal": { lat: 27.7172, lng: 85.3240 },
  "Oaxaca, Mexico": { lat: 17.0732, lng: -96.7266 },
  "Cusco, Peru": { lat: -13.5319, lng: -71.9675 },
};

const mapContainerStyle = {
  width: '100%',
  height: '100vh',
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: false,
  mapTypeId: 'hybrid', // Satellite view with labels
  styles: [
    {
      "elementType": "geometry",
      "stylers": [{ "color": "#1d2c4d" }]
    },
    {
      "elementType": "labels.text.fill",
      "stylers": [{ "color": "#8ec3b9" }]
    },
    {
      "elementType": "labels.text.stroke",
      "stylers": [{ "color": "#1a3646" }]
    }
  ]
};

const defaultCenter = { lat: 20, lng: 0 };

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<typeof PRODUCTS[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "", // User must provide this in .env
  });

  const onMapLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance);
  }, []);

  const handleMarkerClick = (product: typeof PRODUCTS[0]) => {
    setSelectedLocation(product);
    const coords = ORIGIN_COORDS[product.origin] || defaultCenter;
    if (map) {
      map.panTo(coords);
      // Cinematic zoom sequence
      map.setZoom(10);
    }
  };

  const handleClose = () => {
    setSelectedLocation(null);
    if (map) {
      map.setZoom(3);
      map.panTo(defaultCenter);
    }
  };

  const toggleZoom = () => {
    if (map) {
      const currentZoom = map.getZoom() || 3;
      map.setZoom(currentZoom > 5 ? 3 : 10);
    }
  };

  if (!isLoaded) {
    return (
      <div className="h-screen w-full bg-[#050505] flex items-center justify-center text-white">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-accent" />
          <p className="font-headline text-xl italic">Initiating Global Journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-[#050505] text-white flex flex-col overflow-hidden relative">
      {/* Editorial Header - Overlay Style */}
      <div className="absolute top-0 left-0 right-0 p-12 z-30 pointer-events-none">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl space-y-6 pointer-events-auto">
            <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold drop-shadow-md">The World of Nomadstyle</span>
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none drop-shadow-lg">Discoveries Map</h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl border-l border-accent/50 pl-8 italic backdrop-blur-[2px] bg-black/20 p-4 rounded-r-lg">
              Trace the origins of our collection across the globe. Use actual satellite imagery to explore the cultural landscapes that shape our unique finds.
            </p>
          </div>
        </div>
      </div>

      {/* Google Map Container */}
      <div className="flex-1 relative overflow-hidden bg-[#050505]">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={defaultCenter}
          zoom={3}
          onLoad={onMapLoad}
          options={mapOptions}
        >
          {PRODUCTS.map((product) => {
            const coords = ORIGIN_COORDS[product.origin];
            if (!coords) return null;

            return (
              <OverlayView
                key={product.id}
                position={coords}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              >
                <button
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700 group",
                    selectedLocation?.id === product.id ? 'scale-100' : 'hover:scale-125'
                  )}
                  onClick={() => handleMarkerClick(product)}
                  onMouseEnter={() => setHoveredId(product.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="relative flex items-center justify-center">
                    {/* The Sonar Pulse Marker - Large and Dynamic */}
                    <div className={cn(
                      "w-8 h-8 rounded-full border-4 border-white/90 transition-all duration-500",
                      selectedLocation?.id === product.id 
                        ? 'bg-accent shadow-[0_0_50px_rgba(153,51,51,1)]' 
                        : 'bg-white/40 backdrop-blur-md group-hover:bg-accent group-hover:border-accent'
                    )} />
                    
                    {/* Pulsing Rings */}
                    <div className={cn(
                      "absolute -inset-8 rounded-full animate-pulse border-2 border-accent/40 opacity-40 pointer-events-none",
                      (selectedLocation?.id === product.id || hoveredId === product.id) ? 'block' : 'hidden'
                    )} />
                    
                    {/* Hover Label */}
                    <span className={cn(
                      "absolute top-full mt-6 text-xs uppercase tracking-[0.3em] font-bold transition-all duration-500 bg-black/90 px-6 py-3 border border-white/20 backdrop-blur-md whitespace-nowrap rounded-none shadow-2xl z-50",
                      (selectedLocation?.id === product.id || hoveredId === product.id) 
                        ? 'opacity-100 translate-y-0 visible' 
                        : 'opacity-0 translate-y-4 invisible'
                    )}>
                      {product.origin}
                    </span>
                  </div>
                </button>
              </OverlayView>
            );
          })}
        </GoogleMap>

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
            onClick={toggleZoom}
            className="w-14 h-14 rounded-full bg-white/10 border-white/20 hover:bg-accent hover:border-accent text-white transition-all backdrop-blur-xl shadow-2xl"
          >
            <Maximize2 className="h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => map?.setMapTypeId(map?.getMapTypeId() === 'hybrid' ? 'roadmap' : 'hybrid')}
            className="w-14 h-14 rounded-full bg-white/10 border-white/20 hover:bg-accent hover:border-accent text-white transition-all backdrop-blur-xl shadow-2xl"
          >
            <Globe className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Region Fast-Travel Bar - Editorial Style */}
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
