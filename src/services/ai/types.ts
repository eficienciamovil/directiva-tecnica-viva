export interface AIMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AIResponse {
  content: string
  usage?: {
    promptTokens: number
    completionTokens: number
  }
}

export interface AIProvider {
  chat(
    systemPrompt: string,
    messages: AIMessage[],
    directiveContext: string
  ): Promise<AIResponse>
}
