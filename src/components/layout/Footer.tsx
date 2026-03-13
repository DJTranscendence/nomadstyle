
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, MapPin, PlusCircle, Move } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-8 h-8 flex-shrink-0">
                <Image 
                  src="https://firebasestorage.googleapis.com/v0/b/studio-7133648095-40801.firebasestorage.app/o/Nomadstyle%20Logo.png?alt=media&token=52e0ce25-0c35-4830-a26d-685536fe59f0"
                  alt="NOMADSTYLE Logo"
                  width={32}
                  height={32}
                  className="object-contain brightness-0 invert"
                />
              </div>
              <span className="font-headline text-3xl tracking-tighter text-background uppercase">NOMADSTYLE</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              A curated collection of handmade objects and rare finds discovered across the world. Each piece carries a story, cultural origin, and sense of discovery.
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
              <li><Link href="/category/limited-editions" className="hover:text-background transition-colors">Limited Editions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-lg mb-6 text-background/90 uppercase tracking-widest text-sm">Curator Tools</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="/admin/branding" className="hover:text-accent transition-colors flex items-center gap-2">
                <Move className="h-3 w-3" /> Identity Designer
              </Link></li>
              <li><Link href="/admin/create" className="hover:text-accent transition-colors flex items-center gap-2">
                <PlusCircle className="h-3 w-3" /> Create Listing
              </Link></li>
              <li><Link href="/map" className="hover:text-background transition-colors">Discoveries Map</Link></li>
              <li><Link href="/journal" className="hover:text-background transition-colors">Artisan Stories</Link></li>
              <li><Link href="/about" className="hover:text-background transition-colors">Our Philosophy</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-lg text-background/90 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-muted-foreground text-sm">
              Join our discovery list for early access to limited releases and artisan spotlights.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="email@example.com" 
                className="bg-transparent border-background/20 text-background placeholder:text-background/40 h-12 rounded-none focus-visible:ring-accent"
              />
              <Button className="h-12 bg-accent hover:bg-accent/90 text-white rounded-none border-none px-6">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} NOMADSTYLE. Objects With Stories.
          </p>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
             <Link href="#" className="hover:text-background">Privacy Policy</Link>
             <Link href="#" className="hover:text-background">Terms of Service</Link>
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
