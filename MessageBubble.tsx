import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserSearch } from "@/hooks/useUserSearch";
import { startConversation } from "@/hooks/useChats";
import type { Chat, UserProfile } from "@/lib/store";
import { Search, Plus, MessageCircle, User } from "lucide-react";

interface Props {
  chats: (Chat & { otherUser?: UserProfile })[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  loading: boolean;
  onRefresh: () => void;
}

export default function ChatList({
  chats,
  activeChatId,
  onSelectChat,
  loading,
  onRefresh,
}: Props) {
  const { profile } = useAuth();
  const { results, searching, search } = useUserSearch();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    search(value);
  };

  const handleStartChat = async (otherUser: UserProfile) => {
    if (!profile) return;
    const chatId = await startConversation(profile.uid, otherUser.uid);
    onRefresh();
    onSelectChat(chatId);
    setShowSearch(false);
    setSearchTerm("");
  };

  const formatTime = (ts: number | undefined) => {
    if (!ts) return "";
    const date = new Date(ts);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    if (isToday) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  return (
    <div className="flex h-full flex-col border-r border-zinc-800 bg-zinc-950">
      <div className="border-b border-zinc-800 p-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => setShowSearch(true)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-colors focus:border-violet-500/50"
            />
          </div>
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white transition-colors hover:bg-violet-500"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {showSearch && searchTerm && (
          <div className="mt-2 max-h-48 space-y-0.5 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-900">
            {searching ? (
              <div className="px-4 py-3 text-center text-sm text-zinc-500">
                Searching...
              </div>
            ) : results.length === 0 ? (
              <div className="px-4 py-3 text-center text-sm text-zinc-500">
                No users found
              </div>
            ) : (
              results.map((user) => (
                <button
                  key={user.uid}
                  onClick={() => handleStartChat(user)}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-zinc-800"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt=""
                      className="h-8 w-8 rounded-full"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-700">
                      <User className="h-4 w-4 text-zinc-300" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-200">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {user.email}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
          </div>
        ) : chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <MessageCircle className="mb-3 h-10 w-10 text-zinc-700" />
            <p className="text-sm text-zinc-500">No conversations yet</p>
            <p className="mt-1 text-xs text-zinc-600">
              Search for a user to start chatting
            </p>
          </div>
        ) : (
          chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`flex w-full items-center gap-3 px-4 py-3 transition-colors hover:bg-zinc-900 ${
                activeChatId === chat.id ? "bg-zinc-900" : ""
              }`}
            >
              {chat.otherUser?.photoURL ? (
                <img
                  src={chat.otherUser.photoURL}
                  alt=""
                  className="h-11 w-11 rounded-full"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800">
                  <User className="h-5 w-5 text-zinc-400" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {chat.otherUser?.name || "Unknown User"}
                  </p>
                  <span className="ml-2 shrink-0 text-xs text-zinc-500">
                    {formatTime(chat.updatedAt)}
                  </span>
                </div>
                <p className="truncate text-xs text-zinc-500">
                  {chat.lastMessage || "Start a conversation"}
                </p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
