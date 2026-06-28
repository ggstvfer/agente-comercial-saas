import { Link } from 'react-router-dom'
import { PLANOS } from '../lib/planos'

export default function PricingCards() {
  return (
    <section id="planos" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Planos <span className="text-emerald-400">simples</span></h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Escolha o plano ideal para seu negócio. Cancele quando quiser.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PLANOS.map((plano) => (
            <div
              key={plano.id}
              className={`rounded-2xl border p-8 flex flex-col ${
                plano.destaque
                  ? 'border-emerald-500 bg-emerald-500/5 relative'
                  : 'border-zinc-800 bg-zinc-900/50'
              }`}
            >
              {plano.destaque && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-zinc-950 text-xs font-bold px-4 py-1 rounded-full">
                  MAIS POPULAR
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2">{plano.nome}</h3>
              <p className="text-zinc-400 text-sm mb-6">{plano.descricao}</p>
              <div className="mb-8">
                <span className="text-5xl font-bold">R$ {plano.preco}</span>
                <span className="text-zinc-400 text-sm">/mês</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plano.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="text-emerald-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                to={`/checkout/${plano.id}`}
                className={`w-full text-center font-semibold py-3 rounded-xl transition ${
                  plano.destaque
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100'
                }`}
              >
                Assinar {plano.nome}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}