'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Search, Phone, Video, MoreVertical,
  Send, Mic, Paperclip, Smile, CheckCheck
} from 'lucide-react';

/* ---------- Mock Data ---------- */
const CHATS = [
  { id: 1, name: 'Rahul Sharma', avatar: 'RS', online: true },
  { id: 2, name: 'Design Team', avatar: 'DT', online: false },
];

const INITIAL_MESSAGES = {
  1: [
    { id: 1, text: 'Hi Rahul!', sender: 'me', time: '10:00 AM' },
    { id: 2, text: 'Project file bhej di.', sender: 'them', time: '10:30 AM' },
  ],
  2: [
    { id: 1, text: 'Meeting kab hai?', sender: 'them', time: '9:00 AM' },
  ],
};

export default function Chatpage() {
  const [activeChat, setActiveChat] = useState(CHATS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  /* Auto scroll */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeChat]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = {
      id: Date.now(),
      text: input,
      sender: 'me',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages(prev => ({
      ...prev,
      [activeChat.id]: [...(prev[activeChat.id] || []), newMsg],
    }));

    setInput('');
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* -------- Sidebar -------- */}
      <div className="w-80 bg-white border-r">
        <div className="p-4 font-bold text-xl">Messages</div>

        {CHATS.map(chat => (
          <div
            key={chat.id}
            onClick={() => setActiveChat(chat)}
            className={`p-4 cursor-pointer flex items-center gap-3
            ${activeChat.id === chat.id ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}
          >
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              {chat.avatar}
            </div>
            <div>
              <p className="font-semibold">{chat.name}</p>
              <p className="text-xs text-gray-400">
                {chat.online ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* -------- Chat Window -------- */}
      <div className="flex-1 flex flex-col bg-white">

        {/* Header */}
        <div className="h-16 border-b flex items-center justify-between px-4">
          <div>
            <p className="font-semibold">{activeChat.name}</p>
            <p className="text-xs text-green-500">
              {activeChat.online ? 'Online' : 'Last seen'}
            </p>
          </div>
          <div className="flex gap-4 text-gray-500">
            <Phone size={20} />
            <Video size={20} />
            <Search size={20} />
            <MoreVertical size={20} />
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50"
        >
          {(messages[activeChat.id] || []).map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-[70%] text-sm
                ${msg.sender === 'me'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border'
                }`}
              >
                <p>{msg.text}</p>
                <div className="flex justify-end items-center gap-1 text-xs opacity-70">
                  {msg.time}
                  {msg.sender === 'me' && <CheckCheck size={14} />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t flex gap-2">
          <Paperclip />
          <Smile />
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 rounded-full bg-gray-100 outline-none"
          />
          {input ? (
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white p-3 rounded-full"
            >
              <Send size={18} />
            </button>
          ) : (
            <button className="bg-gray-800 text-white p-3 rounded-full">
              <Mic size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
