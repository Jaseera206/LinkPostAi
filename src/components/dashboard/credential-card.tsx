import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Linkedin, RefreshCw } from "lucide-react";

export function CredentialCard() {
  const isConnected = true; // Mocked state

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">Credential Store</CardTitle>
        <CardDescription>Manage your connected accounts.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="flex items-center gap-3">
            <Linkedin className="h-8 w-8 text-[#0A66C2]" />
            <div>
              <p className="font-semibold">LinkedIn</p>
              <p className="text-sm text-muted-foreground">Personal & Company pages</p>
            </div>
          </div>
          {isConnected ? (
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800">
              <CheckCircle2 className="mr-1 h-4 w-4" />
              Connected
            </Badge>
          ) : (
            <Badge variant="destructive">Not Connected</Badge>
          )}
        </div>
      </CardContent>
      <div className="p-6 pt-0">
        <Button className="w-full" variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Reconnect Account
        </Button>
      </div>
    </Card>
  );
}
