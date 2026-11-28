import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Route$27 } from "./router-BY-EzUKS.mjs";
import { t as ExamPage } from "./exams-CxhJviT1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exams._slug-CaBAfazl.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = function ExamRoute() {
	const { slug } = Route$27.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamPage, { slug });
};
//#endregion
export { SplitComponent as component };
