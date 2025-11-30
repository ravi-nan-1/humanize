
'use server';

import { humanizeText, type HumanizeTextInput } from '@/ai/flows/humanize-text';
import { simplifyComplexText } from '@/ai/flows/simplify-complex-text';
import { adjustTextTone } from '@/ai/flows/adjust-text-tone';
import { writeEmail } from '@/ai/flows/write-email';
import { z } from 'zod';
import { translateText, type TranslateTextOutput } from '@/ai/flows/translate-text';

const HumanizeTextInputSchema = z.object({
    text: z.string(),
    style: z.enum([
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
    ]),
    creativity: z.number().min(0).max(1),
    tone: z.number().min(0).max(1),
    length: z.enum(['same', 'shorter', 'longer']),
    sentenceBySentence: z.boolean(),
    grammarCheck: z.boolean(),
    toneAdjustment: z.boolean(),
    lengthAdjustment: z.boolean(),
    removeAITone: z.boolean(),
    creativeEnhancement: z.boolean(),
    simplifyComplexText: z.boolean(),
    professionalRewrite: z.boolean(),
    seoRewrite: z.boolean(),
    paraphrasedVersions: z.boolean(),
    multipleVariations: z.boolean(),
    language: z.string().optional(),
});

type HumanizeAllInput = z.infer<typeof HumanizeTextInputSchema>;

async function safeTranslate(text: string | null | undefined, language: string): Promise<string> {
    if (!text || !text.trim()) {
        return text || '';
    }
    try {
        const result = await translateText({ text, language });
        return result.translatedText;
    } catch (e) {
        console.error(`Translation failed for text:`, e);
        return text; 
    }
}


export async function humanizeAll(input: HumanizeAllInput) {
  try {
    const validatedInput = HumanizeTextInputSchema.parse(input);

    const results = await Promise.allSettled([
      humanizeText(validatedInput),
      simplifyComplexText({ text: validatedInput.text }),
      adjustTextTone({ text: validatedInput.text, tone: 'Professional' })
    ]);

    let humanized = results[0].status === 'fulfilled' ? results[0].value?.humanizedVersion || '' : '';
    let simplified = results[1].status === 'fulfilled' ? results[1].value?.simplifiedText || '' : '';
    let professional = results[2].status === 'fulfilled' ? results[2].value?.rewrittenText || '' : '';
    
    if (validatedInput.language && validatedInput.language !== 'en') {
        const translationResults = await Promise.allSettled([
            safeTranslate(humanized, validatedInput.language),
            safeTranslate(simplified, validatedInput.language),
            safeTranslate(professional, validatedInput.language),
        ]);

        humanized = translationResults[0].status === 'fulfilled' ? translationResults[0].value : humanized;
        simplified = translationResults[1].status === 'fulfilled' ? translationResults[1].value : simplified;
        professional = translationResults[2].status === 'fulfilled' ? translationResults[2].value : professional;
    }

    return {
      humanized,
      simplified,
      professional,
      error: null,
    };

  } catch (e) {
    console.error("Error in humanizeAll:", e);
    const errorMessage = e instanceof z.ZodError 
        ? 'Invalid input provided. Please check the form and try again.'
        : 'An unexpected error occurred while processing your request. Please try again later.';
    return { 
        error: errorMessage,
        humanized: '',
        simplified: '',
        professional: '',
    };
  }
}

const WriteEmailInputSchema = z.object({
    topic: z.string().min(1, 'Topic is required.'),
    recipient: z.string().min(1, 'Recipient is required.'),
    tone: z.enum(['Professional', 'Casual', 'Friendly', 'Formal']),
    language: z.string().optional(),
});

type WriteEmailActionInput = z.infer<typeof WriteEmailInputSchema>;

export async function writeEmailAction(input: WriteEmailActionInput) {
    try {
        const validatedInput = WriteEmailInputSchema.parse(input);
        const result = await writeEmail(validatedInput);

        let emailContent = result?.emailContent;

        if (validatedInput.language && validatedInput.language !== 'en' && emailContent) {
            emailContent = await safeTranslate(emailContent, validatedInput.language);
        }

        return {
            emailContent: emailContent || '',
            error: null,
        };
    } catch (e) {
        console.error("Error in writeEmailAction:", e);
        if (e instanceof z.ZodError) {
            return { error: 'Invalid input provided. Please check the form and try again.', emailContent: null };
        }
        return {
            error: 'An unexpected error occurred while processing your request. Please try again later.',
            emailContent: null,
        };
    }
}
