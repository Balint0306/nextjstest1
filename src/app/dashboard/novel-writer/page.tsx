import { NovelWriterForm } from '@/components/feature-forms';
import { writeNovelAction } from '@/lib/actions';

export default function NovelWriterPage() {
    return <NovelWriterForm action={writeNovelAction} />;
}
