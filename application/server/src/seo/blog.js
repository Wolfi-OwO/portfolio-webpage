// Short guides in both languages, same arrangement as case-studies.js: the server writes them into the HTML it
// sends and the client renders the same words, so no imports. Only claims the services page backs up; prices and
// conditions repeat the published ones (from 600 EUR, 30 EUR/h, 2 to 4 weeks, 50 percent deposit, 14-day round).

export const BLOG_POSTS = [
    {
        slug: 'what-a-small-business-homepage-needs',
        date: '2026-12-20',
        cover: '/blog/homepage-needs.svg',
        coverAlt: {
            en: 'Sketch of a small business homepage with opening hours, address and contact blocks',
            de: 'Skizze einer Firmenwebsite mit Öffnungszeiten, Adresse und Kontaktfeldern',
        },
        en: {
            title: 'What a Small Business Homepage Needs',
            description:
                'What a small business homepage needs: the five things visitors look for first, and what you can leave out.',
            intro: 'Most visitors arrive on a phone, look for one fact and leave. A homepage works when that fact is easy to find. These are the five things people look for.',
            sections: [
                {
                    title: 'Who you are and what you do, in one line',
                    body: 'The first screen should say what the business is and where it is, in plain words. "Hairdresser in Villach" says more than a slogan.',
                },
                {
                    title: 'Opening hours and the address',
                    body: 'Put them where nobody has to scroll or open a menu. If hours change, one place to edit them is enough.',
                },
                {
                    title: 'A way to get in touch',
                    body: 'A phone number that opens the dialler on a phone, and one more option such as a form or an e-mail address. Do not make people hunt for it.',
                },
                {
                    title: 'A few real photos',
                    body: 'Photos of the place, the work or the team beat stock images. Keep them small in file size so the page still loads fast.',
                },
                {
                    title: 'Impressum and privacy policy',
                    body: 'Austrian sites need an Impressum, and a privacy policy that matches what the site really does. Both belong in the footer of every page.',
                },
            ],
            closing:
                'What you can leave out at the start: a blog, a newsletter, animations, a long about page. They can come later. If you want help deciding, ask for a fixed price and the scope will be written down.',
        },
        de: {
            title: 'Was eine Firmen-Homepage braucht',
            description:
                'Was die Homepage eines kleinen Betriebs braucht: die fünf Dinge, die Besucher zuerst suchen, und was du weglassen kannst.',
            intro: 'Die meisten Besucher kommen mit dem Handy, suchen eine Information und gehen wieder. Eine Homepage funktioniert, wenn diese Information leicht zu finden ist. Das sind die fünf Dinge, nach denen Leute zuerst suchen.',
            sections: [
                {
                    title: 'Wer du bist und was du machst, in einem Satz',
                    body: 'Der erste Bildschirm sollte in einfachen Worten sagen, was der Betrieb ist und wo er ist. "Friseur in Villach" sagt mehr als ein Slogan.',
                },
                {
                    title: 'Öffnungszeiten und Adresse',
                    body: 'Beides gehört dorthin, wo niemand scrollen oder ein Menü öffnen muss. Wenn sich die Zeiten ändern, reicht eine Stelle zum Ändern.',
                },
                {
                    title: 'Ein Weg, dich zu erreichen',
                    body: 'Eine Telefonnummer, die am Handy die Wähltastatur öffnet, und eine zweite Möglichkeit wie Formular oder E-Mail-Adresse. Niemand soll danach suchen müssen.',
                },
                {
                    title: 'Ein paar echte Fotos',
                    body: 'Fotos vom Betrieb, der Arbeit oder dem Team schlagen Stockbilder. Halte sie klein in der Dateigröße, damit die Seite schnell bleibt.',
                },
                {
                    title: 'Impressum und Datenschutzerklärung',
                    body: 'Österreichische Seiten brauchen ein Impressum und eine Datenschutzerklärung, die zu dem passt, was die Seite wirklich tut. Beides gehört in die Fußzeile jeder Seite.',
                },
            ],
            closing:
                'Was du am Anfang weglassen kannst: Blog, Newsletter, Animationen, eine lange Über-uns-Seite. Das kann später kommen. Wenn du Hilfe bei der Entscheidung willst, frag nach einem Fixpreis, dann steht der Umfang schriftlich fest.',
        },
    },
    {
        slug: 'how-a-website-project-runs',
        date: '2026-12-20',
        cover: '/blog/project-steps.svg',
        coverAlt: {
            en: 'Timeline of four steps: chat, offer, build, launch, over two to four weeks',
            de: 'Zeitleiste mit vier Schritten: Gespräch, Angebot, Umsetzung, Start, über zwei bis vier Wochen',
        },
        en: {
            title: 'How a Website Project Runs, in 4 Steps',
            description:
                'How a website project runs from the first chat to launch: four steps, usually 2 to 4 weeks, with a fixed price before work starts.',
            intro: 'A small business website usually takes 2 to 4 weeks from the first message to launch. This is what happens in between, so nothing comes as a surprise.',
            sections: [
                {
                    title: '1. A short chat',
                    body: 'You say what the site should do and who it is for. I reply with what that needs. No cost, no commitment.',
                },
                {
                    title: '2. A fixed offer in writing',
                    body: 'Scope, price and time are written down before any work starts. Prices begin at 600 EUR for a small business site. You pay 50 percent when you order.',
                },
                {
                    title: '3. Build and early look',
                    body: 'You see a working version early, not only at the end, and can change direction. Changes inside the agreed scope are included.',
                },
                {
                    title: '4. Launch and handover',
                    body: 'The site goes live on your domain, the code and access are handed over, and the rest of the price is due. After launch there are 14 days for feedback and fixes, included in the price.',
                },
            ],
            closing:
                'Work outside the agreed scope, such as new pages added later, is billed at 30 EUR per hour and agreed before it starts.',
        },
        de: {
            title: 'So läuft ein Website-Projekt ab',
            description:
                'So läuft ein Website-Projekt vom ersten Gespräch bis zum Start: vier Schritte, meist 2 bis 4 Wochen, mit Fixpreis vor Arbeitsbeginn.',
            intro: 'Eine Website für einen kleinen Betrieb dauert meist 2 bis 4 Wochen von der ersten Nachricht bis zum Start. Das passiert dazwischen, damit nichts überrascht.',
            sections: [
                {
                    title: '1. Ein kurzes Gespräch',
                    body: 'Du sagst, was die Seite können soll und für wen sie ist. Ich antworte, was dafür nötig ist. Ohne Kosten, ohne Verpflichtung.',
                },
                {
                    title: '2. Ein Fixangebot schriftlich',
                    body: 'Umfang, Preis und Zeit stehen fest, bevor die Arbeit beginnt. Die Preise starten bei 600 EUR für eine Seite für kleine Betriebe. 50 Prozent zahlst du bei Auftrag.',
                },
                {
                    title: '3. Umsetzung und früher Einblick',
                    body: 'Du siehst früh eine lauffähige Version und kannst die Richtung ändern. Änderungen im vereinbarten Umfang sind enthalten.',
                },
                {
                    title: '4. Start und Übergabe',
                    body: 'Die Seite geht auf deiner Domain online, Code und Zugänge werden übergeben, der Rest des Preises ist fällig. Nach dem Start gibt es 14 Tage für Rückmeldungen und Korrekturen, im Preis enthalten.',
                },
            ],
            closing:
                'Arbeit außerhalb des vereinbarten Umfangs, etwa später ergänzte Seiten, kostet 30 EUR pro Stunde und wird vorher vereinbart.',
        },
    },
];

export const BLOG_ROUTES = BLOG_POSTS.map((p) => `/blog/${p.slug}`);

// Rounded up, never below one minute; about 200 words a minute for plain prose.
export const readingMinutes = (t) => {
    const words = [t.intro, ...t.sections.map((x) => `${x.title} ${x.body}`), t.closing]
        .join(' ')
        .split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
};

export const postBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

export const BLOG_COPY = {
    en: {
        h1: 'Blog',
        lead: 'Short guides on what a website needs, what it costs and how a project runs.',
        read: 'Read the guide',
        minutes: (n) => `${n} min read`,
        back: 'All guides',
        toc: 'In this guide',
        cta: 'Ask for a fixed price',
    },
    de: {
        h1: 'Blog',
        lead: 'Kurze Ratgeber dazu, was eine Website braucht, was sie kostet und wie ein Projekt abläuft.',
        read: 'Ratgeber lesen',
        minutes: (n) => `${n} Min. Lesezeit`,
        back: 'Alle Ratgeber',
        toc: 'In diesem Ratgeber',
        cta: 'Fixpreis anfragen',
    },
};
