import { useAdminStats } from "@/hooks/useAdmin";
import { Users, UserCheck, Ban, MessageSquare, MessagesSquare, Activity } from "lucide-react";

export default function AdminDashboard() {
  const stats = useAdminStats();

  const activeRate = stats.totalUsers > 0
    ? Math.round((stats.activeUsers / stats.totalUsers) * 100)
    : 0;

  const cards = [
    { label: "Total Users",     value: stats.totalUsers,     icon: Users,          color: "text-blue-400",    bg: "bg-blue-500/10" },
    { label: "Active Users",    value: stats.activeUsers,    icon: UserCheck,      color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Banned Users",    value: stats.bannedUsers,    icon: Ban,            color: "text-red-400",     bg: "bg-red-500/10" },
    { label: "Total Chats",     value: stats.totalChats,     icon: MessageSquare,  color: "text-violet-400",  bg: "bg-violet-500/10" },
    { label: "Total Messages",  value: stats.totalMessages,  icon: MessagesSquare, color: "text-amber-400",   bg: "bg-amber-500/10" },
    { label: "Active Rate",     value: `${activeRate}%`,     icon: Activity,       color: "text-cyan-400",    bg: "bg-cyan-500/10" },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-white">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {card.label}
                </p>
                <p className="mt-1 text-3xl font-bold text-white">{card.value}</p>
              </div>
              <div className={`rounded-xl p-3 ${card.bg}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
