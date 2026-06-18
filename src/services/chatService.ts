import { supabase } from '../lib/supabase'
import { createAIProvider, DIRECTIVE_SYSTEM_PROMPT } from './ai'
import type { AIMessage } from './ai'
import type { Directive } from '../types'

export const chatService = {
  async sendMessage(
    question: string,
    conversationHistory: AIMessage[],
    directive: Directive,
    userId?: string
  ): Promise<string> {
    if (!directive.extracted_text || directive.extracted_text.trim() === '') {
      return (
        'La directiva vigente no tiene contenido textual cargado. ' +
        'Contactá al administrador para que complete el campo de texto de la directiva.'
      )
    }

    const provider = createAIProvider()

    const messages: AIMessage[] = [
      ...conversationHistory.slice(-10),
      { role: 'user', content: question },
    ]

    const response = await provider.chat(
      DIRECTIVE_SYSTEM_PROMPT,
      messages,
      directive.extracted_text
    )

    if (import.meta.env.VITE_DEMO_MODE !== 'true') await chatService.saveLog({
      user_id: userId ?? null,
      question,
      answer: response.content,
      directive_version: `${directive.code} v${directive.version}`,
      sources_used: directive.id,
    })

    return response.content
  },

  async saveLog(log: {
    user_id: string | null
    question: string
    answer: string
    directive_version: string
    sources_used: string | null
  }): Promise<void> {
    const { error } = await supabase.from('chat_logs').insert(log)
    if (error) console.error('Error al guardar log de chat:', error)
  },
}
