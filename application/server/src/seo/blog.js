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
            intro: 'Most people reach a local business website on a phone, with one question in mind: are you open, where are you, how do I reach you. A homepage does its job when those answers take a few seconds. Everything else is secondary.',
            sections: [
                {
                    title: 'Say what you do and where, at the very top',
                    body: [
                        'Visitors decide within a moment whether they are in the right place. "Hairdresser in Villach" answers that at once. A slogan such as "Where style meets passion" does not, because it could belong to a hairdresser, a gym or a car dealer.',
                        'Put the trade and the town into the first heading and into the page title. It helps people, and it also tells search engines what the page is about, which is how someone searching for a hairdresser in your town finds you in the first place.',
                    ],
                },
                {
                    title: 'Opening hours and address on the first screen',
                    body: [
                        'These are the two facts people look up most. If they sit three clicks deep or inside an image, a lot of visitors give up and call a competitor whose hours they can read.',
                        'Write them as text, since a phone can read text aloud and a search engine can pick it up, and neither can do that with a photo of a sign. If your hours change with the season, make sure there is exactly one place to edit them. Two places always drift apart.',
                    ],
                },
                {
                    title: 'Make getting in touch easy',
                    body: [
                        'A phone number should open the dialler when tapped on a phone. That is a single line of markup, and it is missing on a surprising number of sites. Add a second route for people who do not want to call, either an e-mail address or a short form with as few fields as possible.',
                        'Name, message and a way to answer is enough. Every extra field costs you some of the people who started to fill it in.',
                    ],
                },
                {
                    title: 'Use your own photos',
                    body: [
                        'A picture of your shop, your workshop or your team tells a visitor more than any stock photo, and it shows that the business exists. Three to six good photos are plenty for a start.',
                        'Photos are also the usual reason a small site is slow. Resize them to the size they are shown at before uploading, and use a modern format. A page that opens in under two seconds on mobile data is worth more than one extra photo.',
                    ],
                },
                {
                    title: 'Impressum and privacy policy',
                    body: [
                        'A commercial website in Austria needs an Impressum with the legal name, the address and a way to contact you. If the site collects any data, even through a contact form, it also needs a privacy policy that describes what really happens with that data.',
                        "Link both from the footer of every page. Copying a policy from another site is risky, because it describes someone else's setup. Keep it short and accurate instead.",
                    ],
                },
                {
                    title: 'What can wait',
                    body: [
                        'A blog, a newsletter, animations and a long "about us" page can all come later. Each of them takes time to build and to keep up to date, and none of them answers the question a first-time visitor came with.',
                        'Start with the five things above, publish, and look at what people ask you about by phone afterwards. That list tells you what the site should say next.',
                    ],
                },
            ],
            closing:
                'If you are not sure what your own site should contain, ask for a fixed price. The offer lists the pages and what each one does, so you can see the scope before any work starts.',
        },
        de: {
            title: 'Was eine Firmen-Homepage braucht',
            description:
                'Was die Homepage eines kleinen Betriebs braucht: die fünf Dinge, die Besucher zuerst suchen, und was du weglassen kannst.',
            intro: 'Die meisten Leute rufen die Website eines Betriebs in der Nähe am Handy auf und haben eine Frage im Kopf: Habt ihr offen, wo seid ihr, wie erreiche ich euch. Eine Homepage macht ihren Job, wenn diese Antworten in wenigen Sekunden da sind. Alles andere kommt danach.',
            sections: [
                {
                    title: 'Sag gleich oben, was du machst und wo',
                    body: [
                        'Besucher entscheiden in einem Moment, ob sie richtig sind. "Friseur in Villach" beantwortet das sofort. Ein Spruch wie "Wo Stil auf Leidenschaft trifft" tut das nicht, er könnte genauso zu einem Fitnessstudio oder einem Autohaus gehören.',
                        'Schreib Branche und Ort in die erste Überschrift und in den Seitentitel. Das hilft den Menschen, und es sagt auch den Suchmaschinen, worum es geht. So findet dich jemand, der nach einem Friseur in deinem Ort sucht.',
                    ],
                },
                {
                    title: 'Öffnungszeiten und Adresse auf dem ersten Bildschirm',
                    body: [
                        'Diese beiden Angaben werden am häufigsten gesucht. Stehen sie drei Klicks tief oder in einem Bild, geben viele Besucher auf und rufen den Mitbewerber an, dessen Zeiten sie lesen können.',
                        'Schreib sie als Text, denn Text kann ein Handy vorlesen und eine Suchmaschine finden, ein Foto eines Schildes nicht. Wenn sich deine Zeiten je nach Saison ändern, sorge dafür, dass es genau eine Stelle zum Ändern gibt. Zwei Stellen laufen immer auseinander.',
                    ],
                },
                {
                    title: 'Mach die Kontaktaufnahme leicht',
                    body: [
                        'Eine Telefonnummer sollte beim Antippen am Handy die Wähltastatur öffnen. Das ist eine einzige Zeile im Code und fehlt auf erstaunlich vielen Seiten. Dazu kommt ein zweiter Weg für Leute, die nicht anrufen wollen: eine E-Mail-Adresse oder ein kurzes Formular mit möglichst wenigen Feldern.',
                        'Name, Nachricht und eine Möglichkeit zur Antwort genügen. Jedes zusätzliche Feld kostet dich einen Teil der Leute, die angefangen haben, es auszufüllen.',
                    ],
                },
                {
                    title: 'Verwende eigene Fotos',
                    body: [
                        'Ein Bild von deinem Geschäft, deiner Werkstatt oder deinem Team sagt einem Besucher mehr als jedes Stockfoto, und es zeigt, dass der Betrieb wirklich existiert. Drei bis sechs gute Fotos reichen für den Anfang völlig.',
                        'Fotos sind außerdem der häufigste Grund, warum eine kleine Seite langsam ist. Verkleinere sie vor dem Hochladen auf die Größe, in der sie angezeigt werden, und nimm ein modernes Format. Eine Seite, die am Handy in unter zwei Sekunden offen ist, bringt mehr als ein zusätzliches Foto.',
                    ],
                },
                {
                    title: 'Impressum und Datenschutzerklärung',
                    body: [
                        'Eine geschäftliche Website in Österreich braucht ein Impressum mit dem rechtlichen Namen, der Adresse und einer Kontaktmöglichkeit. Sammelt die Seite Daten, auch nur über ein Kontaktformular, braucht sie außerdem eine Datenschutzerklärung, die beschreibt, was wirklich mit diesen Daten passiert.',
                        'Verlinke beides in der Fußzeile jeder Seite. Eine Erklärung von einer anderen Seite zu kopieren ist riskant, weil sie die Technik eines anderen beschreibt. Halte sie lieber kurz und richtig.',
                    ],
                },
                {
                    title: 'Was warten kann',
                    body: [
                        'Ein Blog, ein Newsletter, Animationen und eine lange Über-uns-Seite können später kommen. Jedes davon kostet Zeit beim Bauen und beim Aktuellhalten, und keines beantwortet die Frage, mit der ein Erstbesucher kommt.',
                        'Fang mit den fünf Punkten oben an, veröffentliche und schau danach, wonach die Leute am Telefon fragen. Diese Liste zeigt dir, was die Seite als Nächstes sagen sollte.',
                    ],
                },
            ],
            closing:
                'Wenn du nicht sicher bist, was auf deine Seite gehört, frag nach einem Fixpreis. Das Angebot listet die Seiten und was jede davon tut, damit du den Umfang siehst, bevor die Arbeit beginnt.',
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
            intro: 'A website for a small business usually takes two to four weeks from the first message to launch. Most of that time goes into waiting for texts, photos and decisions; writing the code is the smaller part. Here is how the weeks are spent, so you know what to expect and what is expected of you.',
            sections: [
                {
                    title: 'The first conversation',
                    body: [
                        'You tell me what the business does, who the site is for and what a visitor should do there: call, book, find the address, order. We talk about it by phone or e-mail, and I ask for things I would otherwise guess at, such as existing logos, photos and any site you already have.',
                        'This step costs nothing and commits you to nothing. At the end you know whether the project is realistic and roughly what it involves.',
                    ],
                },
                {
                    title: 'The offer, in writing',
                    body: [
                        'After the conversation you get a written offer with the pages, what each page does, the price and the time frame. Prices for a small business site begin at 600 EUR. The price in the offer is the price you pay, so there is nothing to discover halfway through.',
                        'When you accept, you pay 50 percent. The rest is due at launch. I do not start building before the offer is accepted, and you do not pay for work that has not started.',
                    ],
                },
                {
                    title: 'Building it, with a look along the way',
                    body: [
                        'You see a working version early, while it is still easy to change direction. Reading a description of a website tells you little, whereas clicking through a real one shows you at once what is missing or in the wrong place.',
                        'Changes inside the agreed scope are included. Most delays in this phase are on the content side: a text that is not written yet, photos that are still being taken. I will tell you early which pieces I am waiting for.',
                    ],
                },
                {
                    title: 'Launch and the weeks after',
                    body: [
                        'The site goes live on your own domain. You get the code and the access you need, so the site does not depend on me, and the remaining part of the price is due.',
                        'After launch there are 14 days for feedback and fixes, included in the price. Real use shows things nobody saw during building, such as a phone number with a typo or a photo that is too large on an older phone.',
                    ],
                },
            ],
            closing:
                'Work outside the agreed scope, such as new pages added later, is billed at 30 EUR per hour and agreed with you before it starts. If you have a project in mind, ask for a fixed price and the offer will cover all of the above.',
        },
        de: {
            title: 'So läuft ein Website-Projekt ab',
            description:
                'So läuft ein Website-Projekt vom ersten Gespräch bis zum Start: vier Schritte, meist 2 bis 4 Wochen, mit Fixpreis vor Arbeitsbeginn.',
            intro: 'Eine Website für einen kleinen Betrieb dauert meist zwei bis vier Wochen von der ersten Nachricht bis zum Start. Den größten Teil dieser Zeit verbringt man mit dem Warten auf Texte, Fotos und Entscheidungen, das Schreiben des Codes ist der kleinere Teil. So verteilen sich die Wochen, damit du weißt, was dich erwartet und was von dir erwartet wird.',
            sections: [
                {
                    title: 'Das erste Gespräch',
                    body: [
                        'Du erzählst mir, was der Betrieb macht, für wen die Seite gedacht ist und was ein Besucher dort tun soll: anrufen, buchen, die Adresse finden, bestellen. Wir sprechen darüber am Telefon oder per E-Mail, und ich frage nach Dingen, die ich sonst raten müsste, etwa vorhandene Logos, Fotos und eine bestehende Seite.',
                        'Dieser Schritt kostet nichts und verpflichtet zu nichts. Am Ende weißt du, ob das Projekt realistisch ist und was ungefähr dazugehört.',
                    ],
                },
                {
                    title: 'Das Angebot, schriftlich',
                    body: [
                        'Nach dem Gespräch bekommst du ein schriftliches Angebot mit den Seiten, dem, was jede Seite tut, dem Preis und dem Zeitrahmen. Die Preise für eine Seite für kleine Betriebe beginnen bei 600 EUR. Der Preis im Angebot ist der Preis, den du zahlst, mitten im Projekt gibt es also keine Überraschung.',
                        'Mit der Zusage zahlst du 50 Prozent, der Rest ist zum Start fällig. Ich beginne nicht zu bauen, bevor das Angebot angenommen ist, und du zahlst nichts für Arbeit, die noch nicht begonnen hat.',
                    ],
                },
                {
                    title: 'Die Umsetzung, mit Einblick zwischendurch',
                    body: [
                        'Du siehst früh eine lauffähige Version, solange sich die Richtung noch leicht ändern lässt. Die Beschreibung einer Website sagt wenig, eine echte durchzuklicken zeigt dagegen sofort, was fehlt oder an der falschen Stelle steht.',
                        'Änderungen im vereinbarten Umfang sind enthalten. Die meisten Verzögerungen in dieser Phase kommen von den Inhalten: ein Text, der noch nicht geschrieben ist, Fotos, die noch gemacht werden. Ich sage dir früh, auf welche Teile ich warte.',
                    ],
                },
                {
                    title: 'Der Start und die Wochen danach',
                    body: [
                        'Die Seite geht auf deiner eigenen Domain online. Du bekommst den Code und die Zugänge, die du brauchst, damit die Seite nicht von mir abhängt, und der restliche Teil des Preises ist fällig.',
                        'Nach dem Start gibt es 14 Tage für Rückmeldungen und Korrekturen, im Preis enthalten. Im echten Einsatz zeigt sich, was beim Bauen niemand gesehen hat, zum Beispiel eine Telefonnummer mit Tippfehler oder ein Foto, das auf einem älteren Handy zu groß ist.',
                    ],
                },
            ],
            closing:
                'Arbeit außerhalb des vereinbarten Umfangs, etwa später ergänzte Seiten, kostet 30 EUR pro Stunde und wird vorher mit dir vereinbart. Wenn du ein Projekt im Kopf hast, frag nach einem Fixpreis, das Angebot deckt dann alles oben Genannte ab.',
        },
    },
    {
        slug: 'what-a-small-business-website-costs',
        date: '2026-12-23',
        cover: '/blog/website-cost.svg',
        coverAlt: {
            en: 'Three price facts: from 600 euro, 50 percent paid when ordering, 30 euro per hour outside the agreed scope',
            de: 'Drei Preisangaben: ab 600 Euro, 50 Prozent bei Auftrag, 30 Euro pro Stunde außerhalb des vereinbarten Umfangs',
        },
        en: {
            title: 'What a Small Business Website Costs',
            description:
                'What a small business website costs: prices start at 600 EUR, 50 percent when you order, 30 EUR per hour for extras. What the price covers.',
            intro: 'Quotes for the same website can differ by a factor of ten, because "a website" can mean a one-page business card or a shop with accounts and payments. The useful question is what a price includes and what happens when you want something extra. This is how I handle it.',
            sections: [
                {
                    title: 'What I charge',
                    body: [
                        'Websites for small businesses start at 600 EUR. The final price depends on the pages and features, and you get it as a fixed price in writing before any work begins. If the work takes longer than I estimated, that is my problem and not an extra charge for you.',
                        'You pay 50 percent when you accept the offer and the rest at launch. There is no monthly fee for the build itself.',
                    ],
                },
                {
                    title: 'What the price covers',
                    body: [
                        'The offer lists the pages and what each of them does. Changes inside that scope are included while the site is being built, and so are fixes during the 14 days after launch. At handover you receive the code and the access you need, so the site is yours.',
                        'When you compare quotes, ask each provider the same questions. What exactly is in the price? Are the domain and hosting included, and who pays them afterwards? Who owns the code? What happens if you want a change two months later?',
                    ],
                },
                {
                    title: 'What costs extra',
                    body: [
                        'Work outside the agreed scope is billed at 30 EUR per hour, and I agree the effort with you before I start. A new page added half a year later is a typical case. You see the estimate first and decide whether it is worth it.',
                        'That keeps the first price honest. Nothing has to be squeezed into the offer "just in case", because adding it later has a known price.',
                    ],
                },
                {
                    title: 'What makes a site cost more',
                    body: [
                        'The number of pages matters, but features matter more. A contact form is cheap. Online booking, a shop, user accounts or anything connected to other systems takes real time, and the price follows the time.',
                        'Texts and photos also decide the effort. If you bring them, the work is quicker. If I have to write or arrange them, the offer says so and the price reflects it.',
                    ],
                },
                {
                    title: 'How long it takes',
                    body: [
                        'Usually two to four weeks from the first message to launch. The time depends mostly on how fast texts, photos and decisions come in, so a prepared customer gets a faster site. The offer names the time frame next to the price.',
                    ],
                },
            ],
            closing:
                'If you want a number for your own case, describe the business and what the site should do, and ask for a fixed price. The first conversation is free and commits you to nothing.',
        },
        de: {
            title: 'Was eine Website für kleine Betriebe kostet',
            description:
                'Was eine Website für kleine Betriebe kostet: Preise ab 600 EUR, 50 Prozent bei Auftrag, 30 EUR pro Stunde für Zusätze. Was der Preis abdeckt.',
            intro: 'Angebote für dieselbe Website können sich um das Zehnfache unterscheiden, denn "eine Website" kann eine einseitige Visitenkarte sein oder ein Shop mit Konten und Zahlungen. Die nützliche Frage lautet, was ein Preis enthält und was passiert, wenn du etwas zusätzlich willst. So gehe ich damit um.',
            sections: [
                {
                    title: 'Was ich verlange',
                    body: [
                        'Websites für kleine Betriebe beginnen bei 600 EUR. Der Endpreis hängt von den Seiten und Funktionen ab, und du bekommst ihn als Fixpreis schriftlich, bevor die Arbeit beginnt. Dauert die Arbeit länger als von mir geschätzt, ist das mein Problem und kein Aufpreis für dich.',
                        'Du zahlst 50 Prozent mit der Zusage zum Angebot und den Rest zum Start. Für den Bau selbst gibt es keine monatliche Gebühr.',
                    ],
                },
                {
                    title: 'Was der Preis abdeckt',
                    body: [
                        'Das Angebot listet die Seiten und was jede davon tut. Änderungen innerhalb dieses Umfangs sind während des Baus enthalten, ebenso Korrekturen in den 14 Tagen nach dem Start. Bei der Übergabe bekommst du den Code und die nötigen Zugänge, die Seite gehört also dir.',
                        'Wenn du Angebote vergleichst, stell allen Anbietern dieselben Fragen. Was genau ist im Preis? Sind Domain und Hosting enthalten, und wer zahlt sie danach? Wem gehört der Code? Was passiert, wenn du zwei Monate später eine Änderung willst?',
                    ],
                },
                {
                    title: 'Was extra kostet',
                    body: [
                        'Arbeit außerhalb des vereinbarten Umfangs kostet 30 EUR pro Stunde, und ich vereinbare den Aufwand mit dir, bevor ich anfange. Ein typischer Fall ist eine neue Seite, die ein halbes Jahr später dazukommt. Du siehst zuerst die Schätzung und entscheidest, ob es sich lohnt.',
                        'Das hält den ersten Preis ehrlich. Es muss nichts "für alle Fälle" ins Angebot gepackt werden, weil das spätere Ergänzen einen bekannten Preis hat.',
                    ],
                },
                {
                    title: 'Was eine Seite teurer macht',
                    body: [
                        'Die Zahl der Seiten spielt eine Rolle, die Funktionen noch mehr. Ein Kontaktformular ist günstig. Online-Buchung, ein Shop, Benutzerkonten oder die Anbindung an andere Systeme brauchen echte Zeit, und der Preis folgt der Zeit.',
                        'Auch Texte und Fotos bestimmen den Aufwand. Bringst du sie mit, geht es schneller. Muss ich sie schreiben oder zusammenstellen, steht das im Angebot, und der Preis berücksichtigt es.',
                    ],
                },
                {
                    title: 'Wie lange es dauert',
                    body: [
                        'Meist zwei bis vier Wochen von der ersten Nachricht bis zum Start. Die Dauer hängt vor allem davon ab, wie schnell Texte, Fotos und Entscheidungen kommen, ein gut vorbereiteter Kunde bekommt also eine schnellere Seite. Das Angebot nennt den Zeitrahmen neben dem Preis.',
                    ],
                },
            ],
            closing:
                'Wenn du eine Zahl für deinen eigenen Fall willst, beschreib den Betrieb und was die Seite können soll, und frag nach einem Fixpreis. Das erste Gespräch ist kostenlos und verpflichtet zu nichts.',
        },
    },
];

