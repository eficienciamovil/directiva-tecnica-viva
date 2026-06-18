import { Download, Calendar, User, Hash, BookOpen, Clock, AlertCircle } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { useActiveDirective, useAllDirectives } from '../hooks/useDirectives'
import {
  formatDate,
  formatDateTime,
  directiveStatusLabels,
  getDirectiveStatusVariant,
} from '../utils'

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="shrink-0 mt-0.5">
        <Icon size={16} className="text-gray-400" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-sm text-gray-900 font-medium mt-0.5 break-words">{value}</p>
      </div>
    </div>
  )
}

export function DirectiveView() {
  const { directive, isLoading, error } = useActiveDirective()
  const { directives: allDirectives } = useAllDirectives()

  if (isLoading) return (
    <Layout>
      <LoadingSpinner message="Cargando directiva vigente..." />
    </Layout>
  )

  if (error) return (
    <Layout>
      <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
        <AlertCircle size={18} />
        <p className="text-sm">Error al cargar la directiva: {error}</p>
      </div>
    </Layout>
  )

  if (!directive) return (
    <Layout>
      <div className="max-w-lg mx-auto text-center py-16">
        <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">Sin directiva vigente</h2>
        <p className="text-gray-500 mt-2 text-sm">
          No hay ninguna directiva con estado "Vigente" cargada en el sistema.
          Un administrador debe subir y publicar la directiva.
        </p>
      </div>
    </Layout>
  )

  const history = allDirectives.filter((d) => d.id !== directive.id)

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="success">Vigente</Badge>
              <span className="text-sm text-gray-500">{directive.code} — v{directive.version}</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{directive.title}</h1>
          </div>
          {directive.file_url && (
            <a href={directive.file_url} target="_blank" rel="noreferrer">
              <Button variant="outline">
                <Download size={15} />
                Descargar archivo
              </Button>
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Info panel */}
          <div className="space-y-5">
            <Card title="Datos generales">
              <InfoItem icon={Hash} label="Código" value={directive.code} />
              <InfoItem icon={BookOpen} label="Versión" value={directive.version} />
              <InfoItem icon={Calendar} label="Fecha de vigencia" value={formatDate(directive.effective_date)} />
              <InfoItem icon={User} label="Autoridad responsable" value={directive.authority} />
              <InfoItem icon={Clock} label="Cargada el" value={formatDateTime(directive.created_at)} />
              <div className="flex items-start gap-3 py-3">
                <div className="shrink-0 mt-0.5">
                  <Hash size={16} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Estado</p>
                  <div className="mt-1">
                    <Badge variant={getDirectiveStatusVariant(directive.status)}>
                      {directiveStatusLabels[directive.status]}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>

            {directive.observations && (
              <Card title="Observaciones">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {directive.observations}
                </p>
              </Card>
            )}
          </div>

          {/* Content panel */}
          <div className="lg:col-span-2 space-y-5">
            {directive.extracted_text ? (
              <Card title="Contenido de la directiva">
                <div className="max-h-[600px] overflow-y-auto">
                  <pre className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap font-sans">
                    {directive.extracted_text}
                  </pre>
                </div>
              </Card>
            ) : (
              <Card title="Contenido de la directiva">
                <div className="text-center py-8">
                  <AlertCircle size={32} className="mx-auto text-amber-400 mb-3" />
                  <p className="text-sm font-medium text-gray-600">Contenido textual no disponible</p>
                  <p className="text-xs text-gray-500 mt-1">
                    El archivo fue adjuntado pero no se cargó texto extraído.
                  </p>
                  {directive.file_url && (
                    <a href={directive.file_url} target="_blank" rel="noreferrer" className="mt-3 inline-block">
                      <Button variant="outline" size="sm">
                        <Download size={13} />
                        Descargar y leer el archivo
                      </Button>
                    </a>
                  )}
                </div>
              </Card>
            )}

            {/* Historial de versiones */}
            {history.length > 0 && (
              <Card title="Historial de versiones" description="Versiones anteriores archivadas para trazabilidad">
                <div id="historial" className="divide-y divide-gray-100">
                  {history.map((d) => (
                    <div key={d.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{d.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {d.code} — v{d.version} · Vigencia: {formatDate(d.effective_date)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant={getDirectiveStatusVariant(d.status)}>
                          {directiveStatusLabels[d.status]}
                        </Badge>
                        {d.file_url && (
                          <a href={d.file_url} target="_blank" rel="noreferrer">
                            <Button variant="ghost" size="sm">
                              <Download size={13} />
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
