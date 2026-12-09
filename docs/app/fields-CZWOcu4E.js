import { C as e, t } from "./specError-7ouePmo_.js";
import { A as n, S as r, _ as i, a, c as o, d as s, f as c, o as l, p as u, x as d } from "./block-rFpMRu5Y.js";
//#region ../core/src/data/columnar/fields.js
var f = Object.freeze({}), p = /* @__PURE__ */ new WeakSet(), m = /* @__PURE__ */ new WeakMap();
function h(e) {
	p.add(e);
}
function g(e, t) {
	m.set(e, t);
}
function _(e, t) {
	if (e.selection) return 1;
	let n;
	for (let r of t) {
		if (r.length !== 1) return 1;
		let t = b(e, r[0]);
		if (!t || t.length !== e.length) return 1;
		let i = m.get(t);
		if (i === void 0 || n !== void 0 && i !== n) return 1;
		n = i;
	}
	return n ?? 1;
}
function v(t) {
	return e(t);
}
function y(e, t) {
	let n = v(e);
	return t ? Object.assign(n, { location: t }) : n;
}
function b(e, t) {
	return Object.hasOwn(e.columns, t) ? e.columns[t] : void 0;
}
function x(e, t) {
	let r = b(e, t);
	return n(r) && r.length === e.length ? r : void 0;
}
function S(e, t) {
	return e.length === t && (p.has(e) || ArrayBuffer.isView(e) || n(e) || r(e));
}
function C(e, t) {
	let i = b(e, t);
	return r(i) ? i.length === e.length ? d(i) : void 0 : i && !c(i) && !u(i) && !n(i) && S(i, e.length) ? i : void 0;
}
function w(e, t, n) {
	let r = Object.keys(e.columns).filter((t) => s(e.columns[t], n));
	return /* @__PURE__ */ Error(`Invalid field "${t}". Available fields or properties: ${r.join(", ")}`);
}
function T(e, n, r) {
	r ??= n.location;
	let i = E(e, n);
	return r ? (e) => {
		try {
			return i(e);
		} catch (e) {
			throw t(e, r);
		}
	} : i;
}
function E(e, t) {
	let [a, ...l] = t, d = b(e, a), p = l.length ? k(e, t) : void 0;
	if (p) return (e) => i(p, e);
	let m = n(d) || r(d);
	if (m && !l.length && d.length === e.length) return o(d);
	let h = d && !m && !c(d) && !u(d), g = h && S(d, e.length);
	return h && !l.length ? g ? (e) => d[e] : (t) => {
		if (Object.hasOwn(d, t)) return d[t];
		if (a in f) return Reflect.get(f, a);
		throw w(e, a, t);
	} : (t) => {
		let n;
		if (g) n = d[t];
		else if (d && s(d, t)) n = i(d, t);
		else if (a in f) n = Reflect.get(f, a);
		else if (!l.length) throw w(e, a, t);
		for (let e of l) n = n[e];
		return n;
	};
}
function D(e, t) {
	if (S(t, e.length)) return;
	let r = c(t) || u(t) ? t.presence : t, i = r && !n(t), o = l(e);
	for (let n = 0; n < o; n++) {
		let o = a(e, n);
		if (i ? !Object.hasOwn(r, o) : o >= t.length) return o;
	}
	!e.selection && o === t.length && h(t);
}
function O(e, n, r) {
	let i = b(e, n);
	if (i && !(n in f)) {
		let a = D(e, i);
		if (a !== void 0) throw t(w(e, n, a), r);
		return i;
	}
	let o = T(e, [n], r), s = Array(e.length);
	for (let t = 0, n = l(e); t < n; t++) {
		let n = a(e, t);
		s[n] = o(n);
	}
	return s;
}
function k(e, t) {
	let n = b(e, t[0]);
	for (let e = 1; e < t.length; e++) {
		if (!u(n) || n.presence || !Object.hasOwn(n.fields, t[e])) return;
		n = n.fields[t[e]];
	}
	if (!(t.length > 1 && t.at(-1) in f && D(e, n) !== void 0)) return n;
}
//#endregion
export { D as a, x as c, g as d, O as f, k as i, y as l, _ as n, b as o, v as r, C as s, T as t, h as u };
