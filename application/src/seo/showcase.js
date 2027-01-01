// The showcase: five example websites for invented businesses. The server needs the routes and the words of the
// overview, the client renders the same words, so this file has no imports (the client bundles it).
//
// Only the overview is meant for search engines. The example sites answer with noindex, because a business that
// does not exist must not turn up in search results as if it did.

export const SHOWCASE_SITES = [
    {
        slug: 'joiner',
        name: 'Tischlerei Lärchenau',
        pages: ['furniture', 'enquiry'],
        en: {
            trade: 'Joiner',
            heading: 'The table grows while you drag',
            idea: 'Visitors resize a table and see the price move with it. The enquiry already has the measurements in it.',
            title: 'Tables and kitchens built to your room',
        },
        de: {
            trade: 'Tischlerei',
            heading: 'Der Tisch wächst beim Ziehen',
            idea: 'Besucher ziehen sich einen Tisch auf Maß und sehen, was er kostet. Die Maße stehen dann schon in der Anfrage.',
            title: 'Tische und Küchen nach Maß',
        },
    },
    {
        slug: 'electrician',
        name: 'Elektro Drahtner',
        pages: ['prices', 'appointment'],
        en: {
            trade: 'Electrician',
            heading: 'One switch changes the whole page',
            idea: 'Press the switch and the lamp comes on, in the photo and on the page. Prices and free dates are one click away.',
            title: 'Lights, sockets and repairs at home',
        },
        de: {
            trade: 'Elektriker',
            heading: 'Ein Schalter verändert die ganze Seite',
            idea: 'Ein Druck auf den Schalter, und die Lampe geht an, im Foto und auf der Seite. Preise und freie Termine sind einen Klick entfernt.',
            title: 'Licht, Steckdosen und Reparaturen zu Hause',
        },
    },
    {
        slug: 'painter',
        name: 'Malerei Kalkreuther',
        pages: ['colours', 'quote'],
        en: {
            trade: 'Painter',
            heading: 'The page is the wall',
            idea: 'Pick a shade and the whole website is repainted. The text stays readable on every one of them.',
            title: 'Walls and facades in the colour you pick',
        },
        de: {
            trade: 'Malerei',
            heading: 'Die Seite ist die Wand',
            idea: 'Ein Klick auf einen Farbton streicht die ganze Website neu. Lesbar bleibt sie in jeder Farbe.',
            title: 'Wände und Fassaden in Ihrer Farbe',
        },
    },
    {
        slug: 'hotel',
        name: 'Hotel Steinwandhof',
        pages: ['rooms', 'stay'],
        en: {
            trade: 'Hotel',
            heading: 'One day, from mist to stars',
            idea: 'You scroll through one day at the house, from morning mist to stars. At the end you ask for your dates.',
            title: 'Twelve rooms by the lake',
        },
        de: {
            trade: 'Hotel',
            heading: 'Ein Tag, vom Nebel bis zu den Sternen',
            idea: 'Man scrollt durch einen Tag im Haus, vom Morgennebel bis zu den Sternen. Am Ende fragt man seine Tage an.',
            title: 'Zwölf Zimmer am See',
        },
    },
    {
        slug: 'goldsmith',
        name: 'Goldschmiede Lunzbach',
        pages: ['pieces', 'ring-size'],
        en: {
            trade: 'Goldsmith',
            heading: 'The screen measures your ring',
            idea: 'Lay a ring on the screen and the site tells you its size. That is one phone call less for the workshop.',
            title: 'Rings made at one bench',
        },
        de: {
            trade: 'Goldschmiede',
            heading: 'Der Bildschirm misst deinen Ring',
            idea: 'Ring auf den Bildschirm legen, Größe ablesen. Das spart der Werkstatt einen Anruf.',
            title: 'Ringe von einer Werkbank',
        },
    },
];

export const SHOWCASE_COPY = {
    en: {
        title: 'Example websites for small businesses',
        description:
            'Five complete example websites you can click through: joiner, electrician, painter, hotel and goldsmith. Built by a web developer in Carinthia.',
        heading: 'What your website could look like',
        intro: 'Five websites I built for five trades. The businesses are invented, the websites work. Open one and click around.',
        pick: 'Choose a trade',
        open: 'Open this website',
        costHeading: 'What a website like this costs',
        cost: [
            ['Price', 'from 600 EUR'],
            ['Time', 'usually 2 to 4 weeks'],
            ['Payment', '50 percent up front, the rest on handover'],
        ],
        costNote:
            'A plain website with a few pages sits at the lower end. A price calculator, a booking calendar or a second language takes more hours. You get a fixed number in writing before I start.',
        askHeading: 'Tell me what your customers ask first',
        ask: 'That question is usually the best start for a website. Write me two sentences about your business and I will answer with an idea.',
        cta: 'Write to me',
        credits:
            'The photos come from free libraries. Each website names the photographers at the bottom.',
    },
    de: {
        title: 'Beispiel-Websites für kleine Betriebe',
        description:
            'Fünf fertige Beispiel-Websites zum Durchklicken: Tischlerei, Elektriker, Malerei, Hotel und Goldschmiede. Von einem Webentwickler aus Kärnten.',
        heading: 'So könnte deine Website aussehen',
        intro: 'Fünf Websites, die ich für fünf Branchen gebaut habe. Die Betriebe sind erfunden, die Websites funktionieren. Öffne eine und klick dich durch.',
        pick: 'Branche auswählen',
        open: 'Diese Website öffnen',
        costHeading: 'Was so eine Website kostet',
        cost: [
            ['Preis', 'ab 600 Euro'],
            ['Dauer', 'meist 2 bis 4 Wochen'],
            ['Zahlung', '50 Prozent Anzahlung, der Rest bei Übergabe'],
        ],
        costNote:
            'Eine einfache Website mit ein paar Seiten liegt am unteren Ende. Ein Preisrechner, ein Buchungskalender oder eine zweite Sprache brauchen mehr Stunden. Du bekommst eine feste Zahl schriftlich, bevor ich anfange.',
        askHeading: 'Was fragen deine Kunden zuerst?',
        ask: 'Mit dieser Frage fängt eine gute Website meistens an. Schreib mir zwei Sätze über deinen Betrieb, dann antworte ich mit einer Idee.',
        cta: 'Schreib mir',
        credits:
            'Die Fotos kommen aus freien Bibliotheken. Jede Website nennt unten die Fotografen.',
    },
};

export const showcaseBySlug = (slug) => SHOWCASE_SITES.find((s) => s.slug === slug);

export const SHOWCASE_EXAMPLE_ROUTES = SHOWCASE_SITES.flatMap((s) => [
    `/showcase/${s.slug}`,
    ...s.pages.map((p) => `/showcase/${s.slug}/${p}`),
]);

export const isShowcaseExample = (pathname) => /^(\/de)?\/showcase\/./.test(pathname);
