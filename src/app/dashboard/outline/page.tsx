
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, GripVertical, Trash2 } from 'lucide-react';
import type { Chapter, Scene } from '@/lib/types';

const initialChapters: Chapter[] = [
  {
    id: 'ch1',
    title: 'Chapter 1: The Discovery',
    scenes: [
      { id: 's1', title: 'A strange light in the old observatory' },
      { id: 's2', title: 'Translating the alien message' },
    ],
  },
  {
    id: 'ch2',
    title: 'Chapter 2: The Council of Worlds',
    scenes: [{ id: 's3', title: 'First contact with the Galactic Federation' }],
  },
];

export default function OutlinePage() {
  const [chapters, setChapters] = useState<Chapter[]>(initialChapters);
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
    const sceneTitle = prompt('Enter new scene title:');
    if (sceneTitle && sceneTitle.trim() !== '') {
      const newScene: Scene = { id: `s${Date.now()}`, title: sceneTitle };
      setChapters(
        chapters.map((ch) =>
          ch.id === chapterId
            ? { ...ch, scenes: [...ch.scenes, newScene] }
            : ch
        )
      );
    }
  };
  
  const removeChapter = (chapterId: string) => {
    setChapters(chapters.filter(ch => ch.id !== chapterId));
  }

  const removeScene = (chapterId: string, sceneId: string) => {
    setChapters(chapters.map(ch => 
      ch.id === chapterId 
        ? { ...ch, scenes: ch.scenes.filter(sc => sc.id !== sceneId) } 
        : ch
    ));
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Outline Tool</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Organize your story's structure. Drag and drop to reorder.
        </p>
      </div>

      <div className="space-y-6">
        {chapters.map((chapter) => (
          <Card key={chapter.id} className="bg-card/50">
            <CardHeader className="flex flex-row items-center gap-2 group">
              <GripVertical className="cursor-grab text-muted-foreground" />
              <CardTitle className="font-headline flex-1">{chapter.title}</CardTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeChapter(chapter.id)}>
                <Trash2 className="h-4 w-4 text-destructive"/>
              </Button>
              <Button variant="outline" size="sm" onClick={() => addScene(chapter.id)}>
                <Plus className="mr-2 h-4 w-4" /> Add Scene
              </Button>
            </CardHeader>
            <CardContent>
              <div className="ml-8 space-y-2">
                {chapter.scenes.length > 0 ? (
                  chapter.scenes.map((scene) => (
                    <div key={scene.id} className="flex items-center gap-2 group p-2 rounded-md hover:bg-muted/50">
                      <GripVertical className="cursor-grab text-muted-foreground" />
                      <p className="flex-1">{scene.title}</p>
                      <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeScene(chapter.id, scene.id)}>
                        <Trash2 className="h-3 w-3 text-destructive"/>
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground italic ml-4">No scenes yet.</p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="New chapter title..."
          value={newChapterTitle}
          onChange={(e) => setNewChapterTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addChapter()}
        />
        <Button onClick={addChapter}>
          <Plus className="mr-2 h-4 w-4" /> Add Chapter
        </Button>
      </div>
    </div>
  );
}
