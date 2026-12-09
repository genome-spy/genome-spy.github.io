import { L as e, n as t, q as n } from "./triangleProjection-DRTzMRoM.js";
import { t as r } from "./dataSource-Dr6VyZh4.js";
import { r as i } from "./url-DCO3vP2S.js";
import { t as a } from "./debounce-FGbymg9y.js";
//#region ../core/src/data/sources/lazy/hiGlassTiles.js
function o(e, t, n, r) {
	let i = e.bins_per_dimension, a = e.max_width / i, o = Math.max(...t.map(([e, t], r) => Math.abs(t - e) / Math.min(n[r], i * 8))), s = Math.max(0, Math.min(e.max_zoom, Math.floor(Math.log2(a / o)))), c = e.max_width / 2 ** s, l = Math.min(...t[0]), u = Math.max(...t[0]), d = r === void 0 ? void 0 : (u - l) * r / n[0], [f, p] = d === void 0 ? t[1] : [l, u + d], m = Math.max(Math.min(f, p), e.min_pos[1]), h = Math.min(Math.max(f, p), e.max_pos[1]), g = [];
	for (let t = Math.floor(m / c); m < h && t * c < h; t++) {
		let n = l, r = u;
		if (d !== void 0) {
			let e = Math.max(m, t * c), i = Math.min(h, (t + 1) * c);
			n = Math.max(2 * l - i, e - 2 * d, l - d), r = Math.min(2 * u - e, i, u);
		}
		let i = Math.max(n, e.min_pos[0]), a = Math.min(r, e.max_pos[0]);
		i < a && g.push([
			t,
			Math.floor(i / c),
			Math.ceil(a / c)
		]);
	}
	return {
		level: s,
		width: c,
		rows: g,
		key: [s, ...g.flat()].join(".")
	};
}
function s({ dense: e, dtype: t }, n) {
	if (t !== "float16" && t !== "float32") throw Error("Unsupported HiGlass tile dtype: " + t);
	let r = Uint8Array.fromBase64?.(e) ?? Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), i = t === "float16" ? 2 : 4;
	if (r.length !== n * n * i) throw Error("Unexpected HiGlass tile size.");
	let a = new DataView(r.buffer, r.byteOffset), o = t === "float16" ? a.getFloat16 ?? c : a.getFloat32, s = new Float32Array(n * n);
	for (let e = 0; e < s.length; e++) s[e] = o.call(a, e * i, !0);
	return s;
}
function c(e, t) {
	let n = this.getUint16(e, t), r = n & 32768 ? -1 : 1, i = n >> 10 & 31, a = n & 1023;
	return i === 31 ? a ? NaN : r * Infinity : i === 0 ? r * a * 2 ** -24 : r * (1 + a / 1024) * 2 ** (i - 15);
}
function l(e, t) {
	let n = new Float32Array(e.length);
	for (let r = 0; r < t; r++) for (let i = 0; i < t; i++) n[i * t + r] = e[r * t + i];
	return n;
}
function u(e, t) {
	for (let n = 1; n < t; n++) for (let r = 0; r < n; r++) e[r * t + n] = e[n * t + r];
}
//#endregion
//#region ../core/src/data/sources/lazy/hiGlassTileSource.js
var d = class extends r {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n;
	#r = new AbortController();
	#i;
	#a;
	#o = !1;
	#s = () => {
		this.#d(!0);
	};
	#c = a(() => this.#d(), () => n(this.params.debounce), !1);
	constructor(n, r) {
		if (super(r), this.params = e(this.paramRuntime, {
			...n,
			debounce: n.debounce ?? 200
		}), this.#n = (n.cacheSizeMiB ?? 64) * 1024 ** 2, !Number.isFinite(this.#n) || this.#n < 0) throw Error("HiGlass cacheSizeMiB must be a finite nonnegative number.");
		if (this.baseUrl = new URL(i(r.getBaseUrl(), n.url)), this.baseUrl.pathname.endsWith("/") || (this.baseUrl.pathname += "/"), this.scales = [r.getScaleResolution("x")], t(r) || this.scales.push(r.getScaleResolution("y")), this.scales.some((e) => e?.type !== "locus")) throw Error("HiGlass needs a locus scale on each matrix axis.");
		this.registerDisposer(() => {
			this.view.context.animator.cancelTransition(this.#s), this.#c.cancel(), this.#r.abort(), this.#i?.controller.abort(), this.#t.clear();
		});
	}
	get label() {
		return "hiGlassSource";
	}
	get isRemoteLazy() {
		return !0;
	}
	activate() {
		if (this.#o) return;
		this.#o = !0;
		let e = () => this.ensureViewportData();
		for (let t of this.scales) t.addEventListener("domain", e), this.registerDisposer(() => t.removeEventListener("domain", e));
		this.view.context.addBroadcastListener("layoutComputed", e), this.registerDisposer(() => this.view.context.removeBroadcastListener("layoutComputed", e));
	}
	async load() {
		if (this.#e) {
			this.#a = void 0, this.ensureViewportData();
			return;
		}
		let e = this.#r.signal;
		this.setLoadingStatus("loading"), this.reset();
		try {
			let t = await this.#m("tileset_info/", [this.params.tileset], e);
			e.throwIfAborted();
			let n = t[this.params.tileset];
			this.#l(n), this.#e = n, this.#d();
		} catch (t) {
			e.aborted || this.setLoadingStatus("error", t.message);
		}
	}
	#l(e) {
		let t = e?.max_width / (e?.bins_per_dimension * 2 ** e?.max_zoom);
		if (!e || !Number.isSafeInteger(e.max_zoom) || e.max_zoom < 0 || !Number.isSafeInteger(e.bins_per_dimension) || e.bins_per_dimension <= 0 || !Number.isSafeInteger(e.max_width) || e.max_width <= 0 || !Number.isSafeInteger(t) || t <= 0 || !Array.isArray(e.chromsizes) || !Array.isArray(e.min_pos) || e.min_pos.length !== 2 || !e.min_pos.every((e) => e === 0) || !Array.isArray(e.max_pos) || e.max_pos.length !== 2 || !e.max_pos.every((t) => Number.isFinite(t) && t > 0 && t <= e.max_width)) throw Error("HiGlass raster needs a square-bin, power-of-two matrix tileset.");
		for (let t of this.scales) {
			let { contigs: n } = t.getAssembly();
			if (n.length !== e.chromsizes.length || n.some(({ name: t, size: n }, r) => t !== e.chromsizes[r][0] || n !== e.chromsizes[r][1])) throw Error("HiGlass chromosome order or sizes differ from the locus scale assembly.");
		}
	}
	#u(e) {
		if (!this.#e) return;
		let [t, n] = this.scales, r = e?.x ?? t.getDomain();
		if (!n) {
			let e = this.view.getPlotSize();
			return e?.width > 0 && e.height > 0 ? o(this.#e, [r], [e.width], e.height) : void 0;
		}
		let i = [t.getAxisLength(), n.getAxisLength()];
		if (i.every((e) => e > 0)) return o(this.#e, [r, e?.y ?? n.getDomain()], i);
	}
	isDataReadyForDomain(e) {
		let t = this.#u(e);
		return !!t && t.key === this.#a;
	}
	isViewportReady(e) {
		return this.isDataReadyForDomain(e);
	}
	ensureViewportData() {
		this.#e && !this.disposed && (this.#c.cancel(), this.view.context.animator.requestTransition(this.#s));
	}
	async #d(e = !1) {
		if (this.disposed || !this.view.isVisible()) return;
		let t = this.#u();
		if (!t || this.#i?.key === t.key) return;
		if (this.#a === t.key) {
			this.#i?.controller.abort(), this.#i = void 0, this.setLoadingStatus("complete");
			return;
		}
		let { positions: n, missing: r } = this.#f(t);
		if (e && r.size) {
			this.#c();
			return;
		}
		this.#i?.controller.abort();
		let i = r.size ? new AbortController() : void 0;
		this.#i = i ? {
			key: t.key,
			controller: i
		} : void 0;
		try {
			let e = {};
			if (i && (this.setLoadingStatus("loading"), e = await this.#m("tiles/", r, i.signal), i.signal.throwIfAborted(), this.#u()?.key !== t.key)) return;
			let a = this.#p(t.width, n, e);
			this.#a = void 0, this.reset(), this.publishFileRows({ type: "file" }, [a]), this.#a = t.key, this.complete(), this.setLoadingStatus("complete");
		} catch (e) {
			if (i?.signal.aborted || this.#u()?.key !== t.key) return;
			this.#a === t.key && (this.#a = void 0), this.setLoadingStatus("error", e.message);
		} finally {
			i && this.#i?.controller === i && (this.#i = void 0);
		}
	}
	#f({ level: e, rows: t }) {
		let n = this.#e.mirror_tiles !== !1, r = [], i = /* @__PURE__ */ new Set();
		for (let [a, o, s] of t) for (let t = o; t < s; t++) {
			let o = n && t > a, s = [
				this.params.tileset,
				e,
				o ? a : t,
				o ? t : a
			].join(".");
			r.push({
				x: t,
				y: a,
				id: s,
				mirrored: o
			}), this.#t.has(s) || i.add(s);
		}
		return {
			positions: r,
			missing: i
		};
	}
	#p(e, t, n) {
		let { bins_per_dimension: r, mirror_tiles: i } = this.#e, a = e / r;
		try {
			return t.map(({ x: t, y: o, id: c, mirrored: d }) => {
				let f = this.#t.get(c);
				if (f) this.#t.delete(c);
				else {
					if (!(c in n)) throw Error("HiGlass omitted tile " + c);
					f = s(n[c], r), t === o && i !== !1 && u(f, r);
				}
				return this.#t.set(c, f), {
					binSize: a,
					dimensions: {
						column: {
							origin: t * e,
							step: a,
							count: r
						},
						row: {
							origin: o * e,
							step: a,
							count: r
						}
					},
					fields: { value: d ? l(f, r) : f }
				};
			});
		} finally {
			let e = r ** 2 * Float32Array.BYTES_PER_ELEMENT;
			for (; this.#t.size * e > this.#n;) this.#t.delete(this.#t.keys().next().value);
		}
	}
	async #m(e, t, n) {
		let r = new URL(e, this.baseUrl);
		for (let e of t) r.searchParams.append("d", e);
		let i = await fetch(r, { signal: AbortSignal.any([n, AbortSignal.timeout(2e4)]) });
		if (!i.ok) throw Error(`HiGlass returned HTTP ${i.status} for ${r}.`);
		return i.json();
	}
};
//#endregion
export { d as default };
