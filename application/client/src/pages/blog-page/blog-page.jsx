import { useIntl } from 'react-intl';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { BLOG_POSTS, BLOG_COPY } from '../../../../server/src/seo/blog.js';

export default function BlogPage() {
    const { locale } = useIntl();
    usePublicPageMeta('/blog');
    const copy = BLOG_COPY[locale];
    return (
        <div className="pw">
            <div className="page cs-page" style={{ padding: 0 }}>
                <header className="page-h">
                    <h1>{copy.h1}</h1>
                    <p className="lead">{copy.lead}</p>
                </header>
                <div className="cs-grid">
                    {BLOG_POSTS.map((p) => (
                        <article className="card cs-card" key={p.slug}>
                            <p className="kicker">
                                <time dateTime={p.date}>
                                    {new Date(p.date).toLocaleDateString(locale, {
                                        dateStyle: 'long',
                                    })}
                                </time>
                            </p>
                            <h2>{p[locale].title}</h2>
                            <p>{p[locale].description}</p>
                            <Link className="btn" to={`/blog/${p.slug}`}>
                                {copy.read}
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
