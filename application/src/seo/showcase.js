// The showcase: example websites for invented businesses. The server needs the routes and the words of the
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
            idea: 'Press the switch and the lamp comes on, in the room and on the page. Prices and free dates are one click away.',
            title: 'Lights, sockets and repairs at home',
        },
        de: {
            trade: 'Elektriker',
            heading: 'Ein Schalter verändert die ganze Seite',
            idea: 'Ein Druck auf den Schalter, und die Lampe geht an, im Raum und auf der Seite. Preise und freie Termine sind einen Klick entfernt.',
            title: 'Licht, Steckdosen und Reparaturen zu Hause',
        },
    },
    {
        slug: 'painter',
        name: 'Malerei Kalkreuther',
        pages: ['colours', 'quote'],
        en: {
            trade: 'Painter',
            heading: 'One wall, six colours',
            idea: 'Pick a paint and the whole website takes it on, from the wall in the room to the price button.',
            title: 'Try the colour on our wall first',
        },
        de: {
            trade: 'Malerei',
            heading: 'Eine Wand, sechs Farben',
            idea: 'Wählen Sie eine Farbe, und die ganze Website nimmt sie an, von der Wand bis zum Knopf.',
            title: 'Die Farbe erst an unserer Wand testen',
        },
    },
    {
        slug: 'hotel',
        name: 'Hotel Steinwandhof',
        pages: ['rooms', 'stay'],
        en: {
            trade: 'Hotel',
            heading: 'One day at one window',
            idea: 'You scroll through one day at the house while the light in the window changes, from morning mist to night. Then you ask for your dates.',
            title: 'Twelve rooms by the lake',
        },
        de: {
            trade: 'Hotel',
            heading: 'Ein Tag an einem Fenster',
            idea: 'Man scrollt durch einen Tag im Haus, während sich das Licht im Fenster ändert, vom Morgennebel bis zur Nacht. Dann fragt man seine Tage an.',
            title: 'Zwölf Zimmer am See',
        },
    },
    {
        slug: 'goldsmith',
        name: 'Goldschmiede Lunzbach',
        pages: ['pieces', 'ring-size'],
        en: {
            trade: 'Goldsmith',
            heading: 'Two rings, priced while you choose',
            idea: 'Pick the metal and the width and see the pair and its price. The site also measures a ring size on the screen.',
            title: 'Rings made at one bench',
        },
        de: {
            trade: 'Goldschmiede',
            heading: 'Zwei Ringe, mit Preis beim Auswählen',
            idea: 'Metall und Breite wählen, Paar und Preis sofort sehen. Die Ringgröße lässt sich auch am Bildschirm messen.',
            title: 'Ringe von einer Werkbank',
        },
    },
    {
        slug: 'pottery',
        name: 'Töpferei Lehmrot',
        pages: ['courses'],
        en: {
            trade: 'Pottery',
            heading: 'Change the glaze, see the shelf',
            idea: 'Visitors pick one of four glazes and every pot on the page wears it. What they put aside reaches the studio with the glaze already named.',
            title: 'Stoneware, thrown by hand',
        },
        de: {
            trade: 'Töpferei',
            heading: 'Glasur wechseln, Regal ansehen',
            idea: 'Besucher wählen eine von vier Glasuren, und jedes Stück auf der Seite trägt sie. Was sie zurücklegen, kommt samt Glasur in der Werkstatt an.',
            title: 'Steinzeug, von Hand gedreht',
        },
    },
    {
        slug: 'winery',
        name: 'Weingut Amselgrund',
        pages: ['visit'],
        en: {
            trade: 'Winery',
            heading: 'Pack your own six bottles',
            idea: 'Visitors fill a wooden crate bottle by bottle and see the price. The order arrives with the contents already listed.',
            title: 'Wine from our own slope',
        },
        de: {
            trade: 'Weingut',
            heading: 'Sechs Flaschen selbst packen',
            idea: 'Besucher füllen eine Holzkiste Flasche für Flasche und sehen den Preis. Die Bestellung kommt mit fertiger Liste an.',
            title: 'Wein vom eigenen Hang',
        },
    },
    {
        slug: 'optician',
        name: 'Optik Tannwieser',
        pages: ['eyetest'],
        en: {
            trade: 'Optician',
            heading: 'Read the page through the glasses',
            idea: 'The page starts out of focus. Visitors drag a pair of glasses over it and see it sharp, then book an eye test.',
            title: 'See it sharp again',
        },
        de: {
            trade: 'Optiker',
            heading: 'Die Seite durch die Brille lesen',
            idea: 'Die Seite beginnt unscharf. Besucher ziehen eine Brille darüber, sehen alles scharf und buchen einen Sehtest.',
            title: 'Wieder scharf sehen',
        },
    },
];

export const SHOWCASE_COPY = {
    en: {
        title: 'Example websites for small businesses',
        description:
            'Eight example websites you can click through, for a joiner, a hotel, a winery and five more trades. Made by a web developer in Austria.',
        heading: 'What your website could look like',
        intro: 'Eight websites I built for eight trades. The businesses are invented, the websites work. Open one and click around.',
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
            'The pictures are 3D renders or photos from free libraries. Each website says which at the bottom.',
    },
    de: {
        title: 'Beispiel-Websites für kleine Betriebe',
        description:
            'Acht Beispiel-Websites zum Durchklicken, für Tischlerei, Hotel, Weingut und fünf weitere Branchen. Von einem Webentwickler aus Kärnten.',
        heading: 'So könnte deine Website aussehen',
        intro: 'Acht Websites, die ich für acht Branchen gebaut habe. Die Betriebe sind erfunden, die Websites funktionieren. Öffne eine und klick dich durch.',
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
            'Die Bilder sind 3D-Renderings oder Fotos aus freien Bibliotheken. Jede Website sagt unten, was davon.',
    },
};

export const showcaseBySlug = (slug) => SHOWCASE_SITES.find((s) => s.slug === slug);

export const SHOWCASE_EXAMPLE_ROUTES = SHOWCASE_SITES.flatMap((s) => [
    `/showcase/${s.slug}`,
    ...s.pages.map((p) => `/showcase/${s.slug}/${p}`),
]);

export const isShowcaseExample = (pathname) => /^(\/de)?\/showcase\/./.test(pathname);
