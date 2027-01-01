/** Rooms, prices and the sum for a stay. Prices are per room and night for two, breakfast included. */
export const KINDS = [
    {
        id: 'gable',
        en: 'Gable room',
        de: 'Giebelzimmer',
        count: 4,
        w: 4.2,
        d: 4.4,
        price: 168,
        bed: 160,
        view: ['Lake, from under the roof', 'See, unter dem Dach'],
    },
    {
        id: 'lake',
        en: 'Lake room',
        de: 'Seezimmer',
        count: 6,
        w: 4.6,
        d: 6.2,
        price: 214,
        bed: 180,
        view: ['Lake', 'See'],
    },
    {
        id: 'corner',
        en: 'Corner room',
        de: 'Eckzimmer',
        count: 2,
        w: 6.4,
        d: 6.4,
        price: 268,
        bed: 180,
        view: ['Lake and rock face', 'See und Felswand'],
    },
];
export const DINNER = 38;
export const TOWN_TAX = 2.6;

export const nightsBetween = (from, to) => Math.round((to - from) / 86400000);

export function stayPrice({ kind, nights, guests, dinner }) {
    // One guest pays a fifth less for the room, not half: the room is taken either way.
    const room = Math.round(kind.price * (guests === 1 ? 0.8 : 1)) * nights;
    const meals = dinner ? DINNER * guests * nights : 0;
    const tax = TOWN_TAX * guests * nights;
    return { room, meals, tax, total: room + meals + tax };
}
