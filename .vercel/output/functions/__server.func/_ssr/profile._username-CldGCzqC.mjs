import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as PublicProfilePage } from "./v11-CwXm4Yq7.mjs";
import { c as Route$25 } from "./router-Bok4CN1E.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._username-CldGCzqC.js
var import_jsx_runtime = require_jsx_runtime();
function PublicProfile() {
	const { username } = Route$25.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicProfilePage, { username });
}
//#endregion
export { PublicProfile as component };
