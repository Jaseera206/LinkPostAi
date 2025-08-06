'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, signInWithCustomToken } from 'firebase/auth';
import { Loader2 } from 'lucide-react';

// A mock function to simulate firebase initialization
// In a real app, this would be in a separate config file
const initializeFirebase = () => {
  try {
    return getAuth();
  } catch (e) {
    console.error("Firebase not initialized. This is a mock setup.");
    return null;
  }
}

const CallbackPage = () => {
  const router = useRouter();

  useEffect(() => {
    const handleAuth = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');

      if (!code) {
        console.error('No authorization code found in URL.');
        // Optionally, redirect to an error page or show a message
        router.push('/?error=auth_failed');
        return;
      }
      
      const auth = initializeFirebase();
      if (!auth) {
        // In a real app, you would handle this more gracefully
        alert("Firebase is not configured. Cannot log in.");
        router.push('/');
        return;
      }

      try {
        // In a real application, you would call your backend to exchange the code.
        // This is a placeholder for that logic.
        // const res = await fetch('/api/exchange-token', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ code }),
        // });
        // const { firebaseToken } = await res.json();
        // await signInWithCustomToken(auth, firebaseToken);

        // For now, we will just simulate a successful login and redirect.
        console.log("Simulating successful login for code:", code);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        router.push('/dashboard');

      } catch (error) {
        console.error('Authentication failed:', error);
        router.push('/?error=auth_failed');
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
