import {
    ArrowsRightLeftIcon,
    BuildingStorefrontIcon,
    CakeIcon,
    ChevronRightIcon,
    CurrencyEuroIcon,
    InformationCircleIcon,
    RocketLaunchIcon,
    ScissorsIcon,
    ShoppingBagIcon,
    WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { FormattedMessage, useIntl } from 'react-intl';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { useApiList } from '../../hooks/useApiList.js';
import { localizeAll } from '../../i18n/localize.js';
import { isAdmin } from '../../utils/auth.js';
import { Icon } from '../../components/design-bits.jsx';
import { SEGMENTS, SEGMENT_COPY } from '../../../../src/seo/segments.js';
import ServicesAdminPage from './services-admin-page.jsx';
import { LoadFailed } from '../../components/load-failed.jsx';

const ICON = {
    web: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    mobile: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
    desktop: 'M3 5h18v11H3zM8 20h8M12 16v4',
    other: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.6-.6-2.2z',
};

// One icon and hue per audience, so the eight choices can be told apart before reading them.
const SEGMENT_LOOK = {
    'local-business': [BuildingStorefrontIcon, 255],
    'online-shops': [ShoppingBagIcon, 150],
    startups: [RocketLaunchIcon, 295],
    'hairdressers-and-beauty': [ScissorsIcon, 350],
    'trades-and-craftspeople': [WrenchScrewdriverIcon, 65],
    'cafes-and-restaurants': [CakeIcon, 30],
    'website-cost-and-time': [CurrencyEuroIcon, 105],
    'api-integration': [ArrowsRightLeftIcon, 205],
};

export default function ServicesPage() {
    return isAdmin() ? <ServicesAdminPage /> : <ServicesView />;
}

function ServicesView() {
    const intl = useIntl();
    usePublicPageMeta('/services');
    const euro = (n) =>
        intl.formatNumber(n, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
    const [services, , , failed] = useApiList('/api/services');
    const shown = localizeAll(services, intl.locale)
        .filter((s) => s.published !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const rate = shown[0]?.hourlyRate ?? 30;
    return (
        <div className="pw">
            <div className="page wide svc-page" style={{ padding: 0 }}>
                <header className="page-h">
                    <h1>
                        <FormattedMessage id="services.page.headline" defaultMessage="Services" />
                    </h1>
                    <div className="svc-meta">
                        <span className="metachip big">
                            <FormattedMessage
                                id="services.page.hourlyRate"
                                defaultMessage="Hourly rate {rate}"
                                values={{ rate: euro(rate) }}
                            />
                        </span>
                        <span className="metachip big live">
                            <i />
                            <FormattedMessage
                                id="services.page.availability"
                                defaultMessage="Small jobs now · larger projects from April 2027"
                            />
                        </span>
                    </div>
                </header>
                {failed && <LoadFailed />}
                <div className="svc-grid">
                    {shown.map((s) => (
                        <article className="card svc2" key={s._id}>
                            <span className="svc-ico">
                                <Icon d={ICON[s.category] || ICON.other} size={24} />
                            </span>
                            <span className="pill">{s.category}</span>
                            <h3 aria-level={2}>{s.title}</h3>
                            <p className="svc-d">{s.description}</p>
                            {s.deliverables?.length > 0 && (
                                <ul className="checks">
                                    {s.deliverables.map((d) => (
                                        <li key={d}>
                                            <Icon d="M5 12.5l4.5 4.5L19 7" size={16} />
                                            <span>{d}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="svc-foot">
                                <div className="price2">
                                    <small className="mono">
                                        {s.priceFrom
                                            ? intl.formatMessage({
                                                  id: 'services.page.startingAt',
                                                  defaultMessage: 'Starting at',
                                              })
                                            : intl.formatMessage({
                                                  id: 'services.page.price',
                                                  defaultMessage: 'Price',
                                              })}
                                    </small>
                                    <b>
                                        {s.priceFrom
                                            ? euro(s.priceFrom)
                                            : intl.formatMessage({
                                                  id: 'services.page.onRequest',
                                                  defaultMessage: 'On request',
                                              })}
                                    </b>
                                </div>
                                <div className="svc-chips">
                                    <span className="metachip">{euro(s.hourlyRate)} / h</span>
                                    {s.duration && <span className="metachip">{s.duration}</span>}
                                </div>
                            </div>
                            <Link className="btn sm" to="/contact">
                                <FormattedMessage
                                    id="services.page.ask"
                                    defaultMessage="Ask about this"
                                />
                            </Link>
                        </article>
                    ))}
                </div>
                <section className="svc-segments" aria-labelledby="svc-segments-h">
                    <h2 id="svc-segments-h">{SEGMENT_COPY[intl.locale].pick}</h2>
                    <ul>
                        {SEGMENTS.map((s) => {
                            const [Glyph, hue] = SEGMENT_LOOK[s.slug] ?? [
                                InformationCircleIcon,
                                255,
                            ];
                            return (
                                <li key={s.slug} style={{ '--hue': hue }}>
                                    <Link to={`/for/${s.slug}`}>
                                        <i className="seg-icon">
                                            <Glyph aria-hidden="true" />
                                        </i>
                                        {/* "E-Commerce" must not break at its hyphen in a narrow card */}
                                        <b>{s[intl.locale].name.replace('E-', 'E\u2011')}</b>
                                        <span>{s[intl.locale].h1}</span>
                                        <ChevronRightIcon className="seg-go" aria-hidden="true" />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    <aside className="svc-info">
                        <InformationCircleIcon aria-hidden="true" />
                        <div>
                            <p>
                                <FormattedMessage
                                    id="services.page.guides"
                                    defaultMessage="Planning a website? Two short guides cover <link>what a small business homepage needs and how a project runs</link>."
                                    values={{ link: (chunks) => <Link to="/blog">{chunks}</Link> }}
                                />
                            </p>
                            <p>
                                <FormattedMessage
                                    id="services.page.costs"
                                    defaultMessage="Hosting and the domain are not included in the price. You pay the provider for them directly."
                                />
                            </p>
                            <p>
                                <FormattedMessage
                                    id="services.page.service"
                                    defaultMessage="I am doing my military service until April 2027. You can still reach me by email, and I fix problems in the evenings and at weekends."
                                />
                            </p>
                            <p>
                                <FormattedMessage
                                    id="services.page.note"
                                    defaultMessage="Write to me with a few lines about what the thing should do and I reply with what it would take. Small jobs fit in now, bigger projects start in April 2027. <link>Get in touch</link>."
                                    values={{
                                        link: (chunks) => <Link to="/contact">{chunks}</Link>,
                                    }}
                                />
                            </p>
                        </div>
                    </aside>
                </section>
            </div>
        </div>
    );
}
