'use client'

import { usePathname } from 'next/navigation'
import { AuthProvider } from '@/context/AuthContext'
import { Sidebar } from './Sidebar'

const AUTH_PATHS = ['/login', '/register']

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = AUTH_PATHS.includes(pathname)

  return (
    <AuthProvider>
      {isAuthPage ? (
        <>{children}</>
      ) : (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{
            flex: 1,
            padding: '2.5rem 3rem',
            backgroundColor: 'var(--surface)',
            overflowY: 'auto',
            minHeight: '100vh',
          }}>
            {children}
          </main>
        </div>
      )}
    </AuthProvider>
  )
}
