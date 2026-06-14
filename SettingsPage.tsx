import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { isAdmin } from "@/lib/roles";
import {
  MessageCircle,
  User,
  Settings,
  LogOut,
  Shield,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/chat")}
            className="flex items-center gap-2"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
              <MessageCircle className="h-4 w-4 text-white" />
            </div>
            <span className="hidden text-lg font-semibold text-white sm:block">
              ConnectChat
            </span>
          </button>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-zinc-800"
          >
            {profile?.photoURL ? (
              <img
                src={profile.photoURL}
                alt=""
                className="h-8 w-8 rounded-full ring-2 ring-violet-500/30"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-700">
                <User className="h-4 w-4 text-zinc-300" />
              </div>
            )}
            <span className="hidden text-sm font-medium text-zinc-200 sm:block">
              {profile?.name}
            </span>
            {menuOpen ? (
              <X className="h-4 w-4 text-zinc-400" />
            ) : (
              <Menu className="h-4 w-4 text-zinc-400" />
            )}
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-zinc-700/50 bg-zinc-900 shadow-xl shadow-black/40">
              <div className="border-b border-zinc-800 px-4 py-3">
                <p className="text-sm font-medium text-white">
                  {profile?.name}
                </p>
                <p className="truncate text-xs text-zinc-400">
                  {profile?.email}
                </p>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    navigate("/profile");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-800"
                >
                  <User className="h-4 w-4" />
                  Profile
                </button>
                <button
                  onClick={() => {
                    navigate("/settings");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-800"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </button>
                {profile && isAdmin(profile.role) && (
                  <button
                    onClick={() => {
                      navigate("/admin");
                      setMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-violet-400 transition-colors hover:bg-zinc-800"
                  >
                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </button>
                )}
              </div>

              <div className="border-t border-zinc-800 py-1">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-zinc-800"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
