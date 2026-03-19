
'use server';
/**
 * @fileOverview A Genkit flow for generating a curated newsletter draft.
 *
 * - generateNewsletter - Generates a subject line and editorial body.
 * - GenerateNewsletterInput - Input with recent discoveries and focus area.
 * - GenerateNewsletterOutput - The drafted newsletter content.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NewsletterProductSchema = z.object({
  name: z.string(),
  origin: z.string(),
  headline: z.string(),
});

const GenerateNewsletterInputSchema = z.object({
  focus: z.string().describe('The main theme of the newsletter (e.g. "Rare Finds").'),
  recentDiscoveries: z.array(NewsletterProductSchema).describe('A list of recently added objects.'),
});
export type GenerateNewsletterInput = z.infer<typeof GenerateNewsletterInputSchema>;

const GenerateNewsletterOutputSchema = z.object({
  subjectLine: z.string().describe('A poetic, engaging email subject line.'),
  editorialBody: z.string().describe('A structured, beautifully written email body (200-400 words).'),
});
export type GenerateNewsletterOutput = z.infer<typeof GenerateNewsletterOutputSchema>;

const newsletterPrompt = ai.definePrompt({
  name: 'newsletterPrompt',
  input: {schema: GenerateNewsletterInputSchema},
  output: {schema: GenerateNewsletterOutputSchema},
  prompt: `You are the lead editor for the Nomadstyle Journal.
Nomadstyle is a high-end brand for curated global discoveries. Our tone is "Objects With Stories": confident, cultured, poetic, and slightly mysterious.

Create a newsletter draft focusing on "{{{focus}}}".

Include these recent discoveries in your narrative:
{{#each recentDiscoveries}}
- {{{name}}} from {{{origin}}}: "{{{headline}}}"
{{/each}}

The email should start with a poetic editorial introduction about the beauty of discovery and the specific theme. Then, highlight the objects listed above, weaving them into a cohesive story. End with a cultured call to action to visit the collective.

Avoid corporate marketing jargon. Use evocative language that sounds like a personal travel journal entry.`,
});

export async function generateNewsletter(input: GenerateNewsletterInput): Promise<GenerateNewsletterOutput> {
  const {output} = await newsletterPrompt(input);
  if (!output) throw new Error('Failed to generate newsletter content.');
  return output;
}
