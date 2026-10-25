import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { t as require_react } from "./react-BDhxiwV5.js";
import { t as require_jsx_runtime } from "./jsx-runtime-jFalHeq5.js";
import { t as useNavigate } from "./useNavigate-C3de7D2A.js";
import { t as enterAccount } from "./enter-account-m7ItKE-8.js";
//#region src/routes/login.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(create) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-black p-6 text-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-cover bg-center p-6",
			style: { backgroundImage: "url(/ui/vault.jpg)" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "inline-flex h-6 items-center",
				"aria-label": "MindXOne",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/ui/logo.png?v=1",
					alt: "",
					className: "h-full w-auto"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					submit(false);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						required: true,
						autoComplete: "email",
						placeholder: "Email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						className: "w-full rounded-full bg-black/60 px-4 py-2 text-sm outline-none ring-1 ring-[#e8c56a]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						required: true,
						minLength: 8,
						autoComplete: "current-password",
						placeholder: "Password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						className: "w-full rounded-full bg-black/60 px-4 py-2 text-sm outline-none ring-1 ring-[#e8c56a]"
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#ffb089]",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "w-full rounded-full bg-cover bg-center py-2.5 text-sm text-[#fff6e4] ring-1 ring-[#e8c56a] disabled:opacity-40",
						style: { backgroundImage: "url(/ui/medallion.jpg)" },
						children: "Sign in"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						className: "w-full rounded-full bg-black/40 py-2 text-sm ring-1 ring-white/30",
						onClick: () => void submit(true),
						children: "Create account"
					})
				]
			})]
		})
	});
}
//#endregion
export { Login as component };

//# sourceMappingURL=login-BW2GvDAT.js.map