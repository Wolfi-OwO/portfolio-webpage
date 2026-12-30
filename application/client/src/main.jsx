import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes.jsx';
import './index.css';
import './motion.css';
import { setTestMode } from './utils/auth.js';

// The status page lives on its own `status.` subdomain and its own standalone
// bundle (see status.html, status-main.jsx and server.js) — it never reaches
// this entry point.
// The site must know whether it runs in test mode before the first page decides who is signed in.
fetch('/api/info')
    .then((r) => (r.ok ? r.json() : null))
    .then((info) => setTestMode(info?.testMode === true))
    .catch(() => {})
    .finally(() => {
        createRoot(document.getElementById('root')).render(
            <StrictMode>
                <RouterProvider router={router} />
            </StrictMode>,
        );
    });

// Production only: in development a cached shell would hide every change.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () =>
        navigator.serviceWorker.register('/sw.js').catch(() => {}),
    );
}
