const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

async function request(path, { token, method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload.error || `Request failed with status ${response.status}`)
  }
  return payload
}

export const auth = {
  signup: (payload) => request('/api/auth/signup', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
}

export const categories = {
  list: (token) => request('/api/categories', { token }),
  create: (token, payload) => request('/api/categories', { token, method: 'POST', body: payload }),
  update: (token, id, payload) => request(`/api/categories/${id}`, { token, method: 'PUT', body: payload }),
  remove: (token, id) => request(`/api/categories/${id}`, { token, method: 'DELETE' }),
}

export const products = {
  list: (token) => request('/api/products', { token }),
  create: (token, payload) => request('/api/products', { token, method: 'POST', body: payload }),
  update: (token, id, payload) => request(`/api/products/${id}`, { token, method: 'PUT', body: payload }),
  remove: (token, id) => request(`/api/products/${id}`, { token, method: 'DELETE' }),
}

export const customers = {
  list: (token) => request('/api/customers', { token }),
  create: (token, payload) => request('/api/customers', { token, method: 'POST', body: payload }),
  update: (token, id, payload) => request(`/api/customers/${id}`, { token, method: 'PUT', body: payload }),
  remove: (token, id) => request(`/api/customers/${id}`, { token, method: 'DELETE' }),
}

export const orders = {
  list: (token) => request('/api/orders', { token }),
  create: (token, payload) => request('/api/orders', { token, method: 'POST', body: payload }),
}
