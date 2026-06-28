import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-zinc-950">
            A
          </div>
          <span className="text-lg font-bold">
            Agente <span className="text-emerald-400">Comercial</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
          <Link to="/" className="hover:text-zinc-100 transition">Início</Link>
          <Link to="/planos" className="hover:text-zinc-100 transition">Planos</Link>
          <a href="#features" className="hover:text-zinc-100 transition">Recursos</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm text-zinc-400 hover:text-zinc-100 transition">Entrar</Link>
          <Link to="/planos" className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition">
            Assinar
          </Link>
        </div>
      </div>
    </header>
  )
}