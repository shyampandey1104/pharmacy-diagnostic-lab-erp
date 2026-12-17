const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8007';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getDashboard: () => request('/api/dashboard'),
  listRecords: (moduleKey) => request(`/api/${moduleKey}`),
  createRecord: (moduleKey, payload) =>
    request(`/api/${moduleKey}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteRecord: (moduleKey, id) =>
    request(`/api/${moduleKey}/${id}`, {
      method: 'DELETE',
    }),
};
