import { r as e, t } from "./rasterization-Bv7WFLhb.js";
import { r as n } from "./order-yJ1WU4DP.js";
import { t as r } from "./renderCanvas2D-6-ZotVl9.js";
//#region ../core/src/rendering/canvas2d/rasterExport.js
async function i(e) {
	let t = e.mimeType ?? "image/png";
	if (t != "image/png") throw Error(`Unsupported raster export MIME type: ${t}`);
	let r = e.textMetrics ?? e.viewRoot.context.textMetrics;
	await n(r, e.viewRoot);
	let i = o({
		...e,
		textMetrics: r
	});
	return new Promise((e, n) => {
		i.toBlob((t) => {
			t ? e(t) : n(/* @__PURE__ */ Error("Canvas2D could not encode the raster export."));
		}, t);
	});
}
function a(e) {
	return o({
		...e,
		pixelRatio: e.devicePixelRatio ?? e.pixelRatio
	}).toDataURL("image/png");
}
function o(n) {
	let i = n.logicalWidth ?? n.liveSize.width, a = n.logicalHeight ?? n.liveSize.height, o = n.pixelRatio ?? n.liveDevicePixelRatio, s, c;
	try {
		s = document.createElement("canvas"), s.width = Math.floor(i * o), s.height = Math.floor(a * o), c = s.getContext("2d");
	} catch (e) {
		throw new t("Unable to initialize a Canvas2D export context.", { cause: e });
	}
	if (!c) throw new t("Unable to initialize a Canvas2D export context.");
	return r({
		layoutResult: e({
			viewRoot: n.viewRoot,
			logicalWidth: i,
			logicalHeight: a,
			pixelRatio: o
		}),
		context: c,
		width: i,
		height: a,
		devicePixelRatio: o,
		background: n.clearColor ?? null,
		paint: !0,
		textMetrics: n.textMetrics ?? n.viewRoot.context.textMetrics
	}), s;
}
//#endregion
export { a as exportCanvas, i as exportRaster };
