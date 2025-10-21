
import { z } from 'zod';

// Story Idea Schemas
export const SuggestStoryIdeasInputSchema = z.object({
  genre: z.string().describe('The genre of the story.'),
  keywords: z.string().describe('Keywords to inspire the story idea.'),
});
export type SuggestStoryIdeasInput = z.infer<typeof SuggestStoryIdeasInputSchema>;

export const SuggestStoryIdeasOutputSchema = z.object({
  storyIdea: z.string().describe('A creative story idea.'),
});
export type SuggestStoryIdeasOutput = z.infer<typeof SuggestStoryIdeasOutputSchema>;

// Character Idea Schemas
export const GenerateCharacterIdeaInputSchema = z.object({
  genre: z.string().describe('The genre of the story.'),
  keywords: z.string().describe('Keywords to inspire the character idea (e.g., "reluctant hero", "wise mentor").'),
});
export type GenerateCharacterIdeaInput = z.infer<typeof GenerateCharacterIdeaInputSchema>;

export const GenerateCharacterIdeaOutputSchema = z.object({
  characterIdea: z.string().describe('A detailed character idea, including name, traits, and backstory.'),
});
export type GenerateCharacterIdeaOutput = z.infer<typeof GenerateCharacterIdeaOutputSchema>;

// Scene Writing Schemas
export const AIAssistedSceneWritingInputSchema = z.object({
  worldBuildingDetails: z
    .string()
    .describe('Existing world-building details to maintain coherence.'),
  sceneDescription: z.string().describe('Description of the scene to generate.'),
});
export type AIAssistedSceneWritingInput = z.infer<typeof AIAssistedSceneWritingInputSchema>;

export const AIAssistedSceneWritingOutputSchema = z.object({
  generatedScene: z.string().describe('The generated scene or chapter text.'),
});
export type AIAssistedSceneWritingOutput = z.infer<typeof AIAssistedSceneWritingOutputSchema>;

// First Chapter Schemas
export const WriteFirstChapterInputSchema = z.object({
  genre: z.string().describe('The genre of the novel.'),
  plotSummary: z.string().describe('A summary of the novel\'s plot.'),
  characterProfiles: z.string().describe('Profiles of the main characters.'),
});
export type WriteFirstChapterInput = z.infer<typeof WriteFirstChapterInputSchema>;

export const WriteFirstChapterOutputSchema = z.object({
  firstChapter: z.string().describe('The generated first chapter of the novel.'),
});
export type WriteFirstChapterOutput = z.infer<typeof WriteFirstChapterOutputSchema>;

// Feedback Schemas
export const AiFeedbackOnTextInputSchema = z.object({
  text: z.string().describe('The text to provide feedback on.'),
});
export type AiFeedbackOnTextInput = z.infer<typeof AiFeedbackOnTextInputSchema>;

export const AiFeedbackOnTextOutputSchema = z.object({
  feedback: z.string().describe('The AI-driven feedback on the text.'),
});
export type AiFeedbackOnTextOutput = z.infer<typeof AiFeedbackOnTextOutputSchema>;

// Book Generator Schemas
export const GenerateBookInputSchema = z.object({
    prompt: z.string().describe('A detailed prompt outlining the book idea, including genre, plot points, character archetypes, and desired tone.'),
    numPages: z.number().describe('The desired number of pages for the book.'),
    numChapters: z.number().describe('The desired number of chapters for the book.'),
});
export type GenerateBookInput = z.infer<typeof GenerateBookInputSchema>;

export const GenerateBookOutputSchema = z.object({
    title: z.string().describe('The title of the generated book.'),
    chapters: z.array(z.object({
        title: z.string().describe('The title of the chapter.'),
        content: z.string().describe('The full content of the chapter.'),
    })).describe('An array of chapters that make up the book.'),
});
export type GenerateBookOutput = z.infer<typeof GenerateBookOutputSchema>;


// Form Schemas for actions.ts
export const storySchema = z.object({
  genre: z.string().min(1, 'A műfaj megadása kötelező.'),
  keywords: z.string().min(1, 'A kulcsszavak megadása kötelező.'),
});

export const characterSchema = z.object({
  genre: z.string().min(1, 'A műfaj megadása kötelező.'),
  keywords: z.string().min(1, 'A kulcsszavak megadása kötelező.'),
});

export const sceneSchema = z.object({
    worldBuildingDetails: z.string().min(1, 'A világépítés részleteinek megadása kötelező.'),
    sceneDescription: z.string().min(1, 'A jelenet leírásának megadása kötelező.'),
});

export const novelSchema = z.object({
    genre: z.string().min(1, 'A műfaj megadása kötelező.'),
    plotSummary: z.string().min(1, 'A cselekmény összefoglalójának megadása kötelező.'),
    characterProfiles: z.string().min(1, 'A karakterprofilok megadása kötelező.'),
});

export const feedbackSchema = z.object({
    text: z.string().min(1, 'Az értékelendő szöveg megadása kötelező.'),
});

export const bookGeneratorSchema = z.object({
    prompt: z.string().min(1, 'Az ötlet megadása kötelező.'),
    numPages: z.coerce.number().min(5).max(100),
    numChapters: z.coerce.number().min(1).max(50),
});
