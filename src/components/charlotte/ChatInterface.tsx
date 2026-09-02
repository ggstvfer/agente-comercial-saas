import { useState } from 'react';
import { askAgent } from '../../lib/ai-agent';

export const ChatInterface = ({ onSiteGenerated }: { onSiteGenerated: (html: string) => void }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    const systemPrompt = {
      role: 'system',
      content: 'Você é um closer comercial da iAgentic. Seu foco é converter leads em clientes. Sua estratégia: 1) Qualificar o lead com perguntas objetivas; 2) Não entregar preço sem entender a dor; 3) Ser direto e profissional, nunca passivo. Se o cliente pedir site, mostre que você constrói ferramentas de faturamento.'
    };
    
    const userMsg = { role: 'user', content: input };
    const newMessages = messages.length === 0 ? [systemPrompt, userMsg] : [...messages, userMsg];
    setMessages([...newMessages.slice(1), userMsg]); // Mostra pro usuário só a conversa dele
    setInput('');

    const res = await askAgent(newMessages);
    const aiMsg = res.choices[0].message;
    setMessages([...newMessages, aiMsg].slice(1));
    
    if (aiMsg.content.includes('<html')) {
        onSiteGenerated(aiMsg.content);
    }
  };

  return (
    <div className="flex flex-col h-[500px] border p-4">
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map((m, i) => <div key={i}>{m.content}</div>)}
      </div>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        className="border p-2"
        placeholder="Diga como quer seu site..."
      />
      <button onClick={sendMessage} className="bg-blue-500 text-white p-2 mt-2">Enviar</button>
    </div>
  );
};
