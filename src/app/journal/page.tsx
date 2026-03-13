
"use client";

import { BLOG_POSTS } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function JournalPage() {
  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="flex flex-col gap-8 max-w-2xl">
            <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back to Discoveries
            </Link>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold block">The Journal</span>
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-none">Artisan Stories</h1>
            </div>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-sm border-l border-accent/20 pl-8">
            An editorial exploration of global craftsmanship, ancient traditions, and the cultural landscapes that shape our unique finds.
          </p>
        </div>

        <div className="space-y-32">
          {BLOG_POSTS.map((post, index) => (
            <div key={post.id} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={`lg:col-span-7 ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <Link href={`/journal/${post.slug}`} className="group block relative aspect-[16/9] overflow-hidden bg-muted">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </Link>
              </div>
              <div className={`lg:col-span-5 space-y-8 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-accent font-bold">
                    <span>{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-muted-foreground">{post.date}</span>
                  </div>
                  <h2 className="font-headline text-4xl md:text-5xl leading-tight hover:text-accent transition-colors">
                    <Link href={`/journal/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed italic">
                    {post.excerpt}
                  </p>
                </div>
                <Link href={`/journal/${post.slug}`} className="group inline-flex items-center gap-4 text-xs uppercase tracking-widest font-bold pb-2 border-b border-foreground/20 hover:border-accent hover:text-accent transition-all">
                  Read Full Editorial
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 pt-24 border-t border-border/50 text-center space-y-8">
           <h3 className="font-headline text-3xl md:text-4xl italic text-primary/60">"Culture is the silent language of craftsmanship."</h3>
           <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-bold">The Nomadstyle Collective</p>
        </div>
      </div>
    </div>
  );
}
