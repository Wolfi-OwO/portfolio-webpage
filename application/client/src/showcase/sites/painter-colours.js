/** Eight lime-paint shades. Names in both languages, because a shade is ordered by its name. */
export const SHADES = [
    ['chalk-blue', '#9dbdd3', 'Chalk blue', 'Kreideblau'],
    ['fir', '#2c5a49', 'Fir', 'Tanne'],
    ['straw', '#ecd684', 'Straw', 'Stroh'],
    ['brick', '#9c3f2d', 'Brick', 'Ziegel'],
    ['lilac', '#bcabd6', 'Lilac', 'Flieder'],
    ['ochre', '#dba33c', 'Ochre', 'Ocker'],
    ['petrol', '#1d5c6e', 'Petrol', 'Petrol'],
    ['chalk', '#e6e9e4', 'Chalk', 'Kreide'],
].map(([id, hex, en, de]) => ({ id, hex, en, de }));

const DARK = '#1e2a33';
const LIGHT = '#f7f6ee';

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
