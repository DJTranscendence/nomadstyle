
"use client";

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, User as UserIcon, Mail, Shield, Calendar } from 'lucide-react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/auth');
    }
  }, [user, isUserLoading, router]);

  const profileRef = useMemoFirebase(() => 
    user ? doc(firestore, 'user_profiles', user.uid) : null
  , [firestore, user]);
  
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  if (isUserLoading || isProfileLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  if (!user) return null;

  return (
    <div className="min-h-screen pb-24 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors mb-12">
          <ArrowLeft className="h-3 w-3" /> Back to Home
        </Link>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold">Account</span>
            <h1 className="font-headline text-4xl md:text-6xl">My Profile</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="rounded-none border-none bg-secondary/20 shadow-none col-span-1">
              <CardContent className="pt-12 flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <UserIcon className="h-10 w-10" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-2xl">{profile?.firstName} {profile?.lastName}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-accent font-bold">{profile?.role || 'Collector'}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-none border-none bg-secondary/10 shadow-none md:col-span-2">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Identity Details</CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">Personal Information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2">
                      <Mail className="h-3 w-3" /> Email Address
                    </span>
                    <p className="text-sm">{user.email}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2">
                      <Shield className="h-3 w-3" /> Member Since
                    </span>
                    <p className="text-sm">{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Active Discovery'}</p>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-border/50">
                  <Button variant="outline" className="rounded-none uppercase tracking-widest text-xs font-bold h-12 px-8 border-primary text-primary hover:bg-primary/5">
                    Update Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <Card className="rounded-none border-none bg-primary/5 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Discovery History</CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">Your collection journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-12 text-center border border-dashed border-border/50">
                   <p className="text-xs text-muted-foreground italic">No historical discoveries found in your records.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-none border-none bg-primary/5 shadow-none">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Curated Preferences</CardTitle>
                <CardDescription className="text-[10px] uppercase tracking-widest">Tailor your experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-12 text-center border border-dashed border-border/50">
                   <p className="text-xs text-muted-foreground italic">Preferences are waiting to be defined.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
