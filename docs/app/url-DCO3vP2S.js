//#region ../core/src/utils/url.js
var e = /^([A-Za-z]+:)?\/\//;
function t(t, n) {
	if (n && e.test(n)) return n;
	let i = typeof t == "function" ? t() : t;
	if (!i) return n;
	if (!n) return i;
	if (/[#?]/.test(i)) throw Error(`Cannot append to a url with query or hash. Append: ${n}, base: ${i}`);
	return r(i) + n;
}
function n(e, n, r = i()) {
	let a = typeof e == "function" ? e() : e;
	if (!n) return a;
	try {
		if (a) {
			let e = r ? new URL(a, r).href : new URL(a).href;
			return new URL(n, e).href;
		}
		if (r) return new URL(n, r).href;
	} catch {}
	return t(a, n);
}
function r(e) {
	let t = e.replace(/[^/]*$/, "");
	return t === "" ? void 0 : t.endsWith("://") ? e + "/" : t;
}
function i() {
	if (typeof document < "u" && document.baseURI) return document.baseURI;
	if (typeof window < "u" && window.location?.href) return window.location.href;
}
//#endregion
export { r as n, n as r, t };
