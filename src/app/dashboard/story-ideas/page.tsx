import { StoryIdeaForm } from '@/components/feature-forms';
import { generateStoryIdeaAction } from '@/lib/actions';

export default function StoryIdeasPage() {
    return <StoryIdeaForm action={generateStoryIdeaAction} />;
}
