'use client'

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'
import { Radar } from 'react-chartjs-2'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

export default function SupplierRadar({
  data
}: {
  data: { criterion: string; value: number }[]
}) {
  const chartData = {
    labels: data.map(d => d.criterion),
    datasets: [
      {
        label: 'Nilai Supplier',
        data: data.map(d => d.value),
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        borderColor: 'rgba(37, 99, 235, 1)',
        borderWidth: 2,
        pointBackgroundColor: '#2563eb'
      }
    ]
  }

  const options = {
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 20
        }
      }
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <Radar data={chartData} options={options} />
    </div>
  )
}
