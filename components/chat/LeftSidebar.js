'use client';
import Search from './Search';

export default function LeftSidebar({ chats, activeChat, setActiveChat, onUserSelected }) {
  return (
    <aside className="w-80 bg-slate-950 border-r border-slate-800 flex flex-col">
      {/* 🟢 CHANGE: user._id ki jagah poora user object bhejein */}
      <Search onSelectUser={(user) => onUserSelected(user)} />

      <div className="flex-1 overflow-y-auto mt-4">
        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Recent Chats
        </p>
        {chats.map((chat) => (
          <div
            key={chat._id}
            onClick={() => setActiveChat(chat)}
            className={`p-4 cursor-pointer transition-colors ${
              activeChat?._id === chat._id ? 'bg-slate-800' : 'hover:bg-slate-900'
            }`}
          >
             {/* Dusre user ka naam dikhane ka logic */}
             <p className="font-medium text-white">
              {chat.participants.find(p => p._id !== localStorage.getItem('userId'))?.username || "User"}
            </p>
            <p className="text-xs text-slate-400 truncate">Click to message</p>
          </div>
        ))}
      </div>
    </aside>
  );
}