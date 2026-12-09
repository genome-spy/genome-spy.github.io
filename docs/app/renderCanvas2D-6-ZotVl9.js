import { Mt as e, gn as t, k as n, or as r, pn as i, tr as a } from "./triangleProjection-DRTzMRoM.js";
import { B as o, d as s, f as c, o as l, u, z as d } from "./rasterization-Bv7WFLhb.js";
import { a as f, l as p, o as m, s as h } from "./clipOptions-w0Jcfkh9.js";
import { t as g } from "./warning-CpIIpk8e.js";
import { n as _ } from "./performanceProfiler-CPLEjApa.js";
import { T as v, _ as y, a as b, f as x, g as S, h as C, i as w, l as T, o as E, p as D, u as O, v as k, x as ee } from "./raster-BVrCxmyj.js";
import { C as te, S as ne, T as re, _ as ie, a as ae, b as oe, c as se, d as ce, g as le, h as A, i as j, l as M, m as N, p as P, s as F, t as I, u as L, v as R, x as z, y as B } from "./order-yJ1WU4DP.js";
//#region ../core/src/rendering/canvas2d/renderers/arrow.js
function V(e, t) {
	let n = e, r = t.context, i = n.encoders, a = te(n);
	r.lineJoin = "miter";
	let o = T(i.fill, t), s = T(i.stroke, t), c, l;
	return re(n, a, t, (e) => {
		e.headShapeFallback && t.warn(`Canvas2D rendered unsupported arrow headShape "${a.headShape}" as a triangle.`), r.beginPath();
		for (let t of e.boundaryLoops) {
			let e = t[0];
			r.moveTo(e.x, e.y);
			for (let e = 1; e < t.length; e++) r.lineTo(t[e].x, t[e].y);
			r.closePath();
		}
		let n = o ?? D(i.fill(e.datum)), u = E(i.fillOpacity, e.datum) * t.viewOpacity;
		n != "none" && u > 0 && (c != n && (r.fillStyle = n, c = n), r.globalAlpha = u, r.fill());
		let d = s ?? D(i.stroke(e.datum)), f = E(i.strokeOpacity, e.datum) * t.viewOpacity;
		d != "none" && f > 0 && e.strokeWidth > 0 && (l != d && (r.strokeStyle = d, l = d), r.globalAlpha = f, r.lineWidth = e.strokeWidth, r.stroke());
	}, s);
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/link.js
function H(e, t) {
	let n = e, r = t.context, i = 1 / t.devicePixelRatio, o = n.encoders, s = R(n), c = ne(n, s.shape, t.secondOrderPass);
	r.lineCap = "butt", r.lineJoin = "miter", r.miterLimit = 2;
	let l = T(o.color, t), u;
	return B(n, s, t, (e) => {
		let n = l ?? D(o.color(e.datum)), s = E(o.opacity, e.datum) * t.viewOpacity;
		if (n == "none" || s <= 0 || e.strokeWidth <= 0) return;
		let d = c && e.geometry.type == "cubic" && z(e.geometry.points[0], e.geometry.points[3], c);
		if (d) {
			let { normalX: e, normalY: t, offset: i, start: o, end: s } = d, c = r.createLinearGradient(e * (i - s), t * (i - s), e * (i + s), t * (i + s)), l = a(n), f = l.opacity;
			for (let e of oe(o, s)) l.opacity = f * e.opacity, c.addColorStop(e.offset, l.formatRgb());
			r.strokeStyle = c, u = void 0;
		} else u != n && (r.strokeStyle = n, u = n);
		r.globalAlpha = s * Math.min(e.strokeWidth / i, 1), r.lineWidth = Math.max(e.strokeWidth, i);
		let { geometry: f } = e, p = f.points[0];
		if (r.beginPath(), r.moveTo(p[0], p[1]), f.type == "orthogonal") for (let e of f.points.slice(1)) r.lineTo(e[0], e[1]);
		else {
			let [, e, t, n] = f.points;
			r.bezierCurveTo(e[0], e[1], t[0], t[1], n[0], n[1]);
		}
		r.stroke();
	});
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/point.js
function U(e, t) {
	let n = e;
	x(n, n.properties.fillGradientStrength) && t.warn("Canvas2D ignored unsupported point property fillGradientStrength."), n.properties.geometricZoomBound && t.warn("Canvas2D ignored unsupported point property geometricZoomBound.");
	let r = le(n), i = t.context, a = n.encoders, o = O(a.fill), s = O(a.stroke), c = T(a.fill, t), l = T(a.stroke, t), u, d;
	function f(e, t) {
		u != e && (i.fillStyle = e, u = e), G(i, t), i.fill();
	}
	return ie(n, r, t, (e) => {
		let n = e.datum, u = e.lineShape, p = c ?? D(a.fill(n)), m = E(a.fillOpacity, n) * t.viewOpacity, h = l ?? D(a.stroke(n)), g = E(a.strokeOpacity, n) * t.viewOpacity, _ = e.strokeWidth > 0 && g > 0 ? g * s(h) : 0;
		u && _ <= 0 && (h = p, g = m, _ = m * o(p));
		let v = u ? 0 : m * o(p), y = v > 0, b = r.outsideStroke && !u && _ > 0, x = b && v === 1 && e.radius > 0, S = _ < 1 ? e.radius : e.geometryRadius;
		(y || !b) && W(i, e, y ? S : e.geometryRadius, t.warn), y && !x && f(p, m), _ > 0 && e.strokeWidth > 0 && (b && !x ? W(i, e, e.radius, t.warn, e.strokeWidth / 2) : y && S != e.geometryRadius && W(i, e, e.geometryRadius, t.warn), u && i.lineCap != "butt" && (i.lineCap = "butt"), d != h && (i.strokeStyle = h, d = h), G(i, g), ue(i, x ? 2 * e.strokeWidth : e.strokeWidth), i.stroke()), x && f(p, m);
	});
}
function W(e, t, n, r, i = 0) {
	e.beginPath();
	let a = t.angle != 0 && t.shape != "circle";
	a && (e.save(), e.translate(t.x, t.y), e.rotate(t.angle * Math.PI / 180));
	let o = a ? 0 : t.x, s = a ? 0 : t.y, c = !0;
	t.shape == "circle" ? e.arc(o, s, n + i, 0, Math.PI * 2) : t.shape == "square" ? (n += i, e.rect(o - n, s - n, n * 2, n * 2)) : c = A(t.shape, o, s, n, e, i), a && e.restore(), c || (r(`Canvas2D rendered unsupported point shape "${t.shape}" as a circle.`), e.arc(t.x, t.y, n + i, 0, Math.PI * 2));
}
function G(e, t) {
	e.globalAlpha != t && (e.globalAlpha = t);
}
function ue(e, t) {
	e.lineWidth != t && (e.lineWidth = t);
}
//#endregion
//#region ../core/src/rendering/canvas2d/rasterPaint.js
function de(e) {
	let t = e.getCellPaintPlan();
	if (t) return p(e, "canvasRasterPaintSpans", () => fe(e, t))();
}
function fe(n, { color: r, opacity: a, memberships: s, params: c, bandAxis: l, readBand: u }) {
	let { type: d, direct: f } = n.getCellBinding(), p = d === "quantitative" && !f, m = [], h;
	return () => {
		let d = new Map(Array.from(c, (e) => [e, n.unitView.paramRuntime.findValue(e)])), f = r.map(({ accessor: e }) => C(e(null))), g = a.map(({ accessor: t }) => Math.fround(e(Number(t(null))))), _ = [
			...d.values(),
			...f,
			...g
		];
		if (o(_, m)) return h;
		m = _;
		let v = (e) => d.get(e), y = ({ tree: e, params: t }) => !e || !t.every(v) ? () => !e : i(e, v), b = r.map(y), x = a.map(y), S = {
			x: [],
			y: []
		}, w = !1;
		for (let { param: e, projections: n, type: r } of s) {
			let i = v(e), a = i?.type === "interval" && i;
			if (r !== "interval" || a && t(a)) for (let { component: e, input: t } of n) t === "color" ? w = !0 : a && S[t[0] === "x" ? "x" : "y"].push(a.intervals[e]);
		}
		return h = (e, { horizontal: t, vertical: n, values: r }, i) => {
			let a = {
				x: 0,
				x2: 0,
				y: 0,
				y2: 0,
				color: null
			};
			l && (a[l] = u(e));
			let o = K(n, w ? void 0 : S.y), s = K(t, w ? void 0 : S.x), c = (e) => {
				for (let t = 0; t < e.length; t++) if (e[t](a)) return t;
				return -1;
			}, d = S.x.length > 0, m = S.y.length > 0;
			for (let e = 1; e < o.length; e++) {
				let l = o[e - 1], u = l * t.count;
				m && (a.y = n.origin + l * n.step, a.y2 = n.origin + (l + 1) * n.step);
				for (let n = 1; n < s.length; n++) {
					let m = s[n - 1], h = u + m;
					d && (a.x = t.origin + m * t.step, a.x2 = t.origin + (m + 1) * t.step), w && (a.color = p ? Math.fround(r[h] ?? NaN) : r[h]);
					let _ = g[c(x)];
					if (_ !== void 0 && !(_ > 0)) continue;
					let v = f[c(b)];
					if (s.length === 2) i(h, o[e] * t.count, _, v);
					else for (let r = l; r < o[e]; r++) {
						let e = r * t.count;
						i(e + m, e + s[n], _, v);
					}
				}
			}
		}, h;
	};
}
function K(e, t) {
	let { count: n } = e;
	if (!t) return r(n + 1);
	if (!t.length) return [0, n];
	let i = /* @__PURE__ */ new Set([0, n]);
	for (let n of t) {
		let [t, r] = s(e, n);
		i.add(t).add(r);
	}
	return [...i].sort((e, t) => e - t);
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/raster.js
var q = /* @__PURE__ */ new WeakMap();
function J(t, r) {
	let i = de(t), a = t.isPickingParticipant(), { channel: s, readTile: l, type: u } = t.getCellBinding(), d = [
		r?.getMappingRef().get(),
		t.unitView.getDataReadout().dataRevision,
		i,
		a
	], f = q.get(t);
	if (!f || !o(d, f.signature)) {
		let o = r?.getScale(), p = o && s === "color" ? me(o, u !== "quantitative") : void 0, m = s === "opacity" ? (t) => {
			let n = c(t);
			return Number.isFinite(n) ? e(o ? o(n) : n) : 0;
		} : void 0, h = /* @__PURE__ */ new WeakMap();
		f = {
			signature: d,
			getTile(e) {
				let r = h.get(e);
				if (!r) {
					try {
						r = he(e, l(e), p, m, i, a);
					} catch (e) {
						throw new n(e.message, t.unitView);
					}
					h.set(e, r);
				}
				return r;
			}
		}, q.set(t, f);
	}
	return f.getTile;
}
function pe(e, t) {
	let { context: n, visibleBounds: r } = t, i = e.validateRenderingScales(), a = e.getUniformOpacity() * t.viewOpacity;
	if (!(a > 0)) return 0;
	let o = J(e, i), s = w(e, t.coords, r), c = s?.sourceBounds ?? r, l = s ? {
		...t,
		triangle: s
	} : t;
	n.save();
	try {
		if (n.imageSmoothingEnabled = !1, n.globalAlpha = Math.min(1, a), s) {
			let { x1: e, x2: t, y1: r, y2: i } = s.clip;
			if (e >= t || r >= i) return 0;
			n.beginPath(), n.rect(e, r, t - e, i - r), n.clip();
			let a = s.direction * .5;
			n.transform(.5, a, .5, -a, 0, s.baseline);
		}
		let t = n.getTransform();
		return b(e, l, (e, r, i, a, s) => {
			let l = ge(o(e), n.canvas.ownerDocument), u = Y(r, a / l.width, l.width, c.x1, c.x2), d = Y(i, s / l.height, l.height, c.y1, c.y2), f = Math.sign(a), p = Math.sign(s);
			n.setTransform(t), n.scale(f, p);
			for (let e of d) for (let t of u) n.drawImage(l, t.first, e.first, t.count, e.count, t.origin * f, e.origin * p, t.span, e.span);
		});
	} finally {
		n.restore();
	}
}
function Y(t, n, r, i, a) {
	let o = (i - t) / n, s = (a - t) / n, c = e(Math.min(o, s), 0, r), l = e(Math.max(o, s), 0, r), u = Math.min(Math.ceil(c), l), d = Math.max(u, Math.floor(l));
	return [
		[c, u],
		[u, d],
		[d, l]
	].filter(([e, t]) => e < t).map(([e, r]) => {
		let i = Math.floor(e);
		return {
			first: i,
			count: Math.ceil(r) - i,
			origin: t + e * n,
			span: (r - e) * Math.abs(n)
		};
	});
}
function me(t, n) {
	if (n) {
		let e = new Map(t.domain().map((e) => [e, C(t(e))]));
		return (t) => e.get(t) ?? 0;
	}
	let r = t.type === "log" || t.type === "sequential-log", i = r ? t.domain() : [], a = Math.min(i[0], i.at(-1)), o = Math.max(i[0], i.at(-1)), s = r && "clamp" in t && t.clamp();
	return (n) => {
		let i = c(n);
		return !Number.isFinite(i) || (s && (i = e(i, a, o)), r && Math.sign(i) !== Math.sign(a)) ? 0 : C(t(i));
	};
}
function he(e, t, n, r, i, a) {
	let { horizontal: o, vertical: s, values: c } = t, l = o.count, u = s.count, d = new ImageData(l, u), f = a ? new Uint8Array(c.length) : void 0, p = new DataView(d.data.buffer, d.data.byteOffset, d.data.byteLength);
	function m(e, t, i, a) {
		for (let o = e; o < t; o++) {
			let e = a ?? (n ? n(c[o]) : c[o]), t = i ?? r?.(c[o]) ?? 1;
			t !== 1 && (e = e & 16777215 | Math.round((e >>> 24) * t) << 24), p.setUint32(o * 4, e, !0), f && (f[o] = e >>> 24);
		}
	}
	return i ? i(e, t, m) : m(0, c.length), {
		width: l,
		height: u,
		alpha: f,
		pixels: d,
		bitmap: void 0
	};
}
function ge(e, t) {
	if (!e.bitmap) {
		let n = t.createElement("canvas");
		n.width = e.width, n.height = e.height;
		let r = n.getContext("2d");
		if (!r) throw Error("Unable to create a raster tile bitmap.");
		r.putImageData(e.pixels, 0, 0), e.pixels = void 0, e.bitmap = n;
	}
	return e.bitmap;
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/rect.js
function _e(e, t) {
	let n = e, r = P(n);
	r.hatch != "none" && t.warn("Canvas2D ignored unsupported rect hatch.");
	let i = t.start ?? 0;
	if (i === (t.end ?? t.data.length)) return 0;
	let a = t.context, o = n.encoders, s, c, l = [
		0,
		0,
		0,
		0
	], u = o.strokeOpacity.constant, d = T(o.stroke, t), f = d == "none", p = !f && u ? E(o.strokeOpacity, t.data[i]) : 0;
	return N(n, r, t, (e) => {
		r.shadow.opacity > 0 && ve(e, r.shadow, t, l);
		let n = e.opacityFactor, i = e.fill != "none" && e.fillOpacity > 0, m = d ?? D(o.stroke(e.datum)), h = (u ? p : E(o.strokeOpacity, e.datum)) * t.viewOpacity * n, g = !f && m != "none" && h > 0 && e.strokeWidth > 0, _ = r.hasCornerRadii && (e.radii.topLeft != 0 || e.radii.topRight != 0 || e.radii.bottomRight != 0 || e.radii.bottomLeft != 0);
		_ && (i || g) && (l[0] = e.radii.topLeft, l[1] = e.radii.topRight, l[2] = e.radii.bottomRight, l[3] = e.radii.bottomLeft, a.beginPath(), a.roundRect(e.x, e.y, e.width, e.height, l)), i && (s != e.fill && (a.fillStyle = e.fill, s = e.fill), X(a, e.fillOpacity * n), _ ? a.fill() : a.fillRect(e.x, e.y, e.width, e.height)), g && (c != m && (a.strokeStyle = m, c = m), X(a, h), ye(a, e.strokeWidth), _ ? a.stroke() : a.strokeRect(e.x, e.y, e.width, e.height));
	});
}
function ve(e, t, n, r) {
	let { context: i, devicePixelRatio: a, visibleBounds: o } = n, s = e.strokeWidth / 2, c = e.x - s, l = e.y - s, u = e.width + s * 2, d = e.height + s * 2;
	r[0] = e.radii.topLeft + s, r[1] = e.radii.topRight + s, r[2] = e.radii.bottomRight + s, r[3] = e.radii.bottomLeft + s, i.save();
	try {
		i.beginPath(), i.rect(o.x1, o.y1, o.x2 - o.x1, o.y2 - o.y1), i.roundRect(c, l, u, d, r), i.clip("evenodd"), i.shadowBlur = Math.max(t.blur / 2.5, .25) * 2 * a, i.shadowOffsetX = t.offsetX * a, i.shadowOffsetY = t.offsetY * a, i.shadowColor = t.color, i.globalAlpha = t.opacity * n.viewOpacity, i.fillStyle = "black", i.beginPath(), i.roundRect(c, l, u, d, r), i.fill();
	} finally {
		i.restore();
	}
}
function X(e, t) {
	e.globalAlpha != t && (e.globalAlpha = t);
}
function ye(e, t) {
	e.lineWidth != t && (e.lineWidth = t);
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/rule.js
function be(e, t) {
	let n = e, r = t.context, i = n.encoders;
	r.lineCap = x(n, n.properties.strokeCap), r.setLineDash(x(n, n.properties.strokeDash) ?? []), r.lineDashOffset = x(n, n.properties.strokeDashOffset);
	let a = n.getType() === "rule", o = T(i.fill, t), s;
	return ce(n, L(n), t, (e) => {
		let n = o ?? D(i.fill(e.datum)), c = E(i.opacity, e.datum) * t.viewOpacity;
		c <= 0 || (r.beginPath(), r.moveTo(e.x1, e.y1), r.lineTo(e.x2, e.y2), e.strokeWidth > 0 && (r.strokeStyle = e.stroke, s = e.stroke, r.globalAlpha = c * e.strokeOpacity, r.lineWidth = e.size + 2 * e.strokeWidth, r.stroke()), n !== "none" && (s !== n && (r.strokeStyle = n, s = n), r.globalAlpha = c * (a ? E(i.fillOpacity, e.datum) : 1), r.lineWidth = e.size, r.stroke()));
	});
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/text.js
function xe(e, t) {
	let n = e, r = n.properties, i = t.textMetrics ?? n.unitView.context.textMetrics, a = i.requestFont(r), o = j(i, r), s = se(n), c = t.context, l = n.encoders, u = ae(r.font), d = `${r.fontStyle ?? "normal"} ${F(r.fontWeight ?? "normal")} `, f = s.baseline == "baseline" ? "alphabetic" : s.baseline;
	[
		r.viewportEdgeFadeWidthTop,
		r.viewportEdgeFadeWidthRight,
		r.viewportEdgeFadeWidthBottom,
		r.viewportEdgeFadeWidthLeft
	].some((e) => x(n, e) > 0) && t.warn("Canvas2D ignored unsupported text viewport edge fading.");
	let p = T(l.fill, t), m, h;
	return s.logoLetters || (c.textAlign = s.align, c.textBaseline = f), M(n, s, {
		...t,
		fontMeasurement: a,
		measureLogoInkBounds: o
	}, (e) => {
		e.multiCharacterLogo && t.warn("Canvas2D stretches multi-character logo text as a single glyph cell.");
		let n = p ?? D(l.fill(e.datum)), r = E(l.opacity, e.datum) * E(l.fillOpacity, e.datum) * t.viewOpacity * e.fadeOpacity;
		n == "none" || r <= 0 || (m != n && (c.fillStyle = n, m = n), c.globalAlpha = r, h != e.size && (c.font = `${d}${e.size}px ${u}`, h = e.size), e.logoTransform ? (c.save(), c.translate(e.x, e.y), c.rotate(e.angle * Math.PI / 180), c.translate(e.dx, e.dy), c.scale(e.logoTransform.scaleX, e.logoTransform.scaleY), c.translate(-e.logoTransform.originX, -e.logoTransform.originY), c.textAlign = "left", c.textBaseline = "alphabetic", c.fillText(e.text, 0, 0), c.restore()) : e.angle || e.scale != 1 ? (c.save(), c.translate(e.x, e.y), c.rotate(e.angle * Math.PI / 180), c.translate(e.dx, e.dy), c.scale(e.scale, e.scale), c.fillText(e.text, 0, 0), c.restore()) : c.fillText(e.text, e.x + e.dx, e.y + e.dy));
	});
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderers/index.js
function Se(e, t) {
	return (t.start ?? 0) === (t.end ?? t.data.length) ? 0 : e.getType() == "arrow" ? V(e, t) : e.getType() == "link" ? H(e, t) : e instanceof u ? pe(e, t) : e.getType() == "rect" ? _e(e, t) : e.getType() == "point" ? U(e, t) : e.getType() == "rule" || e.getType() == "tick" ? be(e, t) : e.getType() == "text" ? xe(e, t) : (t.warn(`Canvas2D rendering is not implemented for mark type "${e.getType()}".`), 0);
}
//#endregion
//#region ../core/src/rendering/sampleFacet.js
function Z(e) {
	let t = e.pixelToUnit, n = e.locSize.location * t, r = e.locSize.size * t;
	return !(r <= 0 || n > 1 || n + r < 0);
}
//#endregion
//#region ../core/src/rendering/canvas2d/canvas2DViewRenderingContext.js
var Ce = 8, we = 16777216, Q = class extends l {
	#e = [];
	#t = /* @__PURE__ */ new WeakSet();
	#n = /* @__PURE__ */ new WeakMap();
	#r;
	#i;
	#a = new ee();
	#o;
	#s = [0, 0];
	#c;
	#l;
	#u = [];
	constructor(e, t) {
		if (super(e), this.context = t.context, this.width = t.width, this.height = t.height, this.devicePixelRatio = t.devicePixelRatio, this.paint = t.paint, this.textMetrics = t.textMetrics, this.#r = t.markPredicate ?? (() => !0), this.#i = _(), this.#o = t.xIndexManager, this.#l = t.opacityLayers ?? [], this.#c = {
			x: 0,
			y: 0,
			width: this.context.canvas.width,
			height: this.context.canvas.height
		}, this.paint) {
			let e = this.context;
			e.resetTransform(), e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.setTransform(this.devicePixelRatio, 0, 0, this.devicePixelRatio, 0, 0), e.globalAlpha = 1, e.globalCompositeOperation = "source-over", t.background != null && (e.fillStyle = t.background, e.fillRect(0, 0, this.width, this.height));
		}
	}
	getDevicePixelRatio() {
		return this.devicePixelRatio;
	}
	pushView(e, t) {
		this.paint && !this.#t.has(e) && (e.onBeforeRender(), this.#t.add(e));
		let n = this.globalOptions.applyViewOpacity === !1 ? 1 : e.getOpacity();
		if (this.paint && n > 0 && n !== 1) {
			let n = f(e), r = Te(t, this.devicePixelRatio, this.#c, n), i = Ee(this.#l, this.#u.length, r.width, r.height);
			i.setTransform(this.devicePixelRatio, 0, 0, this.devicePixelRatio, -r.x, -r.y), this.#u.push({
				context: this.context,
				bounds: this.#c
			}), this.context = i, this.#c = r;
		}
		this.#e.push({
			view: e,
			coords: t,
			opacity: n
		});
	}
	popView(e) {
		let t = this.#e.pop();
		if (t?.view !== e) throw Error("Unbalanced Canvas2D view rendering context stack.");
		if (this.paint && t.opacity > 0 && t.opacity !== 1) {
			let e = this.#u.pop();
			if (!e) throw Error("Missing Canvas2D opacity parent target.");
			let n = this.context.canvas, r = this.#c;
			this.context = e.context, this.#c = e.bounds, this.context.save();
			try {
				this.context.globalAlpha = t.opacity, r.width && r.height && this.context.drawImage(n, r.x / this.devicePixelRatio, r.y / this.devicePixelRatio, r.width / this.devicePixelRatio, r.height / this.devicePixelRatio);
			} finally {
				this.context.restore();
			}
		}
	}
	renderMark(e, t) {
		if (!this.paint || !this.#r(e)) return;
		let n = this.#n.get(e.unitView);
		if (n === void 0 && (n = this.globalOptions.applyViewOpacity === !1 ? 1 : e.unitView.getEffectiveOpacity(), this.#n.set(e.unitView, n)), n <= 0) return;
		e.initializeRenderingRevisions(Object.keys(e.properties));
		let r = t.sampleFacetRenderingOptions;
		if (r && (this.#i?.addCount("canvasSampleFacetOccurrences"), !Z(r))) {
			this.#i?.addCount("canvasCulledSampleFacetOccurrences");
			return;
		}
		let i = this.currentCoords, a = m(t), o = h(a, e.properties.clip, i), s = y(this.width, this.height, o);
		if (!k(s)) return;
		let c = S(i, a, e.properties.cullByVisibleRange), l = this.#o?.prepare(e) ?? !1, u = this.context;
		if (u.save(), o) {
			let e = o.rect.flatten(), t = o.clipX ? e.x : 0, n = o.clipY ? e.y : 0, r = o.clipX ? e.width : this.width, i = o.clipY ? e.height : this.height;
			u.beginPath(), u.rect(t, n, r, i), u.clip();
		}
		try {
			let n = e.getOrder?.(), r = n && n.isActive();
			v(e, t, i, this.#a, (t, i) => {
				let a = 0, o = i.length;
				l && this.#o.query(i, this.#s) && (a = this.#s[0], o = this.#s[1]);
				let d = (n, r, i, a = !1) => Se(e, {
					context: u,
					devicePixelRatio: this.devicePixelRatio,
					coords: t,
					data: n,
					secondOrderPass: a,
					start: r,
					end: i,
					visibleBounds: s,
					anchorCullBounds: c,
					viewOpacity: 1,
					textMetrics: this.textMetrics,
					warn: (t) => g(`${t} View: ${e.unitView.getPathString()}`)
				});
				if (!r) return d(i, a, o);
				let f = 0, p = I(i, a, o, n.predicate, n.passes);
				for (let [e, t] of p.entries()) t.length > 0 && (f += d(t, 0, t.length, e === 1));
				return f;
			});
		} finally {
			u.restore();
		}
	}
	get currentCoords() {
		let e = d(this.#e);
		if (!e) throw Error("No current view in Canvas2D rendering context.");
		return e.coords;
	}
};
function Te(e, t, n, r) {
	let i = n.x + n.width, a = n.y + n.height, o = r.clipX ? $(Math.floor(e.x * t), n.x, i) : n.x, s = r.clipY ? $(Math.floor(e.y * t), n.y, a) : n.y, c = r.clipX ? $(Math.ceil((e.x + e.width) * t), o, i) : i, l = r.clipY ? $(Math.ceil((e.y + e.height) * t), s, a) : a;
	return {
		x: o,
		y: s,
		width: c - o,
		height: l - s
	};
}
function Ee(e, t, n, r) {
	let i = n * r, a = e[t], o = e.reduce((e, n, r) => r === t ? e : e + n.canvas.width * n.canvas.height, 0), s = t < Ce && o + i <= we;
	if (!a || !s) {
		if (a = document.createElement("canvas").getContext("2d"), !a) throw Error("Unable to create a Canvas2D view group.");
		s && (e[t] = a);
	}
	return a.canvas.width != n || a.canvas.height != r ? (a.canvas.width = n, a.canvas.height = r) : (a.resetTransform(), a.clearRect(0, 0, n, r)), a.globalAlpha = 1, a.globalCompositeOperation = "source-over", a;
}
function $(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region ../core/src/rendering/canvas2d/renderCanvas2D.js
function De(e) {
	let t = new Q({
		picking: !1,
		applyViewOpacity: e.applyViewOpacity
	}, e);
	e.layoutResult.collectRenderCommands(t);
}
//#endregion
export { Z as n, J as r, De as t };
