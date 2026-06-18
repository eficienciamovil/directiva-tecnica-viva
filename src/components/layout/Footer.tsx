export function Footer() {
  return (
    <footer className="bg-institutional-950 text-slate-400 py-5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm">
          Directiva Técnica Viva — Sistema de Gestión Doctrinal
        </p>
        <p className="text-xs mt-1 text-slate-600">
          v1.0.0 · Uso institucional restringido · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
