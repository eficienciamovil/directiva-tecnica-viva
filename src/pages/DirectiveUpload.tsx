import { useState, useCallback, type FormEvent } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, AlertCircle } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { directiveService } from '../services/directiveService'
import { storageService } from '../services/storageService'
import type { DirectiveStatus } from '../types'
import toast from 'react-hot-toast'

const inputClass =
  'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-institutional-800 focus:border-transparent transition'

const ACCEPTED_TYPES = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/markdown': ['.md'],
  'text/plain': ['.txt', '.md'],
}

interface FormState {
  title: string
  code: string
  version: string
  effective_date: string
  authority: string
  status: DirectiveStatus
  observations: string
  extracted_text: string
}

const initialForm: FormState = {
  title: '',
  code: '',
  version: '',
  effective_date: '',
  authority: '',
  status: 'borrador',
  observations: '',
  extracted_text: '',
}

export function DirectiveUpload() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [field]: e.target.value }))

  const onDrop = useCallback(async (accepted: File[]) => {
    if (!accepted.length) return
    const f = accepted[0]
    setFile(f)
    const isText = f.type.includes('text') || f.name.endsWith('.md') || f.name.endsWith('.txt')
    if (isText) {
      const text = await storageService.readTextFile(f)
      setForm((p) => ({ ...p, extracted_text: text }))
      toast.success('Contenido del archivo cargado automáticamente')
    } else {
      toast('Archivo PDF/DOCX: pegá el texto extraído en el campo de abajo para habilitar el asistente IA.', { icon: 'ℹ️' })
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 1,
    maxSize: 20 * 1024 * 1024,
  })

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.title || !form.code || !form.version || !form.effective_date || !form.authority) {
      toast.error('Completá todos los campos obligatorios')
      return
    }

    setIsLoading(true)
    try {
      let file_url: string | null = null
      if (file) {
        file_url = await storageService.uploadDirectiveFile(file, form.code, form.version)
      }

      await directiveService.createDirective({
        ...form,
        file_url,
        extracted_text: form.extracted_text || null,
        observations: form.observations || null,
      })

      toast.success(
        form.status === 'vigente'
          ? 'Directiva publicada como vigente. La versión anterior fue archivada.'
          : 'Directiva guardada como borrador.'
      )
      setForm(initialForm)
      setFile(null)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al guardar la directiva')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Cargar nueva directiva</h1>
          <p className="text-sm text-gray-500 mt-1">
            Completá los datos y adjuntá el archivo. Si se publica como vigente, la versión anterior quedará archivada.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Datos generales */}
          <Card title="Datos de la directiva">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Título <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: Directiva Técnica de Mantenimiento de Equipos Logísticos"
                  value={form.title}
                  onChange={set('title')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Código / Número <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: DT-LOG-001"
                  value={form.code}
                  onChange={set('code')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Versión <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: 2.1"
                  value={form.version}
                  onChange={set('version')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Fecha de vigencia <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  className={inputClass}
                  value={form.effective_date}
                  onChange={set('effective_date')}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Estado <span className="text-red-500">*</span>
                </label>
                <select className={inputClass} value={form.status} onChange={set('status')}>
                  <option value="borrador">Borrador</option>
                  <option value="vigente">Vigente</option>
                  <option value="archivada">Archivada</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Autoridad responsable <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Ej: Dirección de Logística — JEMGE"
                  value={form.authority}
                  onChange={set('authority')}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Observaciones
                </label>
                <textarea
                  rows={2}
                  className={inputClass}
                  placeholder="Notas internas sobre esta versión..."
                  value={form.observations}
                  onChange={set('observations')}
                />
              </div>
            </div>
          </Card>

          {/* Archivo */}
          <Card title="Archivo de la directiva">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-institutional-800 bg-blue-50'
                  : 'border-gray-300 hover:border-institutional-600 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={24} className="text-institutional-800" />
                  <span className="text-sm font-medium text-gray-800">{file.name}</span>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setFile(null) }}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div>
                  <Upload size={28} className="mx-auto text-gray-400 mb-3" />
                  <p className="text-sm font-medium text-gray-700">
                    {isDragActive ? 'Soltá el archivo acá' : 'Arrastrá un archivo o hacé clic para seleccionar'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">PDF, DOCX, Markdown o TXT — máx. 20 MB</p>
                </div>
              )}
            </div>

            {/* Texto extraído */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Contenido textual de la directiva
                <span className="ml-2 text-xs font-normal text-gray-500">(necesario para el Asistente IA)</span>
              </label>
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-2">
                <AlertCircle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">
                  Para archivos Markdown/TXT el contenido se carga automáticamente. Para PDF/DOCX,
                  pegá aquí el texto completo de la directiva para habilitar el Asistente IA.
                </p>
              </div>
              <textarea
                rows={12}
                className={`${inputClass} font-mono text-xs`}
                placeholder="Pegá aquí el contenido completo de la directiva en texto plano..."
                value={form.extracted_text}
                onChange={set('extracted_text')}
              />
              <p className="text-xs text-gray-400 mt-1">
                {form.extracted_text.length.toLocaleString()} caracteres
              </p>
            </div>
          </Card>

          {form.status === 'vigente' && (
            <div className="flex items-start gap-2 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <AlertCircle size={16} className="text-blue-600 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-700">
                Al publicar como <strong>Vigente</strong>, la directiva actualmente vigente pasará automáticamente al estado <strong>Reemplazada</strong> y quedará archivada para trazabilidad.
              </p>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => { setForm(initialForm); setFile(null) }}
            >
              Cancelar
            </Button>
            <Button type="submit" size="lg" isLoading={isLoading}>
              <Upload size={16} />
              {form.status === 'vigente' ? 'Publicar como vigente' : 'Guardar directiva'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
