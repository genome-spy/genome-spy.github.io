//#region ../core/src/data/columnar/dictionaryColumn.js
var e = /* @__PURE__ */ new WeakMap();
function t(e = !1) {
	return { remaining: e ? 262144 : 2e6 };
}
function n(e, t) {
	return new (t <= 256 ? Uint8Array : t <= 65536 ? Uint16Array : Uint32Array)(e);
}
function r(e, t, n) {
	return {
		kind: "dictionary",
		length: e.length,
		codes: e,
		dictionary: t,
		validity: n
	};
}
function i(e) {
	return e?.kind === "dictionary";
}
function a(t, n) {
	let i = t.length;
	if (i < 128 || i > n.remaining || typeof t[0] != "string" && t[0] !== null) return;
	let a = Math.min(256, Math.floor(i / 8)), o = Math.min(512, i), s = new Uint8Array(o), c = [], l = /* @__PURE__ */ new Map(), u = 0, d = 0;
	for (; d < i; d++) {
		let e = t[d];
		if (typeof e != "string" && e !== null) break;
		let n = e, r = (n?.length ?? 0) + 1;
		if (r > i) break;
		let f = l.get(n);
		if (f === void 0) {
			if (u += r, c.length === a || u > i) break;
			f = c.length, c.push(n), l.set(n, f);
		}
		if (d === o) {
			let e = new Uint8Array(i);
			e.set(s), s = e;
		}
		s[d] = f;
	}
	if (n.remaining -= Math.min(d + 1, i), d === i) {
		let t = r(s, Object.freeze(c));
		return e.set(t, c), t;
	}
}
function o(e, t) {
	return !!(e[t >>> 3] & 1 << (t & 7));
}
function s(e, t, n) {
	return e ??= new Uint8Array(Math.ceil(t / 8)).fill(255), e[n >>> 3] &= ~(1 << (n & 7)), e;
}
function c(t, n) {
	let r = !n && e.get(t);
	if (r) return r;
	let { codes: i, dictionary: a, validity: s } = t, c = new Uint8Array(a.length), l = [], u = n?.length ?? i.length;
	for (let e = 0; e < u; e++) {
		let t = n ? n[e] : e;
		if (s && !o(s, t)) continue;
		let r = i[t];
		if (c[r] === 0 && (c[r] = 1, l.push(a[r]), l.length === a.length)) break;
	}
	return n || e.set(t, l), l;
}
function l({ codes: e, dictionary: t, validity: n }) {
	return n ? (r) => o(n, r) ? t[e[r]] : null : (n) => t[e[n]];
}
function u({ codes: e, dictionary: t, validity: n }, i) {
	let a = e.constructor, c = new a(i.length), l;
	for (let t = 0; t < i.length; t++) {
		let r = i[t];
		r < 0 || n && !o(n, r) ? l = s(l, i.length, t) : c[t] = e[r];
	}
	return r(c, t, l);
}
//#endregion
//#region ../core/src/data/columnar/lazyStringColumn.js
function d(e, t) {
	return {
		kind: "lazyString",
		length: e,
		backing: { data: t }
	};
}
function f(e) {
	return e?.kind === "lazyString";
}
function p({ backing: e, length: t, selection: n }, r) {
	if (r < 0 || r >= t) return;
	let i = n?.[r] ?? r;
	if (i < 0) return null;
	let { data: a } = e;
	return "read" in a ? a.read(i) : a[i];
}
function m(e) {
	if (f(e) && !e.selection) {
		let { data: t } = e.backing;
		if (!("decodeAll" in t)) return t;
	}
}
function h({ backing: e }) {
	let { data: t } = e;
	return "decodeAll" in t ? e.data = t.decodeAll() : t;
}
function g(e, t) {
	let n = Array.from(t, (t) => t < 0 ? -1 : e.selection?.[t] ?? t);
	return {
		...e,
		length: t.length,
		selection: n
	};
}
//#endregion
//#region ../core/src/data/columnar/nestedColumns.js
function _(e, t, n) {
	if (Object.values(t).some((t) => t.length !== e) || n && n.length !== e) throw Error("Struct column lengths must align.");
	return {
		kind: "struct",
		length: e,
		fields: t,
		presence: n
	};
}
function v(e, t, { indices: n, presence: r } = {}) {
	let i = e.length - 1, a = n?.length ?? t.length;
	if (i < 0 || e[i] > a || r && r.length !== i) throw Error("List offsets must be within their values.");
	for (let t = 0; t < i; t++) if (e[t] > e[t + 1]) throw Error("List offsets must be nondecreasing.");
	if (n) {
		for (let r = e[0]; r < e[i]; r++) if (n[r] >= t.length) throw Error("List indices must be within their values.");
	}
	return {
		kind: "list",
		length: i,
		values: t,
		offsets: e,
		indices: n,
		presence: r
	};
}
function y(e, t) {
	return {
		length: e.length,
		columns: {},
		root: e,
		file: t
	};
}
function b(e) {
	return e?.kind === "list";
}
function x(e) {
	return e?.kind === "struct";
}
function S(e, t) {
	return i(e) || f(e) ? t >= 0 && t < e.length : b(e) || x(e) ? e.presence ? Object.hasOwn(e.presence, t) : t >= 0 && t < e.length : Object.hasOwn(e, t);
}
function C(e, t) {
	let n = e.selection?.[t] ?? t;
	return !e.presence || e.presence[t] === !0 ? e.offsets[n + 1] - e.offsets[n] : 0;
}
function w(e, t, n) {
	let r = e.offsets[e.selection?.[t] ?? t] + n;
	return e.indices?.[r] ?? r;
}
function T(e, t, n) {
	if (n < 0 || n >= C(e, t)) return;
	let r = w(e, t, n);
	return S(e.values, r) ? O(e.values, r) : void 0;
}
function E(e, t) {
	let n = [];
	for (let [r, i] of e) S(i, t) && n.push([r, O(i, t)]);
	return Object.fromEntries(n);
}
function D(e) {
	if (!e) return () => void 0;
	if (i(e)) return l(e);
	if (f(e)) {
		let t = m(e);
		return t ? (e) => t[e] : (t) => p(e, t);
	}
	return b(e) || x(e) ? (t) => O(e, t) : (t) => e[t];
}
function O(e, t) {
	if (f(e)) return p(e, t);
	if (i(e)) return !e.validity || o(e.validity, t) ? e.dictionary[e.codes[t]] : null;
	if (b(e)) {
		if (e.presence && e.presence[t] !== !0) return e.presence[t];
		let n = e.selection?.[t] ?? t, r = e.offsets[n], i = Array(e.offsets[n + 1] - r), { indices: a, values: o } = e;
		if (!a && ArrayBuffer.isView(o)) {
			for (let e = 0; e < i.length; e++) i[e] = o[r + e];
			return i;
		}
		for (let e = 0; e < i.length; e++) {
			let t = a?.[r + e] ?? r + e;
			S(o, t) && (i[e] = O(o, t));
		}
		return i;
	}
	return x(e) ? e.presence && e.presence[t] !== !0 ? e.presence[t] : E(Object.entries(e.fields), t) : e[t];
}
function k(e, t, n = !1) {
	if (f(e)) return g(e, t);
	if (i(e)) return u(e, t);
	if (b(e) || x(e)) {
		let r;
		for (let i = 0; i < t.length; i++) {
			let a = t[i];
			(a < 0 || e.presence && e.presence[a] !== !0) && (r ??= Array(t.length).fill(!0), a < 0 ? r[i] = null : n || S(e, a) ? r[i] = e.presence[a] : delete r[i]);
		}
		if (x(e)) return _(t.length, A(e.fields, t), r);
		let i = Uint32Array.from(t, (t) => t < 0 ? 0 : e.selection?.[t] ?? t);
		return {
			...e,
			length: t.length,
			selection: i,
			presence: r
		};
	}
	let r = Array(t.length);
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		a < 0 ? r[i] = null : (n || Object.hasOwn(e, a)) && (r[i] = e[a]);
	}
	return r;
}
function A(e, t) {
	return Object.fromEntries(Object.entries(e).map(([e, n]) => [e, k(n, t)]));
}
//#endregion
//#region ../core/src/data/columnar/block.js
var j = /* @__PURE__ */ new WeakSet();
function M(e) {
	return e.selection?.length ?? e.length;
}
function N(e, t) {
	return e.selection?.[t] ?? t;
}
function P(e) {
	if (e.root) throw Error("Flatten a root list before reading record rows.");
	return Object.entries(e.columns);
}
function F(e, t) {
	return E(P(e), t);
}
function I(e) {
	let t = P(e);
	return (e) => E(t, e);
}
function* L(e) {
	for (let t of e) {
		let e = M(t);
		if (!e) continue;
		let n = P(t);
		for (let r = 0; r < e; r++) yield E(n, N(t, r));
	}
}
function R(e, t) {
	return e.map((e) => ({
		...e,
		blocks: e.blocks.map((n) => t(n, e))
	}));
}
function z(e) {
	let t = e.selection;
	if (!t || j.has(t)) return e;
	let n = 1;
	for (; n < t.length && t[n - 1] < t[n];) n++;
	return n >= t.length || new Set(t).size === t.length ? (j.add(t), e) : {
		...e,
		length: t.length,
		columns: A(e.columns, t),
		selection: void 0
	};
}
//#endregion
export { i as A, d as C, r as D, t as E, c as M, a as O, f as S, n as T, O as _, N as a, _ as b, D as c, S as d, b as f, C as g, w as h, L as i, o as j, s as k, k as l, v as m, R as n, M as o, x as p, F as r, z as s, I as t, A as u, T as v, h as w, m as x, y };
