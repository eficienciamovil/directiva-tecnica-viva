import Anthropic from '@anthropic-ai/sdk'
import type { AIProvider, AIMessage, AIResponse } from './types'

export class ClaudeProvider implements AIProvider {
  private client: Anthropic

  constructor(apiKey: string) {
    this.client = new Anthropic({
      apiKey,
      dangerouslyAllowBrowser: true,
    })
  }

  async chat(
    systemPrompt: string,
    messages: AIMessage[],
    directiveContext: string
  ): Promise<AIResponse> {
    const systemWithContext = [
      systemPrompt,
      '',
      '=== CONTENIDO DE LA DIRECTIVA VIGENTE ===',
      directiveContext,
      '=== FIN DEL CONTENIDO ===',
    ].join('\n')

    const response = await this.client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1200,
      system: systemWithContext,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    })

    const block = response.content[0]
    const text = block.type === 'text' ? block.text : ''

    return {
      content: text,
      usage: {
        promptTokens: response.usage.input_tokens,
        completionTokens: response.usage.output_tokens,
      },
    }
  }
}
