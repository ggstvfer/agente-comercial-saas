import { useParams } from 'react-router-dom'
import { PLANOS } from '../lib/planos'
import { criarCheckout } from '../lib/safe2pay'
import { supabase } from '../lib/supabase'
import { useState, useEffect } from 'react'
import type { User } from '@supabase/supabase-js'

export default function Checkout() {
  const { plano } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [loading, setLoading] = useState(false)
  const [sucesso, setSucesso] = useState('')

  const planosInfo = PLANOS.find((p) => p.id === plano)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  if (!planosInfo) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-bold">Plano não encontrado</h1>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const email = user?.email || ''
    const dados = {
      nome,
      email,
      telefone,
      plano: planosInfo!.id,
      preco: planosInfo!.preco,
      recorrencia: 'Mensal' as const,
    }

    const resultado = await criarCheckout(dados)
    if (resultado?.ResponseDetail?.Url) {
      window.open(resultado.ResponseDetail.Url, '_blank')
      setSucesso('Redirecionando para o pagamento...')
    } else {
      alert('Erro ao gerar checkout. Tente novamente.')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Assinar <span className="text-emerald-400">{planosInfo.nome}</span>
      </h1>
      <p className="text-zinc-400 mb-8">R$ {planosInfo.preco}/mês</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={user?.email || ''}
          readOnly
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-400 cursor-not-allowed"
        />
        <input
          type="tel"
          placeholder="Telefone (com DDD)"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
          required
        />
        {sucesso && (
          <p className="text-emerald-400 text-sm bg-emerald-500/10 rounded-xl px-4 py-3">
            {sucesso}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-3 rounded-xl transition disabled:opacity-50"
        >
          {loading ? 'Gerando checkout...' : `Assinar R$ ${planosInfo.preco}/mês`}
        </button>
      </form>
    </div>
  )
}