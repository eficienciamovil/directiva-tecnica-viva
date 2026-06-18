import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { Shield, LogIn, UserPlus } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

type Tab = 'signin' | 'signup'

export function Auth() {
  const { user, signIn, signUp } = useAuth()
  const [tab, setTab] = useState<Tab>('signin')
  const [isLoading, setIsLoading] = useState(false)

  const [signInForm, setSignInForm] = useState({ email: '', password: '' })
  const [signUpForm, setSignUpForm] = useState({ email: '', password: '', fullName: '' })

  if (user) return <Navigate to="/" replace />

  async function handleSignIn(e: FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    try {
      await signIn(signInForm.email, signInForm.password)
      toast.success('Sesión iniciada correctamente')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSignUp(e: FormEvent) {
    e.preventDefault()
    if (signUpForm.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres')
      return
    }
    setIsLoading(true)
    try {
      await signUp(signUpForm.email, signUpForm.password, signUpForm.fullName)
      toast.success('Cuenta creada. Revisá tu correo para confirmar el registro.')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al registrarse')
    } finally {
      setIsLoading(false)
    }
  }

  const inputClass =
    'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-institutional-800 focus:border-transparent transition'

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-institutional-900 rounded-2xl mb-4">
            <Shield className="text-blue-300" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Directiva Técnica Viva</h1>
          <p className="text-sm text-gray-500 mt-1">Sistema de gestión doctrinal institucional</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {(['signin', 'signup'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-medium transition-colors ${
                  tab === t
                    ? 'text-institutional-800 border-b-2 border-institutional-800 bg-blue-50/50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {t === 'signin' ? <LogIn size={15} /> : <UserPlus size={15} />}
                {t === 'signin' ? 'Iniciar sesión' : 'Crear cuenta'}
              </button>
            ))}
          </div>

          <div className="p-7">
            {tab === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    className={inputClass}
                    placeholder="usuario@institución.mil"
                    value={signInForm.email}
                    onChange={(e) => setSignInForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    required
                    className={inputClass}
                    placeholder="••••••••"
                    value={signInForm.password}
                    onChange={(e) => setSignInForm((p) => ({ ...p, password: e.target.value }))}
                  />
                </div>
                <Button type="submit" className="w-full mt-2" size="lg" isLoading={isLoading}>
                  <LogIn size={16} />
                  Ingresar al sistema
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    className={inputClass}
                    placeholder="Apellido Nombre"
                    value={signUpForm.fullName}
                    onChange={(e) => setSignUpForm((p) => ({ ...p, fullName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    className={inputClass}
                    placeholder="usuario@institución.mil"
                    value={signUpForm.email}
                    onChange={(e) => setSignUpForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    className={inputClass}
                    placeholder="Mínimo 6 caracteres"
                    value={signUpForm.password}
                    onChange={(e) => setSignUpForm((p) => ({ ...p, password: e.target.value }))}
                  />
                </div>
                <Button type="submit" className="w-full mt-2" size="lg" isLoading={isLoading}>
                  <UserPlus size={16} />
                  Crear cuenta
                </Button>
                <p className="text-xs text-gray-500 text-center">
                  Las nuevas cuentas tienen rol de lector. Un administrador puede ampliar los permisos.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
