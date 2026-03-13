
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  ArrowRight, 
  Loader2, 
  Mail, 
  Lock, 
  User as UserIcon, 
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { useAuth, useFirestore, useUser, useFirebase } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signupSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { auth, firestore } = useFirebase();
  const { user } = useUser();
  const router = useRouter();

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const signupForm = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  if (user) {
    router.push('/');
    return null;
  }

  async function onLoginSubmit(values: z.infer<typeof loginSchema>) {
    setIsLoading(true);
    signInWithEmailAndPassword(auth, values.email, values.password)
      .then(() => {
        toast({
          title: "Welcome back",
          description: "You have successfully signed in.",
        });
        router.push('/');
      })
      .catch((error: any) => {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: error.message || "Invalid credentials. Please try again.",
        });
      })
      .finally(() => setIsLoading(false));
  }

  async function onSignupSubmit(values: z.infer<typeof signupSchema>) {
    setIsLoading(true);
    createUserWithEmailAndPassword(auth, values.email, values.password)
      .then((userCredential) => {
        const user = userCredential.user;
        const profileRef = doc(firestore, 'user_profiles', user.uid);
        
        // Non-blocking profile creation
        setDoc(profileRef, {
          id: user.uid,
          email: values.email,
          firstName: values.firstName,
          lastName: values.lastName,
          role: 'user', // Default role
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: profileRef.path,
            operation: 'create',
            requestResourceData: values,
          }));
        });

        toast({
          title: "Account Created",
          description: `Welcome to NOMADSTYLE, ${values.firstName}.`,
        });
        router.push('/');
      })
      .catch((error: any) => {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: error.message || "Could not create account.",
        });
      })
      .finally(() => setIsLoading(false));
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-12">
        <ArrowLeft className="h-3 w-3" /> Back to NOMADSTYLE
      </Link>

      <Card className="w-full max-w-md rounded-none border-none shadow-none bg-transparent">
        <CardHeader className="text-center space-y-4 px-0 pb-12">
          <CardTitle className="font-headline text-5xl md:text-6xl uppercase tracking-tighter">NOMADSTYLE</CardTitle>
          <CardDescription className="uppercase tracking-[0.3em] text-[10px] text-accent font-bold">
            Objects With Stories
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 rounded-none bg-secondary/30 h-12 p-1 mb-8">
              <TabsTrigger value="login" className="rounded-none uppercase tracking-widest text-[10px] font-bold data-[state=active]:bg-background data-[state=active]:shadow-none">
                Login
              </TabsTrigger>
              <TabsTrigger value="signup" className="rounded-none uppercase tracking-widest text-[10px] font-bold data-[state=active]:bg-background data-[state=active]:shadow-none">
                Join Us
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Email Address</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="name@example.com" {...field} className="pl-10 rounded-none focus-visible:ring-accent" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                              type={showPassword ? "text" : "password"} 
                              placeholder="••••••••" 
                              {...field} 
                              className="pl-10 pr-10 rounded-none focus-visible:ring-accent" 
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full h-14 rounded-none bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Enter Your Story"}
                  </Button>
                </form>
              </Form>
            </TabsContent>

            <TabsContent value="signup">
              <Form {...signupForm}>
                <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={signupForm.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Elena" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={signupForm.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Rossi" {...field} className="rounded-none focus-visible:ring-accent" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={signupForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Email Address</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="name@example.com" {...field} className="pl-10 rounded-none focus-visible:ring-accent" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={signupForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-widest text-[10px] font-bold">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                              type={showPassword ? "text" : "password"} 
                              placeholder="••••••••" 
                              {...field} 
                              className="pl-10 pr-10 rounded-none focus-visible:ring-accent" 
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full h-14 rounded-none bg-primary hover:bg-accent transition-all uppercase tracking-widest text-xs font-bold">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
