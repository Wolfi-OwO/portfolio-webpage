import { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { useApiList } from '../../hooks/useApiList.js';
import { localizeAll } from '../../i18n/localize.js';
import { isAdmin } from '../../utils/auth.js';
import { Link } from '../../i18n/router-links.jsx';
import { INDEX_COPY } from '../../../../src/seo/case-studies.js';
import { ProjectCard } from '../../components/design-bits.jsx';
import { hasShot, rowSpans } from '../../components/project-layout.js';
import ProjectsAdminPage from './projects-admin-page.jsx';
import { LoadFailed } from '../../components/load-failed.jsx';

const FILTERS = ['All', 'React', 'TypeScript', 'Express', 'Python', 'Docker'];

// Visitors get the new design. Signed in as admin you keep the existing editor (create, edit, delete) until it is folded in.
export default function ProjectsPage() {
    return isAdmin() ? <ProjectsAdminPage /> : <ProjectsView />;
}

function ProjectsView() {
    const intl = useIntl();
    usePublicPageMeta('/projects');
    const [rawProjects, , loaded, failed] = useApiList('/api/projects');
    const projects = localizeAll(rawProjects, intl.locale);
    const [technologies] = useApiList('/api/technologies');
    const [filter, setFilter] = useState('All');
    const tech = Object.fromEntries(technologies.map((t) => [t._id, t.tech]));
    const shown = projects.filter(
        (p) =>
            filter === 'All' ||
            (p.technologies || []).some((id) => (tech[id] || '').startsWith(filter)),
    );
    // Cards with a screenshot lead, then the image-less ones; each group is laid out
    // in its own rows so a text-only card never sits beside a tall image card.
    const visual = shown.filter(hasShot);
    const plain = shown.filter((p) => !hasShot(p));
    const spansV = rowSpans(visual.length);
    const spansP = rowSpans(plain.length);
    return (
        <div className="pw">
            <div className="page wide pr-page" style={{ padding: 0 }}>
                <header className="page-h">
                    <h1>
                        <FormattedMessage
                            id="projects.headline"
                            defaultMessage="Things I've <em>shipped</em>"
                            values={{ em: (chunks) => <em>{chunks}</em> }}
                        />
                    </h1>
                    {loaded && !failed && (
                        <p className="lead">
                            <FormattedMessage
                                id="projects.lead"
                                defaultMessage="{count} projects, from teaching tools to infrastructure. Filter by stack."
                                values={{ count: projects.length }}
                            />
                        </p>
                    )}
                    <p className="lead">
                        <Link to="/case-studies" className="underline underline-offset-4">
                            {INDEX_COPY[intl.locale].h1} →
                        </Link>
                    </p>
                    <div className="chips">
                        {FILTERS.map((c) => (
                            <button
                                key={c}
                                className={filter === c ? 'on' : ''}
                                aria-pressed={filter === c}
                                onClick={() => setFilter(c)}
                            >
                                {c === 'All'
                                    ? intl.formatMessage({
                                          id: 'projects.filterAll',
                                          defaultMessage: 'All',
                                      })
                                    : c}
                            </button>
                        ))}
                    </div>
                </header>
                <div className="pgrid">
                    {visual.map((p, i) => (
                        <ProjectCard key={p._id} p={p} tech={tech} span={spansV[i]} level={2} />
                    ))}
                    {plain.map((p, i) => (
                        <ProjectCard key={p._id} p={p} tech={tech} span={spansP[i]} level={2} />
                    ))}
                </div>
                {failed && <LoadFailed />}
                {loaded && !failed && shown.length === 0 && (
                    <p className="muted">
                        <FormattedMessage
                            id="projects.empty"
                            defaultMessage="Nothing with {filter} yet."
                            values={{ filter }}
                        />
                    </p>
                )}
            </div>
        </div>
    );
}
