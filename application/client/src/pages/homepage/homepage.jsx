import { FormattedMessage, useIntl } from 'react-intl';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { useApiList } from '../../hooks/useApiList.js';
import { localize } from '../../i18n/localize.js';
import { Link } from '../../i18n/router-links.jsx';
import { ProjectCard } from '../../components/design-bits.jsx';
import RunningNow from '../../components/running-now.jsx';
import '../../proto.css';
import ActivityHeatmap from '../../components/activity-heatmap.jsx';
import { IDENTITY } from '../../utils/identity.js';
import {
    SiJavascript,
    SiTypescript,
    SiReact,
    SiAngular,
    SiTailwindcss,
    SiNodedotjs,
    SiExpress,
    SiSpringboot,
    SiOpenjdk,
    SiKotlin,
    SiDotnet,
    SiDocker,
    SiGithubactions,
    SiMongodb,
    SiPostgresql,
    SiGit,
} from 'react-icons/si';

import { FaDatabase } from 'react-icons/fa';

// react-icons ships no Azure mark (the brand set dropped it), so the logo is drawn here.
const SiAzure = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
        <path d="M13.05 2 6.6 7.9 1 21.7h5.1zm.9 1.6L11 11.3l5.7 7.1-10.6 1.6H23z" />
    </svg>
);

const technologies_list = [
    {
        name: 'JavaScript',
        icon: SiJavascript,
        color: '#F7DF1E',
    },
    {
        name: 'TypeScript',
        icon: SiTypescript,
        color: '#3178C6',
    },
    {
        name: 'React',
        icon: SiReact,
        color: '#61DAFB',
    },
    {
        name: 'Angular',
        icon: SiAngular,
        color: '#DD0031',
    },
    {
        name: 'Tailwind CSS',
        icon: SiTailwindcss,
        color: '#06B6D4',
    },

    {
        name: 'Node.js',
        icon: SiNodedotjs,
        color: '#339933',
    },
    {
        name: 'Express',
        icon: SiExpress,
        // Monochrome marks have no brand colour of their own — pinning them to white
        // makes them vanish on the light theme, so they ride the text token instead.
        color: 'var(--text)',
    },
    {
        name: 'Spring Boot',
        icon: SiSpringboot,
        color: '#6DB33F',
    },
    {
        name: 'Java',
        icon: SiOpenjdk,
        color: '#ED8B00',
    },
    {
        name: 'Kotlin',
        icon: SiKotlin,
        color: '#7F52FF',
    },
    {
        name: '.NET Core',
        icon: SiDotnet,
        color: '#512BD4',
    },

    {
        name: 'Docker',
        icon: SiDocker,
        color: '#2496ED',
    },
    {
        name: 'Azure',
        icon: SiAzure,
        color: '#0078D4',
    },
    {
        name: 'GitHub Actions',
        icon: SiGithubactions,
        color: 'var(--text)',
    },
    {
        name: 'MongoDB',
        icon: SiMongodb,
        color: '#47A248',
    },
    {
        name: 'PostgreSQL',
        icon: SiPostgresql,
        color: '#4169E1',
    },
    {
        name: 'SQL',
        icon: FaDatabase,
        color: 'var(--text)',
    },
    {
        name: 'Git',
        icon: SiGit,
        color: '#F05032',
    },
];

