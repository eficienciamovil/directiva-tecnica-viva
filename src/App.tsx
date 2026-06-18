import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Home } from './pages/Home'
import { Auth } from './pages/Auth'
import { DirectiveView } from './pages/DirectiveView'
import { DirectiveUpload } from './pages/DirectiveUpload'
import { Chat } from './pages/Chat'
import { Proposals } from './pages/Proposals'
import { Admin } from './pages/Admin'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontSize: '14px',
              maxWidth: '400px',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/directiva" element={<DirectiveView />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/propuestas" element={<Proposals />} />
          <Route
            path="/subir-directiva"
            element={
              <ProtectedRoute requiredRole="admin">
                <DirectiveUpload />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <Admin />
              </ProtectedRoute>
            }
          />
          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <p className="text-6xl font-bold text-gray-200 mb-4">404</p>
                  <p className="text-gray-500">Página no encontrada</p>
                  <a href="/" className="mt-4 inline-block text-institutional-800 underline text-sm">
                    Volver al inicio
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
