import { useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { localize } from '../../i18n/localize.js';
import {
    CheckIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import { authHeaders, isAdmin } from '../../utils/auth.js';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { IDENTITY } from '../../utils/identity.js';
import { translationToForm, translationToPayload } from '../../utils/translation-form.js';
import { FormField } from '../../components/form-field.jsx';
import { useRevealForm } from '../../hooks/useRevealForm.js';

// A service is written in German; the English version is edited alongside it.
const TRANSLATION_FIELDS = [
    { key: 'title' },
    { key: 'description' },
    { key: 'deliverables', list: true },
    { key: 'duration' },
];

const CATEGORIES = [
    { id: 'web', labelId: 'services.category.web', defaultLabel: 'Web' },
    { id: 'mobile', labelId: 'services.category.mobile', defaultLabel: 'Mobile' },
    { id: 'desktop', labelId: 'services.category.desktop', defaultLabel: 'Desktop' },
    { id: 'other', labelId: 'services.category.other', defaultLabel: 'Other' },
];

const EMPTY_FORM = {
    _id: null,
    title: '',
    description: '',
    category: 'web',
    deliverables: '',
    priceFrom: 0,
    hourlyRate: 30,
    duration: '',
    order: 0,
    published: true,
    translation: translationToForm(undefined, 'en', TRANSLATION_FIELDS),
};

/** The API stores deliverables as an array; the form edits them as one line per item. */
function toForm(service) {
    return {
        ...EMPTY_FORM,
        ...service,
        deliverables: (service.deliverables || []).join('\n'),
        translation: translationToForm(service.translations, 'en', TRANSLATION_FIELDS),
    };
}

function toPayload(form) {
    return {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        deliverables: form.deliverables
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean),
        priceFrom: Number(form.priceFrom) || 0,
        hourlyRate: Number(form.hourlyRate) || 0,
        duration: form.duration.trim(),
        order: Number(form.order) || 0,
        published: Boolean(form.published),
        translations: translationToPayload(
            form.translations,
            'en',
            form.translation,
            TRANSLATION_FIELDS,
        ),
    };
}

export default function ServicesPage() {
    const intl = useIntl();

    usePageMeta(
        intl.formatMessage({ id: 'adminServices.meta.title', defaultMessage: 'Services' }),
        intl.formatMessage({
            id: 'adminServices.meta.description',
            defaultMessage:
                'Websites, web apps, Android apps in Kotlin and desktop GUIs with JavaFX or .NET. What I build and what it costs.',
        }),
    );

    const [services, setServices] = useState([]);
    const [admin] = useState(() => isAdmin());
    const [form, setForm] = useState(null);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let active = true;

        fetch('/api/services')
            .then((res) => (res.ok ? res.json() : { items: [] }))
            .then((body) => {
                if (active) setServices(body.items);
            })
            .catch(() => {
                if (active)
                    setError(
                        intl.formatMessage({
                            id: 'adminServices.error.load',
                            defaultMessage: 'Could not load services.',
                        }),
                    );
            });

        return () => {
            active = false;
        };
    }, [intl]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.title.trim() || !form.description.trim()) {
            setError(
                intl.formatMessage({
                    id: 'services.error.required',
                    defaultMessage: 'Title and description are required.',
                }),
            );
            return;
        }

        setSaving(true);
        setError('');

        const editing = Boolean(form._id);
        const url = editing ? `/api/services/${form._id}` : '/api/services';

        try {
            const res = await fetch(url, {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json', ...authHeaders() },
                body: JSON.stringify(toPayload(form)),
            });

            if (!res.ok) {
                const payload = await res.json().catch(() => ({}));
                setError(
                    payload.message ||
                        intl.formatMessage({
                            id: 'adminServices.error.save',
                            defaultMessage: 'Saving failed.',
                        }),
                );
                return;
            }

            const saved = await res.json();

            setServices((current) => {
                const next = editing
                    ? current.map((s) => (s._id === saved._id ? saved : s))
                    : [...current, saved];

                return next.sort((a, b) => a.order - b.order || a.priceFrom - b.priceFrom);
            });

            setForm(null);
        } catch (_err) {
            setError(
                intl.formatMessage({
                    id: 'adminServices.error.network',
                    defaultMessage: 'Could not reach the server.',
                }),
            );
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(service) {
        if (
            !window.confirm(
                intl.formatMessage(
                    { id: 'adminServices.confirmDelete', defaultMessage: 'Delete "{title}"?' },
                    { title: service.title },
                ),
            )
        )
            return;

        try {
            const res = await fetch(`/api/services/${service._id}`, {
                method: 'DELETE',
                headers: { ...authHeaders() },
            });

            if (!res.ok && res.status !== 204) {
                setError(
                    intl.formatMessage({
                        id: 'adminServices.error.delete',
                        defaultMessage: 'Deleting failed.',
                    }),
                );
                return;
            }

            setServices((current) => current.filter((s) => s._id !== service._id));
        } catch (_err) {
            setError(
                intl.formatMessage({
                    id: 'adminServices.error.network',
                    defaultMessage: 'Could not reach the server.',
                }),
            );
        }
    }

    // Visitors only ever see published entries; I see the drafts too, marked as such.
    const visible = admin ? services : services.filter((s) => s.published);
    const rate = services.find((s) => s.hourlyRate)?.hourlyRate;

    return (
        <div className="animate-fade-up mx-auto w-full max-w-5xl">
            <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                    <p className="font-mono text-xs text-[var(--accent)]">
                        <FormattedMessage id="services.label" defaultMessage="What I build" />
                    </p>

                    <h1 className="mt-4 text-4xl font-extrabold text-[var(--text)]">
                        <FormattedMessage id="services.title" defaultMessage="Services" />
                    </h1>

                    <p className="mt-4 leading-7 text-[var(--muted)]">
                        <FormattedMessage
                            id="services.intro"
                            defaultMessage="Websites, web applications, Android apps in Kotlin and desktop interfaces with JavaFX or .NET. These prices are starting points. What a project costs depends on what it has to do, and I can only say that after we have talked."
                        />
                    </p>
                </div>

                {admin && !form && (
                    <button
                        type="button"
                        onClick={() => setForm({ ...EMPTY_FORM })}
                        className="inline-flex cursor-pointer items-center gap-2 self-start rounded-lg bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                        <PlusIcon className="h-4 w-4" />
                        <FormattedMessage id="services.new" defaultMessage="New service" />
                    </button>
                )}
            </section>

            {rate ? (
                <p className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono text-sm text-[var(--muted)]">
                    <FormattedMessage
                        id="services.hourlyRate"
                        defaultMessage="Hourly rate: {rate} € / h"
                        values={{ rate }}
                    />
                </p>
            ) : null}

            {error && !form && (
                <p
                    role="alert"
                    className="mt-6 rounded-lg border border-[var(--down)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--down)]"
                >
                    {error}
                </p>
            )}

            {admin && form && (
                <ServiceForm
                    form={form}
                    setForm={setForm}
                    saving={saving}
                    error={error}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setForm(null);
                        setError('');
                    }}
                />
            )}

            <section className="mt-10 grid gap-5 sm:grid-cols-2">
                {visible.map((service) => (
                    <ServiceCard
                        key={service._id}
                        service={service}
                        admin={admin}
                        onEdit={() => setForm(toForm(service))}
                        onDelete={() => handleDelete(service)}
                    />
                ))}
            </section>

            <p className="mt-12 max-w-[62ch] leading-7 text-[var(--muted)]">
                <FormattedMessage
                    id="services.note"
                    defaultMessage="Write to me with a few lines about what the thing should do and I reply with what it would take. Small jobs fit in now, bigger projects start in April 2027."
                />{' '}
                <a className="text-[var(--accent)] underline" href={`mailto:${IDENTITY.email}`}>
                    {IDENTITY.email}
                </a>
            </p>
        </div>
    );
}

