export type DirectiveStatus = 'borrador' | 'vigente' | 'reemplazada' | 'archivada'
export type ProposalStatus = 'recibida' | 'en_analisis' | 'observada' | 'aprobada' | 'rechazada' | 'incorporada'
export type ProposalType =
  | 'aclaracion'
  | 'modificacion'
  | 'incorporacion'
  | 'derogacion'
  | 'actualizacion_valores'
  | 'correccion_tecnica'
  | 'otro'
export type Urgency = 'baja' | 'media' | 'alta'
export type UserRole = 'reader' | 'proposer' | 'admin'
export type AIProviderName = 'openai' | 'anthropic'

export interface Directive {
  id: string
  title: string
  code: string
  version: string
  effective_date: string
  authority: string
  status: DirectiveStatus
  file_url: string | null
  extracted_text: string | null
  observations: string | null
  created_at: string
  updated_at: string
}

export interface DirectiveSection {
  id: string
  directive_id: string
  section_title: string
  section_number: string
  content: string
  order_index: number
}

export interface ImprovementProposal {
  id: string
  created_at: string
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
  status: ProposalStatus
  admin_notes: string | null
  incorporated_in_version: string | null
  attachment_url: string | null
}

export interface ChatLog {
  id: string
  created_at: string
  user_id: string | null
  question: string
  answer: string
  directive_version: string
  sources_used: string | null
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isLoading?: boolean
}

export interface AIResponse {
  content: string
  usage?: {
    promptTokens: number
    completionTokens: number
  }
}

export interface UserProfile {
  id: string
  email: string
  role: UserRole
  full_name: string | null
}
