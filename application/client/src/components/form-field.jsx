/** A labelled form control: the label wraps the single child so clicking it focuses the control. */
export function FormField({ label, required = false, children }) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">
                {label}
                {required && <span className="text-[var(--down)]"> *</span>}
            </span>
            {children}
        </label>
    );
}
