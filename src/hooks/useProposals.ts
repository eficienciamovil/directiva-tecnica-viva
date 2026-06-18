import { useState, useEffect, useCallback } from 'react'
import { proposalService } from '../services/proposalService'
import type { ImprovementProposal } from '../types'

export function useProposals() {
  const [proposals, setProposals] = useState<ImprovementProposal[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(() => {
    setIsLoading(true)
    setError(null)
    proposalService
      .getAllProposals()
      .then(setProposals)
      .catch((e: Error) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => { refresh() }, [refresh])

  return { proposals, isLoading, error, refresh }
}
