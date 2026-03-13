
"use client";

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Search, Menu, Home, User as UserIcon, LogOut, PlusCircle, Move } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { toast } from '@/hooks/use-toast';

export const Header = () => {
  const { totalItems } = useCart();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Real-time branding settings
  const brandingRef = useMemoFirebase(() => doc(firestore, 'settings', 'branding'), [firestore]);
  const { data: branding } = useDoc(brandingRef);

  const brandStyle = {
    letterSpacing: branding?.brandLetterSpacing !== undefined ? `${branding.brandLetterSpacing}em` : '-0.02em',
    marginTop: branding?.brandTopOffset !== undefined ? `${branding.brandTopOffset}px` : '0px',
  };

  const taglineStyle = {
    letterSpacing: branding?.taglineLetterSpacing !== undefined ? `${branding.taglineLetterSpacing}em` : '0.55em',
    marginTop: branding?.taglineTopOffset !== undefined ? `${branding.taglineTopOffset}px` : '-4px',
  };

  const logoContainerStyle = {
    transform: `translate(${branding?.headerLeftOffset !== undefined ? branding.headerLeftOffset : -80}px, ${branding?.headerTopOffset !== undefined ? branding.headerTopOffset : 0}px)`,
    gap: branding?.logoTextGap !== undefined ? `${branding.logoTextGap}px` : '6px',
  };

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Jewellery', href: '/category/jewellery' },
    { name: 'Bags', href: '/category/bags' },
    { name: 'Accessories', href: '/category/accessories' },
    { name: 'Rare Finds', href: '/category/rare-finds' },
    { name: 'Artisan Stories', href: '/journal' },
    { name: 'Discoveries Map', href: '/map' },
  ];

  const handleSignOut = () => {
    signOut(auth).then(() => {
      toast({
        title: "Signed Out",
        description: "Until your next discovery.",
      });
      setIsMobileMenuOpen(false);
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div className="flex-1 hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-8">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase text-foreground hover:text-accent transition-colors flex items-center gap-2"
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center group relative transition-all duration-300" style={logoContainerStyle}>
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image 
                src="https://firebasestorage.googleapis.com/v0/b/studio-7133648095-40801.firebasestorage.app/o/Nomadstyle%20Logo.png?alt=media&token=52e0ce25-0c35-4830-a26d-685536fe59f0"
                alt="Nomadstyle Logo"
                width={40}
                height={40}
                className="object-contain transition-transform duration-500 group-hover:scale-110"
                priority
              />
            </div>
            <div className="flex flex-col items-start">
              <span 
                className="font-headline text-3xl tracking-tighter text-primary leading-none"
                style={brandStyle}
              >
                Nomadstyle
              </span>
              <span 
                className="text-[10px] uppercase text-muted-foreground leading-none"
                style={taglineStyle}
              >
                Objects With Stories
              </span>
            </div>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-end gap-4 md:gap-6">
          <nav className="hidden lg:flex items-center gap-8 mr-8">
             {navLinks.slice(4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase text-foreground hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-transparent hover:text-accent">
              <Search className="h-5 w-5" />
            </Button>
            
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-transparent hover:text-accent">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {!isUserLoading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                      <Avatar className="h-10 w-10 rounded-none border border-border/50">
                        <AvatarFallback className="bg-primary/5 text-primary text-xs font-bold uppercase">
                          {user.email?.charAt(0) || <UserIcon className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 rounded-none border-border" align="end" forceMount>
                    <DropdownMenuLabel className="font-headline text-lg italic">
                      My Discovery
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-border/30" />
                    <DropdownMenuItem asChild className="uppercase tracking-widest text-[10px] font-bold cursor-pointer text-accent">
                      <Link href="/admin/create" className="flex items-center gap-2">
                        <PlusCircle className="h-3 w-3" /> Create New Listing
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="uppercase tracking-widest text-[10px] font-bold cursor-pointer">
                      <Link href="/admin/branding" className="flex items-center gap-2">
                        <Move className="h-3 w-3" /> Brand Identity Tool
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="uppercase tracking-widest text-[10px] font-bold cursor-pointer">
                      <Link href="/profile">Profile Settings</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-border/30" />
                    <DropdownMenuItem 
                      onClick={handleSignOut}
                      className="uppercase tracking-widest text-[10px] font-bold text-accent cursor-pointer flex items-center gap-2"
                    >
                      <LogOut className="h-3 w-3" /> Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/auth">
                  <Button variant="ghost" size="icon" className="text-foreground hover:bg-transparent hover:text-accent">
                    <UserIcon className="h-5 w-5" />
                  </Button>
                </Link>
              )
            )}

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-foreground hover:bg-transparent hover:text-accent">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background w-[300px] border-l border-border">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex flex-col gap-6 mt-12">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-xl font-headline text-foreground hover:text-accent transition-colors border-b border-border/20 pb-2 flex items-center gap-3"
                    >
                      {link.icon && <link.icon className="h-5 w-5 text-accent" />}
                      {link.name}
                    </Link>
                  ))}
                  <div className="mt-8 flex flex-col gap-4">
                    {user && (
                      <Link 
                        href="/admin/branding" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-sm uppercase tracking-widest text-accent font-bold flex items-center gap-2"
                      >
                        <Move className="h-3 w-3" /> Identity Designer
                      </Link>
                    )}
                    {user ? (
                      <>
                        <Link 
                          href="/admin/create" 
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-sm uppercase tracking-widest text-accent font-bold flex items-center gap-2"
                        >
                          <PlusCircle className="h-3 w-3" /> Create Listing
                        </Link>
                        <Link 
                          href="/profile" 
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                        >
                          My Profile
                        </Link>
                        <button 
                          onClick={handleSignOut} 
                          className="text-left text-sm uppercase tracking-widest text-accent hover:text-accent/80 transition-colors"
                        >
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <Link 
                        href="/auth" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-sm uppercase tracking-widest text-primary font-bold hover:text-accent transition-colors"
                      >
                        Sign In / Join
                      </Link>
                    )}
                    <Link 
                      href="/about" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                    >
                      About Us
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
