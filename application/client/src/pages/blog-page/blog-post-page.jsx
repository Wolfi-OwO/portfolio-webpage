import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import {
    BLOG_COPY,
    postBySlug,
    readingMinutes,
    paragraphs,
} from '../../../../server/src/seo/blog.js';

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
            <div className="page cs-page bl-page" style={{ padding: 0 }}>
                <Link className="cs-back" to="/blog">
                    ← {copy.back}
                </Link>
                <header className="bl-head">
                    <p className="bl-meta">
                        <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString(locale, { dateStyle: 'long' })}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{copy.minutes(readingMinutes(text))}</span>
                    </p>
                    <h1>{text.title}</h1>
                    <p className="lead">{text.intro}</p>
                </header>
                <figure className="bl-hero">
                    <img
                        src={post.cover}
                        alt={post.coverAlt[locale]}
                        style={{ viewTransitionName: `cover-${post.slug}` }}
                        width="1200"
                        height="630"
                        fetchPriority="high"
                    />
                </figure>
                <div className="bl-layout">
                    <article className="bl-article">
                        {text.sections.map((s, i) => (
                            <section id={`s${i + 1}`} key={s.title}>
                                <h2>{s.title}</h2>
                                {paragraphs(s.body).map((b) => (
                                    <p key={b}>{b}</p>
                                ))}
                            </section>
                        ))}
                        <p className="bl-closing">{text.closing}</p>
                        <div className="cs-links">
                            <Link className="btn primary" to="/contact">
                                {copy.cta}
                            </Link>
                        </div>
                    </article>
                    <nav className="bl-toc" aria-label={copy.toc}>
                        <p>{copy.toc}</p>
                        <ol>
                            {text.sections.map((s, i) => (
                                <li key={s.title}>
                                    <a href={`#s${i + 1}`}>{s.title}</a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>
            </div>
        </div>
    );
}
