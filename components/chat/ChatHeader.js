'use client';
import { Phone, Video, MoreVertical } from 'lucide-react';

export default function ChatHeader({ chat }) {
  if (!chat || !chat.participants) return null;

  const myId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;
  const otherUser = chat.participants.find(p => p._id !== myId) || chat.participants[0];

  return (
    <div className="h-16 px-6 flex items-center justify-between bg-slate-900 border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold border border-slate-700">
          {(otherUser.username || otherUser.email || "U").charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-white">
            {otherUser.username || otherUser.email}
          </p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>
      </div>
      <div className="flex gap-5 text-slate-400">
        <Phone size={20} className="cursor-pointer hover:text-blue-400" />
        <Video size={20} className="cursor-pointer hover:text-blue-400" />
        <MoreVertical size={20} className="cursor-pointer hover:text-white" />
      </div>
    </div>
  );
}