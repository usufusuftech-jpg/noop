import { useState, useEffect, useRef, useCallback, useLayoutEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getMessages, addMessage, onStoreChange, reloadStore, Message } from "@/lib/store";

export function useMessages(chatId: string | null) {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const prevLength = useRef(0);
  const prevChatId = useRef<string | null>(null);

  const refresh = useCallback(() => {
    if (!chatId || !profile) {
      setMessages([]);
      return;
    }
    reloadStore();
    setMessages(getMessages(chatId));
    setLoading(false);
  }, [chatId, profile]);

  useEffect(() => {
    if (!chatId) {
      setMessages([]);
      prevLength.current = 0;
      return;
    }
    setLoading(true);
    refresh();
    const unsub = onStoreChange(refresh);
    return unsub;
  }, [chatId, refresh]);

  // Scroll on new messages or chat switch
  useLayoutEffect(() => {
    const len = messages.length;
    const switchedChat = prevChatId.current !== null && prevChatId.current !== chatId;

    // Determine scroll behavior: "auto" for instant, "smooth" for animated
    const behavior: ScrollBehavior = switchedChat || (len > 0 && prevLength.current === 0)
      ? "auto"
      : "smooth";

    if (switchedChat || len > prevLength.current || (len > 0 && prevLength.current === 0)) {
      requestAnimationFrame(() => {
        bottomRef.current?.scrollIntoView({ behavior });
      });
    }

    prevLength.current = len;
    prevChatId.current = chatId;
  }, [messages, chatId]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!chatId || !profile || !text.trim()) return;
      addMessage(chatId, profile.uid, text.trim());
      refresh();
    },
    [chatId, profile, refresh]
  );

  return { messages, loading, sendMessage, bottomRef };
}
