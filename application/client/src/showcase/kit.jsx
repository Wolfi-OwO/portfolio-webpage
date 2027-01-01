import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink } from '../i18n/router-links.jsx';
import { useLocale } from '../i18n/LocaleContext.jsx';
import PHOTOS from './photos.json';

/** Picks the text for the language in the address: t('Tables', 'Tische'). */
// eslint-disable-next-line react-refresh/only-export-components -- used by every site next to the components below
export function useT() {
    const { locale } = useLocale();
    return (en, de) => (locale === 'de' ? de : en);
}

/** Whole euros in the notation of the visitor's language. */
// eslint-disable-next-line react-refresh/only-export-components -- see useT
export function useEuro() {
    const { locale } = useLocale();
    return (n, digits = 0) =>
        new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-IE', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
        }).format(n);
}

export function Photo({ id, alt, sizes = '100vw', eager = false, className, pos }) {
    const p = PHOTOS[id];
    const src = (w) => `/showcase/${id}-${w}.webp`;
    return (
        <img
            className={className}
            src={src(p.widths[Math.min(1, p.widths.length - 1)])}
            srcSet={p.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
            sizes={sizes}
            width={p.w}
            height={p.h}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
            style={pos ? { objectPosition: pos } : undefined}
        />
    );
}

/** The licences ask for author, licence and a note that the picture was cropped or resized. */
export function Credits({ ids }) {
    const t = useT();
    return (
        <details className="sx-credits">
            <summary>{t('Picture credits', 'Bildnachweis')}</summary>
            <ul>
                {ids.map((id) => {
                    const p = PHOTOS[id];
                    return (
                        <li key={id}>
                            <a href={p.page}>{p.title}</a>, {p.by},{' '}
                            {p.licUrl ? <a href={p.licUrl}>{p.lic}</a> : p.lic}
                            {p.edited &&
                                t(
                                    ', light added for the night view',
                                    ', Licht für die Nachtansicht ergänzt',
                                )}
                        </li>
                    );
                })}
            </ul>
            {ids.some((id) => !PHOTOS[id].render) && (
                <p>
                    {t(
                        'Photos are from Wikimedia Commons, resized and cropped.',
                        'Die Fotos stammen von Wikimedia Commons, verkleinert und zugeschnitten.',
                    )}
                </p>
            )}
        </details>
    );
}

/**
 * Open state for a site's own menu: Escape closes it and gives the focus back to the button.
 * Each site writes its own markup, so the navigation can look different everywhere.
 */
// eslint-disable-next-line react-refresh/only-export-components -- see useT
export function useMenu() {
    const [open, setOpen] = useState(false);
    const button = useRef(null);
    const id = useId();

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            button.current?.focus();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return {
        open,
        close: () => setOpen(false),
        id,
        buttonProps: {
            ref: button,
            type: 'button',
            'aria-expanded': open,
            'aria-controls': id,
            onClick: () => setOpen((v) => !v),
        },
    };
}

export function SiteHeader({ slug, name, mark, links, cta }) {
    const t = useT();
    const { open, close, id, buttonProps } = useMenu();
    const base = `/showcase/${slug}`;

    return (
        <header className="sx-head" data-open={open}>
            <Link className="sx-brand" to={base}>
                {mark}
                <span translate="no">{name}</span>
            </Link>
            <button {...buttonProps} className="sx-menu">
                {open ? t('Close', 'Schließen') : t('Menu', 'Menü')}
            </button>
            <nav id={id} className="sx-nav" aria-label={name} onClick={close}>
                {links.map(([to, label]) => (
                    <NavLink key={to || 'home'} to={to ? `${base}/${to}` : base} end={!to}>
                        {label}
                    </NavLink>
                ))}
                {cta && (
                    <Link className="sx-cta" to={`${base}/${cta[0]}`}>
                        {cta[1]}
                    </Link>
                )}
            </nav>
        </header>
    );
}

const PHONE = /^[+\d][\d\s/()-]{5,}$/;
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function problem(field, value, t) {
    if (!value.trim()) return field.optional ? '' : field.missing;
    if (field.type === 'tel' && !PHONE.test(value.trim()))
        return t(
            'Please write the number with digits, for example 0660 1234567.',
            'Bitte die Nummer mit Ziffern schreiben, zum Beispiel 0660 1234567.',
        );
    if (field.type === 'email' && !MAIL.test(value.trim()))
        return t(
            'This address is missing an @ or an ending such as .at.',
            'In der Adresse fehlt ein @ oder eine Endung wie .at.',
        );
    return '';
}

/**
 * A form that checks its fields like a real one and then says that nothing was sent.
 * fields: [{ name, label, type, missing, optional, rows, autoComplete, hint }]
 */
export function ExampleForm({ fields, submit, children, summary }) {
    const t = useT();
    const uid = useId();
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(false);
    const form = useRef(null);
    const note = useRef(null);

    useEffect(() => {
        if (done) note.current?.focus();
    }, [done]);

    const check = (field, value) =>
        setErrors((e) => ({ ...e, [field.name]: problem(field, value, t) }));

    const onSubmit = (e) => {
        e.preventDefault();
        const next = {};
        for (const f of fields) next[f.name] = problem(f, form.current.elements[f.name].value, t);
        setErrors(next);
        const first = fields.find((f) => next[f.name]);
        if (first) form.current.elements[first.name].focus();
        else setDone(true);
    };

    if (done)
        return (
            <div className="sx-done" ref={note} tabIndex={-1} role="status">
                <p className="sx-done-title">{t('The form works', 'Das Formular funktioniert')}</p>
                <p>
                    {t(
                        'On a real website your request would now be in the inbox. This is an example, so nothing was sent or saved.',
                        'Auf einer echten Website läge Ihre Anfrage jetzt im Postfach. Das hier ist ein Beispiel, es wurde nichts gesendet oder gespeichert.',
                    )}
                </p>
                <button type="button" className="sx-btn" onClick={() => setDone(false)}>
                    {t('Back to the form', 'Zurück zum Formular')}
                </button>
            </div>
        );

    return (
        <form ref={form} className="sx-form" noValidate onSubmit={onSubmit}>
            {summary}
            {fields.map((f) => {
                const id = `${uid}-${f.name}`;
                const Tag = f.rows ? 'textarea' : 'input';
                return (
                    <div className="sx-field" key={f.name}>
                        <label htmlFor={id}>
                            {f.label}
                            {f.optional && <span> ({t('optional', 'freiwillig')})</span>}
                        </label>
                        <Tag
                            id={id}
                            name={f.name}
                            type={f.rows ? undefined : f.type || 'text'}
                            rows={f.rows}
                            autoComplete={f.autoComplete}
                            required={!f.optional}
                            aria-invalid={Boolean(errors[f.name])}
                            aria-describedby={errors[f.name] ? `${id}-e` : undefined}
                            onBlur={(e) => e.target.value && check(f, e.target.value)}
                            onChange={(e) => errors[f.name] && check(f, e.target.value)}
                        />
                        {errors[f.name] && (
                            <p className="sx-error" id={`${id}-e`}>
                                {errors[f.name]}
                            </p>
                        )}
                    </div>
                );
            })}
            {children}
            <button type="submit" className="sx-btn sx-btn-main">
                {submit}
            </button>
        </form>
    );
}
