import { useState, useCallback } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { MessageCircle } from "lucide-react";

const STORED_NAME_KEY = "connectchat_google_name";
const STORED_EMAIL_KEY = "connectchat_google_email";
const STORED_PHOTO_KEY = "connectchat_google_photo";

export default function LoginPage() {
  const { profile, loading, login, error } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [localLoading, setLocalLoading] = useState(false);

  const handleGoogleClick = useCallback(async () => {
    const storedName = localStorage.getItem(STORED_NAME_KEY);
    const storedEmail = localStorage.getItem(STORED_EMAIL_KEY);

    if (storedName && storedEmail) {
      setLocalLoading(true);
      try {
        const storedPhoto = localStorage.getItem(STORED_PHOTO_KEY) || "";
        await login(storedName, storedEmail, storedPhoto);
      } finally {
        setLocalLoading(false);
      }
    } else {
      setName(storedName || "");
      setEmail(storedEmail || "");
      setPhoto(localStorage.getItem(STORED_PHOTO_KEY) || "");
      setShowForm(true);
    }
  }, [login]);

  const handleFormSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!name.trim() || !email.trim()) return;
      setLocalLoading(true);
      try {
        localStorage.setItem(STORED_NAME_KEY, name.trim());
        localStorage.setItem(STORED_EMAIL_KEY, email.trim());
        localStorage.setItem(STORED_PHOTO_KEY, photo.trim());
        await login(name.trim(), email.trim(), photo.trim());
      } finally {
        setLocalLoading(false);
      }
    },
    [name, email, photo, login]
  );

  const isBusy = loading || localLoading;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
      </div>
    );
  }

  if (profile) {
    return <Navigate to="/chat" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div className="space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25">
            <MessageCircle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            ConnectChat
          </h1>
          <p className="text-sm text-zinc-400">
            Real-time messaging for everyone
          </p>
        </div>

        {!showForm ? (
          <button
            onClick={handleGoogleClick}
            disabled={isBusy}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 font-medium text-zinc-900 shadow-lg shadow-white/5 transition-all hover:bg-zinc-100 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {localLoading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            )}
            Continue with Google
          </button>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <p className="text-sm text-zinc-400">
              Enter your Google account details to sign in
            </p>
            <input
              type="text" placeholder="Full Name" value={name}
              onChange={(e) => setName(e.target.value)} required autoFocus
              disabled={isBusy}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-colors focus:border-violet-500/50 disabled:opacity-50"
            />
            <input
              type="email" placeholder="Email address" value={email}
              onChange={(e) => setEmail(e.target.value)} required
              disabled={isBusy}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-colors focus:border-violet-500/50 disabled:opacity-50"
            />
            <input
              type="url" placeholder="Photo URL (optional)" value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              disabled={isBusy}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-colors focus:border-violet-500/50 disabled:opacity-50"
            />
            <button
              type="button" onClick={() => setShowForm(false)}
              disabled={isBusy}
              className="w-full text-xs text-zinc-500 transition-colors hover:text-zinc-300 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isBusy || !name.trim() || !email.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-medium text-white transition-all hover:bg-violet-500 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isBusy ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        )}

        {error && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <p className="text-xs text-zinc-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
        <p className="text-[10px] text-zinc-600">
          First user to sign in is automatically granted admin access.
        </p>
      </div>
    </div>
  );
}
