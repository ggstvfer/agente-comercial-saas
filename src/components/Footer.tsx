export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} iAgentic. Todos os direitos reservados.</p>
        <p className="mt-1">Feito com 💚 para revolucionar o atendimento no Brasil</p>
      </div>
    </footer>
  )
}