//#region ../core/node_modules/vega-util/build/vega-util.js
function e(e, t, n) {
	return e.fields = t || [], e.fname = n, e;
}
function t(e) {
	return e == null ? null : e.fields;
}
function n(e) {
	return e.length === 1 ? r(e[0]) : i(e);
}
var r = (e) => function(t) {
	return t[e];
}, i = (e) => {
	let t = e.length;
	return function(n) {
		for (let r = 0; r < t; ++r) n = n[e[r]];
		return n;
	};
};
function a(e) {
	throw Error(e);
}
function o(e) {
	let t = [], n = e.length, r = null, i = 0, o = "", s, c, l;
	e += "";
	function u() {
		t.push(o + e.substring(s, c)), o = "", s = c + 1;
	}
	for (s = c = 0; c < n; ++c) if (l = e[c], l === "\\") o += e.substring(s, c++), s = c;
	else if (l === r) u(), r = null, i = -1;
	else if (r) continue;
	else s === i && l === "\"" || s === i && l === "'" ? (s = c + 1, r = l) : l === "." && !i ? c > s ? u() : s = c + 1 : l === "[" ? (c > s && u(), i = s = c + 1) : l === "]" && (i || a("Access path missing open bracket: " + e), i > 0 && u(), i = 0, s = c + 1);
	return i && a("Access path missing closing bracket: " + e), r && a("Access path missing closing quote: " + e), c > s && (c++, u()), t;
}
function s(t, r, i) {
	let a = o(t);
	return t = a.length === 1 ? a[0] : t, e((i && i.get || n)(a), [t], r || t);
}
s("id");
var c = e((e) => e, [], "identity");
e(() => 0, [], "zero"), e(() => 1, [], "one"), e(() => !0, [], "true"), e(() => !1, [], "false"), [...Object.getOwnPropertyNames(Object.prototype).filter((e) => typeof Object.prototype[e] == "function")];
var l = Array.isArray;
function u(e) {
	return e === Object(e);
}
function d(e) {
	return e[e.length - 1];
}
function f(e) {
	return e == null || e === "" ? null : +e;
}
var p = (e) => (t) => e * Math.exp(t), m = (e) => (t) => Math.log(e * t), h = (e) => (t) => Math.sign(t) * Math.log1p(Math.abs(t / e)), g = (e) => (t) => Math.sign(t) * Math.expm1(Math.abs(t)) * e, _ = (e) => (t) => t < 0 ? -((-t) ** +e) : t ** +e;
function v(e, t, n, r) {
	let i = n(e[0]), a = n(d(e)), o = (a - i) * t;
	return [r(i - o), r(a - o)];
}
function y(e, t) {
	return v(e, t, f, c);
}
function b(e, t) {
	var n = Math.sign(e[0]);
	return v(e, t, m(n), p(n));
}
function x(e, t, n) {
	return v(e, t, _(n), _(1 / n));
}
function S(e, t, n, r, i) {
	let a = r(e[0]), o = r(d(e)), s = t == null ? (a + o) / 2 : r(t);
	return [i(s + (a - s) * n), i(s + (o - s) * n)];
}
function C(e, t, n) {
	return S(e, t, n, f, c);
}
function w(e, t, n) {
	let r = Math.sign(e[0]);
	return S(e, t, n, m(r), p(r));
}
function T(e, t, n, r) {
	return S(e, t, n, _(r), _(1 / r));
}
function E(e, t, n, r) {
	return S(e, t, n, h(r), g(r));
}
function D(e) {
	return e == null ? [] : l(e) ? e : [e];
}
function O(e, t, n) {
	let r = e[0], i = e[1], a;
	return i < r && (a = i, i = r, r = a), a = i - r, a >= n - t ? [t, n] : [r = Math.min(Math.max(r, t), n - a), r + a];
}
function k(e) {
	return typeof e == "function";
}
var A = "descending";
function j(n, r, i) {
	i ||= {}, r = D(r) || [];
	let a = [], o = [], c = {}, l = i.comparator || N;
	return D(n).forEach((e, n) => {
		e != null && (a.push(r[n] === A ? -1 : 1), o.push(e = k(e) ? e : s(e, null, i)), (t(e) || []).forEach((e) => c[e] = 1));
	}), o.length === 0 ? null : e(l(o, a), Object.keys(c));
}
var M = (e, t) => (e < t || e == null) && t != null ? -1 : (e > t || t == null) && e != null ? 1 : (t = t instanceof Date ? +t : t, (e = e instanceof Date ? +e : e) !== e && t === t ? -1 : +(t !== t && e === e)), N = (e, t) => e.length === 1 ? P(e[0], t[0]) : F(e, t, e.length), P = (e, t) => function(n, r) {
	return M(e(n), e(r)) * t;
}, F = (e, t, n) => (t.push(0), function(r, i) {
	let a, o = 0, s = -1;
	for (; o === 0 && ++s < n;) a = e[s], o = M(a(r), a(i));
	return o * t[s];
});
function I(e, t, n, r) {
	let i = t[0], a = t[t.length - 1], o;
	return i > a && (o = i, i = a, a = o), n = n === void 0 || n, r = r === void 0 || r, (n ? i <= e : i < e) && (r ? e <= a : e < a);
}
function L(e) {
	return typeof e == "boolean";
}
function R(e) {
	return typeof e == "number";
}
function z(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}
function B(e) {
	return typeof e == "string";
}
function V(e, t) {
	let n = e[0], r = d(e), i = +t;
	return i ? i === 1 ? r : n + i * (r - n) : n;
}
function H(e) {
	return e && d(e) - e[0] || 0;
}
function U(e) {
	return l(e) ? `[${e.map((e) => e === null ? "null" : U(e))}]` : u(e) || B(e) ? JSON.stringify(e).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029") : e;
}
function W(e) {
	let t = {}, n = e.length;
	for (let r = 0; r < n; ++r) t[e[r]] = !0;
	return t;
}
//#endregion
//#region ../core/src/utils/specError.js
function G(e) {
	let t = /* @__PURE__ */ new Set();
	for (; e instanceof Error && !t.has(e);) {
		t.add(e);
		let n = e.specLocation;
		if (n) return n;
		e = e.cause;
	}
}
function K(e, t) {
	return e instanceof Error && t && !G(e) && Object.assign(e, { specLocation: t }), e;
}
//#endregion
export { o as C, T as D, w as E, E as O, H as S, C as T, V as _, M as a, x as b, a as c, L as d, k as f, B as g, z as h, e as i, I as l, u as m, G as n, O as o, R as p, U as r, j as s, K as t, l as u, y as v, W as w, d as x, b as y };
