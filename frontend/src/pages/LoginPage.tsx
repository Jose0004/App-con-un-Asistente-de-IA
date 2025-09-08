import React, { useState } from 'react'
import { api } from '../api'
import { useAuthStore } from '../store/authStore'

export default function LoginPage() {
  const loginStore = useAuthStore()
  const [email, setEmail] = useState('admin@admin.com')
  const [password, setPassword] = useState('Admin123!')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/login', { email, password })
      loginStore.login(res.data.access_token, res.data.user)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error de login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="border rounded p-6 w-96 space-y-4">
        <h1 className="text-xl font-semibold">Login</h1>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <div>
          <label className="block text-sm">Email</label>
          <input className="border rounded w-full p-2" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input type="password" className="border rounded w-full p-2" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button disabled={loading} className="w-full py-2 bg-blue-600 text-white rounded">{loading?'Enviando...':'Entrar'}</button>
      </form>
    </div>
  )
}