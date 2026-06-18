import { supabase } from '../lib/supabase'
import type { ImprovementProposal } from '../types'

type CreateProposalInput = Omit<
  ImprovementProposal,
  'id' | 'created_at' | 'status' | 'admin_notes' | 'incorporated_in_version'
>

type UpdateProposalInput = Partial<
  Pick<ImprovementProposal, 'status' | 'admin_notes' | 'incorporated_in_version'>
>

export const proposalService = {
  async getAllProposals(): Promise<ImprovementProposal[]> {
    const { data, error } = await supabase
      .from('improvement_proposals')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data ?? []
  },

  async createProposal(proposal: CreateProposalInput): Promise<ImprovementProposal> {
    const { data, error } = await supabase
      .from('improvement_proposals')
      .insert({ ...proposal, status: 'recibida' })
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateProposal(id: string, updates: UpdateProposalInput): Promise<void> {
    const { error } = await supabase
      .from('improvement_proposals')
      .update(updates)
      .eq('id', id)

    if (error) throw error
  },
}
