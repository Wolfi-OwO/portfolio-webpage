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
                'Web developer in Villach, Carinthia: fast websites for trades, restaurants, clinics and shops. Clear prices, legal pages included, live in 2 to 4 weeks.',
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
                'Website erstellen lassen in Villach und Kärnten: schnelle Seiten für Handwerk, Gastronomie und Praxen. Klare Preise, Rechtstexte inklusive, in 2 bis 4 Wochen.',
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
                'Fullstack-Hilfe für Startups: React, Node.js, PostgreSQL, CI/CD und Hosting, im Betrieb erprobt. Fallstudien mit echten Architekturentscheidungen.',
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
    {
        slug: 'hairdressers-and-beauty',
        en: {
            name: 'Hairdressers and beauty studios',
            title: 'Website for Hairdressers, Villach',
            description:
                'A simple website for hairdressers and beauty studios in Villach and Carinthia: services, prices, opening hours and booking, great on phones. From 600 EUR.',
            h1: 'A website that shows your services and gets you booked',
            lead: 'Your services and prices, your opening hours, photos of your work and a clear way to call or write, on a page that loads fast on a phone. No page builder and no monthly fee to a platform.',
            problems: [
                {
                    title: 'Your price list lives on a social media post',
                    body: 'A price list that sits in a post is hard to find and cannot be searched. On your own page it is always one tap away and shows up when someone searches for your trade and town.',
                },
                {
                    title: 'Booking only works if people get through on the phone',
                    body: 'Many clients look at your page when you are busy with someone else. A visible phone link, a contact form or a link to your booking tool turns that visit into an appointment.',
                },
                {
                    title: 'Photos are large and slow',
                    body: 'Pictures of your work are the best argument you have. They are sized for phones so the page stays fast.',
                },
            ],
            offer: [
                {
                    title: 'What you get',
                    body: 'A page for your services and prices, opening hours, photo gallery, map and contact options, Impressum and privacy policy, and deployment including your domain.',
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
            cta: 'Tell me about your studio',
        },
        de: {
            name: 'Friseure und Kosmetikstudios',
            title: 'Website für Friseure in Kärnten',
            description:
                'Eine einfache Website für Friseure und Kosmetikstudios in Villach und Kärnten: Leistungen, Preise, Öffnungszeiten, Terminanfrage, mobil gut. Ab 600 Euro.',
            h1: 'Eine Website, die deine Leistungen zeigt und Termine bringt',
            lead: 'Leistungen und Preise, Öffnungszeiten, Fotos deiner Arbeit und ein klarer Weg zum Anruf oder zur Nachricht, auf einer Seite, die am Handy schnell lädt. Ohne Baukasten und ohne monatliche Gebühr an eine Plattform.',
            problems: [
                {
                    title: 'Die Preisliste steht nur in einem Social-Media-Beitrag',
                    body: 'Eine Preisliste in einem Beitrag ist schwer zu finden und nicht durchsuchbar. Auf einer eigenen Seite ist sie immer einen Fingertipp entfernt und taucht auf, wenn jemand nach deinem Handwerk und Ort sucht.',
                },
                {
                    title: 'Termine klappen nur, wenn man dich am Telefon erreicht',
                    body: 'Viele schauen auf deine Seite, wenn du gerade bei einer Kundin bist. Ein sichtbarer Anruf-Link, ein Kontaktformular oder der Link zu deinem Buchungstool macht aus dem Besuch einen Termin.',
                },
                {
                    title: 'Fotos sind groß und langsam',
                    body: 'Bilder deiner Arbeit sind dein bestes Argument. Sie werden fürs Handy aufbereitet, damit die Seite schnell bleibt.',
                },
            ],
            offer: [
                {
                    title: 'Was du bekommst',
                    body: 'Eine Seite für Leistungen und Preise, Öffnungszeiten, Fotogalerie, Karte und Kontaktmöglichkeiten, Impressum und Datenschutzerklärung und Deployment inklusive Domain-Anbindung.',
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
            cta: 'Erzähl mir von deinem Studio',
        },
    },
    {
        slug: 'trades-and-craftspeople',
        en: {
            name: 'Trades and craftspeople',
            title: 'Website for Trades in Carinthia',
            description:
                'A clear website for electricians, carpenters, painters and plumbers in Villach and Carinthia: services, area, references, quote requests. From 600 EUR.',
            h1: 'A website that brings in quote requests',
            lead: 'What you do, where you work, a few photos of finished jobs and a short way to ask for a quote. On a page that works on a phone in the van and shows up when people search for your trade and town.',
            problems: [
                {
                    title: 'Customers cannot tell what you do or where',
                    body: 'A short list of your services and the towns you cover answers the two questions people ask first.',
                },
                {
                    title: 'Good work is invisible',
                    body: 'Photos of finished jobs are the best reference. They are shown on the page and sized so it stays fast.',
                },
                {
                    title: 'Quote requests get lost',
                    body: 'A simple form that sends you name, phone number and what the job is, plus a tap-to-call link, means fewer missed enquiries.',
                },
            ],
            offer: [
                {
                    title: 'What you get',
                    body: 'Services and service area, reference photos, a quote request form, contact options, Impressum and privacy policy, and deployment including your domain.',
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
            name: 'Handwerk und Gewerbe',
            title: 'Website für Handwerker in Kärnten',
            description:
                'Eine klare Website für Elektriker, Tischler, Maler und Installateure in Villach und Kärnten: Leistungen, Gebiet, Referenzen, Angebotsanfrage. Ab 600 Euro.',
            h1: 'Eine Website, die Anfragen für Angebote bringt',
            lead: 'Was du machst, wo du arbeitest, ein paar Fotos fertiger Arbeiten und ein kurzer Weg zur Angebotsanfrage. Auf einer Seite, die am Handy funktioniert und auftaucht, wenn jemand nach deinem Gewerbe und Ort sucht.',
            problems: [
                {
                    title: 'Kunden sehen nicht, was du machst und wo',
                    body: 'Eine kurze Liste deiner Leistungen und der Orte, die du abdeckst, beantwortet die zwei Fragen, die zuerst kommen.',
                },
                {
                    title: 'Gute Arbeit bleibt unsichtbar',
                    body: 'Fotos fertiger Arbeiten sind die beste Referenz. Sie werden auf der Seite gezeigt und so aufbereitet, dass sie schnell bleibt.',
                },
                {
                    title: 'Anfragen gehen verloren',
                    body: 'Ein einfaches Formular, das dir Name, Telefonnummer und die Aufgabe schickt, plus ein Anruf-Link zum Antippen, bedeutet weniger verpasste Anfragen.',
                },
            ],
            offer: [
                {
                    title: 'Was du bekommst',
                    body: 'Leistungen und Einsatzgebiet, Referenzfotos, ein Formular für Angebotsanfragen, Kontaktmöglichkeiten, Impressum und Datenschutzerklärung und Deployment inklusive Domain-Anbindung.',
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
        slug: 'cafes-and-restaurants',
        en: {
            name: 'Cafes and restaurants',
            title: 'Website for Cafes in Carinthia',
            description:
                'A fast website for cafes, restaurants and guesthouses in Villach and Carinthia: menu, opening hours, location, reservations, phone-friendly. From 600 EUR.',
            h1: 'A website with the menu and opening hours people look for',
            lead: 'Menu, opening hours, address and a way to reserve a table, on a page that loads in a second on a phone. The things guests look up on the way to you are the first thing they see.',
            problems: [
                {
                    title: 'The menu is a PDF nobody can read on a phone',
                    body: 'A menu as a PDF means pinching and zooming. As page text it reads well on any screen and can be updated in minutes.',
                },
                {
                    title: 'Opening hours are wrong somewhere',
                    body: 'Hours on three different sites drift apart. One page you control, kept up to date, is what search results and maps point to.',
                },
                {
                    title: 'Reservations only come by phone',
                    body: 'A simple reservation form or a clear phone link means requests also arrive outside opening hours.',
                },
            ],
            offer: [
                {
                    title: 'What you get',
                    body: 'Menu as page text, opening hours, location with map, reservation form or phone link, photos, Impressum and privacy policy, and deployment including your domain.',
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
            cta: 'Tell me about your place',
        },
        de: {
            name: 'Cafés und Restaurants',
            title: 'Website für Cafés in Kärnten',
            description:
                'Eine schnelle Website für Cafés, Restaurants und Gasthäuser in Villach und Kärnten: Speisekarte, Öffnungszeiten, Lage, Reservierung, mobil lesbar. Ab 600 Euro.',
            h1: 'Eine Website mit Speisekarte und Öffnungszeiten, die man sucht',
            lead: 'Speisekarte, Öffnungszeiten, Adresse und ein Weg zur Tischreservierung, auf einer Seite, die am Handy in einer Sekunde lädt. Was Gäste auf dem Weg zu dir nachschlagen, sehen sie als Erstes.',
            problems: [
                {
                    title: 'Die Speisekarte ist ein PDF, das am Handy niemand lesen kann',
                    body: 'Ein PDF bedeutet Zoomen und Wischen. Als Seitentext liest sich die Karte auf jedem Bildschirm gut und ist in Minuten aktualisiert.',
                },
                {
                    title: 'Die Öffnungszeiten stimmen irgendwo nicht',
                    body: 'Zeiten auf drei verschiedenen Seiten laufen auseinander. Eine Seite, die du selbst pflegst, ist das, worauf Suchergebnisse und Karten zeigen.',
                },
                {
                    title: 'Reservierungen kommen nur per Telefon',
                    body: 'Ein einfaches Reservierungsformular oder ein klarer Anruf-Link sorgt dafür, dass Anfragen auch außerhalb der Öffnungszeiten ankommen.',
                },
            ],
            offer: [
                {
                    title: 'Was du bekommst',
                    body: 'Speisekarte als Seitentext, Öffnungszeiten, Lage mit Karte, Reservierungsformular oder Anruf-Link, Fotos, Impressum und Datenschutzerklärung und Deployment inklusive Domain-Anbindung.',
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
            cta: 'Erzähl mir von deinem Lokal',
        },
    },
    {
        slug: 'website-cost-and-time',
        en: {
            name: 'Website cost and time',
            title: 'What a Website Costs in Austria',
            description:
                'What a small business website costs in Austria, what drives the price and how long it takes: from 600 EUR, 2 to 4 weeks, fixed price in writing up front.',
            h1: 'What a website costs and how long it takes',
            lead: 'A small business website starts at 600 EUR and usually takes 2 to 4 weeks. Here is what moves the price up or down and what you can expect along the way.',
            problems: [
                {
                    title: 'The price depends on pages and features, not on hours spent',
                    body: 'A one-page site with contact details costs far less than a site with a menu, bookings or a shop. Every extra feature is work, so the quote lists them one by one.',
                },
                {
                    title: 'Quotes without a number are hard to compare',
                    body: 'Some offers say "from" and end up much higher. You get a fixed price in writing after a short chat, before any work starts.',
                },
                {
                    title: 'Running costs are easy to forget',
                    body: 'Besides the build there is the domain and hosting. These are named in the quote, and the code and the domain stay yours, so you can move any time.',
                },
            ],
            offer: [
                {
                    title: 'Price',
                    body: 'From 600 EUR for a small business site. Work outside the agreed scope, such as later changes, is billed at 30 EUR per hour.',
                },
                {
                    title: 'Time',
                    body: 'Usually 2 to 4 weeks from the first chat to launch. You see a working version early and can change direction.',
                },
                {
                    title: 'Payment',
                    body: '50 percent deposit when you order, the rest on handover. After launch there is a 14-day round for feedback and fixes that is included.',
                },
            ],
            cta: 'Ask for a fixed price',
        },
        de: {
            name: 'Kosten und Dauer',
            title: 'Was eine Website kostet, Österreich',
            description:
                'Was eine Website für kleine Betriebe in Österreich kostet, was den Preis bestimmt und wie lange es dauert: ab 600 EUR, 2 bis 4 Wochen, Fixpreis vorab.',
            h1: 'Was eine Website kostet und wie lange sie dauert',
            lead: 'Eine Website für einen kleinen Betrieb startet bei 600 EUR und dauert meist 2 bis 4 Wochen. Hier steht, was den Preis verändert und was du unterwegs erwarten kannst.',
            problems: [
                {
                    title: 'Der Preis hängt von Seiten und Funktionen ab, nicht von Stunden',
                    body: 'Eine einseitige Seite mit Kontaktdaten kostet deutlich weniger als eine mit Speisekarte, Buchung oder Shop. Jede zusätzliche Funktion ist Arbeit, deshalb listet das Angebot sie einzeln auf.',
                },
                {
                    title: 'Angebote ohne feste Zahl lassen sich schwer vergleichen',
                    body: 'Manche Angebote sagen "ab" und enden deutlich höher. Du bekommst nach einem kurzen Gespräch einen Fixpreis schriftlich, bevor die Arbeit beginnt.',
                },
                {
                    title: 'Laufende Kosten vergisst man leicht',
                    body: 'Neben dem Bau gibt es Domain und Hosting. Sie stehen im Angebot, und Code und Domain gehören dir, du kannst also jederzeit umziehen.',
                },
            ],
            offer: [
                {
                    title: 'Preis',
                    body: 'Ab 600 EUR für eine Seite für kleine Betriebe. Arbeit außerhalb des vereinbarten Umfangs, etwa spätere Änderungen, kostet 30 EUR pro Stunde.',
                },
                {
                    title: 'Dauer',
                    body: 'Meist 2 bis 4 Wochen vom ersten Gespräch bis zum Start. Du siehst früh eine lauffähige Version und kannst die Richtung ändern.',
                },
                {
                    title: 'Zahlung',
                    body: '50 Prozent Anzahlung bei Auftrag, der Rest bei Übergabe. Nach dem Start gibt es 14 Tage für Rückmeldungen und Korrekturen, die enthalten sind.',
                },
            ],
            cta: 'Fixpreis anfragen',
        },
    },
    {
        slug: 'api-integration',
        en: {
            name: 'Interfaces and integrations',
            title: 'API and Interface Development in Carinthia',
            description:
                'REST APIs and interfaces for businesses in Klagenfurt and Carinthia: exchange data between systems automatically. 30 EUR per hour, written effort estimate first.',
            h1: 'API and interface development for Klagenfurt and Carinthia',
            lead: 'If someone at your company retypes data from one program into another, an interface can usually do that. I work from Villach for businesses in Klagenfurt and all of Carinthia.',
            problems: [
                {
                    title: 'Data is entered twice',
                    body: 'Orders, customer data or hours end up in two systems, and sooner or later the two disagree.',
                },
                {
                    title: 'The export only runs by hand',
                    body: 'Someone downloads a CSV file regularly and uploads it somewhere else. If that person is out, the work waits.',
                },
                {
                    title: 'Errors are noticed too late',
                    body: 'A transfer breaks and nobody notices. That is why a log and an error alert belong in the job from the start.',
                },
            ],
            offer: [
                {
                    title: 'What I build',
                    body: 'REST APIs with Node.js and Express, with sign-in and access keys. Connections to services that offer an API, webhooks or file exports. Databases with PostgreSQL or MongoDB. The interface described with OpenAPI so others can work with it, and run in containers on a server.',
                },
                {
                    title: 'What I need to know first',
                    body: 'Which two systems, which data, how often, and whether both have documentation or a test account. Whether a specific program can be connected I can only say once I have seen its interface.',
                },
                {
                    title: 'Price and time',
                    body: 'Hourly at 30 EUR. Before I start you get a written estimate of the effort. The code and the access credentials belong to you.',
                },
                {
                    title: 'What backs this up',
                    body: 'metrion accepts measurements through an API with a key and documents it with OpenAPI. NetViz and Burrow have their own interfaces behind the screen. The source code of all three is on GitHub.',
                },
            ],
            cta: 'Describe your interface',
        },
        de: {
            name: 'Schnittstellen und Anbindungen',
            title: 'Schnittstellenentwicklung in Kärnten',
            description:
                'Schnittstellen und REST-APIs für Betriebe in Klagenfurt und Kärnten: Daten zwischen Systemen automatisch austauschen. 30 Euro pro Stunde.',
            h1: 'Schnittstellenentwicklung für Klagenfurt und Kärnten',
            lead: 'Wenn jemand bei dir Daten aus einem Programm abtippt, um sie in ein anderes einzutragen, kann das meist eine Schnittstelle erledigen. Ich sitze in Villach und arbeite für Betriebe in Klagenfurt und ganz Kärnten.',
            problems: [
                {
                    title: 'Daten werden doppelt erfasst',
                    body: 'Bestellungen, Kundendaten oder Zeiten landen in zwei Systemen, und irgendwann stimmen die beiden nicht mehr überein.',
                },
                {
                    title: 'Der Export läuft nur von Hand',
                    body: 'Jemand lädt regelmäßig eine CSV-Datei herunter und woanders wieder hoch. Fällt diese Person aus, bleibt die Arbeit liegen.',
                },
                {
                    title: 'Fehler fallen zu spät auf',
                    body: 'Eine Übertragung bricht ab und keiner merkt es. Deshalb gehören Protokoll und Fehlermeldung von Anfang an dazu.',
                },
            ],
            offer: [
                {
                    title: 'Was ich baue',
                    body: 'REST-APIs mit Node.js und Express, mit Anmeldung und Zugriffsschlüsseln. Anbindung von Diensten, die eine API, Webhooks oder Dateiexporte anbieten. Datenbanken mit PostgreSQL oder MongoDB. Die Schnittstelle beschrieben mit OpenAPI, damit auch andere damit arbeiten können, und Betrieb in Containern auf einem Server.',
                },
                {
                    title: 'Was ich vorher wissen muss',
                    body: 'Welche zwei Systeme, welche Daten, wie oft, und ob es zu beiden eine Dokumentation oder einen Testzugang gibt. Ob ein bestimmtes Programm angebunden werden kann, sage ich dir erst, wenn ich dessen Schnittstelle gesehen habe.',
                },
                {
                    title: 'Preis und Dauer',
                    body: 'Stundenweise mit 30 Euro. Vor Beginn bekommst du eine schriftliche Einschätzung zum Aufwand. Code und Zugangsdaten gehören dir.',
                },
                {
                    title: 'Was das belegt',
                    body: 'metrion nimmt Messwerte über eine API mit Schlüssel an und dokumentiert sie mit OpenAPI. NetViz und Burrow haben eigene Schnittstellen im Hintergrund. Der Quellcode der drei liegt auf GitHub.',
                },
            ],
            cta: 'Schnittstelle beschreiben',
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
