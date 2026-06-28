import { Link } from 'react-router-dom'
import PricingCards from '../components/PricingCards'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-32 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),transparent_60%)]" />
        <div className="max-w-5xl mx-auto text-center relative">
          <span className="inline-block bg-emerald-500/10 text-emerald-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-emerald-500/20">
            🤖 Inteligência Artificial para seu negócio
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            O Robô que{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              vende e atende
            </span>{' '}
            por você no WhatsApp
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto mb-10">
            Agente Comercial iAgentic prospecta clientes, faz follow-up automático e atende 
            seus leads 24h por dia — tudo pelo WhatsApp com inteligência artificial.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/planos"
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-8 py-4 rounded-xl text-lg transition shadow-lg shadow-emerald-500/25"
            >
              Começar Agora
            </Link>
            <a
              href="#features"
              className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 font-medium px-8 py-4 rounded-xl text-lg transition"
            >
              Ver Recursos
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Tudo que você <span className="text-emerald-400">precisa</span></h2>
            <p className="text-zinc-400 text-lg">Duas ferramentas em um só produto</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-zinc-800 p-8 bg-zinc-900/50">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-2xl mb-4">📈</div>
              <h3 className="text-xl font-bold mb-3">Robô Comercial</h3>
              <ul className="space-y-2 text-zinc-400">
                <li>🚀 Prospecção ativa de leads</li>
                <li>💬 Abordagem personalizada por IA</li>
                <li>🔄 Follow-up automático inteligente</li>
                <li>📊 Relatórios de conversão</li>
                <li>🎯 Segmentação por perfil de cliente</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-zinc-800 p-8 bg-zinc-900/50">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-2xl mb-4">🎧</div>
              <h3 className="text-xl font-bold mb-3">Robô de Atendimento</h3>
              <ul className="space-y-2 text-zinc-400">
                <li>🤖 Atendimento 24h por IA</li>
                <li>📋 Captura de dados do cliente</li>
                <li>🔗 Integração com CRM</li>
                <li>📝 Respostas contextuais</li>
                <li>🔄 Escalação para humano quando necessário</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingCards />

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para <span className="text-emerald-400">multiplicar</span> suas vendas?
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Teste grátis por 7 dias. Sem compromisso. Cancele quando quiser.
          </p>
          <Link
            to="/planos"
            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-10 py-4 rounded-xl text-lg transition shadow-lg shadow-emerald-500/25 inline-block"
          >
            Testar Grátis
          </Link>
        </div>
      </section>
    </div>
  )
}