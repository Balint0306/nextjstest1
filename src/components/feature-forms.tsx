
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
                title: 'Hiba',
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
                    <CardTitle className="font-headline">Eredmény</CardTitle>
                    <CardDescription>A generált tartalom itt fog megjelenni.</CardDescription>
                </CardHeader>
                <CardContent>
                    {state.result ? (
                        <div className="prose prose-invert prose-p:text-foreground prose-headings:text-foreground whitespace-pre-wrap">
                            {state.result}
                        </div>
                    ) : (
                        <p className="text-muted-foreground italic">Még nincs eredmény. Töltsd ki az űrlapot és generálj tartalmat.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

// Schemas
const storySchema = z.object({
  genre: z.string().min(3, 'A műfajnak legalább 3 karakter hosszúnak kell lennie.'),
  keywords: z.string().min(3, 'A kulcsszavaknak legalább 3 karakter hosszúnak kell lenniük.'),
});

const sceneSchema = z.object({
  worldBuilding: z.string().min(10, 'A világépítés részleteinek legalább 10 karakter hosszúnak kell lenniük.'),
  sceneDescription: z.string().min(10, 'A jelenet leírásának legalább 10 karakter hosszúnak kell lennie.'),
});

const novelSchema = z.object({
    genre: z.string().min(3, 'A műfajnak legalább 3 karakter hosszúnak kell lennie.'),
    plotSummary: z.string().min(20, 'A cselekmény összefoglalójának legalább 20 karakter hosszúnak kell lennie.'),
    characterProfiles: z.string().min(20, 'A karakterprofiloknak legalább 20 karakter hosszúnak kell lenniük.'),
});

const feedbackSchema = z.object({
    text: z.string().min(20, 'Az ellenőrizendő szövegnek legalább 20 karakter hosszúnak kell lennie.'),
});

// Specific Form Components
export function StoryIdeaForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={storySchema}
        fields={[
            { name: 'genre', label: 'Műfaj', placeholder: 'pl. Sci-Fi, Fantasy, Krimi', type: 'input' },
            { name: 'keywords', label: 'Kulcsszavak', placeholder: 'pl. ősi ereklye, űr-opera, vonakodó hős', type: 'input' },
        ]}
        title="AI Történetötlet-generátor"
        description="Kapj egyedi történetötleteket a műfajod és kulcsszavaid alapján."
        buttonText="Ötlet generálása"
    />;
}

export function CharacterIdeaForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={storySchema} // Same schema as story ideas
        fields={[
            { name: 'genre', label: 'Műfaj', placeholder: 'pl. High Fantasy, Cyberpunk', type: 'input' },
            { name: 'keywords', label: 'Karakter Kulcsszavak', placeholder: 'pl. mogorva nyomozó, vidám android', type: 'input' },
        ]}
        title="AI Karakterötlet-generátor"
        description="Hozzon létre részletes karaktereket egyedi tulajdonságokkal és háttértörténettel."
        buttonText="Karakter generálása"
    />;
}

export function SceneWriterForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={sceneSchema}
        fields={[
            { name: 'worldBuilding', label: 'Világépítés Részletei', placeholder: 'Írd le a világodat, mágiarendszereket, technológiát stb.', type: 'textarea' },
            { name: 'sceneDescription', label: 'Jelenet Leírása', placeholder: 'Mi történik ebben a jelenetben? Ki van ott? Mi a cél?', type: 'textarea' },
        ]}
        title="AI-asszisztált Jelenetíró"
        description="Generálj új jeleneteket vagy fejezeteket a világod és a leírásod alapján."
        buttonText="Jelenet megírása"
    />;
}

export function NovelWriterForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={novelSchema}
        fields={[
            { name: 'genre', label: 'Műfaj', placeholder: 'pl. Disztópia, Romantikus, Thriller', type: 'input' },
            { name: 'plotSummary', label: 'Cselekmény Összefoglaló', placeholder: 'Adj meg egy részletes összefoglalót a regényed cselekményéről.', type: 'textarea' },
            { name: 'characterProfiles', label: 'Karakterprofilok', placeholder: 'Írd le a főszereplőidet, motivációikat és fejlődésüket.', type: 'textarea' },
        ]}
        title="AI Regényíró"
        description="Generáld a regényed első fejezetét."
        buttonText="Első fejezet megírása"
    />;
}

export function FeedbackForm({ action }: { action: any }) {
    return <GenericForm
        action={action}
        schema={feedbackSchema}
        fields={[
            { name: 'text', label: 'Írásod', placeholder: 'Illeszd be ide a szöveget, amiről visszajelzést szeretnél kapni.', type: 'textarea' },
        ]}
        title="AI Visszajelzés Szövegre"
        description="Kapj AI-alapú visszajelzést az írásstílusról, tempóról és általános minőségről."
        buttonText="Visszajelzés kérése"
    />;
}
