'use client';

import { Bot, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { toast } = useToast();

  const handleLogin = () => {
    const linkedinClientId = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI;

     // ✅ Insert this RIGHT BELOW the two const lines
  console.log("Client ID:", linkedinClientId);
  console.log("Redirect URI:", redirectUri);

    // ✅ Use OpenID Connect scopes (recommended by LinkedIn)
    const scope = 'openid profile email w_member_social';

    if (!linkedinClientId || !redirectUri) {
      console.error("LinkedIn client ID or redirect URI is not defined in environment variables.");
      toast({
        variant: "destructive",
        title: "Configuration Error",
        description: "The application is not configured for LinkedIn login. Please contact support.",
      });
      return;
    }

    const linkedinAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${linkedinClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}`;

    // 🔁 Redirect to LinkedIn for authentication
    window.location.href = linkedinAuthUrl;
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="flex items-center gap-2">
          <Bot className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold tracking-tighter font-headline">LinkPostAI</h1>
        </div>
        <p className="max-w-md text-muted-foreground">
          Supercharge your LinkedIn presence. Generate professional posts with AI, schedule them, and watch your engagement grow.
        </p>
      </div>

      <Card className="w-full max-w-sm mt-8 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Welcome</CardTitle>
          <CardDescription>
            Connect your LinkedIn account to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" size="lg" onClick={handleLogin}>
            <Linkedin className="mr-2 h-5 w-5" />
            Login with LinkedIn
          </Button>
        </CardContent>
      </Card>

      <footer className="mt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} LinkPostAI. All rights reserved.
      </footer>
    </main>
  );
}
