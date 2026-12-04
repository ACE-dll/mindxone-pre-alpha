import { useEffect, useRef, useState, type ReactNode } from "react";
import { signOut } from "@/lib/auth/client";
import { enterAccount } from "@/lib/enter-account";
import { listSaves, readSave, writeSave, type SaveSlot } from "./saves";

function Vault({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="side-sheet absolute inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/70 p-3">
      <div
        className="side-fit relative w-full max-w-sm rounded-3xl bg-cover bg-center p-5 text-white shadow-2xl"
        style={{ backgroundImage: "url(/ui/vault.jpg)" }}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-3xl leading-none side-title">{title}</h2>
          <button type="button" className="text-sm text-white/80" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function LoginDialog({ onClose, onReady }: { onClose: () => void; onReady: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(create: boolean) {
    setError("");
    setBusy(true);
    try {
      await enterAccount(email, password, create);
      onReady();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Vault title="Account" onClose={onClose}>
      <p className="mt-2 text-xs text-white/75">An account holds three save files.</p>
      <form
        className="mt-4 space-y-2"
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
          aria-label="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-full bg-black/55 px-4 py-2 text-base outline-none ring-1 ring-[#e8c56a]"
        />
        <input
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          aria-label="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-full bg-black/55 px-4 py-2 text-base outline-none ring-1 ring-[#e8c56a]"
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
    </Vault>
  );
}

export function SavesDialog({
  mode,
  label,
  payload,
  onClose,
  onLoaded,
  onNewGame,
}: {
  mode: "save" | "load";
  label: string;
  payload: string;
  onClose: () => void;
  onLoaded: (raw: string) => void;
  onNewGame?: () => void;
}) {
  const [slots, setSlots] = useState<SaveSlot[] | null>(null);
  const [error, setError] = useState("");
  const [ask, setAsk] = useState<number | null>(null);
  const [picked, setPicked] = useState<SaveSlot | null>(null);
  const [fresh, setFresh] = useState(false);
  const [busy, setBusy] = useState(false);
  const ticket = useRef(0);

  useEffect(() => {
    let live = true;
    listSaves()
      .then((rows) => {
        if (live) setSlots(rows);
      })
      .catch(() => {
        if (live) setError("Sign in to use save files.");
      });
    return () => {
      live = false;
    };
  }, []);

  async function commit(slot: number, kind: "save" | "load") {
    const mine = ++ticket.current;
    setBusy(true);
    setError("");
    try {
      if (kind === "save") {
        await writeSave({ data: { slot, label, payload } });
        if (mine !== ticket.current) return;
        onClose();
        return;
      }
      const raw = await readSave({ data: slot });
      if (mine !== ticket.current) return;
      if (!raw) {
        setError("That slot is empty.");
        return;
      }
      onLoaded(raw);
    } catch {
      if (mine !== ticket.current) return;
      setError(kind === "save" ? "Could not save." : "Could not load.");
    } finally {
      if (mine === ticket.current) setBusy(false);
    }
  }

  function pick(slot: SaveSlot) {
    setError("");
    setPicked(slot);
  }

  function pressSave() {
    if (!picked || busy) return;
    if (picked.updatedAt) setAsk(picked.slot);
    else void commit(picked.slot, "save");
  }

  function pressLoad() {
    if (!picked || busy) return;
    if (!picked.updatedAt) {
      setFresh(true);
      return;
    }
    void commit(picked.slot, "load");
  }

  return (
    <Vault
      title={mode === "save" ? "Save game" : "Load game"}
      onClose={() => {
        ticket.current += 1;
        onClose();
      }}
    >
      <div className="mt-4 grid gap-2">
        {[0, 1, 2].map((index) => {
          const slot = slots?.[index] ?? { slot: index, label: "", updatedAt: null, med: 0 };
          return (
            <button
              key={slot.slot}
              type="button"
              disabled={busy || !slots}
              onClick={() => pick(slot)}
              className="min-h-16 w-full rounded-2xl bg-black/80 px-4 py-3 text-left ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.72), rgba(0,0,0,0.45)), url(/ui/slot.jpg)" }}
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#e8c56a]">File {slot.slot + 1}</p>
              {!slots ? (
                <p className="mt-0.5 text-sm text-white">…</p>
              ) : slot.updatedAt ? (
                <>
                  <p className="mt-0.5 text-sm text-white">{slot.label || "Saved star"}</p>
                  <p className="mt-0.5 text-[11px] text-[#e8c56a]">Meditation · {slot.med.toLocaleString("en-US")} years</p>
                </>
              ) : (
                <p className="mt-0.5 text-sm text-white">Empty</p>
              )}
            </button>
          );
        })}
      </div>
      {error ? <p className="mt-2 text-xs text-[#ffb089]">{error}</p> : null}
      <button
        type="button"
        className="mt-3 text-xs text-white/70"
        onClick={() => {
          void signOut("/").catch(() => setError("Could not sign out."));
        }}
      >
        Sign out
      </button>
      {picked ? (
        <div className="absolute inset-0 grid place-items-center bg-black/75 p-6">
          <div
            className="w-full max-w-xs rounded-3xl bg-cover bg-center p-5 text-center"
            style={{ backgroundImage: "url(/ui/vault.jpg)" }}
          >
            <h3 className="font-display text-2xl">File {picked.slot + 1}</h3>
            <p className="mt-1 text-sm text-white/80">{picked.updatedAt ? picked.label || "Saved star" : "Empty"}</p>
            {picked.updatedAt ? (
              <p className="mt-1 text-xs text-[#e8c56a]">Meditation · {picked.med.toLocaleString("en-US")} years</p>
            ) : null}
            {mode === "save" ? (
              <>
                <button
                  type="button"
                  disabled={busy}
                  className="mt-4 w-full rounded-full bg-cover bg-center py-2.5 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40"
                  style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
                  onClick={pressSave}
                >
                  Save
                </button>
                <button
                  type="button"
                  disabled={busy || !picked.updatedAt}
                  className="mt-2 w-full rounded-full bg-black/40 py-2.5 text-sm ring-1 ring-white/30 disabled:opacity-40"
                  onClick={pressLoad}
                >
                  Load
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={busy}
                className="mt-4 w-full rounded-full bg-black/40 py-2.5 text-sm ring-1 ring-white/30 disabled:opacity-40"
                onClick={pressLoad}
              >
                Load
              </button>
            )}
            {error ? <p className="mt-2 text-xs text-[#ffb089]">{error}</p> : null}
            <button
              type="button"
              className="mt-3 text-xs text-white/70"
              onClick={() => {
                ticket.current += 1;
                setBusy(false);
                setPicked(null);
                setError("");
              }}
            >
              Back
            </button>
          </div>
        </div>
      ) : null}
      {fresh ? (
        <div className="absolute inset-0 grid place-items-center bg-black/75 p-6">
          <div
            className="w-full max-w-xs rounded-3xl bg-cover bg-center p-5 text-center"
            style={{ backgroundImage: "url(/ui/vault.jpg)" }}
          >
            <h3 className="font-display text-2xl">New Game?</h3>
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-cover bg-center py-2.5 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => {
                setFresh(false);
                onNewGame?.();
              }}
            >
              Yes
            </button>
            <button
              type="button"
              className="mt-2 w-full rounded-full bg-black/40 py-2.5 text-sm ring-1 ring-white/30"
              onClick={() => setFresh(false)}
            >
              No
            </button>
          </div>
        </div>
      ) : null}
      {ask !== null ? (
        <div className="absolute inset-0 grid place-items-center bg-black/75 p-6">
          <div
            className="w-full max-w-xs rounded-3xl bg-cover bg-center p-5 text-center"
            style={{ backgroundImage: "url(/ui/vault.jpg)" }}
          >
            <h3 className="font-display text-2xl">Overwrite?</h3>
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-cover bg-center py-2.5 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a]"
              style={{ backgroundImage: "url(/ui/medallion.jpg)" }}
              onClick={() => {
                const slot = ask;
                setAsk(null);
                void commit(slot, "save");
              }}
            >
              Yes
            </button>
            <button
              type="button"
              className="mt-2 w-full rounded-full bg-black/40 py-2.5 text-sm ring-1 ring-white/30"
              onClick={() => setAsk(null)}
            >
              No
            </button>
          </div>
        </div>
      ) : null}
    </Vault>
  );
}
