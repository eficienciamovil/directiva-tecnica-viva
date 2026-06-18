import OpenAI from 'openai'
import type { AIProvider, AIMessage, AIResponse } from './types'

export class OpenAIProvider implements AIProvider {
  private client: OpenAI

  constructor(apiKey: string) {
    this.client = new OpenAI({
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

    const response = await this.client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemWithContext },
        ...messages,
      ],
      temperature: 0.1,
      max_tokens: 1200,
    })

    return {
      content: response.choices[0]?.message?.content ?? '',
      usage: {
        promptTokens: response.usage?.prompt_tokens ?? 0,
        completionTokens: response.usage?.completion_tokens ?? 0,
      },
    }
  }
}
