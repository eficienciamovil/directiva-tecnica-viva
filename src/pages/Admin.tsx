import { useState } from 'react'
import { Settings, Filter, Edit3, MessageCircle, ChevronDown } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { useProposals } from '../hooks/useProposals'
import { proposalService } from '../services/proposalService'
import type { ImprovementProposal, ProposalStatus } from '../types'
import {
  formatDateTime,
  proposalStatusLabels,
  urgencyLabels,
  proposalTypeLabels,
  getProposalStatusVariant,
  getUrgencyVariant,
} from '../utils'
import toast from 'react-hot-toast'

const STATUS_OPTIONS: ProposalStatus[] = [
  'recibida', 'en_analisis', 'observada', 'aprobada', 'rechazada', 'incorporada',
]

const inputClass =
  'w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-institutional-800 focus:border-transparent transition'

interface EditState {
  status: ProposalStatus
  admin_notes: string
  incorporated_in_version: string
}

const STATUS_COUNTS_KEYS: ProposalStatus[] = ['recibida', 'en_analisis', 'aprobada', 'incorporada']

export function Admin() {
  const { proposals, isLoading, error, refresh } = useProposals()
  const [selected, setSelected] = useState<ImprovementProposal | null>(null)
  const [editState, setEditState] = useState<EditState>({ status: 'recibida', admin_notes: '', incorporated_in_version: '' })
  const [isSaving, setIsSaving] = useState(false)

  const [filterStatus, setFilterStatus] = useState<ProposalStatus | ''>('')
  const [filterUrgency, setFilterUrgency] = useState<string>('')
  const [filterType, setFilterType] = useState<string>('')

  function openModal(p: ImprovementProposal) {
    setSelected(p)
    setEditState({
      status: p.status,
      admin_notes: p.admin_notes ?? '',
      incorporated_in_version: p.incorporated_in_version ?? '',
    })
  }

  async function handleSave() {
    if (!selected) return
    setIsSaving(true)
    try {
      await proposalService.updateProposal(selected.id, {
        status: editState.status,
        admin_notes: editState.admin_notes || null,
        incorporated_in_version: editState.incorporated_in_version || null,
      })
      toast.success('Propuesta actualizada')
      setSelected(null)
      refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al actualizar')
    } finally {
      setIsSaving(false)
    }
  }

  const filtered = proposals.filter((p) => {
    if (filterStatus && p.status !== filterStatus) return false
    if (filterUrgency && p.urgency !== filterUrgency) return false
    if (filterType && p.proposal_type !== filterType) return false
    return true
  })

  const countBy = (status: ProposalStatus) => proposals.filter((p) => p.status === status).length

  if (isLoading) return <Layout><LoadingSpinner message="Cargando propuestas..." /></Layout>
  if (error) return <Layout><p className="text-red-600 text-sm">Error: {error}</p></Layout>

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Settings size={22} className="text-institutional-800" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
            <p className="text-sm text-gray-500">Gestión de propuestas de mejora doctrinaria</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATUS_COUNTS_KEYS.map((s) => (
            <div key={s} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{countBy(s)}</p>
              <p className="text-xs text-gray-500 mt-0.5">{proposalStatusLabels[s]}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <Card title="Propuestas" actions={
          <span className="text-sm text-gray-500">
            {filtered.length} de {proposals.length}
          </span>
        }>
          {/* Filter row */}
          <div className="flex flex-wrap gap-3 mb-5 pb-5 border-b border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Filter size={14} />
              Filtrar:
            </div>
            <select
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-institutional-800"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as ProposalStatus | '')}
            >
              <option value="">Todos los estados</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{proposalStatusLabels[s]}</option>
              ))}
            </select>
            <select
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-institutional-800"
              value={filterUrgency}
              onChange={(e) => setFilterUrgency(e.target.value)}
            >
              <option value="">Toda urgencia</option>
              <option value="alta">Alta</option>
              <option value="media">Media</option>
              <option value="baja">Baja</option>
            </select>
            <select
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-institutional-800"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="">Todos los tipos</option>
              <option value="aclaracion">Aclaración</option>
              <option value="modificacion">Modificación</option>
              <option value="incorporacion">Incorporación</option>
              <option value="derogacion">Derogación</option>
              <option value="actualizacion_valores">Actualización de valores</option>
              <option value="correccion_tecnica">Corrección técnica</option>
              <option value="otro">Otro</option>
            </select>
            {(filterStatus || filterUrgency || filterType) && (
              <button
                onClick={() => { setFilterStatus(''); setFilterUrgency(''); setFilterType('') }}
                className="text-xs text-gray-400 hover:text-red-500 underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              No hay propuestas que coincidan con los filtros
            </div>
          ) : (
            <div className="overflow-x-auto -mx-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    {['Fecha', 'Proponente', 'Unidad', 'Sección', 'Tipo', 'Urgencia', 'Estado', ''].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap text-xs">
                        {formatDateTime(p.created_at)}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                        {p.proposer_name}
                      </td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{p.unit}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate" title={p.affected_section}>
                        {p.affected_section}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs text-gray-600">{proposalTypeLabels[p.proposal_type]}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={getUrgencyVariant(p.urgency)}>{urgencyLabels[p.urgency]}</Badge>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={getProposalStatusVariant(p.status)}>
                          {proposalStatusLabels[p.status]}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          onClick={() => openModal(p)}
                          className="flex items-center gap-1 text-xs text-institutional-800 hover:underline font-medium"
                        >
                          <Edit3 size={12} />
                          Gestionar
                          <ChevronDown size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Detail Modal */}
      {selected && (
        <Modal
          isOpen
          onClose={() => setSelected(null)}
          title="Gestión de propuesta"
          size="lg"
          footer={
            <>
              <Button variant="ghost" onClick={() => setSelected(null)}>Cancelar</Button>
              <Button onClick={handleSave} isLoading={isSaving}>Guardar cambios</Button>
            </>
          }
        >
          <div className="space-y-5">
            {/* Metadata */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-xs text-gray-500">Proponente</p><p className="font-medium">{selected.proposer_name}</p></div>
              <div><p className="text-xs text-gray-500">Unidad</p><p className="font-medium">{selected.unit}</p></div>
              <div><p className="text-xs text-gray-500">Email</p><p className="font-medium">{selected.email}</p></div>
              <div><p className="text-xs text-gray-500">Fecha</p><p className="font-medium">{formatDateTime(selected.created_at)}</p></div>
              <div><p className="text-xs text-gray-500">Tipo</p><p className="font-medium">{proposalTypeLabels[selected.proposal_type]}</p></div>
              <div><p className="text-xs text-gray-500">Sección afectada</p><p className="font-medium">{selected.affected_section}</p></div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Problema detectado</p>
                <p className="text-gray-800 whitespace-pre-wrap">{selected.detected_problem}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Propuesta concreta</p>
                <p className="text-gray-800 whitespace-pre-wrap">{selected.concrete_proposal}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Fundamento técnico</p>
                <p className="text-gray-800 whitespace-pre-wrap">{selected.technical_basis}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Impacto esperado</p>
                <p className="text-gray-800 whitespace-pre-wrap">{selected.expected_impact}</p>
              </div>
              {selected.attachment_url && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Adjunto</p>
                  <a href={selected.attachment_url} target="_blank" rel="noreferrer" className="text-institutional-800 underline text-sm">
                    Ver archivo adjunto
                  </a>
                </div>
              )}
            </div>

            {/* Edit section */}
            <div className="border-t border-gray-200 pt-5 space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Edit3 size={14} />
                Actualizar estado
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Estado</label>
                  <select
                    className={inputClass}
                    value={editState.status}
                    onChange={(e) => setEditState((p) => ({ ...p, status: e.target.value as ProposalStatus }))}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{proposalStatusLabels[s]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Incorporada en versión
                  </label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Ej: 2.2"
                    value={editState.incorporated_in_version}
                    onChange={(e) => setEditState((p) => ({ ...p, incorporated_in_version: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5 flex items-center gap-1">
                  <MessageCircle size={12} />
                  Observaciones internas
                </label>
                <textarea
                  rows={3}
                  className={inputClass}
                  placeholder="Comentarios internos del equipo revisor (no visibles para el proponente)..."
                  value={editState.admin_notes}
                  onChange={(e) => setEditState((p) => ({ ...p, admin_notes: e.target.value }))}
                />
              </div>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  )
}
