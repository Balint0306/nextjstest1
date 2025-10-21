
'use server';

import { z } from 'zod';
import { suggestStoryIdeas } from '@/ai/flows/ai-suggest-story-ideas';
import { generateCharacterIdea } from '@/ai/flows/ai-character-idea-generator';
import { aiAssistedSceneWriting } from '@/ai/flows/ai-assisted-scene-writing';
import { writeFirstChapter } from '@/ai/flows/ai-first-chapter-writer';
import { getAiFeedback } from '@/ai/flows/ai-feedback-on-text';
import { generateBook } from '@/ai/flows/ai-book-generator';
import { storySchema, characterSchema, sceneSchema, novelSchema, feedbackSchema, bookGeneratorSchema, type GenerateBookOutput } from '@/ai/schemas';

export type FormState = {
  result?: string;
  book?: GenerateBookOutput;
  error?: string;
  fieldErrors?: { [key: string]: string[] | undefined };
};

export async function generateStoryIdeaAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = storySchema.safeParse({
    genre: formData.get('genre'),
    keywords: formData.get('keywords'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Érvénytelen űrlapadatok.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const { storyIdea } = await suggestStoryIdeas(validatedFields.data);
    return { result: storyIdea };
  } catch (e) {
    console.error(e);
    return { error: 'Nem sikerült történetötletet generálni. Kérlek, próbáld újra.' };
  }
}

export async function generateCharacterIdeaAction(
    prevState: FormState,
    formData: FormData
  ): Promise<FormState> {
    const validatedFields = characterSchema.safeParse({
      genre: formData.get('genre'),
      keywords: formData.get('keywords'),
    });
  
    if (!validatedFields.success) {
      return {
        error: 'Érvénytelen űrlapadatok.',
        fieldErrors: validatedFields.error.flatten().fieldErrors,
      };
    }
  
    try {
      const { characterIdea } = await generateCharacterIdea(validatedFields.data);
      return { result: characterIdea };
    } catch (e) {
      console.error(e);
      return { error: 'Nem sikerült karakterötletet generálni. Kérlek, próbáld újra.' };
    }
}

export async function writeSceneAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = sceneSchema.safeParse({
        worldBuildingDetails: formData.get('worldBuildingDetails'),
        sceneDescription: formData.get('sceneDescription'),
    });
    
    if (!validatedFields.success) {
        return {
            error: 'Érvénytelen űrlapadatok.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    try {
        const { generatedScene } = await aiAssistedSceneWriting(validatedFields.data);
        return { result: generatedScene };
    } catch (e) {
        console.error(e);
        return { error: 'Nem sikerült a jelenetet megírni. Kérlek, próbáld újra.' };
    }
}


export async function writeNovelAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = novelSchema.safeParse({
        genre: formData.get('genre'),
        plotSummary: formData.get('plotSummary'),
        characterProfiles: formData.get('characterProfiles'),
    });

    if (!validatedFields.success) {
        return {
            error: 'Érvénytelen űrlapadatok.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const { firstChapter } = await writeFirstChapter(validatedFields.data);
        return { result: firstChapter };
    } catch (e) {
        console.error(e);
        return { error: 'Nem sikerült a regény fejezetét megírni. Kérlek, próbáld újra.' };
    }
}

export async function getFeedbackAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = feedbackSchema.safeParse({
        text: formData.get('text'),
    });

    if (!validatedFields.success) {
        return {
            error: 'Érvénytelen űrlapadatok.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const { feedback } = await getAiFeedback(validatedFields.data);
        return { result: feedback };
    } catch (e) {
        console.error(e);
        return { error: 'Nem sikerült visszajelzést kapni. Kérlek, próbáld újra.' };
    }
}

export async function generateBookAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = bookGeneratorSchema.safeParse({
        prompt: formData.get('prompt'),
        numPages: formData.get('numPages'),
        numChapters: formData.get('numChapters'),
    });

    if (!validatedFields.success) {
        return {
            error: 'Érvénytelen űrlapadatok.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const book = await generateBook(validatedFields.data);
        return { book };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'Ismeretlen hiba történt.';
        return { error: `Nem sikerült a könyvet legenerálni. Hiba: ${errorMessage}` };
    }
}
