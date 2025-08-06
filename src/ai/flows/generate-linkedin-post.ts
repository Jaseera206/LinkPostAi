'use server';

/**
 * @fileOverview AI-powered LinkedIn post generator.
 *
 * - generateLinkedInPost - A function that generates LinkedIn post content based on a topic or industry keyword.
 * - GenerateLinkedInPostInput - The input type for the generateLinkedInPost function.
 * - GenerateLinkedInPostOutput - The return type for the generateLinkedInPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLinkedInPostInputSchema = z.object({
  topic: z.string().describe('The topic or industry keyword for the LinkedIn post.'),
  includeHashtags: z
    .boolean()
    .optional()
    .default(true)
    .describe('Whether to include LinkedIn-optimized hashtags in the post.'),
  includeImagePrompt: z
    .boolean()
    .optional()
    .default(false)
    .describe('Whether to include an AI-generated image prompt in the post.'),
});
export type GenerateLinkedInPostInput = z.infer<typeof GenerateLinkedInPostInputSchema>;

const GenerateLinkedInPostOutputSchema = z.object({
  postContent: z.string().describe('The generated LinkedIn post content.'),
  hashtags: z.string().optional().describe('LinkedIn-optimized hashtags.'),
  imagePrompt: z.string().optional().describe('AI-generated image prompt.'),
});
export type GenerateLinkedInPostOutput = z.infer<typeof GenerateLinkedInPostOutputSchema>;

export async function generateLinkedInPost(input: GenerateLinkedInPostInput): Promise<GenerateLinkedInPostOutput> {
  return generateLinkedInPostFlow(input);
}

const generateLinkedInPostPrompt = ai.definePrompt({
  name: 'generateLinkedInPostPrompt',
  input: {schema: GenerateLinkedInPostInputSchema},
  output: {schema: GenerateLinkedInPostOutputSchema},
  prompt: `You are a social media expert specializing in creating engaging LinkedIn posts.

  Generate a professional and brief LinkedIn post about the following topic or industry:
  {{topic}}

  The post should be formal, informative, concise, and engaging to a professional audience.

  {{#if includeHashtags}}
  In addition to the post, generate a list of relevant LinkedIn-optimized hashtags to increase visibility.
  {{/if}}

  {{#if includeImagePrompt}}
  Also, generate an image prompt that can be used to create an AI-generated image to accompany the post.
  {{/if}}

  Here's the post content:
  {{postContent}}

  Hashtags:
  {{hashtags}}

  Image Prompt:
  {{imagePrompt}}`,
});

const generateLinkedInPostFlow = ai.defineFlow(
  {
    name: 'generateLinkedInPostFlow',
    inputSchema: GenerateLinkedInPostInputSchema,
    outputSchema: GenerateLinkedInPostOutputSchema,
  },
  async input => {
    const {output} = await generateLinkedInPostPrompt({
      ...input,
      postContent: '',
      hashtags: input.includeHashtags ? '' : undefined,
      imagePrompt: input.includeImagePrompt ? '' : undefined,
    });
    return output!;
  }
);
