# DIRETIVA DE FATURAMENTO - IAGENTIC 2026

Este documento define a ponte entre o Vendedor (Agente Comercial) e o Motor (Fiscal).

## Arquitetura de Unificação
- **Vendedor:** `/home/hermes/workspace/agente-comercial-saas/`
- **Motor:** `/home/hermes/workspace/iagentic-platform/`

## Protocolo de Faturamento (Zero Latência)
Para garantir que a venda feita pelo agente comercial entre direto no faturamento, seguiremos o protocolo de "Venda Direta no Banco".

### 1. Ajuste no `ai-agent.ts` (Vendedor)
Adicionar função de registro de venda toda vez que `Closer` finalizar negociação:
```typescript
// Exemplo de lógica a implementar no ai-agent.ts ou WizardController
export async function registrarVenda(leadData: any) {
  // Conectar direto no BD do Motor (iagentic-platform)
  // Gatilho para o Robô Carteiro iniciar o faturamento
}
```

### 2. Gatilho de Produção (Robô Carteiro)
Assim que o registro for detectado no banco do Motor, o `zapi_client.py` será invocado automaticamente para enviar a guia DAS + WhatsApp de confirmação.

## Ação Imediata (Para quando chegar no PC)
1. **Unificar Conexões:** Verificar se `.env` do `agente-comercial-saas` tem a mesma string de conexão do Supabase/Postgres que o `iagentic-platform` usa.
2. **Criar tabela `vendas_saas_agentes`** no banco do Motor Fiscal para centralizar os logs.
3. **Rodar o comando de disparo:**
   - O Hermes já tem o script de `disparo_venda_agentes.py`.
   - Vamos apontar o `leads_prospeccao.csv` para a tabela de `vendas_saas_agentes` assim que o lead responder "SIM".

---
**Status:** Prontos para unificar. A infraestrutura de automação de cobrança e envio de DAS está a um passo da ativação.
