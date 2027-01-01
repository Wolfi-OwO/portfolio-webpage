import { lazy, Suspense } from 'react';
import { isRouteErrorResponse, useLocation, useRouteError } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import { NavLink } from '../../i18n/router-links.jsx';
import { usePageMeta } from '../../hooks/usePageMeta.js';

// React Router's own path matching can only ever throw a 404 ErrorResponse
// (no route matched); anything else reaching this boundary -- a thrown
// loader/action error, or a render exception with no ErrorResponse wrapper
// at all -- means the app started rendering and then broke, i.e. a 500.
// Those are the only two error classes this app produces, so two copy sets
// cover it without a per-status-code table nobody would ever populate.
const COPY = {
    404: {
        label: '404',
        heading: { id: 'error.404.heading', defaultMessage: 'Page not found' },
        body: {
            id: 'error.404.body',
            defaultMessage: "Sorry, we couldn't find the page you're looking for.",
        },
    },
    500: {
        label: '500',
        heading: { id: 'error.500.heading', defaultMessage: 'This page failed to render' },
        body: {
            id: 'error.500.body',
            defaultMessage:
                'An unexpected error occurred while loading this page. Reloading may help, or go back home.',
        },
    },
    offline: {
        heading: { id: 'error.offline.heading', defaultMessage: 'Could not load this page' },
        body: {
            id: 'error.offline.body',
            defaultMessage: 'Check your connection, then reload the page.',
        },
    },
};

// Every page is its own chunk: offline, or after a release replaced the files, loading one fails with these messages.
const CHUNK_FAILED =
    /dynamically imported module|importing a module script failed|unable to preload/i;

// The drawing is half the weight of the start bundle, so only a mistyped address loads it. Without a connection
// the page stays and the plate stays empty.
const Query = lazy(() =>
    import('@lucasmarkes/hairline/react').then(
        (m) => ({ default: m.Query }),
        () => ({ default: () => null }),
    ),
);

// This page renders outside the layout that sets the html "dark" class, so the figure's "auto" cannot tell. The page
// background it sits on is the truth: read its luminance.
function pageIsDark() {
    const m = getComputedStyle(document.body).backgroundColor.match(/\d+(\.\d+)?/g);
    if (!m) return false;
    const [r, g, b] = m.map(Number);
    return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

function ErrorLayout({ heading, body, status, is404, reload }) {
    usePageMeta(heading);
    const { pathname } = useLocation();

    return (
        <main
            id="main"
            tabIndex={-1}
            className="flex min-h-screen w-full items-center bg-[var(--bg)] px-6 py-16 text-[var(--text)] sm:px-10"
        >
            <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
                <div className="order-2 text-left lg:order-1">
                    {/* --down is the token the rest of the app reserves for a real down/error state (see
                        index.css): the status is the one place this page earns it. */}
                    <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                        {heading}
                    </h1>
                    <p className="mt-4 max-w-md text-pretty text-lg leading-7 text-[var(--muted)]">
                        {body}
                    </p>
                    {/* The request as a server log would print it: this site is a developer's, and the line
                        says exactly what went wrong without another sentence of apology. It is also the
                        only place the status code appears. */}
                    <p className="mt-8 max-w-full overflow-hidden rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono text-sm text-[var(--muted)] sm:inline-block">
                        <span>GET </span>
                        <span className="break-all text-[var(--text)]">{pathname}</span>
                        <span className="ml-3 text-[var(--down)]">{status}</span>
                    </p>
                    <div className="mt-8">
                        {reload ? (
                            <button
                                type="button"
                                onClick={() => window.location.reload()}
                                className="mr-3 cursor-pointer rounded-md border border-[var(--line)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            >
                                <FormattedMessage id="error.reload" defaultMessage="Reload" />
                            </button>
                        ) : null}
                        <NavLink
                            to={'/'}
                            className="inline-block rounded-md bg-[var(--text)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                        >
                            <FormattedMessage id="error.home" defaultMessage="Go back home" />
                        </NavLink>
                    </div>
                </div>
                {/* A question mark with a loose ball: the page asked for does not exist. The figure draws its own
                    ground and solids, so it needs a bordered plate: without one its black fill reads as
                    stray blobs on the page colour. */}
                {is404 ? (
                    <div
                        className="order-1 mx-auto w-56 overflow-hidden rounded-2xl border border-[var(--line)] lg:order-2 lg:w-full"
                        style={{ background: pageIsDark() ? '#08090a' : '#ffffff' }}
                    >
                        <Suspense fallback={<div className="aspect-square" />}>
                            <Query
                                theme={pageIsDark() ? 'dark' : 'light'}
                                label="A question mark whose ball rolls after the pointer"
                            />
                        </Suspense>
                    </div>
                ) : null}
            </div>
        </main>
    );
}

export default function ErrorPage() {
    const error = useRouteError();
    // The detail pages (blog, case study, segment) throw a bare Response while rendering, which React Router does not wrap
    // as an ErrorResponse: without the second test a mistyped address showed the "failed to render" page.
    const is404 =
        (isRouteErrorResponse(error) || error instanceof Response) && error.status === 404;
    const offline = CHUNK_FAILED.test(error?.message || '');
    const copy = is404 ? COPY[404] : offline ? COPY.offline : COPY[500];
    const intl = useIntl();

    return (
        <ErrorLayout
            heading={intl.formatMessage(copy.heading)}
            body={intl.formatMessage(copy.body)}
            status={is404 ? '404 Not Found' : offline ? '' : '500 Internal Server Error'}
            reload={offline}
            is404={is404}
        />
    );
}