export const BLOG_ROUTES = BLOG_POSTS.map((p) => `/blog/${p.slug}`);

// A section body is one string or a list of paragraphs; the page and the server snapshot both want a list.
export const paragraphs = (body) => (Array.isArray(body) ? body : [body]);

// Rounded up, never below one minute; about 200 words a minute for plain prose.
export const readingMinutes = (t) => {
    const words = [
        t.intro,
        ...t.sections.map((x) => `${x.title} ${paragraphs(x.body).join(' ')}`),
        t.closing,
    ]
        .join(' ')
        .split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
};

export const postBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

export const BLOG_COPY = {
    en: {
        h1: 'Blog',
        lead: 'Guides on what a website needs, what it costs and how a project runs.',
        read: 'Read the guide',
        minutes: (n) => `${n} min read`,
        back: 'All guides',
        toc: 'In this guide',
        cta: 'Ask for a fixed price',
    },
    de: {
        h1: 'Blog',
        lead: 'Ratgeber dazu, was eine Website braucht, was sie kostet und wie ein Projekt abläuft.',
        read: 'Ratgeber lesen',
        minutes: (n) => `${n} Min. Lesezeit`,
        back: 'Alle Ratgeber',
        toc: 'In diesem Ratgeber',
        cta: 'Fixpreis anfragen',
    },
};
