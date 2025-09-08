
import axios from 'axios'
import { useAuthStore } from './store/authStore'

// Usamos host explícito para evitar ':3000' sin host
const API_URL = 'http://127.0.0.1:3000'
axios.defaults.baseURL = API_URL

export const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token

  if (token) {
    const headers = config.headers ?? {}
    if (typeof (headers as any).set === 'function') {
      ;(headers as any).set('Authorization', `Bearer ${token}`)
    } else {
      ;(headers as any)['Authorization'] = `Bearer ${token}`
    }
    config.headers = headers as any
  }

  // Debug: confirma adónde pega
  console.log('[API] baseURL:', config.baseURL, 'url:', config.url)
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      useAuthStore.getState().logout()
    }
    return Promise.reject(err)
  }
)
