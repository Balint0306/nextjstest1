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
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Story Idea Generator',
    description: "Overcome writer's block with AI-powered story prompts.",
    href: '/dashboard/story-ideas',
    icon: Lightbulb,
    color: 'text-yellow-400',
  },
  {
    title: 'Character Idea Generator',
    description: 'Create detailed characters with unique traits and backstories.',
    href: '/dashboard/character-ideas',
    icon: Users,
    color: 'text-blue-400',
  },
  {
    title: 'AI-Assisted Scene Writer',
    description: 'Generate new scenes and chapters with AI assistance.',
    href: '/dashboard/scene-writer',
    icon: FileText,
    color: 'text-green-400',
  },
  {
    title: 'AI Novel Writer',
    description: 'Write the first chapter of your novel with AI guidance.',
    href: '/dashboard/novel-writer',
    icon: BookOpen,
    color: 'text-purple-400',
  },
  {
    title: 'Outline Tool',
    description: "Organize your book's structure with a drag-and-drop interface.",
    href: '/dashboard/outline',
    icon: ListTree,
    color: 'text-orange-400',
  },
  {
    title: 'AI Feedback on Text',
    description: 'Get AI-driven feedback on your writing style and quality.',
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
          Welcome to Kreatív Koponya
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Your AI-powered partner in creative writing.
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
