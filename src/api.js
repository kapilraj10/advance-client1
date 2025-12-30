// Lightweight fetch-based API helper that uses Vite env var VITE_API_URL
// Exports functions expected by UI components and returns objects shaped like { data: ... }

const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

// Helpful runtime warnings when VITE_API_URL is unset or points to the frontend dev server.
if (typeof window !== 'undefined') {
    try {
        if (!BASE) console.warn('VITE_API_URL is not set. Requests will go to the frontend origin and likely return HTML. Set VITE_API_URL in client/.env to your backend base URL, e.g. http://localhost:4000')
        else if (BASE === window.location.origin) console.warn(`VITE_API_URL (${BASE}) matches the frontend origin. Make sure it points to your backend API.`)
    } catch {
        /* ignore in non-browser environments */
    }
}

let authToken = null
try { authToken = localStorage.getItem('token') } catch (err) { /* SSR or restricted storage */ console.debug('localStorage access failed', err) }

export function setAuthToken(token) {
    authToken = token
    try {
        if (token) localStorage.setItem('token', token)
        else localStorage.removeItem('token')
    } catch (err) { console.debug('localStorage set/remove failed', err) }
}

async function request(path, { method = 'GET', body, headers = {} } = {}) {
    // Ensure API routes are prefixed with /api so they match server mounting (app.use('/api', ...)).
    const apiPath = path.startsWith('/api') ? path : `/api${path.startsWith('/') ? path : '/' + path}`
    const url = BASE ? `${BASE}${apiPath}` : apiPath
    const opts = { method, headers: { ...headers } }
    if (authToken) opts.headers['Authorization'] = `Bearer ${authToken}`
    if (body) {
        opts.headers['Content-Type'] = 'application/json'
        opts.body = JSON.stringify(body)
    }

    const res = await fetch(url, opts)
    const text = await res.text()
    let data = null
    try { data = text ? JSON.parse(text) : null } catch (err) { console.debug('JSON parse failed, returning text', err); data = text }
    if (!res.ok) {
        const err = new Error((data && data.msg) || res.statusText || 'Request failed')
        err.response = { data, status: res.status }
        throw err
    }
    return { data }
}

// Auth
export const login = (payload) => request('/auth/login', { method: 'POST', body: payload })
export const register = (payload) => request('/auth/register', { method: 'POST', body: payload })

// Profile (server exposes GET /api/auth/me)
export const getProfile = () => request('/auth/me')

// Advances
// monthlySummary: backend exposes GET /api/advances?month=YYYY-MM (optional). Keep helper accepting { month }
export const monthlySummary = (payload) => {
    if (payload && payload.month) {
        return request(`/advances?month=${encodeURIComponent(payload.month)}`)
    }
    return request('/advances')
}
export const advancesDashboard = () => request('/advances/dashboard/stats')
export const getAdvance = (id) => request(`/advances/${id}`)
export const addAdvanceUsage = (id, payload) => request(`/advances/${id}/usages`, { method: 'POST', body: payload })
export const updateAdvance = (id, payload) => request(`/advances/${id}`, { method: 'PUT', body: payload })
export const deleteAdvance = (id) => request(`/advances/${id}`, { method: 'DELETE' })
export const createAdvance = (payload) => request('/advances', { method: 'POST', body: payload })

// Convenience: export default an object too
export default {
    login,
    register,
    setAuthToken,
    getProfile,
    monthlySummary,
    advancesDashboard,
    getAdvance,
    addAdvanceUsage,
    updateAdvance,
    deleteAdvance,
    createAdvance
}
