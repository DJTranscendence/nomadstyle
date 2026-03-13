'use server';
/**
 * @fileOverview A Genkit flow for generating SEO-optimized meta titles, meta descriptions, and image alt texts.
 *
 * - generateSeoMeta - A function that handles the generation of SEO meta content.
 * - GenerateSeoMetaInput - The input type for the generateSeoMeta function.
 * - GenerateSeoMetaOutput - The return type for the generateSeoMeta function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateSeoMetaInputSchema = z.object({
  pageType: z.union([z.literal('product'), z.literal('blog')]).describe('The type of page for which SEO meta content is being generated (product or blog).'),
  title: z.string().describe('The main title of the page (e.g., product name or blog post title).'),
  content: z.string().describe('The primary content of the page (e.g., product description/story or blog post body).'),
  keywords: z.array(z.string()).optional().describe('An optional list of keywords relevant to the page content.'),
  imageDescriptions: z.array(z.string()).optional().describe('A list of brief descriptions for images on the page, to generate alt text for each.'),
});
export type GenerateSeoMetaInput = z.infer<typeof GenerateSeoMetaInputSchema>;

// Output Schema for individual image alt text
const ImageAltTextSchema = z.object({
  originalDescription: z.string().describe('The original brief description of the image provided in the input.'),
  altText: z.string().max(125).describe('SEO-optimized alt text for the image, describing its content for accessibility and search engines (max ~125 characters).'),
});

// Main Output Schema
const GenerateSeoMetaOutputSchema = z.object({
  metaTitle: z.string().max(65).describe('An SEO-optimized meta title for the page, concise and keyword-rich (max ~60 characters).'),
  metaDescription: z.string().max(160).describe('An SEO-optimized meta description for the page, summarizing its content attractively and keyword-rich (max ~160 characters).'),
  imageAltTexts: z.array(ImageAltTextSchema).describe('A list of SEO-optimized alt texts for each provided image description, mapping back to the original description.'),
});
export type GenerateSeoMetaOutput = z.infer<typeof GenerateSeoMetaOutputSchema>;

const generateSeoMetaPrompt = ai.definePrompt({
  name: 'generateSeoMetaPrompt',
  input: {schema: GenerateSeoMetaInputSchema},
  output: {schema: GenerateSeoMetaOutputSchema},
  prompt: `You are an expert SEO specialist and a content curator for Nomadstyle, an e-commerce brand that sells handmade jewelry, bags, accessories, and rare objects. Nomadstyle embodies a hip, cultured, minimal, and quietly luxurious aesthetic, like a hybrid of a high-end design magazine, a travel journal, and a concept store. The brand tagline is "Objects With Stories".

Your task is to generate SEO-optimized meta titles, meta descriptions, and image alt texts based on the provided page content. Adhere strictly to the Nomadstyle brand tone: confident, cultured, slightly poetic, intelligent, and travel-inspired. Avoid corporate or generic e-commerce language.

Key guidelines:
- **Meta Title**: Keep it concise, engaging, and keyword-rich, ideally under 60 characters for optimal display in search results. Include "Nomadstyle" naturally if space allows and it enhances brand visibility.
- **Meta Description**: Summarize the page content compellingly, including relevant keywords. Aim for approximately 150-160 characters to avoid truncation. Focus on enticing clicks and conveying the unique story or value.
- **Image Alt Text**: For each image description provided, generate a detailed, descriptive, and keyword-rich alt text. For each generated alt text, include the 'originalDescription' from the input and the newly generated 'altText'.

Page Type: {{{pageType}}}
Title: {{{title}}}
Content: {{{content}}}

{{#if keywords}}
Relevant Keywords: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.
{{/if}}

{{#if imageDescriptions}}
Image Descriptions to generate alt text for:
{{#each imageDescriptions}}
- "{{{this}}}"
{{/each}}
{{/if}}

Please generate the output in the specified JSON format. Ensure all generated alt texts include both 'originalDescription' and 'altText'.
`,
});

const generateSeoMetaFlow = ai.defineFlow(
  {
    name: 'generateSeoMetaFlow',
    inputSchema: GenerateSeoMetaInputSchema,
    outputSchema: GenerateSeoMetaOutputSchema,
  },
  async (input) => {
    const {output} = await generateSeoMetaPrompt(input);
    if (!output) {
      throw new Error('Failed to generate SEO meta content.');
    }
    return output;
  }
);

export async function generateSeoMeta(input: GenerateSeoMetaInput): Promise<GenerateSeoMetaOutput> {
  return generateSeoMetaFlow(input);
}
