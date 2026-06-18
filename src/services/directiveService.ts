import { supabase } from '../lib/supabase'
import type { Directive } from '../types'

export const directiveService = {
  async getActiveDirective(): Promise<Directive | null> {
    const { data, error } = await supabase
      .from('directives')
      .select('*')
      .eq('status', 'vigente')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error
    return data
  },

  async getAllDirectives(): Promise<Directive[]> {
    const { data, error } = await supabase
      .from('directives')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data ?? []
  },

  async getDirectiveById(id: string): Promise<Directive | null> {
    const { data, error } = await supabase
      .from('directives')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw error
    return data
  },

  async createDirective(
    directive: Omit<Directive, 'id' | 'created_at' | 'updated_at'>
  ): Promise<Directive> {
    if (directive.status === 'vigente') {
      await supabase
        .from('directives')
        .update({ status: 'reemplazada', updated_at: new Date().toISOString() })
        .eq('status', 'vigente')
    }

    const { data, error } = await supabase
      .from('directives')
      .insert(directive)
      .select()
      .single()

    if (error) throw error
    return data
  },

  async updateDirectiveStatus(id: string, status: Directive['status']): Promise<void> {
    const { error } = await supabase
      .from('directives')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) throw error
  },
}
