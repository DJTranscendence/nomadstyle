import { Hero } from '@/components/home/Hero';
import { ProductCard } from '@/components/shared/ProductCard';
import { PRODUCTS, BLOG_POSTS } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 6);
  const rareFinds = PRODUCTS.filter(p => p.isRare || p.isLimited).slice(0, 2);

  return (
    <div className="space-y-24 md:space-y-40 pb-24">
      <Hero />

      {/* Featured Collection */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The Curation</span>
            <h2 className="font-headline text-4xl md:text-6xl leading-tight">Featured Objects</h2>
            <p className="text-muted-foreground leading-relaxed">
              A meticulously curated selection of handcrafted items, each chosen for its exceptional craftsmanship and unique cultural narrative.
            </p>
          </div>
          <Link href="/shop" className="group flex items-center gap-2 text-sm uppercase tracking-widest font-bold pb-2 border-b border-foreground/20">
            View All Objects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* One Of A Kind Section */}
      <section className="bg-secondary/30 py-24 md:py-40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden bg-muted">
              <Image 
                src="https://picsum.photos/seed/rare2/1000/1200" 
                alt="One of a Kind" 
                fill 
                className="object-cover"
                data-ai-hint="artisan object"
              />
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full border border-background/20 flex items-center justify-center text-background text-[10px] uppercase tracking-widest text-center leading-tight bg-black/20 backdrop-blur-sm">
                Only One <br /> Exists
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">Unrepeatable Discovery</span>
                <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl leading-tight">Rare & Ancient Finds</h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  Beyond our seasonal collections lie the rarities—objects with deep provenance, found in the hidden corners of the world's most ancient markets.
                </p>
              </div>
              <ul className="space-y-8 divide-y divide-foreground/10">
                {rareFinds.map((p) => (
                  <li key={p.id} className="pt-8">
                    <Link href={`/product/${p.slug}`} className="group flex items-center justify-between hover:text-accent transition-colors">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-widest opacity-60">{p.origin}</span>
                        <h4 className="font-headline text-2xl">{p.name}</h4>
                      </div>
                      <ArrowRight className="h-6 w-6 opacity-40 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                 <Link href="/category/rare-finds">
                    <Button variant="outline" className="rounded-none border-foreground h-12 px-10 text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
                      Explore All Rare Finds
                    </Button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Stories */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The Journal</span>
          <h2 className="font-headline text-4xl md:text-6xl">Artisan Stories</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link key={post.id} href={`/journal/${post.slug}`} className="group space-y-6 block">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="artisan hands"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span>{post.date}</span>
                </div>
                <h3 className="font-headline text-3xl group-hover:text-accent transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="pt-2 text-xs uppercase tracking-widest font-bold border-b border-foreground/10 inline-block group-hover:border-accent group-hover:text-accent transition-all">
                  Read Story
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Map Teaser */}
      <section className="bg-foreground text-background py-32 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-12">
           <div className="space-y-4">
             <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">Global Origins</span>
             <h2 className="font-headline text-4xl md:text-7xl">Map of Discoveries</h2>
             <p className="text-background/60 max-w-2xl mx-auto text-lg">
               Explore the world through the objects we find. From the high Andes to the desert plains of Rajasthan.
             </p>
           </div>
           <div>
             <Link href="/map">
               <Button className="bg-background text-foreground hover:bg-accent hover:text-white rounded-none h-14 px-12 text-sm uppercase tracking-[0.3em]">
                 <MapPin className="mr-2 h-4 w-4" /> Open World Map
               </Button>
             </Link>
           </div>
        </div>
        {/* Abstract map lines in background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
             <path d="M0,500 C200,400 300,600 500,500 S800,400 1000,500" stroke="white" strokeWidth="1" fill="none" />
             <path d="M0,300 C200,200 400,400 600,300 S900,200 1000,300" stroke="white" strokeWidth="1" fill="none" />
             <circle cx="200" cy="400" r="5" fill="white" />
             <circle cx="500" cy="500" r="5" fill="white" />
             <circle cx="800" cy="400" r="5" fill="white" />
           </svg>
        </div>
      </section>

      {/* Social Proof */}
      <section className="container mx-auto px-4 md:px-8 text-center py-12">
        <p className="font-headline text-2xl md:text-3xl italic text-primary/60 max-w-4xl mx-auto leading-relaxed">
          "A stunning hybrid of a high-end design journal and a world-class concept store. Nomadstyle represents the future of conscious global commerce."
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.4em] text-muted-foreground">The Design Collective</p>
      </section>
    </div>
  );
}
