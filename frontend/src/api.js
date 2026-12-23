const configuredBase = import.meta.env.VITE_API_URL
const API_BASE = (configuredBase || (import.meta.env.DEV ? 'http://localhost:8080' : '')).replace(/\/$/, '')

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const raw = await response.text()
  let data = null
  if (raw) {
    try {
      data = JSON.parse(raw)
    } catch {
      data = raw
    }
  }

  if (!response.ok) {
    const validation = data?.validationErrors
      ? Object.values(data.validationErrors).join('. ')
      : ''
    const message = [data?.message || data?.error || `Error HTTP ${response.status}`, validation]
      .filter(Boolean)
      .join(': ')
    throw new Error(message)
  }

  return data
}
