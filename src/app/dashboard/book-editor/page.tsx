
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, GripVertical, Trash2, Wand2, BookText, Bot } from 'lucide-react';
import type { Chapter, Scene } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';

const initialBook: Chapter[] = [
  {
    id: 'ch1',
    title: '1. Fejezet: Az elhagyatott kastély',
    scenes: [
      { id: 's1', title: 'A viharos éjszaka', content: 'Sűrű, sötét felhők gyülekeztek az égen, ahogy a szél süvítve rázta az öreg kastély ablakait. A villámok fénye időnként megvilágította a poros termeket, felfedve a rég elfeledett bútorok körvonalait.' },
      { id: 's2', title: 'Egy titokzatos levél', content: 'Az asztalon egy megsárgult boríték hevert, rajta egy ismerős, mégis idegen kézírással: "Annak, aki mer." ' },
    ],
  },
  {
    id: 'ch2',
    title: '2. Fejezet: A rejtély nyomában',
    scenes: [{ id: 's3', title: 'A titkos alagút felfedezése', content: 'A könyvespolc mögött, egy meglazult tégla helyén sötét nyílás tátongott. Hideg, dohos levegő áramlott ki belőle, kalandra és veszélyre hívogatva.' }],
  },
];

export default function BookEditorPage() {
  const [chapters, setChapters] = useState<Chapter[]>(initialBook);
  const [selectedScene, setSelectedScene] = useState<Scene | null>(chapters[0]?.scenes[0] || null);
  const [newChapterTitle, setNewChapterTitle] = useState('');

  const addChapter = () => {
    if (newChapterTitle.trim() === '') return;
    const newChapter: Chapter = {
      id: `ch${Date.now()}`,
      title: newChapterTitle,
      scenes: [],
    };
    setChapters([...chapters, newChapter]);
    setNewChapterTitle('');
  };

  const addScene = (chapterId: string) => {
    const sceneTitle = prompt('Adja meg az új jelenet címét:');
    if (sceneTitle && sceneTitle.trim() !== '') {
      const newScene: Scene = { id: `s${Date.now()}`, title: sceneTitle, content: '' };
      const updatedChapters = chapters.map((ch) =>
        ch.id === chapterId
          ? { ...ch, scenes: [...ch.scenes, newScene] }
          : ch
      );
      setChapters(updatedChapters);
      setSelectedScene(newScene);
    }
  };

  const removeChapter = (chapterId: string) => {
    setChapters(chapters.filter(ch => ch.id !== chapterId));
  };

  const removeScene = (chapterId: string, sceneId: string) => {
    if (selectedScene?.id === sceneId) {
      setSelectedScene(null);
    }
    setChapters(chapters.map(ch =>
      ch.id === chapterId
        ? { ...ch, scenes: ch.scenes.filter(sc => sc.id !== sceneId) }
        : ch
    ));
  };

  const handleSceneContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (selectedScene) {
      const updatedScene = { ...selectedScene, content: e.target.value };
      setSelectedScene(updatedScene);

      const updatedChapters = chapters.map(ch => ({
        ...ch,
        scenes: ch.scenes.map(sc => sc.id === updatedScene.id ? updatedScene : sc),
      }));
      setChapters(updatedChapters);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-8rem)]">
      {/* Left Panel: Outline */}
      <Card className="lg:col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline">Könyv Vázlata</CardTitle>
          <CardDescription>Szervezd a fejezeteket és jeleneteket.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4">
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              {chapters.map((chapter) => (
                <div key={chapter.id}>
                  <div className="flex items-center gap-2 group mb-2">
                    <GripVertical className="cursor-grab text-muted-foreground h-5 w-5" />
                    <h3 className="font-bold flex-1 text-lg">{chapter.title}</h3>
                    <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100" onClick={() => removeChapter(chapter.id)}>
                      <Trash2 className="h-4 w-4 text-destructive"/>
                    </Button>
                    <Button variant="outline" size="sm" className="h-7" onClick={() => addScene(chapter.id)}>
                      <Plus className="mr-1 h-4 w-4" /> Jelenet
                    </Button>
                  </div>
                  <div className="ml-8 space-y-1">
                    {chapter.scenes.map((scene) => (
                      <div
                        key={scene.id}
                        className={`flex items-center gap-2 group p-2 rounded-md cursor-pointer transition-colors ${selectedScene?.id === scene.id ? 'bg-accent text-accent-foreground' : 'hover:bg-muted/50'}`}
                        onClick={() => setSelectedScene(scene)}
                      >
                        <p className="flex-1 truncate">{scene.title}</p>
                        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={(e) => { e.stopPropagation(); removeScene(chapter.id, scene.id); }}>
                          <Trash2 className="h-3 w-3 text-destructive"/>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="flex gap-2 pt-4 border-t">
            <Input
              placeholder="Új fejezet címe..."
              value={newChapterTitle}
              onChange={(e) => setNewChapterTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addChapter()}
            />
            <Button onClick={addChapter} className="whitespace-nowrap">
              <Plus className="mr-2 h-4 w-4" /> Fejezet
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Right Panel: Editor */}
      <Card className="lg:col-span-2 flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="font-headline">{selectedScene?.title || 'Nincs jelenet kiválasztva'}</CardTitle>
              <CardDescription>Írd vagy szerkeszd a jelenet tartalmát.</CardDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="outline"><Wand2 className="mr-2 h-4 w-4" /> Folytatás</Button>
                <Button variant="outline"><BookText className="mr-2 h-4 w-4" /> Elemzés</Button>
                <Button><Bot className="mr-2 h-4 w-4" /> Fejezet Írása</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 flex">
          {selectedScene ? (
            <div className="w-full h-full rounded-md border border-input bg-transparent p-6 shadow-sm">
                <Textarea
                    placeholder="Kezdj el írni..."
                    className="w-full h-full resize-none border-0 p-0 shadow-none focus-visible:ring-0 text-base font-body leading-relaxed"
                    value={selectedScene.content}
                    onChange={handleSceneContentChange}
                />
            </div>
          ) : (
            <div className="flex items-center justify-center w-full h-full border-dashed border-2 rounded-md text-muted-foreground italic">
              Válassz ki egy jelenetet a szerkesztéshez.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
