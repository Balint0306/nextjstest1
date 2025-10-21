
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookOpen,
  FileText,
  Lightbulb,
  ListTree,
  MessageSquareQuote,
  Users,
  BookCopy,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Történetötlet-generátor',
    description: "Győzd le az írói válságot AI-alapú történetjavaslatokkal.",
    href: '/dashboard/story-ideas',
    icon: Lightbulb,
    color: 'text-yellow-400',
  },
  {
    title: 'Karakterötlet-generátor',
    description: 'Hozz létre részletes karaktereket egyedi vonásokkal és háttértörténettel.',
    href: '/dashboard/character-ideas',
    icon: Users,
    color: 'text-blue-400',
  },
  {
    title: 'AI-asszisztált Jelenetíró',
    description: 'Generálj új jeleneteket és fejezeteket AI segítségével.',
    href: '/dashboard/scene-writer',
    icon: FileText,
    color: 'text-green-400',
  },
  {
    title: 'AI Regényíró',
    description: 'Írd meg regényed első fejezetét AI útmutatással.',
    href: '/dashboard/novel-writer',
    icon: BookOpen,
    color: 'text-purple-400',
  },
  {
    title: 'Könyvszerkesztő',
    description: 'Írj és szerkessz könyveket egy interaktív, AI-alapú felületen.',
    href: '/dashboard/book-editor',
    icon: BookCopy,
    color: 'text-teal-400',
  },
  {
    title: 'Vázlatkészítő Eszköz',
    description: 'Szervezd meg könyved szerkezetét egy "fogd és vidd" felületen.',
    href: '/dashboard/outline',
    icon: ListTree,
    color: 'text-orange-400',
  },
  {
    title: 'AI Könyvgenerátor',
    description: 'Generálj egy teljes könyvet egyetlen ötlet alapján.',
    href: '/dashboard/book-generator',
    icon: Sparkles,
    color: 'text-pink-400',
  },
  {
    title: 'AI Visszajelzés Szövegre',
    description: 'Kapj AI-alapú visszajelzést írásstílusodról és a minőségről.',
    href: '/dashboard/feedback',
    icon: MessageSquareQuote,
    color: 'text-red-400',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl font-bold">
          Üdvözöl a Kreatív Koponya
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Az AI-alapú partnered a kreatív írásban.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href}>
            <Card className="h-full hover:border-accent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
                <div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                  <CardDescription className="mt-1">
                    {feature.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
