'use client';
import { useState } from 'react';
import { Send } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

export default function ChatInput({ activeChat, setMessages }) {
  const [input, setInput] = useState('');

  const sendMessage = async () => {
  if (!input.trim()) return;

  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`${API_BASE}/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        chatId: activeChat._id,
        text: input,
      }),
    });

    const data = await res.json();
    if (data.success) {
      // 🚨 FIX: Yahan se setMessages(...) ko hata diya gaya hai.
      // Ab message tabhi dikhega jab Socket server se wapas aayega.
      setInput(''); 
      console.log("📤 [API] Message sent successfully, waiting for socket...");
    }
  } catch (err) {
    console.error("❌ [API] Send error:", err);
  }
};

  return (
    <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex gap-3">
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && sendMessage()}
        className="flex-1 bg-slate-800 text-white px-4 py-2 rounded-full outline-none"
        placeholder="Type a message"
      />
      <button onClick={sendMessage} className="bg-indigo-600 p-3 rounded-full hover:bg-indigo-500 transition">
        <Send size={18} />
      </button>
    </div>
  );
}