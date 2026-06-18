export function LoadingSpinner({ message = 'Cargando...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-10 h-10 border-4 border-institutional-800 border-t-transparent rounded-full animate-spin" />
      <p className="mt-4 text-sm text-gray-500">{message}</p>
    </div>
  )
}
