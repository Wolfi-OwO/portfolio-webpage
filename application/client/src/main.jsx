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
const root = createRoot(document.getElementById('root'));
const render = (key) =>
    root.render(
        <StrictMode>
            <RouterProvider key={key} router={router} />
        </StrictMode>,
    );

// Drawn at once: waiting for /api/info held back the first paint of every visitor for a flag that only test runs set.
// In test mode the tree is mounted again, so that the pages decide anew who is signed in.
// The admin pages are the exception: they send a visitor to the sign-in form at once, before a late answer could help.
const adminPage = /^(\/de)?\/admin\//.test(window.location.pathname);
if (!adminPage) render('visitor');
fetch('/api/info')
    .then((r) => (r.ok ? r.json() : null))
    .then((info) => {
        if (info?.testMode !== true) return;
        setTestMode(true);
        if (!adminPage) render('test-mode');
    })
    .catch(() => {})
    .finally(() => {
        if (adminPage) render('visitor');
    });

// Production only: in development a cached shell would hide every change.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () =>
        navigator.serviceWorker.register('/sw.js').catch(() => {}),
    );
}
