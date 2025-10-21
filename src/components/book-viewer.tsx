
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import type { GenerateBookOutput } from '@/ai/schemas';
import { Loader2 } from 'lucide-react';
import { Button } from './ui/button';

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

    const pages = book?.chapters.flatMap((chapter) => {
        const contentPages = paginateContent(chapter.content);
        return contentPages.map((pageContent, pageIndex) => ({
            isFirstPageOfChapter: pageIndex === 0,
            content: pageContent,
            chapterTitle: chapter.title,
        }));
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
        setCurrent(pages.length > 0 ? 1 : 0);
        api?.scrollTo(0);
    }, [pages.length, api]);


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
          <div className="flex flex-col h-full w-full">
            <h2 className="text-2xl font-bold font-headline text-center mb-4">
              {book.title}
            </h2>
            <div className="flex-1 flex flex-col w-full">
              <Carousel setApi={setApi} className="flex-1 w-full">
                <CarouselContent className="h-full">
                  {pages.map((page, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="p-1 h-full">
                        <div className="bg-muted/30 p-6 md:p-10 rounded-lg h-full overflow-y-auto font-body text-base leading-relaxed flex flex-col">
                          {page.isFirstPageOfChapter && (
                            <h3 className="text-2xl font-bold font-headline text-center mb-6">
                              {page.chapterTitle}
                            </h3>
                          )}
                          {/* Map over lines to create paragraphs */}
                          {page.content.split('\n').map((line, i) => (
                              <p key={i} className="mb-4 last:mb-0">
                                {line || '\u00A0'}{/* Render non-breaking space for empty lines */}
                              </p>
                          ))}
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              <div className="flex items-center justify-center gap-4 mt-4">
                <Button variant="outline" size="icon" onClick={() => api?.scrollPrev()} disabled={!api?.canScrollPrev()}>
                  <CarouselPrevious className="static -translate-x-0 -translate-y-0" />
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  {current > 0 ? `${current} / ${count} oldal` : ''}
                </div>
                <Button variant="outline" size="icon" onClick={() => api?.scrollNext()} disabled={!api?.canScrollNext()}>
                  <CarouselNext className="static -translate-x-0 -translate-y-0" />
                </Button>
              </div>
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
            <CardContent className="flex-1 flex items-center justify-center p-4 md:p-6">
                {renderContent()}
            </CardContent>
        </Card>
    );
}
