import React, { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import ToursPage from './pages/ToursPage'
import PrivateLayout from './layouts/PrivateLayout'
import { useAuthStore } from './store/authStore'

export default function App() {
  const { user } = useAuthStore()
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (!user) return <LoginPage />

  let page: React.ReactNode = <div className="p-4">Dashboard</div>
  if (hash.startsWith('#/tours')) page = <ToursPage />

  return <PrivateLayout>{page}</PrivateLayout>
}