export default function Homepage() {
    const intl = useIntl();
    usePublicPageMeta('/');

    const [projects] = useApiList('/api/projects');
    const [technologies] = useApiList('/api/technologies');
    const tech = Object.fromEntries(technologies.map((t) => [t._id, t.tech]));
    const featured = ['Metrion', 'NetViz', 'Nutrilens']
        .map((t) => projects.find((p) => p.title === t))
        .filter(Boolean)
        .map((p) => localize(p, intl.locale));

    return (
        <>
            <div className="pw">
                <div className="page" style={{ padding: 0 }}>
                    <section className="hero2">
                        <div className="hero2-main">
                            <div className="who">
                                <img
                                    src="/profile-image.webp"
                                    alt={intl.formatMessage(
                                        {
                                            id: 'homepage.portraitAlt',
                                            defaultMessage: '{name}, portrait',
                                        },
                                        { name: IDENTITY.name },
                                    )}
                                    width="76"
                                    height="76"
                                    fetchPriority="high"
                                />
                                <span>
                                    <strong>Phillip</strong>
                                    <br />
                                    <FormattedMessage
                                        id="homepage.role"
                                        defaultMessage="Computer science graduate and fullstack developer, Carinthia, Austria"
                                    />
                                </span>
                            </div>
                            <h1>
                                <FormattedMessage
                                    id="homepage.headline"
                                    defaultMessage="I make software that <em>does what it says.</em>"
                                    values={{ em: (chunks) => <em>{chunks}</em> }}
                                />
                            </h1>
                            <p className="lead">
                                <FormattedMessage
                                    id="homepage.bio"
                                    defaultMessage="I'm Phillip from Carinthia, and this year I finished a computer science HTL. I build and run full-stack products myself, from the code to the server, and the one to try first is NetViz, right below. I like it most where data and machine learning meet everyday software. Outside the code I climb and hike. More on <link>LinkedIn</link>."
                                    values={{
                                        link: (chunks) => (
                                            <a
                                                href={IDENTITY.linkedInUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="acc"
                                            >
                                                {chunks}
                                            </a>
                                        ),
                                    }}
                                />
                            </p>
                            <div className="hero2-links">
                                <Link to="/contact">
                                    <FormattedMessage
                                        id="homepage.cta.contact"
                                        defaultMessage="Start a conversation"
                                    />
                                </Link>
                                <Link to="/projects">
                                    <FormattedMessage
                                        id="homepage.cta.work"
                                        defaultMessage="Read the work"
                                    />
                                </Link>
                                <Link to="/career">
                                    <FormattedMessage
                                        id="homepage.cta.career"
                                        defaultMessage="Career &amp; education"
                                    />
                                </Link>
                            </div>
                        </div>
                        <RunningNow />
                    </section>

                    <section className="nv-demo">
                        <h2 className="sec-label">
                            <FormattedMessage
                                id="homepage.demo.label"
                                defaultMessage="Try it live"
                            />
                        </h2>
                        <a
                            className="nv-demo-frame"
                            href="https://netviz.woofi-developments.at"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <video
                                src="/shots/netviz-demo.mp4"
                                poster="/shots/netviz-demo-poster.webp"
                                width="1600"
                                height="858"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                aria-label={intl.formatMessage({
                                    id: 'homepage.demo.alt',
                                    defaultMessage:
                                        'A 40 second tour of NetViz: the network builder, live packet capture and the CIDR calculator',
                                })}
                            />
                        </a>
                        <p className="nv-demo-note">
                            <FormattedMessage
                                id="homepage.demo.note"
                                defaultMessage="NetViz, a network designer and packet simulator that runs in the browser. No signup. <link>Open it</link>"
                                values={{
                                    link: (chunks) => (
                                        <a
                                            href="https://netviz.woofi-developments.at"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="acc"
                                        >
                                            {chunks}
                                        </a>
                                    ),
                                }}
                            />
                        </p>
                    </section>

                    <section>
                        <h2 className="sec-label">
                            <FormattedMessage
                                id="homepage.selected"
                                defaultMessage="Selected work"
                            />
                        </h2>
                        <div className="pgrid bento">
                            {featured.map((p, i) => (
                                <ProjectCard
                                    key={p._id}
                                    p={p}
                                    tech={tech}
                                    lead={i === 0}
                                    maxTags={3}
                                />
                            ))}
                        </div>
                        <Link className="btn ghost more" to="/projects">
                            <FormattedMessage
                                id="homepage.allProjects"
                                defaultMessage="All {count} projects →"
                                values={{ count: projects.length }}
                            />
                        </Link>
                    </section>

                    <section>
                        <h2 className="sec-label">
                            <FormattedMessage id="homepage.activity" defaultMessage="Activity" />
                        </h2>
                        <ActivityHeatmap />
                    </section>

                    <section>
                        <h2 className="sec-label">
                            <FormattedMessage
                                id="homepage.techHeading"
                                defaultMessage="Technologies I use"
                            />
                        </h2>
                        <div
                            className="tech-row"
                            aria-label={intl.formatMessage({
                                id: 'homepage.techHeading',
                                defaultMessage: 'Technologies I use',
                            })}
                        >
                            <div className="tech-track">
                                {[0, 1].map((copy) => (
                                    <ul className="tech-set" key={copy} aria-hidden={copy === 1}>
                                        {technologies_list.map(({ name, icon: Icon, color }) => (
                                            <li className="tech" key={name}>
                                                <Icon
                                                    aria-hidden="true"
                                                    className="tico"
                                                    style={{ color }}
                                                />
                                                {name}
                                            </li>
                                        ))}
                                    </ul>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
