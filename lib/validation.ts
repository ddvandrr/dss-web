export function validateWeights(weights: number[]) {
  const sum = weights.reduce((a, b) => a + b, 0)

  return {
    valid: Math.abs(sum - 1) < 0.01,
    sum: Number(sum.toFixed(3)),
    message:
      Math.abs(sum - 1) < 0.01
        ? "Bobot valid (Σ = 1)"
        : "Bobot tidak valid (Σ ≠ 1)"
  }
}
