import { useIntl } from 'react-intl';
import { useParams } from 'react-router-dom';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { SEGMENT_COPY, segmentBySlug } from '../../../../server/src/seo/segments.js';

export default function SegmentPage() {
    const { slug } = useParams();
    const segment = segmentBySlug(slug);
    if (!segment) throw new Response('Not Found', { status: 404 });
    return <Segment segment={segment} />;
}

function Segment({ segment }) {
    const { locale } = useIntl();
    usePublicPageMeta(`/for/${segment.slug}`);
    const copy = SEGMENT_COPY[locale];
    const text = segment[locale];
    return (
        <div className="pw">
            <div className="page cs-page" style={{ padding: 0 }}>
                <Link className="cs-back" to="/services">
                    ← {copy.back}
                </Link>
                <header className="page-h">
                    <p className="kicker">{text.name}</p>
                    <h1>{text.h1}</h1>
                    <p className="lead">{text.lead}</p>
                    <div className="cs-links">
                        <Link className="btn" to="/contact">
                            {text.cta} <span>→</span>
                        </Link>
                    </div>
                </header>

                <section className="cs-section">
                    <h2>{copy.problems}</h2>
                    <ol className="cs-decisions">
                        {text.problems.map((d, i) => (
                            <li className="card" key={d.title}>
                                <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{d.title}</h3>
                                <p>{d.body}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="cs-section">
                    <h2>{copy.offer}</h2>
                    <ul className="svc-offer">
                        {text.offer.map((d) => (
                            <li key={d.title}>
                                <h3>{d.title}</h3>
                                <p className="cs-prose">{d.body}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="cs-section">
                    <h2>{copy.process}</h2>
                    <ol className="cs-decisions">
                        {copy.steps.map(([title, body], i) => (
                            <li className="card" key={title}>
                                <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{title}</h3>
                                <p>{body}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="cs-section">
                    <h2>{copy.cases}</h2>
                    <div className="cs-links">
                        <Link className="btn ghost" to="/case-studies">
                            {copy.caseLink}
                        </Link>
                        <Link className="btn" to="/contact">
                            {text.cta} <span>→</span>
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
