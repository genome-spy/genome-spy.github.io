//#region ../core/src/utils/debounce.js
function e(e, t, n = !0) {
	let r, i = (e) => void 0, a = function(...a) {
		return new Promise((o, s) => {
			n && i("debounced"), clearTimeout(r), i = s, r = setTimeout(() => {
				clearTimeout(r), i = (e) => void 0, o(e(...a));
			}, typeof t == "function" ? t() : t);
		});
	};
	return a.cancel = () => {
		clearTimeout(r), n && i("debounced"), i = (e) => void 0;
	}, a;
}
//#endregion
export { e as t };
