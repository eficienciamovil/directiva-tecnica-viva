import { Link } from 'react-router-dom'
import { BookOpen, MessageSquare, FileText, History, Shield, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Badge } from '../components/ui/Badge'
import { useActiveDirective } from '../hooks/useDirectives'
import { formatDate, directiveStatusLabels, getDirectiveStatusVariant } from '../utils'

const modules = [
  {
    to: '/directiva',
    icon: BookOpen,
    title: 'Directiva Vigente',
    description: 'Consultá la directiva activa, sus secciones, datos generales e historial de versiones.',
    color: 'bg-blue-50 text-blue-800 border-blue-200',
    iconColor: 'text-blue-700',
  },
  {
    to: '/chat',
    icon: MessageSquare,
    title: 'Asistente IA',
    description: 'Hacé preguntas sobre la directiva. El asistente responde exclusivamente con el contenido vigente y cita fuentes.',
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    iconColor: 'text-emerald-700',
  },
  {
    to: '/propuestas',
    icon: FileText,
    title: 'Propuestas de Mejora',
    description: 'Registrá sugerencias de aclaración, modificación o incorporación para análisis por la autoridad responsable.',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    iconColor: 'text-amber-700',
  },
  {
    to: '/directiva#historial',
    icon: History,
    title: 'Historial de Versiones',
    description: 'Accedé al registro histórico de todas las versiones de la directiva para trazabilidad doctrinal.',
    color: 'bg-purple-50 text-purple-800 border-purple-200',
    iconColor: 'text-purple-700',
  },
]

export function Home() {
  const { directive, isLoading } = useActiveDirective()

  return (
    <Layout>
      {/* Hero */}
      <div className="relative overflow-hidden bg-institutional-900 rounded-2xl px-8 py-12 mb-10 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={36} className="text-blue-300" />
            <h1 className="text-3xl font-bold tracking-tight">Directiva Técnica Viva</h1>
          </div>
          <p className="text-blue-200 text-lg leading-relaxed">
            Sistema digital para consulta, aplicación, revisión y mejora continua de directivas técnicas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/directiva"
              className="inline-flex items-center gap-2 bg-white text-institutional-900 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors shadow"
            >
              <BookOpen size={16} />
              Ver Directiva Vigente
            </Link>
            <Link
              to="/chat"
              className="inline-flex items-center gap-2 border border-blue-400 text-blue-200 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-institutional-800 transition-colors"
            >
              <MessageSquare size={16} />
              Consultar Asistente IA
            </Link>
          </div>
        </div>
        {/* Decorative */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-institutional-700 rounded-full opacity-30" />
        <div className="absolute -right-4 -bottom-8 w-40 h-40 bg-blue-600 rounded-full opacity-20" />
      </div>

      {/* Estado directiva vigente */}
      <div className="mb-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-start gap-4">
            <div className="shrink-0 mt-0.5">
              {isLoading ? (
                <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
              ) : directive ? (
                <CheckCircle size={28} className="text-green-600" />
              ) : (
                <AlertCircle size={28} className="text-amber-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              {isLoading ? (
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-48" />
                  <div className="h-3 bg-gray-100 rounded animate-pulse w-72" />
                </div>
              ) : directive ? (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Directiva vigente</p>
                    <p className="text-base font-semibold text-gray-900 mt-0.5">{directive.title}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Código</p>
                    <p className="text-sm font-medium text-gray-800">{directive.code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Versión</p>
                    <p className="text-sm font-medium text-gray-800">{directive.version}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Vigencia desde</p>
                    <p className="text-sm font-medium text-gray-800">{formatDate(directive.effective_date)}</p>
                  </div>
                  <Badge variant={getDirectiveStatusVariant(directive.status)}>
                    {directiveStatusLabels[directive.status]}
                  </Badge>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-medium text-gray-700">No hay una directiva vigente cargada</p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Un administrador debe subir la directiva para habilitar todas las funcionalidades.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Módulos */}
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Accesos principales</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {modules.map(({ to, icon: Icon, title, description, color, iconColor }) => (
          <Link
            key={to}
            to={to}
            className={`group block rounded-xl border p-5 hover:shadow-md transition-all ${color}`}
          >
            <div className={`mb-3 ${iconColor}`}>
              <Icon size={28} />
            </div>
            <h3 className="font-semibold text-base mb-1.5">{title}</h3>
            <p className="text-sm leading-relaxed opacity-80">{description}</p>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
              Acceder <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>
    </Layout>
  )
}
