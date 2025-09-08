import React from 'react'
import { useAuthStore } from '../store/authStore'

export default function Header() {
  const { user, logout } = useAuthStore()
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <div className="font-semibold">Agencia de Tours</div>
      <div className="flex items-center gap-4">
        <span className="text-sm">Hola, {user?.nombre}</span>
        <button className="px-3 py-1 rounded bg-gray-800 text-white" onClick={logout}>Logout</button>
      </div>
    </div>
  )
}