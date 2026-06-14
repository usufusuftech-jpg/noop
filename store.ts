import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  getChatsForUser,
  startChat,
  getUser,
  onStoreChange,
  reloadStore,
  Chat,
  UserProfile,
} from "@/lib/store";

export function useChats() {
  const { profile } = useAuth();
  const [chats, setChats] = useState<(Chat & { otherUser?: UserProfile })[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    if (!profile) {
      setChats([]);
      setLoading(false);
      return;
    }

    reloadStore();
    const raw = getChatsForUser(profile.uid);
    const enriched = raw.map((chat) => {
      const otherUid = chat.users.find((u) => u !== profile.uid);
      const otherUser = otherUid ? getUser(otherUid) ?? undefined : undefined;
      return { ...chat, otherUser };
    });
    setChats(enriched);
    setLoading(false);
  }, [profile]);

  useEffect(() => {
    refresh();
    const unsub = onStoreChange(refresh);
    return unsub;
  }, [refresh]);

  return { chats, loading, refresh };
}

export async function startConversation(
  userId1: string,
  userId2: string
): Promise<string> {
  return startChat(userId1, userId2);
}
