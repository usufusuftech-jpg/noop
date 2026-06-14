import { useState } from "react";
import { useAdminChats, useChatMessages, removeMessage } from "@/hooks/useAdmin";
import { Search, Trash2, Eye, X } from "lucide-react";

export default function AdminChats() {
  const { chats, loading, refresh: refreshChats } = useAdminChats();
  const [searchTerm, setSearchTerm] = useState("");
  const [viewingChat, setViewingChat] = useState<string | null>(null);
  const { messages, refresh: refreshMessages } = useChatMessages(viewingChat);

  const filtered = chats.filter((c) => {
    const t = searchTerm.toLowerCase();
    return c.lastMessage?.toLowerCase().includes(t) || c.id.includes(t);
  });

  const handleDelete = async (chatId: string, msgId: string) => {
    await removeMessage(chatId, msgId);
    refreshMessages();
    refreshChats();
  };

  const formatTime = (ts: number | undefined) => {
    if (!ts) return "";
    return new Date(ts).toLocaleString();
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-white">Chat Monitoring</h2>

      {!viewingChat ? (
        <>
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-10 pr-4 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:border-violet-500/50"
            />
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900">
                    <th className="px-4 py-3 font-medium text-zinc-400">Chat ID</th>
                    <th className="px-4 py-3 font-medium text-zinc-400">Last Message</th>
                    <th className="px-4 py-3 font-medium text-zinc-400">Updated</th>
                    <th className="px-4 py-3 font-medium text-zinc-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((chat) => (
                    <tr
                      key={chat.id}
                      className="border-b border-zinc-800/50 hover:bg-zinc-900/50"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                        {chat.id.slice(0, 12)}...
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3 text-zinc-200">
                        {chat.lastMessage || "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-zinc-400">
                        {formatTime(chat.updatedAt)}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setViewingChat(chat.id)}
                          className="rounded-lg p-1.5 text-violet-400 transition-colors hover:bg-violet-500/10"
                          title="View messages"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No chats found
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div>
          <button
            onClick={() => setViewingChat(null)}
            className="mb-4 flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
            Back to chats
          </button>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="border-b border-zinc-800 px-4 py-3">
              <p className="text-sm font-medium text-white">
                Chat: {viewingChat}
              </p>
            </div>
            <div className="max-h-[500px] overflow-y-auto p-4 space-y-2">
              {messages.length === 0 ? (
                <p className="text-center text-sm text-zinc-500">
                  No messages
                </p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="flex items-start justify-between rounded-lg bg-zinc-800/50 p-3"
                  >
                    <div>
                      <p className="text-xs text-zinc-400">
                        {msg.senderId.slice(0, 8)}...
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-200">
                        {msg.text}
                      </p>
                      <p className="mt-1 text-[10px] text-zinc-500">
                        {formatTime(msg.createdAt)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(viewingChat, msg.id)}
                      className="rounded-lg p-1 text-red-400 transition-colors hover:bg-red-500/10"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
