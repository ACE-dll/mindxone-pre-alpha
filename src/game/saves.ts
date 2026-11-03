import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";

export type SaveSlot = {
  slot: number;
  label: string;
  updatedAt: string | null;
  med: number;
};

const SLOTS = [0, 1, 2];

export const listSaves = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<SaveSlot[]> => {
    const sql = await getSql();
    const rows = await sql<{ slot: number; label: string; updated_at: string; med: number }>`
      select slot, label, updated_at,
        coalesce(
          nullif(substring(payload from '"sanctMed"[[:space:]]*:[[:space:]]*([0-9]+(\\.[0-9]+)?)'), '')::double precision,
          0
        ) as med
      from saves where user_id = ${context.userId}
    `;
    const bySlot = new Map(rows.map((row) => [row.slot, row]));
    return SLOTS.map((slot) => {
      const row = bySlot.get(slot);
      return {
        slot,
        label: row?.label ?? "",
        updatedAt: row ? String(row.updated_at) : null,
        med: row ? Math.max(0, Math.round(Number(row.med) || 0)) : 0,
      };
    });
  });

export const writeSave = createServerFn({ method: "POST" })
  .validator((input: { slot: number; label: string; payload: string }) => {
    const slot = Number(input?.slot);
    const label = String(input?.label ?? "").slice(0, 80);
    const payload = String(input?.payload ?? "");
    if (!SLOTS.includes(slot)) throw new Error("bad slot");
    if (payload.length < 2 || payload.length > 1_500_000) throw new Error("bad save");
    return { slot, label, payload };
  })
  .middleware([authMiddleware])
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    await sql`
      insert into saves (user_id, slot, label, payload, updated_at)
      values (${context.userId}, ${data.slot}, ${data.label}, ${data.payload}, now())
      on conflict (user_id, slot)
      do update set label = ${data.label}, payload = ${data.payload}, updated_at = now()
    `;
    return { ok: true };
  });

export const readSave = createServerFn({ method: "POST" })
  .validator((slot: number) => {
    const n = Number(slot);
    if (!SLOTS.includes(n)) throw new Error("bad slot");
    return n;
  })
  .middleware([authMiddleware])
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const rows = await sql<{ payload: string }>`
      select payload from saves where user_id = ${context.userId} and slot = ${data}
    `;
    return rows[0]?.payload ?? null;
  });
