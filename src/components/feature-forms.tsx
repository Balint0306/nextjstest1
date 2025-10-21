
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type FormState = {
    result?: string;
    error?: string;
    fieldErrors?: { [key: string]: string[] | undefined };
};

type FormComponentProps = {
    action: (prevState: FormState, formData: FormData) => Promise<FormState>;
    schema: z.AnyZodObject;
    fields: { name: string; label: string; placeholder: string; type: 'input' | 'textarea' }[];
    title: string;
    description: string;
    buttonText: string;
};

function SubmitButton({ buttonText }: { buttonText: string }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full md:w-auto">
            {pending ? <Loader2 className="animate-spin" /> : buttonText}
        </Button>
    );
}

function GenericForm({ action, schema, fields, title, description, buttonText }: FormComponentProps) {
    const [state, formAction] = useFormState(action, {});
    const { toast } = useToast();

    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {}),
    });
    
    useEffect(() => {
        if (state.error) {
            toast({
                title: 'Error',
                description: state.error,
                variant: 'destructive',
            });
        }
    }, [state.error, toast]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form action={formAction} className="space-y-6">
                            {fields.map((fieldConfig) => (
                                <FormField
                                    key={fieldConfig.name}
                                    control={form.control}
                                    name={fieldConfig.name}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{fieldConfig.label}</FormLabel>
                                            <FormControl>
                                                {fieldConfig.type === 'textarea' ? (
                                                    <Textarea placeholder={fieldConfig.placeholder} {...field} rows={6} />
                                                ) : (
                                                    <Input placeholder={fieldConfig.placeholder} {...field} />
                                                )}
                                            </FormControl>
                                            <FormMessage>{state.fieldErrors?.[fieldConfig.name]?.[0]}</FormMessage>
                                        </FormItem>
                                    )}
                                />
                            ))}
                            <SubmitButton buttonText={buttonText} />
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="font-headline">Result</CardTitle>
                    <CardDescription>The generated content will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    {state.result ? (
                        <div className="prose prose-invert prose-p:text-foreground prose-headings:text-foreground whitespace-pre-wrap">
                            {state.result}
                        </div>
                    ) : (
                        <p className="text-muted-foreground italic">No result yet. Fill out the form and generate content.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

// Schemas
const storySchema = z.object({
  genre: z.string().min(3, 'Genre must be at least 3 characters.'),
  keywords: z.string().min(3, 'Keywords must be at least 3 characters.'),
});

const sceneSchema = z.object({
  worldBuilding: z.string().min(10, 'World-building details must be at least 10 characters.'),
  sceneDescription: z.string().min(10, 'Scene description must be at least 10 characters.'),
});

const novelSchema = z.object({
    genre: z.string().min(3, 'Genre must be at least 3 characters.'),
    plotSummary: z.string().min(20, 'Plot summary must be at least 20 characters.'),
    characterProfiles: z.string().min(20, 'Character profiles must be at least 20 characters.'),
});

const feedbackSchema = z.object({
    text: z.string().min(20, 'Text to review must be at least 20 characters.'),
});

// Specific Form Components
export function StoryIdeaForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={storySchema}
        fields={[
            { name: 'genre', label: 'Genre', placeholder: 'e.g., Sci-Fi, Fantasy, Mystery', type: 'input' },
            { name: 'keywords', label: 'Keywords', placeholder: 'e.g., ancient artifact, space opera, reluctant hero', type: 'input' },
        ]}
        title="AI Story Idea Generator"
        description="Get unique story ideas based on your genre and keywords."
        buttonText="Generate Idea"
    />;
}

export function CharacterIdeaForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={storySchema} // Same schema as story ideas
        fields={[
            { name: 'genre', label: 'Genre', placeholder: 'e.g., High Fantasy, Cyberpunk', type: 'input' },
            { name: 'keywords', label: 'Character Keywords', placeholder: 'e.g., grumpy detective, cheerful android', type: 'input' },
        ]}
        title="AI Character Idea Generator"
        description="Create detailed characters with unique traits and backstories."
        buttonText="Generate Character"
    />;
}

export function SceneWriterForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={sceneSchema}
        fields={[
            { name: 'worldBuilding', label: 'World-Building Details', placeholder: 'Describe your world, magic systems, technology, etc.', type: 'textarea' },
            { name: 'sceneDescription', label: 'Scene Description', placeholder: 'What happens in this scene? Who is there? What is the goal?', type: 'textarea' },
        ]}
        title="AI-Assisted Scene Writer"
        description="Generate new scenes or chapters based on your world and description."
        buttonText="Write Scene"
    />;
}

export function NovelWriterForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={novelSchema}
        fields={[
            { name: 'genre', label: 'Genre', placeholder: 'e.g., Dystopian, Romance, Thriller', type: 'input' },
            { name: 'plotSummary', label: 'Plot Summary', placeholder: 'Provide a detailed summary of your novel\'s plot.', type: 'textarea' },
            { name: 'characterProfiles', label: 'Character Profiles', placeholder: 'Describe your main characters, their motivations, and arcs.', type: 'textarea' },
        ]}
        title="AI Novel Writer"
        description="Generate the first chapter of your novel."
        buttonText="Write First Chapter"
    />;
}

export function FeedbackForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={feedbackSchema}
        fields={[
            { name: 'text', label: 'Your Writing', placeholder: 'Paste the text you want feedback on here.', type: 'textarea' },
        ]}
        title="AI Feedback on Text"
        description="Get AI-driven feedback on writing style, pacing, and overall quality."
        buttonText="Get Feedback"
    />;
}
