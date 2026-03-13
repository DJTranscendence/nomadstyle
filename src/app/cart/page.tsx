
"use client";

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-8">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="font-headline text-4xl mb-4">Your Bag is Empty</h1>
        <p className="text-muted-foreground mb-12 max-w-md">Your cultural discovery journey begins when you add your first item to the bag.</p>
        <Link href="/">
          <Button className="rounded-none h-14 px-12 bg-primary hover:bg-accent transition-all uppercase tracking-[0.2em] text-xs font-bold">
            Start Exploring
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-12">
          <ArrowLeft className="h-3 w-3" /> Continue Discovering
        </Link>
        
        <h1 className="font-headline text-4xl md:text-6xl mb-16">Discovery Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-12">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col md:flex-row gap-8 pb-12 border-b border-border/50 group">
                <div className="relative aspect-[4/5] w-full md:w-48 bg-muted overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex-grow flex flex-col justify-between py-2">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-widest text-accent font-bold">{item.origin}</span>
                        <h2 className="font-headline text-2xl lg:text-3xl">{item.name}</h2>
                      </div>
                      <p className="text-xl font-light">${item.price}</p>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2 max-w-xl italic">
                      "{item.headline}"
                    </p>
                    <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
                      <span>Category: {item.category}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>Quantity: {item.quantity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-destructive hover:opacity-80 transition-opacity mt-8"
                  >
                    <Trash2 className="h-3 w-3" /> Remove Discovery
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-secondary/20 p-8 space-y-8">
              <h3 className="font-headline text-2xl">Summary</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center text-muted-foreground">
                  <span className="uppercase tracking-widest text-[10px] font-bold">Subtotal ({totalItems} items)</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between items-center text-muted-foreground">
                  <span className="uppercase tracking-widest text-[10px] font-bold">Estimated Shipping</span>
                  <span className="italic">Complimentary</span>
                </div>
                <div className="pt-4 border-t border-border/50 flex justify-between items-center text-foreground font-bold">
                  <span className="uppercase tracking-[0.2em] text-xs">Total</span>
                  <span className="text-2xl">${totalPrice}</span>
                </div>
              </div>
              <Button className="w-full h-14 rounded-none bg-primary hover:bg-accent transition-all uppercase tracking-[0.2em] text-xs font-bold">
                Proceed to Secure Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="space-y-4 pt-4">
                <p className="text-[10px] text-muted-foreground italic text-center leading-relaxed">
                  Every purchase supports artisan communities and helps preserve ancient craft traditions worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
