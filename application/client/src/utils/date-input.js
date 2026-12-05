/** yyyy-mm-dd, the only format <input type="date"> accepts. */
export function toDateInput(value) {
    if (!value) return '';
    return new Date(value).toISOString().slice(0, 10);
}
