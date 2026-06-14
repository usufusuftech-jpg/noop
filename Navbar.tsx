import { useState } from "react";
import { useChats } from "@/hooks/useChats";
import ChatList from "./ChatList";
import ChatBox from "./ChatBox";
import Navbar from "./Navbar";

export default function ChatPage() {
  const { chats, loading, refresh } = useChats();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  const activeChat = chats.find((c) => c.id === activeChatId);

  return (
    <div className="flex h-screen flex-col bg-zinc-950">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar on desktop always visible; on mobile, conditionally shown */}
        <div
          className={`w-full shrink-0 border-r border-zinc-800 md:w-80 lg:w-96 ${
            activeChatId ? "hidden md:block" : "block"
          }`}
        >
          <ChatList
            chats={chats}
            activeChatId={activeChatId}
            onSelectChat={(id) => setActiveChatId(id)}
            loading={loading}
            onRefresh={refresh}
          />
        </div>

        {/* Chat area */}
        <div
          className={`flex-1 flex-col ${
            activeChatId ? "flex" : "hidden md:flex"
          }`}
        >
          {/* Mobile back button */}
          {activeChatId && (
            <button
              onClick={() => setActiveChatId(null)}
              className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2 text-sm text-violet-400 md:hidden"
            >
              ← Back to chats
            </button>
          )}
          <ChatBox
            chatId={activeChatId}
            otherUser={activeChat?.otherUser}
          />
        </div>
      </div>
    </div>
  );
}
