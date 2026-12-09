import { $t as e, B as t, D as n, I as r, It as i, Jt as a, Kt as o, Lt as s, Mt as c, Ot as l, P as u, Qt as d, Rt as f, Ut as p, Wn as ee, Xt as te, Z as ne, Zt as m, _n as re, an as ie, ar as h, cn as ae, cr as oe, dt as se, en as g, fn as ce, hn as _, k as v, ln as le, mn as ue, mt as de, n as fe, o as pe, on as y, pn as me, qt as b, rt as x, tn as S, vn as C, x as he, xn as ge, zt as w } from "./triangleProjection-DRTzMRoM.js";
import { d as _e, g as ve, p as ye } from "./specError-7ouePmo_.js";
import { c as T, l as E } from "./clipOptions-w0Jcfkh9.js";
//#region ../core/src/utils/arrayUtils.js
function be(e, t) {
	return e.length == t.length && e.every((n, r) => e[r] === t[r]);
}
function D(e) {
	return Array.isArray(e) ? e : e === void 0 ? [] : [e];
}
function xe(e) {
	return e[e.length - 1];
}
function Se(e, t, n) {
	if (t < 0 || t >= e.length) throw Error("Source index out of range.");
	if (n < 0 || n > e.length - 1) throw Error("Destination index out of range.");
	let [r] = e.splice(t, 1);
	e.splice(n, 0, r);
}
//#endregion
//#region ../core/src/scales/indexLikeDomainUtils.js
function O(e) {
	return e === "index" || e === "locus";
}
function Ce(e) {
	return e[1] > 2 ** 32;
}
function we(e, t) {
	return O(e) ? k(t) : t;
}
function Te(e, t) {
	return O(e) ? De(t) : t;
}
function Ee(e, t) {
	return t && O(e) ? k(t) : t;
}
function k(e) {
	return [e[0], e[1] + A(e)];
}
function De(e) {
	return [e[0], e[1] - A(e)];
}
function A(e) {
	return e[1] >= e[0] ? 1 : -1;
}
//#endregion
//#region ../core/src/scales/scalePosition.js
function Oe(e, t = .5) {
	if (e.type == "band" || e.type == "point") return e.bandwidth() * t;
	if (e.type == "index" || e.type == "locus") {
		let n = e;
		return Math.sign(n.step()) * n.bandwidth() * t;
	}
	return 0;
}
function ke(e, t, n) {
	if (e.type === "index" || e.type === "locus") {
		let r = e;
		return r.gapMapping(n)?.invertPoint(t).value ?? r.invert(t);
	}
	return e.invert(t);
}
//#endregion
//#region ../core/src/rendering/renderingModuleRegistry.js
var j = {}, M = class e extends Array {
	constructor() {
		super(), this.type = void 0;
	}
	extend(e) {
		return this;
	}
	extendAll(t) {
		if (t instanceof e && t.type != this.type) throw Error(`Cannot combine different types of domains: ${this.type} and ${t.type}`);
		for (let e of t) this.extend(e);
		return this;
	}
	extendAllWithAccessor(e, t) {
		for (let n of e) this.extend(t(n));
		return this;
	}
}, N = class extends M {
	constructor() {
		super(), this.type = "quantitative";
	}
	extend(e) {
		return e == null || Number.isNaN(e) || (e = +e, this.length ? e < this[0] ? this[0] = e : e > this[1] && (this[1] = e) : (this.push(e), this.push(e))), this;
	}
}, P = class extends M {
	uniqueValues = /* @__PURE__ */ new Set();
	extend(e) {
		return e == null || Number.isNaN(e) || this.uniqueValues.has(e) || (this.uniqueValues.add(e), this.push(e)), this;
	}
}, Ae = class extends M {
	constructor(e) {
		super();
		let t = 0;
		for (let n = 1; n < e.length; n++) t += Math.sign(e[n] - e[n - 1]);
		if (Math.abs(t) != e.length - 1) throw Error("Piecewise domain must be strictly increasing or decreasing: " + JSON.stringify(e));
		e.forEach((e) => this.push(e));
	}
	extend(e) {
		if (this.includes(e)) return this;
		throw Error("Piecewise domains are immutable and cannot be unioned!");
	}
}, je = {
	quantitative: N,
	index: N,
	locus: N,
	nominal: P,
	ordinal: P
};
function Me(e, t) {
	if (e == "quantitative" && Ne(t)) {
		let n = new Ae(t);
		return n.type = e, n;
	}
	if (je[e]) {
		let n = new je[e]();
		return n.type = e, t && n.extendAll(t), n;
	}
	throw Error("Unknown type: " + e);
}
function Ne(e) {
	return e && e.length > 0 && e.length != 2 && e.every((e) => typeof e == "number");
}
//#endregion
//#region ../core/src/utils/variableTools.js
function F(e) {
	return ve(e) || ye(e) || _e(e);
}
//#endregion
//#region ../core/src/config/styleUtils.js
function I(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function Pe(e, t) {
	let n = I(t);
	return T(e.flatMap((e) => n.map((t) => e.style?.[t])));
}
//#endregion
//#region ../core/src/config/markConfig.js
function L(e, t, n) {
	let r = [t, ...I(n)], i = e.map((e) => e.mark), a = e.map((e) => e[t]);
	return T([
		...i,
		...a,
		...e.flatMap((e) => r.map((t) => e.style?.[t]))
	]);
}
//#endregion
//#region ../core/src/marks/markUtils.js
var R = Symbol("half-open interval peer");
function Fe(e) {
	return e?.[R];
}
function z(e, t) {
	let n = o(t), i = w(e[t]), a = w(e[n]);
	i && a && ["index", "locus"].includes(i.type) && (e[t] = r(e[t], {
		...e[t],
		[R]: n
	}), e[n] = r(e[n], {
		...e[n],
		[R]: t
	}));
}
function Ie(e) {
	for (let t of ["x", "y"]) {
		let n = o(t), r = e[t], i = e[n];
		if (r && i && y(r) && !w(r) && w(i)) throw Error(`Cannot combine encoding.${t}.value with scale-backed encoding.${n}. Use encoding.${t}.datum for a constant data-domain endpoint, or use encoding.${n}.value for a visual-domain endpoint.`);
	}
}
function B(e, t, n = !1) {
	let i = o(t);
	z(e, t);
	let a = e[t] && r(e[t], { ...e[t] }), s = e[i] && r(e[i], { ...e[i] });
	if (!(y(a) || y(s))) {
		if (a) {
			if (!b(e[t])) return;
			if (!s) {
				if (a.type == "quantitative") s = {
					datum: 0,
					domainInert: !0
				};
				else {
					s = r(a, { ...a });
					let e = (1 - (a.band ?? 1)) / 2;
					a.band = 0 + e, s.band = n ? a.band : 1 - e;
				}
			} else if (a.type != "quantitative") {
				let e = (1 - (a.band || 1)) / 2;
				a.band = e, a.type === "nominal" || a.type === "ordinal" ? s.band ??= -e : s.band = -e;
			}
		} else a = { value: 0 }, s = { value: 1 };
		e[t] = a, e[i] = s;
	}
}
function Le(e, t) {
	z(e, t);
	let n = o(t), i = e[t], a = e[n];
	if (!i || !a || y(i) || y(a) || !b(i) || !b(a) || !["index", "locus"].includes(i.type)) return;
	let s = i.band, c = a.band, l = s ?? c ?? 0;
	e[t] = r(i, {
		...i,
		band: l
	}), e[n] = r(a, {
		...a,
		band: c ?? l
	});
}
function V(e, t) {
	let n = w(e);
	n && (n.resolutionChannel = t);
}
function H(e, t) {
	e[t] = u(e.color), V(e[t], "color");
}
function U(e, t) {
	e.stroke || (t ? e.stroke = { value: null } : H(e, "stroke")), y(e.stroke) && e.stroke.value === null && (e.strokeWidth = { value: 0 }), e.strokeOpacity || (e.strokeOpacity = u(e.opacity), V(e.strokeOpacity, "opacity"));
}
function W(e, t) {
	y(e.fill) && e.fill.value === null ? e.fillOpacity = { value: 0 } : e.fill || (H(e, "fill"), !t && !e.fillOpacity && (e.fillOpacity = { value: 0 })), e.fillOpacity || (t ? (e.fillOpacity = u(e.opacity), V(e.fillOpacity, "opacity")) : e.fillOpacity = { value: 0 });
}
function Re(e, t) {
	return e.properties.clamp === !0 || e.properties.clamp === t;
}
//#endregion
//#region ../core/src/selection/order.js
function ze(e, t, n, r, i, a) {
	if (e === void 0) return;
	let { condition: o, value: s } = e;
	if (!Number.isFinite(s) || o && !Number.isFinite(o.value)) throw Error("Order levels must be finite numbers.");
	if (!o || s === o.value) return;
	let c = de(o), l = f(c, t, n, r, i, a), u = _(l.selection);
	return {
		predicate: l,
		params: u,
		passes: o.value < s ? ["matching", "nonmatching"] : ["nonmatching", "matching"],
		isActive: () => u.some((e) => se(n.findValue(e)))
	};
}
//#endregion
//#region ../core/src/marks/mark.js
var G = class {
	#e;
	#t = 0;
	#n;
	#r = !1;
	#i = !1;
	nonvisualInputs = /* @__PURE__ */ new Set();
	constructor(e) {
		this.unitView = e, this.encoders = void 0;
		let t = typeof e.spec.mark == "object" ? e.spec.mark : {}, n = L(e.getConfigScopes(), e.getMarkType(), t.style), r = n;
		for (let [e, n] of Object.entries(t)) n !== void 0 && (r[e] = n);
		n.clip === void 0 && Object.defineProperty(n, "clip", {
			configurable: !0,
			enumerable: !0,
			get() {
				let t = e.getScaleResolution("x")?.isZoomable(), r = e.getScaleResolution("y")?.isZoomable(), i = !!(t || r);
				return Object.defineProperty(n, "clip", {
					configurable: !0,
					enumerable: !0,
					writable: !0,
					value: i
				}), i;
			}
		}), this.properties = n;
	}
	getDomainBinding;
	getCellTooltipData(e, t) {}
	getCursorSpec() {
		return this.properties.cursor;
	}
	getCursor() {
		let e = this.getCursorSpec();
		return t(e) ? this.unitView.paramRuntime.evaluateAndGet(e) : e;
	}
	watchCursor(e, n) {
		let r = this.getCursorSpec();
		t(r) && this.unitView.paramRuntime.watchExpression(r, e, {
			scopeOwned: !1,
			registerDisposer: n
		});
	}
	get defaultHitTestMode() {
		return "intersects";
	}
	getSupportedChannels() {
		return [
			"sample",
			"x",
			"y",
			"xOffset",
			"yOffset",
			"color",
			"opacity",
			"search",
			"tooltip",
			"uniqueId",
			"order"
		];
	}
	fixEncoding(e) {
		return e;
	}
	getOffsetBand(e) {
		return .5;
	}
	watchEncodedDataExpressions(e) {
		for (let n of e) {
			let e = this.properties[n];
			t(e) && this.unitView.paramRuntime.watchExpression(e, () => {
				this.unitView.getDataReadout()?.completed && (this.#t++, this.unitView.context.animator.requestRender());
			});
		}
	}
	get encoding() {
		return E(this, "encoding", () => {
			let e = this.unitView.getEncoding(), n = (e) => {
				let n = this.properties[e], i = F(n) || t(n) ? { value: n } : void 0, a = this.unitView.spec.mark;
				return i && typeof a == "object" && a[e] !== void 0 && r(a, i, [e]), i;
			}, i = Object.fromEntries(this.getSupportedChannels().map((e) => [e, n(e)]).filter((e) => y(e[1]))), o = (e, t) => {
				let n = u(e), r = w(n);
				if (!r) throw Error("Cannot add scale properties to an unscaled channel definition.");
				return Object.assign(r, t), n;
			}, s = {
				...this.requiresRecordIdentity() ? { uniqueId: { field: h } } : {},
				...i,
				...e
			}, c = s;
			for (let e of Object.keys(s)) {
				if (!a(e)) continue;
				let t = s[e], n = w(t);
				n?.scale === null && (ie(e) && m(t) ? c[e] = r(t, { value: t.datum }) : n.type === void 0 && !d(e) && (c[e] = o(t, { type: te(e) ? "nominal" : "quantitative" })));
			}
			let l = this.fixEncoding(s), f = l;
			for (let t of ["x", "y"]) {
				let r = t == "x" ? "x2" : "y2", i = t == "x" ? "xOffset" : "yOffset", a = t == "x" ? "x2Offset" : "y2Offset", s = f[i];
				if (S(s)) {
					let e = f[t], n = e && w(e), r = n;
					n && r && n.type != "quantitative" && r.band == null && (f[t] = o(e, { band: 0 })), w(s).band ?? (f[i] = o(s, { band: this.getOffsetBand(i) }));
				}
				let c = ae(f[i], e[a] ?? n(a), e[r] != null);
				if (typeof c == "number") f[a] = { value: c };
				else if (c && w(c)) {
					if (!w(f[i])) throw Error(a + " requires a scaled " + i + " definition.");
					let t = { resolutionChannel: i };
					S(c) && (e[a] == null || !("band" in c) || c.band == null) && (t.band = this.getOffsetBand(a)), f[a] = o(c, t);
				} else f[a] = c;
			}
			Ie(l), l.x && (l.x.buildIndex ??= this.properties.buildIndex ?? !0);
			let p = this.unitView.spec.predicates ?? {};
			for (let [e, t] of Object.entries(l)) {
				if (!t || !("condition" in t)) continue;
				let n = D(t.condition), i = n.map((e) => r(e, ue(e, p)));
				i.some((e, t) => e !== n[t]) && (f[e] = r(t, {
					...t,
					condition: Array.isArray(t.condition) ? i : i[0]
				}));
			}
			return l;
		});
	}
	getType() {
		return this.unitView.getMarkType();
	}
	initializeData() {}
	initializeEncoders() {
		this.unitView.validatePointSelectionSources(), this.encoders = s(this.unitView, this.encoding), this.#a();
	}
	#a() {
		let e = this.encoders;
		for (let t of this.nonvisualInputs) e[t] || this.nonvisualInputs.delete(t);
		let t = Object.values(e).flatMap(({ branches: e }) => e.map(({ predicate: e }) => e)), n = this.getOrder();
		n && t.push(n.predicate);
		let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
		for (let t of ["x", "y"]) {
			let { channelDef: n, scale: r } = e[t] ?? {}, i = r?.type;
			g(n) && "type" in n && n.type === "quantitative" && !ee(i) && !O(i) && a.set(n.field, t);
		}
		for (let n of t) if (n.selection) for (let t of C(n.selection)) {
			if (!("type" in t) || t.type !== "interval" && t.type !== "categories") continue;
			let n = t.type === "categories", s = n ? o : a;
			for (let a of t.projections) {
				if (!a.fieldTarget) continue;
				if (this.getType() === "raster") throw Error("Raster marks do not support selection field targets.");
				let t = s.get(a.field);
				if (!t) {
					t = (n ? "selectionCategory" : "selectionField") + s.size;
					let o = r(a.fieldTarget, {
						field: a.field,
						type: n ? "nominal" : "quantitative"
					}), c = le(t, o, this.unitView.paramRuntime);
					e[t] = i(c, () => void 0), n && (e[t].categoryIndexer = ge()), s.set(a.field, t), this.nonvisualInputs.add(t);
				}
				a.input = t;
			}
		}
	}
	get selectionEncoding() {
		return this.encoding;
	}
	getOrder() {
		return this.#r ||= (this.#n = ze(this.encoding.order, this.encoding, this.unitView.paramRuntime, this.defaultHitTestMode, (e) => this.unitView.getScaleResolution(e)?.type, (e) => this.unitView.getScaleResolution(e)?.getScale()), !0), this.#n;
	}
	initializeRenderingRevisions(n, r = {}) {
		let i = r.trackResources ?? !0, o = this.#e, s = o ?? (this.#e = {
			configuration: 0,
			resources: 0,
			resourceExpressions: 0,
			expressions: /* @__PURE__ */ new Map()
		}), c = (e, n) => {
			let r = n + ":" + (t(e) ? e.expr : e);
			if (s.expressions.has(r)) return;
			let i = this.unitView.paramRuntime.watchExpression(e, () => {
				s[n]++, n === "resources" && s.resourceExpressions++, this.unitView.context.animator.requestRender();
			});
			s.expressions.set(r, i);
		};
		if (!o) {
			let n = /* @__PURE__ */ new Set();
			for (let [r, o] of Object.entries(this.encoders)) {
				for (let n of o.branches ?? []) {
					let a = n.accessor.channelDef;
					e(a) && c(a, "configuration");
					let o = r === "text" ? "configuration" : "resources";
					if (!i && o === "resources") continue;
					for (let e of x(n.predicate)) c(e, o);
					let s = [y(a) ? a.value : void 0, m(a) ? a.datum : void 0];
					for (let e of s) t(e) && c(e, o);
				}
				if (i && o.scale) {
					let e = w(o.channelDef)?.resolutionChannel ?? r;
					if (a(e)) {
						let t = this.unitView.getScaleResolution(e);
						if (t && !n.has(t)) {
							let e = t.getMappingRef(), r = l(e.get()?.props);
							this.unitView.registerDisposer(e.subscribe(() => {
								s.resources++;
								let t = l(e.get()?.props);
								t !== r && s.configuration++, r = t;
							})), n.add(t);
						}
					}
				}
			}
		}
		if (i) {
			for (let e of this.getOrder()?.params ?? []) c(e, "resources");
			for (let e of n) {
				let n = this.properties[e];
				t(n) && c(n, "resources");
			}
		}
	}
	getRenderingRevision(e) {
		return this.#e?.[e] ?? 0;
	}
	getRenderingExpression(e) {
		let t = this.#e?.expressions.get("resources:" + e.expr);
		if (!t) throw Error("Rendering expression has not been initialized: " + e.expr);
		return t;
	}
	getEncodedDataRevision() {
		return this.#t;
	}
	initializeRecordIdentity() {
		let e = this.unitView.paramRuntime;
		this.#i = !n(this.unitView) && Object.entries(this.encoding).some(([t, n]) => n && "condition" in n && (t !== "order" || n.condition?.value !== n.value) && D(n.condition).some((t) => _(re(t)).some((t) => {
			let n = e.findSelectionCapability(t)?.type ?? e.findValue(t)?.type;
			return n === "single" || n === "multi";
		}))), this.requiresRecordIdentity() && !("uniqueId" in this.encoding) && (this.encoding.uniqueId = { field: h });
	}
	requiresRecordIdentity() {
		return this.isPickingParticipant() || !n(this.unitView) && (this.#i || this.unitView.paramRuntime.hasPointSelections({
			inherited: !0,
			recordsOnly: !0
		}));
	}
	isPickingParticipant() {
		if (this.properties.tooltip === null && !this.unitView.paramRuntime.hasPointSelections({ inputOnly: !0 })) return !1;
		for (let e of this.unitView.getLayoutAncestors()) if (!e.isPickingSupported()) return !1;
		return !0;
	}
	getDebugState() {
		return { properties: { ...this.properties } };
	}
}, Be = Object.freeze({
	origin: 0,
	step: 1,
	count: 1
});
function Ve(e, t, n = !1) {
	return K(e.dimensions, t, n);
}
function K(e, t, n) {
	if (t === void 0) return Be;
	let r = e?.[t];
	if (!r || !Number.isSafeInteger(r.count) || r.count <= 0) throw Error(`Raster dimension "${t}" needs a positive integer count.`);
	if (!Number.isFinite(r.origin) || !Number.isFinite(r.step) || r.step <= 0) throw Error(`Raster dimension "${t}" needs a finite origin and a positive step.`);
	if (n) {
		let { origin: e, step: n, count: i } = r, a = e + n * i;
		if (!Number.isInteger(e) || e < 0 || !Number.isInteger(a) || a >= 2 ** 44) throw Error(`Raster dimension "${t}" needs nonnegative whole-base endpoints below 2^44.`);
	}
	return r;
}
function He(e, t, n, r, i) {
	let a = e;
	return q(a.dimensions, a.fields, t, n, r, i);
}
function q(e, t, n, r, i, { direct: a, locus: o }) {
	let s = K(e, n, o), c = K(e, r, o), l = t?.[i];
	if (!(Array.isArray(l) || (a ? l instanceof Uint32Array : l instanceof Float32Array || typeof l == "string")) || l.length !== s.count * c.count) throw Error(`Raster field "${i}" must contain one value for each grid cell.`);
	return {
		horizontal: s,
		vertical: c,
		values: a && Array.isArray(l) ? Uint32Array.from(l, Ue) : l
	};
}
function Ue(e) {
	if (typeof e != "number" || !Number.isInteger(e) || e < 0 || e > 4294967295) throw Error("Direct raster colors need unsigned 32-bit RGBA values.");
	return e;
}
function We(e) {
	if (typeof e == "number") return e;
	if (e == null) return NaN;
	throw Error("Quantitative raster fields need numeric cells.");
}
function J({ origin: e, step: t, count: n }, r) {
	if (!r) return [0, n];
	let [i, a] = r.domain, o = (Math.min(i, a) - e) / t, s = (Math.max(i, a) - e) / t;
	if (o === s) return [0, 0];
	let c = r.mode === "contain";
	return [Math.max(0, c ? Math.ceil(o) : Math.floor(o)), Math.min(n, c ? Math.floor(s) : Math.ceil(s))];
}
function Y({ origin: e, step: t, count: n }, r, i = !1) {
	let a = 0, o = n + 1;
	for (; a < o;) {
		let n = Math.floor((a + o) / 2), s = e + n * t;
		s < r || i && s === r ? a = n + 1 : o = n;
	}
	return a;
}
function Ge(e, [t, n]) {
	if (!(t < n)) return [0, 0];
	let r = Math.max(0, Y(e, t, !0) - 1), i = Y(e, n);
	return [r, Math.min(e.count, Math.max(r, i))];
}
//#endregion
//#region ../core/src/marks/raster.js
var Ke = class extends G {
	getSupportedChannels() {
		return [
			"x",
			"y",
			"x2",
			"y2",
			"color",
			"opacity",
			"tooltip"
		];
	}
	triangleDirection = fe(this.unitView);
	isTriangle = this.triangleDirection !== void 0;
	isPickingParticipant() {
		let { tooltip: e } = this.properties;
		return e !== null && (e !== void 0 || !this.#e()) && super.isPickingParticipant();
	}
	#e() {
		return E(this, "directColor", () => {
			let e = this.unitView.getEncoding().color;
			return !!e && "scale" in e && e.scale === null;
		});
	}
	fixEncoding(e) {
		this.#t(e);
		let { color: t, opacity: n } = e;
		if (g(n)) {
			if (!y(t)) throw new v("A raster with an opacity field requires a color value.", this.unitView);
			if (n.type !== "quantitative") throw new v("Raster opacity fields must be quantitative.", this.unitView);
		} else if (!g(t) || ![
			"quantitative",
			"nominal",
			"ordinal"
		].includes(t.type)) throw new v("Raster requires a quantitative or categorical color field, or an opacity field with a color value.", this.unitView);
		return e;
	}
	#t(e) {
		let t = this.isTriangle, n = [["x", "x2"], ["y", "y2"]], i = !t && n.find(([t, n]) => {
			let r = e[t];
			return r && "field" in r && (r.type === "nominal" || r.type === "ordinal") && !e[n];
		})?.[0];
		for (let [a, o] of n) {
			if (a === "y" && t) break;
			if (a === i) {
				B(e, a);
				continue;
			}
			let n = e[a];
			if (!n || !("dimension" in n) || e[o]) throw Error(`Raster requires a grid dimension for "${a}".`);
			let { dimension: s, ...c } = n, l = "dimensions[" + JSON.stringify(s) + "]", u = !t && n.type === "index", d = n.type !== "quantitative" && !u;
			e[a] = r(n, {
				...c,
				title: c.title ?? null,
				field: l + ".origin",
				band: 0,
				...t && { buildIndex: !1 },
				...d && { domainInert: !0 }
			}), e[o] = {
				expr: `datum.${l}.origin + datum.${l}.step * datum.${l}.count` + (u ? " - 1" : ""),
				band: +!!u,
				domainInert: d
			};
		}
		if (t) {
			let { x: t, y: n, y2: r } = e, i = n && "dimension" in n && "type" in t && n.type === t.type;
			if (r || !i) throw new v("A triangle raster's y input must bind a grid dimension of the same type as x.", this.unitView);
			delete e.y;
		}
	}
	#n() {
		return g(this.unitView.getEncoding().opacity) ? "opacity" : "color";
	}
	getCellBinding() {
		return E(this, "cellBinding", () => {
			let e = this.#n(), { field: t, type: n } = this.encoding[e], r = e === "color" && this.#e(), { x: i, y: a } = this.unitView.getEncoding(), o = i && "dimension" in i ? i.dimension : void 0, s = a && "dimension" in a ? a.dimension : void 0, c = this.isTriangle ? this.unitView.getScaleResolution("x")?.getResolvedScaleType() : void 0, l = c === "locus" || c === "index", u = {
				direct: r,
				locus: l
			};
			return {
				channel: e,
				type: n,
				direct: r,
				column: o,
				row: s,
				bandAxis: o === void 0 ? "x" : s === void 0 ? "y" : void 0,
				domainKey: "raster:" + JSON.stringify([
					o,
					s,
					t,
					n,
					r,
					l
				]),
				readTile: (e) => He(e, o, s, t, u),
				readTileData: (e, n) => q(e, n, o, s, t, u)
			};
		});
	}
	get selectionEncoding() {
		let e = { ...this.encoding };
		for (let t of ["x", "y"]) {
			let n = e[t];
			if (!n || !("field" in n)) continue;
			e[t] = {
				...n,
				field: t
			};
			let r = `${t}2`;
			e[r] && (e[r] = "expr" in e[r] ? { field: r } : { field: t });
		}
		return g(e.color) && (e.color = {
			...e.color,
			field: "color"
		}, delete e.color.condition), e;
	}
	getCellTooltipData(e, t) {
		let { column: n, row: r } = this.getCellBinding(), { fields: i, dimensions: a, ...o } = e;
		delete o[h];
		let s = n === void 0 ? void 0 : a[n], c = r === void 0 ? void 0 : a[r], l = s?.count ?? 1, u = t % l, d = Math.floor(t / l), f = [];
		for (let [e, t, n] of [[
			"x",
			s,
			u
		], [
			"y",
			c,
			d
		]]) {
			if (!t) continue;
			let r = t.origin + n * t.step;
			f.push({
				axis: e,
				start: r,
				end: r + t.step
			});
		}
		return {
			datum: {
				...o,
				...Object.fromEntries(Object.entries(i).map(([e, n]) => [e, n[t]]))
			},
			cell: {
				column: u,
				row: d
			},
			axes: f,
			scaleAxis: (e) => this.isTriangle ? "x" : e
		};
	}
	getCellPaintPlan() {
		return E(this, "cellPaintPlan", () => {
			let e = (e, t) => e.map(({ accessor: e, predicate: n }) => {
				if (!y(e.channelDef)) throw new v(t, this.unitView);
				return {
					accessor: e,
					tree: n.selection,
					params: x(n)
				};
			}), { channel: t, bandAxis: n } = this.getCellBinding(), r = t === "opacity", i = this.encoders.color.branches, a = e(r ? i : i.slice(0, -1), "Raster color conditions require value encodings."), o = this.encoders.opacity?.branches ?? [], s = e(r ? o.slice(0, -1) : o, "Raster opacity requires value encodings.");
			if (o.length === 1 && (s.length = 0), !a.length && !s.length) return null;
			let c = [...a, ...s], l = c.values().map(({ tree: e }) => e).filter((e) => e !== void 0).flatMap((e) => C(e)).filter((e) => "type" in e).toArray();
			for (let { type: e, projections: t } of l) {
				if (e === "single" || e === "multi") throw new v("Point selection membership requires individual raster cell identities.", this.unitView);
				if (e === "interval") for (let { input: e, secondaryInput: r } of t) {
					if (this.isTriangle && e !== "color") throw new v("Triangle rasters only support interval conditions on color.", this.unitView);
					if (e[0] === n) throw new v(`Raster band axis "${n}" requires a categorical selection.`, this.unitView);
					if (e !== "color" && !r) throw new v(`Raster position brushes use cell overlap. Remove the explicit projection on "${e}".`, this.unitView);
				}
			}
			return {
				color: a,
				opacity: s,
				memberships: l,
				params: new Set(c.flatMap(({ params: e }) => e)),
				bandAxis: n,
				readBand: n && this.encoders[n].branches[0].accessor
			};
		});
	}
	getUniformOpacity() {
		let e = this.encoders.opacity;
		return e?.constant ? Number(e(null)) : 1;
	}
	validateRenderingScales() {
		let { channel: e, bandAxis: t, type: n, direct: r } = this.getCellBinding();
		if (this.#r(t), this.getCellPaintPlan(), r) return;
		let i = this.unitView.getScaleResolution(e), a = i?.getScale();
		if (a && a.type !== "null") {
			if (e === "opacity") {
				let e = a.domain().length;
				if (![
					"linear",
					"log",
					"pow",
					"sqrt",
					"symlog"
				].includes(a.type) || e < 2 || a.range().length !== e || a.type !== "linear" && e !== 2) throw new v("Raster opacity requires a linear scale with matching domain and range stops, a two-stop log, pow, sqrt, or symlog scale, or scale: null.", this.unitView);
			} else if (n !== "quantitative" && (a.type !== "ordinal" || !a.domain().length || !i.isDomainDefinedExplicitly())) throw new v("Categorical raster colors need an ordinal scale with an explicit domain.", this.unitView);
			return i;
		}
	}
	#r(e) {
		if (this.isTriangle) pe(this.encoders.x.scale, this.unitView);
		else {
			if (e && this.encoders[e].scale?.type !== "band") throw new v(`Raster strips need a band scale on ${e}.`, this.unitView);
			for (let t of ["x", "y"]) if (t !== e && !he(this.encoders[t].scale)) throw new v("Raster grid scales require a two-point domain and unclamped, unrounded linear or unpadded index/locus scales without gaps.", this.unitView);
		}
	}
	#i = {
		getKey: () => this.getCellBinding().domainKey + (this.#a() ? ":log" : ""),
		read: (e, t) => this.#o(e, t),
		viewportError: this.isTriangle ? "Triangle rasters cannot use a viewport-derived paint domain. Omit the domain to scale from loaded data." : void 0
	};
	getDomainBinding = (e) => e === this.#n() ? this.#i : void 0;
	#a() {
		return this.unitView.getScaleResolution(this.#n())?.getResolvedScaleType() === "log";
	}
	#o(e, t = []) {
		let { type: n, direct: r, readTile: i } = this.getCellBinding(), a = Me(n);
		if (r || n !== "quantitative" || !e.completed) return a;
		let o = this.#a(), s = t.find(({ channel: e }) => e === "x"), c = t.find(({ channel: e }) => e === "y");
		for (let t of e.getData()) {
			let { horizontal: e, vertical: n, values: r } = i(t), [l, u] = J(e, s), [d, f] = J(n, c);
			for (let t = d; t < f; t++) {
				let n = t * e.count;
				for (let e = l; e < u; e++) {
					let t = r[n + e];
					typeof t == "number" && Number.isFinite(t) && (!o || t !== 0) && a.extend(t);
				}
			}
		}
		return a;
	}
};
//#endregion
//#region ../core/src/marks/point.js
function qe(e) {
	return e === "outside" ? 2 : e === "inside" || e === !0 ? 0 : 1;
}
var Je = class extends G {
	#e;
	#t;
	#n = 0;
	#r = [];
	initializeEncoders() {
		if (super.initializeEncoders(), !this.#e) {
			let e = this.properties.semanticZoomFraction ?? 0;
			typeof e == "number" || t(e) ? this.#e = this.#i(e) : (this.#e = this.#i(e.base), this.#t = this.#i(e.selected));
		}
		this.#r = ce(ne(this.encoders), this.hasSemanticSelectionFraction).map((e) => me(e, (e) => this.unitView.paramRuntime.findValue(e)));
	}
	isPreservedBySelection(e) {
		return this.#r.some((t) => t(e));
	}
	get strokeAlignSource() {
		return this.properties.strokeAlign ?? this.properties.inwardStroke;
	}
	constructor(e) {
		super(e), "geometricZoomBound" in this.properties && console.warn("geometricZoomBound is deprecated. Use something like the following instead: \"size\": { \"expr\": \"min(0.5 * pow(zoomLevel, 2), 200)\" }.");
	}
	#i(e) {
		return t(e) ? this.unitView.paramRuntime.watchExpression(e, () => {
			this.#n++, this.unitView.context.animator.requestRender();
		}) : () => e;
	}
	getRenderingRevision(e) {
		return super.getRenderingRevision(e) + (e === "configuration" ? 0 : this.#n);
	}
	get hasSemanticSelectionFraction() {
		return this.#t !== void 0;
	}
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"size",
			"semanticScore",
			"shape",
			"strokeWidth",
			"dx",
			"dy",
			"fill",
			"stroke",
			"fillOpacity",
			"strokeOpacity",
			"angle"
		];
	}
	fixEncoding(e) {
		let t = this.unitView.getEncoding(), n = typeof this.unitView.spec.mark == "object" ? this.unitView.spec.mark : {}, r = !y(e.shape) || e.shape.value === "x" || e.shape.value === "+", i = e.strokeWidth;
		for (let [e, r] of [["dx", "xOffset"], ["dy", "yOffset"]]) {
			let i = t[e] != null || e in n, a = t[r] != null || r in n;
			if (i && a) throw Error(`Point marks cannot combine legacy ${e} with ${r}. Use only ${r}.`);
		}
		return U(e, this.properties.filled), W(e, this.properties.filled), r && y(e.stroke) && e.stroke.value === null && (e.strokeOpacity = { value: 0 }, i && (e.strokeWidth = i)), delete e.color, delete e.opacity, e;
	}
	initializeData() {
		let e = this.encoders.semanticScore ? p(this.encoders.semanticScore)?.asNumberAccessor() : void 0;
		e && (this.sampledSemanticScores = this.unitView.getDataReadout().sampleNumericField(e, 1e4), this.sampledSemanticScores.sort((e, t) => e - t));
	}
	getSemanticVisibleFraction(e = "base") {
		let t = e === "selected", n = t ? this.#t : this.#e;
		if (!n) return +!!t;
		let r = n() ?? 0;
		return t && r >= 1 ? 1 : c(r * this.unitView.getZoomLevel());
	}
	getSemanticThreshold(e = "base") {
		if (e === "selected" && !this.hasSemanticSelectionFraction) return -Infinity;
		if (!this.sampledSemanticScores?.length) return -1;
		let t = 1 - this.getSemanticVisibleFraction(e);
		if (t <= 0) return -Infinity;
		if (t >= 1) return Infinity;
		let n = this.sampledSemanticScores;
		return oe(n, t);
	}
};
//#endregion
//#region ../core/src/view/layout/rectangle.js
function X(e) {
	return () => e;
}
var Z = class e {
	static create(t, n, r, i) {
		return new e(X(t), X(n), X(r), X(i));
	}
	static unionAll(t) {
		if (!t.length) return;
		let { x: n, y: r, x2: i, y2: a } = t[0];
		for (let e = 1; e < t.length; e++) {
			let o = t[e];
			n = Math.min(n, o.x), r = Math.min(r, o.y), i = Math.max(i, o.x2), a = Math.max(a, o.y2);
		}
		return e.create(n, r, i - n, a - r);
	}
	static ZERO = e.create(0, 0, 0, 0);
	_offset(e, t) {
		let n = this["_" + e];
		if (t === 0) return n;
		switch (typeof t) {
			case "number": return () => n() + t;
			case "function": return () => n() + t();
			default: throw Error("Not a number of function");
		}
	}
	_passThrough(e) {
		return this._offset(e, 0);
	}
	constructor(e, t, n, r) {
		this._x = e, this._y = t, this._width = n, this._height = r;
	}
	get x() {
		return this._x();
	}
	get y() {
		return this._y();
	}
	get width() {
		return this._width();
	}
	get height() {
		return this._height();
	}
	get x2() {
		return this._x() + this._width();
	}
	get y2() {
		return this._y() + this._height();
	}
	equals(e) {
		return e ? this === e || this.x === e.x && this.y === e.y && this.width === e.width && this.height === e.height : !1;
	}
	modify(t) {
		if (!Object.keys(t).length) return this;
		let n = (e) => {
			let n = t[e];
			return typeof n == "number" ? X(n) : typeof n == "function" ? n : this._passThrough(e);
		};
		return new e(n("x"), n("y"), n("width"), n("height"));
	}
	translate(t, n) {
		return t === 0 && n === 0 ? this : new e(this._offset("x", t), this._offset("y", n), this._passThrough("width"), this._passThrough("height"));
	}
	translateBy(e) {
		return this.translate(() => e.x, () => e.y);
	}
	expand(t, n = 1) {
		return t.left == 0 && t.top == 0 && t.right == 0 && t.bottom == 0 ? this : new e(t.left ? this._offset("x", -t.left * n) : this._passThrough("x"), t.top ? this._offset("y", -t.top * n) : this._passThrough("y"), t.width ? this._offset("width", t.width * n) : this._passThrough("width"), t.height ? this._offset("height", t.height * n) : this._passThrough("height"));
	}
	shrink(e) {
		return this.expand(e, -1);
	}
	intersect(t) {
		return this === t || t == null ? this : new e(() => Math.max(this.x, t.x), () => Math.max(this.y, t.y), () => Math.min(this.x2, t.x2) - Math.max(this.x, t.x), () => Math.min(this.y2, t.y2) - Math.max(this.y, t.y));
	}
	intersectX(t) {
		return this === t || t == null ? this : new e(() => Math.max(this.x, t.x), this._passThrough("y"), () => Math.min(this.x2, t.x2) - Math.max(this.x, t.x), this._passThrough("height"));
	}
	intersectY(t) {
		return this === t || t == null ? this : new e(this._passThrough("x"), () => Math.max(this.y, t.y), this._passThrough("width"), () => Math.min(this.y2, t.y2) - Math.max(this.y, t.y));
	}
	union(t) {
		return this === t || t == null ? this : new e(() => Math.min(this.x, t.x), () => Math.min(this.y, t.y), () => Math.max(this.x2, t.x2) - Math.min(this.x, t.x), () => Math.max(this.y2, t.y2) - Math.min(this.y, t.y));
	}
	isDefined() {
		return this.width >= 0 && this.height >= 0;
	}
	flatten() {
		return new e(X(this.x), X(this.y), X(this.width), X(this.height));
	}
	containsPoint(e, t) {
		return e >= this.x && e < this.x2 && t >= this.y && t < this.y2;
	}
	normalizePoint(e, t, n = !1) {
		let r = {
			x: (e - this.x) / this.width,
			y: (t - this.y) / this.height
		};
		return n && (r.y = 1 - r.y), r;
	}
	denormalizePoint(e, t, n = !1) {
		return n && (t = 1 - t), {
			x: this.x + e * this.width,
			y: this.y + t * this.height
		};
	}
	toString() {
		return `Rectangle: x: ${this.x}, y: ${this.y}, width: ${this.width}, height: ${this.height}`;
	}
	toRoundedString() {
		return `Rectangle: x: ${Math.round(this.x)}, y: ${Math.round(this.y)}, width: ${Math.round(this.width)}, height: ${Math.round(this.height)}`;
	}
}, Ye = class {
	constructor(e) {
		this.globalOptions = e;
	}
	beginSampleFacetBatch() {}
	endSampleFacetBatch() {}
	pushView(e, t) {}
	popView(e) {}
	renderMark(e, t) {}
	getDevicePixelRatio() {
		return 1;
	}
};
//#endregion
//#region ../core/src/view/layout/layoutResult.js
function Xe(e, t, { devicePixelRatio: n = 1, renderingOptions: r = {} } = {}) {
	let i = new Qe(n);
	return e.arrange(i, t, r), i.complete();
}
var Ze = class {
	#e;
	constructor(e) {
		this.#e = e;
	}
	getMarkOccurrences(e) {
		let t, n = [];
		for (let r of this.#e) r.type === "pushView" ? n.push(r.coords) : r.type === "popView" ? n.pop() : r.type === "renderMark" && e(r.mark) && (t ??= /* @__PURE__ */ new Map(), t.has(r.mark) || t.set(r.mark, []), t.get(r.mark).push({
			coords: n.at(-1),
			options: r.options
		}));
		return t;
	}
	collectRenderCommands(e) {
		for (let t of this.#e) switch (t.type) {
			case "beginSampleFacetBatch":
				e.beginSampleFacetBatch();
				break;
			case "endSampleFacetBatch":
				e.endSampleFacetBatch();
				break;
			case "pushView":
				e.pushView(t.view, t.coords);
				break;
			case "popView":
				e.popView(t.view);
				break;
			case "renderMark":
				e.renderMark(t.mark, t.options);
				break;
			default: throw Error("Unknown layout command");
		}
	}
}, Qe = class extends Ye {
	#e = [];
	#t = [];
	#n = 0;
	#r;
	constructor(e) {
		super({}), this.#r = e;
	}
	getDevicePixelRatio() {
		return this.#r;
	}
	beginSampleFacetBatch() {
		this.#n++, this.#e.push({ type: "beginSampleFacetBatch" });
	}
	endSampleFacetBatch() {
		if (this.#n == 0) throw Error("Unbalanced sample facet batch scope");
		this.#n--, this.#e.push({ type: "endSampleFacetBatch" });
	}
	pushView(e, t) {
		this.#t.push(e), this.#e.push({
			type: "pushView",
			view: e,
			coords: t
		});
	}
	popView(e) {
		if (this.#t.pop() !== e) throw Error("Unbalanced view scope");
		this.#e.push({
			type: "popView",
			view: e
		});
	}
	renderMark(e, t) {
		if (this.#t.length == 0) throw Error("A mark must be inside a view scope");
		this.#e.push({
			type: "renderMark",
			mark: e,
			options: $e(t)
		});
	}
	complete() {
		if (this.#t.length > 0) throw Error("Unclosed view scope");
		if (this.#n > 0) throw Error("Unclosed sample facet batch scope");
		return new Ze(this.#e);
	}
};
function $e(e) {
	let t = { ...e };
	return e.sampleFacetRenderingOptions && (t.sampleFacetRenderingOptions = { ...e.sampleFacetRenderingOptions }), e.placement && (t.placement = { ...e.placement }), e.clip && (t.clip = { ...e.clip }), t;
}
//#endregion
//#region ../core/src/rendering/rasterization.js
function et({ viewRoot: e, layoutResult: t, logicalWidth: n, logicalHeight: r, pixelRatio: i }) {
	return i === 1 && t ? t : Xe(e, Z.create(0, 0, n, r), {
		devicePixelRatio: i,
		renderingOptions: { firstFacet: !0 }
	});
}
var Q = class extends Error {
	constructor(e, t) {
		super(e, t), this.name = "RasterizationUnavailableError";
	}
};
async function tt(e, t) {
	if (e.exportRaster) try {
		return await e.exportRaster(t);
	} catch (e) {
		if (!(e instanceof Q)) throw e;
	}
	if (!j.canvasRasterExport) throw $();
	let n;
	try {
		n = await j.canvasRasterExport();
	} catch (e) {
		throw $(e);
	}
	try {
		return await n.exportRaster({
			...t,
			liveSize: e.surface.getLogicalCanvasSize(),
			liveDevicePixelRatio: e.surface.getDevicePixelRatio()
		});
	} catch (e) {
		throw e instanceof Q ? $(e) : e;
	}
}
async function nt(e, t) {
	if (e.rasterizeSvgRuns) try {
		await e.rasterizeSvgRuns(t);
		return;
	} catch (e) {
		if (!(e instanceof Q)) throw e;
	}
	if (!j.canvasSvgRasterizer) throw new Q("No raster backend supports selective SVG rasterization. Import \"@genome-spy/core/rendering/canvas.js\" to enable the Canvas2D fallback.");
	let n;
	try {
		n = await j.canvasSvgRasterizer();
	} catch (e) {
		throw new Q("No raster backend supports selective SVG rasterization.", { cause: e });
	}
	await n.createCanvas2DSvgRasterizer()(t);
}
function $(e) {
	return new Q("Raster export is unsupported because no raster rendering backend is available. Import \"@genome-spy/core/rendering/canvas.js\" to enable the Canvas2D fallback.", { cause: e });
}
//#endregion
export { Oe as A, be as B, Re as C, F as D, I as E, Ee as F, we as I, D as L, O as M, Ce as N, Me as O, Te as P, Se as R, Fe as S, Pe as T, H as _, Xe as a, Le as b, Je as c, Ge as d, We as f, z as g, R as h, nt as i, ke as j, j as k, qe as l, G as m, tt as n, Ye as o, Ve as p, et as r, Z as s, Q as t, Ke as u, B as v, L as w, U as x, W as y, xe as z };
