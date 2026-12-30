import { useEffect, useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { IDENTITY, SOCIALS } from '../../utils/identity.js';
import { Link } from '../../i18n/router-links.jsx';
import AvailabilityTimeline from '../../components/availability-timeline.jsx';

const notes = {
    email: {
        id: 'contact.noteEmail',
        defaultMessage: 'Best for project work. I read it every day.',
    },
    github: {
        id: 'contact.noteGithub',
        defaultMessage: 'Everything I build in the open.',
    },
    linkedin: {
        id: 'contact.noteLinkedin',
        defaultMessage: 'Work history, if you need it.',
    },
};

const facts = [
    {
        label: 'contact.replyTime',
        defaultMessage: 'Reply time',
        value: { id: 'contact.replyTimeValue', defaultMessage: '1-2 days' },
    },
    {
        label: 'contact.location',
        defaultMessage: 'Location',
        value: { id: 'contact.locationValue', defaultMessage: 'Carinthia, Austria' },
    },
    {
        label: 'contact.availability',
        defaultMessage: 'Availability',
        // Said the same way on /services: a plain "open to work" sat next to a timeline showing military service.
        value: {
            id: 'services.page.availability',
            defaultMessage: 'Small jobs now · larger projects from April 2027',
        },
    },
];

// What makes a first message answerable. Each gets its own hue so the three scan apart.
const hints = [
    {
        hue: 255,
        title: { id: 'contact.hintGoal', defaultMessage: 'What it should do' },
        text: {
            id: 'contact.hintGoalText',
            defaultMessage: 'Two or three sentences about the job the site or app has.',
        },
        path: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8',
    },
    {
        hue: 150,
        title: { id: 'contact.hintExisting', defaultMessage: 'What exists already' },
        text: {
            id: 'contact.hintExistingText',
            defaultMessage: 'An old website, a domain, texts, photos or a logo.',
        },
        path: 'M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z',
    },
    {
        hue: 60,
        title: { id: 'contact.hintDate', defaultMessage: 'By when' },
        text: {
            id: 'contact.hintDateText',
            defaultMessage: 'A date you need it by, or that there is no hurry.',
        },
        path: 'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 11h16M9 3v5M15 3v5',
    },
];

const byEmailFirst = [...SOCIALS].sort((a, b) => (b.key === 'email') - (a.key === 'email'));

function Channel({ social, note }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return undefined;

        const id = setTimeout(() => setCopied(false), 1600);

        return () => clearTimeout(id);
    }, [copied]);

    const inner = (
        <>
            <span
                className="tint-ico mt-0.5"
                style={{ '--hue': social.key === 'email' ? 255 : 300 }}
            >
                <social.Icon className="h-4 w-4" />
            </span>

            <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-[var(--text)]">{social.label}</span>

                <span className="mt-0.5 block break-all font-mono text-sm text-[var(--accent)]">
                    {social.copy && copied ? (
                        <FormattedMessage
                            id="contact.copied"
                            defaultMessage="Copied to clipboard"
                        />
                    ) : (
                        social.value
                    )}
                </span>

                <span className="mt-1 block text-sm text-[var(--muted)]">
                    <FormattedMessage id={note.id} defaultMessage={note.defaultMessage} />
                </span>
            </span>
        </>
    );

    const cls =
        'group flex w-full items-start gap-4 border-b border-[var(--line)] py-4 text-left first:pt-0 last:border-0 last:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]';

    if (!social.href) {
        return (
            <button
                type="button"
                onClick={() =>
                    navigator.clipboard.writeText(social.copy).then(
                        () => setCopied(true),
                        () => setCopied(false),
                    )
                }
                aria-label={`Copy Discord handle ${social.value}`}
                className={`${cls} cursor-pointer`}
            >
                {inner}
            </button>
        );
    }

    return (
        <a
            href={social.href}
            target={social.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            className={cls}
        >
            {inner}
        </a>
    );
}

export default function ContactPage() {
    usePublicPageMeta('/contact');

    return (
        <div className="animate-fade-up mx-auto max-w-5xl">
            <h1 className="text-4xl font-extrabold text-[var(--text)]">
                <FormattedMessage id="contact.title" defaultMessage="Get in touch" />
            </h1>

            <p className="mt-4 leading-7 text-[var(--muted)]">
                <FormattedMessage
                    id="contact.description"
                    defaultMessage="Freelance work, collaboration, or a question about something I built. Pick whichever channel suits you. I usually reply within a day or two."
                />
            </p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
                <section className="contact-card flex flex-col rounded-lg p-6">
                    <div className="m-list">
                        {byEmailFirst.map((social) => (
                            <Channel key={social.key} social={social} note={notes[social.key]} />
                        ))}
                    </div>

                    <a href={`mailto:${IDENTITY.email}`} className="contact-mail">
                        <FormattedMessage id="contact.writeEmail" defaultMessage="Write an email" />
                    </a>
                </section>

                <section className="contact-card rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-[var(--text)]">
                        <FormattedMessage
                            id="contact.hintsTitle"
                            defaultMessage="Helpful in your first message"
                        />
                    </h2>

                    <ul className="mt-5 grid gap-5">
                        {hints.map((hint) => (
                            <li key={hint.title.id} className="flex gap-4">
                                <span className="tint-ico" style={{ '--hue': hint.hue }}>
                                    <svg
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d={hint.path} />
                                    </svg>
                                </span>

                                <span className="min-w-0">
                                    <span className="block text-sm font-semibold text-[var(--text)]">
                                        <FormattedMessage {...hint.title} />
                                    </span>
                                    <span className="mt-1 block text-sm text-[var(--muted)]">
                                        <FormattedMessage {...hint.text} />
                                    </span>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <Link to="/services" className="contact-more">
                        <FormattedMessage
                            id="contact.seeServices"
                            defaultMessage="See services and prices"
                        />
                    </Link>
                </section>
            </div>

            <AvailabilityTimeline showIntro={false} showServicesLink={false} />

            <dl className="contact-facts mt-6 grid gap-px overflow-hidden rounded-lg sm:grid-cols-3">
                {facts.map(({ label, defaultMessage, value }) => (
                    <div key={label} className="bg-[var(--surface)] p-5">
                        <dt className="text-xs text-[var(--muted)]">
                            <FormattedMessage id={label} defaultMessage={defaultMessage} />
                        </dt>

                        <dd className="mt-1.5 text-sm font-medium text-[var(--text)]">
                            <FormattedMessage id={value.id} defaultMessage={value.defaultMessage} />
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
