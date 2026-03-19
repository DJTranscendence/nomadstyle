"use client";

import { useParams } from 'next/navigation';
import { PRODUCTS, ARTISANS, Product } from '@/lib/data';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Hammer, 
  History, 
  Layers, 
  Share2, 
  Heart, 
  Minus, 
  Plus, 
  Truck, 
  ShieldCheck, 
  RefreshCw,
  User,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { toast } from '@/hooks/use-toast';
import { ProductCard } from '@/components/shared/ProductCard';

export default function ProductPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const artisan = product?.artisanId ? ARTISANS.find(a => a.id === product.artisanId) : null;
  
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Recommendation logic: Find 3 similar products based on category
  const alternatives = useMemo(() => {
    if (!product) return [];
    
    // First, find products in the same category (excluding current)
    let similar = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
    
    // If we don't have 3, add products from other categories
    if (similar.length < 3) {
      const others = PRODUCTS.filter(p => p.category !== product.category && p.id !== product.id);
      similar = [...similar, ...others];
    }
    
    return similar.slice(0, 3);
  }, [product]);

  if (!product) return <div>Product not found</div>;

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your bag.`,
    });
  };

  return (
    <div className="pb-24 pt-8 md:pt-16">
      <div className="container mx-auto px-4 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-12">
          <ArrowLeft className="h-3 w-3" /> Back to Discoveries
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-32">
          {/* Images Section */}
          <div className="space-y-8">
            <div className="relative aspect-[4/5] bg-muted overflow-hidden group">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="relative aspect-[4/5] bg-muted overflow-hidden">
                <Image src={`https://picsum.photos/seed/detail${product.id}/800/1000`} alt="Detail view" fill className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-12 sticky top-28">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-accent font-bold">
                   <span>{product.category}</span>
                   {product.stock < 10 && (
                     <span className="text-destructive">Only {product.stock} available</span>
                   )}
                </div>
                {artisan && (
                  <Link 
                    href={`/artisan/${artisan.id}`}
                    className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-accent transition-colors"
                  >
                    <User className="h-3 w-3" />
                    By {artisan.name}
                  </Link>
                )}
              </div>
              
              <div className="space-y-2">
                <h1 className="font-headline text-4xl md:text-6xl text-primary">{product.name}</h1>
                <p className="text-2xl font-light text-muted-foreground">${product.price}</p>
              </div>

              <div className="flex flex-wrap gap-8 pt-4 pb-8 border-y border-border/50">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                     <MapPin className="h-5 w-5" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Origin</span>
                      <span className="text-sm font-medium">{product.origin}</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                     <Layers className="h-5 w-5" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Materials</span>
                      <span className="text-sm font-medium">{product.materials}</span>
                   </div>
                 </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="font-headline text-2xl italic text-primary/80">"{product.headline}"</h3>
                <div className="prose prose-stone max-w-none">
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {product.story}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6">
                   <div className="flex items-center border border-border h-14">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-full flex items-center justify-center hover:bg-muted transition-colors"><Minus className="h-4 w-4" /></button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-full flex items-center justify-center hover:bg-muted transition-colors"><Plus className="h-4 w-4" /></button>
                   </div>
                   <Button onClick={handleAddToCart} className="flex-1 h-14 rounded-none bg-primary text-white hover:bg-accent transition-all uppercase tracking-[0.2em] text-xs font-bold">
                     Add To Discovery Bag
                   </Button>
                   <Button variant="outline" size="icon" className="h-14 w-14 rounded-none border-border">
                     <Heart className="h-5 w-5" />
                   </Button>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Share this Story:</span>
                  <div className="flex gap-4">
                    <button className="hover:text-accent transition-colors"><Share2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>

              <Accordion type="single" collapsible className="w-full pt-8">
                <AccordionItem value="craft" className="border-border/50">
                  <AccordionTrigger className="uppercase tracking-widest text-xs font-bold hover:no-underline hover:text-accent">
                    Craft Method & Cultural Context
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                    <div className="space-y-4">
                       <div>
                         <h5 className="text-foreground font-medium mb-1">Technique</h5>
                         <p>{product.craftMethod}</p>
                       </div>
                       <div>
                         <h5 className="text-foreground font-medium mb-1">Heritage</h5>
                         <p>{product.culturalContext}</p>
                       </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="shipping" className="border-border/50">
                  <AccordionTrigger className="uppercase tracking-widest text-xs font-bold hover:no-underline hover:text-accent">
                    Shipping & Returns
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                    <div className="space-y-3">
                       <div className="flex items-start gap-3">
                          <Truck className="h-4 w-4 mt-0.5" />
                          <div>
                            <span className="text-foreground font-medium block">Complimentary Shipping</span>
                            <span>On all global discoveries over $200. Securely packed and trackable.</span>
                          </div>
                       </div>
                       <div className="flex items-start gap-3">
                          <RefreshCw className="h-4 w-4 mt-0.5" />
                          <div>
                            <span className="text-foreground font-medium block">30-Day Discovery Period</span>
                            <span>Return any piece in its original condition within 30 days.</span>
                          </div>
                       </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Recommendation Engine Section */}
        <section className="space-y-16 py-24 border-t border-border/50">
          <div className="bg-secondary/20 p-10 md:p-16 space-y-10 border-l-4 border-accent">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Provenance Note</span>
                  <h2 className="font-headline text-3xl md:text-4xl text-primary">Limited Small-Batch Production</h2>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl italic">
                  "As these are handmade and made in small batches subject to availability of the materials, this product may not be available. If it is not, would you rather cancel the order (and be charged nothing) or would you accept one of these alternatives?"
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="outline" className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold border-muted-foreground/30 hover:border-accent hover:text-accent transition-all">
                    Cancel if unavailable
                  </Button>
                  <Button className="rounded-none h-12 px-8 bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold">
                    Continue with discovery
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/50 pb-8">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">Similar Discoveries</span>
                <h2 className="font-headline text-4xl md:text-5xl">Curated Alternatives</h2>
              </div>
              <p className="text-muted-foreground max-w-xs text-sm italic">
                Handpicked objects sharing similar cultural roots and material integrity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {alternatives.map((alt) => (
                <ProductCard key={alt.id} product={alt} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": [product.image],
            "description": product.story,
            "sku": product.id,
            "brand": {
              "@type": "Brand",
              "name": "Nomadstyle"
            },
            "offers": {
              "@type": "Offer",
              "url": `https://nomadstyle.com/product/${product.slug}`,
              "priceCurrency": "USD",
              "price": product.price,
              "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            }
          }),
        }}
      />
    </div>
  );
}
