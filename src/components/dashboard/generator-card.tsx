'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Building, Loader2, Send, Sparkles, User, FileText, Copy, UploadCloud, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateLinkedInPost, type GenerateLinkedInPostOutput } from '@/ai/flows/generate-linkedin-post';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Post, PostDestination } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  topic: z.string().min(10, 'Please enter a topic with at least 10 characters.'),
});

interface GeneratorCardProps {
  onPostCreate: (post: Omit<Post, 'id' | 'timestamp'>) => void;
}

export function GeneratorCard({ onPostCreate }: GeneratorCardProps) {
  const { toast } = useToast();
  const [generatedPost, setGeneratedPost] = useState<GenerateLinkedInPostOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [destination, setDestination] = useState<PostDestination>('Personal Profile');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { topic: '' },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setMediaFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearMedia = () => {
    setMediaFile(null);
    setMediaPreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setGeneratedPost(null);
    try {
      const result = await generateLinkedInPost({
        topic: values.topic,
        includeHashtags: true,
        includeImagePrompt: false,
      });
      setGeneratedPost(result);
    } catch (error) {
      console.error('Failed to generate post:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate post. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const createPostObject = () => {
    if (!generatedPost) return null;
    return {
      content: generatedPost.postContent,
      hashtags: generatedPost.hashtags,
      destination,
      media_url: mediaPreview ?? undefined
    };
  }

  const handlePublish = () => {
    const newPost = createPostObject();
    if (!newPost) return;
    onPostCreate({ ...newPost, status: 'Published' });
    resetForm();
    toast({
      title: 'Success!',
      description: 'Your post has been "published" and added to history.',
      className: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800'
    });
  };

  const handleSaveDraft = () => {
    const newPost = createPostObject();
    if (!newPost) return;
    onPostCreate({ ...newPost, status: 'Draft' });
    resetForm();
     toast({
      title: 'Draft Saved',
      description: 'Your post has been saved as a draft.',
    });
  };

  const resetForm = () => {
    setGeneratedPost(null);
    form.reset();
    clearMedia();
  }
  
  const handleCopy = (text: string) => {
    if(navigator.clipboard) {
      navigator.clipboard.writeText(text);
      toast({
        title: 'Copied to clipboard!',
      });
    }
  };

  return (
    <Card className="shadow-md flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Bot className="h-6 w-6" /> AI Post Generator
        </CardTitle>
        <CardDescription>
          Describe a topic or industry, and let AI craft the perfect LinkedIn post for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topic / Industry</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., The future of renewable energy in urban environments"
                      {...field}
                      rows={3}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Post
            </Button>
          </form>
        </Form>
        <Separator />
        <div className="flex-grow min-h-[300px]">
          {isLoading && <PostSkeleton />}
          {generatedPost && (
            <div className="flex flex-col h-full gap-4 animate-in fade-in-50">
                <div className="relative p-4 border rounded-lg bg-white dark:bg-card flex-grow flex flex-col">
                    <div className="flex items-start gap-3 mb-4">
                        <Avatar>
                            <AvatarImage src="https://placehold.co/40x40.png" alt="@user" data-ai-hint="person avatar" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">You</p>
                            <p className="text-xs text-muted-foreground">Posting to LinkedIn</p>
                        </div>
                    </div>
                    <div className="whitespace-pre-wrap text-sm mb-2 flex-grow">
                      {generatedPost.postContent}
                    </div>
                    {mediaPreview && (
                        <div className="relative my-2">
                            {mediaFile?.type.startsWith('image/') ? (
                                <img src={mediaPreview} alt="Preview" className="rounded-lg max-h-48 w-auto" />
                            ) : (
                                <video src={mediaPreview} controls className="rounded-lg max-h-48 w-auto" />
                            )}
                            <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={clearMedia}>
                                <X className="h-4 w-4"/>
                            </Button>
                        </div>
                    )}
                    <p className="text-sm text-blue-600 dark:text-blue-400">{generatedPost.hashtags}</p>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => handleCopy(`${generatedPost.postContent}\n\n${generatedPost.hashtags}`)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                </div>
              <div className="space-y-4">
                <div>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                    ref={fileInputRef}
                  />
                  {!mediaPreview &&
                    <Button variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                        <UploadCloud className="mr-2 h-4 w-4" />
                        Upload Image/Video
                    </Button>
                  }
                </div>
                <div>
                  <Label>Publish to</Label>
                  <RadioGroup
                    value={destination}
                    onValueChange={(value: PostDestination) => setDestination(value)}
                    className="mt-2 grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="Personal Profile" id="personal" className="peer sr-only" />
                      <Label htmlFor="personal" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <User className="mb-3 h-6 w-6" />
                        Personal Profile
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="Company Page" id="company" className="peer sr-only" />
                      <Label htmlFor="company" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <Building className="mb-3 h-6 w-6" />
                        Company Page
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="w-full" onClick={handleSaveDraft}>
                    <FileText className="mr-2 h-4 w-4" /> Save as Draft
                  </Button>
                  <Button className="w-full" onClick={handlePublish}>
                    <Send className="mr-2 h-4 w-4" /> Publish Now
                  </Button>
                </div>
              </div>
            </div>
          )}
          {!isLoading && !generatedPost && (
             <div className="flex flex-col items-center justify-center text-center h-full p-8 border-2 border-dashed rounded-lg">
                <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-muted-foreground">Your generated post will appear here</h3>
                <p className="text-sm text-muted-foreground">Enter a topic above to get started.</p>
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function PostSkeleton() {
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
      <div className="space-y-2 mt-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[80%]" />
      </div>
       <Skeleton className="h-4 w-[60%] mt-2" />
    </div>
  )
}
