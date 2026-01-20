'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { calculateSAW } from '@/lib/saw'
import { calculateTOPSIS } from '@/lib/topsis'

import { calculateAHPWeights } from '@/lib/ahp'
import { validateWeights } from '@/lib/validation'
import { getSystemStatus } from '@/lib/systemStatus'

import SupplierRadar from '@/components/RadarChart'

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement)

export default function DSSPage() {
  const [method, setMethod] = useState<'SAW' | 'TOPSIS'>('SAW')
  const [loading, setLoading] = useState(false)

  const [ranking, setRanking] = useState<any[]>([])
  const [sawResult, setSawResult] = useState<any[]>([])
  const [topsisResult, setTopsisResult] = useState<any[]>([])

  const [weights, setWeights] = useState<number[]>([])
  const [status, setStatus] = useState<any>(null)

  async function process(m: 'SAW' | 'TOPSIS') {
    setLoading(true)
    setMethod(m)

    const { data: suppliers } = await supabase.from('suppliers').select('*')
    const { data: criteria } = await supabase.from('criteria').select('*')

    if (!suppliers || !criteria || criteria.length === 0) {
      setLoading(false)
      return
    }

    // =============================
    // AHP MATRIX DINAMIS (NETRAL)
    // =============================
    const size = criteria.length
    const ahpMatrix = Array.from({ length: size }, (_, i) =>
      Array.from({ length: size }, (_, j) => (i === j ? 1 : 1))
    )

    const ahpWeights = calculateAHPWeights(ahpMatrix)

    // VALIDASI FINAL
    if (ahpWeights.length !== criteria.length) {
      console.error('Bobot AHP tidak sesuai jumlah kriteria')
      setLoading(false)
      return
    }

    setWeights(ahpWeights)
    setStatus(getSystemStatus(suppliers, ahpWeights))

    // =============================
    // DSS ENGINE
    // =============================
    const result =
      m === 'SAW'
        ? calculateSAW(suppliers, criteria, ahpWeights)
        : calculateTOPSIS(suppliers, criteria)

    setRanking(result.ranking)

    if (m === 'SAW') setSawResult(result.ranking)
    else setTopsisResult(result.ranking)

    setLoading(false)
  }

  useEffect(() => {
    process('SAW')
    process('TOPSIS')
  }, [])

  // ================= EXPORT
  function exportPDF() {
    const doc = new jsPDF()
    autoTable(doc, {
      head: [['Ranking', 'Supplier', 'Skor']],
      body: ranking.map((r, i) => [i + 1, r.name, r.score])
    })
    doc.save('hasil-dss.pdf')
  }

  function exportExcel() {
    const ws = XLSX.utils.json_to_sheet(
      ranking.map((r, i) => ({
        Ranking: i + 1,
        Supplier: r.name,
        Skor: r.score
      }))
    )
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Ranking')
    saveAs(
      new Blob([XLSX.write(wb, { type: 'array' })]),
      'hasil-dss.xlsx'
    )
  }

  const compareChart = {
    labels: sawResult.map(r => r.name),
    datasets: [
      { label: 'SAW', data: sawResult.map(r => r.score) },
      { label: 'TOPSIS', data: topsisResult.map(r => r.score) }
    ]
  }

  const validation = validateWeights(weights)

  const radarData =
    ranking[0]?.criteria?.map((c: any) => ({
      criterion: c.name,
      value: c.value
    })) || []

  return (
    <div className="container">
      <div className="card dss">

        <header className="dss-header">
          <div>
            <h2>DSS Pemilihan Supplier</h2>
            <p className="subtitle">
              Sistem pendukung keputusan menggunakan metode SAW dan TOPSIS
              dengan bobot AHP.
            </p>
          </div>
          <span className="badge">{method}</span>
        </header>

        {status && (
          <div className={`status ${status.status}`}>
            {status.message}
          </div>
        )}

        <div className="action-bar">
          <button onClick={() => process('SAW')}>Proses SAW</button>
          <button className="secondary" onClick={() => process('TOPSIS')}>
            Proses TOPSIS
          </button>
          <button onClick={exportPDF}>Export PDF</button>
          <button className="secondary" onClick={exportExcel}>
            Export Excel
          </button>
        </div>

        {loading && <p className="loading">⏳ Memproses DSS...</p>}

        <div className="grid-2">
          <section className="panel">
            <h3>Bobot Kriteria (AHP)</h3>
            <ul className="weight-list">
              {weights.map((w, i) => (
                <li key={i}>
                  K{i + 1}
                  <span>{w.toFixed(3)}</span>
                </li>
              ))}
            </ul>
            <p className="validation">{validation.message}</p>
          </section>

          <section className="panel">
            <h3>Profil Supplier Terbaik</h3>
            {radarData.length > 0 ? (
              <SupplierRadar data={radarData} />
            ) : (
              <p className="muted">Belum ada data profil</p>
            )}
          </section>
        </div>

        <section className="panel">
          <h3>Hasil Ranking</h3>
          <table>
            <tbody>
              {ranking.map((r, i) => (
                <tr key={r.name} className={i === 0 ? 'top-rank' : ''}>
                  <td>{i + 1}</td>
                  <td>{r.name}</td>
                  <td>{r.score.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {ranking[0] && (
          <section className="panel highlight">
            <h3>Analisis Otomatis</h3>
            <p>
              Supplier <strong>{ranking[0].name}</strong> direkomendasikan
              karena memperoleh skor tertinggi (
              <strong>{ranking[0].score.toFixed(4)}</strong>)
              berdasarkan metode <strong>{method}</strong>.
            </p>
          </section>
        )}

        <section className="panel">
          <h3>Perbandingan SAW vs TOPSIS</h3>
          <Bar data={compareChart} />
        </section>

      </div>
    </div>
  )
}
