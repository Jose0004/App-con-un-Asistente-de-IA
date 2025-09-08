import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = { id: number; email: string; nombre: string; roles: string[] }
type State = {
  user: User | null
  token: string | null
  permissions: Record<string, string[]> // e.g., { Tour: ['create','read','update'] }
  login: (token: string, user: User) => void
  logout: () => void
}

function permissionsFromRoles(roles: string[]): Record<string, string[]> {
  const perms: Record<string, string[]> = {}
  if (roles.includes('admin')) {
    perms['*'] = ['manage']
  }
  if (roles.includes('editor')) {
    perms['Tour'] = ['create','read','update']
  }
  return perms
}

export const useAuthStore = create<State>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      permissions: {},
      login: (token, user) => set({ token, user, permissions: permissionsFromRoles(user.roles) }),
      logout: () => set({ token: null, user: null, permissions: {} })
    }),
    { name: 'auth-store' }
  )
)