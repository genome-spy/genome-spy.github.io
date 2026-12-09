import { ar as e, en as t, fr as n, hr as r } from "./triangleProjection-DRTzMRoM.js";
import { O as i } from "./rasterization-Bv7WFLhb.js";
import { t as a } from "./specError-7ouePmo_.js";
import { M as o, _ as s, a as c, i as l, o as u, t as d } from "./block-rFpMRu5Y.js";
import { c as f, o as p, r as m, t as h } from "./fields-CZWOcu4E.js";
//#region ../../node_modules/d3-array/src/identity.js
function g(e) {
	return e;
}
//#endregion
//#region ../../node_modules/d3-array/src/group.js
function _(e, ...t) {
	return v(e, g, g, t);
}
function v(e, t, r, i) {
	return (function e(a, o) {
		if (o >= i.length) return r(a);
		let s = new n(), c = i[o++], l = -1;
		for (let e of a) {
			let t = c(e, ++l, a), n = s.get(t);
			n ? n.push(e) : s.set(t, [e]);
		}
		for (let [t, n] of s) s.set(t, e(n, o));
		return t(s);
	})(e, 0);
}
//#endregion
//#region ../core/src/utils/radixSort.js
function y(e, t) {
	return t < 22 ? e >>> t & 2047 : Math.floor(e / 2 ** t) & 2047;
}
function b(e, t = !1) {
	let n = e.length, r = new Uint32Array(n), i = 0, a = !0, o = t ? Infinity : -Infinity;
	for (let s = 0; s < n; s++) {
		r[s] = s;
		let n = e[s];
		i = Math.max(i, n), (t ? n > o : n < o) && (a = !1), o = n;
	}
	if (a) return r;
	let s = new Uint32Array(n);
	if (i === n && e instanceof Uint32Array && e[0] !== 0) {
		let r = t ? n - e[0] : e[0] - 1;
		s[r] = n;
		let i = 1;
		for (; i < n; i++) {
			let r = e[i], a = t ? n - r : r - 1;
			if (r === 0 || s[a] !== 0) break;
			s[a] = i;
		}
		if (i === n) return s[r] = 0, s;
	}
	let c = /* @__PURE__ */ new Uint32Array(2048), l = t ? c.length - 1 : 0, u = t ? -1 : c.length, d = t ? -1 : 1;
	for (let t = 0; t < 53 && 2 ** t <= i; t += 11) {
		c.fill(0);
		for (let i = 0; i < n; i++) c[y(e[r[i]], t)]++;
		let i = 0;
		for (let e = l; e !== u; e += d) {
			let t = c[e];
			c[e] = i, i += t;
		}
		for (let i = 0; i < n; i++) {
			let n = r[i];
			s[c[y(e[n], t)]++] = n;
		}
		[r, s] = [s, r];
	}
	return r;
}
//#endregion
//#region ../core/src/data/columnar/kernels/reservoirSlots.js
var x = class {
	#e;
	#t = 0;
	#n;
	#r;
	constructor(e, t = Math.random) {
		this.random = t, this.#e = e;
	}
	take() {
		if (this.#n === void 0) {
			let e = this.#t++;
			return this.#t === this.#e && this.#i(), e;
		}
		return ++this.#t === this.#n ? this.#a() : -1;
	}
	#i() {
		this.#r = this.#o(), this.#n = this.#t, this.#s();
	}
	#a() {
		let e = Math.floor(this.random() * this.#e);
		return this.#r *= this.#o(), this.#s(), e;
	}
	#o() {
		return Math.exp(Math.log(this.random()) / this.#e);
	}
	#s() {
		this.#n += Math.floor(Math.log(this.random()) / Math.log(1 - this.#r)) + 1;
	}
};
//#endregion
//#region ../core/src/data/columnar/accessors.js
function S(e) {
	let t = -1, n, r;
	return (i) => (i !== t && (n = (r ??= d(e))(i), t = i), n);
}
function C(e, t, n) {
	let r = t.fieldBinding;
	if (!r) return (e) => t(n(e));
	let i = h(e, m(r.field), r.location);
	return r.normalize ? (e) => r.normalize(i(e)) : i;
}
//#endregion
//#region ../core/src/data/keyIndex.js
var w = "|", T = "\\", E = class {
	#e;
	#t = [];
	invalidate() {
		this.#e = void 0;
	}
	find(e, t, n) {
		if (e && e.length) {
			if (e.length !== t.length) throw Error(`Key tuple length ${t.length} does not match fields [${e.join(", ")}]`);
			return (!this.#e || this.#t.length !== e.length || this.#t.some((t, n) => t !== e[n])) && (this.#e = this.#n(e, n), this.#t = e.slice()), this.#e.get(D(e, (e, n) => t[n], 0));
		}
	}
	#n(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let { length: r, readPart: i, readValue: a } of t) for (let t = 0; t < r; t++) {
			let r = D(e, i, t);
			if (n.has(r)) {
				let n = e.length === 1 ? r : e.map((e, n) => i(t, n));
				throw Error(`Duplicate key detected for fields [${e.join(", ")}]: ${JSON.stringify(n)}`);
			}
			n.set(r, a(t));
		}
		return n;
	}
};
function D(e, t, n) {
	if (e.length === 1) return O(t(n, 0), e[0]);
	let r = "";
	for (let i = 0; i < e.length; i++) i > 0 && (r += w), r += A(O(t(n, i), e[i]));
	return r;
}
function O(e, t) {
	if (e === void 0) throw Error(`Key field "${t}" is undefined. Ensure all key fields are present in the data.`);
	if (e === null) throw Error(`Key field "${t}" is null. Ensure all key fields are present in the data.`);
	if (typeof e != "string" && typeof e != "number" && typeof e != "boolean") throw Error(`Key field "${t}" must be a scalar value (string, number, or boolean).`);
	return e;
}
function k(e) {
	if (e.indexOf(T) === -1 && e.indexOf(w) === -1) return e;
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		(r === T || r === w) && (t += T), t += r;
	}
	return t;
}
function A(e) {
	return typeof e == "string" ? k(e) : String(e);
}
//#endregion
//#region ../core/src/data/pickingIndex.js
var j = /* @__PURE__ */ new WeakMap();
function M(e, t) {
	if (!N(t)) return;
	let { facets: n } = e, r = n.length === 1 && n[0].blocks.length === 1 ? n[0].blocks[0] : e, i = j.get(r);
	return i || (i = P(n), j.set(r, i)), i(t);
}
function N(e) {
	return typeof e == "number" && e >= 0 && Number.isSafeInteger(e);
}
function P(t) {
	let n = [], i = 0, a = 0, o = Infinity, l = -Infinity;
	for (let r of t.flatMap(({ blocks: e }) => e)) {
		let t = u(r), d = p(r, e);
		if (t && d) {
			let e = d instanceof Float64Array ? (e) => d[c(r, e)] : (e) => s(d, c(r, e)), u = d instanceof Float64Array && t === r.length ? d : void 0;
			for (let n = 0; n < t; n++) {
				let t = u ? u[n] : e(n);
				N(t) && (t < o && (o = t), t > l && (l = t));
			}
			n.push({
				start: i,
				length: t,
				readId: e
			}), a += t;
		}
		i += t;
	}
	if (o === Infinity) return () => void 0;
	let d = l - o + 1;
	if (d <= a * 2) {
		let e = new Uint32Array(d);
		for (let t = n.length - 1; t >= 0; t--) {
			let { start: r, length: i, readId: a } = n[t];
			for (let t = i - 1; t >= 0; t--) {
				let n = a(t);
				N(n) && (e[n - o] = r + t + 1);
			}
		}
		return (t) => {
			let n = e[t - o];
			if (n) return n - 1;
		};
	}
	let f = new Float64Array(a), m = new Uint32Array(a), h = 0;
	for (let { start: e, length: t, readId: r } of n) for (let n = 0; n < t; n++) {
		let t = r(n);
		N(t) && (f[h] = t, m[h++] = e + n);
	}
	let g = b(f.subarray(0, h)), { left: _ } = r((e) => f[e]);
	return (e) => {
		let t = g[_(g, e)];
		if (f[t] === e) return m[t];
	};
}
//#endregion
//#region ../core/src/data/viewportDomain.js
function F(e) {
	let t = Math.min(e.domain[0], e.domain[1]), n = Math.max(e.domain[0], e.domain[1]);
	return {
		...e,
		domain: [t, n]
	};
}
function I(e, t) {
	let n = t.accessor(e);
	return L(n, t.accessor2 ? t.accessor2(e) : n, t);
}
function L(e, t, n) {
	let r = R(e, t);
	if (!r) return !1;
	let [i, a] = n.domain;
	return n.mode === "contain" ? r.start >= i && r.end <= a : r.start === r.end ? r.start >= i && r.start <= a : r.start < a && r.end > i;
}
function R(e, t) {
	if (e == null || t == null) return;
	let n = +e, r = +t;
	if (!(Number.isNaN(n) || Number.isNaN(r))) return {
		start: Math.min(n, r),
		end: Math.max(n, r)
	};
}
//#endregion
//#region ../core/src/data/columnarReadout.js
var z = class {
	#e = { status: "pending" };
	#t = /* @__PURE__ */ new Set();
	#n = /* @__PURE__ */ new Set();
	#r = /* @__PURE__ */ new Set();
	#i;
	#a;
	#o;
	#s = new E();
	constructor(e) {
		this.reportProcessingError = e;
	}
	get completed() {
		return this.#e.status === "ready";
	}
	get failure() {
		return this.#e.status === "failed" ? this.#e : void 0;
	}
	get dataRevision() {
		return this.#e.status === "ready" ? this.#e.snapshot.revision : -1;
	}
	get snapshot() {
		if (this.#e.status !== "ready") throw Error("View data is not ready.");
		return this.#e.snapshot;
	}
	install(e) {
		this.#e = e, this.#a = void 0, this.#o = void 0, this.#i?.clear(), this.#s.invalidate();
	}
	notify() {
		for (let e of this.#r) e();
		if (this.completed) for (let e of this.#t) e();
		for (let e of this.#n) e();
	}
	dispose() {
		this.install({ status: "pending" }), this.#t.clear(), this.#n.clear(), this.#r.clear();
	}
	isPublicationReady() {
		return this.completed;
	}
	observe(e) {
		return this.#t.add(e), () => this.#t.delete(e);
	}
	observeOutcome(e) {
		return this.#n.add(e), () => this.#n.delete(e);
	}
	subscribeDomainChanges(e) {
		return this.#r.add(e), () => this.#r.delete(e);
	}
	getItemCount() {
		return this.completed ? this.snapshot.rowCount : 0;
	}
	*getFacetIds() {
		if (this.completed) for (let { key: e } of this.snapshot.facets) yield e === null ? void 0 : e.slice();
	}
	getFacetRows(e) {
		return this.#c().get(e)?.rows;
	}
	getFacetBatches() {
		return this.#c().entries().map(([e, { rows: t }]) => [e, t]);
	}
	#c() {
		if (!this.#o) {
			let e = new n([], JSON.stringify);
			if (this.completed) for (let { key: t, blocks: n } of this.snapshot.facets) e.set(t?.slice(), {
				blocks: n,
				rows: {
					length: n.reduce((e, t) => e + u(t), 0),
					[Symbol.iterator]: () => l(n)
				}
			});
			this.#o = e;
		}
		return this.#o;
	}
	visitMatchingFacetRows(e, t, n, r, i) {
		let a = this.#c().get(e);
		if (a) for (let e of a.blocks) {
			let a = u(e);
			if (!a) continue;
			let o = S(e), s = C(e, t, o), l = n && C(e, n, o);
			for (let t = 0; t < a; t++) {
				let n = c(e, t), a = r(s(n), l?.(n));
				a !== void 0 && i(o(n), a);
			}
		}
	}
	*getData() {
		for (let { blocks: e } of this.snapshot.facets) yield* l(e);
	}
	visitData(e) {
		for (let t of this.getData()) e(t);
	}
	sampleNumericField(e, t) {
		let n = new Float32Array(Math.min(t, this.getItemCount()));
		if (!n.length) return n;
		let r = e.fieldBinding;
		if (!r) throw Error("Sampling requires a field accessor.");
		let { field: i, normalize: a, location: o } = r, s = m(i), l = new x(t);
		for (let { blocks: e } of this.snapshot.facets) for (let t of e) {
			let e = u(t);
			if (!e) continue;
			let r = h(t, s, o);
			for (let i = 0; i < e; i++) {
				let e = r(c(t, i)), o = l.take();
				o >= 0 && (n[o] = a ? a(e) : e);
			}
		}
		return n;
	}
	getCachedDomain(e, t) {
		if (!this.completed) return t();
		let n = this.#i ??= /* @__PURE__ */ new Map(), r = n.get(e);
		return r || (r = t(), n.set(e, r)), r;
	}
	getDomain(e, n) {
		let r = i(e);
		if (n.constant) r.extend(n({}));
		else if (this.completed) {
			let s = n.channelDef, l = t(s) && m(s.field);
			if (l && l.length === 1) {
				let t = !s || !("type" in s) ? e === "quantitative" : s.type === "quantitative", d = !t && (e === "nominal" || e === "ordinal");
				try {
					for (let { blocks: e } of this.snapshot.facets) for (let n of e) {
						let e = u(n);
						if (!e) continue;
						let i = d && f(n, l[0]);
						if (i) {
							r.extendAll(o(i, n.selection));
							continue;
						}
						let a = h(n, l);
						for (let i = 0; i < e; i++) {
							let e = a(c(n, i));
							(!t || Number.isFinite(e)) && r.extend(e);
						}
					}
				} catch (t) {
					let r = a(t, n.fieldBinding?.location);
					if (this.reportProcessingError?.(r)) return i(e);
					throw r;
				}
			} else for (let e of this.getData()) r.extend(n(e));
		}
		return r;
	}
	getViewportDomain(e, t, n) {
		let r = i(e);
		if (!this.completed) return r;
		let a = n.map(F);
		for (let { blocks: e } of this.snapshot.facets) for (let n of e) {
			let e = u(n);
			if (!e) continue;
			let i = S(n), o = C(n, t, i), s = a.map((e) => {
				let t = C(n, e.accessor, i), r = e.accessor2 ? C(n, e.accessor2, i) : void 0;
				return (n) => {
					let i = t(n);
					return L(i, r ? r(n) : i, e);
				};
			});
			for (let t = 0; t < e; t++) {
				let e = c(n, t);
				s.every((t) => t(e)) && r.extend(o(e));
			}
		}
		return r;
	}
	findDatumByUniqueId(e) {
		if (!this.completed) return;
		if (this.#a?.id === e) return this.#a.row;
		let t = this.snapshot, n = M(t, e);
		if (n === void 0) return;
		let r = t.readRow(n);
		return this.#a = {
			id: e,
			row: r
		}, r;
	}
	findDatumByKey(e, t) {
		let n = this.snapshot, r = this.#s.find(e, t, this.#l(n, e));
		if (r !== void 0) return n.readRow(r);
	}
	*#l(e, t) {
		let n = t.map(m), r = 0;
		for (let { blocks: t } of e.facets) for (let e of t) {
			let t = u(e);
			if (!t) continue;
			let i = r, a = n.map((t) => h(e, t));
			yield {
				length: t,
				readPart: (t, n) => a[n](c(e, t)),
				readValue: (e) => i + e
			}, r += t;
		}
	}
};
//#endregion
//#region ../core/src/utils/scaleNull.js
function B() {
	let e = (e) => e;
	return e.invert = (e) => e, e.copy = B, e.invertRange = () => {}, e.type = "null", e;
}
//#endregion
export { S as a, _ as c, C as i, g as l, z as n, x as o, I as r, b as s, B as t };
