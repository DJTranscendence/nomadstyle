
"use client";

import { useState, useEffect } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Save, RotateCcw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const DEFAULT_BRANDING = {
  brandLetterSpacing: -0.02,
  brandTopOffset: 0,
  taglineLetterSpacing: 0.55,
  taglineTopOffset: -4,
  logoTextGap: 6,
  headerLeftOffset: -80,
  headerTopOffset: 0,
};

export default function BrandingEditorPage() {
  const firestore = useFirestore();
  const brandingRef = useMemoFirebase(() => doc(firestore, 'settings', 'branding'), [firestore]);
  const { data: brandingData, isLoading: isBrandingLoading } = useDoc(brandingRef);
  const [settings, setBrSettings] = useState(DEFAULT_BRANDING);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (brandingData) {
      setBrSettings({ ...DEFAULT_BRANDING, ...brandingData });
    }
  }, [brandingData]);

  const handleSave = () => {
    setIsSaving(true);
    setDocumentNonBlocking(brandingRef, settings, { merge: true });
    setTimeout(() => setIsSaving(false), 1000);
  };

  const resetToDefault = () => {
    setBrSettings(DEFAULT_BRANDING);
  };

  if (isBrandingLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="container mx-auto px-4 md:px-8 pt-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-4">
              <ArrowLeft className="h-3 w-3" /> Exit Designer
            </Link>
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl">Brand Identity Tool</h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Fine-tune the typography and alignment of the Nomadstyle logo mark.
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" onClick={resetToDefault} className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
              <RotateCcw className="h-3 w-3 mr-2" /> Reset
            </Button>
            <Button onClick={handleSave} disabled={isSaving} className="rounded-none h-12 px-8 bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold">
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-2" />} Save Settings
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <Card className="rounded-none border-none bg-secondary/20 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Typography Adjustment</CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">Kerning & Vertical Rhythm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Brand Name Kerning ({settings.brandLetterSpacing}em)</Label>
                  <Slider 
                    value={[settings.brandLetterSpacing]} 
                    min={-0.1} max={0.5} step={0.01}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, brandLetterSpacing: val }))}
                  />
                </div>

                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Brand Name Vertical Offset ({settings.brandTopOffset}px)</Label>
                  <Slider 
                    value={[settings.brandTopOffset]} 
                    min={-40} max={40} step={1}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, brandTopOffset: val }))}
                  />
                </div>

                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Tagline Kerning ({settings.taglineLetterSpacing}em)</Label>
                  <Slider 
                    value={[settings.taglineLetterSpacing]} 
                    min={0} max={1} step={0.01}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, taglineLetterSpacing: val }))}
                  />
                </div>

                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Tagline Vertical Offset ({settings.taglineTopOffset}px)</Label>
                  <Slider 
                    value={[settings.taglineTopOffset]} 
                    min={-20} max={20} step={1}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, taglineTopOffset: val }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-none border-none bg-secondary/20 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Layout & Position</CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">Global Alignment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Logo-to-Text Gap ({settings.logoTextGap}px)</Label>
                  <Slider 
                    value={[settings.logoTextGap]} 
                    min={0} max={40} step={1}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, logoTextGap: val }))}
                  />
                </div>

                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Header Left Offset ({settings.headerLeftOffset}px)</Label>
                  <Slider 
                    value={[settings.headerLeftOffset]} 
                    min={-200} max={0} step={1}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, headerLeftOffset: val }))}
                  />
                </div>

                <div className="space-y-4">
                  <Label className="uppercase tracking-widest text-[10px] font-bold">Header Top Offset ({settings.headerTopOffset}px)</Label>
                  <Slider 
                    value={[settings.headerTopOffset]} 
                    min={-40} max={40} step={1}
                    onValueChange={([val]) => setBrSettings(s => ({ ...s, headerTopOffset: val }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Real-time Preview</span>
              <div className="h-40 bg-background border border-border/50 flex items-center justify-center overflow-hidden">
                <div 
                  className="flex items-center" 
                  style={{ transform: `translate(${settings.headerLeftOffset}px, ${settings.headerTopOffset}px)`, gap: `${settings.logoTextGap}px` }}
                >
                  <div className="relative w-10 h-10 flex-shrink-0">
                    <Image 
                      src="https://firebasestorage.googleapis.com/v0/b/studio-7133648095-40801.firebasestorage.app/o/Nomadstyle%20Logo.png?alt=media&token=52e0ce25-0c35-4830-a26d-685536fe59f0"
                      alt="Logo"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span 
                      className="font-headline text-3xl tracking-tighter text-primary leading-none"
                      style={{ 
                        letterSpacing: `${settings.brandLetterSpacing}em`,
                        marginTop: `${settings.brandTopOffset}px`
                      }}
                    >
                      Nomadstyle
                    </span>
                    <span 
                      className="text-[10px] uppercase text-muted-foreground leading-none"
                      style={{ 
                        letterSpacing: `${settings.taglineLetterSpacing}em`,
                        marginTop: `${settings.taglineTopOffset}px`
                      }}
                    >
                      Objects With Stories
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] italic text-muted-foreground text-center">Preview area simulates the header context.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
