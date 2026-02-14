'use client';
import { useEffect, useState, useRef } from 'react';
import { io } from "socket.io-client";
import LeftSidebar from './LeftSidebar';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

const API_BASE = 'http://localhost:5000/api';
const SOCKET_URL = 'http://localhost:5000';

// 🛑 Socket ko component ke bahar rakha hai taaki re-renders isse touch na karein
let socket;

export default function ChatLayout() {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  
  // Is Ref ka use hum listener ke andar latest activeChat ID check karne ke liye karenge
  const activeChatIdRef = useRef(null);

  useEffect(() => {
    activeChatIdRef.current = activeChat?._id;
  }, [activeChat]);

  /* ================= 1. SOCKET INITIALIZATION & LISTENING ================= */
  useEffect(() => {
    // 1. Connection sirf ek baar initialize hoga
    if (!socket) {
      socket = io(SOCKET_URL);
      console.log("⚡ [Socket] Connection Established");
    }

    // 2. Message handle karne ka logic
    const handleMessageReceived = (newMessage) => {
      console.log("📩 [Socket] Received Message ID:", newMessage._id);

      setMessages((prev) => {
        // 🛡️ CHECK 1: Agar ID pehle se list mein hai, toh ignore karo (Duplicate Key Fix)
        const isDuplicate = prev.some(m => m._id === newMessage._id);
        if (isDuplicate) {
          console.warn("⚠️ [Socket] Duplicate caught and blocked:", newMessage._id);
          return prev;
        }

        // 🛡️ CHECK 2: Kya ye message usi chat ka hai jo abhi screen par open hai?
        if (newMessage.chatId === activeChatIdRef.current) {
          console.log("✅ [Socket] Adding new unique message to UI");
          return [...prev, newMessage];
        }

        return prev;
      });
    };

    // 3. Listener ko attach karein
    socket.on("message_received", handleMessageReceived);

    // 4. CLEANUP: Component unmount hote hi ya effect refresh hote hi purana listener hatao
    return () => {
      console.log("🧹 [Socket] Cleaning up listener...");
      socket.off("message_received", handleMessageReceived);
    };
  }, []); // [] Empty array ka matlab ye listener setup sirf ek baar chalega


  /* ================= 2. ROOM LOGIC & HISTORY FETCHING ================= */
  useEffect(() => {
    if (activeChat?._id && socket) {
      console.log(`➡️ [Room] Joining Chat Room: ${activeChat._id}`);
      
      // Backend room join event
      socket.emit("join_chat", activeChat._id);
      
      // Messages load karna
      fetchMessages(activeChat._id);
    }
  }, [activeChat?._id]);


  /* ================= 3. API: FETCH MESSAGES HISTORY ================= */
  const fetchMessages = async (chatId) => {
    if (!chatId || chatId === "undefined") return;

    const token = localStorage.getItem('token');
    setLoadingMessages(true);
    console.log("📥 [API] Fetching message history...");

    try {
      const res = await fetch(`${API_BASE}/message/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setMessages(data.data || []);
        console.log("✅ [API] History loaded successfully");
      }
    } catch (err) {
      console.error("❌ [API] History Fetch Error:", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  /* ================= 4. API: FETCH ALL CHATS (SIDEBAR) ================= */
  const fetchMyChats = async () => {
    const token = localStorage.getItem('token');
    console.log("📥 [API] Fetching sidebar chats...");
    try {
      const res = await fetch(`${API_BASE}/chat`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setChats(data.data);
      }
    } catch (err) {
      console.error("❌ [API] Chat list error:", err);
    }
  };

  useEffect(() => { 
    fetchMyChats(); 
  }, []);

  /* ================= 5. LOGIC: USER SELECTION FROM SEARCH ================= */
  const handleSelectUser = async (user) => {
    console.log("🔍 [Search] Selecting User:", user.username);
    const token = localStorage.getItem('token');
    const myId = localStorage.getItem('userId');
    const myEmail = localStorage.getItem('email');

    // Optimistic UI: Pehle header set karein bina ID ke (taaki user ko delay na lage)
    setActiveChat({
      participants: [{ _id: myId, email: myEmail }, user]
    });

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId: user._id }), 
      });

      const data = await res.json();
      if (data.success) {
        console.log("✅ [API] Chat session active:", data.data._id);
        setActiveChat(data.data); // Asli object set karein jisme ID ho
        
        // Sidebar list update karein agar chat nayi hai
        setChats((prev) => {
          const exists = prev.find((c) => c._id === data.data._id);
          if (!exists) return [data.data, ...prev];
          return prev;
        });
      }
    } catch (err) {
      console.error("❌ [API] User select error:", err);
    }
  };

  return (
    <div className="h-screen flex bg-slate-950 text-white font-sans">
      {/* SIDEBAR */}
      <LeftSidebar 
        chats={chats} 
        activeChat={activeChat} 
        setActiveChat={setActiveChat} 
        onUserSelected={handleSelectUser} 
      />

      {/* MAIN WINDOW */}
      <div className="flex-1 flex flex-col bg-slate-900 border-l border-slate-800">
        {activeChat ? (
          <>
            <ChatHeader chat={activeChat} />
            
            <div className="flex-1 overflow-hidden relative">
              {loadingMessages ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="animate-pulse text-slate-400">Loading messages...</p>
                </div>
              ) : (
                <ChatMessages messages={messages} />
              )}
            </div>

            {/* MESSAGE INPUT */}
            <ChatInput activeChat={activeChat} setMessages={setMessages} />
          </>
        ) : (
          /* EMPTY STATE */
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500">
            <div className="text-4xl mb-2">💬</div>
            <p>Select a friend to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}