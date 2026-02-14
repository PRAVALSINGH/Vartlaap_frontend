'use client';
import { useEffect, useRef } from 'react';

export default function ChatMessages({ messages }) {
  const scrollRef = useRef();
  // Browser se apni ID nikalna taaki check karein 'Me' kaun hai
  const myId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;

  // Auto-scroll logic: naya message aate hi scroll down
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!messages.length) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        Start a conversation
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-6 py-4 space-y-4 bg-slate-900 custom-scrollbar">
      {messages.map((msg) => {
        // Check karein ki message aapne bheja hai ya dusre ne
        const isMe = msg.sender._id === myId || msg.sender === myId;
        
        return (
          <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
            <div className={`px-4 py-2 rounded-2xl text-sm max-w-[75%] shadow-md ${
              isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              {/* Backend se 'text' field populate ho raha hai */}
              <p>{msg.text}</p>
              <span className="text-[10px] opacity-50 block text-right mt-1">
                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        );
      })}
      {/* Scroll to this div */}
      <div ref={scrollRef} />
    </div>
  );
}