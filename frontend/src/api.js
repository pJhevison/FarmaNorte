export const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3000/api';
export async function request(path, { token, method = 'GET', body, signal, blob = false } = {}) {
    const response = await fetch(`${API}${path}`, { method, signal, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });
    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const err = new Error(data.erro || `Erro HTTP ${response.status}`);
        err.status = response.status;
        throw err;
    }
    return response.status === 204 ? null : blob ? response.blob() : response.json();
}
export function formatDate(value) { return value ? new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value)) : '—'; }
export const number = value => Number(value || 0).toLocaleString('pt-BR');
export const profiles = { administrador: 'Administrador', gestor: 'Gestor', farmaceutico: 'Farmacêutico' };
