//#region \0%23tanstack-start-server-fn-resolver
var manifest = {
	"1445f67a262e0386f0710829442e6f430f81019271d4ed5f642095a81ef07897": {
		functionName: "writeSave_createServerFn_handler",
		importer: () => import("./saves-Bf6W7-EY.js")
	},
	"67b565ad12efe9bf6f021b24867233c53d1afa89e55353c46acc2775f056b209": {
		functionName: "listSaves_createServerFn_handler",
		importer: () => import("./saves-Bf6W7-EY.js")
	},
	"dc1da98a49280c165667c25bf811580908e3e87115affce1610d4e50ad62359e": {
		functionName: "readSave_createServerFn_handler",
		importer: () => import("./saves-Bf6W7-EY.js")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
