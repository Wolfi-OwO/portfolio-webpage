const TOKEN_STORAGE_KEY = 'portfolio.adminToken';

// A token is only worth keeping while the server would still accept it. Treating a stored but expired one as a
// signed-in admin made every public page switch to its English admin variant, whose calls then all failed with
// "jwt expired", and the passkeys page showed an error instead of the sign-in form.
function expiresAt(token) {
    try {
        const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        return typeof payload.exp === 'number' ? payload.exp * 1000 : null;
    } catch {
        return null;
    }
}

function getAdminToken() {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) return null;
    const expiry = expiresAt(token);
    if (expiry !== null && expiry <= Date.now()) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        return null;
    }
    return token;
}

function isAdmin() {
    return Boolean(getAdminToken());
}

function clearAdminToken() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
}

function authHeaders() {
    const token = getAdminToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
}

async function logout() {
    try {
        await fetch('/auth/logout', { method: 'POST', headers: authHeaders() });
    } finally {
        clearAdminToken();
    }
}

export {
    TOKEN_STORAGE_KEY,
    expiresAt,
    getAdminToken,
    isAdmin,
    clearAdminToken,
    authHeaders,
    logout,
};
