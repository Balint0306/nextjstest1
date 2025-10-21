import { FeedbackForm } from '@/components/feature-forms';
import { getFeedbackAction } from '@/lib/actions';

export default function FeedbackPage() {
    return <FeedbackForm action={getFeedbackAction} />;
}
