'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) =>
    pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="logo">🧠</span>
        <span className="title">DSS Supplier</span>
        <span className="status-badge">Sistem Aktif</span>
      </div>

      <div className="nav-menu">
        <Link href="/" className={isActive('/')}>
          Home
        </Link>
        <Link href="/suppliers" className={isActive('/suppliers')}>
          Supplier
        </Link>
        <Link href="/dss" className={isActive('/dss')}>
          Proses DSS
        </Link>
      </div>
    </nav>
  )
}
