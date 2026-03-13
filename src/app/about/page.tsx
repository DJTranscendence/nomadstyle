
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Globe, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  const pillars = [
    {
      icon: Globe,
      title: "Global Curation",
      desc: "We travel to remote corners of the world to find objects that carry true cultural weight and historical provenance."
    },
    {
      icon: Heart,
      title: "Artisan Support",
      desc: "Every piece we sell ensures fair compensation and sustainable livelihoods for the craftsmen and women who created them."
    },
    {
      icon: ShieldCheck,
      title: "Unwavering Quality",
      desc: "Our selection process is rigorous, focusing on material integrity and traditional techniques that stand the test of time."
    },
    {
      icon: Sparkles,
      title: "Story First",
      desc: "We believe an object is more than its material; it is a repository of stories, traditions, and human connection."
    }
  ];

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto space-y-32">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="flex flex-col gap-12">
              <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
                <ArrowLeft className="h-3 w-3" /> Back to Home
              </Link>
              <div className="space-y-8">
                <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold block">Our Philosophy</span>
                <h1 className="font-headline text-5xl md:text-7xl leading-none">Objects <br /> With Stories</h1>
                <p className="text-muted-foreground text-xl leading-relaxed">
                  Nomadstyle was born from a singular passion: the discovery of the unrepeatable. We are more than an e-commerce platform; we are a curated journey through human creativity.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that in a world of mass production, there is an essential need for objects that bear the mark of the hand—pieces that tell us who we are and where we've been.
                </p>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden bg-muted">
              <Image 
                src="https://picsum.photos/seed/about1/1000/1000" 
                alt="About Nomadstyle" 
                fill 
                className="object-cover"
              />
            </div>
          </section>

          <section className="space-y-16">
            <div className="text-center space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">The Pillars</span>
              <h2 className="font-headline text-4xl md:text-6xl">What We Stand For</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {pillars.map((pillar, i) => (
                <div key={i} className="space-y-6 group">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <pillar.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-headline text-2xl">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary/20 p-12 md:p-24 text-center space-y-8">
             <h2 className="font-headline text-4xl md:text-6xl italic text-primary/80">"Discovery is the antidote to the ordinary."</h2>
             <div className="max-w-2xl mx-auto space-y-6">
               <p className="text-muted-foreground">
                 Join us as we continue to traverse the globe, seeking out the rare, the beautiful, and the culturally profound.
               </p>
               <Link href="/auth" className="inline-block">
                 <Button className="rounded-none h-14 px-12 bg-primary hover:bg-accent transition-all uppercase tracking-[0.2em] text-xs font-bold">
                   Join Our Collective
                 </Button>
               </Link>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
