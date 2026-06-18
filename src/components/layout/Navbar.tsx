import { Link, useLocation } from 'react-router-dom'
import { Shield, BookOpen, MessageSquare, FileText, Settings, LogIn, LogOut, User, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const navLinks = [
  { to: '/directiva', label: 'Directiva', icon: BookOpen },
  { to: '/chat', label: 'Asistente IA', icon: MessageSquare },
  { to: '/propuestas', label: 'Propuestas', icon: FileText },
]

export function Navbar() {
  const { user, role, signOut } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  const linkClass = (path: string) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-institutional-700 text-white'
        : 'text-blue-200 hover:bg-institutional-700 hover:text-white'
    }`

  return (
    <nav className="bg-institutional-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <Shield className="text-blue-300 shrink-0" size={22} />
            <span className="text-white font-semibold text-base tracking-wide hidden sm:block">
              Directiva Técnica Viva
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={linkClass(to)}>
                <Icon size={15} />
                {label}
              </Link>
            ))}
            {role === 'admin' && (
              <>
                <Link to="/subir-directiva" className={linkClass('/subir-directiva')}>
                  <BookOpen size={15} />
                  Subir directiva
                </Link>
                <Link to="/admin" className={linkClass('/admin')}>
                  <Settings size={15} />
                  Administración
                </Link>
              </>
            )}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <span className="flex items-center gap-1.5 text-blue-300 text-sm">
                  <User size={14} />
                  <span className="text-blue-200">{user.email}</span>
                  {role === 'admin' && (
                    <span className="ml-1 bg-blue-700 text-blue-100 text-xs px-1.5 py-0.5 rounded">
                      Admin
                    </span>
                  )}
                </span>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-blue-200 hover:text-white hover:bg-institutional-700 rounded-md transition-colors"
                >
                  <LogOut size={14} />
                  Salir
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-blue-200 hover:text-white hover:bg-institutional-700 rounded-md transition-colors"
              >
                <LogIn size={14} />
                Ingresar
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-blue-200 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-institutional-700 pb-3">
          <div className="px-4 pt-3 space-y-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={linkClass(to)}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
            {role === 'admin' && (
              <>
                <Link to="/subir-directiva" className={linkClass('/subir-directiva')} onClick={() => setMobileOpen(false)}>
                  <BookOpen size={15} />Subir directiva
                </Link>
                <Link to="/admin" className={linkClass('/admin')} onClick={() => setMobileOpen(false)}>
                  <Settings size={15} />Administración
                </Link>
              </>
            )}
            {user ? (
              <button
                onClick={() => { signOut(); setMobileOpen(false) }}
                className="w-full flex items-center gap-1.5 px-3 py-2 text-sm text-blue-200 hover:text-white hover:bg-institutional-700 rounded-md transition-colors"
              >
                <LogOut size={15} />Salir ({user.email})
              </button>
            ) : (
              <Link
                to="/auth"
                className={linkClass('/auth')}
                onClick={() => setMobileOpen(false)}
              >
                <LogIn size={15} />Ingresar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
