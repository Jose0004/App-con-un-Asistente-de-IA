import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function PrivateLayout({ children }:{ children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main>{children}</main>
      </div>
    </div>
  )
}