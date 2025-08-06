'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, signInWithCustomToken } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import { firebaseApp } from '@/lib/firebase'; // We'll create this file

const CallbackPage = () => {
  const router = useRouter();

  useEffect(() => {
    const handleAuth = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');

      if (!code) {
        console.error('No authorization code found in URL.');
        router.push('/?error=auth_failed_no_code');
        return;
      }
      
      const auth = getAuth(firebaseApp);

      try {
        const res = await fetch('https://us-central1-linkedintest-b8715.cloudfunctions.net/exchangeToken', {

          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.error || 'Token exchange failed');
        }

        const { firebaseToken } = await res.json();
        
        await signInWithCustomToken(auth, firebaseToken);

        router.push('/dashboard');

      } catch (error) {
        console.error('Authentication failed:', error);
        router.push(`/?error=auth_failed_${error instanceof Error ? error.message : 'unknown'}`);
      }
    };

    handleAuth();
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="flex items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Logging you in via LinkedIn...</p>
        </div>
    </div>
  );
};

export default CallbackPage;
