import { supabase } from '../lib/supabase'

const BUCKET = 'directives'

export const storageService = {
  async uploadFile(file: File, path: string): Promise<string> {
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { upsert: false, cacheControl: '3600' })

    if (error) throw error

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
  },

  async uploadDirectiveFile(
    file: File,
    code: string,
    version: string
  ): Promise<string> {
    const ext = file.name.split('.').pop() ?? 'bin'
    const safeName = `${Date.now()}.${ext}`
    const safeCode = code.replace(/[^a-z0-9]/gi, '_')
    const safeVersion = version.replace(/[^a-z0-9]/gi, '_')
    const path = `directives/${safeCode}/v${safeVersion}/${safeName}`
    return this.uploadFile(file, path)
  },

  async uploadProposalAttachment(file: File, proposalId: string): Promise<string> {
    const ext = file.name.split('.').pop() ?? 'bin'
    const path = `proposals/${proposalId}/${Date.now()}.${ext}`
    return this.uploadFile(file, path)
  },

  async readTextFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve((e.target?.result as string) ?? '')
      reader.onerror = () => reject(new Error('No se pudo leer el archivo'))
      reader.readAsText(file, 'UTF-8')
    })
  },
}
