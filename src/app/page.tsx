import Link from 'next/link';
import { Bot, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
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
          <Link href="/dashboard" className="w-full">
            <Button className="w-full" size="lg">
              <Linkedin className="mr-2 h-5 w-5" />
              Login with LinkedIn
            </Button>
          </Link>
        </CardContent>
      </Card>
       <footer className="mt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} LinkPostAI. All rights reserved.
      </footer>
    </main>
  );
}
