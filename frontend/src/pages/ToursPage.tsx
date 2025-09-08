import React, { useEffect, useState } from 'react'
import { api } from '../api'
import { useAuthStore } from '../store/authStore'

type Tour = { id:number; nombre:string; destino:string; descripcion:string; precio:number; fecha_inicio:string }

function can(permSet: Record<string, string[]>, subject: string, action: string) {
  if (permSet['*']?.includes('manage')) return true
  return permSet[subject]?.includes(action) || false
}

export default function ToursPage() {
  const { permissions } = useAuthStore()
  const [tours, setTours] = useState<Tour[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Tour|null>(null)
  const [form, setForm] = useState({ nombre:'', destino:'', descripcion:'', precio:0, fecha_inicio: '' })

  const load = async () => {
    const { data } = await api.get('/tours')
    setTours(data)
  }
  useEffect(()=>{ load() }, [])

  const openCreate = () => { setEditing(null); setForm({ nombre:'', destino:'', descripcion:'', precio:0, fecha_inicio:''}); setModalOpen(true) }
  const openEdit = (t: Tour) => { setEditing(t); setForm({ ...t }); setModalOpen(true) }

  const save = async () => {
    if (editing) {
      await api.patch(`/tours/${editing.id}`, form)
    } else {
      await api.post('/tours', form)
    }
    setModalOpen(false)
    await load()
  }

  const del = async (id:number) => {
    if (!confirm('¿Eliminar tour?')) return
    await api.delete(`/tours/${id}`)
    await load()
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Tours</h2>
        {can(permissions, 'Tour', 'create') && (
          <button className="px-3 py-1 rounded bg-green-600 text-white" onClick={openCreate}>Crear Tour</button>
        )}
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">Destino</th>
            <th className="p-2 border">Precio</th>
            <th className="p-2 border">Inicio</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tours.map(t => (
            <tr key={t.id}>
              <td className="p-2 border">{t.id}</td>
              <td className="p-2 border">{t.nombre}</td>
              <td className="p-2 border">{t.destino}</td>
              <td className="p-2 border">Q {t.precio}</td>
              <td className="p-2 border">{t.fecha_inicio}</td>
              <td className="p-2 border space-x-2">
                {can(permissions, 'Tour', 'update') && <button className="px-2 py-1 border rounded" onClick={()=>openEdit(t)}>Editar</button>}
                {can(permissions, 'Tour', 'delete') && <button className="px-2 py-1 border rounded" onClick={()=>del(t.id)}>Eliminar</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-[600px] space-y-3">
            <h3 className="font-semibold">{editing ? 'Editar' : 'Crear'} Tour</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm">Nombre</label>
                <input className="border rounded w-full p-2" value={form.nombre} onChange={e=>setForm({...form, nombre:e.target.value})} />
              </div>
              <div>
                <label className="block text-sm">Destino</label>
                <input className="border rounded w-full p-2" value={form.destino} onChange={e=>setForm({...form, destino:e.target.value})} />
              </div>
              <div className="col-span-2">
                <label className="block text-sm">Descripción</label>
                <textarea className="border rounded w-full p-2" value={form.descripcion} onChange={e=>setForm({...form, descripcion:e.target.value})} />
              </div>
              <div>
                <label className="block text-sm">Precio</label>
                <input type="number" className="border rounded w-full p-2" value={form.precio} onChange={e=>setForm({...form, precio:Number(e.target.value)})} />
              </div>
              <div>
                <label className="block text-sm">Fecha de Inicio</label>
                <input type="date" className="border rounded w-full p-2" value={form.fecha_inicio} onChange={e=>setForm({...form, fecha_inicio:e.target.value})} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button className="px-3 py-1 border rounded" onClick={()=>setModalOpen(false)}>Cancelar</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={save}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}