export default function Home() {
  return (
    <div className="container">
      <div className="card home">
        <div className="hero">
          <h1>
            DSS Pemilihan <span>Supplier</span>
          </h1>
          <p className="subtitle">
            Sistem Pendukung Keputusan untuk menentukan supplier terbaik
            menggunakan metode <strong>SAW</strong> dan <strong>TOPSIS</strong>.
          </p>
        </div>

        <div className="menu-grid">
          <a href="/suppliers" className="menu-card">
            <div className="icon">📦</div>
            <h3>Kelola Supplier</h3>
            <p>
              Input dan manajemen data supplier beserta nilai kriteria
              penilaian.
            </p>
          </a>

          <a href="/dss" className="menu-card primary">
            <div className="icon">📊</div>
            <h3>Proses DSS</h3>
            <p>
              Lakukan perhitungan SAW & TOPSIS, lihat ranking,
              grafik, dan analisis otomatis.
            </p>
          </a>
        </div>
      </div>
    </div>
  )
}
