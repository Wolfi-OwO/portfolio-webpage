/**
 * Six painted houses. Every `hex` was measured in the photo itself (median of a patch of wall),
 * so the recipe, the page and the picture show the same colour.
 * `mix` is grams of pigment for ten litres of white lime paint.
 */
export const HOUSES = [
    {
        id: 'yellow',
        photo: 'wall-yellow',
        name: ['Broom yellow', 'Ginstergelb'],
        alt: [
            'Bright yellow wall with a person walking past',
            'Leuchtend gelbe Wand, eine Person geht vorbei',
        ],
        hex: '#fcc802',
        pos: '100% 100%',
        wide: '78% 100%',
        parts: [],
        mix: [
            ['Bismuth yellow', 'Bismutgelb', 640],
            ['Yellow ochre', 'Gelber Ocker', 85],
        ],
        note: [
            'Loud in a shop, warm in a stairwell. On a full living room wall it takes three coats.',
            'Laut im Geschäft, warm im Stiegenhaus. An einer ganzen Wohnzimmerwand braucht es drei Anstriche.',
        ],
    },
    {
        id: 'chalk',
        photo: 'arch-red',
        name: ['Chalk and red', 'Kalk und Rot'],
        alt: [
            'Cream wall with a red base and a red door in an arch',
            'Cremeweiße Wand mit rotem Sockel und roter Tür im Bogen',
        ],
        hex: '#fef9e5',
        pos: '51% 100%',
        wide: '50% 100%',
        parts: [
            ['Base', 'Sockel', '#be132e'],
            ['Door', 'Tür', '#831318'],
        ],
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 12],
            ['Raw umber', 'Umbra natur', 3],
        ],
        note: [
            'The red base hides splashes from the street. Inside it does the same for school bags.',
            'Der rote Sockel schluckt Spritzer von der Straße. Innen macht er das Gleiche bei Schultaschen.',
        ],
    },
    {
        id: 'rose',
        photo: 'house-pink',
        name: ['Old rose', 'Altrosa'],
        alt: [
            'Pink brick house with dark green doors and windows',
            'Rosa Ziegelhaus mit dunkelgrünen Türen und Fenstern',
        ],
        hex: '#d6c5c7',
        pos: '20% 30%',
        wide: '40% 40%',
        parts: [['Doors', 'Türen', '#1d3740']],
        mix: [
            ['Red iron oxide', 'Eisenoxidrot', 46],
            ['Bone black', 'Beinschwarz', 9],
        ],
        note: [
            'Nearly grey at noon, clearly pink in the evening. The dark green keeps it from turning sweet.',
            'Zu Mittag fast grau, am Abend deutlich rosa. Das dunkle Grün nimmt ihm die Süße.',
        ],
    },
    {
        id: 'ochre',
        photo: 'door-ochre',
        name: ['Ochre', 'Ocker'],
        alt: [
            'Ochre wall with a pale blue door and the house number 38',
            'Ockerfarbene Wand mit hellblauer Tür und der Hausnummer 38',
        ],
        hex: '#dc9e3c',
        pos: '47% 40%',
        wide: '50% 60%',
        parts: [
            ['Door', 'Tür', '#b1daef'],
            ['Frame', 'Rahmen', '#dddddb'],
        ],
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 520],
            ['Burnt sienna', 'Siena gebrannt', 70],
        ],
        note: [
            'The oldest wall colour there is, made of earth. It fades slowly and evenly.',
            'Die älteste Wandfarbe überhaupt, aus Erde. Sie verblasst langsam und gleichmäßig.',
        ],
    },
    {
        id: 'sand',
        photo: 'house-dusk',
        name: ['Evening sand', 'Abendsand'],
        alt: [
            'Tall sand-yellow house with a hard shadow against a dark blue sky',
            'Hohes sandgelbes Haus mit hartem Schatten vor dunkelblauem Himmel',
        ],
        hex: '#e3b265',
        pos: '50% 0%',
        wide: '50% 20%',
        parts: [['Door', 'Tür', '#023041']],
        mix: [
            ['Yellow ochre', 'Gelber Ocker', 310],
            ['Raw sienna', 'Siena natur', 60],
        ],
        note: [
            'Made for the sun from the west. On a north wall we add a little more ochre.',
            'Gemacht für Sonne aus dem Westen. An einer Nordwand nehmen wir etwas mehr Ocker.',
        ],
    },
    {
        id: 'olive',
        photo: 'walls-modern',
        name: ['Dark olive', 'Dunkles Oliv'],
        alt: [
            'Olive, white and pale yellow walls under a blue sky',
            'Olivfarbene, weiße und blassgelbe Mauern unter blauem Himmel',
        ],
        hex: '#765911',
        pos: '27% 50%',
        wide: '30% 50%',
        parts: [
            ['Corner', 'Kante', '#e4e5df'],
            ['Next wall', 'Nachbarwand', '#ece2c0'],
        ],
        mix: [
            ['Raw umber', 'Umbra natur', 430],
            ['Yellow ochre', 'Gelber Ocker', 380],
            ['Bone black', 'Beinschwarz', 40],
        ],
        note: [
            'Needs a white corner next to it. Then a small room looks deep, not dark.',
            'Braucht eine weiße Kante daneben. Dann wirkt ein kleiner Raum tief und nicht dunkel.',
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
