import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { lr as useCurrentUserState, t as RedirectToSignIn } from "./shell-D5CwQKQl.mjs";
import { c as Skeleton } from "./ui-BnkscX1v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gate-R1rUgBhH.js
var import_jsx_runtime = require_jsx_runtime();
function Gate({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return children;
}
//#endregion
export { Gate as t };
