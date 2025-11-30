
'use server';

/**
 * @fileOverview A text rewriting AI agent that humanizes text to avoid AI detection.
 *
 * - humanizeText - A function that handles the text humanization process.
 * - HumanizeTextInput - The input type for the humanizeText function.
 * - HumanizeTextOutput - The return type for the humanizeText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HumanizeTextInputSchema = z.object({
  text: z.string().describe('The text to humanize.'),
  style: z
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
    .default('Ultra Humanized')
    .describe('The writing style to use for humanizing the text.'),
});
export type HumanizeTextInput = z.infer<typeof HumanizeTextInputSchema>;

const HumanizeTextOutputSchema = z.object({
  humanizedVersion: z.string().describe('The humanized version of the input text.'),
});
export type HumanizeTextOutput = z.infer<typeof HumanizeTextOutputSchema>;

const humanizeTextPrompt = ai.definePrompt({
  name: 'humanizeTextPrompt',
  input: {schema: HumanizeTextInputSchema},
  output: {schema: HumanizeTextOutputSchema},
  model: 'googleai/gemini-1.5-flash',
  prompt: `Rewrite the following text with a {{{style}}} tone. Ensure the output is a valid JSON object with the key "humanizedVersion".

{{{text}}}`,
});

const humanizeTextFlow = ai.defineFlow(
  {
    name: 'humanizeTextFlow',
    inputSchema: HumanizeTextInputSchema,
    outputSchema: HumanizeTextOutputSchema,
  },
  async input => {
    const {output} = await humanizeTextPrompt(input);
    return output!;
  }
);

export async function humanizeText(input: HumanizeTextInput): Promise<HumanizeTextOutput> {
  return humanizeTextFlow(input);
}
