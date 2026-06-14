import { useState } from "react";
import { useAdminUsers, banUser, unbanUser, promoteToAdmin, demoteToUser } from "@/hooks/useAdmin";
import { Search, Ban, CheckCircle, Shield, ShieldOff, User } from "lucide-react";

export default function AdminUsers() {
  const { users, loading, refresh } = useAdminUsers();
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = users.filter((u) => {
    const t = searchTerm.toLowerCase();
    return (
      u.name?.toLowerCase().includes(t) ||
      u.email?.toLowerCase().includes(t)
    );
  });

  const formatDate = (ts: number | undefined) => {
    if (!ts) return "";
    return new Date(ts).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleBan = async (uid: string) => {
    await banUser(uid);
    refresh();
  };

  const handleUnban = async (uid: string) => {
    await unbanUser(uid);
    refresh();
  };

  const handlePromote = async (uid: string) => {
    await promoteToAdmin(uid);
    refresh();
  };

  const handleDemote = async (uid: string) => {
    await demoteToUser(uid);
    refresh();
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-white">User Management</h2>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Search users by name or email..."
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
                <th className="px-4 py-3 font-medium text-zinc-400">User</th>
                <th className="px-4 py-3 font-medium text-zinc-400">Role</th>
                <th className="px-4 py-3 font-medium text-zinc-400">Status</th>
                <th className="px-4 py-3 font-medium text-zinc-400">Joined</th>
                <th className="px-4 py-3 font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr
                  key={u.uid}
                  className="border-b border-zinc-800/50 hover:bg-zinc-900/50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {u.photoURL ? (
                        <img src={u.photoURL} alt="" className="h-7 w-7 rounded-full" />
                      ) : (
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-700">
                          <User className="h-3 w-3 text-zinc-400" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-zinc-200">{u.name}</p>
                        <p className="truncate text-xs text-zinc-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        u.role === "admin"
                          ? "bg-violet-500/10 text-violet-400"
                          : "bg-zinc-700 text-zinc-300"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        u.status === "active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-400">
                    {formatDate(u.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {u.status === "active" ? (
                        <button
                          onClick={() => handleBan(u.uid)}
                          className="rounded-lg p-1.5 text-red-400 transition-colors hover:bg-red-500/10"
                          title="Ban"
                        >
                          <Ban className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUnban(u.uid)}
                          className="rounded-lg p-1.5 text-emerald-400 transition-colors hover:bg-emerald-500/10"
                          title="Unban"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                      )}
                      {u.role === "admin" ? (
                        <button
                          onClick={() => handleDemote(u.uid)}
                          className="rounded-lg p-1.5 text-amber-400 transition-colors hover:bg-amber-500/10"
                          title="Demote"
                        >
                          <ShieldOff className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handlePromote(u.uid)}
                          className="rounded-lg p-1.5 text-violet-400 transition-colors hover:bg-violet-500/10"
                          title="Promote"
                        >
                          <Shield className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-zinc-500">
              No users found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
