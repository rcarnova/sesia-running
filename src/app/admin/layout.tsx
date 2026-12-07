// src/app/admin/layout.tsx
// Pagina riservata: fuori dal menu e fuori dai motori di ricerca. Il link lo hanno Ros e Manuel.
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin | Sesia Running Vercelli',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}
