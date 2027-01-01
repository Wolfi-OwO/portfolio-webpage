export const WOODS = {
    larch: {
        en: 'Larch',
        de: 'Lärche',
        top: '#cf9455',
        front: '#b97c40',
        side: '#a56c35',
        grain: '#8f5a2a',
        rate: 640,
    },
    oak: {
        en: 'Oak',
        de: 'Eiche',
        top: '#c9a878',
        front: '#b3915f',
        side: '#9e7e4f',
        grain: '#80633b',
        rate: 860,
    },
    ash: {
        en: 'Ash',
        de: 'Esche',
        top: '#dfcba6',
        front: '#cbb58c',
        side: '#b8a176',
        grain: '#99835a',
        rate: 760,
    },
    walnut: {
        en: 'Walnut',
        de: 'Nuss',
        top: '#7b5a43',
        front: '#684a36',
        side: '#573d2c',
        grain: '#3f2a1d',
        rate: 1290,
    },
};

/** Table length in cm. */
export const LENGTH = { min: 120, max: 280 };

/** Furniture as front views, one scale for all: 1 cm is 1 unit. Origin is the floor line, left edge. */
export const PIECES = {
    wardrobe: { w: 180, h: 215, d: 62 },
    sideboard: { w: 190, h: 82, d: 46 },
    table: { w: 200, h: 75, d: 90 },
    bench: { w: 170, h: 46, d: 36 },
    stool: { w: 38, h: 46, d: 34 },
    hall: { w: 95, h: 190, d: 36 },
};
