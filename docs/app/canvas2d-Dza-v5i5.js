import { Mt as e, Un as t, Ut as n } from "./triangleProjection-DRTzMRoM.js";
import { C as r, o as i, u as a, z as o } from "./rasterization-Bv7WFLhb.js";
import { o as s, s as c } from "./clipOptions-w0Jcfkh9.js";
import { n as l, r as u, t as d } from "./performanceProfiler-CPLEjApa.js";
import { i as f, n as p, r as m } from "./renderingConstants-KU_fiEHa.js";
import { T as h, _ as g, a as _, f as v, g as y, n as b, o as x, r as S, t as C, v as w, x as T } from "./raster-BVrCxmyj.js";
import { C as E, E as D, S as ee, _ as te, c as ne, d as re, f as ie, g as ae, i as oe, l as se, m as O, n as k, p as A, u as j, v as M, w as N, x as P, y as F } from "./order-yJ1WU4DP.js";
import { n as I, r as L, t as R } from "./renderCanvas2D-6-ZotVl9.js";
import { exportCanvas as z, exportRaster as B } from "./rasterExport-CNJrqZGY.js";
import { createCanvas2DSvgRasterizer as V } from "./svgRasterizer-GJvScTf6.js";
//#region ../core/src/rendering/canvas2d/picking/softwarePickingRasterizer.js
var H = 12, U = .5, W = class {
	#e = [];
	#t = [];
	#n = [
		0,
		0,
		0,
		0
	];
	#r = 0;
	#i = 0;
	#a = 0;
	#o = 0;
	#s = 0;
	#c = 0;
	#l = 0;
	#u = 0;
	#d = 0;
	#f = 0;
	constructor(e) {
		this.buffer = e, this.resetClip();
	}
	resetClip() {
		this.#r = 0, this.#i = 0, this.#a = this.buffer.width, this.#o = this.buffer.height;
	}
	resetStatistics() {
		this.#s = 0, this.#c = 0, this.#l = 0, this.#u = 0, this.#d = 0, this.#f = 0;
	}
	getStatistics() {
		return {
			rectangles: this.#s,
			squares: this.#c,
			polygons: this.#l,
			segments: this.#u,
			cubics: this.#d,
			spans: this.#f
		};
	}
	setClip(e, t, n, r) {
		if (!Number.isFinite(e) || !Number.isFinite(t) || !Number.isFinite(n) || !Number.isFinite(r)) throw RangeError("Software picking clip must be finite.");
		this.#r = q(Math.floor(Math.min(e, n)), 0, this.buffer.width), this.#i = q(Math.floor(Math.min(t, r)), 0, this.buffer.height), this.#a = q(Math.ceil(Math.max(e, n)), this.#r, this.buffer.width), this.#o = q(Math.ceil(Math.max(t, r)), this.#i, this.buffer.height);
	}
	fillRect(e, t, n, r, i, a) {
		this.#s++, this.#p(e, t, n, r, i, a);
	}
	#p(e, t, n, r, i, a) {
		let o = t + r, s = n + i;
		if (!Number.isFinite(o) || !Number.isFinite(s) || r == 0 || i == 0) return;
		let c = Math.max(this.#r, Math.floor(Math.min(t, o))), l = Math.max(this.#i, Math.floor(Math.min(n, s))), u = Math.min(this.#a, Math.ceil(Math.max(t, o))), d = Math.min(this.#o, Math.ceil(Math.max(n, s)));
		if (!(c >= u || l >= d)) for (let t = l; t < d; t++) this.#m(e, t, c, u, a);
	}
	fillSquare(e, t, n, r) {
		Number.isFinite(t) && Number.isFinite(n) && r > 0 && Number.isFinite(r) && (this.#c++, this.#h(e, t, n, r));
	}
	fillConvexPolygon(e, t) {
		if (t.length < 6 || t.length % 2 != 0) throw Error("A convex picking polygon requires at least three x/y pairs.");
		this.#l++;
		let n = Infinity, r = -Infinity;
		for (let e = 1; e < t.length; e += 2) {
			let i = t[e];
			if (!Number.isFinite(t[e - 1]) || !Number.isFinite(i)) return;
			n = Math.min(n, i), r = Math.max(r, i);
		}
		let i = Math.max(this.#i, Math.floor(n)), a = Math.min(this.#o, Math.ceil(r)), o = this.#t;
		for (let n = i; n < a; n++) {
			let r = n + .5;
			o.length = 0;
			let i = t.length - 2;
			for (let e = 0; e < t.length; e += 2) {
				let n = t[i], a = t[i + 1], s = t[e], c = t[e + 1];
				(a <= r && r < c || c <= r && r < a) && o.push(n + (r - a) * (s - n) / (c - a)), i = e;
			}
			o.sort((e, t) => e - t);
			for (let t = 0; t + 1 < o.length; t += 2) {
				let r = Math.max(this.#r, Math.floor(o[t])), i = Math.min(this.#a, Math.ceil(o[t + 1]));
				r < i && this.#m(e, n, r, i);
			}
		}
		let s = t.length - 2;
		for (let n = 0; n < t.length; n += 2) this.strokeSegment(e, t[s], t[s + 1], t[n], t[n + 1], 1), s = n;
	}
	strokeSegment(e, t, n, r, i, a, o) {
		if (!(a > 0) || !Number.isFinite(a)) return;
		this.#u++;
		let s = a / 2, c = this.#n;
		if (!ie(t, n, r, i, this.#r - s, this.#i - s, this.#a + s, this.#o + s, c)) return;
		let l = c[2] - c[0], u = c[3] - c[1], d = Math.ceil(Math.max(Math.abs(l), Math.abs(u)));
		if (d == 0) this.#h(e, c[0], c[1], s, o);
		else for (let t = 0; t <= d; t++) {
			let n = t / d;
			this.#h(e, c[0] + l * n, c[1] + u * n, s, o);
		}
	}
	strokeCubic(e, t, n, r, i, a, o, s, c, l, u = U, d) {
		if (!(l > 0) || !Number.isFinite(l) || !(u > 0) || !Number.isFinite(u) || !Number.isFinite(t) || !Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || !Number.isFinite(a) || !Number.isFinite(o) || !Number.isFinite(s) || !Number.isFinite(c)) return;
		this.#d++;
		let f = this.#e;
		for (f.length = 0, f.push(t, n, r, i, a, o, s, c, 0); f.length;) {
			let t = f.pop(), n = f.pop(), r = f.pop(), i = f.pop(), a = f.pop(), o = f.pop(), s = f.pop(), c = f.pop(), p = f.pop();
			if (t >= H || G(p, c, s, o, a, i, r, n, u)) {
				this.strokeSegment(e, p, c, r, n, l, d);
				continue;
			}
			let m = (p + s) / 2, h = (c + o) / 2, g = (s + a) / 2, _ = (o + i) / 2, v = (a + r) / 2, y = (i + n) / 2, b = (m + g) / 2, x = (h + _) / 2, S = (g + v) / 2, C = (_ + y) / 2, w = (b + S) / 2, T = (x + C) / 2, E = t + 1;
			f.push(w, T, S, C, v, y, r, n, E, p, c, m, h, b, x, w, T, E);
		}
	}
	#m(e, t, n, r, i) {
		this.#f++;
		let a = t * this.buffer.width, o = this.buffer.ids;
		if (i) for (let s = n; s < r; s++) i(s + .5, t + .5) && (o[a + s] = e);
		else o.fill(e >>> 0, a + n, a + r);
	}
	#h(e, t, n, r, i) {
		let a = Math.max(this.#r, Math.floor(t - r)), o = Math.max(this.#i, Math.floor(n - r)), s = Math.min(this.#a, Math.ceil(t + r)), c = Math.min(this.#o, Math.ceil(n + r));
		if (a >= s || o >= c) return;
		let l = e >>> 0, u = this.buffer.ids, d = this.buffer.width, f = s - a;
		for (let e = o; e < c; e++) {
			this.#f++;
			let t = e * d + a, n = t + f;
			if (i) for (let t = a; t < s; t++) i(t + .5, e + .5) && (u[e * d + t] = l);
			else if (f > 16) u.fill(l, t, n);
			else for (let e = t; e < n; e++) u[e] = l;
		}
	}
};
function G(e, t, n, r, i, a, o, s, c) {
	let l = o - e, u = s - t, d = l * l + u * u, f = c * c;
	if (d == 0) {
		let o = K(e, t, n, r), s = K(e, t, i, a);
		return Math.max(o, s) <= f;
	}
	let p = u * (n - e) - l * (r - t), m = u * (i - e) - l * (a - t);
	return Math.max(p * p, m * m) <= f * d;
}
function K(e, t, n, r) {
	let i = n - e, a = r - t;
	return i * i + a * a;
}
function q(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
//#endregion
//#region ../core/src/rendering/canvas2d/picking/renderers/index.js
var ce = 1;
function le(e, t) {
	let n = e.getType();
	return e instanceof a ? de(e, t) : n == "arrow" ? fe(e, t) : n == "rect" ? pe(e, t) : n == "point" ? me(e, t) : n == "rule" || n == "tick" ? he(e, t) : n == "link" ? ge(e, t) : n == "text" ? _e(e, t) : 0;
}
function ue(e) {
	let t = e.getType();
	return e instanceof a || t == "rect" || t == "arrow" || t == "point" || t == "rule" || t == "tick" || t == "link" || t == "text";
}
function de(e, t) {
	let n = e.validateRenderingScales();
	if (!(e.getUniformOpacity() > 0)) return 0;
	let r = L(e, n);
	return _(e, t, (n, i, a, o, s, c) => {
		let l = J(e, n);
		if (!l) return;
		let u = S(i, a, o, s, c), d = c?.clip ?? t.visibleBounds, f = Math.max(u.x1, d.x1), p = Math.min(u.x2, d.x2), m = Math.max(u.y1, d.y1), h = Math.min(u.y2, d.y2);
		if (f >= p || m >= h) return;
		let { width: g, height: _, alpha: v } = r(n), y = C(i, a, o, s, g, _, c);
		t.rasterizer.fillRect(l, f, m, p - f, h - m, (e, t) => {
			if (e < f || e >= p || t < m || t >= h) return !1;
			let n = y(e, t);
			return n >= 0 && v[n] > 0;
		});
	});
}
function fe(e, t) {
	let n = e, r = E(n), i = Array(8).fill(0);
	return D(n, r, t, (e) => {
		let a = J(n, e.datum), o = e.strokeWidth / 2;
		r.stem && t.rasterizer.strokeSegment(a, e.tail.x, e.tail.y, e.tip.x, e.tip.y, e.stemHalfWidth * 2 + e.strokeWidth), N(e, (n, r, s, c) => {
			let l = e.headHalfWidth + o, u = n + s.x * o, d = r + s.y * o, f = e.headRepeatFootprint + o, p = n - s.x * f, m = r - s.y * f;
			ve(i, u, d, p, m, c.x, c.y, l), t.rasterizer.fillConvexPolygon(a, i);
		});
	});
}
function pe(e, t) {
	let n = e;
	return O(n, A(n), t, (e) => t.rasterizer.fillRect(J(n, e.datum), e.x, e.y, e.width, e.height));
}
function me(e, t) {
	let n = e, r = v(n, n.properties.minPickingSize);
	return te(n, ae(n), t, (e) => t.rasterizer.fillSquare(J(n, e.datum), e.x, e.y, Math.max(e.boundsRadius, r / 2)));
}
function he(e, t) {
	let n = e, r = j(n);
	return re(n, r, t, (e) => {
		let i = e.x2 - e.x1, a = e.y2 - e.y1, o = r.strokeCap === "square" && e.strokeWidth > 0 ? (e.size / 2 + e.strokeWidth) / Math.hypot(i, a) : 0;
		t.rasterizer.strokeSegment(J(n, e.datum), e.x1 - i * o, e.y1 - a * o, e.x2 + i * o, e.y2 + a * o, Math.max(e.size + 2 * e.strokeWidth, ce));
	});
}
function ge(e, t) {
	let n = e, r = v(n, n.properties.minPickingSize), i = M(n), a = ee(n, i.shape);
	return F(n, i, {
		...t,
		minPickingSize: r
	}, (e) => {
		let { geometry: i } = e;
		if (i.type == "orthogonal") {
			let [a, o, s] = i.points, c = J(n, e.datum), l = Math.max(e.strokeWidth, r) / 2;
			for (let e = 0; e < 2; e++) {
				let n = i.points[e], r = i.points[e + 1], a = Math.abs(r[0] - n[0]), o = Math.abs(r[1] - n[1]);
				(a != 0 || o != 0) && t.rasterizer.fillRect(c, Math.min(n[0], r[0]) - (a == 0 ? l : 0), Math.min(n[1], r[1]) - (o == 0 ? l : 0), a + (a == 0 ? 2 * l : 0), o + (o == 0 ? 2 * l : 0));
			}
			if ((a[0] != o[0] || a[1] != o[1]) && (s[0] != o[0] || s[1] != o[1])) {
				let e = o[0] + l * (Math.sign(o[0] - a[0]) - Math.sign(s[0] - o[0])), n = o[1] + l * (Math.sign(o[1] - a[1]) - Math.sign(s[1] - o[1]));
				t.rasterizer.fillRect(c, Math.min(o[0], e), Math.min(o[1], n), l, l);
			}
			return;
		}
		let [o, s, c, l] = i.points, u = a && P(o, l, a);
		t.rasterizer.strokeCubic(J(n, e.datum), o[0], o[1], s[0], s[1], c[0], c[1], l[0], l[1], Math.max(e.strokeWidth, r), void 0, u ? (e, t) => Math.abs(u.normalX * e + u.normalY * t - u.offset) < u.end : void 0);
	});
}
function _e(e, t) {
	let n = e, r = t.textMetrics ?? n.unitView.context.textMetrics, i = r.requestFont(n.properties), a = oe(r, n.properties);
	return se(n, ne(n), {
		...t,
		fontMeasurement: i,
		measureLogoInkBounds: a
	}, (e) => t.rasterizer.fillConvexPolygon(J(n, e.datum), e.boundsQuad));
}
function ve(e, t, n, r, i, a, o, s) {
	let c = a * s, l = o * s;
	e[0] = t + c, e[1] = n + l, e[2] = r + c, e[3] = i + l, e[4] = r - c, e[5] = i - l, e[6] = t - c, e[7] = n - l;
}
function J(e, t) {
	let n = e.encoders;
	return x(n.uniqueId, t);
}
//#endregion
//#region ../core/src/rendering/canvas2d/picking/softwarePickingViewRenderingContext.js
var ye = class extends i {
	#e = [];
	#t = /* @__PURE__ */ new Set();
	#n;
	#r = new T();
	#i;
	#a = [0, 0];
	constructor(e) {
		super({ picking: !0 }), this.width = e.width, this.height = e.height, this.devicePixelRatio = e.devicePixelRatio, this.getRasterizer = e.getRasterizer, this.textMetrics = e.textMetrics, this.#n = l(), this.#i = e.xIndexManager;
	}
	getDevicePixelRatio() {
		return this.devicePixelRatio;
	}
	pushView(e, t) {
		this.#t.has(e) || (e.onBeforeRender(), this.#t.add(e)), this.#e.push({
			view: e,
			coords: t
		});
	}
	popView(e) {
		if (this.#e.pop()?.view !== e) throw Error("Unbalanced software picking view rendering context stack.");
	}
	renderMark(e, t) {
		if (!e.isPickingParticipant() || !ue(e)) return;
		let n = t.sampleFacetRenderingOptions;
		if (n && (this.#n?.addCount("canvasSampleFacetOccurrences"), !I(n))) {
			this.#n?.addCount("canvasCulledSampleFacetOccurrences");
			return;
		}
		let r = e.unitView.getEffectiveOpacity();
		if (r <= 0) return;
		let i = this.currentCoords, a = s(t), o = c(a, e.properties.clip, i), l = g(this.width, this.height, o);
		if (!w(l)) return;
		let u = y(i, a, e.properties.cullByVisibleRange), d = this.#i?.prepare(e) ?? !1;
		h(e, t, i, this.#r, (t, n) => {
			if (n.length == 0) return;
			let i = 0, a = n.length;
			if (d && this.#i.query(n, this.#a) && (i = this.#a[0], a = this.#a[1], i === a)) return;
			let o = this.getRasterizer();
			o.setClip(l.x1, l.y1, l.x2, l.y2), le(e, {
				rasterizer: o,
				coords: t,
				data: n,
				start: i,
				end: a,
				visibleBounds: l,
				anchorCullBounds: u,
				viewOpacity: r,
				textMetrics: this.textMetrics
			});
		});
	}
	get currentCoords() {
		let e = o(this.#e);
		if (!e) throw Error("No current view in software picking rendering context.");
		return e.coords;
	}
}, Y = 2 ** 31 - 1, be = -(2 ** 31);
function xe(t, n, r, i = r) {
	let a = Array(t);
	a.fill(Y);
	let o = be, s = -Infinity, c = !1, l = Array(t);
	l.fill(0);
	let u = n[0], d = (n[1] - n[0]) / t, f = (n, r) => {
		let i = (n - u) / d, a = Math.floor(i);
		return e(r && a == i ? a - 1 : a, 0, t - 1);
	};
	function p(e, t, n) {
		if (c) return;
		if (t > o) o = t;
		else {
			c = !0;
			return;
		}
		let i = r(e);
		if (!Number.isFinite(i) || i < s) {
			c = !0;
			return;
		}
		s = i;
		let u = f(i, !1);
		a[u] > t && (a[u] = t), l[u] < n && (l[u] = n);
	}
	function m(e, t, n) {
		if (c) return;
		if (t > o) o = t;
		else {
			c = !0, console.debug("Items (vertices) are not ordered properly. Disabling binned index.");
			return;
		}
		let u = r(e), d = i(e);
		if (!Number.isFinite(u) || !Number.isFinite(d) || u < s || d < u) {
			c = !0;
			return;
		}
		s = u;
		let p = f(u, !1), m = u === d ? p : f(d, !0);
		for (let e = p; e <= m; e++) a[e] > t && (a[e] = t), l[e] < n && (l[e] = n);
	}
	let h = (e, t, n = [0, 0]) => {
		let r = f(e, !1), i = f(t, !0), o = a[r], s = Math.max(l[i], o);
		return n[0] = o, n[1] = s, n;
	}, g = () => {
		if (c) return;
		for (let e = 1; e < l.length; e++) l[e] < l[e - 1] && (l[e] = l[e - 1]);
		let e = !0;
		for (let t = a.length - 1; t > 0; t--) e && a[t] == Y ? (a[t] = l[t], e = !1) : a[t - 1] > a[t] && (a[t - 1] = a[t]);
		return h;
	};
	return p.getIndex = g, m.getIndex = g, r == i ? p : m;
}
//#endregion
//#region ../core/src/utils/forEachInBatch.js
var Se = 0;
function Ce(e, t, n = 0, r = e.length) {
	if (r - n > 1e4) Function("data", "visit", "start", "end", `
            // batch loop ${Se++}
            for (let i = start; i < end; i++) {
                visit(data[i], i);
            }
        `)(e, t, n, r);
	else for (let i = n; i < r; i++) t(e[i], i);
}
//#endregion
//#region ../core/src/rendering/xIndex/markXIndex.js
function X(e, t, n = 0, r = t.length) {
	if (n === r) return;
	let i = we(r - n, e.indexDomain, e.xAccessor, e.x2Accessor);
	return Ce(t, (e, t) => i(e, t, t + 1), n, r), i.getIndex();
}
function we(e, t, n, r) {
	return xe(Math.min(256, Math.ceil(Math.sqrt(e))), t, n, r);
}
function Z(e) {
	let n = e.encoders?.x, i = e.encoders?.x2;
	if (!n?.channelDef || !("buildIndex" in n.channelDef) || !n.channelDef.buildIndex || !n.scale || !t(n.scale.type) && !["index", "locus"].includes(n.scale.type) || n.branches.length !== 1 || i && (i.scale !== n.scale || i.branches.length !== 1)) return;
	let a = e.getType();
	if (!(a !== "rect" && a !== "rule" && a !== "tick" && r(e, "x"))) {
		if (a === "link") {
			let t = e.properties.linkShape;
			if (t !== "line" && t !== "diagonal" && t !== "orthogonal" && t !== "dome") return;
		}
		return e.unitView.getScaleResolution("x");
	}
}
function Te(e) {
	let t = Z(e);
	if (!t) return;
	let r = e.encoders.x, i = e.encoders.x2, a = n(r)?.asNumberAccessor();
	if (!a) return;
	let o;
	if (i && (o = n(i)?.asNumberAccessor(), !o)) return;
	let s = t.zoomExtent;
	if (!(!s || !Number.isFinite(s[0]) || !Number.isFinite(s[1]) || s[1] <= s[0])) return {
		xAccessor: a,
		x2Accessor: o,
		scaleResolution: t,
		indexDomain: [s[0], s[1]],
		domainStartOffset: ["index", "locus"].includes(r.scale.type) ? -1 : 0
	};
}
function Ee(e, t) {
	let n = e.scaleResolution.getScale().domain();
	if (n.length !== 2 || !Number.isFinite(n[0]) || !Number.isFinite(n[1]) || n[1] <= n[0]) return !1;
	let r = n[1] - n[0];
	return t[0] = n[0] + e.domainStartOffset - r, t[1] = n[1] + r, !0;
}
//#endregion
//#region ../core/src/rendering/canvas2d/canvasXIndexManager.js
var De = class {
	#e = /* @__PURE__ */ new WeakMap();
	#t = [0, 0];
	#n;
	prepare(e) {
		this.#n = void 0;
		let t = e.unitView.getDataReadout(), n = Z(e), r = n?.zoomExtent, i = this.#e.get(e);
		if (!i || i.readout !== t || i.dataRevision !== t.dataRevision || i.xEncoder !== e.encoders.x || i.x2Encoder !== e.encoders.x2 || i.xScaleResolution !== n || i.xIndexDomainStart !== r?.[0] || i.xIndexDomainEnd !== r?.[1]) {
			let a = Te(e);
			i = {
				readout: t,
				dataRevision: t.dataRevision,
				xEncoder: e.encoders.x,
				x2Encoder: e.encoders.x2,
				xScaleResolution: n,
				xIndexDomainStart: r?.[0],
				xIndexDomainEnd: r?.[1],
				spec: a,
				batches: /* @__PURE__ */ new WeakMap()
			}, this.#e.set(e, i);
		}
		let a = i.spec;
		return !a || !Ee(a, this.#t) ? this.#r() : (this.#n = i, !0);
	}
	query(e, t) {
		let n = this.#n;
		if (!n?.spec) throw Error("Canvas x-index query was not prepared.");
		d("canvasXIndexNativeItems", e.length);
		let r = n.batches.get(e);
		return r === void 0 && (r = X(n.spec, e) ?? null, n.batches.set(e, r), d("canvasXIndexBuilds"), r || d("canvasXIndexRejectedBuilds")), r ? (r(this.#t[0], this.#t[1], t), d("canvasXIndexQueries"), d("canvasXIndexCandidateItems", t[1] - t[0]), t[0] === t[1] && d("canvasXIndexEmptyRanges"), !0) : this.#r();
	}
	#r() {
		return d("canvasXIndexFallbackQueries"), !1;
	}
}, Oe = class {
	constructor(e) {
		this.viewRoot = e.viewRoot, this.context = e.context, this.surface = e.surface, this.textMetrics = e.textMetrics, this.getBackground = e.getBackground, this.broadcast = e.broadcast, this.onLayoutComputed = e.onLayoutComputed, this.layoutResult = void 0, this.pickingRasterizer = void 0, this.dirtyPickingBuffer = !0, this.xIndexManager = new De(), this.opacityLayers = [];
	}
	computeLayout() {
		this.broadcast("layout");
		let e = f(this.viewRoot, this.surface);
		e && (this.layoutResult = e.layoutResult, this.dirtyPickingBuffer = !0, this.onLayoutComputed(e.layoutResult), this.broadcast("layoutComputed"));
	}
	renderAll() {
		let e = this.layoutResult;
		if (!e) return;
		let t = this.surface.getLogicalCanvasSize();
		if (isNaN(t.width) || isNaN(t.height)) return;
		let n = l();
		n?.beginFrame("canvas");
		try {
			u("render", () => R({
				layoutResult: e,
				context: this.context,
				width: t.width,
				height: t.height,
				devicePixelRatio: this.surface.getDevicePixelRatio(),
				background: this.getBackground(),
				paint: !0,
				textMetrics: this.textMetrics,
				xIndexManager: this.xIndexManager,
				opacityLayers: this.opacityLayers
			})), this.dirtyPickingBuffer = !0;
		} finally {
			n?.endFrame();
		}
	}
	renderPickingFramebuffer() {
		let e = this.layoutResult;
		if (!this.dirtyPickingBuffer || !e) return;
		let t = this.surface.getLogicalCanvasSize();
		if (isNaN(t.width) || isNaN(t.height)) return;
		this.surface.clearPickingBuffer();
		let n = this.pickingRasterizer, r = !1, i = new ye({
			width: t.width,
			height: t.height,
			devicePixelRatio: this.surface.getDevicePixelRatio(),
			textMetrics: this.textMetrics,
			getRasterizer: () => (n || (n = new W(this.surface.getPickingBuffer()), this.pickingRasterizer = n), r ||= (n.resetClip(), n.resetStatistics(), !0), n),
			xIndexManager: this.xIndexManager
		}), a = l();
		a?.beginFrame("canvas", "picking");
		try {
			u("picking", () => e.collectRenderCommands(i)), this.dirtyPickingBuffer = !1, r && ke(n, a);
		} finally {
			a?.endFrame();
		}
	}
	createPickingBufferVisualization() {
		return this.dirtyPickingBuffer = !0, this.renderPickingFramebuffer(), this.surface.createPickingBufferVisualization();
	}
};
function ke(e, t) {
	if (!t) return;
	let n = e.getStatistics();
	t.addCount("pickingRectangles", n.rectangles), t.addCount("pickingSquares", n.squares), t.addCount("pickingPolygons", n.polygons), t.addCount("pickingSegments", n.segments), t.addCount("pickingCubics", n.cubics), t.addCount("pickingSpans", n.spans);
}
//#endregion
//#region ../core/src/rendering/canvas2d/picking/softwarePickingBuffer.js
var Q = /* @__PURE__ */ new Uint32Array(), Ae = class {
	#e = Q;
	width = 0;
	height = 0;
	constructor(e = 0, t = 0) {
		this.resize(e, t);
	}
	get ids() {
		return this.#e;
	}
	resize(e, t) {
		let n = $(e, "width"), r = $(t, "height");
		if (n == this.width && r == this.height) return !1;
		let i = n * r;
		if (!Number.isSafeInteger(i)) throw RangeError("Software picking buffer is too large.");
		return this.width = n, this.height = r, this.#e = i ? new Uint32Array(i) : Q, !0;
	}
	clear() {
		this.#e.fill(0);
	}
	read(e, t) {
		if (!Number.isFinite(e) || !Number.isFinite(t)) return 0;
		let n = Math.floor(e), r = Math.floor(t);
		return n < 0 || r < 0 || n >= this.width || r >= this.height ? 0 : this.#e[r * this.width + n];
	}
	dispose() {
		this.width = 0, this.height = 0, this.#e = Q;
	}
};
function $(e, t) {
	if (!Number.isFinite(e) || e < 0) throw RangeError(`Software picking buffer ${t} must be a finite nonnegative number.`);
	return Math.floor(e);
}
//#endregion
//#region ../core/src/rendering/canvas2d/canvas2DSurface.js
var je = class {
	#e;
	#t;
	#n;
	#r = !1;
	constructor(e) {
		let t = document.createElement("canvas"), n = t.getContext("2d");
		if (!n) throw Error("Unable to initialize a Canvas2D rendering context.");
		this.canvas = t, this.context = n, e.container.appendChild(t);
		try {
			this.#e = new m(e.container, t, e.sizeSource, () => {
				this.#i() && e.onCanvasResize();
			}), this.#i();
		} catch (e) {
			throw this.#e?.finalize(), t.remove(), e;
		}
	}
	invalidateSize() {
		return this.#e.invalidate(), this.#i();
	}
	#i() {
		let e = this.getLogicalCanvasSize(), t = this.#e.getPhysicalCanvasSize(e);
		return this.#t?.logicalWidth == e.width && this.#t.logicalHeight == e.height && this.#t.physicalWidth == t.width && this.#t.physicalHeight == t.height ? !1 : (this.canvas.style.width = `${e.width}px`, this.canvas.style.height = `${e.height}px`, this.canvas.width = t.width, this.canvas.height = t.height, this.#t = {
			logicalWidth: e.width,
			logicalHeight: e.height,
			physicalWidth: t.width,
			physicalHeight: t.height
		}, this.#n?.resize(e.width, e.height), !0);
	}
	getLogicalCanvasSize() {
		return this.#e.getLogicalCanvasSize();
	}
	getDevicePixelRatio() {
		return this.#e.getDevicePixelRatio();
	}
	getPickingBuffer() {
		if (this.#r) throw Error("Canvas2D surface has been finalized.");
		let e = this.getLogicalCanvasSize();
		return this.#n ??= new Ae(e.width, e.height), this.#n;
	}
	clearPickingBuffer() {
		this.#n?.clear();
	}
	readPickingId(e, t) {
		return this.#r ? 0 : this.#n?.read(e, t) ?? 0;
	}
	createPickingBufferVisualization() {
		if (this.#r) return;
		let e = this.getPickingBuffer(), t = document.createElement("canvas");
		t.width = e.width, t.height = e.height;
		let n = t.getContext("2d");
		if (!n) throw Error("Unable to initialize a Canvas2D picking visualization context.");
		if (e.width > 0 && e.height > 0) {
			let t = n.createImageData(e.width, e.height);
			for (let n = 0; n < e.ids.length; n++) {
				let r = e.ids[n], i = n * 4;
				if (r != 0) {
					let e = Math.imul(r ^ r >>> 16, 73244475);
					t.data[i] = 64 + (e & 127), t.data[i + 1] = 64 + (e >>> 8 & 127), t.data[i + 2] = 64 + (e >>> 16 & 127);
				}
				t.data[i + 3] = 255;
			}
			n.putImageData(t, 0, 0);
		}
		return t;
	}
	finalize() {
		this.#r || (this.#r = !0, this.#n?.dispose(), this.#n = void 0, this.#e.finalize(), this.canvas.remove());
	}
};
//#endregion
//#region ../core/src/rendering/canvas2d/index.js
function Me(e) {
	let t = new je(e), n = k(e.container.ownerDocument);
	return {
		surface: t,
		textMetrics: n,
		createRenderCoordinator: (e) => new Oe({
			...e,
			surface: t,
			context: t.context,
			textMetrics: n
		}),
		exportCanvas: (e) => z({
			...e,
			liveSize: t.getLogicalCanvasSize(),
			liveDevicePixelRatio: t.getDevicePixelRatio(),
			textMetrics: n
		}),
		exportRaster: (e) => B({
			...e,
			liveSize: t.getLogicalCanvasSize(),
			liveDevicePixelRatio: t.getDevicePixelRatio(),
			textMetrics: n
		}),
		rasterizeSvgRuns: (e) => V()(e),
		readPickingId: (e, n) => t.readPickingId(e, n),
		createCellIndexResolver: (e) => b(e, (e, t, n) => p(t, n))
	};
}
//#endregion
export { Me as createCanvas2DRenderingBackend };
