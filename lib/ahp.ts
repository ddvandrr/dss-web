export type AHPMatrix = number[][]

export function calculateAHPWeights(matrix: AHPMatrix) {
  const n = matrix.length

  // Step 1: column sum
  const colSum = Array(n).fill(0)
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      colSum[j] += matrix[i][j]
    }
  }

  // Step 2: normalize matrix
  const normalized = matrix.map(row =>
    row.map((val, j) => val / colSum[j])
  )

  // Step 3: priority vector
  const weights = normalized.map(
    row => row.reduce((a, b) => a + b, 0) / n
  )

  return weights
}
