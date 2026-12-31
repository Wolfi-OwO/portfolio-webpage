import { useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import './new-year.css';

// Midnight in the visitor's own time zone: the greeting should flip when their clock does.
const MIDNIGHT = new Date(2027, 0, 1).getTime();
// Outside these days the section renders nothing, so it retires without another release.
const FROM = new Date(2026, 11, 27).getTime();
const UNTIL = new Date(2027, 0, 7).getTime();

const HEART =
    'M12 21.2C5.4 16.6 2 12.9 2 8.7 2 5.6 4.4 3.4 7.3 3.4c1.9 0 3.6 1 4.7 2.700 1.100-1.700 2.800-2.700 4.700-2.700C19.6 3.4 22 5.6 22 8.7c0 4.200-3.4 7.900-10 12.500z';

function Heart(props) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
            <path d={HEART} />
        </svg>
    );
}

function useNow() {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        let timer;
        // Re-aimed at the next full second each time, so the digits do not drift.
        const tick = () => {
            setNow(Date.now());
            timer = setTimeout(tick, 1000 - (Date.now() % 1000));
        };
        tick();
        return () => clearTimeout(timer);
    }, []);
    return now;
}

export default function NewYear() {
    const intl = useIntl();
    const now = useNow();
    if (now < FROM || now >= UNTIL) return null;

    const left = Math.max(0, Math.ceil((MIDNIGHT - now) / 1000));
    const arrived = left === 0;
    const units = [
        ['days', Math.floor(left / 86400)],
        ['hours', Math.floor(left / 3600) % 24],
        ['minutes', Math.floor(left / 60) % 60],
        ['seconds', left % 60],
    ].filter(([unit, value]) => unit !== 'days' || value > 0);
    const labels = {
        days: intl.formatMessage({ id: 'newYear.days', defaultMessage: 'days' }),
        hours: intl.formatMessage({ id: 'newYear.hours', defaultMessage: 'hours' }),
        minutes: intl.formatMessage({ id: 'newYear.minutes', defaultMessage: 'minutes' }),
        seconds: intl.formatMessage({ id: 'newYear.seconds', defaultMessage: 'seconds' }),
    };

    return (
        <section className={arrived ? 'ny ny-arrived' : 'ny'} aria-labelledby="ny-title">
            <h2 id="ny-title">
                {arrived ? (
                    <FormattedMessage
                        id="newYear.arrived"
                        defaultMessage="Happy New Year, my huneycone!"
                    />
                ) : (
                    <FormattedMessage
                        id="newYear.soon"
                        defaultMessage="Almost 2027, my huneycone."
                    />
                )}{' '}
                <Heart className="ny-heart" />
            </h2>

            {!arrived && (
                <div className="ny-clock" role="timer">
                    {units.map(([unit, value]) => (
                        <span key={unit}>
                            <b>{String(value).padStart(2, '0')}</b> {labels[unit]}
                        </span>
                    ))}
                </div>
            )}

            <p>
                <FormattedMessage
                    id="newYear.note"
                    defaultMessage="When last year ended, we had been together for six days. Now I get to start another one with you, and there is nothing I would rather do. Thank you for laughing with me, for being patient with me and for staying. I love you."
                />
            </p>
            <p className="ny-sign">Wolfi, aka. your Pet</p>

            {arrived && (
                <div className="ny-rise" aria-hidden="true">
                    {Array.from({ length: 12 }, (_, i) => (
                        <Heart key={i} style={{ '--i': i }} />
                    ))}
                </div>
            )}
        </section>
    );
}
