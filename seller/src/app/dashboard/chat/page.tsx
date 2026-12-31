"use client";

import { useState } from "react";
import { MessageCircle, Search, Send, User, CheckCheck, Clock } from "lucide-react";

interface ChatThread {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
}

const mockThreads: ChatThread[] = [
  { id: "1", name: "Tanvir Ahmed", lastMessage: "Is the wireless headphone available in black?", time: "10:15 AM", unread: 1 },
  { id: "2", name: "Sadia Rahman", lastMessage: "Thank you for the quick shipping!", time: "Yesterday", unread: 0 },
  { id: "3", name: "Kamrul Hasan", lastMessage: "Can I get an invoice for order BK-94819?", time: "02 Oct", unread: 0 },
];

export default function SellerChatPage() {
  const [activeThread, setActiveThread] = useState<ChatThread>(mockThreads[0]);
  const [messages, setMessages] = useState<Array<{ sender: "buyer" | "seller"; text: string; time: string }>>([
    { sender: "buyer", text: "Hello! Is the wireless headphone available in black color?", time: "10:14 AM" },
    { sender: "seller", text: "Hello Tanvir! Yes, black color is available in stock and ready to ship.", time: "10:15 AM" },
    { sender: "buyer", text: "Awesome! Placing the order right now.", time: "10:16 AM" },
  ]);
  const [newText, setNewText] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    setMessages((prev) => [
      ...prev,
      { sender: "seller", text: newText.trim(), time: "Just now" },
    ]);
    setNewText("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">Customer Messaging & Live Chat</h2>
        <p className="text-xs text-gray-500">
          Reply to customer pre-purchase inquiries and order support requests in real time.
        </p>
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden h-[580px] flex flex-col md:flex-row">
        {/* Left: Thread List */}
        <div className="w-full md:w-80 border-r border-gray-100 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search chats..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
            {mockThreads.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveThread(t)}
                className={`w-full p-4 flex items-start gap-3 text-left transition cursor-pointer ${
                  activeThread.id === t.id ? "bg-cyan-50/50" : "hover:bg-gray-50/50"
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-cyan-100 text-cyan-800 font-bold text-xs flex items-center justify-center shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900 truncate">{t.name}</span>
                    <span className="text-[10px] text-gray-400">{t.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{t.lastMessage}</p>
                </div>
                {t.unread > 0 && (
                  <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0 self-center" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Message Window */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Active Chat Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center">
                {activeThread.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-900">{activeThread.name}</h4>
                <div className="text-[10px] text-green-600 font-medium">● Online</div>
              </div>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === "seller" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs sm:max-w-md rounded-2xl px-4 py-2.5 text-xs ${
                    m.sender === "seller"
                      ? "bg-cyan-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-gray-100 shadow-2xs rounded-bl-none"
                  }`}
                >
                  <p>{m.text}</p>
                  <div
                    className={`text-[9px] mt-1 text-right flex items-center justify-end gap-1 ${
                      m.sender === "seller" ? "text-cyan-100" : "text-gray-400"
                    }`}
                  >
                    <span>{m.time}</span>
                    {m.sender === "seller" && <CheckCheck className="w-3 h-3" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Send Input */}
          <form onSubmit={handleSend} className="p-3 border-t border-gray-100 bg-white flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="flex-1 px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-cyan-500 focus:bg-white"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
