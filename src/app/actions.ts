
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

// Helper to safely translate text
async function safeTranslate(text: string | null | undefined, language: string): Promise<TranslateTextOutput> {
    if (!text || !text.trim()) {
        return Promise.resolve({ translatedText: text || '' });
    }
    try {
        return await translateText({ text, language });
    } catch (e) {
        console.error(`Translation failed for text:`, e);
        return { translatedText: text }; // Return original text if translation fails
    }
}


export async function humanizeAll(input: HumanizeAllInput) {
  try {
    const validatedInput = HumanizeTextInputSchema.parse(input);

    const [humanizedResult, simplifiedResult, professionalResult] = await Promise.all([
      humanizeText(validatedInput).catch(e => { console.error("Error in humanizeText:", e); return null; }),
      simplifyComplexText({ text: validatedInput.text }).catch(e => { console.error("Error in simplifyComplexText:", e); return null; }),
      adjustTextTone({ text: validatedInput.text, tone: 'Professional' }).catch(e => { console.error("Error in adjustTextTone:", e); return null; })
    ]);

    let humanized = humanizedResult?.humanizedVersion || '';
    let simplified = simplifiedResult?.simplifiedText || '';
    let professional = professionalResult?.rewrittenText || '';

    if (validatedInput.language && validatedInput.language !== 'en') {
        const [translatedHumanized, translatedSimplified, translatedProfessional] = await Promise.all([
            safeTranslate(humanized, validatedInput.language),
            safeTranslate(simplified, validatedInput.language),
            safeTranslate(professional, validatedInput.language),
        ]);
        humanized = translatedHumanized.translatedText;
        simplified = translatedSimplified.translatedText;
        professional = translatedProfessional.translatedText;
    }


    return {
      humanized: humanized,
      simplified: simplified,
      professional: professional,
      error: null,
    };
  } catch (e) {
    console.error("Error in humanizeAll:", e);
    if (e instanceof z.ZodError) {
        return { 
            error: 'Invalid input provided. Please check the form and try again.',
            humanized: '',
            simplified: '',
            professional: '',
        };
    }
    return { 
        error: 'An unexpected error occurred while processing your request. Please try again later.',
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
            const translatedResult = await safeTranslate(emailContent, validatedInput.language);
            emailContent = translatedResult.translatedText;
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
