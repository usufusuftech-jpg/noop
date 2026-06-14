import { AlertTriangle, Flag, Clock, CheckCircle } from "lucide-react";

const mockReports = [
  {
    id: "1",
    reportedBy: "user_abc123",
    reportedUser: "user_xyz789",
    reason: "Inappropriate messages",
    status: "pending",
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    reportedBy: "user_def456",
    reportedUser: "user_ghi012",
    reason: "Spam",
    status: "resolved",
    createdAt: "1 day ago",
  },
];

export default function AdminReports() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-white">Reports</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-500/10 p-2">
              <Flag className="h-4 w-4 text-amber-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">
                {mockReports.filter((r) => r.status === "pending").length}
              </p>
              <p className="text-xs text-zinc-500">Pending</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <CheckCircle className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">
                {mockReports.filter((r) => r.status === "resolved").length}
              </p>
              <p className="text-xs text-zinc-500">Resolved</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-500/10 p-2">
              <AlertTriangle className="h-4 w-4 text-red-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">0</p>
              <p className="text-xs text-zinc-500">Escalated</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-2">
              <Clock className="h-4 w-4 text-blue-400" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">2h</p>
              <p className="text-xs text-zinc-500">Avg Response</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900">
              <th className="px-4 py-3 font-medium text-zinc-400">Report ID</th>
              <th className="px-4 py-3 font-medium text-zinc-400">Reported By</th>
              <th className="px-4 py-3 font-medium text-zinc-400">Reported User</th>
              <th className="px-4 py-3 font-medium text-zinc-400">Reason</th>
              <th className="px-4 py-3 font-medium text-zinc-400">Status</th>
              <th className="px-4 py-3 font-medium text-zinc-400">Date</th>
            </tr>
          </thead>
          <tbody>
            {mockReports.map((report) => (
              <tr
                key={report.id}
                className="border-b border-zinc-800/50 hover:bg-zinc-900/50"
              >
                <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                  {report.id}
                </td>
                <td className="px-4 py-3 text-zinc-200">{report.reportedBy}</td>
                <td className="px-4 py-3 text-zinc-200">{report.reportedUser}</td>
                <td className="px-4 py-3 text-zinc-300">{report.reason}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      report.status === "pending"
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-emerald-500/10 text-emerald-400"
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-400">
                  {report.createdAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
