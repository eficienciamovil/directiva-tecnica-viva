import { useState, useCallback, type FormEvent } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileText, Upload, X, CheckCircle } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { proposalService } from '../services/proposalService'
import { storageService } from '../services/storageService'
import type { ProposalType, Urgency } from '../types'
import toast from 'react-hot-toast'

const inputClass =
  'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-institutional-800 focus:border-transparent transition'

interface FormState {
  proposer_name: string
  unit: string
  email: string
  affected_section: string
  proposal_type: ProposalType
  detected_problem: string
  concrete_proposal: string
  technical_basis: string
  expected_impact: string
  urgency: Urgency
}

const initial: FormState = {
  proposer_name: '',
  unit: '',
  email: '',
  affected_section: '',
  proposal_type: 'aclaracion',
  detected_problem: '',
  concrete_proposal: '',
  technical_basis: '',
  expected_impact: '',
  urgency: 'media',
}

export function Proposals() {
  const [form, setForm] = useState<FormState>(initial)
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [field]: e.target.value }))

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted.length) setFile(accepted[0])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setIsLoading(true)

    try {
      let attachment_url: string | null = null

      const proposal = await proposalService.createProposal({
        ...form,
        attachment_url: null,
      })

      if (file) {
        try {
          attachment_url = await storageService.uploadProposalAttachment(file, proposal.id)
          await proposalService.updateProposal(proposal.id, {})
        } catch {
          toast('No se pudo subir el adjunto, pero la propuesta fue registrada.', { icon: '⚠️' })
        }
      }

      setSubmitted(true)
      void attachment_url
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al registrar la propuesta')
    } finally {
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-5">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Propuesta registrada</h2>
          <p className="text-gray-500 mt-3 text-sm leading-relaxed">
            Tu propuesta fue recibida correctamente y quedó registrada para análisis por la autoridad responsable.
            Recibirás novedades al correo indicado.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <Button onClick={() => { setForm(initial); setFile(null); setSubmitted(false) }}>
              Registrar otra propuesta
            </Button>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Nueva propuesta de mejora</h1>
          <p className="text-sm text-gray-500 mt-1">
            Registrá sugerencias de aclaración, modificación o corrección a la directiva vigente.
            Cada propuesta queda registrada para análisis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Datos del proponente */}
          <Card title="Datos del proponente">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nombre completo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Apellido Nombre"
                  value={form.proposer_name}
                  onChange={set('proposer_name')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Unidad / Dependencia <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: BLIM I"
                  value={form.unit}
                  onChange={set('unit')}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Correo de contacto <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  className={inputClass}
                  placeholder="nombre@institución.mil"
                  value={form.email}
                  onChange={set('email')}
                />
              </div>
            </div>
          </Card>

          {/* Clasificación */}
          <Card title="Clasificación de la propuesta">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Tipo de propuesta <span className="text-red-500">*</span>
                </label>
                <select required className={inputClass} value={form.proposal_type} onChange={set('proposal_type')}>
                  <option value="aclaracion">Aclaración</option>
                  <option value="modificacion">Modificación</option>
                  <option value="incorporacion">Incorporación</option>
                  <option value="derogacion">Derogación</option>
                  <option value="actualizacion_valores">Actualización de valores</option>
                  <option value="correccion_tecnica">Corrección técnica</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Urgencia <span className="text-red-500">*</span>
                </label>
                <select required className={inputClass} value={form.urgency} onChange={set('urgency')}>
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Artículo / Sección / Anexo afectado <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: Art. 15, Sección III, Anexo B — o 'General' si aplica a toda la directiva"
                  value={form.affected_section}
                  onChange={set('affected_section')}
                />
              </div>
            </div>
          </Card>

          {/* Contenido */}
          <Card title="Contenido de la propuesta">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Problema detectado <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  className={inputClass}
                  placeholder="Describí el problema, vacío normativo, ambigüedad o error que detectaste..."
                  value={form.detected_problem}
                  onChange={set('detected_problem')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Propuesta concreta <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  className={inputClass}
                  placeholder="Describí exactamente qué cambio propones: texto sugerido, nueva redacción, valor actualizado, etc."
                  value={form.concrete_proposal}
                  onChange={set('concrete_proposal')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Fundamento técnico <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  className={inputClass}
                  placeholder="Bases técnicas, normativas o doctrinales que respaldan tu propuesta..."
                  value={form.technical_basis}
                  onChange={set('technical_basis')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Impacto esperado <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  className={inputClass}
                  placeholder="¿Qué mejora concreta genera este cambio? ¿A quiénes afecta?"
                  value={form.expected_impact}
                  onChange={set('expected_impact')}
                />
              </div>
            </div>
          </Card>

          {/* Adjunto */}
          <Card title="Documentación adjunta" description="Opcional — Tablas, gráficos, normas de referencia">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-institutional-800 bg-blue-50'
                  : 'border-gray-300 hover:border-institutional-600 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={20} className="text-institutional-800" />
                  <span className="text-sm font-medium text-gray-800">{file.name}</span>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setFile(null) }}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <div>
                  <Upload size={22} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    {isDragActive ? 'Soltá el archivo' : 'Arrastrá un archivo o hacé clic — máx. 10 MB'}
                  </p>
                </div>
              )}
            </div>
          </Card>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => { setForm(initial); setFile(null) }}
            >
              Limpiar formulario
            </Button>
            <Button type="submit" size="lg" isLoading={isLoading}>
              <FileText size={16} />
              Registrar propuesta
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
