
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import type { GenerateBookOutput } from '@/ai/schemas';
import { Loader2, Copy } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';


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
    const { toast } = useToast();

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

    const handleCopy = () => {
        if (!book) return;
    
        const fullText = book.chapters
          .map(chapter => `${chapter.title}\n\n${chapter.content}`)
          .join('\n\n\n');
    
        navigator.clipboard.writeText(fullText).then(() => {
          toast({
            title: 'Sikeres másolás',
            description: 'A teljes könyv a vágólapra került.',
          });
        }).catch(err => {
          console.error('Failed to copy text: ', err);
          toast({
            title: 'Hiba történt',
            description: 'Nem sikerült a vágólapra másolni a szöveget.',
            variant: 'destructive',
          });
        });
    };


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
            <Carousel setApi={setApi} className="flex-1 flex flex-col w-full">
                <CarouselContent className="flex-1">
                  {pages.map((page, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="p-1 h-full">
                        <div className="bg-muted/30 p-6 md:p-10 rounded-lg h-full overflow-y-auto font-body text-base leading-relaxed flex flex-col">
                          {page.isFirstPageOfChapter && (
                            <h3 className="text-2xl font-bold font-headline text-center mb-6">
                              {page.chapterTitle}
                            </h3>
                          )}
                          {page.content.split('\n').map((line, i) => (
                              <p key={i} className="mb-4 last:mb-0">
                                {line || '\u00A0'}
                              </p>
                          ))}
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                 <div className="flex items-center justify-center gap-4 mt-4">
                    <CarouselPrevious className="static -translate-x-0 -translate-y-0" />
                    <div className="text-center text-sm text-muted-foreground">
                      {current > 0 ? `${current} / ${count} oldal` : ''}
                    </div>
                    <CarouselNext className="static -translate-x-0 -translate-y-0" />
                  </div>
              </Carousel>
          </div>
        );
    };


    return (
        <Card className="sticky top-20 flex flex-col min-h-[80vh]">
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Eredmény</CardTitle>
                <CardDescription>A generált könyv itt jelenik meg. Lapozhatsz az oldalak között.</CardDescription>
              </div>
              {book && (
                <Button variant="outline" size="icon" onClick={handleCopy} aria-label="Teljes könyv másolása">
                  <Copy className="h-4 w-4" />
                </Button>
              )}
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center p-4 md:p-6">
                {renderContent()}
            </CardContent>
        </Card>
    );
}
