import { r as e, t } from "./rasterization-Bv7WFLhb.js";
import { t as n } from "./renderCanvas2D-6-ZotVl9.js";
import { r } from "./rasterImage-ByeECuOH.js";
//#region ../core/src/rendering/canvas2d/svgRasterizer.js
function i() {
	let i, a, o;
	try {
		i = document.createElement("canvas"), a = i.getContext("2d"), o = document.createElement("canvas").getContext("2d");
	} catch (e) {
		throw new t("Unable to initialize Canvas2D SVG rasterization contexts.", { cause: e });
	}
	if (!a || !o) throw new t("Unable to initialize Canvas2D SVG rasterization contexts.");
	return async (t) => {
		let s = Math.ceil(t.logicalWidth * t.pixelRatio), c = Math.ceil(t.logicalHeight * t.pixelRatio), l = [];
		i.width = s, i.height = c;
		let u = e(t);
		for (let e of t.runs) n({
			layoutResult: u,
			context: a,
			width: t.logicalWidth,
			height: t.logicalHeight,
			devicePixelRatio: t.pixelRatio,
			background: null,
			paint: !0,
			applyViewOpacity: !1,
			markPredicate: (t) => e.marks.has(t),
			opacityLayers: l,
			textMetrics: t.textMetrics
		}), r(e, i, o, t.pixelRatio);
	};
}
//#endregion
export { i as createCanvas2DSvgRasterizer };
