
'use client';

import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { useActionState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { storySchema, sceneSchema, novelSchema, feedbackSchema, characterSchema, bookGeneratorSchema, type GenerateBookOutput } from '@/ai/schemas';
import { Slider } from '@/components/ui/slider';

type FormState = {
    result?: string;
    book?: GenerateBookOutput;
    error?: string;
    fieldErrors?: { [key: string]: string[] | undefined };
};

type Action = (prevState: FormState, formData: FormData) => Promise<FormState>;

type FormComponentProps = {
    action: Action;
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
    const { toast } = useToast();
    // This hook is not used in this component, but it's required by the parent component.
    // const [state, formAction] = useActionState(action, {});
    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {}),
    });
    
    // useEffect(() => {
    //     if (state.error) {
    //         toast({
    //             title: 'Hiba',
    //             description: state.error,
    //             variant: 'destructive',
    //         });
    //     }
    // }, [state.error, toast]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form action={action as any} className="space-y-6">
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
                                                    <Textarea placeholder={fieldConfig.placeholder} {...field} rows={fieldConfig.name === 'prompt' ? 12 : 6} />
                                                ) : (
                                                    <Input placeholder={fieldConfig.placeholder} {...field} />
                                                )}
                                            </FormControl>
                                            {/* <FormMessage>{state.fieldErrors?.[fieldConfig.name]?.[0]}</FormMessage> */}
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
                    {/* {state.result ? (
                        <div className="prose prose-invert prose-p:text-foreground prose-headings:text-foreground whitespace-pre-wrap max-h-[60vh] overflow-y-auto">
                            {state.result}
                        </div>
                    ) : ( */}
                        <p className="text-muted-foreground italic">Még nincs eredmény. Töltsd ki az űrlapot és generálj tartalmat.</p>
                    {/* )} */}
                </CardContent>
            </Card>
        </div>
    );
}

// Specific Form Components
export function StoryIdeaForm({ action }: { action: Action }) {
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

export function CharacterIdeaForm({ action }: { action: Action }) {
    return <GenericForm
        action={action}
        schema={characterSchema} 
        fields={[
            { name: 'genre', label: 'Műfaj', placeholder: 'pl. High Fantasy, Cyberpunk', type: 'input' },
            { name: 'keywords', label: 'Karakter Kulcsszavak', placeholder: 'pl. mogorva nyomozó, vidám android', type: 'input' },
        ]}
        title="AI Karakterötlet-generátor"
        description="Hozzon létre részletes karaktereket egyedi tulajdonságokkal és háttértörténettel."
        buttonText="Karakter generálása"
    />;
}

export function SceneWriterForm({ action }: { action: Action }) {
    return <GenericForm
        action={action}
        schema={sceneSchema}
        fields={[
            { name: 'worldBuildingDetails', label: 'Világépítés Részletei', placeholder: 'Írd le a világodat, mágiarendszereket, technológiát stb.', type: 'textarea' },
            { name: 'sceneDescription', label: 'Jelenet Leírása', placeholder: 'Mi történik ebben a jelenetben? Ki van ott? Mi a cél?', type: 'textarea' },
        ]}
        title="AI-asszisztált Jelenetíró"
        description="Generálj új jeleneteket vagy fejezeteket a világod és a leírásod alapján."
        buttonText="Jelenet megírása"
    />;
}

export function NovelWriterForm({ action }: { action: Action }) {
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

export function FeedbackForm({ action }: { action: Action }) {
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


type BookGeneratorFormProps = {
    action: (formData: FormData) => void;
    pending: boolean;
    fieldErrors?: { [key: string]: string[] | undefined };
};

export function BookGeneratorForm({ action, pending, fieldErrors }: BookGeneratorFormProps) {
    const [numPages, setNumPages] = useState(20);
    const [numChapters, setNumChapters] = useState(5);

    const form = useForm({
        resolver: zodResolver(bookGeneratorSchema),
        defaultValues: {
            prompt: '',
            numPages: 20,
            numChapters: 5,
        },
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">AI Könyvgenerátor</CardTitle>
                <CardDescription>Generálj egy teljes könyvet egyetlen részletes leírás alapján. Az AI létrehozza a címet és a fejezeteket.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form
                        action={action}
                        className="space-y-6"
                    >
                        <FormField
                            control={form.control}
                            name="prompt"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Könyv Ötlet</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Írj le mindent, amit a könyvedről elképzelsz. Műfaj, cselekmény, főbb karakterek, hangulat, stílus stb." {...field} rows={12} className="bg-background/50" />
                                    </FormControl>
                                    <FormMessage>{fieldErrors?.prompt?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="numPages"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Oldalak száma: {numPages}</FormLabel>
                                    <FormControl>
                                        <div>
                                            <Input type="hidden" {...field} value={numPages} />
                                            <Slider
                                                defaultValue={[20]}
                                                min={5}
                                                max={100}
                                                step={1}
                                                onValueChange={(value) => setNumPages(value[0])}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage>{fieldErrors?.numPages?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        
                        <FormField
                            control={form.control}
                            name="numChapters"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Fejezetek száma: {numChapters}</FormLabel>
                                    <FormControl>
                                        <div>
                                            <Input type="hidden" {...field} value={numChapters} />
                                            <Slider
                                                defaultValue={[5]}
                                                min={1}
                                                max={50}
                                                step={1}
                                                onValueChange={(value) => setNumChapters(value[0])}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage>{fieldErrors?.numChapters?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />

                        <Button type="submit" disabled={pending} className="w-full md:w-auto">
                            {pending ? <Loader2 className="animate-spin" /> : 'Könyv generálása'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
