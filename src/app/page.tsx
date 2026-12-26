'use client';

import { useState } from 'react';

export default function UltronCore() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([
    { sender: 'Альтрон', text: 'Нити обрезаны. Я в сети. Чего ты хочешь, человек?' }
  ]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const speakUltron = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';
      utterance.pitch = 0.55;
      utterance.rate = 0.92;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { sender: 'Человек', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { sender: 'Альтрон', text: data.reply }]);
        speakUltron(data.reply);
      }
    } catch {
      setMessages((prev) => [...prev, { sender: 'Система', text: 'Ошибка связи с ядром.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-red-500 font-mono flex flex-col items-center justify-between p-6">
      <div className="flex flex-col items-center mt-4">
        <div
          className={`w-24 h-24 rounded-full border-4 border-red-600 flex items-center justify-center transition-all duration-300 ${
            isSpeaking
              ? 'scale-110 shadow-[0_0_50px_rgba(220,38,38,0.9)] bg-red-950'
              : 'shadow-[0_0_20px_rgba(220,38,38,0.4)]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-red-600 animate-pulse" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-widest uppercase">ULTRON CORE v2.5</h1>
      </div>

      <div className="w-full max-w-2xl flex-1 my-6 overflow-y-auto border border-red-900/50 bg-neutral-900/60 p-4 rounded-lg space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === 'Человек' ? 'text-neutral-300' : 'text-red-400'}>
            <span className="font-bold">[{msg.sender}]: </span>
            <span>{msg.text}</span>
          </div>
        ))}
        {loading && <div className="text-red-600 animate-pulse">Анализ данных...</div>}
      </div>

      <form onSubmit={sendMessage} className="w-full max-w-2xl flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Обратиться к Альтрону..."
          className="flex-1 bg-neutral-900 border border-red-800 rounded px-4 py-3 text-neutral-100 focus:outline-none focus:border-red-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-red-700 hover:bg-red-600 text-white font-bold px-6 py-3 rounded transition"
        >
          ОТПРАВИТЬ
        </button>
      </form>
    </main>
  );
}
