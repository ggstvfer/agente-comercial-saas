// src/lib/ai-agent.ts

/**
 * Gateway centralizado para comunicação com agentes de IA.
 * Centralizar aqui permite trocar de modelo (Gemini -> OpenRouter) 
 * ou alterar chaves sem mexer na UI.
 */

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function askAgent(messages: any[], model: string = "anthropic/claude-3.5-sonnet") {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("API Key não configurada no ambiente.");
  }

  const response = await fetch(OPENROUTER_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
      "HTTP-Referer": window.location.origin,
      "X-Title": "Charlotte SaaS",
    },
    body: JSON.stringify({
      model: model,
      temperature: 0.5,
      messages: messages,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Erro na IA: ${errorData.error?.message || response.statusText}`);
  }

  return response.json();
}
