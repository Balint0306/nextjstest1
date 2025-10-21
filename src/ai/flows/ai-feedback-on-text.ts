'use server';

/**
 * @fileOverview Provides AI-driven feedback on writing style, pacing, and overall quality.
 *
 * - getAiFeedback - A function that handles the process of providing AI feedback on text.
 * - AiFeedbackOnTextInput - The input type for the getAiFeedback function.
 * - AiFeedbackOnTextOutput - The return type for the getAiFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFeedbackOnTextInputSchema = z.object({
  text: z.string().describe('The text to provide feedback on.'),
});
export type AiFeedbackOnTextInput = z.infer<typeof AiFeedbackOnTextInputSchema>;

const AiFeedbackOnTextOutputSchema = z.object({
  feedback: z.string().describe('The AI-driven feedback on the text.'),
});
export type AiFeedbackOnTextOutput = z.infer<typeof AiFeedbackOnTextOutputSchema>;

export async function getAiFeedback(input: AiFeedbackOnTextInput): Promise<AiFeedbackOnTextOutput> {
  return aiFeedbackOnTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFeedbackOnTextPrompt',
  input: {schema: AiFeedbackOnTextInputSchema},
  output: {schema: AiFeedbackOnTextOutputSchema},
  prompt: `You are an AI writing assistant that provides feedback on writing style, pacing, and overall quality of the text provided. Please provide constructive feedback to improve the text.\n\nText: {{{text}}}`,
});

const aiFeedbackOnTextFlow = ai.defineFlow(
  {
    name: 'aiFeedbackOnTextFlow',
    inputSchema: AiFeedbackOnTextInputSchema,
    outputSchema: AiFeedbackOnTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
