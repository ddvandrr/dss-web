import { Supplier } from "@/types/supplier"

export function getSystemStatus(
  suppliers: Supplier[],
  weights: number[]
) {
  if (suppliers.length < 3) {
    return {
      status: "warning",
      message: "Minimal 3 supplier untuk DSS"
    }
  }

  if (weights.length === 0) {
    return {
      status: "error",
      message: "Bobot kriteria belum tersedia"
    }
  }

  return {
    status: "ready",
    message: "Sistem siap melakukan DSS"
  }
}
