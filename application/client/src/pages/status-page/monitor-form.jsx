import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { inputCls, labelCls } from './status-shared.js';

export function MonitorForm({ editing, existingGroups, onSubmit, onCancel }) {
    const [name, setName] = useState(editing?.name ?? '');
    const [url, setUrl] = useState(editing?.url ?? '');
    const [group, setGroup] = useState(editing?.group ?? '');
    const [metrionKey, setMetrionKey] = useState(editing?.metrionKey ?? '');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const isContainerApp = Boolean(editing?.containerApp);

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (!name.trim() || (!url.trim() && !isContainerApp)) {
            setError('Name and URL are required.');
            return;
        }

        if (!metrionKey.trim()) {
            setError('Metrion key is required.');
            return;
        }

        setSubmitting(true);
        try {
            await onSubmit({
                name: name.trim(),
                url: url.trim(),
                group: group.trim(),
                metrionKey: metrionKey.trim(),
            });
            if (!editing) {
                setName('');
                setUrl('');
                setGroup('');
                setMetrionKey('');
            }
        } catch (err) {
            setError(err.message || 'Failed to save monitor.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form
            id={editing ? undefined : 'monitor-form'}
            onSubmit={handleSubmit}
            className="mb-6 flex flex-wrap items-end gap-3 rounded-lg border border-dashed border-[var(--line)] bg-[var(--surface)] p-4"
        >
            <p className="basis-full font-mono text-2xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Admin · {editing ? 'Edit monitor' : 'Add monitor'}
            </p>

            {isContainerApp && (
                <p className="basis-full font-mono text-2xs text-[var(--muted)]">
                    Container App: {editing.containerApp.name} ({editing.containerApp.resourceGroup}
                    ) — status comes from Azure's control plane; it is never probed over HTTP. The
                    URL below is only a display link.
                </p>
            )}

            <label className="flex-1 basis-40">
                <span className={labelCls}>Name</span>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="My Website"
                    className={inputCls}
                />
            </label>

            <label className="flex-[2] basis-64">
                <span className={labelCls}>URL{isContainerApp ? ' (link only)' : ''}</span>
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={
                        isContainerApp
                            ? 'https://example.com (display link)'
                            : 'https://example.com'
                    }
                    className={`${inputCls} font-mono`}
                />
            </label>

            <label className="flex-1 basis-40">
                <span className={labelCls}>Group (optional)</span>
                <input
                    list="monitor-groups"
                    type="text"
                    value={group}
                    onChange={(e) => setGroup(e.target.value)}
                    placeholder="e.g. ML Visualizer"
                    className={inputCls}
                />
                <datalist id="monitor-groups">
                    {existingGroups?.map((g) => (
                        <option key={g} value={g} />
                    ))}
                </datalist>
            </label>

            <label className="flex-1 basis-40">
                <span className={labelCls}>Metrion key</span>
                <input
                    type="text"
                    value={metrionKey}
                    onChange={(e) => setMetrionKey(e.target.value)}
                    placeholder="e.g. netviz"
                    className={`${inputCls} font-mono`}
                />
            </label>

            <div className="flex items-center gap-2">
                {editing && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="inline-flex cursor-pointer items-center rounded-md border border-[var(--line)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                    >
                        Cancel
                    </button>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <PlusIcon className="h-4 w-4" />
                    {submitting ? 'Saving…' : editing ? 'Save changes' : 'Add monitor'}
                </button>
            </div>

            {error && <p className="w-full text-sm text-[var(--down)]">{error}</p>}
        </form>
    );
}
