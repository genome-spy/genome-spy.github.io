import { a as e, s as t } from "./rasterization-Bv7WFLhb.js";
import { r as n } from "./performanceProfiler-CPLEjApa.js";
//#region ../core/src/rendering/canvasLayout.js
function r(r, i, { renderingOptions: a = { firstFacet: !0 }, profile: o = !1, onInvalidSize: s } = {}) {
	i.invalidateSize();
	for (let c = 0; c < 5; c++) {
		let c = i.getLogicalCanvasSize(), { width: l, height: u } = c;
		if (isNaN(l) || isNaN(u)) {
			s?.(c);
			return;
		}
		let d = i.getDevicePixelRatio(c), f = () => e(r, t.create(0, 0, l, u), {
			devicePixelRatio: d,
			renderingOptions: a
		}), p = o ? n("layout", f) : f();
		if (!i.invalidateSize()) return {
			layoutResult: p,
			canvasSize: c,
			devicePixelRatio: d
		};
	}
	throw Error("Layout did not settle: canvas size kept changing.");
}
//#endregion
//#region ../core/src/rendering/canvasSizeHelper.js
var i = class {
	constructor(e, t, n, r) {
		this._container = e, this._canvas = t, this._sizeSource = n, this._onPhysicalSizeChange = r ?? (() => {}), this._logicalCanvasSize = void 0, this._devicePixelContentBoxSize = void 0, this._devicePixelContentBoxObserver = void 0, this._observeDevicePixelContentBox();
	}
	invalidate() {
		this._logicalCanvasSize = void 0;
	}
	finalize() {
		this._devicePixelContentBoxObserver && this._devicePixelContentBoxObserver.disconnect();
	}
	getPhysicalCanvasSize(e) {
		e ||= this.getLogicalCanvasSize();
		let t = window.devicePixelRatio ?? 1, n = this._devicePixelContentBoxSize;
		return n && n.logical.width == e.width && n.logical.height == e.height && n.dpr == t ? n.physical : {
			width: Math.round(e.width * t),
			height: Math.round(e.height * t)
		};
	}
	getDevicePixelRatio(e) {
		e ||= this.getLogicalCanvasSize();
		let t = this.getPhysicalCanvasSize(e), n = e.width > 0 ? t.width / e.width : void 0, r = e.height > 0 ? t.height / e.height : void 0;
		return n !== void 0 && r !== void 0 ? (n + r) / 2 : n === void 0 ? r === void 0 ? window.devicePixelRatio ?? 1 : r : n;
	}
	getLogicalCanvasSize() {
		if (this._logicalCanvasSize) return this._logicalCanvasSize;
		let e = this._sizeSource(), t = window.getComputedStyle(this._container, null), n = this._container.getBoundingClientRect(), r = parseFloat(t.paddingLeft), i = parseFloat(t.paddingRight), a = parseFloat(t.paddingTop), o = parseFloat(t.paddingBottom), s = parseFloat(t.borderLeftWidth), c = parseFloat(t.borderRightWidth), l = parseFloat(t.borderTopWidth), u = parseFloat(t.borderBottomWidth), d = e.width ?? n.width - r - i - s - c, f = e.height ?? n.height - a - o - l - u;
		return this._logicalCanvasSize = {
			width: d,
			height: f
		}, this._logicalCanvasSize;
	}
	_observeDevicePixelContentBox() {
		if (typeof ResizeObserver != "function") return;
		let e = new ResizeObserver((e) => {
			let t = e.find((e) => e.target == this._canvas);
			if (!t) return;
			let n = t.devicePixelContentBoxSize;
			if (!n) return;
			let r = Array.isArray(n) ? n[0] : n;
			if (!r) return;
			let i = {
				physical: {
					width: r.inlineSize,
					height: r.blockSize
				},
				logical: {
					width: t.contentRect.width,
					height: t.contentRect.height
				},
				dpr: window.devicePixelRatio ?? 1
			}, a = this._devicePixelContentBoxSize;
			this._devicePixelContentBoxSize = i, !(a && a.physical.width == i.physical.width && a.physical.height == i.physical.height && a.logical.width == i.logical.width && a.logical.height == i.logical.height && a.dpr == i.dpr) && this._onPhysicalSizeChange();
		});
		try {
			e.observe(this._canvas, { box: "device-pixel-content-box" }), this._devicePixelContentBoxObserver = e;
		} catch {
			e.disconnect();
		}
	}
}, a = .5;
function o(e, t, n = 1) {
	return {
		x: (Math.floor(e * n) + .5) / n,
		y: (Math.floor(t * n) + .5) / n
	};
}
//#endregion
export { r as i, o as n, i as r, a as t };
