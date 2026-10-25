//#region \0tanstack-start-manifest:v
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/login",
			"/api/auth/$"
		],
		preloads: ["/assets/index-BitDiX6g.js"],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-BitDiX6g.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: ["/assets/routes-CLf85Q8G.js", "/assets/enter-account-H8QRq0lA.js"]
	},
	"/login": {
		filePath: "/workspace/src/routes/login.tsx",
		children: void 0,
		preloads: ["/assets/login-CS_eHvZ_.js", "/assets/enter-account-H8QRq0lA.js"]
	}
} });
//#endregion
export { tsrStartManifest };
