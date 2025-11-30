'use server';

/**
 * @fileOverview This file defines a Genkit flow for adjusting the tone of text.
 *
 * adjustTextTone - A function that adjusts the tone of the input text.
 * AdjustTextToneInput - The input type for the adjustTextTone function.
 * AdjustTextToneOutput - The return type for the adjustTextTone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustTextToneInputSchema = z.object({
  text: z.string().describe('The input text to adjust the tone of.'),
  tone: z
    .enum([
      'Human Casual',
      'Professional',
      'Academic',
      'Creative',
      'Story-like',
      'Ultra Humanized',
      'SEO-friendly',
      'Simple English',
      'Kid-friendly',
      'Expert tone',
    ])
    .describe('The desired tone of the rewritten text.'),
});
export type AdjustTextToneInput = z.infer<typeof AdjustTextToneInputSchema>;

const AdjustTextToneOutputSchema = z.object({
  rewrittenText: z.string().describe('The rewritten text with the adjusted tone.'),
});
export type AdjustTextToneOutput = z.infer<typeof AdjustTextToneOutputSchema>;

export async function adjustTextTone(input: AdjustTextToneInput): Promise<AdjustTextToneOutput> {
  return adjustTextToneFlow(input);
}

const adjustTextTonePrompt = ai.definePrompt({
  name: 'adjustTextTonePrompt',
  input: {schema: AdjustTextToneInputSchema},
  output: {schema: AdjustTextToneOutputSchema},
  prompt: `Rewrite the following text with a {{{tone}}} tone:

{{{text}}} `,
});

const adjustTextToneFlow = ai.defineFlow(
  {
    name: 'adjustTextToneFlow',
    inputSchema: AdjustTextToneInputSchema,
    outputSchema: AdjustTextToneOutputSchema,
  },
  async input => {
    const {output} = await adjustTextTonePrompt(input);
    return output!;
  }
);
