import type { DirectiveStatus, ProposalStatus, Urgency, ProposalType } from '../types'

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleString('es-AR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const directiveStatusLabels: Record<DirectiveStatus, string> = {
  borrador: 'Borrador',
  vigente: 'Vigente',
  reemplazada: 'Reemplazada',
  archivada: 'Archivada',
}

export const proposalStatusLabels: Record<ProposalStatus, string> = {
  recibida: 'Recibida',
  en_analisis: 'En análisis',
  observada: 'Observada',
  aprobada: 'Aprobada',
  rechazada: 'Rechazada',
  incorporada: 'Incorporada',
}

export const urgencyLabels: Record<Urgency, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
}

export const proposalTypeLabels: Record<ProposalType, string> = {
  aclaracion: 'Aclaración',
  modificacion: 'Modificación',
  incorporacion: 'Incorporación',
  derogacion: 'Derogación',
  actualizacion_valores: 'Actualización de valores',
  correccion_tecnica: 'Corrección técnica',
  otro: 'Otro',
}

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default'

export function getDirectiveStatusVariant(status: DirectiveStatus): BadgeVariant {
  const map: Record<DirectiveStatus, BadgeVariant> = {
    vigente: 'success',
    borrador: 'warning',
    reemplazada: 'danger',
    archivada: 'default',
  }
  return map[status]
}

export function getProposalStatusVariant(status: ProposalStatus): BadgeVariant {
  const map: Record<ProposalStatus, BadgeVariant> = {
    recibida: 'info',
    en_analisis: 'warning',
    observada: 'warning',
    aprobada: 'success',
    rechazada: 'danger',
    incorporada: 'success',
  }
  return map[status]
}

export function getUrgencyVariant(urgency: Urgency): BadgeVariant {
  const map: Record<Urgency, BadgeVariant> = {
    baja: 'success',
    media: 'warning',
    alta: 'danger',
  }
  return map[urgency]
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11)
}
