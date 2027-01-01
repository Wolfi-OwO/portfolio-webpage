/** The six paints of the example painter. Each one can take over the whole website. */
export const COLOURS = [
    {
        id: 'lake',
        name: ['Lake blue', 'Seeblau'],
        hex: '#1f5c74',
        mix: [
            ['Ultramarine', 'Ultramarin', 180],
            ['Chrome oxide green', 'Chromoxidgrün', 60],
        ],
    },
    {
        id: 'brick',
        name: ['Brick red', 'Ziegelrot'],
        hex: '#93392a',
        mix: [
            ['Red iron oxide', 'Eisenoxidrot', 420],
            ['Raw umber', 'Umbra natur', 40],
        ],
    },
    {
        id: 'rose',
        name: ['Old rose', 'Altrosa'],
        hex: '#d9b8b1',
        mix: [
            ['Red iron oxide', 'Eisenoxidrot', 46],
            ['Bone black', 'Beinschwarz', 9],
        ],
    },
    {
        id: 'ochre',
        name: ['Ochre', 'Ocker'],
        hex: '#d99a3f',
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 520],
            ['Burnt sienna', 'Siena gebrannt', 70],
        ],
    },
    {
        id: 'olive',
        name: ['Olive', 'Olivgrün'],
        hex: '#625d31',
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 300],
            ['Raw umber', 'Umbra natur', 260],
        ],
    },
    {
        id: 'chalk',
        name: ['Chalk', 'Kreide'],
        hex: '#efe9da',
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 10],
            ['Raw umber', 'Umbra natur', 6],
        ],
    },
];

export const PAINTS = {
    emulsion: { name: ['Emulsion paint', 'Dispersionsfarbe'], rate: 11.5 },
    lime: { name: ['Lime paint', 'Kalkfarbe'], rate: 19 },
};

/** All four walls, doors and windows included: taping around them takes as long as painting them. */
export const wallArea = ({ l, w, h }) => Math.round(2 * (l + w) * h);

export const roomPrice = (room) =>
    Math.round((wallArea(room) * PAINTS[room.paint].rate + 90) / 10) * 10;

const DARK = '#191713';
const LIGHT = '#fffdf6';

function luminance(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

/** Text colour for a wall: whichever of the two reads better, measured and not guessed. */
export const inkOn = (wall) => (contrast(wall, DARK) >= contrast(wall, LIGHT) ? DARK : LIGHT);
