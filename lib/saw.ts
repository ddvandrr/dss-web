export function calculateSAW(
  data: any[],
  criteria: any[],
  weights: number[]
) {
  const normalization: any[] = []
  const preference: any[] = []

  // === VALIDATION (anti NaN)
  if (criteria.length !== weights.length) {
    throw new Error('Jumlah kriteria ≠ jumlah bobot AHP')
  }

  // === Hitung min / max
  criteria.forEach(c => {
    const values = data.map(d => Number(d[c.name]) || 0)
    c.min = Math.min(...values)
    c.max = Math.max(...values)
  })

  data.forEach(d => {
    let score = 0

    criteria.forEach((c, i) => {
      const value = Number(d[c.name]) || 0

      if (value === 0 || c.max === 0 || c.min === 0) return

      const norm =
        c.type === 'benefit'
          ? value / c.max
          : c.min / value

      score += norm * weights[i]
    })

    preference.push({
      name: d.name,
      score: Number(score.toFixed(4))
    })
  })

  const ranking = [...preference].sort((a, b) => b.score - a.score)

  return { ranking }
}
