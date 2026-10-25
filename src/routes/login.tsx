import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { authEnabled } from "@/lib/auth/client";
import { enterAccount } from "@/lib/enter-account";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(create: boolean) {
    setError("");
    setBusy(true);
    try {
      await enterAccount(email, password, create);
      await navigate({ to: "/" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-black p-6 text-white">
      <div
        className="w-full max-w-sm rounded-3xl bg-cover bg-center p-6"
        style={{ backgroundImage: "url(/ui/vault.jpg)" }}
      >
        <h1 className="inline-flex h-6 items-center" aria-label="MindXOne">
          <img src="/ui/logo.png?v=1" alt="" className="h-full w-auto" />
        </h1>
        {authEnabled ? (
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              void submit(false);
            }}
          >
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full bg-black/60 px-4 py-2 text-sm outline-none ring-1 ring-[#e8c56a]"
            />
            <input
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-full bg-black/60 px-4 py-2 text-sm outline-none ring-1 ring-[#e8c56a]"
            />
            {error ? <p className="text-xs text-[#ffb089]">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-cover bg-center py-2.5 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
            >
              Sign in
            </button>
            <button
              type="button"
              disabled={busy}
              className="w-full rounded-full bg-black/40 py-2 text-sm ring-1 ring-white/30"
              onClick={() => void submit(true)}
            >
              Create account
            </button>
          </form>
        ) : (
          <p className="mt-3 text-sm text-white/70">Sign-in is disabled.</p>
        )}
      </div>
    </main>
  );
}

