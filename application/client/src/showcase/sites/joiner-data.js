export const WOODS = {
    larch: { en: 'Larch', de: 'Lärche', rate: 640 },
    oak: { en: 'Oak', de: 'Eiche', rate: 860 },
    ash: { en: 'Ash', de: 'Esche', rate: 760 },
    walnut: { en: 'Walnut', de: 'Nuss', rate: 1290 },
};

/** Table length in cm. */
export const LENGTH = { min: 120, max: 280 };
export const STEP = 20;

/** Furniture sizes in cm. */
export const PIECES = {
    wardrobe: { w: 180, h: 215, d: 62 },
    sideboard: { w: 190, h: 82, d: 46 },
    table: { w: 200, h: 75, d: 90 },
    bench: { w: 170, h: 46, d: 36 },
    stool: { w: 38, h: 46, d: 34 },
    hall: { w: 95, h: 190, d: 36 },
};

// Where the rendered layers sit inside the room picture, as fractions of it. Written out by the render script.
export const SIZES = [1920, 1080];
export const TABLE = [0.1026, 0.4184, 0.9566, 1];
export const DRAWER = [0.4533, 0.6223, 0.5977, 0.6739];
export const ENDS = {
    120: [0.6785, 0.5996],
    140: [0.7031, 0.5981],
    160: [0.7275, 0.5966],
    180: [0.7517, 0.5951],
    200: [0.7757, 0.5936],
    220: [0.7996, 0.5922],
    240: [0.8233, 0.5907],
    260: [0.8468, 0.5893],
    280: [0.8701, 0.5878],
};
