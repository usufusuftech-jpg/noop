import { Shield, AlertTriangle, Database, RefreshCw } from "lucide-react";

export default function AdminSettings() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-white">
        Admin Settings
      </h2>

      <div className="space-y-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-violet-500/10 p-2.5">
              <Shield className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <p className="font-medium text-zinc-200">Security Settings</p>
              <p className="text-sm text-zinc-500">
                Manage authentication rules and role-based access controls
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-500/10 p-2.5">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="font-medium text-zinc-200">Moderation Tools</p>
              <p className="text-sm text-zinc-500">
                Configure automated moderation and content filtering
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-500/10 p-2.5">
              <Database className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-medium text-zinc-200">Data Management</p>
              <p className="text-sm text-zinc-500">
                Export data, manage backups, and configure retention policies
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-2.5">
              <RefreshCw className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="font-medium text-zinc-200">System Maintenance</p>
              <p className="text-sm text-zinc-500">
                View system health, cache status, and performance metrics
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <h3 className="text-sm font-semibold text-zinc-200 mb-2">
          System Information
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500">Platform Version</span>
            <span className="text-zinc-300">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Storage Engine</span>
            <span className="text-zinc-300">localStorage</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Deployment</span>
            <span className="text-zinc-300">Vercel</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Environment</span>
            <span className="text-zinc-300">Production</span>
          </div>
        </div>
      </div>
    </div>
  );
}
