import React from 'react'
import { useAuthStore } from '../store/authStore'

function can(permSet: Record<string, string[]>, subject: string, action: string) {
  if (permSet['*']?.includes('manage')) return true
  return permSet[subject]?.includes(action) || false
}

export default function Sidebar() {
  const { permissions } = useAuthStore()
  return (
    <aside className="w-64 border-r p-4 space-y-2">
      <a className="block hover:underline" href="#">Dashboard</a>
      {can(permissions, 'Tour', 'read') && <a className="block hover:underline" href="#/tours">Tours</a>}
      <a className="block hover:underline opacity-50 pointer-events-none" href="#">Clientes</a>
      <a className="block hover:underline opacity-50 pointer-events-none" href="#">Reportes</a>
      {/* Visible only for admin manage User */}
      {permissions['*']?.includes('manage') && <a className="block hover:underline" href="#">Usuarios</a>}
    </aside>
  )
}