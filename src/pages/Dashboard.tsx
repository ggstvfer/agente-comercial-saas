import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'
import type { User } from '@supabase/supabase-js'

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) navigate('/login')
      else setUser(data.user)
    })
  }, [navigate])

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  if (!user) return null

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-bold">Painel do Cliente</h1>
          <p className="text-zinc-400 mt-1">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-zinc-400 hover:text-zinc-100 border border-zinc-700 px-4 py-2 rounded-lg transition"
        >
          Sair
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-zinc-400 text-sm">Plano Atual</p>
          <p className="text-2xl font-bold mt-1">Start</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-zinc-400 text-sm">Status</p>
          <p className="text-2xl font-bold mt-1 text-emerald-400">Ativo</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-zinc-400 text-sm">Próximo Vencimento</p>
          <p className="text-2xl font-bold mt-1">28/07/2026</p>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
        <h2 className="text-xl font-bold mb-4">Seu Robô Comercial</h2>
        <p className="text-zinc-400 mb-6">
          Após a confirmação do pagamento, seu robô será ativado automaticamente.
        </p>
        <div className="inline-block bg-zinc-800 rounded-xl px-6 py-3 text-sm text-zinc-300">
          Status: Aguardando ativação
        </div>
      </div>
    </div>
  )
}