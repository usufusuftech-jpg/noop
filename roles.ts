import { useState, useEffect, useCallback } from "react";
import {
  getAllUsers,
  getAllChats,
  getStats,
  getMessages,
  updateUserStatus,
  updateUserRole,
  deleteMessage,
  onStoreChange,
  reloadStore,
  UserProfile,
  Chat,
  Message,
} from "@/lib/store";

export function useAdminUsers() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    reloadStore();
    setUsers(getAllUsers().sort((a, b) => b.createdAt - a.createdAt));
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const unsub = onStoreChange(refresh);
    return unsub;
  }, [refresh]);

  return { users, loading, refresh };
}

export function useAdminChats() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    reloadStore();
    setChats(getAllChats().slice(0, 50));
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const unsub = onStoreChange(refresh);
    return unsub;
  }, [refresh]);

  return { chats, loading, refresh };
}

export function useAdminStats() {
  const [stats, setStats] = useState(() => getStats());

  useEffect(() => {
    setStats(getStats());
    const unsub = onStoreChange(() => setStats(getStats()));
    return unsub;
  }, []);

  return stats;
}

export function useChatMessages(chatId: string | null) {
  const [messages, setMessages] = useState<Message[]>([]);

  const refresh = useCallback(() => {
    if (!chatId) {
      setMessages([]);
      return;
    }
    reloadStore();
    setMessages(getMessages(chatId));
  }, [chatId]);

  useEffect(() => {
    refresh();
    const unsub = onStoreChange(refresh);
    return unsub;
  }, [refresh]);

  return { messages, refresh };
}

export async function banUser(uid: string) {
  updateUserStatus(uid, "banned");
}

export async function unbanUser(uid: string) {
  updateUserStatus(uid, "active");
}

export async function promoteToAdmin(uid: string) {
  updateUserRole(uid, "admin");
}

export async function demoteToUser(uid: string) {
  updateUserRole(uid, "user");
}

export async function removeMessage(chatId: string, messageId: string) {
  deleteMessage(chatId, messageId);
}
