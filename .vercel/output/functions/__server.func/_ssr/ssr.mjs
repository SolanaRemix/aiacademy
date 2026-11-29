import { r as __exportAll$1 } from "../_runtime.mjs";
import { B as _getRenderedMatches, F as getScriptPreloadAttrs, G as isDangerousProtocol, H as invariant, I as getStylesheetHref, J as isRedirect, K as isPromise, L as resolveManifestAssetLink, M as toCrossJSONStream, Q as require_react, R as resolveManifestCssLink, T as require_jsx_runtime, V as executeRewriteInput, X as rootRouteId, Y as parseRedirect, Z as isNotFound, a as disposeSsrResponse, c as replaceSsrResponse, h as RouterProvider, i as defineHandlerCallback, j as toCrossJSONAsync, k as fromJSON, l as stripSsrResponseBody, o as isSsrResponse, r as bindSsrResponseToRequest, s as normalizeSsrResponse, t as renderRouterToStream, z as waitForReason } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as createServerHistory } from "../_libs/tanstack__history.mjs";
import { a as defaultSerovalDeserializerPlugins, i as createRawStreamRPCPlugin, n as attachRouterServerSsrUtils, o as makeSerovalPlugin, r as getNormalizedURL, s as createSerializationAdapter, t as mergeHeaders } from "../_libs/@tanstack/router-core+[...].mjs";
import { n as setCookie, r as toResponse, t as H3Event } from "../_libs/h3-v2+rou3.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
//#region node_modules/.nitro/vite/services/ssr/assets/rolldown-runtime-D7D4PA-g.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll$1({
	a: () => getServerFnById,
	createServerEntry: () => createServerEntry,
	default: () => server_default,
	i: () => TSS_SERVER_FUNCTION,
	n: () => createMiddleware,
	o: () => getRequest,
	r: () => createServerFn,
	t: () => server_exports
});
require_react();
var import_jsx_runtime = require_jsx_runtime();
function StartServer(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouterProvider, { router: props.router });
}
var defaultStreamHandler = defineHandlerCallback(({ request, router, responseHeaders }) => renderRouterToStream({
	request,
	router,
	responseHeaders,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartServer, { router })
}));
var GLOBAL_EVENT_STORAGE_KEY = Symbol.for("tanstack-start:event-storage");
var globalObj$1 = globalThis;
if (!globalObj$1[GLOBAL_EVENT_STORAGE_KEY]) globalObj$1[GLOBAL_EVENT_STORAGE_KEY] = new AsyncLocalStorage();
var eventStorage = globalObj$1[GLOBAL_EVENT_STORAGE_KEY];
function isPromiseLike(value) {
	return (typeof value === "object" || typeof value === "function") && value !== null && typeof value.then === "function";
}
function getSetCookieValues(headers) {
	const headersWithSetCookie = headers;
	if (typeof headersWithSetCookie.getSetCookie === "function") return headersWithSetCookie.getSetCookie();
	const value = headers.get("set-cookie");
	return value ? [value] : [];
}
function mergeEventResponseHeaders(response, event) {
	if (response.ok) return;
	const eventSetCookies = getSetCookieValues(event.res.headers);
	if (eventSetCookies.length === 0) return;
	const responseSetCookies = getSetCookieValues(response.headers);
	response.headers.delete("set-cookie");
	for (const cookie of responseSetCookies) response.headers.append("set-cookie", cookie);
	for (const cookie of eventSetCookies) response.headers.append("set-cookie", cookie);
}
function finalizeResponse(value, event) {
	const response = ensureResponse(value);
	mergeEventResponseHeaders(response, event);
	return response;
}
function finalizeMaybeResponse(value, event) {
	if (isPromiseLike(value)) return Promise.resolve(value).then((resolved) => finalizeResponse(resolved, event), (error) => finalizeResponse(handleResponseError(error), event));
	return finalizeResponse(value, event);
}
function ensureResponse(value) {
	if (value instanceof Response) return value;
	return new Response("Internal Server Error", { status: 500 });
}
function handleResponseError(error) {
	if (error instanceof Response) return error;
	if (error instanceof Error) throw error;
	return new Response("Internal Server Error", { status: 500 });
}
function requestHandler(handler) {
	return (request, requestOpts) => {
		let h3Event;
		try {
			h3Event = new H3Event(request);
		} catch (error) {
			if (error instanceof URIError) return new Response(null, {
				status: 400,
				statusText: "Bad Request"
			});
			throw error;
		}
		let response;
		try {
			response = eventStorage.run({ h3Event }, () => handler(request, requestOpts));
		} catch (error) {
			response = handleResponseError(error);
		}
		return toResponse(finalizeMaybeResponse(response, h3Event), h3Event);
	};
}
function getH3Event() {
	const event = eventStorage.getStore();
	if (!event) throw new Error(`No StartEvent found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
	return event.h3Event;
}
function getRequest() {
	return getH3Event().req;
}
/**
* Set a cookie value by name.
* @param name Name of the cookie to set
* @param value Value of the cookie to set
* @param options {CookieSerializeOptions} Options for serializing the cookie
* ```ts
* setCookie('Authorization', '1234567')
* ```
*/
function setCookie$1(name, value, options) {
	setCookie(getH3Event(), name, value, options);
}
function getResponse() {
	return getH3Event().res;
}
var HEADERS = { TSS_SHELL: "X-TSS_SHELL" };
/**
* @description Returns the router manifest data that should be sent to the client.
* This includes only the assets and preloads for the current route and any
* special assets that are needed for the client. It does not include relationships
* between routes or any other data that is not needed for the client.
*
* @param matchedRoutes - In dev mode, the matched routes are used to build
* the dev styles URL for route-scoped CSS collection.
*/
async function getStartManifest(matchedRoutes) {
	const { tsrStartManifest } = await import("../_tanstack-start-manifest_v-BFw05Vr8.mjs");
	const startManifest = tsrStartManifest();
	let routes = startManifest.routes;
	routes[rootRouteId];
	const manifestRoutes = {};
	for (const k in routes) {
		const v = routes[k];
		const result = {};
		if (v.preloads && v.preloads.length > 0) result.preloads = v.preloads;
		if (v.scripts && v.scripts.length > 0) result.scripts = v.scripts;
		if (v.css?.length) result.css = v.css;
		if (result.preloads || result.scripts || result.css) manifestRoutes[k] = result;
	}
	return {
		...startManifest.scriptFormat ? { scriptFormat: startManifest.scriptFormat } : {},
		...startManifest.inlineCss ? { inlineCss: startManifest.inlineCss } : {},
		routes: manifestRoutes
	};
}
var manifest = {
	"013e6d59b408e4299a928c80f27f05c8facbec637e1bb1c2148025e94c64f002": {
		functionName: "runComparison_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"01996d1477540c5c982c56c3538cb0c2feea4e73cbc67a9da2caa1bbf26ff6fd": {
		functionName: "hideActivityEvent_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"049bf32c89c6056f2c7c81e2ea0c7757b1d1dea4935c25868d984443a043939c": {
		functionName: "saveSaasFile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"04bff0fb3e3c9b0b2e2befea54c0971451441b27776e6d6e0587a4faeecfc823": {
		functionName: "getAdminCourse_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"063b09a76ce7c67d5622acb9f3cd22392bb3c9fc18bc61e82aa19a24ce308194": {
		functionName: "getEvaluationDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"07d462ae9e55d33de54b75607ccbf5a4ab21a429f34f4216e78d7c7686edbe3d": {
		functionName: "getProjects_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"08147f7a3d639e5f11a3950794a98e02778cb8034ad3c4b2b3d484d10d311057": {
		functionName: "getCommunity_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"089ba7dd36028f9e5e5a3937a0f0a29730065db4f9b9b99aa22bec0a33bd0597": {
		functionName: "requestSaasDeploy_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"0ab9b221904e2d3c17d608d9bfe2525fcb1b150603d3fdbe0762309698d98708": {
		functionName: "getPublicPortfolio_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"0ee417207909626afe7173d84972d0921a12d39bc80321aad533163a160a1ced": {
		functionName: "getModels_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1264e512cb55460a49a41fda7113d57861c646b2a08e67dbdfb0540dce6bfcea": {
		functionName: "requestSaasCheckout_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1af56acc8a40e1e56d991a6eefcc361cc639b7958faad61c3fe414c65d7dd924": {
		functionName: "getPlans_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1d566ce810e1bd8f3c742540c205bac6a783c5784310495806c406343014d516": {
		functionName: "getChallenge_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1dc6415281b7e6ae2b003b951acb4feeb805e4bc1348b5f8c3f07909f19c60e0": {
		functionName: "getModelOps_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1e529df549d7a919f8c9dd6af750b8f35b2f883699e126fed7362effe657cd06": {
		functionName: "getLearning_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1f14283960413860fff908b46817b51e35fe8ebe3a14986dfb2dd67a84556102": {
		functionName: "finishExam_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1f9b9066d8e616aa55567ee95f9be4f0c613ffcac6510eb4b5c974d377bd2fab": {
		functionName: "uninstallVisualCopy_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"1fe186e405d28fc82ffa9d6083d19be624cb2ef5db295a0b8caac26436f31065": {
		functionName: "getAgentDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"21aa3cbbd462c1f50b419d7e7a22b855c08d5d11c58f5bf38ca37439ef3676c9": {
		functionName: "submitTrainingJob_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"225d2bf5d20803d6285b89250c1964525baa618d102c1b6ad2de0a93904f4118": {
		functionName: "getComparisons_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"238095d07ec5018f80c28662f5bc03cd9940895c57f1259c10cd3d8dafa38670": {
		functionName: "saveSaasPlan_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"2553afd3b17f4e5ecafb01e4d7326574134f9c0123ea18c91eb7e5e983a9297d": {
		functionName: "publishWork_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"28c11f04f7af23c5cc75e0b745cfa02f36e84d468ac514f60fd8e820490ff2ca": {
		functionName: "reviewLessonCard_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"2ce423094c738b666a9fc8812e3f9295f71146a2bce8384ec4c4fb33f2455afb": {
		functionName: "restoreSaasProject_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"2ed3ad53484d23b71e3f9a7549f7b45dfea308c2b3cdbf55d7df9363d7533c91": {
		functionName: "getVisualDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"31159a4b6ab28e6f45502a1233d66437e5a571e8f079c2f17296cad07ba4b5e3": {
		functionName: "exportDatasetFile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"31beb016b85e875c210f84940b8b498c2dfee4d5a4b05fc86e9c3ed83125fa86": {
		functionName: "getAchievements_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"363f8083d1bf56e8dd231afe2163de8f3d03148f14af84b386f88150b5080c06": {
		functionName: "getAdminUsers_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"36673f3932430e1e55587ec4e676d6feb9e655fa5e4216e49748dec3e27d9960": {
		functionName: "saveHumanScore_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"378672d2d241e23ed21094a02906b41e8ea1082875869fae607906a681ffff9c": {
		functionName: "commentVisualNode_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"381a361a1406afd5e21988641174ea5e5e6bde10d81bd56faee03ad9a8311135": {
		functionName: "commentActivity_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"38af9216b2e46d99cecd5d39d5714e87a9296570f6ec6a2760a413f1b77ef5a3": {
		functionName: "getEngineeringHome_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3acfb65e1ac85d3e0dd5b533e7ae4349fe568e6b7575b9b957e392ec9ced1980": {
		functionName: "getCatalog_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3af5bf081c7540c63c23c371b867704592dbffa4113f50ebcefc8ae75d481426": {
		functionName: "retryTrainingJob_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3b6d16f010521fe97a234410e0fc353a6b287f4bdcf945612822ed5ec8db7914": {
		functionName: "submitLessonCheck_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3c83923621f96b6e4a4ccc499459ac4548d28774fc4ccf69b514123953591d74": {
		functionName: "getCertificates_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3d6c390d4ddac25c68a6b588627393b902a8fe246ca96743dbf28d70f94df4fe": {
		functionName: "openExam_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3e124bb00382a79505848177f141c75b55c880d28f090f48822cb0fd857f9f25": {
		functionName: "previewMarketListing_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3f0dbaeb18046057dbf10db02cae3f23996b95545c4a7fa1e5ff517b423caf4c": {
		functionName: "compareVisualVersions_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"3feb3fa8f599db2aa1065759d916073d4bf13cfa1e709f508789549d1f793e81": {
		functionName: "revealLessonCard_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"412d975c4e27dc1b0db2ba5debed3d7d28080d885a3dbbe068fb9cd86938f021": {
		functionName: "cancelTrainingJob_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"426b48ea260c5ff9f8f713b42193841111f430ea60a44c8ba8fcff3784bc1152": {
		functionName: "syncSource_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"42fa21fb65880796d08d34380f5cd51ddd27b2804c203f7db8d047288766b2fd": {
		functionName: "getExams_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"4368538a2b14309e4993ab806d22bc945f38c0de06e8e2b10614055ba4bbc86b": {
		functionName: "moderatePost_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"445098966158d44dd15db5b600d7d97a4c27e09f16d72a5eb388f68b386b34d1": {
		functionName: "getSandbox_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"44552b6b5b17d51b15a5e596e49cc21c01383769f9909705834f91a34df69092": {
		functionName: "sendSaasChat_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"45a634d9322d4796ec3c659e4f043869c016e178f419d3b472c910750315588a": {
		functionName: "getCourse_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"4695ab4998ddddcc97b1861d43557e172841f84d592e8e42498f218390379f38": {
		functionName: "haltSandbox_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"46fe6f2a723c5c56793066fda20e35ea481ae3601f21ff09d7aeb38c5bb8b20d": {
		functionName: "getAdminCourses_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"48adeed0a5f293bed7f5b20c56c2ebf1763b8ad3a15c51cae997aa670e41f339": {
		functionName: "compareBaseModel_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"4a5b920d5fd9f63b628865d298c777144452da80d6c2544373e345f65a5f2753": {
		functionName: "getWorkflow_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"4ee4cbcdf7167ec2dfd64a1dcd748d651723fe6ec10ca904e770a17901f3634b": {
		functionName: "getTrainingJob_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"51a0d53b6e04f22ae0d93ed09d9236f0ab62d172c1edd55f584347e678aab40a": {
		functionName: "getSaasOps_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"53bfd5b07acdfb9ef5bfa7f88e54b04a1406f6d6d7fcd3ded0ec53020364f7ec": {
		functionName: "getStudio_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"56cfebcea9611c72d7b136c9226985c11f9cb9f2f0ec8776433456cfa08ab221": {
		functionName: "approveWorkflowNode_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"57d57e4e97a672c75e2234e6b378fdfd89b984ad2ff30941fe430c716bceb8a3": {
		functionName: "saveAgentConfig_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"59f206ca35558d008745137bde5804005e2497b81fb8b8bca54556ca2d162515": {
		functionName: "copyTemplate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5a0fcfd7b55ee33424c02c3ad67bdb7428d836673b09b853120967078fd29a80": {
		functionName: "getSchool_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5bf7d97da3bcd4e533090d9f4ee3fe08c0d20b7c566bdb0d64a2744c4f86b2d2": {
		functionName: "askCoach_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5c0afc2b4ddcde41ba8244ed4b47054863730c21833114b19d371ed0711dd59a": {
		functionName: "saveDatasetRecord_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5caea561b92c1816ed4d5246ae98612b1b4e3a15a60d2297af96206768a2fd84": {
		functionName: "enrollCourse_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5cddc5043d3a9ed736e46dcbb7e5da0084d701d7488bd014fcc2d0edbbb00cf7": {
		functionName: "stopVisualRun_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5d90a06e9753e90c689c362fbd1438e748662741f634d63de2c69a90f48101d8": {
		functionName: "getLesson_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"5e2a477715ed317ec03fde7c5c140e0015e014bbd08e3f42960ffc09c6a813f7": {
		functionName: "getDatasetRecord_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6074e3da41b7a03e7fb9c57b5be73e08ceacee00cefd18434d98d105dbb04cc0": {
		functionName: "pingProvider_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"62737c9f52026535404374d67355c3bd16cbfd650929a4693ef2438fccce30ea": {
		functionName: "getAdminEngineering_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"63024c25bea4ed95d1cf78c68fe86cd8638ce4e445731b301af94aa045391464": {
		functionName: "becomeFounder_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"63e05f0e0335f8921f2da96a85400e0a0e3ee40e79964816a4718bdc8244cda3": {
		functionName: "saveSaasIdea_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"641050c2e3ffe49ecda852ca092e8e8a2bae840f4864d1e671dd73b10d382c0c": {
		functionName: "runDueVisual_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6aab9314e7b849dcf806df4c7679bd9b8dfa1a08335c028fe756d90bde461e01": {
		functionName: "saveCareerProfile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6caa41feb3713ec0dd9d30babb8659ada24490729efb041e5c6235cdd3d5aa3e": {
		functionName: "getSkillPaper_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6cad05598f7f2504e2202aec31f87aff01bec72cbd7d0c5d38eba0efebcdd410": {
		functionName: "saveSaasLaunch_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6edbeab03bea1e9ab4bddffe267fd990dae67d013d565afd626c737146c79c7e": {
		functionName: "getSaasDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"6f5428baee107f41101e80b581168b14f81d69f7f2f71c9cfebdb2e8232b749f": {
		functionName: "getMySocial_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"701cfc9285c8df1fecbe32513cf2461fd6438a4c29397dd1b9082e0c29dcca92": {
		functionName: "registerModelRecord_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"721327a60882cd9224ffb2b615c11141c85ba20abaaef7c61476278526d1b2fb": {
		functionName: "decideSubmission_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"721fbcbb594ad06fe7c53725a61e5b0c41b5c528b631d0296c1ffb33b2124697": {
		functionName: "flagPost_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7224079be83ac215741ba2727f4cf35778213404947cddbd59b3b126e714caa3": {
		functionName: "reportStudent_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"72b03173deba2b26f5cc8002dca231bea555795524f13e11e538b09ef258c719": {
		functionName: "deleteDatasetRecord_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"73585e7bd668937300f5ec7dc603d22af0df410de267ec462ec4bbd289ece022": {
		functionName: "reviewMarketListing_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"735c1bef562cb3e4a7b3ca64608b2464623ea576a059597f70908d2529fcde2b": {
		functionName: "saveKnowledgeCollection_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"745887d0630ab6976b76fb58cc422c16bec26b91fc044c59d6282a7d1c1f6c2e": {
		functionName: "getAdminHome_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"762a22a3784b179aa53fce018d61ef7709c5abc21ee4377e30fa7df82948aac7": {
		functionName: "saveVisualGraph_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7aec587c98718fba1228fe038bc51c43fdc2b8d330bcd357f507f8fdf21584af": {
		functionName: "runVisualGraph_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7ba2bb17432f8f2d16c85e565dcd2be0aecf55ea24a0f67daa65c4c01f97fc95": {
		functionName: "getPassportDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7c0b5fe5ff75fa912f55e2a873da71b940218e8ba237803c2b04b9235303c9bd": {
		functionName: "saveCourse_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7c983be5265056b57a6ea341e44e8b85bad1b757f8bda2a9634391fdbe8cf8de": {
		functionName: "getSaasAnalytics_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7cb5aaac96c0e184781a074c0159cb61c4085a4c565cf1628814cde213f87f19": {
		functionName: "getReviewQueue_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7df376f4a792d3fa1f78b906045d92e9d24e11e2028995b2335becec5685dc45": {
		functionName: "downloadCertificate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7e72de6f9727e3e1e631c4a75f93ea236cb3234808bcf8df880ab27afa216916": {
		functionName: "savePanelScore_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"7fbf75bf47c00b4d131d87e5e715bdad0fe5c4d754d58a3084abd5c0caf82ac8": {
		functionName: "getTrainingDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"804fdc29dab33ca958384cacf3808a4116202cb5ee84c229e2516c9c72388c47": {
		functionName: "removeSnippet_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"81d6b43e145b3c56a78b7eebce335f4a730ba6307c6af42bf088561a23e4553a": {
		functionName: "getAgent_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"86d8219efc3670e9afffd7beed8baf7c7ca539c3590ad5cd0a0fe9a6600d5875": {
		functionName: "openSnippet_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"87b21f18ebbf7759b414de967e282630fe49012b74699059b6a4f36ec81b7ad9": {
		functionName: "getPassport_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"88d6191d8bdcacd26ccda9c3d6c7a2514eed080eb6bec0ac5962abc3c62d6881": {
		functionName: "getHome_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"8b388d3a707c41519fd7a96ffdba4e5398e74ae00cad8fe6ea5a40910f338ecd": {
		functionName: "saveWorkflowGraph_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"8ce4a0a3798059bbde2fd8b5328ab40e2084844409b0e865da9607e1c3b1633c": {
		functionName: "getCertificateAdmin_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"8cfdaadd376971da62d44b19816152acfc5d9d46b018c33db7e2bb6bf62ecfbf": {
		functionName: "saveXpPolicy_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"8f71a02bba09e1c74bac9915038d4f43157ab72a695f415d43442161877ed404": {
		functionName: "decideCertificate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"90b15f74774a95f877889475efd6411e744e84b380cf0bc6b39919ace283a9ee": {
		functionName: "getSaasHome_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"910d0f48cb914276aca37b3702e897b5dfa92257216190a7a3b43a96ce6b0670": {
		functionName: "restoreVisualVersion_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"921533a2f14df59373abff5c725664494059cd79c5b941c5d6e05d531a770be1": {
		functionName: "startTeam_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"94832943fef0d57e60a2757a242e8647f7f0417724d636870eb32e402b00f47a": {
		functionName: "requestCertificate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"94afa3bb31f72ff9eb8e71c31017dd56973c80d974800f4a2a3412775ffcac6e": {
		functionName: "runAgentTest_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"94ea10d92276c81ae3a9bfb859fb21b3a098a27a51cd08d35a3a2f6e0e489441": {
		functionName: "saveLesson_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"9648312921dcb371c964e8abd3f8f44eb5c728d049f428a6b932a5f73fb43270": {
		functionName: "copySnippet_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"975628868ac63862730cedc84fa1cca6da9e8ad4e223083db66a8311114052f5": {
		functionName: "getUpdates_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"9771c980975a4f96c26b460588d1dec15e2bcb319f986008753ea2fb86357c0c": {
		functionName: "inviteVisualMember_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"9996ec5c8170309f60c3cfad9069066b35b63f0853c835ef3431cb6775c84659": {
		functionName: "getAudit_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"9b83f3377ddaffe64cc525d4295e992112652eb354dc069ef58ced9aea859016": {
		functionName: "saveSaasDomain_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"a306b9a21928e0822100f32311adaedf7f53e1e2cf20662b5fbbe7ab438e696b": {
		functionName: "getPassportOps_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"a4f0c3e2b6e2f546dd9f2d5dd01b2db07aa72458d467e9f66516344ae074a5a7": {
		functionName: "foundOrg_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"a68f15f10ffc8ad4fa0c9936be71212f36123f7b7c51c9f8f39f1d8c615a197c": {
		functionName: "lookupCertificate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"a8250862d0abfcc0ab2160182f02858132dc6af178c0cf53f15834c7b6e6f422": {
		functionName: "copyAgent_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"aab1e87d71db317fee5d7888370173e35c934714c7e5fdbad4ee3d494f27ebe5": {
		functionName: "getGamificationAdmin_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"aabc3e0d3d226d056b2088d26fb39dd187ab7ff11148b3ccf1631cd238d603d0": {
		functionName: "reportActivityEvent_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"abbf5aa840a448b6c01515916fc641773930c657a4cb0e12ebc212c59575aef2": {
		functionName: "runWorkflowGraph_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ac264f9c5ec9ecc145fd651481d52e5ec333f60ba7a166a68bc1d593f2c16bcb": {
		functionName: "grantXp_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ae62b28bfd8692716d67eedd1d40499f58cf2ec90d4ec58d07ca90802d333fd1": {
		functionName: "getLeaderboard_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b0adee3af82c02b8c0a93875529a123264b68cd52228063e79f8de7d9fc936b4": {
		functionName: "getHostingDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b553179c87a0f815bfa436766a1e057ed3b5ea72ad6256652c0ec4d39b4bb0bc": {
		functionName: "saveCodeSnippet_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b556fcb861c46cb6d2c747624288a1e08f6a94fc1b82df839fb71b852cfdb471": {
		functionName: "probeSaasIsolation_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b59ad609ba589a8e4325b26d984a8847d6a40f05f332e9c1c10fd331a17a1983": {
		functionName: "readNotification_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b7a15b2dbfdf14d8fdd0eab5a425849cfa7fdd619333dc5308c0570236588a8a": {
		functionName: "saveSocialProfile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b7d9d35f9418def528f7efeec264832bd623a727f1a2f3f87c18bd548d192865": {
		functionName: "submitSkillCheck_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"b848d613605af707272350c595f0d8d744eab49a7b08f5c51d58681ef2104820": {
		functionName: "publishMarketListing_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"bbc4afb27aee3e0f77f8e4590bf2ed66ce7a86196767c2de1e82104ecf4f8c4e": {
		functionName: "saveKnowledgeDocument_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"bc33d78de5af2f4b7e8715cb60fedab83efa2b5c3897b9c705915cbf40f14639": {
		functionName: "proposeCurriculumUpdate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"be2666d1c9e5f076b6e283b9e09668368941ecd1955f959c014b4ad3e0b18fbc": {
		functionName: "sendChallenge_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"befbb6e031ed0b6a933083e6fb4c652c319bc539f10fba3680ec4af2bcdfa9fd": {
		functionName: "saveTuningPlan_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"bf3214be3d7a1d23a15e69bd71ebf71a739a6540ccbeb5f36fe7ca62443d0e09": {
		functionName: "getBattle_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c10d0e29406a9b2b5a2ee3b03f86f124572cbc2f7c37ffae4471391f761b92ca": {
		functionName: "testSaasIntegration_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c119b9121ad231e8d00db97b2cc54aca3f05d97dc84e5f165f3d89029f815fed": {
		functionName: "confirmPlanOrder_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c11f2d83ccea6fbca4e7737fc27ba06d7c6249368597d8dcf4fb8b4a8ec2ec22": {
		functionName: "requestHost_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c15cc5ee4319f07ccc0a00468eed3aa330f86966ea15d73f0c50320ec48a53dc": {
		functionName: "getLab_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c1f535dc872e11751a7965df6df40406a51691bf8750718055d78af86f52a569": {
		functionName: "deployVisualWorkflow_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c3aac9c725ace1c169b3852f49e18955089d9840175ae5dcf4c5aa20d6857c40": {
		functionName: "storePrompt_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c3d42901b34922fd942f762b0aafcf1cf3d2fe8075036818593bf7d6d3a7503f": {
		functionName: "reactActivity_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c418af006655b3918d44e2081b3201a7815b68337773f05b6f4a81beab4049b2": {
		functionName: "getDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c4f82efc4688c7269902da96882b0f0a4b281c270541108ef60f39ba0d20ab30": {
		functionName: "getIntegrationBoard_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c6eda06a50521c4ceecbf4e9f5f84650c52b0fe24f891758279d715743f57010": {
		functionName: "getModelsHome_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"c780c931c92aa96c2804823b2256aac64a8b2c29b35a970fdf57f0d8bcdcef67": {
		functionName: "inviteSaasMember_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"cbbecd268e48119f70e630d7e124926f1045d36aa10436a9e3311b0c966692cb": {
		functionName: "saveVisualCase_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"cd28e91b9a90875f248711ffbc2a996fd62c561ea5bb3188d33691af6d060859": {
		functionName: "getWorkflowDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"cdfa04a2a3dd762ac8ca602fa4d709167aa74b72e35b9d72751c852cd6569114": {
		functionName: "decideUpdate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d14be5f84634a306271bbec226cd580c5fd23fc297f0a570b75bfe0609c5b42e": {
		functionName: "suggestSaasIdea_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d295e12ecccd36ec09725adafb2d6ac9e4aa81bc2b5910a70d84857dfa324098": {
		functionName: "blockAuthor_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d2e2e9536cd6d21b2df604cf3c5550b4f5b49a7ef69dc1a955f268463ae1ea45": {
		functionName: "rateMarketListing_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d4a17897999ff0f9f7eb2c131d0fa5cefa02c124b151eb2993dd06d0d1e2ab8f": {
		functionName: "installMarketListing_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d66ed881a674a545fa5e7cddf76fc5a4b3a61f46a16f2f817b29486ada50ff61": {
		functionName: "checkoutPlan_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d68d3d4addc6c27fe9e44014e49d46a16cc750a8bc8f7a3911977e08ea0b51e1": {
		functionName: "saveUserAccess_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d75845c97d2fec5bb09602bacb9d0865de670d073c7b6ae5652afbad146a7d6f": {
		functionName: "probeCustomModel_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d7cdefcc31ca213a2adc97efe7865e671c8298a7a6f6aa91e3aec7433c15ba90": {
		functionName: "decideBattle_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d8425ed8b1d0d48fc587310a87acd096252c5f3fed7e5ae088e7f7c1ce9b1a24": {
		functionName: "openSession_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"d9b64e652477fe90066181f4d8291bfc5aaac1871ed5549fd85b38fbcca821c0": {
		functionName: "getVisual_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"db1d21641e755243c0b5df14a39129f3fc1a887acbc014ee065a13cf30277ff7": {
		functionName: "snapshotSaasProject_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"dcd6f88195d97420a56ff0aac6f34d1c916b08bea81b068e537663ca95955707": {
		functionName: "addPost_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"dd0e82f12fc2c73eca54fd3860ea689a602f54681c0a0dc75e8b65ddec537766": {
		functionName: "sendBattle_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"dd61b24fed34e33399d6c036b1f41e299a7e264b9ce50d1d9ad57e1c1fc26b8b": {
		functionName: "getMarketplace_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"de31a7aa59d2fca4624ff383740f6c61b2f6949dadc16e12b39836e34fb27ea3": {
		functionName: "executePrompt_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"de95c26e219b88f1bd38ff1938ca8d6484a39d8201eedd82316ff3ff320127e7": {
		functionName: "tutorAsk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"df489e3f18085764ea516b2627dffbd4b0c1d847114c1360dd54650164870b86": {
		functionName: "getKnowledgeDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"e0ee3fc1cf375ca2bc8a415eaf26d79110b32b8423cea3c96cc75deb8961fc45": {
		functionName: "getDatasetDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"e25b4f63d9b036194f75a89e81db1a54ee189b11a9198cbc052404c6a6e0b400": {
		functionName: "saveAssessment_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"e8267eb1f96a60190ee4853fd2d01d77a433bd984115325025f3b6c3fc9a4369": {
		functionName: "removeKnowledge_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"e952de1e6193deb5ef0b4a541457b6f907293a75c5dc783fa2888b8b4c4ab2da": {
		functionName: "savePortfolioEntry_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ea5886abe724471d4f3b044c605ad0ef160a2acb6e336d339081fc407cb9f593": {
		functionName: "runSandbox_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ebf9c9a63c2f8c057c6f0b033612691878cd302863e75d37bfb4056b60cafc7b": {
		functionName: "exportSaasProject_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ed83d04ad4a5fdfb8bdec3e86811c5861e4523cc114fd880483d89acb14eca35": {
		functionName: "getTuningDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"eee64e5bd3a003b96569e2910724ae86b513e4f02f8d417dc2ca5454b5d392a4": {
		functionName: "scoreTemplate_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ef795bded780c5c05e2473ae02a3d011c6bf0abb7e4b9e5484e4bc41825f6b45": {
		functionName: "stopWorkflowRun_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ef97a860bf5fa9269066ccadd3e3ace7f6ad50a8ef04bae971aafddec83f2a3a": {
		functionName: "askKnowledgeCollection_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f08e1376a9ace4e21b5aaf0b4d31823acc73c9071113e244dbbe55719c8d616c": {
		functionName: "getNews_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f1270840cfd0e45ef8a349157469419699243223e3e6b321faa7b92387b3ba84": {
		functionName: "createSaasProject_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f18ed0d89a328cf7f28c7b73662af4b61fc01100bf600a5f2393ea5d83715690": {
		functionName: "getCustomModelDesk_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f1c7cb390eb2fbc66b15c736589b5e31b2e127b774195ac9af23cf7aef4638c1": {
		functionName: "reviewStudio_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f54b98f1c0b6e7d8d8a9e7d0ef5767d97ae2a8e7a27862d1d85fdad50bbd6901": {
		functionName: "getPublicProfile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"f63c5777aff4a8cddfd7d75b13916af28e2d1da05eaf14fa44f97f8f10bb9dc8": {
		functionName: "runPlayground_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"fcb4e40681de8d7178ea3427272fe9e36e694e7191ff2f201ca94ade80274c48": {
		functionName: "getSaasProject_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"fd394e9ecb7563a8f371f03c8d75a044975df183c0130200cf6cbb369caa86a8": {
		functionName: "addSaasSeat_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"fde8954c6d17156b4a1e56a8e61a253809f83aea0ce16fc0f96b0fe957038d76": {
		functionName: "saveProfile_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
	},
	"ff89763476101371296a4f07f7ea0289851c2383ecbd073cf496fa2e8d93c925": {
		functionName: "getActivity_createServerFn_handler",
		importer: () => import("./fns-D-8SdU25.mjs")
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
var TSS_FORMDATA_CONTEXT = "__TSS_CONTEXT";
var TSS_SERVER_FUNCTION = Symbol.for("TSS_SERVER_FUNCTION");
var TSS_SERVER_FUNCTION_FACTORY = Symbol.for("TSS_SERVER_FUNCTION_FACTORY");
var X_TSS_SERIALIZED = "x-tss-serialized";
var X_TSS_RAW_RESPONSE = "x-tss-raw";
/** Content-Type for multiplexed framed responses (RawStream support) */
var TSS_CONTENT_TYPE_FRAMED = "application/x-tss-framed";
/** Largest payload accepted by one framed-protocol record. */
var MAX_FRAME_PAYLOAD_SIZE = 16777216;
/** Largest number of raw streams accepted in one framed response. */
var MAX_FRAMED_STREAMS = 1024;
/** Full Content-Type header value with version parameter */
var TSS_CONTENT_TYPE_FRAMED_VERSIONED = `${TSS_CONTENT_TYPE_FRAMED}; v=1`;
var GLOBAL_STORAGE_KEY = Symbol.for("tanstack-start:start-storage-context");
var globalObj = globalThis;
if (!globalObj[GLOBAL_STORAGE_KEY]) globalObj[GLOBAL_STORAGE_KEY] = new AsyncLocalStorage();
var startStorage = globalObj[GLOBAL_STORAGE_KEY];
async function runWithStartContext(context, fn) {
	return startStorage.run(context, fn);
}
function getStartContext(opts) {
	const context = startStorage.getStore();
	if (!context && opts?.throwIfNotFound !== false) throw new Error(`No Start context found in AsyncLocalStorage. Make sure you are using the function within the server runtime.`);
	return context;
}
var getStartOptions = () => getStartContext().startOptions;
/** Start's serialization adapters followed by `routerPlugins`. */
function getSerovalPlugins(routerPlugins) {
	return [...(getStartOptions()?.serializationAdapters)?.map(makeSerovalPlugin) ?? [], ...routerPlugins];
}
/**
* Binary frame protocol for multiplexing JSON and raw streams over HTTP.
*
* Frame format: [type:1][streamId:4][length:4][payload:length]
* - type: 1 byte - frame type (JSON, CHUNK, END, ERROR)
* - streamId: 4 bytes big-endian uint32 - stream identifier
* - length: 4 bytes big-endian uint32 - payload length
* - payload: variable length bytes
*/
/** Cached TextEncoder for frame encoding */
var textEncoder$1 = new TextEncoder();
/** Shared empty payload for END frames - avoids allocation per call */
var EMPTY_PAYLOAD = /* @__PURE__ */ new Uint8Array(0);
var MAX_ERROR_MESSAGE_CODE_UNITS = 4096;
/**
* Encodes a single frame with header and payload.
*/
function encodeFrame(type, streamId, payload) {
	if (payload.byteLength > 16777216) throw new RangeError(`Frame payload exceeds ${MAX_FRAME_PAYLOAD_SIZE} bytes`);
	const frame = new Uint8Array(9 + payload.length);
	frame[0] = type;
	frame[1] = streamId >>> 24 & 255;
	frame[2] = streamId >>> 16 & 255;
	frame[3] = streamId >>> 8 & 255;
	frame[4] = streamId & 255;
	frame[5] = payload.length >>> 24 & 255;
	frame[6] = payload.length >>> 16 & 255;
	frame[7] = payload.length >>> 8 & 255;
	frame[8] = payload.length & 255;
	frame.set(payload, 9);
	return frame;
}
/** Encodes an error message payload, truncated to a bounded length. */
function encodeErrorPayload(error) {
	const originalMessage = error instanceof Error ? error.message : String(error ?? "Unknown error");
	const message = originalMessage.length > MAX_ERROR_MESSAGE_CODE_UNITS ? `${originalMessage.slice(0, MAX_ERROR_MESSAGE_CODE_UNITS)}…` : originalMessage;
	return textEncoder$1.encode(message);
}
/**
* Creates a multiplexed ReadableStream from serialized response records.
*
* A record's JSON frame is admitted before any raw stream referenced by that
* record starts. Raw streams from admitted records are pumped concurrently.
* The caller bounds the stream count before records reach this function.
*/
function createMultiplexedStream(recordStream, options = {}) {
	let controller;
	let stopped = false;
	let activePumps = 0;
	let wakeDemand;
	let admission;
	const readers = /* @__PURE__ */ new Set();
	const pendingRawStreams = /* @__PURE__ */ new Set();
	const abortOutput = () => errorOutput(options.signal?.reason);
	const wakeAdmission = () => {
		const wake = wakeDemand;
		wakeDemand = void 0;
		wake?.();
	};
	const cancelReader = (reader, reason) => {
		reader.cancel(reason).catch(() => {});
	};
	const cancelStream = (stream, reason) => {
		stream.cancel(reason).catch(() => {});
	};
	const stop = (reason) => {
		if (stopped) return false;
		stopped = [reason];
		options.signal?.removeEventListener("abort", abortOutput);
		wakeAdmission();
		for (const reader of readers) cancelReader(reader, reason);
		for (const stream of pendingRawStreams) cancelStream(stream, reason);
		pendingRawStreams.clear();
		return true;
	};
	const errorOutput = (error) => {
		if (!stop(error)) return;
		try {
			controller.error(error);
		} catch {}
	};
	const waitForDemand = async () => {
		while (!stopped && (controller.desiredSize ?? 0) <= 0) await new Promise((resolve) => {
			wakeDemand = resolve;
		});
		return !stopped;
	};
	const admitFrame = (type, streamId, payload) => {
		if (stopped) return false;
		if (!admission && (controller.desiredSize ?? 0) > 0) {
			controller.enqueue(encodeFrame(type, streamId, payload));
			return true;
		}
		const runAdmission = async () => {
			if (!await waitForDemand()) return false;
			controller.enqueue(encodeFrame(type, streamId, payload));
			return true;
		};
		const result = admission ? admission.then(runAdmission) : runAdmission();
		const clearAdmission = () => {
			if (admission === tail) admission = void 0;
		};
		const tail = result.then(clearAdmission, clearAdmission);
		admission = tail;
		return result;
	};
	const maybeClose = () => {
		if (activePumps !== 0 || !stop()) return;
		try {
			controller.close();
		} catch {}
	};
	const startPump = (pump) => {
		activePumps++;
		pump().then(() => {
			activePumps--;
			maybeClose();
		}, (error) => {
			activePumps--;
			errorOutput(error);
		});
	};
	async function pumpRawStream(streamId, stream) {
		const reader = stream.getReader();
		readers.add(reader);
		try {
			while (!stopped) {
				const { done, value } = await reader.read();
				if (stopped) return;
				if (done) {
					const frameAdmission = admitFrame(2, streamId, EMPTY_PAYLOAD);
					if (frameAdmission !== true) await frameAdmission;
					return;
				}
				if (!(value instanceof Uint8Array)) throw new TypeError("RawStream chunks must be Uint8Array");
				let offset = 0;
				do {
					const frameAdmission = admitFrame(1, streamId, value.byteLength <= 16777216 ? value : value.subarray(offset, offset + MAX_FRAME_PAYLOAD_SIZE));
					if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
					offset += MAX_FRAME_PAYLOAD_SIZE;
				} while (offset < value.byteLength);
			}
		} catch (error) {
			if (!stopped) {
				const frameAdmission = admitFrame(3, streamId, encodeErrorPayload(error));
				if (frameAdmission !== true) await frameAdmission;
			}
		} finally {
			readers.delete(reader);
			reader.releaseLock();
		}
	}
	async function pumpRecords() {
		const reader = recordStream.getReader();
		readers.add(reader);
		try {
			while (!stopped) {
				const { done, value } = await reader.read();
				if (stopped) {
					if (!done) for (const registration of value.rawStreams) cancelStream(registration.stream, stopped[0]);
					return;
				}
				if (done) return;
				for (const registration of value.rawStreams) pendingRawStreams.add(registration.stream);
				const frameAdmission = admitFrame(0, 0, value.json);
				if (frameAdmission !== true && (frameAdmission === false || !await frameAdmission)) return;
				for (const registration of value.rawStreams) {
					pendingRawStreams.delete(registration.stream);
					startPump(pumpRawStream.bind(void 0, registration.id, registration.stream));
				}
			}
		} catch (error) {
			if (!stopped) errorOutput(error);
		} finally {
			readers.delete(reader);
			reader.releaseLock();
		}
	}
	return new ReadableStream({
		start(ctrl) {
			controller = ctrl;
			if (options.signal?.aborted) {
				cancelStream(recordStream, options.signal.reason);
				errorOutput(options.signal.reason);
				return;
			}
			options.signal?.addEventListener("abort", abortOutput, { once: true });
			startPump(pumpRecords);
		},
		pull() {
			wakeAdmission();
		},
		cancel(reason) {
			if (stop(reason)) options.onCancel?.(reason);
		}
	});
}
function isSafeKey(key) {
	return key !== "__proto__" && key !== "constructor" && key !== "prototype";
}
/**
* Merge target and source into a new null-proto object, filtering dangerous keys.
*/
function safeObjectMerge(target, source) {
	const result = Object.create(null);
	if (target) {
		for (const key of Object.keys(target)) if (isSafeKey(key)) result[key] = target[key];
	}
	if (source && typeof source === "object") {
		for (const key of Object.keys(source)) if (isSafeKey(key)) result[key] = source[key];
	}
	return result;
}
/**
* Create a null-prototype object, optionally copying from source.
*/
function createNullProtoObject(source) {
	if (!source) return Object.create(null);
	const obj = Object.create(null);
	for (const key of Object.keys(source)) if (isSafeKey(key)) obj[key] = source[key];
	return obj;
}
var getStartContextServerOnly = getStartContext;
var createServerFn = (options, __opts) => {
	const resolvedOptions = __opts || options || {};
	if (typeof resolvedOptions.method === "undefined") resolvedOptions.method = "GET";
	const setValidator = (validator) => {
		return createServerFn(void 0, {
			...resolvedOptions,
			validator,
			inputValidator: validator
		});
	};
	const res = {
		options: resolvedOptions,
		middleware: (middleware) => {
			const newMiddleware = [...resolvedOptions.middleware || []];
			middleware.forEach((item) => {
				if (TSS_SERVER_FUNCTION_FACTORY in item) {
					if (item.options.middleware) newMiddleware.push(...item.options.middleware);
				} else newMiddleware.push(item);
			});
			const res = createServerFn(void 0, {
				...resolvedOptions,
				middleware: newMiddleware
			});
			res[TSS_SERVER_FUNCTION_FACTORY] = true;
			return res;
		},
		validator: setValidator,
		inputValidator: setValidator,
		handler: (...args) => {
			const [extractedFn, serverFn] = args;
			const newOptions = {
				...resolvedOptions,
				extractedFn,
				serverFn
			};
			const resolvedMiddleware = [...newOptions.middleware || [], serverFnBaseToMiddleware(newOptions)];
			extractedFn.method = resolvedOptions.method;
			return Object.assign(async (opts) => {
				const result = await executeMiddleware$1(resolvedMiddleware, "client", {
					...extractedFn,
					...newOptions,
					data: opts?.data,
					headers: opts?.headers,
					signal: opts?.signal,
					fetch: opts?.fetch,
					context: createNullProtoObject()
				});
				const redirect = parseRedirect(result.error);
				if (redirect) throw redirect;
				if (result.error) throw result.error;
				return result.result;
			}, {
				...extractedFn,
				method: resolvedOptions.method,
				__executeServer: async (opts) => {
					const startContext = getStartContextServerOnly();
					const serverContextAfterGlobalMiddlewares = startContext.contextAfterGlobalMiddlewares;
					return await executeMiddleware$1(resolvedMiddleware, "server", {
						...extractedFn,
						data: opts.data,
						method: opts.method ?? resolvedOptions.method,
						serverFnMeta: extractedFn.serverFnMeta,
						context: safeObjectMerge(opts.context, serverContextAfterGlobalMiddlewares),
						request: startContext.request
					}).then((d) => ({
						result: d.result,
						error: d.error,
						context: d.sendContext
					}));
				}
			});
		}
	};
	const fun = (options) => {
		return createServerFn(void 0, {
			...resolvedOptions,
			...options
		});
	};
	return Object.assign(fun, res);
};
async function executeMiddleware$1(middlewares, env, opts) {
	let flattenedMiddlewares = flattenMiddlewares([...getStartOptions()?.functionMiddleware || [], ...middlewares]);
	if (env === "server") {
		const startContext = getStartContextServerOnly({ throwIfNotFound: false });
		if (startContext?.executedRequestMiddlewares) flattenedMiddlewares = flattenedMiddlewares.filter((m) => !startContext.executedRequestMiddlewares.has(m));
	}
	const callNextMiddleware = async (ctx) => {
		const nextMiddleware = flattenedMiddlewares.shift();
		if (!nextMiddleware) return ctx;
		try {
			let validator = "validator" in nextMiddleware.options ? nextMiddleware.options.validator : void 0;
			if (!validator && "inputValidator" in nextMiddleware.options) validator = nextMiddleware.options.inputValidator;
			if (validator && env === "server") ctx.data = await execValidator(validator, ctx.data);
			let middlewareFn = void 0;
			if (env === "client") {
				if ("client" in nextMiddleware.options) middlewareFn = nextMiddleware.options.client;
			} else if ("server" in nextMiddleware.options) middlewareFn = nextMiddleware.options.server;
			if (middlewareFn) {
				const userNext = async (userCtx = {}) => {
					const result = await callNextMiddleware({
						...ctx,
						...userCtx,
						context: safeObjectMerge(ctx.context, userCtx.context),
						sendContext: safeObjectMerge(ctx.sendContext, userCtx.sendContext),
						headers: mergeHeaders(ctx.headers, userCtx.headers),
						_callSiteFetch: ctx._callSiteFetch,
						fetch: ctx._callSiteFetch ?? userCtx.fetch ?? ctx.fetch,
						result: userCtx.result !== void 0 ? userCtx.result : userCtx instanceof Response ? userCtx : ctx.result,
						error: userCtx.error ?? ctx.error
					});
					if (result.error) throw result.error;
					return result;
				};
				const result = await middlewareFn({
					...ctx,
					next: userNext
				});
				if (isRedirect(result)) return {
					...ctx,
					error: result
				};
				if (result instanceof Response) return {
					...ctx,
					result
				};
				if (!result) throw new Error("User middleware returned undefined. You must call next() or return a result in your middlewares.");
				return result;
			}
			return callNextMiddleware(ctx);
		} catch (error) {
			return {
				...ctx,
				error
			};
		}
	};
	return callNextMiddleware({
		...opts,
		headers: opts.headers || {},
		sendContext: opts.sendContext || {},
		context: opts.context || createNullProtoObject(),
		_callSiteFetch: opts.fetch
	});
}
function flattenMiddlewares(middlewares, maxDepth = 100) {
	const seen = /* @__PURE__ */ new Set();
	const flattened = [];
	const recurse = (middleware, depth) => {
		if (depth > maxDepth) throw new Error(`Middleware nesting depth exceeded maximum of ${maxDepth}. Check for circular references.`);
		middleware.forEach((m) => {
			if (m.options.middleware) recurse(m.options.middleware, depth + 1);
			if (!seen.has(m)) {
				seen.add(m);
				flattened.push(m);
			}
		});
	};
	recurse(middlewares, 0);
	return flattened;
}
async function execValidator(validator, input) {
	if (validator == null) return {};
	if ("~standard" in validator) {
		const result = await validator["~standard"].validate(input);
		if (result.issues) throw new Error(JSON.stringify(result.issues, void 0, 2));
		return result.value;
	}
	if ("parse" in validator) return validator.parse(input);
	if (typeof validator === "function") return validator(input);
	throw new Error("Invalid validator type!");
}
function serverFnBaseToMiddleware(options) {
	return {
		"~types": void 0,
		options: {
			inputValidator: options.validator ?? options.inputValidator,
			client: async ({ next, sendContext, fetch, ...ctx }) => {
				const payload = {
					...ctx,
					context: sendContext,
					fetch
				};
				return next(await options.extractedFn?.(payload));
			},
			server: async ({ next, ...ctx }) => {
				const result = await options.serverFn?.(ctx);
				return next({
					...ctx,
					result
				});
			}
		}
	};
}
var createMiddleware = (options, __opts) => {
	const resolvedOptions = {
		type: "request",
		...__opts || options
	};
	const setValidator = (validator) => {
		return createMiddleware({}, Object.assign(resolvedOptions, {
			validator,
			inputValidator: validator
		}));
	};
	return {
		options: resolvedOptions,
		middleware: (middleware) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { middleware }));
		},
		validator: setValidator,
		inputValidator: setValidator,
		client: (client) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { client }));
		},
		server: (server) => {
			return createMiddleware({}, Object.assign(resolvedOptions, { server }));
		}
	};
};
var innerCreateCsrfMiddleware = (opts = {}) => {
	return createMiddleware().server(async (ctx) => {
		const csrfCtx = ctx;
		if (opts.filter && !await opts.filter(csrfCtx)) return ctx.next();
		if (await isCsrfRequestAllowed(opts, csrfCtx)) return ctx.next();
		return getFailureResponse(opts, csrfCtx);
	});
};
var createCsrfMiddleware = innerCreateCsrfMiddleware;
async function isCsrfRequestAllowed(opts, ctx) {
	const result = await getCsrfRequestValidationResult(opts, ctx);
	return result === true || result === void 0 && opts.allowRequestsWithoutOriginCheck === true;
}
async function getCsrfRequestValidationResult(opts, ctx) {
	const fetchSite = ctx.request.headers.get("Sec-Fetch-Site");
	if (fetchSite !== null) return matchValue(opts.secFetchSite ?? "same-origin", fetchSite, ctx);
	const origin = ctx.request.headers.get("Origin");
	if (origin !== null) {
		if (opts.origin) return matchValue(opts.origin, origin, ctx);
		return origin === new URL(ctx.request.url).origin;
	}
	const referer = ctx.request.headers.get("Referer");
	if (referer === null || opts.referer === false) return;
	if (typeof opts.referer === "function") return opts.referer(referer, ctx);
	if (opts.origin) {
		const refererOrigin = getOriginFromUrl(referer);
		return refererOrigin !== void 0 && matchValue(opts.origin, refererOrigin, ctx);
	}
	return isRefererSameOrigin(referer, new URL(ctx.request.url).origin);
}
async function matchValue(matcher, value, ctx) {
	if (typeof matcher === "function") return matcher(value, ctx);
	if (Array.isArray(matcher)) return matcher.includes(value);
	return value === matcher;
}
function getOriginFromUrl(url) {
	try {
		return new URL(url).origin;
	} catch {
		return;
	}
}
function isRefererSameOrigin(referer, requestOrigin) {
	if (referer === requestOrigin) return true;
	if (!referer.startsWith(requestOrigin)) return false;
	if (referer.length === requestOrigin.length) return true;
	const code = referer.charCodeAt(requestOrigin.length);
	return code === 47 || code === 63 || code === 35;
}
async function getFailureResponse(opts, ctx) {
	if (typeof opts.failureResponse === "function") return opts.failureResponse(ctx);
	return opts.failureResponse?.clone() ?? new Response("Forbidden", { status: 403 });
}
var serovalPlugins = void 0;
var FORM_DATA_CONTENT_TYPES = ["multipart/form-data", "application/x-www-form-urlencoded"];
var MAX_PAYLOAD_SIZE = 1e6;
var MAX_PENDING_SERIALIZATION_RECORDS = 1024;
var MAX_PENDING_SERIALIZATION_BYTES = 33554432;
var textEncoder = new TextEncoder();
function encodeSerializationRecord(value) {
	return textEncoder.encode(JSON.stringify(value));
}
function exceedsPendingSerializationLimit(record, recordCount, pendingBytes) {
	return recordCount >= MAX_PENDING_SERIALIZATION_RECORDS || pendingBytes + record.byteLength > MAX_PENDING_SERIALIZATION_BYTES;
}
function runSerializationCleanup(dispose) {
	try {
		dispose();
	} catch {}
}
function cancelRawStream(stream, reason) {
	stream.cancel(reason).catch(() => {});
}
var handleServerAction = async ({ request, context, serverFnId }) => {
	const methodUpper = request.method.toUpperCase();
	const url = new URL(request.url);
	const action = await getServerFnById(serverFnId, { origin: "client" });
	if (action.method && methodUpper !== action.method) return new Response(`expected ${action.method} method. Got ${methodUpper}`, {
		status: 405,
		headers: { Allow: action.method }
	});
	const isServerFn = request.headers.get("x-tsr-serverFn") === "true";
	serovalPlugins ??= getSerovalPlugins(defaultSerovalDeserializerPlugins);
	const contentType = request.headers.get("Content-Type");
	try {
		let res;
		if (FORM_DATA_CONTENT_TYPES.some((type) => contentType && contentType.includes(type))) {
			if (methodUpper === "GET") invariant();
			const formData = await request.formData();
			const serializedContext = formData.get(TSS_FORMDATA_CONTEXT);
			formData.delete(TSS_FORMDATA_CONTEXT);
			const params = {
				context,
				data: formData,
				method: methodUpper
			};
			if (typeof serializedContext === "string") try {
				const deserializedContext = fromJSON(JSON.parse(serializedContext), { plugins: serovalPlugins });
				if (typeof deserializedContext === "object" && deserializedContext) params.context = safeObjectMerge(deserializedContext, context);
			} catch (e) {}
			res = await action(params);
		} else if (methodUpper === "GET") {
			const payloadParam = url.searchParams.get("payload");
			if (payloadParam && payloadParam.length > MAX_PAYLOAD_SIZE) throw new Error("Payload too large");
			const payload = payloadParam ? fromJSON(JSON.parse(payloadParam), { plugins: serovalPlugins }) : void 0;
			res = await action({
				data: payload?.data,
				context: safeObjectMerge(payload?.context, context),
				method: methodUpper
			});
		} else {
			const payload = contentType?.includes("application/json") ? fromJSON(await request.json(), { plugins: serovalPlugins }) : void 0;
			res = await action({
				data: payload?.data,
				context: safeObjectMerge(payload?.context, context),
				method: methodUpper
			});
		}
		const unwrapped = res.error !== void 0 ? res.error : res.result;
		if (isNotFound(res)) res = isNotFoundResponse(res);
		if (!isServerFn && (unwrapped instanceof Response || unwrapped === null || typeof unwrapped !== "object")) return unwrapped;
		if (unwrapped instanceof Response) {
			if (isRedirect(unwrapped)) return unwrapped;
			unwrapped.headers.set(X_TSS_RAW_RESPONSE, "true");
			return unwrapped;
		}
		return serializeResult(res, request.signal, serovalPlugins);
	} catch (error) {
		if (error instanceof Response) return error;
		if (isNotFound(error)) return isNotFoundResponse(error);
		console.error("Server Fn Error!", error);
		const serializedError = JSON.stringify(await toCrossJSONAsync(error, {
			refs: /* @__PURE__ */ new Map(),
			plugins: serovalPlugins
		}));
		const response = getResponse();
		const headers = {
			"Content-Type": "application/json",
			[X_TSS_SERIALIZED]: "true"
		};
		try {
			return new Response(serializedError, {
				status: response.status ?? 500,
				statusText: response.statusText,
				headers
			});
		} catch {
			return new Response(serializedError, {
				status: 500,
				statusText: "",
				headers
			});
		}
	}
};
/**
* Serializes a server-function result. A result that Seroval completes
* synchronously without RawStreams becomes plain JSON; everything else is a
* framed response whose records and raw streams are multiplexed in order.
*/
function serializeResult(res, signal, plugins) {
	const alsResponse = getResponse();
	const initialRecords = [];
	let initialBytes = 0;
	const pendingRawStreams = [];
	let done = false;
	let initialParsed = false;
	let serializationFailure;
	let disposeSerialization;
	let onParse = (value, initial) => {
		if (serializationFailure) return;
		initialParsed ||= initial;
		const record = encodeSerializationRecord(value);
		if (exceedsPendingSerializationLimit(record, initialRecords.length, initialBytes)) {
			serializationFailure = [/* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit")];
			return;
		}
		initialRecords.push(record);
		initialBytes += record.byteLength;
	};
	let onDone = () => {
		if (initialParsed) done = true;
	};
	let onError = (error) => {
		serializationFailure ??= [error];
	};
	const rawStreamPlugin = createRawStreamRPCPlugin((id, stream) => {
		if (serializationFailure) {
			cancelRawStream(stream, serializationFailure[0]);
			return;
		}
		if (id > 1024) {
			const error = /* @__PURE__ */ new Error(`Too many raw streams in framed response (max ${MAX_FRAMED_STREAMS})`);
			cancelRawStream(stream, error);
			onError(error);
			return;
		}
		pendingRawStreams.push({
			id,
			stream
		});
	});
	const dispose = toCrossJSONStream(res, {
		refs: /* @__PURE__ */ new Map(),
		plugins: [rawStreamPlugin, ...plugins],
		onParse(value, initial) {
			onParse(value, initial);
		},
		onDone() {
			onDone();
		},
		onError: (error) => {
			onError(error);
		}
	});
	if (serializationFailure) {
		runSerializationCleanup(dispose);
		for (const registration of pendingRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
		throw serializationFailure[0];
	}
	if (!done) disposeSerialization = dispose;
	if (done && pendingRawStreams.length === 0 && initialRecords.length === 1) return new Response(initialRecords[0], {
		status: alsResponse.status,
		statusText: alsResponse.statusText,
		headers: {
			"Content-Type": "application/json",
			[X_TSS_SERIALIZED]: "true"
		}
	});
	if (done && initialRecords.length === 1) {
		const json = initialRecords[0];
		if (json.byteLength > 16777216) {
			const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
			for (const registration of pendingRawStreams) cancelRawStream(registration.stream, error);
			throw error;
		}
		const rawStreams = pendingRawStreams.splice(0);
		initialRecords.length = 0;
		return createFramedResponse(new ReadableStream({
			start(controller) {
				controller.enqueue({
					json,
					rawStreams
				});
				controller.close();
			},
			cancel(reason) {
				for (const registration of rawStreams) cancelRawStream(registration.stream, reason);
			}
		}), { signal });
	}
	const { readable, writable } = new TransformStream();
	const writer = writable.getWriter();
	const recordAbortController = new AbortController();
	let pendingBytes = 0;
	const pendingRecords = /* @__PURE__ */ new Set();
	const abortRecordStream = (error) => {
		if (serializationFailure) return;
		serializationFailure = [error];
		const disposeCurrentSerialization = disposeSerialization;
		disposeSerialization = void 0;
		for (const registration of pendingRawStreams.splice(0)) cancelRawStream(registration.stream, error);
		for (const record of pendingRecords) for (const registration of record.rawStreams) cancelRawStream(registration.stream, error);
		pendingRecords.clear();
		recordAbortController.abort(error);
		writer.abort(error).catch(() => {});
		if (disposeCurrentSerialization) runSerializationCleanup(disposeCurrentSerialization);
	};
	const writeRecord = (json, rawStreams) => {
		if (serializationFailure) {
			for (const registration of rawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
			return false;
		}
		if (json.byteLength > 16777216 || exceedsPendingSerializationLimit(json, pendingRecords.size, pendingBytes)) {
			const error = /* @__PURE__ */ new Error("Server function serialization exceeded its pending output limit");
			for (const registration of rawStreams) cancelRawStream(registration.stream, error);
			onError(error);
			return false;
		}
		pendingBytes += json.byteLength;
		const record = {
			json,
			rawStreams
		};
		pendingRecords.add(record);
		writer.write(record).then(() => {
			pendingRecords.delete(record);
			pendingBytes -= json.byteLength;
		}, (error) => {
			const stillOwned = pendingRecords.delete(record);
			pendingBytes -= json.byteLength;
			if (stillOwned) for (const registration of rawStreams) cancelRawStream(registration.stream, error);
		});
		return true;
	};
	onParse = (value) => {
		if (serializationFailure) return;
		writeRecord(encodeSerializationRecord(value), pendingRawStreams.splice(0));
	};
	onDone = () => {
		if (serializationFailure) return;
		disposeSerialization = void 0;
		writer.close().catch(() => {});
	};
	onError = (error) => {
		abortRecordStream(error);
	};
	const initialRawStreams = pendingRawStreams.splice(0);
	for (let index = 0; index < initialRecords.length; index++) {
		const isLast = index === initialRecords.length - 1;
		if (!writeRecord(initialRecords[index], isLast ? initialRawStreams : [])) {
			if (!isLast) for (const registration of initialRawStreams) cancelRawStream(registration.stream, serializationFailure[0]);
			initialRecords.length = 0;
			throw serializationFailure[0];
		}
	}
	initialRecords.length = 0;
	if (done) onDone();
	writer.closed.catch((error) => {
		abortRecordStream(error);
	});
	return createFramedResponse(readable, {
		signal: AbortSignal.any([recordAbortController.signal, signal]),
		onCancel: abortRecordStream
	});
	function createFramedResponse(records, options) {
		const multiplexedStream = createMultiplexedStream(records, options);
		try {
			return new Response(multiplexedStream, {
				status: alsResponse.status,
				statusText: alsResponse.statusText,
				headers: {
					"Content-Type": TSS_CONTENT_TYPE_FRAMED_VERSIONED,
					[X_TSS_SERIALIZED]: "true"
				}
			});
		} catch (error) {
			cancelRawStream(multiplexedStream, error);
			throw error;
		}
	}
}
function isNotFoundResponse(error) {
	const { headers, ...rest } = error;
	const response = new Response(JSON.stringify(rest), {
		status: 404,
		headers
	});
	response.headers.set("Content-Type", "application/json");
	return response;
}
var LINK_PARAM_TOKEN_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
var PRELOAD_AS_VALUES = /* @__PURE__ */ new Set([
	"fetch",
	"font",
	"image",
	"script",
	"style",
	"track"
]);
function buildLinkParam(name, value) {
	if (value === void 0) return name;
	if (LINK_PARAM_TOKEN_RE.test(value)) return `${name}=${value}`;
	return `${name}=${JSON.stringify(value)}`;
}
function serializeEarlyHint(hint) {
	const parts = [`<${hint.href}>`, buildLinkParam("rel", hint.rel)];
	if (hint.as) parts.push(buildLinkParam("as", hint.as));
	if (hint.crossOrigin !== void 0) parts.push(buildLinkParam("crossorigin", hint.crossOrigin || void 0));
	if (hint.type) parts.push(buildLinkParam("type", hint.type));
	if (hint.integrity) parts.push(buildLinkParam("integrity", hint.integrity));
	if (hint.referrerPolicy) parts.push(buildLinkParam("referrerpolicy", hint.referrerPolicy));
	if (hint.fetchPriority) parts.push(buildLinkParam("fetchpriority", hint.fetchPriority));
	return parts.join("; ");
}
function getStringAttr(attrs, name, fallbackName) {
	const value = attrs?.[name] ?? (fallbackName ? attrs?.[fallbackName] : void 0);
	return typeof value === "string" ? value : void 0;
}
function getPreloadAs(attrs) {
	const as = getStringAttr(attrs, "as");
	return as && PRELOAD_AS_VALUES.has(as) ? as : void 0;
}
function addEarlyHintFetchAttrs(hint, attrs) {
	const crossOrigin = getStringAttr(attrs, "crossOrigin", "crossorigin");
	const type = getStringAttr(attrs, "type");
	const integrity = getStringAttr(attrs, "integrity");
	const referrerPolicy = getStringAttr(attrs, "referrerPolicy", "referrerpolicy");
	const fetchPriority = getStringAttr(attrs, "fetchPriority", "fetchpriority");
	if (crossOrigin !== void 0) hint.crossOrigin = crossOrigin;
	if (type) hint.type = type;
	if (integrity) hint.integrity = integrity;
	if (referrerPolicy) hint.referrerPolicy = referrerPolicy;
	if (fetchPriority) hint.fetchPriority = fetchPriority;
}
function linkAttrsToEarlyHint(attrs) {
	const href = getStringAttr(attrs, "href");
	const rel = getStringAttr(attrs, "rel");
	if (!href || !rel) return void 0;
	const relTokens = rel.split(/\s+/);
	let hintRel;
	let hintAs;
	if (relTokens.includes("modulepreload")) {
		hintRel = "modulepreload";
		hintAs = "script";
	} else if (relTokens.includes("stylesheet")) {
		hintRel = "preload";
		hintAs = "style";
	} else if (relTokens.includes("preload")) {
		hintAs = getPreloadAs(attrs);
		if (!hintAs) return void 0;
		hintRel = "preload";
	} else if (relTokens.includes("preconnect")) {
		hintRel = "preconnect";
		hintAs = void 0;
	} else if (relTokens.includes("dns-prefetch")) {
		hintRel = "dns-prefetch";
		hintAs = void 0;
	}
	if (!hintRel) return void 0;
	const hint = {
		href,
		rel: hintRel
	};
	if (hintAs) hint.as = hintAs;
	addEarlyHintFetchAttrs(hint, attrs);
	return hint;
}
function collectStaticHintsFromManifest(manifest, matchedRoutes) {
	const hints = [];
	for (const route of matchedRoutes) {
		const routeManifest = manifest.routes[route.id];
		if (!routeManifest) continue;
		for (const link of routeManifest.preloads ?? []) {
			const attrs = getScriptPreloadAttrs(manifest, link);
			const hint = {
				href: attrs.href,
				rel: attrs.rel,
				as: "script"
			};
			if (attrs.crossOrigin !== void 0) hint.crossOrigin = attrs.crossOrigin;
			hints.push(hint);
		}
		for (const link of routeManifest.css ?? []) {
			const stylesheetHref = getStylesheetHref(link);
			if (manifest.inlineCss?.styles[stylesheetHref] !== void 0) continue;
			const resolvedLink = resolveManifestCssLink(link);
			const hint = {
				href: stylesheetHref,
				rel: "preload",
				as: "style"
			};
			if (resolvedLink.crossOrigin !== void 0) hint.crossOrigin = resolvedLink.crossOrigin;
			hints.push(hint);
		}
	}
	return hints;
}
function collectDynamicHintsFromMatches(matches) {
	const hints = [];
	for (const match of matches) {
		const links = match.links;
		if (!Array.isArray(links)) continue;
		for (const link of links) {
			const hint = linkAttrsToEarlyHint(link);
			if (hint) hints.push(hint);
		}
	}
	return hints;
}
function createEarlyHintsEvent(opts) {
	const nextHints = [];
	const nextLinks = [];
	for (const hint of opts.hints) {
		const link = serializeEarlyHint(hint);
		if (opts.sentLinks.has(link)) continue;
		opts.sentLinks.add(link);
		opts.sentHints.push(hint);
		nextHints.push(hint);
		nextLinks.push(link);
	}
	if (!nextHints.length && opts.phase !== "dynamic") return void 0;
	return {
		phase: opts.phase,
		hints: nextHints,
		links: nextLinks,
		allHints: opts.sentHints.slice(),
		allLinks: Array.from(opts.sentLinks)
	};
}
function createResponseLinkHeaderEntries(opts) {
	for (const hint of opts.hints) {
		const link = serializeEarlyHint(hint);
		if (opts.sentLinks.has(link)) continue;
		opts.sentLinks.add(link);
		opts.entries.push({
			phase: opts.phase,
			hint,
			link
		});
	}
}
function getResponseLinkHeaderEntries(opts) {
	if (!opts.filter) return opts.entries.map((entry) => entry.link);
	try {
		const links = [];
		for (const entry of opts.entries) if (opts.filter(entry)) links.push(entry.link);
		return links;
	} catch (err) {
		console.error("Error filtering response Link headers:", err);
		return [];
	}
}
function notifyEarlyHints(phase, event, onEarlyHints) {
	try {
		const result = onEarlyHints(event);
		if (result) Promise.resolve(result).catch((err) => {
			console.error(`Error sending ${phase} early hints:`, err);
		});
	} catch (err) {
		console.error(`Error sending ${phase} early hints:`, err);
	}
}
function getResponseLinkHeaderFilter(responseLinkHeader) {
	if (typeof responseLinkHeader !== "object") return;
	return responseLinkHeader.filter;
}
function appendResponseLinkHeaders(opts) {
	for (const link of getResponseLinkHeaderEntries(opts)) opts.responseHeaders.append("Link", link);
}
function collectResponseLinkHeaderEntries(opts) {
	for (let index = 0; index < opts.event.hints.length; index++) opts.entries.push({
		phase: opts.phase,
		hint: opts.event.hints[index],
		link: opts.event.links[index]
	});
}
function collectEarlyHintsPhase(opts) {
	const event = opts.onEarlyHints ? createEarlyHintsEvent({
		phase: opts.phase,
		hints: opts.hints,
		sentLinks: opts.sentLinks,
		sentHints: opts.sentHints
	}) : void 0;
	if (event) notifyEarlyHints(opts.phase, event, opts.onEarlyHints);
	if (!opts.responseLinkHeaderEntries) return;
	if (event) {
		collectResponseLinkHeaderEntries({
			phase: opts.phase,
			event,
			entries: opts.responseLinkHeaderEntries
		});
		return;
	}
	createResponseLinkHeaderEntries({
		phase: opts.phase,
		hints: opts.hints,
		sentLinks: opts.sentLinks,
		entries: opts.responseLinkHeaderEntries
	});
}
function createEarlyHintsCollector(opts) {
	if (!opts?.onEarlyHints && !opts?.responseLinkHeader) return;
	const sentLinks = /* @__PURE__ */ new Set();
	const sentHints = opts.onEarlyHints ? new Array() : void 0;
	const responseLinkHeaderEntries = opts.responseLinkHeader ? new Array() : void 0;
	const responseLinkHeaderFilter = getResponseLinkHeaderFilter(opts.responseLinkHeader);
	return {
		collectStatic: ({ manifest, matchedRoutes }) => {
			if (!matchedRoutes?.length) return;
			collectEarlyHintsPhase({
				phase: "static",
				hints: collectStaticHintsFromManifest(manifest, matchedRoutes),
				sentLinks,
				sentHints,
				onEarlyHints: opts.onEarlyHints,
				responseLinkHeaderEntries
			});
		},
		collectDynamic: (matches) => {
			collectEarlyHintsPhase({
				phase: "dynamic",
				hints: collectDynamicHintsFromMatches(matches),
				sentLinks,
				sentHints,
				onEarlyHints: opts.onEarlyHints,
				responseLinkHeaderEntries
			});
		},
		appendResponseHeaders: (headers) => {
			if (!responseLinkHeaderEntries?.length) return;
			appendResponseLinkHeaders({
				responseHeaders: headers,
				entries: responseLinkHeaderEntries,
				filter: responseLinkHeaderFilter
			});
		}
	};
}
function normalizeTransformAssetResult(result) {
	if (typeof result === "string") return { href: result };
	return result;
}
function escapeCssString(value) {
	return value.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\n/g, "\\a ").replace(/\r/g, "\\d ").replace(/\f/g, "\\c ");
}
async function transformInlineCssTemplate(options) {
	const { strings, urls } = options.template;
	if (strings.length !== urls.length + 1) throw new Error(`TanStack Start inlineCss template for ${options.stylesheetHref} is invalid`);
	let css = strings[0];
	for (let index = 0; index < urls.length; index++) {
		const transformed = normalizeTransformAssetResult(await options.transformFn({
			kind: "css-url",
			url: urls[index],
			stylesheetHref: options.stylesheetHref
		}));
		css += escapeCssString(transformed.href) + strings[index + 1];
	}
	return css;
}
async function transformInlineCssStyles(inlineCss, transformFn) {
	const transformedStyles = {};
	const transformedEntries = await Promise.all(Object.entries(inlineCss.styles).map(async ([stylesheetHref, css]) => {
		const template = inlineCss.templates?.[stylesheetHref];
		return [stylesheetHref, template ? await transformInlineCssTemplate({
			stylesheetHref,
			template,
			transformFn
		}) : css];
	}));
	for (const [stylesheetHref, css] of transformedEntries) transformedStyles[stylesheetHref] = css;
	return {
		styles: transformedStyles,
		...inlineCss.templates ? { templates: inlineCss.templates } : {}
	};
}
function resolveTransformAssetsCrossOrigin(config, kind) {
	if (!config) return void 0;
	if (typeof config === "string") return config;
	return config[kind];
}
function isObjectShorthand(transform) {
	return "prefix" in transform;
}
function resolveTransformAssetsConfig(transform) {
	if (typeof transform === "string") {
		const prefix = transform;
		return {
			type: "transform",
			transformFn: ({ url }) => ({ href: `${prefix}${url}` }),
			cache: true
		};
	}
	if (typeof transform === "function") return {
		type: "transform",
		transformFn: transform,
		cache: true
	};
	if (isObjectShorthand(transform)) {
		const { prefix, crossOrigin } = transform;
		return {
			type: "transform",
			transformFn: ({ url, kind }) => {
				const href = `${prefix}${url}`;
				if (kind === "css-url") return { href };
				const co = resolveTransformAssetsCrossOrigin(crossOrigin, kind);
				return co ? {
					href,
					crossOrigin: co
				} : { href };
			},
			cache: true
		};
	}
	if ("createTransform" in transform && transform.createTransform) return {
		type: "createTransform",
		createTransform: transform.createTransform,
		cache: transform.cache !== false
	};
	return {
		type: "transform",
		transformFn: typeof transform.transform === "string" ? (({ url }) => ({ href: `${transform.transform}${url}` })) : transform.transform,
		cache: transform.cache !== false
	};
}
function assignManifestLink(link, next) {
	if (typeof link === "string") return next.crossOrigin ? next : next.href;
	const nextLink = {
		...link,
		href: next.href
	};
	if (next.crossOrigin) nextLink.crossOrigin = next.crossOrigin;
	else delete nextLink.crossOrigin;
	return nextLink;
}
async function transformManifestAssets(source, transformFn, _opts) {
	const manifest = structuredClone(source);
	const inlineCssEnabled = _opts?.inlineCss !== false;
	const scriptTransforms = /* @__PURE__ */ new Map();
	const transformScript = (url) => {
		const cached = scriptTransforms.get(url);
		if (cached) return cached;
		const transformed = Promise.resolve(transformFn({
			url,
			kind: "script"
		})).then(normalizeTransformAssetResult);
		scriptTransforms.set(url, transformed);
		return transformed;
	};
	if (!inlineCssEnabled) delete manifest.inlineCss;
	else if (manifest.inlineCss) manifest.inlineCss = await transformInlineCssStyles(manifest.inlineCss, transformFn);
	for (const route of Object.values(manifest.routes)) {
		if (route.preloads?.length) route.preloads = await Promise.all(route.preloads.map(async (link) => {
			const result = await transformScript(resolveManifestAssetLink(link).href);
			return assignManifestLink(link, {
				href: result.href,
				crossOrigin: result.crossOrigin
			});
		}));
		if (route.css?.length && !manifest.inlineCss) route.css = await Promise.all(route.css.map(async (link) => {
			const result = normalizeTransformAssetResult(await transformFn({
				url: resolveManifestCssLink(link).href,
				kind: "stylesheet"
			}));
			return assignManifestLink(link, {
				href: result.href,
				crossOrigin: result.crossOrigin
			});
		}));
		if (route.scripts?.length) for (const script of route.scripts) {
			const src = script.attrs?.src;
			if (typeof src !== "string") continue;
			const result = await transformScript(src);
			script.attrs = {
				...script.attrs,
				src: result.href
			};
			if (result.crossOrigin) script.attrs.crossOrigin = result.crossOrigin;
			else delete script.attrs.crossOrigin;
		}
	}
	return manifest;
}
/**
* Builds a final ServerManifest without URL transforms. Used when no
* transformAssets option is provided.
*
* Returns a new manifest object so the cached base manifest is never mutated.
*/
function buildManifest(source, opts) {
	return {
		...source.scriptFormat ? { scriptFormat: source.scriptFormat } : {},
		...opts?.inlineCss !== false && source.inlineCss ? { inlineCss: structuredClone(source.inlineCss) } : {},
		routes: { ...source.routes }
	};
}
function getStaticHandlerInlineCssDefault(handlerInlineCss) {
	if (typeof handlerInlineCss === "function") return;
	return handlerInlineCss ?? true;
}
async function resolveInlineCssForRequest(opts) {
	if (opts.requestInlineCss !== void 0) return opts.requestInlineCss;
	if (typeof opts.handlerInlineCss === "function") return await opts.handlerInlineCss({ request: opts.request });
	return opts.handlerInlineCss ?? true;
}
function createCachedBaseManifestLoader(loadBaseManifest) {
	let baseManifestPromise;
	return () => {
		if (!baseManifestPromise) baseManifestPromise = loadBaseManifest().catch((error) => {
			baseManifestPromise = void 0;
			throw error;
		});
		return baseManifestPromise;
	};
}
function createFinalManifestTransformResolver(transformAssets, opts) {
	const transformConfig = transformAssets !== void 0 ? resolveTransformAssetsConfig(transformAssets) : void 0;
	const cache = transformConfig ? transformConfig.cache : true;
	const warmup = !!transformAssets && typeof transformAssets === "object" && "warmup" in transformAssets && transformAssets.warmup === true;
	let cachedCreateTransformPromise;
	const clearCachedCreateTransform = () => {
		cachedCreateTransformPromise = void 0;
	};
	return {
		cache,
		warmup,
		clearCachedCreateTransform,
		getTransformFn: async (ctx) => {
			if (!transformConfig) return void 0;
			if (transformConfig.type !== "createTransform") return transformConfig.transformFn;
			if (!cache || !opts.cacheCreateTransform) return transformConfig.createTransform(ctx);
			if (!cachedCreateTransformPromise) cachedCreateTransformPromise = Promise.resolve(transformConfig.createTransform(ctx)).catch((error) => {
				clearCachedCreateTransform();
				throw error;
			});
			return cachedCreateTransformPromise;
		}
	};
}
function createFinalManifestResolver(opts) {
	const finalManifestCache = /* @__PURE__ */ new Map();
	const transformResolver = createFinalManifestTransformResolver(opts.transformAssets, { cacheCreateTransform: opts.cacheCreateTransform });
	const handlerDefaultInlineCss = getStaticHandlerInlineCssDefault(opts.inlineCss);
	const getRequestManifestOptions = async (requestOpts) => {
		const transformFn = await transformResolver.getTransformFn({
			warmup: false,
			request: requestOpts.request
		});
		const inlineCss = await resolveInlineCssForRequest({
			request: requestOpts.request,
			handlerInlineCss: opts.inlineCss,
			requestInlineCss: requestOpts.requestInlineCss
		});
		return {
			getBaseManifest: requestOpts.getBaseManifest,
			transformFn,
			cache: transformResolver.cache,
			inlineCss
		};
	};
	const resolveRequest = async (requestOpts, cache) => {
		return resolveFinalManifest({
			...await getRequestManifestOptions(requestOpts),
			finalManifestCache: cache
		});
	};
	return {
		warmup: ({ getBaseManifest }) => warmupFinalManifest({
			enabled: transformResolver.warmup,
			handlerDefaultInlineCss,
			cache: transformResolver.cache,
			finalManifestCache,
			getBaseManifest,
			getTransformFn: () => transformResolver.getTransformFn({ warmup: true }),
			onError: transformResolver.clearCachedCreateTransform
		}),
		resolveCached: (requestOpts) => resolveRequest(requestOpts, finalManifestCache),
		resolveUncached: (requestOpts) => resolveRequest(requestOpts, void 0)
	};
}
function getFinalManifestCacheKey(inlineCss) {
	return inlineCss ? "inline-css" : "linked-css";
}
function cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, promise) {
	const cachedFinalManifestPromise = promise.catch((error) => {
		if (cachedFinalManifestPromises.get(cacheKey) === cachedFinalManifestPromise) cachedFinalManifestPromises.delete(cacheKey);
		throw error;
	});
	cachedFinalManifestPromises.set(cacheKey, cachedFinalManifestPromise);
	return cachedFinalManifestPromise;
}
function getOrCreateCachedFinalManifestPromise(cachedFinalManifestPromises, cacheKey, computeFinalManifest) {
	const cachedFinalManifestPromise = cachedFinalManifestPromises.get(cacheKey);
	if (cachedFinalManifestPromise) return cachedFinalManifestPromise;
	return cacheFinalManifestPromise(cachedFinalManifestPromises, cacheKey, Promise.resolve().then(computeFinalManifest));
}
async function buildFinalManifest(opts) {
	return opts.transformFn ? await transformManifestAssets(opts.base, opts.transformFn, { inlineCss: opts.inlineCss }) : buildManifest(opts.base, { inlineCss: opts.inlineCss });
}
async function resolveFinalManifest(opts) {
	const computeFinalManifest = async () => {
		return buildFinalManifest({
			base: await opts.getBaseManifest(),
			transformFn: opts.transformFn,
			inlineCss: opts.inlineCss
		});
	};
	if (opts.finalManifestCache && (!opts.transformFn || opts.cache)) return getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(opts.inlineCss), computeFinalManifest);
	return computeFinalManifest();
}
function warmupFinalManifest(opts) {
	if (!opts.enabled || opts.handlerDefaultInlineCss === void 0 || !opts.cache) return;
	const inlineCss = opts.handlerDefaultInlineCss;
	const warmupPromise = getOrCreateCachedFinalManifestPromise(opts.finalManifestCache, getFinalManifestCacheKey(inlineCss), async () => {
		const [base, transformFn] = await Promise.all([opts.getBaseManifest(), opts.getTransformFn()]);
		return buildFinalManifest({
			base,
			transformFn,
			inlineCss
		});
	});
	if (opts.onError) warmupPromise.catch(opts.onError);
	return warmupPromise;
}
var ServerFunctionSerializationAdapter = createSerializationAdapter({
	key: "$TSS/serverfn",
	test: (v) => {
		if (typeof v !== "function") return false;
		if (!(TSS_SERVER_FUNCTION in v)) return false;
		return !!v[TSS_SERVER_FUNCTION];
	},
	toSerializable: ({ serverFnMeta }) => ({ functionId: serverFnMeta.id }),
	fromSerializable: ({ functionId }) => {
		const fn = async (opts, signal) => {
			const serverFn = await getServerFnById(functionId, { origin: "client" });
			const result = await serverFn({
				data: opts?.data,
				context: opts?.context,
				method: serverFn.method ?? "GET"
			}, signal);
			if (result.error !== void 0) throw result.error;
			return result.result;
		};
		return fn;
	}
});
function getStartResponseHeaders(opts) {
	return mergeHeaders({ "Content-Type": "text/html; charset=utf-8" }, ..._getRenderedMatches(opts.router.stores.matches.get()).map((match) => {
		return match.headers;
	}));
}
var entriesPromise;
var defaultCsrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var getCachedBaseManifest = createCachedBaseManifestLoader(() => getStartManifest());
var getProdBaseManifest = () => getCachedBaseManifest();
var getBaseManifest = getProdBaseManifest;
var createEarlyHintsForRequest = createEarlyHintsCollector;
async function loadEntries() {
	const [routerEntry, startEntry, pluginAdapters] = await Promise.all([
		import("./router-CXbyBnJh.mjs").then((n) => n.t),
		import("./start-5Z2QO8AU.mjs"),
		import("./empty-plugin-adapters-D9UWiqvJ.mjs")
	]);
	return {
		routerEntry,
		startEntry,
		pluginAdapters
	};
}
function getEntries() {
	if (!entriesPromise) entriesPromise = loadEntries();
	return entriesPromise;
}
var ROUTER_BASEPATH = "/";
var SERVER_FN_BASE = "/_serverFn/";
var IS_PRERENDERING = process.env.TSS_PRERENDERING === "true";
var IS_SHELL_ENV = process.env.TSS_SHELL === "true";
var IS_DEV = false;
var ERR_NO_RESPONSE = IS_DEV ? `It looks like you forgot to return a response from your server route handler. If you want to defer to the app router, make sure to have a component set in this route.` : "Internal Server Error";
var ERR_NO_DEFER = IS_DEV ? `You cannot defer to the app router if there is no component defined on this route.` : "Internal Server Error";
function throwRouteHandlerError() {
	throw new Error(ERR_NO_RESPONSE);
}
function throwIfMayNotDefer() {
	throw new Error(ERR_NO_DEFER);
}
function getResponseFromResult(result) {
	return isSsrResponse(result) || result instanceof Response ? result : result?.response;
}
var responseBodySources = /* @__PURE__ */ new WeakMap();
function disposeResponseResult(result, reason) {
	const response = getResponseFromResult(result);
	if (isSsrResponse(response) || response instanceof Response) disposeSsrResponse(response, reason);
}
function hasResponseBody(value) {
	return value instanceof Response && value.body !== null;
}
function inheritsResponseOwnership(ownership, candidate) {
	return hasResponseBody(candidate) && (candidate.body === ownership.response.body || responseBodySources.get(candidate) === ownership.response);
}
function disposeResponseOwnership(ownership, reason) {
	const { response, sourceBody, streamResponse } = ownership;
	streamResponse?.dispose(reason);
	if (!streamResponse || response.body !== sourceBody) response.body.cancel(reason).catch(() => {});
}
function getOwnedResponse(ownership) {
	const { response, sourceBody, streamResponse } = ownership;
	if (!streamResponse) return response;
	if (streamResponse.response === response && response.body === sourceBody) return streamResponse;
	if (response.body === sourceBody) return {
		...streamResponse,
		response
	};
	return {
		...streamResponse,
		response,
		dispose(reason) {
			disposeResponseOwnership(ownership, reason);
		}
	};
}
function createLateResponseDisposer(signal) {
	return (result) => disposeResponseResult(result, signal.reason);
}
/**
* Compose middleware around a terminal response handler. With no middleware
* the terminal runs directly.
*/
async function executeMiddleware(middlewares, terminal, ctx, signal, terminalNext) {
	let index = -1;
	let responseOwnership;
	let settled = false;
	const disposeAbandonedResult = createLateResponseDisposer(signal);
	const setResponse = (response) => {
		const ssrResponse = isSsrResponse(response) ? response : void 0;
		const streamResponse = ssrResponse?.serverSsrCleanup === "stream" ? ssrResponse : void 0;
		const exposed = ssrResponse ? ssrResponse.response : response;
		const current = responseOwnership;
		if (settled) {
			if (exposed !== ctx.response) disposeResponseResult(response, "late middleware response");
			return;
		}
		if (current && current.response === exposed) current.streamResponse ??= streamResponse;
		else if (current && inheritsResponseOwnership(current, exposed)) {
			current.response = exposed;
			current.streamResponse ??= streamResponse;
		} else {
			if (current) disposeResponseOwnership(current, "middleware response replaced");
			if (hasResponseBody(exposed)) responseOwnership = {
				response: exposed,
				sourceBody: exposed.body,
				streamResponse
			};
			else responseOwnership = void 0;
		}
		ctx.response = exposed;
	};
	const reconcileCtxResponse = () => {
		if (ctx.response !== responseOwnership?.response) setResponse(ctx.response);
	};
	let nextPromise;
	function next(nextCtx) {
		const result = runNext(nextCtx);
		nextPromise = result;
		return result;
	}
	async function runNext(nextCtx) {
		signal.throwIfAborted();
		if (nextCtx) {
			if (nextCtx.context) ctx.context = safeObjectMerge(ctx.context, nextCtx.context);
			for (const key of Object.keys(nextCtx)) if (key === "response") setResponse(nextCtx.response);
			else if (key !== "context") ctx[key] = nextCtx[key];
		}
		index++;
		const isTerminal = index === middlewares.length;
		const middleware = index < middlewares.length ? middlewares[index] : isTerminal ? terminal : void 0;
		const middlewareNext = isTerminal && terminalNext ? terminalNext : next;
		if (!middleware) return ctx;
		let result;
		try {
			const pending = middleware({
				...ctx,
				next: middlewareNext
			});
			if (nextPromise && pending === nextPromise) {
				nextPromise = void 0;
				await pending;
				if (signal.aborted) throw signal.reason;
				return ctx;
			} else if (!isPromise(pending)) {
				result = pending;
				signal.throwIfAborted();
			} else result = await waitForReason(pending, signal, disposeAbandonedResult, disposeAbandonedResult);
		} catch (err) {
			reconcileCtxResponse();
			if (signal.aborted) {
				if (result !== void 0) disposeAbandonedResult(result);
				if (err !== signal.reason) disposeAbandonedResult(err);
				throw signal.reason;
			}
			if (err instanceof Response) {
				setResponse(err);
				return ctx;
			}
			throw err;
		}
		if (isTerminal && terminalNext && !result) throwRouteHandlerError();
		reconcileCtxResponse();
		if (result && result !== ctx) {
			const response = getResponseFromResult(result);
			if (response !== void 0 && response !== ctx.response) setResponse(response);
			if (response !== result && result.context && result.context !== ctx.context) ctx.context = safeObjectMerge(ctx.context, result.context);
		}
		return ctx;
	}
	try {
		await runNext();
		const response = ctx.response;
		if (!response) throwRouteHandlerError();
		reconcileCtxResponse();
		if (signal.aborted) throw signal.reason;
		settled = true;
		return responseOwnership ? getOwnedResponse(responseOwnership) : response;
	} catch (err) {
		settled = true;
		if (responseOwnership) disposeResponseOwnership(responseOwnership, signal.aborted ? signal.reason : err);
		throw err;
	}
}
/**
* Creates the TanStack Start request handler.
*
* @example Backwards-compatible usage (handler callback only):
* ```ts
* export default createStartHandler(defaultStreamHandler)
* ```
*
* @example With CDN URL rewriting:
* ```ts
* export default createStartHandler({
*   handler: defaultStreamHandler,
*   transformAssets: 'https://cdn.example.com',
* })
* ```
*
* @example With per-request URL rewriting:
* ```ts
* export default createStartHandler({
*   handler: defaultStreamHandler,
*   transformAssets: {
*     transform: ({ url }) => {
*       const cdnBase = getRequest().headers.get('x-cdn-base') || ''
*       return { href: `${cdnBase}${url}` }
*     },
*     cache: false,
*   },
* })
* ```
*/
function createStartHandler(cbOrOptions) {
	const handlerOptions = typeof cbOrOptions === "function" ? {} : cbOrOptions;
	const cb = typeof cbOrOptions === "function" ? cbOrOptions : cbOrOptions.handler;
	const finalManifestResolver = createFinalManifestResolver({
		...handlerOptions,
		cacheCreateTransform: true
	});
	const resolveManifestForRequest = finalManifestResolver.resolveCached;
	finalManifestResolver.warmup({ getBaseManifest: () => getBaseManifest(void 0) });
	const startRequestResolver = async (request, requestOpts) => {
		const signal = request.signal;
		let router;
		let routerPromise;
		let responseOwnsCleanup = false;
		try {
			signal.throwIfAborted();
			const { url, handledProtocolRelativeURL } = getNormalizedURL(request.url);
			const href = url.pathname + url.search + url.hash;
			const origin = url.origin;
			if (handledProtocolRelativeURL) return Response.redirect(url, 308);
			const entries = await waitForReason(getEntries(), signal);
			const isServerFnRequest = !!SERVER_FN_BASE && url.pathname.startsWith(SERVER_FN_BASE);
			const startInstance = entries.startEntry.startInstance;
			let startOptions;
			if (startInstance) {
				const pendingStartOptions = startInstance.getOptions();
				startOptions = isPromise(pendingStartOptions) ? await waitForReason(pendingStartOptions, signal) : pendingStartOptions;
				signal.throwIfAborted();
			} else startOptions = {};
			const { hasPluginAdapters, pluginSerializationAdapters } = entries.pluginAdapters;
			const serializationAdapters = [
				...startOptions.serializationAdapters || [],
				...hasPluginAdapters ? pluginSerializationAdapters : [],
				ServerFunctionSerializationAdapter
			];
			const requestStartOptions = {
				...startOptions,
				requestMiddleware: startInstance ? startOptions.requestMiddleware : isServerFnRequest ? [defaultCsrfMiddleware] : void 0,
				serializationAdapters
			};
			const flattenedRequestMiddlewares = requestStartOptions.requestMiddleware ? flattenMiddlewares(requestStartOptions.requestMiddleware) : [];
			const executedRequestMiddlewares = new Set(flattenedRequestMiddlewares);
			const getRouter = () => {
				routerPromise ??= (async () => {
					signal.throwIfAborted();
					const requestRouter = await waitForReason(entries.routerEntry.getRouter(), signal);
					let isShell = IS_SHELL_ENV;
					if (IS_PRERENDERING && !isShell) isShell = request.headers.get(HEADERS.TSS_SHELL) === "true";
					const history = createServerHistory(href);
					requestRouter.update({
						history,
						isShell,
						isPrerendering: IS_PRERENDERING,
						origin: requestRouter.options.origin ?? origin,
						defaultSsr: requestStartOptions.defaultSsr,
						serializationAdapters: [...requestStartOptions.serializationAdapters, ...requestRouter.options.serializationAdapters || []],
						basepath: ROUTER_BASEPATH
					});
					router = requestRouter;
					return requestRouter;
				})();
				return routerPromise;
			};
			const handlerType = isServerFnRequest ? "serverFn" : "router";
			const startContext = {
				getRouter,
				startOptions: requestStartOptions,
				request,
				executedRequestMiddlewares,
				handlerType
			};
			let terminal;
			if (isServerFnRequest) {
				const serverFnId = url.pathname.slice(SERVER_FN_BASE.length).split("/")[0];
				if (!serverFnId) throw new Error("Invalid server action param for serverFnId");
				terminal = ({ context }) => runWithStartContext({
					...startContext,
					contextAfterGlobalMiddlewares: context
				}, () => handleServerAction({
					request,
					context: requestOpts?.context,
					serverFnId
				}));
			} else {
				const executeRouter = async (serverContext, matchedRoutes) => {
					if (!/(^|,)\s*(\*\/\*|text\/html)/.test(request.headers.get("Accept") || "*/*")) return normalizeSsrResponse(Response.json({ error: "Only HTML requests are supported here" }, { status: 406 }));
					const manifest = await waitForReason(resolveManifestForRequest({
						request,
						requestInlineCss: requestOpts?.inlineCss,
						getBaseManifest: () => getBaseManifest(matchedRoutes)
					}), signal);
					const earlyHints = createEarlyHintsForRequest({
						onEarlyHints: requestOpts?.onEarlyHints,
						responseLinkHeader: requestOpts?.responseLinkHeader
					});
					earlyHints?.collectStatic({
						manifest,
						matchedRoutes
					});
					const routerInstance = await getRouter();
					attachRouterServerSsrUtils({
						router: routerInstance,
						manifest,
						getRequestAssets: () => getStartContext({ throwIfNotFound: false })?.requestAssets
					});
					routerInstance.options.additionalContext = { serverContext };
					await routerInstance.load({ _signal: signal });
					signal.throwIfAborted();
					if (routerInstance._serverResult?.type === "redirect") return normalizeSsrResponse(routerInstance._serverResult.redirect);
					earlyHints?.collectDynamic(_getRenderedMatches(routerInstance.stores.matches.get()));
					const ctx = getStartContext({ throwIfNotFound: false });
					await routerInstance.serverSsr.dehydrate({
						requestAssets: ctx?.requestAssets,
						signal
					});
					signal.throwIfAborted();
					const responseHeaders = getStartResponseHeaders({ router: routerInstance });
					earlyHints?.appendResponseHeaders(responseHeaders);
					signal.throwIfAborted();
					const disposeLate = createLateResponseDisposer(signal);
					return normalizeSsrResponse(await waitForReason(cb({
						request,
						router: routerInstance,
						responseHeaders
					}), signal, disposeLate, disposeLate));
				};
				terminal = ({ context }) => runWithStartContext({
					...startContext,
					contextAfterGlobalMiddlewares: context
				}, () => handleServerRoutes({
					getRouter,
					request,
					url,
					executeRouter,
					context,
					executedRequestMiddlewares
				}));
			}
			const middlewareResponse = await executeMiddleware(flattenedRequestMiddlewares.map((d) => d.options.server), terminal, {
				request,
				pathname: url.pathname,
				handlerType,
				context: createNullProtoObject(requestOpts?.context)
			}, signal);
			let result;
			try {
				result = await handleRedirectResponse(middlewareResponse, getRouter, signal, isServerFnRequest && request.headers.get("x-tsr-serverFn") === "true");
				if (request.method === "HEAD") result = stripSsrResponseBody(result, "HEAD body stripped");
			} catch (error) {
				disposeResponseResult(middlewareResponse, signal.aborted ? signal.reason : error);
				throw error;
			}
			bindSsrResponseToRequest(router, result, signal);
			signal.throwIfAborted();
			responseOwnsCleanup = result.serverSsrCleanup === "stream";
			return result.response;
		} finally {
			if (router?.serverSsr && !responseOwnsCleanup) router.serverSsr.cleanup();
		}
	};
	return requestHandler(startRequestResolver);
}
var relativeRedirectProtocols = /* @__PURE__ */ new Set();
async function handleRedirectResponse(response, getRouter, signal, serializeRedirect) {
	signal.throwIfAborted();
	const ssrResponse = normalizeSsrResponse(response);
	const redirect = ssrResponse.response;
	if (!isRedirect(redirect)) return ssrResponse;
	const opts = redirect.options;
	const href = redirect.headers.get("Location") || opts.href;
	if (!href && opts.to && typeof opts.to === "string" && !opts.to.startsWith("/")) throw new Error(`Server side redirects must use absolute paths via the 'href' or 'to' options. The redirect() method's "to" property accepts an internal path only. Use the "href" property to provide an external URL. Received: ${JSON.stringify(opts)}`);
	if (!href && [
		"params",
		"search",
		"hash"
	].some((d) => typeof opts[d] === "function")) throw new Error(`Server side redirects must use static search, params, and hash values and do not support functional values. Received functional values for: ${Object.keys(opts).filter((d) => typeof opts[d] === "function").map((d) => `"${d}"`).join(", ")}`);
	signal.throwIfAborted();
	if (href && !isDangerousProtocol(href, relativeRedirectProtocols)) {
		opts.href = href;
		redirect.headers.set("Location", href);
	} else {
		const router = await getRouter();
		signal.throwIfAborted();
		router.resolveRedirect(redirect);
	}
	if (serializeRedirect) {
		const redirectOptions = { ...opts };
		delete redirectOptions.headers;
		const responseHeaders = new Headers(redirect.headers);
		responseHeaders.set("content-type", "application/json");
		return replaceSsrResponse(ssrResponse, Response.json({
			...redirectOptions,
			isSerializedRedirect: true
		}, { headers: responseHeaders }), "redirect response replaced");
	}
	return ssrResponse;
}
function withParsedParams(handler, matchedRoutes) {
	if (!matchedRoutes.some((route) => route.options.params?.parse ?? route.options.parseParams)) return handler;
	return (ctx) => {
		const params = Object.assign(Object.create(null), ctx.params);
		for (const route of matchedRoutes) {
			const parse = route.options.params?.parse ?? route.options.parseParams;
			if (parse) Object.assign(params, parse(params));
		}
		return handler({
			...ctx,
			params
		});
	};
}
async function handleServerRoutes({ getRouter, request, url, executeRouter, context, executedRequestMiddlewares }) {
	const router = await getRouter();
	const pathname = executeRewriteInput(router.rewrite, url).pathname;
	const [matchedRoutes, rawParams, foundRoute] = router.getMatchedRoutes(pathname);
	const isExactMatch = foundRoute && rawParams["**"] === void 0;
	const routeMiddlewares = [];
	let terminalHandler = (ctx) => executeRouter(ctx.context, matchedRoutes);
	let terminalNext;
	for (const route of matchedRoutes) {
		const serverMiddleware = route.options.server?.middleware;
		if (serverMiddleware) {
			const flattened = flattenMiddlewares(serverMiddleware);
			for (const m of flattened) if (!executedRequestMiddlewares.has(m)) routeMiddlewares.push(m.options.server);
		}
	}
	const server = foundRoute?.options.server;
	if (server?.handlers && isExactMatch) {
		const handlers = typeof server.handlers === "function" ? server.handlers({ createHandlers: (d) => d }) : server.handlers;
		const requestMethod = request.method.toUpperCase();
		const handler = requestMethod === "HEAD" ? handlers["HEAD"] ?? handlers["GET"] ?? handlers["ANY"] : handlers[requestMethod] ?? handlers["ANY"];
		if (handler) {
			const mayDefer = !!foundRoute.options.component;
			if (typeof handler !== "function") {
				if (handler.middleware?.length) {
					const handlerMiddlewares = flattenMiddlewares(handler.middleware);
					for (const m of handlerMiddlewares) routeMiddlewares.push(m.options.server);
				}
			}
			const routeHandler = typeof handler === "function" ? handler : handler.handler;
			if (routeHandler) {
				const parsedHandler = withParsedParams(routeHandler, matchedRoutes);
				if (!mayDefer) {
					terminalHandler = parsedHandler;
					terminalNext = throwIfMayNotDefer;
				} else routeMiddlewares.push(parsedHandler);
			}
		}
	}
	return normalizeSsrResponse(await executeMiddleware(routeMiddlewares, terminalHandler, {
		request,
		context,
		params: rawParams,
		pathname,
		handlerType: "router"
	}, request.signal, terminalNext));
}
var server_exports = /* @__PURE__ */ __exportAll({ setCookie: () => setCookie$1 });
var fetch = createStartHandler(defaultStreamHandler);
function createServerEntry(entry) {
	return { async fetch(...args) {
		return await entry.fetch(...args);
	} };
}
var server_default = createServerEntry({ fetch });
//#endregion
export { getServerFnById as a, __exportAll as c, createServerEntry, server_default as default, TSS_SERVER_FUNCTION as i, createMiddleware as n, getRequest as o, createServerFn as r, ssr_exports as s, server_exports as t };
