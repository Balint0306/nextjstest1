import { CharacterIdeaForm } from '@/components/feature-forms';
import { generateCharacterIdeaAction } from '@/lib/actions';

export default function CharacterIdeasPage() {
    return <CharacterIdeaForm action={generateCharacterIdeaAction} />;
}
