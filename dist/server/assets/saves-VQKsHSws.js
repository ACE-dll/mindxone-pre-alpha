import { n as createServerFn, p as TSS_SERVER_FUNCTION } from "./createMiddleware-B5AsAWfi.js";
import { r as getSql } from "./db-Btwx8MMd.js";
import { t as authMiddleware } from "./middleware-cRPPxcgg.js";
//#region node_modules/@tanstack/start-server-core/dist/esm/createServerRpc.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
//#endregion
//#region src/game/saves.ts?tss-serverfn-split
var SLOTS = [
	0,
	1,
	2
];
var listSaves_createServerFn_handler = createServerRpc({
	id: "67b565ad12efe9bf6f021b24867233c53d1afa89e55353c46acc2775f056b209",
	name: "listSaves",
	filename: "src/game/saves.ts"
}, (opts) => listSaves.__executeServer(opts));
var listSaves = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listSaves_createServerFn_handler, async ({ context }) => {
	const rows = await (await getSql())`
      select slot, label, updated_at from saves where user_id = ${context.userId}
    `;
	const bySlot = new Map(rows.map((row) => [row.slot, row]));
	return SLOTS.map((slot) => {
		const row = bySlot.get(slot);
		return {
			slot,
			label: row?.label ?? "",
			updatedAt: row ? String(row.updated_at) : null
		};
	});
});
var writeSave_createServerFn_handler = createServerRpc({
	id: "1445f67a262e0386f0710829442e6f430f81019271d4ed5f642095a81ef07897",
	name: "writeSave",
	filename: "src/game/saves.ts"
}, (opts) => writeSave.__executeServer(opts));
var writeSave = createServerFn({ method: "POST" }).validator((input) => {
	const slot = Number(input?.slot);
	const label = String(input?.label ?? "").slice(0, 80);
	const payload = String(input?.payload ?? "");
	if (!SLOTS.includes(slot)) throw new Error("bad slot");
	if (payload.length < 2 || payload.length > 15e5) throw new Error("bad save");
	return {
		slot,
		label,
		payload
	};
}).middleware([authMiddleware]).handler(writeSave_createServerFn_handler, async ({ context, data }) => {
	await (await getSql())`
      insert into saves (user_id, slot, label, payload, updated_at)
      values (${context.userId}, ${data.slot}, ${data.label}, ${data.payload}, now())
      on conflict (user_id, slot)
      do update set label = ${data.label}, payload = ${data.payload}, updated_at = now()
    `;
	return { ok: true };
});
var readSave_createServerFn_handler = createServerRpc({
	id: "dc1da98a49280c165667c25bf811580908e3e87115affce1610d4e50ad62359e",
	name: "readSave",
	filename: "src/game/saves.ts"
}, (opts) => readSave.__executeServer(opts));
var readSave = createServerFn({ method: "POST" }).validator((slot) => {
	const n = Number(slot);
	if (!SLOTS.includes(n)) throw new Error("bad slot");
	return n;
}).middleware([authMiddleware]).handler(readSave_createServerFn_handler, async ({ context, data }) => {
	return (await (await getSql())`
      select payload from saves where user_id = ${context.userId} and slot = ${data}
    `)[0]?.payload ?? null;
});
//#endregion
export { listSaves_createServerFn_handler, readSave_createServerFn_handler, writeSave_createServerFn_handler };

//# sourceMappingURL=saves-VQKsHSws.js.map