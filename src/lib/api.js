import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function fetchWithDemoFallback(endpoint, fallbackData) {
  try {
    const res = await apiClient.get(endpoint)
    return { data: res.data, isLive: true }
  } catch {
    return { data: fallbackData, isLive: false }
  }
}
