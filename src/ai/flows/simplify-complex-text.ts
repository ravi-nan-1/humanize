
'use server';

/**
 * @fileOverview An AI agent that simplifies complex text into an easily digestible format.
 *
 * - simplifyComplexText - A function that handles the simplification process.
 * - SimplifyComplexTextInput - The input type for the simplifyComplexText function.
 * - SimplifyComplexTextOutput - The return type for the simplifyComplexText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimplifyComplexTextInputSchema = z.object({
  text: z.string().describe('The complex text to simplify.'),
});
export type SimplifyComplexTextInput = z.infer<
  typeof SimplifyComplexTextInputSchema
>;

const SimplifyComplexTextOutputSchema = z.object({
  simplifiedText: z.string().describe('The simplified version of the input text.'),
});
export type SimplifyComplexTextOutput = z.infer<
  typeof SimplifyComplexTextOutputSchema
>;

export async function simplifyComplexText(
  input: SimplifyComplexTextInput
): Promise<SimplifyComplexTextOutput> {
  return simplifyComplexTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simplifyComplexTextPrompt',
  input: {schema: SimplifyComplexTextInputSchema},
  output: {schema: SimplifyComplexTextOutputSchema},
  model: 'googleai/gemini-2.0-flash',
  prompt: `You are an expert in simplifying complex text. Your goal is to take the input text and rewrite it in a way that is easier to understand, while maintaining the original meaning.

Original Text: {{{text}}}

Simplified Text:`,
});

const simplifyComplexTextFlow = ai.defineFlow(
  {
    name: 'simplifyComplexTextFlow',
    inputSchema: SimplifyComplexTextInputSchema,
    outputSchema: SimplifyComplexTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
