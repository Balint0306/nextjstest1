import { SceneWriterForm } from '@/components/feature-forms';
import { writeSceneAction } from '@/lib/actions';

export default function SceneWriterPage() {
    return <SceneWriterForm action={writeSceneAction} />;
}
