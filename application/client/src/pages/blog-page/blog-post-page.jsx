import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { BLOG_COPY, postBySlug } from '../../../../server/src/seo/blog.js';

export default function BlogPostPage() {
    const { slug } = useParams();
    const post = postBySlug(slug);
    if (!post) throw new Response('Not Found', { status: 404 });
    return <Post post={post} />;
}

function Post({ post }) {
    const { locale } = useIntl();
    usePublicPageMeta(`/blog/${post.slug}`);
    const copy = BLOG_COPY[locale];
    const text = post[locale];
    return (
        <div className="pw">
            <div className="page cs-page" style={{ padding: 0 }}>
                <Link className="cs-back" to="/blog">
                    ← {copy.back}
                </Link>
                <header className="page-h">
                    <p className="kicker">
                        <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString(locale, { dateStyle: 'long' })}
                        </time>
                    </p>
                    <h1>{text.title}</h1>
                    <p className="lead">{text.intro}</p>
                </header>
                {text.sections.map((s) => (
                    <section className="cs-section" key={s.title}>
                        <h2>{s.title}</h2>
                        <p className="cs-prose">{s.body}</p>
                    </section>
                ))}
                <section className="cs-section">
                    <p className="cs-prose">{text.closing}</p>
                    <div className="cs-links">
                        <Link className="btn" to="/contact">
                            {copy.cta}
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
