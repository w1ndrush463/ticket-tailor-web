const BASE = '/api';

async function request(path, options = {}) {
  const url = `${BASE}/${path.replace(/^\//, '')}`;
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error(body.error || body.message || `API error ${res.status}`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return res.json();
}

export function get(path) {
  return request(path);
}

export function post(path, body) {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: typeof body === 'string' ? body : new URLSearchParams(body).toString(),
  });
}

export function patch(path, body) {
  return request(path, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: typeof body === 'string' ? body : new URLSearchParams(body).toString(),
  });
}

export function del(path) {
  return request(path, { method: 'DELETE' });
}

export async function testConnection() {
  try {
    await get('event_series?limit=1');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

export async function getAllPages(path) {
  let results = [];
  let url = path.includes('?') ? path : `${path}?limit=100`;
  while (url) {
    const data = await get(url);
    results = results.concat(data.data || []);
    url = data.links?.next ? data.links.next.replace('https://api.tickettailor.com/v1/', '') : null;
  }
  return results;
}
