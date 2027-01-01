/** Metals, pieces and prices of the goldsmith example. Lengths are millimetres, weights grams. */
export const METALS = [
    {
        id: 'yellow',
        en: 'Yellow gold 750',
        de: 'Gelbgold 750',
        base: '#d3a64f',
        light: '#efd596',
        dark: '#8f6a25',
        density: 15.5,
        gram: 104,
        work: 420,
    },
    {
        id: 'rose',
        en: 'Rose gold 750',
        de: 'Roségold 750',
        base: '#cf9078',
        light: '#edc3b0',
        dark: '#8a5543',
        density: 15.2,
        gram: 104,
        work: 420,
    },
    {
        id: 'platinum',
        en: 'Platinum 950',
        de: 'Platin 950',
        base: '#959aa4',
        light: '#dfe2e8',
        dark: '#555a65',
        density: 20.7,
        gram: 62,
        work: 560,
    },
    {
        id: 'silver',
        en: 'Silver 925',
        de: 'Silber 925',
        base: '#a9adb0',
        light: '#eef0f0',
        dark: '#5f6467',
        density: 10.4,
        gram: 2.4,
        work: 190,
    },
];
export const metalBy = (id) => METALS.find((m) => m.id === id);

const WALL = 1.7;

/** Weight of a plain band: the ring rolled out flat, as wide as it is and 1.7 mm thick. */
export function bandWeight({ metal, width, inner = 18 }) {
    return (Math.PI * (inner + WALL) * width * WALL * metal.density) / 1000;
}

export function pairPrice({ metal, width, curved }) {
    const one = bandWeight({ metal, width }) * metal.gram + metal.work + (curved ? 40 : 0);
    return Math.round((one * 2) / 10) * 10;
}

export const PIECES = [
    {
        id: 'signet',
        w: 24,
        h: 27,
        metal: 'yellow',
        gram: 11.2,
        price: 1890,
        en: 'Signet ring, blank',
        de: 'Siegelring, ohne Gravur',
        note: [
            'We engrave it once you know what belongs on it.',
            'Wir gravieren ihn, sobald Sie wissen, was darauf gehört.',
        ],
    },
    {
        id: 'pendant',
        w: 26,
        h: 44,
        metal: 'silver',
        gram: 6.4,
        price: 210,
        en: 'Hammered disc',
        de: 'Gehämmerte Scheibe',
        note: [
            'Each blow stays visible. On a 45 cm chain.',
            'Jeder Schlag bleibt sichtbar. An einer Kette mit 45 cm.',
        ],
    },
    {
        id: 'garnet',
        w: 21,
        h: 26,
        metal: 'rose',
        gram: 3.8,
        price: 940,
        en: 'Ring with garnet',
        de: 'Ring mit Granat',
        note: [
            'A round stone, set low, so it does not catch on wool.',
            'Ein runder Stein, tief gefasst, damit er nicht an der Wolle hängt.',
        ],
    },
    {
        id: 'hoops',
        w: 48,
        h: 23,
        metal: 'yellow',
        gram: 5.1,
        price: 780,
        en: 'Open hoops',
        de: 'Offene Creolen',
        note: [
            'Hollow would be cheaper. These are solid.',
            'Hohl wäre billiger. Diese sind massiv.',
        ],
    },
    {
        id: 'bangle',
        w: 66,
        h: 58,
        metal: 'silver',
        gram: 31,
        price: 340,
        en: 'Bangle, forged',
        de: 'Armreif, geschmiedet',
        note: [
            'Forged from one rod and closed without solder.',
            'Aus einem Stab geschmiedet und ohne Lot geschlossen.',
        ],
    },
    {
        id: 'studs',
        w: 20,
        h: 8,
        metal: 'platinum',
        gram: 2.6,
        price: 460,
        en: 'Small studs',
        de: 'Kleine Ohrstecker',
        note: ['Six millimetres across, for every day.', 'Sechs Millimeter groß, für jeden Tag.'],
    },
];

export const CARD_WIDTH = 53.98; // short side of a bank card, ISO/IEC 7810
export const CSS_MM = 96 / 25.4;
const SCALE_KEY = 'showcase-goldsmith-mm';
const SIZE_KEY = 'showcase-goldsmith-size';

const read = (key) => {
    try {
        return Number(sessionStorage.getItem(key)) || null;
    } catch {
        return null; // storage can be blocked, the page works without it
    }
};
const write = (key, value) => {
    try {
        sessionStorage.setItem(key, value);
    } catch {
        // see read()
    }
};
export const savedScale = () => read(SCALE_KEY);
export const saveScale = (value) => write(SCALE_KEY, value);
export const savedInner = () => read(SIZE_KEY);
export const saveInner = (value) => write(SIZE_KEY, value);
export const ringSize = (inner) => Math.round(inner * Math.PI);
