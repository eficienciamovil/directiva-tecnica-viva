import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface LayoutProps {
  children: ReactNode
  fullWidth?: boolean
}

export function Layout({ children, fullWidth = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className={`flex-1 ${fullWidth ? 'w-full' : 'max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8'} py-8`}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