function ServiceCard({ service: record, admin, onEdit, onDelete }) {
    const { locale } = useIntl();
    // shown in the reader's language; editing still gets the record as written
    const service = localize(record, locale);
    const category = CATEGORIES.find((c) => c.id === service.category);

    return (
        <article className="flex flex-col rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="font-mono text-2xs text-[var(--accent)]">
                        {category && (
                            <FormattedMessage
                                id={category.labelId}
                                defaultMessage={category.defaultLabel}
                            />
                        )}
                        {!service.published && ' · draft'}
                    </p>

                    <h2 className="mt-2 text-xl font-bold text-[var(--text)]">{service.title}</h2>
                </div>

                {admin && (
                    <div className="flex shrink-0 gap-1">
                        <button
                            type="button"
                            onClick={onEdit}
                            aria-label={`Edit ${service.title}`}
                            className="cursor-pointer rounded-md border border-[var(--line)] p-1.5 text-[var(--muted)] transition hover:text-[var(--text)]"
                        >
                            <PencilSquareIcon className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={onDelete}
                            aria-label={`Delete ${service.title}`}
                            className="cursor-pointer rounded-md border border-[var(--line)] p-1.5 text-[var(--muted)] transition hover:text-[var(--down)]"
                        >
                            <TrashIcon className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </div>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{service.description}</p>

            {service.deliverables?.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                    {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-2 text-sm text-[var(--text)]">
                            <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--live)]" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--line)] pt-4">
                <p className="font-mono text-sm text-[var(--text)]">
                    {service.priceFrom > 0 ? (
                        <FormattedMessage
                            id="services.priceFrom"
                            defaultMessage="from {price} €"
                            values={{ price: service.priceFrom }}
                        />
                    ) : (
                        <FormattedMessage
                            id="services.byTheHour"
                            defaultMessage="{rate} € / h"
                            values={{ rate: service.hourlyRate }}
                        />
                    )}
                </p>

                {service.duration && (
                    <p className="font-mono text-2xs text-[var(--muted)]">{service.duration}</p>
                )}
            </div>
        </article>
    );
}

function ServiceForm({ form, setForm, saving, onSubmit, onCancel, error }) {
    const formRef = useRevealForm(form._id);
    const intl = useIntl();
    const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
    const setTranslation = (key, value) =>
        setForm((current) => ({
            ...current,
            translation: { ...current.translation, [key]: value },
        }));

    return (
        <form
            ref={formRef}
            onSubmit={onSubmit}
            className="mt-8 scroll-mt-24 space-y-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[var(--text)]">
                    {form._id ? (
                        <FormattedMessage id="services.form.edit" defaultMessage="Edit service" />
                    ) : (
                        <FormattedMessage id="services.form.new" defaultMessage="New service" />
                    )}
                </h2>

                <button
                    type="button"
                    onClick={onCancel}
                    aria-label={intl.formatMessage({
                        id: 'adminServices.close',
                        defaultMessage: 'Close',
                    })}
                    className="cursor-pointer rounded-md border border-[var(--line)] p-1.5 text-[var(--muted)] transition hover:text-[var(--text)]"
                >
                    <XMarkIcon className="h-4 w-4" />
                </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.title',
                        defaultMessage: 'Title',
                    })}
                    required
                >
                    <input
                        value={form.title}
                        onChange={(e) => set('title', e.target.value)}
                        className={INPUT}
                    />
                </FormField>

                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.category',
                        defaultMessage: 'Category',
                    })}
                >
                    <select
                        value={form.category}
                        onChange={(e) => set('category', e.target.value)}
                        className={INPUT}
                    >
                        {CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.defaultLabel}
                            </option>
                        ))}
                    </select>
                </FormField>
            </div>

            <FormField
                label={intl.formatMessage({
                    id: 'adminServices.field.description',
                    defaultMessage: 'Description',
                })}
                required
            >
                <textarea
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    rows={3}
                    className={INPUT}
                />
            </FormField>

            <FormField
                label={intl.formatMessage({
                    id: 'adminServices.field.deliverables',
                    defaultMessage: 'Deliverables (one per line)',
                })}
            >
                <textarea
                    value={form.deliverables}
                    onChange={(e) => set('deliverables', e.target.value)}
                    rows={4}
                    className={`${INPUT} font-mono text-sm`}
                />
            </FormField>

            <div className="grid gap-5 sm:grid-cols-4">
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.from',
                        defaultMessage: 'From (€)',
                    })}
                >
                    <input
                        type="number"
                        min="0"
                        value={form.priceFrom}
                        onChange={(e) => set('priceFrom', e.target.value)}
                        className={INPUT}
                    />
                </FormField>

                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.hourly',
                        defaultMessage: 'Hourly rate (€)',
                    })}
                >
                    <input
                        type="number"
                        min="0"
                        value={form.hourlyRate}
                        onChange={(e) => set('hourlyRate', e.target.value)}
                        className={INPUT}
                    />
                </FormField>

                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.duration',
                        defaultMessage: 'Duration',
                    })}
                >
                    <input
                        value={form.duration}
                        onChange={(e) => set('duration', e.target.value)}
                        placeholder={intl.formatMessage({
                            id: 'adminServices.placeholder.duration',
                            defaultMessage: '2–4 weeks',
                        })}
                        className={INPUT}
                    />
                </FormField>

                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.order',
                        defaultMessage: 'Order',
                    })}
                >
                    <input
                        type="number"
                        value={form.order}
                        onChange={(e) => set('order', e.target.value)}
                        className={INPUT}
                    />
                </FormField>
            </div>

            <fieldset className="space-y-5 rounded-lg border border-[var(--line)] p-4">
                <legend className="px-2 text-sm font-semibold text-[var(--text)]">
                    English version (shown on the English site; blank fields fall back to the German
                    text)
                </legend>
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.titleEn',
                        defaultMessage: 'Title (English)',
                    })}
                >
                    <input
                        value={form.translation.title}
                        onChange={(e) => setTranslation('title', e.target.value)}
                        className={INPUT}
                    />
                </FormField>
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.descriptionEn',
                        defaultMessage: 'Description (English)',
                    })}
                >
                    <textarea
                        value={form.translation.description}
                        onChange={(e) => setTranslation('description', e.target.value)}
                        rows={3}
                        className={INPUT}
                    />
                </FormField>
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.deliverablesEn',
                        defaultMessage: 'Deliverables (English, one per line)',
                    })}
                >
                    <textarea
                        value={form.translation.deliverables}
                        onChange={(e) => setTranslation('deliverables', e.target.value)}
                        rows={4}
                        className={`${INPUT} font-mono text-sm`}
                    />
                </FormField>
                <FormField
                    label={intl.formatMessage({
                        id: 'adminServices.field.durationEn',
                        defaultMessage: 'Duration (English)',
                    })}
                >
                    <input
                        value={form.translation.duration}
                        onChange={(e) => setTranslation('duration', e.target.value)}
                        placeholder={intl.formatMessage({
                            id: 'adminServices.placeholder.duration',
                            defaultMessage: '2–4 weeks',
                        })}
                        className={INPUT}
                    />
                </FormField>
            </fieldset>

            <label className="flex items-center gap-2 text-sm text-[var(--text)]">
                <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => set('published', e.target.checked)}
                    className="h-4 w-4 rounded border-[var(--line)]"
                />
                <FormattedMessage id="adminServices.published" defaultMessage="Published" />
            </label>

            {error && (
                <p role="alert" className="text-sm text-[var(--down)]">
                    {error}
                </p>
            )}

            <div className="flex gap-3 border-t border-[var(--line)] pt-5">
                <button
                    type="submit"
                    disabled={saving}
                    className="cursor-pointer rounded-md bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 disabled:opacity-50"
                >
                    {saving
                        ? intl.formatMessage({
                              id: 'adminServices.saving',
                              defaultMessage: 'Saving…',
                          })
                        : intl.formatMessage({ id: 'adminServices.save', defaultMessage: 'Save' })}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="cursor-pointer rounded-md border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                    <FormattedMessage id="adminServices.cancel" defaultMessage="Cancel" />
                </button>
            </div>
        </form>
    );
}

const INPUT =
    'w-full rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none transition focus:border-[var(--accent)]';
