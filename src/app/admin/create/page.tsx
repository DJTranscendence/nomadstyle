
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Sparkles, 
  Search, 
  ArrowLeft, 
  Loader2, 
  CheckCircle2, 
  Globe, 
  Type, 
  Image as ImageIcon,
  History
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { collection, serverTimestamp } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { generateProductStory } from '@/ai/flows/generate-product-story';
import { generateSeoMeta } from '@/ai/flows/generate-seo-meta';
import { useFirestore, useUser } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  price: z.coerce.number().min(1, 'Price is required'),
  origin: z.string().min(2, 'Origin is required'),
  materials: z.string().min(2, 'Materials description is required'),
  artisanHistory: z.string().min(10, 'Artisan history is required for a rich story'),
  category: z.string().min(2, 'Category is required'),
  keywords: z.string().optional(),
  imageDescriptions: z.string().optional(),
});

export default function CreateProductPage() {
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [isGeneratingSeo, setIsGeneratingSeo] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<{ headline: string; story: string } | null>(null);
  const [generatedSeo, setGeneratedSeo] = useState<{ 
    metaTitle: string; 
    metaDescription: string; 
    imageAltTexts: { originalDescription: string; altText: string }[] 
  } | null>(null);

  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      toast({
        title: "Identification Required",
        description: "Please sign in to access the curator's workstation.",
      });
      router.push('/auth');
    }
  }, [user, isUserLoading, router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      price: 0,
      origin: '',
      materials: '',
      artisanHistory: '',
      category: 'Jewellery',
      keywords: '',
      imageDescriptions: '',
    },
  });

  async function handleGenerateStory() {
    const values = form.getValues();
    if (!values.origin || !values.materials || !values.artisanHistory) {
      toast({
        variant: "destructive",
        title: "Incomplete Provenance",
        description: "Please fill in origin, materials, and artisan history to craft a narrative.",
      });
      return;
    }

    setIsGeneratingStory(true);
    try {
      const result = await generateProductStory({
        origin: values.origin,
        materials: values.materials,
        artisanHistory: values.artisanHistory,
      });
      setGeneratedStory(result);
      toast({
        title: "Narrative Crafted",
        description: "The object's journey has been poetically documented.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Scribe Error",
        description: "The AI assistant could not weave the story at this time.",
      });
    } finally {
      setIsGeneratingStory(false);
    }
  }

  async function handleGenerateSeo() {
    if (!generatedStory) {
      toast({
        variant: "destructive",
        title: "Missing Context",
        description: "Craft a narrative first to provide context for optimization.",
      });
      return;
    }

    const values = form.getValues();
    setIsGeneratingSeo(true);
    try {
      const result = await generateSeoMeta({
        pageType: 'product',
        title: values.name || generatedStory.headline,
        content: generatedStory.story,
        keywords: values.keywords ? values.keywords.split(',').map(k => k.trim()) : [],
        imageDescriptions: values.imageDescriptions ? values.imageDescriptions.split('\n').map(d => d.trim()).filter(Boolean) : [],
      });
      setGeneratedSeo(result);
      toast({
        title: "Optimization Complete",
        description: "Metadata has been refined for global discoverability.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Optimization Failed",
        description: "Could not refine metadata at this time.",
      });
    } finally {
      setIsGeneratingSeo(false);
    }
  }

  async function onPublish(values: z.infer<typeof formSchema>) {
    if (!user) return;

    setIsPublishing(true);
    const productsRef = collection(firestore, 'products');
    const slug = values.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    
    addDocumentNonBlocking(productsRef, {
      name: values.name,
      slug,
      price: values.price,
      origin: values.origin,
      materials: values.materials,
      category: values.category,
      headline: generatedStory?.headline || "",
      story: generatedStory?.story || "",
      createdBy: user.uid,
      createdAt: serverTimestamp(),
      image: `https://picsum.photos/seed/${slug}/800/1000`,
      stock: 10,
    }).then(() => {
      toast({
        title: "Discovery Published",
        description: `${values.name} is now live in the global catalog.`,
      });
      router.push('/');
    }).finally(() => setIsPublishing(false));
  }

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="container mx-auto px-4 md:px-8 pt-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-4">
              <ArrowLeft className="h-3 w-3" /> Exit Curating
            </Link>
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl">Listing Creator</h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Catalogue a new discovery. Use our AI assistant to weave cultural narratives and optimize for global visibility.
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
              Save Draft
            </Button>
            <Button 
              onClick={form.handleSubmit(onPublish)}
              disabled={isPublishing}
              className="rounded-none h-12 px-8 bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold"
            >
              {isPublishing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Publish Discovery"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            <Form {...form}>
              <form className="space-y-12">
                <section className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Type className="h-4 w-4" />
                    </div>
                    <h2 className="font-headline text-2xl">Basics</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Object Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Desert Moon Ring" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Price (USD)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="185" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="origin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Origin</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Pushkar, Rajasthan" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Category</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Jewellery" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </section>

                <Separator className="opacity-50" />

                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <History className="h-4 w-4" />
                      </div>
                      <h2 className="font-headline text-2xl">Provenance & Materials</h2>
                    </div>
                    <Button 
                      type="button" 
                      onClick={handleGenerateStory}
                      disabled={isGeneratingStory}
                      className="bg-accent hover:bg-accent/90 text-white rounded-none h-10 px-6 uppercase tracking-widest text-[10px] font-bold gap-2"
                    >
                      {isGeneratingStory ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                      Weave Narrative
                    </Button>
                  </div>
                  <FormField
                    control={form.control}
                    name="materials"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Materials Used</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Hammered Recycled Silver, Sand Casting" {...field} className="rounded-none focus-visible:ring-accent" />
                        </FormControl>
                        <FormDescription className="text-[10px] italic">Describe the raw components and techniques.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="artisanHistory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Artisan History</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about the maker and the tradition..." 
                            className="min-h-[120px] rounded-none focus-visible:ring-accent" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </section>

                <Separator className="opacity-50" />

                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Search className="h-4 w-4" />
                      </div>
                      <h2 className="font-headline text-2xl">SEO Assistant</h2>
                    </div>
                    <Button 
                      type="button" 
                      onClick={handleGenerateSeo}
                      disabled={isGeneratingSeo || !generatedStory}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/5 rounded-none h-10 px-6 uppercase tracking-widest text-[10px] font-bold gap-2"
                    >
                      {isGeneratingSeo ? <Loader2 className="h-3 w-3 animate-spin" /> : <Globe className="h-3 w-3" />}
                      Refine Metadata
                    </Button>
                  </div>
                  <FormField
                    control={form.control}
                    name="keywords"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Target Keywords</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., sustainable silver, nomadic ring, artisanal jewelry" {...field} className="rounded-none focus-visible:ring-accent" />
                        </FormControl>
                        <FormDescription className="text-[10px] italic">Separate keywords with commas.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="imageDescriptions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Image Alt Text Context</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="e.g., Close up of the ring texture&#10;Model wearing the ring in a desert setting" 
                            className="min-h-[80px] rounded-none focus-visible:ring-accent" 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription className="text-[10px] italic">One description per line for AI-enhanced alt text.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </section>
              </form>
            </Form>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <Card className="rounded-none border-none bg-secondary/20 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  Editorial Preview
                </CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">
                  Crafted by the AI Curator
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!generatedStory ? (
                  <div className="py-12 text-center space-y-2 border-2 border-dashed border-border/50">
                    <Sparkles className="h-8 w-8 text-muted-foreground/30 mx-auto" />
                    <p className="text-sm text-muted-foreground italic">Provide provenance details to weave a story.</p>
                  </div>
                ) : (
                  <div className="space-y-6 animate-fade-in">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Headline</span>
                      <p className="font-headline text-2xl italic">"{generatedStory.headline}"</p>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Cultural Story</span>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {generatedStory.story}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-none border-none bg-primary/5 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  SEO Metadata
                </CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">
                  Optimized for global discoveries
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!generatedSeo ? (
                  <div className="py-12 text-center space-y-2 border-2 border-dashed border-border/50">
                    <Search className="h-8 w-8 text-muted-foreground/30 mx-auto" />
                    <p className="text-sm text-muted-foreground italic">Metadata will be refined once the story exists.</p>
                  </div>
                ) : (
                  <div className="space-y-6 animate-fade-in">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Meta Title</span>
                        <span className="text-[8px] opacity-60">{generatedSeo.metaTitle.length}/60</span>
                      </div>
                      <p className="text-sm font-medium p-3 bg-background border border-border/50">{generatedSeo.metaTitle}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Meta Description</span>
                        <span className="text-[8px] opacity-60">{generatedSeo.metaDescription.length}/160</span>
                      </div>
                      <p className="text-xs p-3 bg-background border border-border/50 text-muted-foreground leading-relaxed">
                        {generatedSeo.metaDescription}
                      </p>
                    </div>
                    {generatedSeo.imageAltTexts.length > 0 && (
                      <div className="space-y-4">
                        <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Alt Texts</span>
                        <div className="space-y-3">
                          {generatedSeo.imageAltTexts.map((alt, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex items-center gap-2 text-[8px] text-muted-foreground">
                                <ImageIcon className="h-2 w-2" />
                                <span className="truncate max-w-[200px]">{alt.originalDescription}</span>
                              </div>
                              <p className="text-[10px] p-2 bg-background border border-border/50 italic leading-snug">
                                {alt.altText}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-16 pt-12 border-t border-border/50 flex flex-col sm:flex-row justify-end gap-6">
          <Button 
            variant="outline" 
            className="rounded-none h-14 px-12 uppercase tracking-[0.2em] text-xs font-bold"
          >
            Save Draft
          </Button>
          <Button 
            onClick={form.handleSubmit(onPublish)}
            disabled={isPublishing}
            className="rounded-none h-14 px-12 bg-primary hover:bg-accent transition-all uppercase tracking-[0.2em] text-xs font-bold"
          >
            {isPublishing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Publish Discovery"}
          </Button>
        </div>
      </div>
    </div>
  );
}
