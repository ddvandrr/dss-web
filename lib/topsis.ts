export function calculateTOPSIS(data: any[], criteria: any[]) {
  const matrix = data.map(d =>
    criteria.map(c => d[c.name])
  )

  const norm = criteria.map((_, j) =>
    Math.sqrt(matrix.reduce((s, r) => s + r[j] ** 2, 0))
  )

  const weighted = matrix.map(row =>
    row.map((v, j) => (v / norm[j]) * criteria[j].weight)
  )

  const idealPos = criteria.map((c, j) =>
    c.type === 'benefit'
      ? Math.max(...weighted.map(r => r[j]))
      : Math.min(...weighted.map(r => r[j]))
  )

  const idealNeg = criteria.map((c, j) =>
    c.type === 'benefit'
      ? Math.min(...weighted.map(r => r[j]))
      : Math.max(...weighted.map(r => r[j]))
  )

  const preference = data.map((d, i) => {
    const dPos = Math.sqrt(
      weighted[i].reduce((s, v, j) => s + (v - idealPos[j]) ** 2, 0)
    )
    const dNeg = Math.sqrt(
      weighted[i].reduce((s, v, j) => s + (v - idealNeg[j]) ** 2, 0)
    )
    return {
      name: d.name,
      score: Number((dNeg / (dPos + dNeg)).toFixed(4))
    }
  })

  const ranking = [...preference].sort((a, b) => b.score - a.score)

  return { preference, ranking }
}
