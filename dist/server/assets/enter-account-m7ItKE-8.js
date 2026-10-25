import { t as authClient } from "./client-Cb0S1Eu3.js";
//#region src/lib/enter-account.ts
async function enterAccount(email, password, create) {
	const address = email.trim().toLowerCase();
	if (!address.includes("@") || password.length < 8) throw new Error("Use an email and a password of at least 8 characters.");
	const path = create ? "/api/auth/sign-up/email" : "/api/auth/sign-in/email";
	const body = create ? {
		email: address,
		password,
		name: address.split("@")[0] || "Pilot"
	} : {
		email: address,
		password
	};
	const res = await fetch(path, {
		method: "POST",
		credentials: "include",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body)
	});
	const token = res.headers.get("set-auth-token");
	if (token) window.sessionStorage.setItem("grok-auth.bearer-token", token);
	if (!res.ok) {
		const data = await res.json().catch(() => null);
		throw new Error(data?.message || (create ? "Could not create that account" : "Email or password is wrong"));
	}
	await authClient.getSession();
	window.sessionStorage.setItem("astra-slots", "1");
}
//#endregion
export { enterAccount as t };

//# sourceMappingURL=enter-account-m7ItKE-8.js.map