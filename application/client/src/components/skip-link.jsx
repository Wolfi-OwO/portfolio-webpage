import { FormattedMessage, useIntl } from 'react-intl';

/**
 * First stop in the tab order: lets a keyboard user jump past the header and the navigation. It aims at whichever
 * <main> the current page renders (or the first heading on a page without one), so no page has to know about it.
 * It sits in its own labeled landmark so that no content is left outside every landmark.
 */
export function SkipLink() {
    const intl = useIntl();
    const label = intl.formatMessage({ id: 'common.skipNav', defaultMessage: 'Skip links' });
    return (
        <nav aria-label={label}>
            <a
                href="#main"
                className="skip-link"
                onClick={(event) => {
                    const target = document.querySelector('main, [role="main"], h1');
                    if (!target) return;
                    event.preventDefault();
                    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
                    target.focus();
                }}
            >
                <FormattedMessage id="common.skipToContent" defaultMessage="Skip to content" />
            </a>
        </nav>
    );
}
