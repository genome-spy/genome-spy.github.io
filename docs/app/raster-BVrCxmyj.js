import { B as e, Mt as t, er as n, on as r } from "./triangleProjection-DRTzMRoM.js";
import { A as i, B as a, S as o, p as s, s as c, u as l } from "./rasterization-Bv7WFLhb.js";
//#region ../core/src/rendering/facetRows.js
var u = /* @__PURE__ */ new WeakMap();
function d(e) {
	if (Array.isArray(e)) return e;
	let t = u.get(e);
	return t || (t = Array.from(e), u.set(e, t)), t;
}
//#endregion
//#region ../core/src/rendering/immediate/markData.js
var f = [], p = ["x", "y"];
function m({ data: e, start: t, end: n }) {
	if (Array.isArray(e)) {
		let r = t ?? 0, i = n ?? e.length;
		return () => r < i ? e[r++] : void 0;
	}
	if (t !== void 0 || n !== void 0) throw Error("Mark row ranges require indexed data.");
	let r = e[Symbol.iterator]();
	return () => r.next().value;
}
var h = class {
	#e = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	#t = new c(() => this.#e.x, () => this.#e.y, () => this.#e.width, () => this.#e.height);
	#n;
	#r = 0;
	#i = 0;
	#a = NaN;
	#o = NaN;
	#s = NaN;
	resolveFacet(e, t) {
		this.#c(e);
		let n = t.locSize.location, r = t.locSize.size;
		return (this.#a !== n || this.#o !== r || this.#s !== t.pixelToUnit) && (this.#l(n, r, t.pixelToUnit), this.#a = n, this.#o = r, this.#s = t.pixelToUnit), this.#t;
	}
	#c(e) {
		this.#n !== e && (this.#e.x = e.x, this.#r = e.y, this.#e.width = e.width, this.#i = e.height, this.#n = e, this.#a = NaN, this.#o = NaN, this.#s = NaN);
	}
	#l(e, t, n) {
		this.#e.y = this.#r + e * n * this.#i, this.#e.height = t * n * this.#i;
	}
};
function g(e, t) {
	let n = e.unitView.getDataReadout();
	if (!n) throw Error(`Cannot render an uninitialized mark. View: ${e.unitView.getPathString()}`);
	let r = n.getFacetRows(void 0);
	return r?.length ? r : n.getFacetRows(t.facetId);
}
function _(e, t) {
	let n = g(e, t);
	return n ? d(n) : f;
}
function v(e, t, n, r, i) {
	let a = y(e, t, n, r);
	a && i(a, _(e, t));
}
function y(e, t, n, r) {
	let i = t.sampleFacetRenderingOptions ? r.resolveFacet(n, t.sampleFacetRenderingOptions) : n;
	if (b(e, i)) return i;
}
function b(e, t) {
	if (e.properties.clamp && t.height <= 0) return !1;
	for (let n of p) {
		let r = e.encoders[n]?.scale;
		if (r && "gapMapping" in r) {
			let e = n === "x" ? t.width : t.height;
			if (r.gapMapping(e)?.fits === !1) return !1;
		}
	}
	return !0;
}
//#endregion
//#region ../core/src/rendering/immediate/bounds.js
function x(e, t, n) {
	return {
		x1: n?.clipX ? Math.max(0, n.rect.x) : 0,
		y1: n?.clipY ? Math.max(0, n.rect.y) : 0,
		x2: n?.clipX ? Math.min(e, n.rect.x2) : e,
		y2: n?.clipY ? Math.min(t, n.rect.y2) : t
	};
}
function S(e, t, n) {
	let r = n === !0 || n === "x", i = n === !0 || n === "y";
	return {
		x1: r ? t?.clipX ? t.rect.x : e.x : -Infinity,
		y1: i ? t?.clipY ? t.rect.y : e.y : -Infinity,
		x2: r ? t?.clipX ? t.rect.x2 : e.x2 : Infinity,
		y2: i ? t?.clipY ? t.rect.y2 : e.y2 : Infinity
	};
}
function C(e) {
	return e.x1 <= e.x2 && e.y1 <= e.y2;
}
function w(e, t, n) {
	return t < e.x1 || t > e.x2 || n < e.y1 || n > e.y2;
}
function T(e, t, n, r, i, a = 0) {
	return !(Math.max(t, r) + a < e.x1 || Math.min(t, r) - a > e.x2 || Math.max(n, i) + a < e.y1 || Math.min(n, i) - a > e.y2);
}
//#endregion
//#region ../core/src/rendering/color.js
function E(e) {
	let t = O(e), n = Math.max(0, Math.min(1, t.opacity));
	return n === 0 ? [
		0,
		0,
		0,
		0
	] : [
		t.r / 255,
		t.g / 255,
		t.b / 255,
		n
	];
}
function D(e) {
	if (e == null) return 0;
	let { r: t, g: n, b: r, opacity: i } = O(String(e)).clamp(), a = Math.round(i * 255);
	return (t | n << 8 | r << 16 | a << 24) >>> 0;
}
function O(e) {
	let t = n(e);
	if (!t) throw Error("Invalid color: " + e);
	return t.rgb();
}
//#endregion
//#region ../core/src/rendering/immediate/markEncoding.js
var k = /* @__PURE__ */ new WeakMap();
function A(e) {
	let t = k.get(e);
	if (!t) {
		let n = /* @__PURE__ */ new Map([["none", 0]]), r = "none", i = 0;
		t = (e) => {
			if (e !== r) {
				let t = n.get(e);
				t === void 0 && (t = E(e)[3], n.set(e, t)), r = e, i = t;
			}
			return i;
		}, k.set(e, t);
	}
	return t;
}
function j(e, n, r, i, a = !1) {
	let o = n[r], s = n[r + "2"], c = n[r + "Offset"], l = n[r + "2Offset"], u = r == "x" ? e.width : e.height, d = r == "x" ? e.x : e.y + u, f = r == "x" ? u : -u, p = r == "x" ? e.x : e.y, m = p + u, h = P(o), g = s ? P(s) : 0, _ = c ? P(c) : 0, v = l ? P(l) : 0, y = N(o, u, s), b = s && N(s, u, o), x = o.constant && !y ? M(o, i) + h : 0, S = s?.constant && !b ? M(s, i) + g : 0, C = c?.constant ? M(c, i) + _ : 0, w = s && l?.constant ? M(l, i) + v : 0;
	return (e, n) => {
		let r = c && !c.constant ? M(c, e) + _ : C, i = y ? y(e) : o.constant ? x : M(o, e) + h, u = d + i * f + r, T = u;
		if (s) {
			let t = b ? b(e) : s.constant ? S : M(s, e) + g, n = l ? l.constant ? w : M(l, e) + v : r;
			T = d + t * f + n;
		}
		return n[0] = a ? t(u, p, m) : u, n[1] = a ? t(T, p, m) : T, n;
	};
}
function M(e, t) {
	return e(t);
}
function N(e, t, n) {
	let i = e.scale;
	if (!i || !("gapMapping" in i)) return;
	let a = i.gapMapping(t);
	if (!a) return;
	let s = n && (i.type === "index" || i.type === "locus") && o(e.channelDef) && n.branches[0].accessor, c = s ? 0 : .5, l = e.branches.map(({ accessor: e }) => {
		let t = e.channelDef;
		if (r(t)) return e.asNumberAccessor();
		let n = "band" in t ? t.band ?? c : c;
		return (t) => {
			let r = e(t), i = !!s && Number(r) > Number(s(t));
			return a.position(r, n, i);
		};
	});
	return (t) => {
		for (let n = 0; n < l.length; n++) if (e.branches[n].predicate(t)) return l[n](t);
	};
}
function P(e) {
	let t = e.scale;
	if (!t) return 0;
	let n = e.channelDef, r = n && "band" in n ? n.band ?? .5 : .5;
	return i(t, r);
}
function F(e, t) {
	return z(e(t));
}
function I(e, t) {
	let n = t.start ?? 0;
	if (n !== (t.end ?? t.data.length)) return L(e, t.data[n]);
}
function L(t, n) {
	if (!t.constant) return;
	let r = t.branches[0].accessor, i = r.channelDef, a = "value" in i ? i.value : "datum" in i ? i.datum : i;
	if (e(a)) {
		let e = r;
		if (!/^[$A-Z_a-z][$\w]*(?:\s*\.\s*[$A-Z_a-z][$\w]*)*(?:\s*\|\|\s*(?:"(?:[^"\\]|\\.)*"|null))?$/.test(a.expr.trim()) || !e.dependencies?.every((e) => e.batchStable)) return;
	}
	return z(t(n));
}
function R(t, n) {
	return e(n) ? t.unitView.paramRuntime.evaluateAndGet(n) : n;
}
function z(e) {
	return e == null ? "none" : "" + e;
}
//#endregion
//#region ../core/src/rendering/immediate/marks/raster.js
function B(e, t, n, r, i, a, o) {
	return (s, c) => {
		if (o) {
			let e = (c - o.baseline) * o.direction;
			c = s - e, s += e;
		}
		let l = (s - e) / n, u = (c - t) / r;
		return l >= 0 && l < 1 && u >= 0 && u < 1 ? Math.floor(u * a) * i + Math.floor(l * i) : -1;
	};
}
var V = {
	x1: -Infinity,
	y1: -Infinity,
	x2: Infinity,
	y2: Infinity
};
function H(e, t) {
	let n = e.getMarkOccurrences((e) => e instanceof l && e.isPickingParticipant());
	return (e, r, i, a, o) => {
		if (!(e instanceof l)) return;
		let s = n?.get(e);
		return s ? U(s, e, r, t(e, i, a), o) ?? null : null;
	};
}
function U(e, t, n, r, i) {
	let { column: o, row: c } = t.getCellBinding(), l = s(n, o).count, u = s(n, c).count, d;
	for (let o = e.length - 1; o >= 0; o--) {
		let { coords: s, options: c } = e[o];
		if (i && (!c.facetId || !a(i, c.facetId))) continue;
		let f = c.sampleFacetRenderingOptions ? (d ??= new h()).resolveFacet(s, c.sampleFacetRenderingOptions) : s, p = -1;
		if (K(t, {
			coords: f,
			data: [n],
			visibleBounds: V
		}, (e, t, n, i, a, o) => {
			p = B(t, n, i, a, l, u, o)(r.x, r.y);
		}), p >= 0 && (!c.facetId || _(t, c).includes(n))) return p;
	}
}
function W(e, t, n) {
	if (!e.isTriangle) return;
	let r = e.triangleDirection === "down", i = r ? t.y : t.y2, a = r === !!e.encoders.x.scale.props.reverse ? 1 : -1, o = {
		x1: Math.max(n.x1, t.x),
		y1: Math.max(n.y1, t.y),
		x2: Math.min(n.x2, t.x2),
		y2: Math.min(n.y2, t.y2)
	}, s = (o.y2 - i) * a, c = (o.y1 - i) * a, l = Math.min(s, c), u = Math.max(s, c);
	return {
		baseline: i,
		direction: a,
		clip: o,
		sourceBounds: {
			x1: o.x1 + l,
			y1: o.x1 - u,
			x2: o.x2 + u,
			y2: o.x2 - l
		}
	};
}
function G(e, t, n, r, i) {
	let a = Math.min(e, e + n), o = Math.max(e, e + n), s = Math.min(t, t + r), c = Math.max(t, t + r);
	if (!i) return {
		x1: a,
		x2: o,
		y1: s,
		y2: c
	};
	let { baseline: l, direction: u } = i, d = u * (a - c) / 2, f = u * (o - s) / 2;
	return {
		x1: (a + s) / 2,
		x2: (o + c) / 2,
		y1: l + Math.min(d, f),
		y2: l + Math.max(d, f)
	};
}
function K(e, t, n) {
	let { coords: r, visibleBounds: i } = t, a = t.triangle ?? W(e, r, i), o = m(t), c = o();
	if (c === void 0) return 0;
	let l = j(r, e.encoders, "x", c), u = a ? void 0 : j(r, e.encoders, "y", c), d = [0, 0], f = [0, 0], { row: p } = e.getCellBinding(), h = e.encoders.x.scale, g = 0;
	for (let e = c; e !== void 0; e = o()) {
		if (l(e, d), a) {
			let t = s(e, p);
			f[0] = r.x + r.width * h(t.origin), f[1] = r.x + r.width * h(t.origin + t.step * t.count);
		} else u(e, f);
		let [t, o] = d, [c, m] = f, _ = o - t, v = m - c;
		_ && v && Number.isFinite(_) && Number.isFinite(v) && T(a?.sourceBounds ?? i, t, c, o, m) && (n(e, t, c, _, v, a), g++);
	}
	return g;
}
//#endregion
export { g as C, d as E, m as S, v as T, x as _, K as a, w as b, L as c, j as d, R as f, S as g, D as h, W as i, I as l, E as m, H as n, M as o, z as p, G as r, F as s, B as t, A as u, C as v, y as w, h as x, T as y };
