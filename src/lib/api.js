const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
export async function api(path, options = {}) {
  const token = sessionStorage.getItem('acadex_admin_token')
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Request failed. Please try again.')
  return data
}
