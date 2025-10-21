
'use client';

import { useActionState } from 'react';
import { BookGeneratorForm } from '@/components/feature-forms';
import { BookViewer } from '@/components/book-viewer';
import { generateBookAction, type FormState } from '@/lib/actions';

export default function BookGeneratorPage() {
    const [state, formAction, pending] = useActionState(generateBookAction, { result: undefined, book: undefined });

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <BookGeneratorForm action={formAction} pending={pending} fieldErrors={state.fieldErrors} />
            <BookViewer book={state.book} pending={pending} error={state.error} />
        </div>
    );
}
