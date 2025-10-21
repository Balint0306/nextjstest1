
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import type { GenerateBookOutput } from '@/ai/schemas';
import { Loader2 } from 'lucide-react';

interface BookViewerProps {
    book?: GenerateBookOutput;
    pending: boolean;
    error?: string;
}

// Estimate words per page
const WORDS_PER_PAGE = 250;

// Function to split content into pages
const paginateContent = (content: string): string[] => {
    const words = content.split(/\s+/);
    const pages: string[] = [];
    let currentPage: string[] = [];
    let wordCount = 0;

    for (const word of words) {
        currentPage.push(word);
        wordCount++;
        if (wordCount >= WORDS_PER_PAGE) {
            pages.push(currentPage.join(' '));
            currentPage = [];
            wordCount = 0;
        }
    }

    if (currentPage.length > 0) {
        pages.push(currentPage.join(' '));
    }

    return pages;
};

export function BookViewer({ book, pending, error }: BookViewerProps) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    const pages = book?.chapters.flatMap(chapter => {
        const chapterTitlePage = { type: 'chapterTitle' as const, title: chapter.title };
        const contentPages = paginateContent(chapter.content).map(pageContent => ({
            type: 'content' as const,
            content: pageContent,
            chapterTitle: chapter.title
        }));
        return [chapterTitlePage, ...contentPages];
    }) || [];
    
    useEffect(() => {
        if (!api) return;
        
        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    useEffect(() => {
        setCount(pages.length);
        setCurrent(1);
    }, [pages.length]);


    const renderContent = () => {
        if (pending) {
            return (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="font-semibold">A könyv generálása folyamatban...</p>
                    <p className="text-sm">Ez több percig is eltarthat. Kérlek, ne zárd be az ablakot.</p>
                </div>
            );
        }

        if (error) {
            return (
                 <div className="flex items-center justify-center w-full h-full text-destructive-foreground bg-destructive/80 rounded-md p-4">
                    <p className="text-center">{error}</p>
                </div>
            )
        }

        if (!book || pages.length === 0) {
            return <p className="text-muted-foreground italic text-center">A generált könyv itt fog megjelenni.</p>;
        }

        return (
            <div className="flex flex-col h-full">
                <h2 className="text-2xl font-bold font-headline text-center mb-2">{book.title}</h2>
                <Carousel setApi={setApi} className="flex-1 w-full relative px-12">
                    <CarouselContent className="h-full">
                        {pages.map((page, index) => (
                            <CarouselItem key={index} className="h-full">
                                <div className="p-1 h-full">
                                    <div className="bg-muted/30 p-6 md:p-10 rounded-lg h-full overflow-y-auto font-body text-base leading-relaxed">
                                        {page.type === 'chapterTitle' ? (
                                            <div className="flex flex-col justify-center items-center h-full">
                                                <h3 className="text-3xl font-bold font-headline text-center">{page.title}</h3>
                                            </div>
                                        ) : (
                                            <>
                                               <p className="text-sm text-muted-foreground mb-4">{page.chapterTitle}</p>
                                               <p className="whitespace-pre-wrap">{page.content}</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
                <div className="py-2 text-center text-sm text-muted-foreground">
                    {current} / {count} oldal
                </div>
            </div>
        );
    };


    return (
        <Card className="sticky top-20 flex flex-col min-h-[80vh]">
            <CardHeader>
                <CardTitle className="font-headline">Eredmény</CardTitle>
                <CardDescription>A generált könyv itt jelenik meg. Lapozhatsz az oldalak között.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                {renderContent()}
            </CardContent>
        </Card>
    );
}
