import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { ArrowLeft, Bell, Moon, Shield, Globe } from "lucide-react";
import { useState, useEffect } from "react";

const NOTIF_KEY = "connectchat_settings_notifications";
const THEME_KEY = "connectchat_settings_darkmode";

function loadBool(key: string, fallback: boolean): boolean {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? v === "true" : fallback;
  } catch {
    return fallback;
  }
}

function saveBool(key: string, value: boolean) {
  localStorage.setItem(key, String(value));
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(() =>
    loadBool(NOTIF_KEY, true)
  );
  const [darkMode, setDarkMode] = useState(() =>
    loadBool(THEME_KEY, true)
  );

  useEffect(() => {
    saveBool(NOTIF_KEY, notifications);
  }, [notifications]);

  useEffect(() => {
    saveBool(THEME_KEY, darkMode);
    // Apply theme class to document
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar />
      <div className="mx-auto max-w-lg px-4 py-8">
        <button
          onClick={() => navigate("/chat")}
          className="mb-6 flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to chats
        </button>

        <h2 className="mb-6 text-2xl font-bold text-white">Settings</h2>

        <div className="space-y-3">
          {/* Notifications */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10">
                  <Bell className="h-4 w-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    Notifications
                  </p>
                  <p className="text-xs text-zinc-500">
                    Receive message notifications
                  </p>
                </div>
              </div>
              <button
                onClick={() => setNotifications((v) => !v)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  notifications ? "bg-violet-600" : "bg-zinc-700"
                }`}
                role="switch"
                aria-checked={notifications}
                aria-label="Toggle notifications"
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    notifications
                      ? "translate-x-[22px]"
                      : "translate-x-[2px]"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Theme */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10">
                  <Moon className="h-4 w-4 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    Dark Mode
                  </p>
                  <p className="text-xs text-zinc-500">
                    Toggle dark appearance
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDarkMode((v) => !v)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  darkMode ? "bg-violet-600" : "bg-zinc-700"
                }`}
                role="switch"
                aria-checked={darkMode}
                aria-label="Toggle dark mode"
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    darkMode ? "translate-x-[22px]" : "translate-x-[2px]"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Privacy */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
                <Shield className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-200">
                  Privacy Settings
                </p>
                <p className="text-xs text-zinc-500">
                  Manage your privacy preferences
                </p>
              </div>
            </div>
          </div>

          {/* Language */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                <Globe className="h-4 w-4 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-200">Language</p>
                <p className="text-xs text-zinc-500">English (US)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
