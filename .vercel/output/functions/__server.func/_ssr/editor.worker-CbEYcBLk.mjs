//#region node_modules/.nitro/vite/services/ssr/assets/editor.worker-CbEYcBLk.js
function WorkerWrapper(options) {
	return new Worker("/assets/editor.worker-DH_CR8bN.js", { name: options?.name });
}
//#endregion
export { WorkerWrapper as default };
