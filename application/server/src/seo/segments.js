// Landing pages per kind of customer, in both languages. Same arrangement as case-studies.js: the server writes
// them into the HTML it sends and the client renders the same words, so no imports (the client bundles it).
//
// Only claims the live services page or a shipped project backs up. Prices repeat the services page
// ("from 600 EUR", 30 EUR/h); change them there and here together.

export const SEGMENTS = [
    {
        slug: 'local-business',
        en: {
            name: 'Local businesses',
            title: 'Web Developer in Villach, Carinthia',
            description:
                'Web developer in Villach, Carinthia: a fast website for trades, restaurants, clinics and shops, with clear prices, legal pages included and live in 2 to 4 weeks.',
            h1: 'A website your customers can actually use on a phone',
            lead: 'Opening hours, address, services and a way to get in touch, on a page that loads fast and works on every screen. No page builder, no monthly fee to a platform.',
            problems: [
                {
                    title: 'The old site is hard to use on a phone',
                    body: 'Most people look you up on a phone. If text is tiny, buttons are hard to hit or the page takes seconds to load, they call someone else.',
                },
                {
                    title: 'Nobody finds you on Google',
                    body: 'A page without a proper title, description and structure is hard for search engines to understand. These are set up from the start, including your town and services.',
                },
                {
                    title: 'The legal pages are missing or outdated',
                    body: 'Impressum and privacy policy are part of the job, written for what your site really does, not pasted from a template.',
                },
            ],
            offer: [
                {
                    title: 'What you get',
                    body: 'Design and build with React and Tailwind, responsive from phone to desktop, contact options, Impressum and privacy policy, and deployment including your domain.',
                },
                {
                    title: 'Price and time',
                    body: 'From 600 EUR, usually 2 to 4 weeks. After a short chat you get a fixed number in writing before any work starts. You pay 50 percent up front and the rest on handover, and a 14-day feedback round after launch is included.',
                },
                {
                    title: 'Afterwards',
                    body: 'Small changes and fixes are billed by the hour at 30 EUR. You are not tied to me: the code and the domain are yours.',
                },
            ],
            cta: 'Tell me about your business',
        },
        de: {
            name: 'Lokale Betriebe',
            title: 'Website erstellen lassen in Villach, Kärnten',
            description:
                'Website erstellen lassen in Villach und Kärnten: schnelle Seiten für Handwerk, Gastronomie, Praxen und Geschäfte, klare Preise, rechtliche Seiten inklusive, online in 2 bis 4 Wochen.',
            h1: 'Eine Website, die auf dem Handy wirklich funktioniert',
            lead: 'Öffnungszeiten, Adresse, Leistungen und ein Weg, dich zu erreichen, auf einer Seite, die schnell lädt und auf jedem Bildschirm passt. Ohne Baukasten, ohne monatliche Gebühr an eine Plattform.',
            problems: [
                {
                    title: 'Die alte Seite ist am Handy kaum bedienbar',
                    body: 'Die meisten suchen dich am Handy. Winzige Schrift, schwer zu treffende Buttons oder Sekunden Ladezeit, und sie rufen jemand anderen an.',
                },
                {
                    title: 'Bei Google findet dich niemand',
                    body: 'Eine Seite ohne passenden Titel, Beschreibung und Struktur ist für Suchmaschinen schwer zu verstehen. Das wird von Anfang an mit deinem Ort und deinen Leistungen aufgesetzt.',
                },
                {
                    title: 'Impressum und Datenschutz fehlen oder sind veraltet',
                    body: 'Beides gehört zur Arbeit dazu, geschrieben für das, was deine Seite wirklich tut, nicht aus einer Vorlage kopiert.',
                },
            ],
            offer: [
                {
                    title: 'Was du bekommst',
                    body: 'Design und Umsetzung mit React und Tailwind, responsiv vom Handy bis zum Desktop, Kontaktmöglichkeiten, Impressum und Datenschutzerklärung und Deployment inklusive Domain-Anbindung.',
                },
                {
                    title: 'Preis und Dauer',
                    body: 'Ab 600 Euro, meist 2 bis 4 Wochen. Nach einem kurzen Gespräch bekommst du eine feste Zahl schriftlich, bevor die Arbeit beginnt. 50 Prozent zahlst du als Anzahlung, den Rest bei Übergabe, und 14 Tage Feedbackrunde nach dem Start sind inklusive.',
                },
                {
                    title: 'Danach',
                    body: 'Kleine Änderungen und Korrekturen werden stundenweise mit 30 Euro abgerechnet. Du bist nicht an mich gebunden: Code und Domain gehören dir.',
                },
            ],
            cta: 'Erzähl mir von deinem Betrieb',
        },
    },
    {
        slug: 'online-shops',
        en: {
            name: 'Shops and e-commerce',
            title: 'Online Shop Development in Carinthia',
            description:
                'Small online shops built to order: product pages, cart, checkout and order handling without a platform fee, from a developer in Villach, Austria.',
            h1: 'A small shop that is yours, not rented',
            lead: 'Product pages that load fast, a cart that is easy to finish and an order list you can work from. Built for the size of shop you actually have, not for a thousand products you do not sell.',
            problems: [
                {
                    title: 'Platform fees eat the margin',
                    body: 'Hosted shop systems charge monthly and per sale. For a small range, a custom build can be cheaper over a few years and does exactly what you need.',
                },
                {
                    title: 'Checkout is where customers leave',
                    body: 'Every extra field and every slow page costs orders. The checkout stays short, works on a phone and is tested before launch.',
                },
                {
                    title: 'Rules for selling online are easy to miss',
                    body: 'Withdrawal information, terms and privacy text have to match how the shop works. They are part of the build and are reviewed with you; for binding legal wording a lawyer should sign off.',
                },
            ],
            offer: [
                {
                    title: 'What it can include',
                    body: 'Product catalogue, cart, online payment through a provider such as Stripe, order e-mails, an admin area for products and orders, and the legal pages.',
                },
                {
                    title: 'Price and time',
                    body: 'A shop is a web application, not a plain website, so it is quoted per project after a short call. Larger projects start from April 2027; small shops and smaller jobs can fit in sooner, ask.',
                },
                {
                    title: 'Proof',
                    body: 'Burrow, NetViz and Metrion are web applications with sign-in and a database that run live and are described in the case studies.',
                },
            ],
            cta: 'Describe your shop',
        },
        de: {
            name: 'Shops und E-Commerce',
            title: 'Online-Shop erstellen lassen, Kärnten',
            description:
                'Kleine Online-Shops nach Maß: Produktseiten, Warenkorb, Checkout und Bestellverwaltung ohne Plattformgebühr, vom Entwickler aus Villach.',
            h1: 'Ein kleiner Shop, der dir gehört statt gemietet ist',
            lead: 'Produktseiten, die schnell laden, ein Warenkorb, der sich leicht abschließen lässt, und eine Bestellliste, mit der du arbeiten kannst. Gebaut für die Größe deines Shops, nicht für tausend Produkte, die du nicht verkaufst.',
            problems: [
                {
                    title: 'Plattformgebühren fressen die Marge',
                    body: 'Gehostete Shopsysteme kosten monatlich und pro Verkauf. Bei kleinem Sortiment kann ein eigener Bau über ein paar Jahre günstiger sein und macht genau das, was du brauchst.',
                },
                {
                    title: 'Im Checkout springen Kunden ab',
                    body: 'Jedes zusätzliche Feld und jede langsame Seite kostet Bestellungen. Der Checkout bleibt kurz, funktioniert am Handy und wird vor dem Start getestet.',
                },
                {
                    title: 'Regeln für den Online-Verkauf übersieht man leicht',
                    body: 'Widerrufsbelehrung, AGB und Datenschutz müssen zum Ablauf des Shops passen. Sie sind Teil der Umsetzung und werden mit dir durchgesehen; für verbindliche Rechtstexte sollte ein Anwalt freigeben.',
                },
            ],
            offer: [
                {
                    title: 'Was dabei sein kann',
                    body: 'Produktkatalog, Warenkorb, Online-Zahlung über einen Anbieter wie Stripe, Bestell-E-Mails, ein Adminbereich für Produkte und Bestellungen und die rechtlichen Seiten.',
                },
                {
                    title: 'Preis und Dauer',
                    body: 'Ein Shop ist eine Webanwendung und keine einfache Website, daher gibt es nach einem kurzen Gespräch ein Angebot pro Projekt. Größere Projekte starten ab April 2027, kleine Shops und kleinere Aufträge passen früher, frag nach.',
                },
                {
                    title: 'Belege',
                    body: 'Burrow, NetViz und Metrion sind Webanwendungen mit Anmeldung und Datenbank, die live laufen und in den Fallstudien beschrieben sind.',
                },
            ],
            cta: 'Beschreibe deinen Shop',
        },
    },
    {
        slug: 'startups',
        en: {
            name: 'Startups and SaaS teams',
            title: 'Fullstack Developer for Startups and SaaS',
            description:
                'Fullstack help for startups: React, Node.js, PostgreSQL, CI/CD and hosting, shipped and run in production. Case studies with real architecture decisions.',
            h1: 'An MVP that can survive its first real users',
            lead: 'React frontend, Node.js API, PostgreSQL or MongoDB, tests, CI and a deployment you can read. One developer who has built and runs products of this kind, so the decisions come with the reasons.',
            problems: [
                {
                    title: 'The prototype will not scale past the demo',
                    body: 'Auth, data isolation between customers, backups and monitoring are the parts that hurt later. They are designed in early, not patched on.',
                },
                {
                    title: 'You need a pair of hands, not a team',
                    body: 'For an MVP or a feature, a single fullstack developer who owns frontend, API and deployment avoids the hand-over cost of splitting it up.',
                },
                {
                    title: 'You cannot judge the code you buy',
                    body: 'Decisions are written down as short records and the case studies show how that looks in practice, so a later developer can take over.',
                },
            ],
            offer: [
                {
                    title: 'What I work with',
                    body: 'React, Node.js and Express, PostgreSQL and MongoDB, Docker, GitHub Actions, and hosting on my own and cloud servers with a public status page.',
                },
                {
                    title: 'Price and time',
                    body: 'Smaller jobs by the hour at 30 EUR now; larger projects from April 2027, quoted per project after a call.',
                },
                {
                    title: 'Proof',
                    body: 'Burrow, NetViz and Metrion are live products with source on GitHub and written case studies of the problem, the decisions and the state today.',
                },
            ],
            cta: 'Send me the idea',
        },
        de: {
            name: 'Startups und SaaS-Teams',
            title: 'Fullstack-Entwickler für Startups und SaaS',
            description:
                'Fullstack-Unterstützung für Startups: React, Node.js, PostgreSQL, CI/CD und Hosting, im echten Betrieb erprobt. Fallstudien mit echten Architekturentscheidungen.',
            h1: 'Ein MVP, das die ersten echten Nutzer übersteht',
            lead: 'React-Frontend, Node.js-API, PostgreSQL oder MongoDB, Tests, CI und ein Deployment, das man lesen kann. Ein Entwickler, der Produkte dieser Art gebaut hat und betreibt, daher kommen die Entscheidungen mit Begründung.',
            problems: [
                {
                    title: 'Der Prototyp skaliert nicht über die Demo hinaus',
                    body: 'Anmeldung, Datentrennung zwischen Kunden, Backups und Monitoring sind die Teile, die später wehtun. Sie werden früh eingeplant, nicht nachgeflickt.',
                },
                {
                    title: 'Du brauchst zwei Hände, kein Team',
                    body: 'Für ein MVP oder ein Feature spart ein einzelner Fullstack-Entwickler, der Frontend, API und Deployment verantwortet, die Übergabekosten einer Aufteilung.',
                },
                {
                    title: 'Du kannst den gekauften Code nicht beurteilen',
                    body: 'Entscheidungen werden als kurze Notizen festgehalten, und die Fallstudien zeigen, wie das aussieht, damit später jemand übernehmen kann.',
                },
            ],
            offer: [
                {
                    title: 'Womit ich arbeite',
                    body: 'React, Node.js und Express, PostgreSQL und MongoDB, Docker, GitHub Actions und Hosting auf eigenen und Cloud-Servern mit öffentlicher Statusseite.',
                },
                {
                    title: 'Preis und Dauer',
                    body: 'Kleinere Aufträge stundenweise mit 30 Euro ab sofort, größere Projekte ab April 2027, nach einem Gespräch pro Projekt angeboten.',
                },
                {
                    title: 'Belege',
                    body: 'Burrow, NetViz und Metrion sind Live-Produkte mit Quellcode auf GitHub und Fallstudien zu Problem, Entscheidungen und heutigem Stand.',
                },
            ],
            cta: 'Schick mir die Idee',
        },
    },
];

