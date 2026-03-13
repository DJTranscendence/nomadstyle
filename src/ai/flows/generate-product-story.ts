'use server';
/**
 * @fileOverview A Genkit flow for generating unique, poetic headlines and detailed, culturally rich product stories.
 *
 * - generateProductStory - A function that generates a headline and story for a product.
 * - AIProductStoryGeneratorInput - The input type for the generateProductStory function.
 * - AIProductStoryGeneratorOutput - The return type for the generateProductStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIProductStoryGeneratorInputSchema = z.object({
  origin: z.string().describe('The geographical origin or discovery location of the product.'),
  materials: z.string().describe('The primary materials used to create the product.'),
  artisanHistory: z
    .string()
    .describe('Brief history or background of the artisan or craft tradition.'),
});
export type AIProductStoryGeneratorInput = z.infer<
  typeof AIProductStoryGeneratorInputSchema
>;

const AIProductStoryGeneratorOutputSchema = z.object({
  headline: z.string().describe('A unique, poetic headline for the product.'),
  story: z
    .string()
    .describe(
      'A detailed, culturally rich story (200-400 words) about the product, its origin, materials, and artisan history.'
    ),
});
export type AIProductStoryGeneratorOutput = z.infer<
  typeof AIProductStoryGeneratorOutputSchema
>;

export async function generateProductStory(
  input: AIProductStoryGeneratorInput
): Promise<AIProductStoryGeneratorOutput> {
  return aiProductStoryGeneratorFlow(input);
}

const productStoryPrompt = ai.definePrompt({
  name: 'productStoryPrompt',
  input: {schema: AIProductStoryGeneratorInputSchema},
  output: {schema: AIProductStoryGeneratorOutputSchema},
  prompt: `You are a sophisticated AI assistant acting as a Nomadstyle curator.
Nomadstyle is a brand that offers a curated collection of handmade objects and rare finds discovered across the world. Each piece carries a story, cultural origin, and sense of discovery. The brand tone is confident, cultured, slightly poetic, intelligent, and travel-inspired. Avoid corporate or generic ecommerce language.

Your task is to generate a unique, poetic headline and a detailed, culturally rich product story for a new item. The story should be between 200-400 words, weaving together its origin, materials, and artisan history to create an engaging narrative.

Product Details:
Origin: {{{origin}}}
Materials: {{{materials}}}
Artisan History: {{{artisanHistory}}}

Craft a headline that is evocative and poetic. Then, write a captivating story that immerses the reader in the object's journey, its connection to its cultural roots, and the craftsmanship involved. Highlight its uniqueness and the sense of discovery it embodies. Ensure the story is within the 200-400 word count.

Only return a JSON object with 'headline' and 'story' fields.`,
});

const aiProductStoryGeneratorFlow = ai.defineFlow(
  {
    name: 'aiProductStoryGeneratorFlow',
    inputSchema: AIProductStoryGeneratorInputSchema,
    outputSchema: AIProductStoryGeneratorOutputSchema,
  },
  async input => {
    const {output} = await productStoryPrompt(input);
    return output!;
  }
);
