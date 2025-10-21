
import { BookGeneratorForm } from '@/components/feature-forms';
import { generateBookAction } from '@/lib/actions';

export default function BookGeneratorPage() {
    return <BookGeneratorForm action={generateBookAction} />;
}
