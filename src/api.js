const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export const getToken = () => localStorage.getItem('accessToken');
export const setToken = (t) => localStorage.setItem('accessToken', t);
export const clearToken = () => localStorage.removeItem('accessToken');

export async function api(path, { method = 'GET', body } = {}) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (res.status === 401 && token) clearToken(); // token kedaluwarsa/tidak valid
  if (!res.ok) {
    const msg = Array.isArray(data?.message) ? data.message.join(', ') : data?.message;
    throw new Error(msg ?? `Error ${res.status}`);
  }
  return data;
}
