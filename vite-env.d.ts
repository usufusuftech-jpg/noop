import { useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getAllUsers } from "@/lib/store";
import type { UserProfile } from "@/lib/store";

export function useUserSearch() {
  const { profile } = useAuth();
  const [results, setResults] = useState<UserProfile[]>([]);
  const [searching, setSearching] = useState(false);

  const search = useCallback(
    async (term: string) => {
      if (!profile || !term.trim()) {
        setResults([]);
        return;
      }

      setSearching(true);
      try {
        const termLower = term.toLowerCase();
        const allUsers = getAllUsers().filter(
          (u) => u.status === "active" && u.uid !== profile.uid
        );
        const filtered = allUsers.filter(
          (u) =>
            u.name?.toLowerCase().includes(termLower) ||
            u.email?.toLowerCase().includes(termLower)
        );
        setResults(filtered.slice(0, 20));
      } finally {
        setSearching(false);
      }
    },
    [profile]
  );

  return { results, searching, search };
}
