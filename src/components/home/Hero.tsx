import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/nomad1/1920/1080"
          alt="Nomadstyle Discovery"
          fill
          className="object-cover scale-110 animate-slow-zoom"
          priority
          data-ai-hint="cinematic desert"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="font-headline text-5xl md:text-8xl lg:text-9xl leading-tight tracking-tight">
            Objects With <br className="hidden md:block" /> Stories
          </h1>
          <p className="font-body text-lg md:text-2xl font-light tracking-widest uppercase max-w-2xl mx-auto opacity-90">
            Handmade jewellery, bags and rare finds created and discovered across the world.
          </p>
          <div className="pt-8">
            <Link href="/category/rare-finds">
              <Button className="bg-white text-black hover:bg-accent hover:text-white transition-all duration-500 rounded-none h-14 px-12 text-sm uppercase tracking-[0.3em]">
                Discover The Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
         <span className="text-[10px] uppercase tracking-[0.4em] text-white/60">Scroll to Explore</span>
         <div className="w-px h-12 bg-white/30" />
      </div>
    </section>
  );
};
