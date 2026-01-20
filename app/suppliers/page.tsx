'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Supplier } from '@/types/supplier'

export default function SuppliersPage() {
  const [data, setData] = useState<Supplier[]>([])
  const [form, setForm] = useState({
    name: '',
    price: '',
    quality: '',
    delivery_time: ''
  })

  async function loadData() {
    const { data } = await supabase.from('suppliers').select('*').order('name')
    setData(data || [])
  }

  async function addSupplier() {
    await supabase.from('suppliers').insert({
      name: form.name,
      price: Number(form.price),
      quality: Number(form.quality),
      delivery_time: Number(form.delivery_time)
    })
    setForm({ name: '', price: '', quality: '', delivery_time: '' })
    loadData()
  }

  async function deleteSupplier(id: string) {
    await supabase.from('suppliers').delete().eq('id', id)
    loadData()
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <div className="container">
      <div className="card">
        <h2>Manajemen Supplier</h2>

        <div className="action-bar">
          <input placeholder="Nama" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Harga" value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })} />
          <input placeholder="Kualitas" value={form.quality}
            onChange={e => setForm({ ...form, quality: e.target.value })} />
          <input placeholder="Waktu Kirim" value={form.delivery_time}
            onChange={e => setForm({ ...form, delivery_time: e.target.value })} />
          <button onClick={addSupplier}>Tambah</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Harga</th>
              <th>Kualitas</th>
              <th>Waktu Kirim</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.price}</td>
                <td>{s.quality}</td>
                <td>{s.delivery_time}</td>
                <td>
                  <button onClick={() => deleteSupplier(s.id)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
