import axios from 'axios'

const SAFE2PAY_API = 'https://api.safe2pay.com.br/v2'

interface Safe2PayCheckout {
  nome: string
  email: string
  telefone: string
  plano: string
  preco: number
  recorrencia: 'Mensal' | 'Trimestral' | 'Anual'
}

export async function criarCheckout(dados: Safe2PayCheckout) {
  const apiKey = import.meta.env.VITE_SAFE2PAY_API_KEY

  const payload = {
    IsSandbox: true,
    Application: 'Agente Comercial iAgentic',
    Vendor: apiKey,
    DueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    PaymentMethod: 2, // All
    PenaltyAmount: 2,
    InterestRate: 0.033,
    Products: [
      {
        Code: dados.plano,
        Description: `Plano ${dados.plano} - Agente Comercial`,
        UnitRate: dados.preco,
        Quantity: 1,
      },
    ],
    Payer: {
      Name: dados.nome,
      Email: dados.email,
      Phone: dados.telefone,
    },
    IsRecurrence: true,
    Recurrence: {
      Cycle: dados.recorrencia,
      Quantity: 12,
    },
  }

  try {
    const res = await axios.post(`${SAFE2PAY_API}/Payment`, payload, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
    })
    return res.data
  } catch (err) {
    console.error('Safe2Pay error:', err)
    return null
  }
}