export const SEGMENT_ROUTES = SEGMENTS.map((s) => `/for/${s.slug}`);

export const segmentBySlug = (slug) => SEGMENTS.find((s) => s.slug === slug);

export const SEGMENT_COPY = {
    en: {
        problems: 'What usually goes wrong',
        offer: 'What I offer',
        process: 'How it works',
        steps: [
            [
                'Short call or message',
                'You tell me what the thing has to do. I answer with what it would take.',
            ],
            ['Fixed quote in writing', 'Scope, price and time before any work starts.'],
            ['Build and review', 'You see a working version early and can change course.'],
            ['Launch and handover', 'Deployed on your domain, code and accounts are yours.'],
        ],
        cases: 'See how I build',
        caseLink: 'Read the case studies',
        back: 'All services',
        pick: 'Which of these sounds like you?',
    },
    de: {
        problems: 'Woran es meistens hakt',
        offer: 'Was ich anbiete',
        process: 'So läuft es ab',
        steps: [
            [
                'Kurzes Gespräch oder Nachricht',
                'Du sagst mir, was das Ganze können soll. Ich antworte, was dafür nötig ist.',
            ],
            ['Festes Angebot schriftlich', 'Umfang, Preis und Zeit, bevor die Arbeit beginnt.'],
            [
                'Umsetzung und Abnahme',
                'Du siehst früh eine lauffähige Version und kannst die Richtung ändern.',
            ],
            ['Start und Übergabe', 'Auf deiner Domain online, Code und Zugänge gehören dir.'],
        ],
        cases: 'So arbeite ich',
        caseLink: 'Zu den Fallstudien',
        back: 'Alle Leistungen',
        pick: 'Welcher Fall passt zu dir?',
    },
};
