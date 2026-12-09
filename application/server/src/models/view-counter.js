import mongoose from 'mongoose';

/**
 * One row per README that shows a views badge, plus one row (`__owner`) that
 * remembers whether the owner is currently browsing their own repos.
 *
 * The badge is loaded through GitHub's image proxy, so every request arrives
 * from GitHub's address, with no cookie and no user agent worth reading. There
 * is no way to tell the owner from anyone else at request time; the owner row
 * is the workaround: while `pausedUntil` is in the future, nothing is counted.
 */
const viewCounterSchema = new mongoose.Schema(
    {
        key: { type: String, required: true, unique: true },
        count: { type: Number, default: 0 },
        pausedUntil: { type: Date, default: null },
    },
    { timestamps: true },
);

const ViewCounterModel = mongoose.model('ViewCounter', viewCounterSchema);

export { ViewCounterModel };
