import { useIntl } from 'react-intl';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { BLOG_POSTS, BLOG_COPY, readingMinutes } from '../../../../server/src/seo/blog.js';

// tells the layout the browser is already animating this navigation
const MORPH = { morph: true };

export default function BlogPage() {
    const { locale } = useIntl();
    usePublicPageMeta('/blog');
    const copy = BLOG_COPY[locale];
    return (
        <div className="pw">
            <div className="page cs-page bl-page" style={{ padding: 0 }}>
                <header className="page-h">
                    <h1>{copy.h1}</h1>
                    <p className="lead">{copy.lead}</p>
                </header>
                <div className="bl-list">
                    {BLOG_POSTS.map((p) => (
                        <article className="bl-card" key={p.slug}>
                            <Link
                                className="bl-cover"
                                to={`/blog/${p.slug}`}
                                tabIndex={-1}
                                viewTransition
                                state={MORPH}
                            >
                                <img
                                    src={p.cover}
                                    alt={p.coverAlt[locale]}
                                    style={{ viewTransitionName: `cover-${p.slug}` }}
                                    width="1200"
                                    height="630"
                                    loading="lazy"
                                />
                            </Link>
                            <div className="bl-body">
                                <p className="bl-meta">
                                    <time dateTime={p.date}>
                                        {new Date(p.date).toLocaleDateString(locale, {
                                            dateStyle: 'long',
                                        })}
                                    </time>
                                    <span aria-hidden="true">·</span>
                                    <span>{copy.minutes(readingMinutes(p[locale]))}</span>
                                </p>
                                <h2>
                                    <Link to={`/blog/${p.slug}`} viewTransition state={MORPH}>
                                        {p[locale].title}
                                    </Link>
                                </h2>
                                <p className="bl-desc">{p[locale].description}</p>
                                <Link
                                    className="btn"
                                    to={`/blog/${p.slug}`}
                                    viewTransition
                                    state={MORPH}
                                >
                                    {copy.read}
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
