import { FormattedMessage } from 'react-intl';

export function LoadFailed() {
    return (
        <p role="alert" className="my-6 text-sm text-[var(--down)]">
            <FormattedMessage
                id="list.failed"
                defaultMessage="This could not be loaded right now. Reload the page."
            />
        </p>
    );
}
