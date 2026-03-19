"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Instagram, Facebook, MapPin, PlusCircle, Move, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFirestore } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { toast } from '@/hooks/use-toast';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const firestore = useFirestore();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast({ variant: "destructive", title: "Invalid Email", description: "Please enter a valid email address." });
      return;
    }

    setIsSubscribing(true);
    const subsRef = collection(firestore, 'newsletter_subscriptions');
    
    addDocumentNonBlocking(subsRef, {
      email,
      subscribedAt: serverTimestamp(),
    }).then(() => {
      setIsSubscribed(true);
      setEmail('');
      toast({ title: "Welcome to the Collective", description: "You are now on our discovery list." });
    }).finally(() => {
      setIsSubscribing(false);
    });
  };

  return (
    <footer className="bg-foreground text-background pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-8 h-8 flex-shrink-0">
                <Image 
                  src="https://firebasestorage.googleapis.com/v0/b/studio-7133648095-40801.firebasestorage.app/o/Nomadstyle%20Logo.png?alt=media&token=52e0ce25-0c35-4830-a26d-685536fe59f0"
                  alt="Nomadstyle Logo"
                  width={32}
                  height={32}
                  className="object-contain brightness-0 invert"
                />
              </div>
              <span className="font-headline text-3xl tracking-tighter text-background">Nomadstyle</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              A curated collection of handmade objects and rare finds created and discovered across the world. Each piece carries a story, cultural origin, and sense of discovery.
            </p>
            <div className="flex items-center gap-4 text-background/60">
              <Link href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></Link>
            </div>
          </div>

          <div>
            <h4 className="font-headline text-lg mb-6 text-background/90 uppercase tracking-widest text-sm">Shop</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="/category/jewellery" className="hover:text-background transition-colors">Jewellery</Link></li>
              <li><Link href="/category/bags" className="hover:text-background transition-colors">Bags</Link></li>
              <li><Link href="/category/accessories" className="hover:text-background transition-colors">Accessories</Link></li>
              <li><Link href="/category/rare-finds" className="hover:text-background transition-colors">Rare Finds</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-lg mb-6 text-background/90 uppercase tracking-widest text-sm">Curator Tools</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="/admin/newsletter" className="hover:text-accent transition-colors flex items-center gap-2">
                <PlusCircle className="h-3 w-3" /> Newsletter Manager
              </Link></li>
              <li><Link href="/admin/branding" className="hover:text-accent transition-colors flex items-center gap-2">
                <Move className="h-3 w-3" /> Identity Designer
              </Link></li>
              <li><Link href="/admin/create" className="hover:text-accent transition-colors flex items-center gap-2">
                <PlusCircle className="h-3 w-3" /> Create Listing
              </Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-lg text-background/90 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-muted-foreground text-sm">
              Join our discovery list for early access to limited releases and artisan spotlights.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com" 
                disabled={isSubscribed}
                className="bg-transparent border-background/20 text-background placeholder:text-background/40 h-12 rounded-none focus-visible:ring-accent"
              />
              <Button 
                type="submit"
                disabled={isSubscribing || isSubscribed}
                className="h-12 bg-accent hover:bg-accent/90 text-white rounded-none border-none px-6 min-w-[80px]"
              >
                {isSubscribing ? <Loader2 className="animate-spin h-4 w-4" /> : isSubscribed ? <Check className="h-4 w-4" /> : "Join"}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} Nomadstyle. Objects With Stories.
          </p>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
             <Link href="#" className="hover:text-background">Privacy Policy</Link>
             <div className="flex items-center gap-2 border-l border-background/10 pl-4">
                <MapPin className="h-3 w-3" />
                <span>Global Discovery Platform</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
