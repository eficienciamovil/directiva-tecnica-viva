import { useState, useEffect, useCallback } from 'react'
import { directiveService } from '../services/directiveService'
import { DEMO_DIRECTIVE } from '../lib/demoData'
import type { Directive } from '../types'

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true'

export function useActiveDirective() {
  const [directive, setDirective] = useState<Directive | null>(
    DEMO_MODE ? DEMO_DIRECTIVE : null
  )
  const [isLoading, setIsLoading] = useState(!DEMO_MODE)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(() => {
    if (DEMO_MODE) return
    setIsLoading(true)
    setError(null)
    directiveService
      .getActiveDirective()
      .then(setDirective)
      .catch((e: Error) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    if (DEMO_MODE) return
    refresh()
  }, [refresh])

  return { directive, isLoading, error, refresh }
}

export function useAllDirectives() {
  const [directives, setDirectives] = useState<Directive[]>(
    DEMO_MODE ? [DEMO_DIRECTIVE] : []
  )
  const [isLoading, setIsLoading] = useState(!DEMO_MODE)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(() => {
    if (DEMO_MODE) return
    setIsLoading(true)
    setError(null)
    directiveService
      .getAllDirectives()
      .then(setDirectives)
      .catch((e: Error) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    if (DEMO_MODE) return
    refresh()
  }, [refresh])

  return { directives, isLoading, error, refresh }
}
