import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "./Navbar";
import { User, Mail, Calendar, Shield, ArrowLeft } from "lucide-react";

export default function ProfilePage() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  if (!profile) return null;

  const formatDate = (ts: number | undefined) => {
    if (!ts) return "Unknown";
    return new Date(ts).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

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

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden">
          {/* Profile header */}
          <div className="bg-gradient-to-br from-violet-600/20 to-indigo-600/20 px-6 py-8 text-center">
            {profile.photoURL ? (
              <img
                src={profile.photoURL}
                alt=""
                className="mx-auto h-24 w-24 rounded-full ring-4 ring-white/10"
              />
            ) : (
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-zinc-700 ring-4 ring-white/10">
                <User className="h-10 w-10 text-zinc-300" />
              </div>
            )}
            <h2 className="mt-4 text-xl font-semibold text-white">
              {profile.name}
            </h2>
            <p className="text-sm text-zinc-400">{profile.email}</p>
          </div>

          {/* Details */}
          <div className="space-y-1 p-4">
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-zinc-800/50">
              <Mail className="h-4 w-4 text-zinc-500" />
              <div>
                <p className="text-xs text-zinc-500">Email</p>
                <p className="text-sm text-zinc-200">{profile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-zinc-800/50">
              <Shield className="h-4 w-4 text-zinc-500" />
              <div>
                <p className="text-xs text-zinc-500">Role</p>
                <p className="text-sm capitalize text-zinc-200">
                  {profile.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-zinc-800/50">
              <Calendar className="h-4 w-4 text-zinc-500" />
              <div>
                <p className="text-xs text-zinc-500">Member since</p>
                <p className="text-sm text-zinc-200">
                  {formatDate(profile.createdAt)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
