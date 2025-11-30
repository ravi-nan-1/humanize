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
  creativity: z.number().min(0).max(1).default(0.7).describe('The level of creativity to inject into the rewritten text.'),
  tone: z.number().min(0).max(1).default(0.5).describe('The desired tone of the rewritten text.'),
  length: z.enum(['same', 'shorter', 'longer']).default('same').describe('The desired length of the rewritten text.'),
  sentenceBySentence: z.boolean().default(false).describe('Whether to rewrite the text sentence by sentence.'),
  grammarCheck: z.boolean().default(false).describe('Whether to perform a grammar check on the rewritten text.'),
  toneAdjustment: z.boolean().default(false).describe('Whether to adjust the tone of the rewritten text.'),
  lengthAdjustment: z.boolean().default(false).describe('Whether to adjust the length of the rewritten text.'),
  removeAITone: z.boolean().default(false).describe('Whether to remove AI tone from the rewritten text.'),
  creativeEnhancement: z.boolean().default(false).describe('Whether to creatively enhance the rewritten text.'),
  simplifyComplexText: z.boolean().default(false).describe('Whether to simplify complex text.'),
  professionalRewrite: z.boolean().default(false).describe('Whether to perform a professional rewrite.'),
  seoRewrite: z.boolean().default(false).describe('Whether to perform an SEO rewrite.'),
  paraphrasedVersions: z.boolean().default(false).describe('Whether to generate paraphrased versions of the rewritten text.'),
  multipleVariations: z.boolean().default(false).describe('Whether to generate multiple variations of the rewritten text.'),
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
