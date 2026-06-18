import { useState, useRef, useEffect, type FormEvent } from 'react'
import { Send, Bot, User, AlertCircle, MessageSquare, FileText, Lightbulb } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { useActiveDirective } from '../hooks/useDirectives'
import { useAuth } from '../context/AuthContext'
import { chatService } from '../services/chatService'
import type { AIMessage } from '../services/ai'
import type { ChatMessage } from '../types'
import { generateId } from '../utils'
import toast from 'react-hot-toast'

const SUGGESTIONS = [
  '¿Qué criterio se aplica para depreciar un elemento?',
  '¿Qué vida útil tiene un elemento de campaña?',
  '¿Cómo se actualiza un arancel por inflación?',
  '¿Qué hacer si un elemento no está previsto en la directiva?',
  '¿Qué artículos regulan la baja de materiales?',
]

function renderAIMessage(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

export function Chat() {
  const { directive, isLoading: directiveLoading } = useActiveDirective()
  const { user } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (directive && messages.length === 0) {
      setMessages([{
        id: generateId(),
        role: 'assistant',
        content: `Hola. Soy el asistente de la **${directive.title}** (v${directive.version}).\n\nPuedo responder preguntas exclusivamente sobre el contenido de esta directiva vigente. Cada respuesta incluye fundamento y referencia a la sección correspondiente.\n\nSi no encuentro la información en la directiva, te lo indicaré y te sugeriré registrar una propuesta de mejora.`,
        timestamp: new Date(),
      }])
    }
  }, [directive, messages.length])

  async function handleSend(text?: string) {
    const question = (text ?? input).trim()
    if (!question || isSending || !directive) return

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: question,
      timestamp: new Date(),
    }
    const loadingMsg: ChatMessage = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isLoading: true,
    }

    setMessages((prev) => [...prev, userMsg, loadingMsg])
    setInput('')
    setIsSending(true)

    const history: AIMessage[] = messages
      .filter((m) => !m.isLoading)
      .map((m) => ({ role: m.role, content: m.content }))

    try {
      const answer = await chatService.sendMessage(
        question,
        history,
        directive,
        user?.id
      )
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsg.id ? { ...m, content: answer, isLoading: false } : m
        )
      )
    } catch (err) {
      toast.error('Error al conectar con el asistente IA. Verificá la configuración de la clave API.')
      setMessages((prev) => prev.filter((m) => m.id !== loadingMsg.id))
    } finally {
      setIsSending(false)
      inputRef.current?.focus()
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const isNoDirective = !directiveLoading && !directive

  return (
    <Layout fullWidth>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare size={20} className="text-institutional-800" />
              Asistente IA
            </h1>
            {directive && (
              <p className="text-xs text-gray-500 mt-0.5">
                Consultando: <span className="font-medium">{directive.title}</span> — v{directive.version}
              </p>
            )}
          </div>
          {directive && (
            <Badge variant="success">Directiva vigente cargada</Badge>
          )}
        </div>

        {/* Sin directiva */}
        {isNoDirective && (
          <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl mb-5">
            <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">No hay directiva vigente</p>
              <p className="text-sm text-amber-700">
                El asistente no puede responder sin una directiva vigente cargada. Contactá al administrador del sistema.
              </p>
            </div>
          </div>
        )}

        {/* Chat container */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col" style={{ height: 'calc(100vh - 280px)', minHeight: '460px' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  msg.role === 'user'
                    ? 'bg-institutional-800 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {msg.role === 'user' ? <User size={15} /> : <Bot size={15} />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-institutional-800 text-white rounded-tr-none'
                    : 'bg-gray-50 border border-gray-200 text-gray-800 rounded-tl-none'
                }`}>
                  {msg.isLoading ? (
                    <div className="flex items-center gap-1.5 py-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    </div>
                  ) : (
                    <div className="text-sm leading-relaxed whitespace-pre-line">
                      {msg.role === 'assistant' ? renderAIMessage(msg.content) : msg.content}
                    </div>
                  )}
                  <div className={`text-xs mt-1.5 ${
                    msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'
                  }`}>
                    {msg.timestamp.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && directive && (
            <div className="px-5 pb-3">
              <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                <Lightbulb size={12} />
                Preguntas frecuentes
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    disabled={isSending}
                    className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-institutional-800 border border-gray-200 hover:border-blue-200 rounded-full transition-colors disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex gap-3 items-end">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isSending || isNoDirective}
                placeholder={
                  isNoDirective
                    ? 'Sin directiva vigente cargada...'
                    : 'Escribí tu pregunta sobre la directiva... (Enter para enviar)'
                }
                className="flex-1 resize-none px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-institutional-800 focus:border-transparent transition disabled:bg-gray-50 disabled:cursor-not-allowed"
                style={{ maxHeight: '120px' }}
                onInput={(e) => {
                  const el = e.currentTarget
                  el.style.height = 'auto'
                  el.style.height = Math.min(el.scrollHeight, 120) + 'px'
                }}
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isSending || isNoDirective}
                size="md"
                className="shrink-0 h-10"
              >
                <Send size={15} />
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <FileText size={11} />
              Las respuestas se basan exclusivamente en la directiva vigente. Shift+Enter para nueva línea.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
