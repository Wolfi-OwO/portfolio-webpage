// The menu behind the burger button. Places to go sit at the top, settings and the one call to
// action at the bottom where a thumb reaches without stretching.
import { useEffect, useRef } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { NavLink } from '../i18n/router-links.jsx';
import {
    ArrowRightOnRectangleIcon,
    HeartIcon,
    LockClosedIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import './mobile-menu.css';

const LINKS = [
    ['/projects', 'nav.projects', 'Projects'],
    ['/career', 'nav.career', 'Career'],
    ['/services', 'nav.services', 'Services'],
    ['/showcase', 'nav.showcase', 'Showcase'],
    ['/case-studies', 'nav.caseStudies', 'Case studies'],
    ['/blog', 'nav.blog', 'Blog'],
];

export default function MobileMenu({
    open,
    onClose,
    locales,
    languageOptions,
    locale,
    setLocale,
    themeOptions,
    theme,
    setTheme,
    loggedIn,
    onLogout,
    secretFound,
}) {
    const intl = useIntl();
    const closeRef = useRef(null);

    // While the menu covers the page the page must not scroll under it, and focus goes in and
    // comes back to whatever opened it.
    useEffect(() => {
        if (!open) return undefined;
        const opener = document.activeElement;
        const root = document.documentElement;
        root.style.overflow = 'hidden';
        closeRef.current?.focus({ preventScroll: true });
        return () => {
            root.style.overflow = '';
            opener?.focus?.({ preventScroll: true });
        };
    }, [open]);

    const extra = secretFound ? 1 : 0;

    return (
        <div className={`mm lg:hidden${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
            <div className="mm-scrim" onClick={onClose} />
            <aside id="mobile-menu" className="mm-panel">
                <div className="mm-top">
                    <NavLink to="/" onClick={onClose} className="mm-brand">
                        <img src="/favicon.svg" alt="" width="28" height="28" />
                        Woofi
                    </NavLink>
                    <button
                        ref={closeRef}
                        type="button"
                        className="mm-close"
                        onClick={onClose}
                        aria-label={intl.formatMessage({
                            id: 'nav.menuClose',
                            defaultMessage: 'Close menu',
                        })}
                    >
                        <XMarkIcon aria-hidden="true" />
                    </button>
                </div>

                <nav
                    className="mm-links"
                    aria-label={intl.formatMessage({
                        id: 'nav.main',
                        defaultMessage: 'Main navigation',
                    })}
                >
                    {LINKS.map(([to, id, label], i) => (
                        <NavLink key={to} to={to} style={{ '--i': i }} onClick={onClose}>
                            <FormattedMessage id={id} defaultMessage={label} />
                        </NavLink>
                    ))}
                    {secretFound && (
                        <NavLink to="/secret" style={{ '--i': LINKS.length }} onClick={onClose}>
                            <FormattedMessage
                                id="nav.secret"
                                defaultMessage="Another new Secret?!"
                            />
                            <HeartIcon className="mm-heart" aria-hidden="true" />
                        </NavLink>
                    )}
                </nav>

                <div className="mm-dock" style={{ '--i': LINKS.length + extra }}>
                    <div className="mm-settings">
                        <div>
                            <p id="mm-language">
                                <FormattedMessage id="language.label" defaultMessage="Language" />
                            </p>
                            <div className="mm-seg" role="group" aria-labelledby="mm-language">
                                {locales.map((code) => (
                                    <button
                                        key={code}
                                        type="button"
                                        onClick={() => setLocale(code)}
                                        aria-pressed={locale === code}
                                    >
                                        {languageOptions[code]?.short ?? code.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p id="mm-theme">
                                <FormattedMessage id="theme.label" defaultMessage="Theme" />
                            </p>
                            <div className="mm-seg" role="group" aria-labelledby="mm-theme">
                                {themeOptions.map(({ id, labelId, defaultLabel, Icon }) => (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => setTheme(id)}
                                        aria-pressed={theme === id}
                                        aria-label={intl.formatMessage({
                                            id: labelId,
                                            defaultMessage: defaultLabel,
                                        })}
                                    >
                                        <Icon aria-hidden="true" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <NavLink to="/contact" className="mm-contact" onClick={onClose}>
                        <FormattedMessage id="footer.contact" defaultMessage="Contact" />
                    </NavLink>

                    {loggedIn ? (
                        <button
                            type="button"
                            className="mm-admin"
                            onClick={() => {
                                onClose();
                                onLogout();
                            }}
                        >
                            <ArrowRightOnRectangleIcon aria-hidden="true" />
                            <FormattedMessage id="nav.logout" defaultMessage="Logout" />
                        </button>
                    ) : (
                        <NavLink to="/admin/login" className="mm-admin" onClick={onClose}>
                            <LockClosedIcon aria-hidden="true" />
                            <FormattedMessage id="nav.admin" defaultMessage="Admin" />
                        </NavLink>
                    )}
                </div>
            </aside>
        </div>
    );
}
