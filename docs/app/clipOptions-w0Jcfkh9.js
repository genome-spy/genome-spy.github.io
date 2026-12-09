import { m as e } from "./specError-7ouePmo_.js";
//#region ../core/src/utils/propertyCacher.js
var t = Symbol("cacheMap");
function n(e, t, n) {
	let r = o(e).get(t);
	return r === void 0 && (r = n(t), o(e).set(t, r)), r;
}
function r(e, t) {
	o(e).delete(t);
}
function i(e, t) {
	let n = o(e);
	for (let e of n.keys()) e.startsWith(t) && n.delete(e);
	o(e).delete(t);
}
function a(e) {
	e[t] = /* @__PURE__ */ new Map();
}
function o(e) {
	return e[t] || a(e), e[t];
}
//#endregion
//#region ../core/src/config/mergeConfig.js
function s(t) {
	return e(t) && !Array.isArray(t) && !("expr" in t && typeof t.expr == "string");
}
function c(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) t[n] = l(r);
	return t;
}
function l(e) {
	return Array.isArray(e) ? e.map(l) : s(e) ? c(e) : e;
}
function u(e, t) {
	for (let [n, r] of Object.entries(t)) {
		if (r === void 0) continue;
		let t = e[n];
		s(r) && s(t) ? u(t, r) : e[n] = l(r);
	}
	return e;
}
function d(e) {
	let t = {};
	for (let n of e) n && u(t, n);
	return t;
}
//#endregion
//#region ../core/src/view/renderingContext/clipOptions.js
function f(e) {
	if (e.clip) return e.clip;
	if (e.clipRect) return {
		rect: e.clipRect,
		clipX: !0,
		clipY: !0
	};
}
function p(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.clipX === t.clipX && e.clipY === t.clipY && e.rect.equals(t.rect);
}
function m(e, t, n) {
	return t || n ? {
		rect: e,
		clipX: t,
		clipY: n
	} : void 0;
}
function h(e, t) {
	return t ? t.clipX && t.clipY ? e.intersect(t.rect) : t.clipX ? e.intersectX(t.rect) : t.clipY ? e.intersectY(t.rect) : e : e;
}
function g(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = e.clipX || t.clipX, r = e.clipY || t.clipY, i = e.clipX && t.clipX ? e.rect.intersectX(t.rect) : t.clipX ? t.rect : e.rect, a = e.clipY && t.clipY ? e.rect.intersectY(t.rect) : t.clipY ? t.rect : e.rect;
	return m(e.rect.modify({
		x: () => i.x,
		y: () => a.y,
		width: () => i.width,
		height: () => a.height
	}), n, r);
}
function _(e, t) {
	if (e === !0) return m(t, !0, !0);
	if (e === "x") return m(t, !0, !1);
	if (e === "y") return m(t, !1, !0);
}
function v(e) {
	let t = !1, n = !0, r = !0, i = !1;
	return e.visit((e) => {
		let a = e.mark;
		if (a) {
			t = !0;
			let e = a.properties.clip;
			n &&= e === !0 || e === "x", r &&= e === !0 || e === "y", i ||= e === !0 || e === "x" || e === "y";
		}
	}), {
		clipX: t && n,
		clipY: t && r,
		all: n && r,
		any: i
	};
}
function y(e, t, n) {
	if (t !== "never") return g(e, _(t, n));
}
//#endregion
export { v as a, d as c, r as d, i as f, m as i, n as l, p as n, f as o, g as r, y as s, h as t, a as u };
