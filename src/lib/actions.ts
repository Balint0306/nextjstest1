
'use server';

import { z } from 'zod';
import { suggestStoryIdeas } from '@/ai/flows/ai-suggest-story-ideas';
import { generateCharacterIdea } from '@/ai/flows/ai-character-idea-generator';
import { aiAssistedSceneWriting } from '@/ai/flows/ai-assisted-scene-writing';
import { writeFirstChapter } from '@/ai/flows/ai-first-chapter-writer';
import { getAiFeedback } from '@/ai/flows/ai-feedback-on-text';

type FormState = {
  result?: string;
  error?: string;
  fieldErrors?: { [key: string]: string[] | undefined };
};

const storySchema = z.object({
  genre: z.string().min(1, 'Genre is required.'),
  keywords: z.string().min(1, 'Keywords are required.'),
});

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
      error: 'Invalid form data.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const { storyIdea } = await suggestStoryIdeas(validatedFields.data);
    return { result: storyIdea };
  } catch (e) {
    return { error: 'Failed to generate story idea. Please try again.' };
  }
}

const characterSchema = z.object({
  genre: z.string().min(1, 'Genre is required.'),
  keywords: z.string().min(1, 'Keywords are required.'),
});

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
        error: 'Invalid form data.',
        fieldErrors: validatedFields.error.flatten().fieldErrors,
      };
    }
  
    try {
      const { characterIdea } = await generateCharacterIdea(validatedFields.data);
      return { result: characterIdea };
    } catch (e) {
      return { error: 'Failed to generate character idea. Please try again.' };
    }
}


const sceneSchema = z.object({
    worldBuilding: z.string().min(1, 'World-building details are required.'),
    sceneDescription: z.string().min(1, 'Scene description is required.'),
});

export async function writeSceneAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = sceneSchema.safeParse({
        worldBuilding: formData.get('worldBuilding'),
        sceneDescription: formData.get('sceneDescription'),
    });
    
    if (!validatedFields.success) {
        return {
            error: 'Invalid form data.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }
    
    try {
        const { generatedScene } = await aiAssistedSceneWriting({
            worldBuildingDetails: validatedFields.data.worldBuilding,
            sceneDescription: validatedFields.data.sceneDescription,
        });
        return { result: generatedScene };
    } catch (e) {
        return { error: 'Failed to write scene. Please try again.' };
    }
}


const novelSchema = z.object({
    genre: z.string().min(1, 'Genre is required.'),
    plotSummary: z.string().min(1, 'Plot summary is required.'),
    characterProfiles: z.string().min(1, 'Character profiles are required.'),
});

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
            error: 'Invalid form data.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const { firstChapter } = await writeFirstChapter(validatedFields.data);
        return { result: firstChapter };
    } catch (e) {
        return { error: 'Failed to write novel chapter. Please try again.' };
    }
}

const feedbackSchema = z.object({
    text: z.string().min(1, 'Text to review is required.'),
});

export async function getFeedbackAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validatedFields = feedbackSchema.safeParse({
        text: formData.get('text'),
    });

    if (!validatedFields.success) {
        return {
            error: 'Invalid form data.',
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const { feedback } = await getAiFeedback(validatedFields.data);
        return { result: feedback };
    } catch (e) {
        return { error: 'Failed to get feedback. Please try again.' };
    }
}
