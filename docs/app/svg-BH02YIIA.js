import { E as e, Un as t } from "./triangleProjection-DRTzMRoM.js";
import { a as n, o as r, s as i, t as a, u as o, z as s } from "./rasterization-Bv7WFLhb.js";
import "./viewSelectors-D07A8CBT.js";
import { o as c, s as l } from "./clipOptions-w0Jcfkh9.js";
import { C as u, E as d, _ as f, a as p, d as m, f as h, g, m as _, o as v, p as y, r as b, u as x, v as S, w as C, x as w, y as T } from "./raster-BVrCxmyj.js";
import { C as E, S as D, T as O, _ as k, a as A, b as j, c as M, d as N, g as P, h as F, i as ee, l as te, m as ne, n as re, o as ie, p as ae, r as oe, s as se, t as ce, u as le, v as ue, x as de, y as fe } from "./order-yJ1WU4DP.js";
import { n as I, t as L } from "./svgNumber-DNxESJQB.js";
//#region ../core/src/rendering/svg/svgElement.js
var R = "http://www.w3.org/2000/svg";
function z(e, t) {
	let n = document.createElementNS(R, e);
	if (t) for (let [e, r] of Object.entries(t)) n.setAttribute(e, "" + r);
	return n;
}
//#endregion
//#region ../core/src/rendering/svg/svgAttributes.js
function B(e, t) {
	let n = Object.entries(t).filter(([t, n]) => !n.encoder.constant || (e.setAttribute(t, "" + V(n, {})), !1));
	return (e) => Object.fromEntries(n.map(([t, n]) => [t, V(n, e)]));
}
function V(e, t) {
	let n = e.encoder(t);
	return e.transform ? e.transform(n) : "" + n;
}
//#endregion
//#region ../core/src/rendering/svg/renderers/arrow.js
function pe(e, t) {
	let n = e, { coords: r, data: i, group: a, viewOpacity: o, visibleBounds: s } = t, c = n.encoders, l = B(a, {
		fill: {
			encoder: c.fill,
			transform: y
		},
		"fill-opacity": {
			encoder: c.fillOpacity,
			transform: (e) => +e * o
		},
		stroke: {
			encoder: c.stroke,
			transform: y
		},
		"stroke-opacity": {
			encoder: c.strokeOpacity,
			transform: (e) => +e * o
		},
		"stroke-width": {
			encoder: c.strokeWidth,
			transform: (e) => L(+e)
		}
	});
	a.setAttribute("stroke-linejoin", "miter");
	let u = E(n);
	return O(n, u, {
		coords: r,
		data: i,
		visibleBounds: s,
		viewOpacity: o,
		countOnly: t.countOnly
	}, (e) => {
		t.countOnly || (e.headShapeFallback && t.warn(`SVG export rendered unsupported arrow headShape "${u.headShape}" as a triangle.`), a.appendChild(z("path", {
			d: e.boundaryLoops.map(me).join(" "),
			...l(e.datum)
		})));
	});
}
function me(e) {
	return `M ${e.map(he).join(" L ")} Z`;
}
function he(e) {
	return `${L(e.x)} ${L(e.y)}`;
}
//#endregion
//#region ../core/src/rendering/svg/renderers/link.js
function ge(e, t) {
	let n = e, r = ue(n), { coords: i, data: a, group: o, viewOpacity: s, visibleBounds: c } = t, l = n.encoders, u = D(n, r.shape, t.secondOrderPass), d = .5, f = l.opacity.constant && l.size.constant, p = (e) => v(l.opacity, e) * s * Math.max(0, Math.min(v(l.size, e) / d, 1));
	f && o.setAttribute("stroke-opacity", "" + p({}));
	let m = B(o, {
		stroke: {
			encoder: l.color,
			transform: y
		},
		"stroke-width": {
			encoder: l.size,
			transform: (e) => L(Math.max(+e, d))
		}
	});
	o.setAttribute("fill", "none"), o.setAttribute("stroke-linecap", "butt"), o.setAttribute("stroke-linejoin", "miter"), o.setAttribute("stroke-miterlimit", "2");
	let h = o, g;
	return fe(n, r, {
		coords: i,
		data: a,
		visibleBounds: c
	}, ({ datum: e, geometry: n }) => {
		if (t.countOnly) return;
		let r = m(e);
		f || (r["stroke-opacity"] = p(e));
		let i = u && n.type == "cubic" ? t.getLinkArcFadeMaskUrl({
			p1: n.points[0],
			p4: n.points[3],
			distances: u
		}) : void 0;
		i !== g && (g = i, h = i ? z("g", { mask: i }) : o, i && o.appendChild(h)), h.appendChild(z("path", {
			d: n.type == "orthogonal" ? `M ${H(n.points[0])} L ${H(n.points[1])} L ${H(n.points[2])}` : `M ${H(n.points[0])} C ${n.points.slice(1).map(H).join(" ")}`,
			...r
		}));
	});
}
function H(e) {
	return e.map(L).join(" ");
}
//#endregion
//#region ../core/src/rendering/svg/renderers/point.js
function _e(e, t, n) {
	let r = e.encoders.semanticScore, i = r.branches[0].accessor, a = Math.min(e.getSemanticThreshold(), e.getSemanticThreshold("selected"));
	if (a === -Infinity || r.branches.length !== 1 || r.scale || !i.fieldBinding) return k(e, t, n);
	let o = e.unitView.getDataReadout(), s = n.data === o.getFacetRows(void 0) ? void 0 : n.facetId;
	return k(e, t, {
		...n,
		forEachCandidate: (e) => o.visitMatchingFacetRows(s, i, void 0, (e) => e < a ? void 0 : !0, e)
	});
}
function ve(e, t) {
	let n = e, r = P(n);
	if (t.countOnly) return _e(n, r, t);
	h(n, n.properties.fillGradientStrength) && t.warn("SVG export ignored unsupported point property fillGradientStrength."), n.properties.geometricZoomBound && t.warn("SVG export ignored unsupported point property geometricZoomBound.");
	let { inwardStroke: i, outsideStroke: a } = r, { group: o, viewOpacity: s } = t, c = n.encoders, l = x(c.fill), u = x(c.stroke);
	a && o.setAttribute("paint-order", "stroke fill");
	let d = B(o, {
		fill: {
			encoder: c.fill,
			transform: y
		},
		"fill-opacity": {
			encoder: c.fillOpacity,
			transform: (e) => +e * s
		},
		stroke: {
			encoder: c.stroke,
			transform: y
		},
		"stroke-opacity": {
			encoder: c.strokeOpacity,
			transform: (e) => +e * s
		},
		"stroke-width": {
			encoder: c.strokeWidth,
			transform: (e) => L(e * (a ? 2 : 1))
		}
	}), f = o.getAttribute("fill"), p = o.getAttribute("fill-opacity"), m = o.getAttribute("stroke"), g = o.getAttribute("stroke-opacity"), v;
	function b(e) {
		v ??= /* @__PURE__ */ new Map();
		let t = v.get(e);
		if (t === void 0) {
			let [n, r, i] = _(e);
			t = `rgb(${n * 255},${r * 255},${i * 255})`, v.set(e, t);
		}
		return t;
	}
	let S = ye();
	return k(n, r, t, (e) => {
		let { datum: n, radius: r, geometryRadius: h, strokeWidth: _, lineShape: v } = e, y = {
			...d(n),
			...i && !v ? { "stroke-width": L(_) } : {},
			...v ? be(c, n, s, u) : {}
		};
		if (a && !v && _ > 0) {
			let n = String(y.stroke ?? m), i = u(n), a = +(y["stroke-opacity"] ?? g) * i;
			if (a > 0) {
				let s = String(y.fill ?? f), c = l(s), u = +(y["fill-opacity"] ?? p) * c;
				if (a <= u && r > 0) u < 1 && (y.opacity = u, y["fill-opacity"] = 1, y["stroke-opacity"] = a / u, c < 1 && (y.fill = b(s)), i < 1 && (y.stroke = b(n)));
				else {
					u > 0 && o.appendChild(U(e, r, {
						...y,
						stroke: "none"
					}, S, t.warn)), y.fill = "none", y["stroke-width"] = L(_), o.appendChild(U(e, r, y, S, t.warn, _ / 2));
					return;
				}
			}
		}
		let x = r == h ? 0 : +(y["stroke-opacity"] ?? g) * u(String(y.stroke ?? m)), C = x > 0, w = i && !v && C && e.shape !== "circle" && e.shape !== "square" ? t.getPointClipPathUrl(e.shape) : void 0;
		if (w) {
			y["stroke-width"] = L(_ * 2), y["stroke-linejoin"] = "round", y["clip-path"] = w, o.appendChild(U(e, r, y, S, t.warn));
			return;
		}
		let T = !v && r != h && (!C || x < 1) && +(y["fill-opacity"] ?? p) * l(String(y.fill ?? f)) > 0;
		T && (o.appendChild(U(e, r, {
			...y,
			stroke: "none"
		}, S, t.warn)), y.fill = "none"), (!T || C) && o.appendChild(U(e, h, y, S, t.warn));
	});
}
function U(e, t, n, r, i, a = 0) {
	let { shape: o, x: s, y: c, angle: l } = e, u = L(s), d = L(c), f = L(t + a), p;
	if (o == "circle") p = z("circle", {
		cx: u,
		cy: d,
		r: f,
		...n
	});
	else if (o == "square") t += a, p = z("rect", {
		x: L(s - t),
		y: L(c - t),
		width: L(t * 2),
		height: L(t * 2),
		...n
	});
	else {
		let e = r.build(o, s, c, t, a);
		e ? p = z("path", {
			d: e,
			...n
		}) : (i(`SVG export rendered unsupported point shape "${o}" as a circle.`), p = z("circle", {
			cx: u,
			cy: d,
			r: f,
			...n
		}));
	}
	return l && p.setAttribute("transform", `rotate(${L(l)} ${u} ${d})`), p;
}
function ye() {
	let e = "", t = (e, t) => `${L(e)} ${L(t)}`, n = {
		moveTo(n, r) {
			e += `${e ? " M" : "M"} ${t(n, r)}`;
		},
		lineTo(n, r) {
			e += ` L ${t(n, r)}`;
		},
		closePath() {
			e += " Z";
		}
	};
	return { build(t, r, i, a, o) {
		return e = "", F(t, r, i, a, n, o) ? e : void 0;
	} };
}
function be(e, t, n, r) {
	let i = y(e.stroke(t)), a = v(e.strokeOpacity, t), o = a * r(i) <= 0;
	return {
		fill: "none",
		stroke: y(o ? e.fill(t) : i),
		"stroke-opacity": (o ? v(e.fillOpacity, t) : a) * n,
		"stroke-width": L(v(e.strokeWidth, t)),
		"stroke-linecap": "butt"
	};
}
//#endregion
//#region ../core/src/rendering/svg/renderers/rect.js
function xe(e, t) {
	let n = e, r = ae(n), { shadow: i, hatch: a } = r, { group: o, viewOpacity: s } = t, c = n.encoders, l = x(c.fill), u = B(o, {
		fill: {
			encoder: c.fill,
			transform: y
		},
		"fill-opacity": {
			encoder: c.fillOpacity,
			transform: (e) => +e
		},
		stroke: {
			encoder: c.stroke,
			transform: y
		},
		"stroke-opacity": {
			encoder: c.strokeOpacity,
			transform: (e) => +e
		},
		"stroke-width": {
			encoder: c.strokeWidth,
			transform: (e) => L(+e)
		}
	}), d = i.opacity > 0 ? {
		fill: i.color,
		"fill-opacity": 1,
		stroke: i.color,
		"stroke-opacity": 1,
		opacity: I(i.opacity * s),
		filter: t.getShadowFilterUrl(i)
	} : null;
	return ne(n, r, t, (e) => {
		if (t.countOnly) return;
		let { datum: n, x: r, y: i, width: f, height: p, radii: m, opacityFactor: h, strokeWidth: g, fill: _, fillOpacity: b } = e, x = {
			...u(n),
			...h * s == 1 ? {} : { opacity: I(h * s) }
		};
		if (a != "none" && g > 0 && (x.fill = t.getRectHatchPatternUrl({
			type: a,
			fill: y(c.fill(n)),
			fillOpacity: v(c.fillOpacity, n),
			stroke: y(c.stroke(n)),
			strokeOpacity: v(c.strokeOpacity, n),
			strokeWidth: g
		}), x["fill-opacity"] = 1), d) {
			let e = W(r, i, f, p, m, {
				...d,
				"stroke-width": L(g)
			});
			if (a == "none" && _ != "none" && b * l(_) == 1 && h == 1) o.appendChild(e);
			else {
				let n = g / 2, a = Object.fromEntries(Object.entries(m).map(([e, t]) => [e, t + n])), s = G(r - n, i - n, f + n * 2, p + n * 2, a), c = z("g", { "clip-path": t.getShadowClipPathUrl(s) });
				c.appendChild(e), o.appendChild(c);
			}
		}
		o.appendChild(W(r, i, f, p, m, x));
	});
}
function W(e, t, n, r, i, a) {
	if (Se(i)) {
		let o = i.topLeft, s = L(e), c = L(t), l = L(e + n), u = L(t + r);
		return z("rect", {
			x: s,
			y: c,
			width: L(l - s),
			height: L(u - c),
			...o ? {
				rx: L(o),
				ry: L(o)
			} : {},
			...a
		});
	}
	return z("path", {
		d: G(e, t, n, r, i),
		...a
	});
}
function Se(e) {
	return Object.values(e).every((t) => t == e.topLeft);
}
function G(e, t, n, r, i) {
	let a = e + n, o = t + r, { topLeft: s, topRight: c, bottomRight: l, bottomLeft: u } = i;
	return [
		`M ${q(e + s, t)}`,
		`H ${L(a - c)}`,
		K(c, a, t + c, a, t),
		`V ${L(o - l)}`,
		K(l, a - l, o, a, o),
		`H ${L(e + u)}`,
		K(u, e, o - u, e, o),
		`V ${L(t + s)}`,
		K(s, e + s, t, e, t),
		"Z"
	].join(" ");
}
function K(e, t, n, r, i) {
	return e ? `A ${L(e)} ${L(e)} 0 0 1 ${q(t, n)}` : `L ${q(r, i)}`;
}
function q(e, t) {
	return `${L(e)} ${L(t)}`;
}
//#endregion
//#region ../core/src/rendering/svg/rulePath.js
function Ce(e, t, n, r, i) {
	if (r?.some((e) => e < 0 || !Number.isFinite(e))) throw Error("Invalid stroke dash pattern: " + JSON.stringify(r));
	let a = t / 2, o = [], s = (e, t) => {
		if (e === t && n === "butt") return;
		n === "square" && (e -= a, t += a);
		let r = o.at(-1);
		r && e <= r[1] ? r[1] = Math.max(r[1], t) : o.push([e, t]);
	}, c = r?.length ?? 0, l = (r?.reduce((e, t) => e + t, 0) ?? 0) * (c % 2 ? 2 : 1);
	if (l === 0) s(0, e);
	else {
		let t = -((i % l + l) % l);
		for (let n = 0; t <= e; n++) {
			let i = t + r[n % c];
			n % 2 == 0 && i >= 0 && s(Math.max(0, t), Math.min(e, i)), t = i;
		}
	}
	let u = "", d = (e, t) => `A${a} ${a} 0 0 1 ${e} ${t}`;
	for (let e = 0; e < o.length;) {
		let r = e;
		if (n === "round") for (; r + 1 < o.length && o[r + 1][0] - o[r][1] < t;) r++;
		u += `M${o[e][0]} ${-a}H${o[e][1]}`;
		for (let t = e; t < r; t++) {
			let e = o[t][1], n = o[t + 1][0], r = (e + n) / 2, i = Math.sqrt(Math.max(0, a * a - ((n - e) / 2) ** 2));
			u += d(r, -i) + d(n, -a) + `H${o[t + 1][1]}`;
		}
		u += n === "round" ? d(o[r][1], a) : `V${a}`, u += `H${o[r][0]}`;
		for (let t = r; t > e; t--) {
			let e = o[t - 1][1], n = o[t][0], r = (e + n) / 2, i = Math.sqrt(Math.max(0, a * a - ((n - e) / 2) ** 2));
			u += d(r, i) + d(e, a) + `H${o[t - 1][0]}`;
		}
		n === "round" && (u += d(o[e][0], -a)), u += "Z", e = r + 1;
	}
	return u;
}
//#endregion
//#region ../core/src/rendering/svg/renderers/rule.js
function J(e, t) {
	let n = e, r = le(n), i = r.strokeAlign, { coords: a, data: o, group: s, viewOpacity: c, visibleBounds: l } = t, u = n.encoders, d = n.getType() === "rule", f = h(n, n.properties.strokeDash), p = h(n, n.properties.strokeDashOffset), m = B(s, {
		stroke: {
			encoder: u.fill,
			transform: y
		},
		"stroke-width": {
			encoder: u.size,
			transform: (e) => L(+e)
		}
	});
	return s.setAttribute("stroke-linecap", r.strokeCap), f && (s.setAttribute("stroke-dasharray", f.map(L).join(" ")), s.setAttribute("stroke-dashoffset", "" + L(p))), N(n, r, {
		coords: a,
		data: o,
		visibleBounds: l
	}, (e) => {
		if (t.countOnly) return;
		let n = v(u.opacity, e.datum) * c, a = d ? v(u.fillOpacity, e.datum) : 1;
		if (e.strokeWidth > 0) {
			let o = e.x2 - e.x1, c = e.y2 - e.y1, l = Math.hypot(o, c), d = Math.atan2(c, o) * 180 / Math.PI, m = Ce(l, L(e.size), r.strokeCap, f, p), h = z("g", {
				transform: `translate(${L(e.x1)} ${L(e.y1)}) rotate(${d})`,
				opacity: n,
				"stroke-dasharray": "none"
			});
			h.append(z("path", {
				d: m,
				fill: "none",
				stroke: e.stroke,
				"stroke-width": (i === "center" ? 1 : 2) * e.strokeWidth,
				...i === "center" ? {} : { mask: t.getRuleStrokeMaskUrl(m, l, e.size / 2, e.strokeWidth + 1, i === "inside") },
				"stroke-opacity": e.strokeOpacity,
				"stroke-linejoin": "round"
			}), z("path", {
				d: m,
				fill: y(u.fill(e.datum)),
				"fill-opacity": a,
				stroke: "none"
			})), i !== "outside" && h.insertBefore(h.lastChild, h.firstChild), s.appendChild(h);
		} else s.appendChild(z("line", {
			x1: L(e.x1),
			y1: L(e.y1),
			x2: L(e.x2),
			y2: L(e.y2),
			...m(e.datum),
			"stroke-opacity": n * a
		}));
	});
}
//#endregion
//#region ../core/src/rendering/svg/renderers/text.js
function we(e, t) {
	let n = e, r = n.properties, i = t.textMetrics ?? n.unitView.context.textMetrics, a = i.requestFont(r), o = ee(i, r), s = M(n), { coords: c, data: l, group: u, viewOpacity: d, visibleBounds: f, anchorCullBounds: p } = t, m = n.encoders, g = Object.assign((e) => v(m.opacity, e) * v(m.fillOpacity, e) * d, { constant: m.opacity.constant && m.fillOpacity.constant }), _ = B(u, {
		fill: {
			encoder: m.fill,
			transform: y
		},
		"fill-opacity": { encoder: g },
		"font-size": {
			encoder: m.size,
			transform: (e) => L(+e)
		}
	});
	u.setAttribute("font-family", A(r.font)), u.setAttribute("font-style", r.fontStyle ?? "normal"), u.setAttribute("font-weight", "" + se(r.fontWeight ?? "normal")), u.setAttribute("text-anchor", Te[s.align]);
	let b = {
		top: {
			width: h(n, r.viewportEdgeFadeWidthTop),
			distance: h(n, r.viewportEdgeFadeDistanceTop)
		},
		right: {
			width: h(n, r.viewportEdgeFadeWidthRight),
			distance: h(n, r.viewportEdgeFadeDistanceRight)
		},
		bottom: {
			width: h(n, r.viewportEdgeFadeWidthBottom),
			distance: h(n, r.viewportEdgeFadeDistanceBottom)
		},
		left: {
			width: h(n, r.viewportEdgeFadeWidthLeft),
			distance: h(n, r.viewportEdgeFadeDistanceLeft)
		}
	}, x = te(n, s, {
		coords: c,
		data: l,
		visibleBounds: f,
		anchorCullBounds: p,
		fontMeasurement: a,
		measureLogoInkBounds: o
	}, (e) => {
		if (t.countOnly) return;
		if (e.logoTransform) {
			e.multiCharacterLogo && t.warn("SVG export stretches multi-character logo text as a single glyph cell.");
			let n = [`translate(${L(e.x)} ${L(e.y)})`];
			e.angle && n.push(`rotate(${L(e.angle)})`), (e.dx || e.dy) && n.push(`translate(${L(e.dx)} ${L(e.dy)})`), n.push(`scale(${L(e.logoTransform.scaleX)} ${L(e.logoTransform.scaleY)})`), n.push(`translate(${L(-e.logoTransform.originX)} ${L(-e.logoTransform.originY)})`);
			let r = z("text", {
				x: 0,
				y: 0,
				"text-anchor": "start",
				transform: n.join(" "),
				..._(e.datum),
				"font-size": e.size
			});
			r.textContent = e.text, u.appendChild(r);
			return;
		}
		let n = [`translate(${L(e.x)} ${L(e.y)})`];
		e.angle && n.push(`rotate(${L(e.angle)})`), (e.dx || e.dy) && n.push(`translate(${L(e.dx)} ${L(e.dy)})`), e.scale != 1 && n.push(`scale(${L(e.scale)})`);
		let r = z("text", {
			x: 0,
			y: 0,
			dy: L(ie(s.baseline, e.size)),
			..._(e.datum),
			...e.fadeOpacity == 1 ? {} : { opacity: I(e.fadeOpacity) },
			transform: n.join(" ")
		});
		r.textContent = e.text, u.appendChild(r);
	});
	if (!t.countOnly && u.childElementCount > 0) {
		let e = t.getViewportEdgeFadeMaskUrl(b);
		e && u.setAttribute("mask", e);
	}
	return x;
}
var Te = {
	left: "start",
	center: "middle",
	right: "end"
}, Y = 64;
function Ee(e, n) {
	let r = Oe(e.unitView);
	if (!r) return;
	let i = e.unitView.getScaleResolution(r.channel)?.getScale();
	if (!i || !t(i.type)) return;
	let { coords: a, data: o, group: s, viewOpacity: c, visibleBounds: l } = n, u = o[Symbol.iterator](), d = u.next().value;
	if (d === void 0) return 0;
	let f = e.encoders, p = r.channel == "stroke" ? f.stroke : f.fill, h = ke(e.unitView.spec.encoding.x), g = Infinity, _ = Infinity, v = -Infinity, b = -Infinity, x = m(a, f, "x", d), S = m(a, f, "y", d), C = [0, 0], w = [0, 0], E = n.countOnly ? void 0 : [], D = 0;
	for (let e = d; e !== void 0; e = u.next().value) {
		let [t, n] = x(e, C), [r, i] = S(e, w);
		g = Math.min(g, t, n), _ = Math.min(_, r, i), v = Math.max(v, t, n), b = Math.max(b, r, i), D++, E && E.push({
			offset: Number(e.position),
			color: y(p(e))
		});
	}
	if (!T(l, g, _, v, b)) return 0;
	if (!E) return D;
	E.sort((e, t) => e.offset - t.offset);
	let O = De(E), k = [
		{
			offset: 0,
			color: O[0].color
		},
		...O,
		{
			offset: 1,
			color: O.at(-1).color
		}
	], A = n.getLegendGradientUrl({
		x1: g,
		y1: h ? _ : b,
		x2: h ? v : g,
		y2: _,
		stops: k
	}), j = L(g), M = L(_), N = L(v), P = L(b), F = Number(f.fillOpacity(d)) * c;
	return s.appendChild(z("rect", {
		x: j,
		y: M,
		width: L(N - j),
		height: L(P - M),
		fill: A,
		"fill-opacity": I(F),
		stroke: "none"
	})), D;
}
function De(e) {
	return e.length <= Y ? e : Array.from({ length: Y }, (t, n) => e[Math.round(n * (e.length - 1) / 63)]);
}
function Oe(e) {
	let t = e;
	for (; t;) {
		let e = t.spec.data;
		if (e) return "lazy" in e && e.lazy.type == "legendGradient" ? e.lazy : void 0;
		t = t.dataParent;
	}
}
function ke(e) {
	return e != null && "field" in e && (e.field == "position0" || e.field == "position1");
}
//#endregion
//#region ../core/src/rendering/svg/renderers/index.js
var Ae = /* @__PURE__ */ new Map([
	["arrow", pe],
	["link", ge],
	["point", ve],
	["rect", xe],
	["rule", J],
	["text", we],
	["tick", J]
]);
function je(e, t) {
	if (e.getType() == "rect") {
		let n = Ee(e, t);
		if (n !== void 0) return n;
	}
	let n = Ae.get(e.getType());
	if (!n) throw Error(`SVG rendering is not implemented for mark type "${e.getType()}". View: ${e.unitView.getPathString()}`);
	return n(e, t);
}
//#endregion
//#region ../core/src/rendering/svg/pointClipPath.js
function Me(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity, a = (e, a) => {
		t = Math.min(t, e), n = Math.min(n, a), r = Math.max(r, e), i = Math.max(i, a);
	};
	if (!F(e, 0, 0, 1, {
		moveTo: a,
		lineTo: a,
		closePath() {}
	})) return;
	let o = "", s = (e, a) => `${(e - t) / (r - t)} ${(a - n) / (i - n)}`;
	return F(e, 0, 0, 1, {
		moveTo(e, t) {
			o += `M ${s(e, t)}`;
		},
		lineTo(e, t) {
			o += ` L ${s(e, t)}`;
		},
		closePath() {
			o += " Z";
		}
	}), o;
}
//#endregion
//#region ../core/src/rendering/svg/rectHatchPattern.js
function Ne(e, t) {
	let n = t.strokeWidth, r = [
		"dots",
		"rings",
		"ringsLarge"
	].includes(t.type), i = [
		"diagonal",
		"antiDiagonal",
		"cross"
	].includes(t.type), a = [
		"vertical",
		"horizontal",
		"grid"
	].includes(t.type), o = r ? n * 7 : n * (i ? 6 : 4), s = a ? n * 2 : n, c = o, l = r ? o * 2 : o, u = z("pattern", {
		id: e,
		x: 0,
		y: 0,
		width: L(c),
		height: L(l),
		patternUnits: "userSpaceOnUse"
	});
	u.appendChild(z("rect", {
		width: L(c),
		height: L(l),
		fill: t.fill,
		"fill-opacity": I(t.fillOpacity)
	}));
	let d = z("g", {
		fill: "none",
		stroke: t.stroke,
		"stroke-opacity": I(t.strokeOpacity),
		"stroke-width": L(s),
		"stroke-linecap": "square"
	});
	return Pe(d, t.type, o, s), u.appendChild(d), u;
}
function Pe(e, t, n, r) {
	let i = (t) => e.appendChild(z("path", { d: t })), a = (e) => L(e), o = (e) => {
		for (let t of [
			-n,
			0,
			n
		]) i(`M ${a(t - r)} ${a(e ? -r : n + r)} L ${a(t + n + r)} ${a(e ? n + r : -r)}`);
	};
	switch (t) {
		case "diagonal":
			o(!0);
			break;
		case "antiDiagonal":
			o(!1);
			break;
		case "cross":
			o(!0), o(!1);
			break;
		case "vertical":
			i(`M 0 ${a(-r)} V ${a(n + r)}`);
			break;
		case "horizontal":
			i(`M ${a(-r)} 0 H ${a(n + r)}`);
			break;
		case "grid":
			i(`M 0 ${a(-r)} V ${a(n + r)} M ${a(-r)} 0 H ${a(n + r)}`);
			break;
		case "dots":
		case "rings":
		case "ringsLarge": {
			let r = n * (t == "dots" ? .07 : t == "rings" ? .2 : .35), i = (t, n) => e.appendChild(z("circle", {
				cx: L(t),
				cy: L(n),
				r: L(r)
			}));
			i(n / 2, 0), i(n / 2, n * 2), i(0, n), i(n, n);
			break;
		}
		default: throw Error(`Unknown rectangle hatch pattern: ${t}`);
	}
}
//#endregion
//#region ../core/src/rendering/svg/linkArcFadeMask.js
function Fe(e, t, n, r) {
	let { normalX: i, normalY: a, offset: o, start: s, end: c } = r, l = i * o, u = a * o, d = e + "-gradient", f = z("linearGradient", {
		id: d,
		gradientUnits: "userSpaceOnUse",
		x1: L(l - i * c),
		y1: L(u - a * c),
		x2: L(l + i * c),
		y2: L(u + a * c),
		spreadMethod: "pad"
	});
	for (let { offset: e, opacity: t } of j(s, c)) f.appendChild(z("stop", {
		offset: X(e, 3),
		"stop-color": "white",
		"stop-opacity": X(t, 3)
	}));
	let p = z("mask", {
		id: e,
		x: 0,
		y: 0,
		width: L(t),
		height: L(n),
		maskUnits: "userSpaceOnUse",
		maskContentUnits: "userSpaceOnUse",
		"mask-type": "luminance"
	});
	return p.appendChild(z("rect", {
		width: L(t),
		height: L(n),
		fill: `url(#${d})`
	})), {
		gradient: f,
		mask: p
	};
}
function X(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
//#endregion
//#region ../core/src/rendering/svg/svgViewRenderingContext.js
var Z = class extends r {
	#e;
	#t;
	#n = [];
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new WeakMap();
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Map();
	#u = /* @__PURE__ */ new Set();
	#d = !1;
	#f = /* @__PURE__ */ new Map();
	#p = new w();
	#m = z("g");
	#h;
	#g;
	#_ = !1;
	#v = [];
	#y;
	#b = 0;
	#x = 0;
	#S = 0;
	#C = 0;
	#w = 0;
	#T = 0;
	#E = 0;
	constructor(e, t) {
		super(e), this.width = t.width, this.height = t.height, this.textMetrics = t.textMetrics, this.#g = t.maxVectorInstances, this.#_ = t.embedRasterMarks ?? !1;
		let n = L(t.width), r = L(t.height);
		this.#e = z("svg", {
			xmlns: R,
			width: n,
			height: r,
			viewBox: `0 0 ${n} ${r}`
		}), this.#t = z("defs"), this.#e.appendChild(this.#t), t.background != null && this.#e.appendChild(z("rect", {
			width: n,
			height: r,
			fill: t.background,
			"data-export-background": ""
		}));
	}
	beginInstanceCounting() {
		if (this.#n.length || this.#d) throw Error("Cannot start SVG instance counting during traversal.");
		this.#f = /* @__PURE__ */ new Map(), this.#d = !0;
	}
	endInstanceCounting() {
		if (this.#n.length || !this.#d) throw Error("SVG instance counting is not active or traversal is incomplete.");
		this.#d = !1;
	}
	getVisibleInstanceCount(e) {
		return this.#f.get(e) ?? 0;
	}
	requiresRasterization(e) {
		return e instanceof o;
	}
	getVisibleInstanceCounts() {
		return new Map(this.#f);
	}
	getRasterRuns() {
		this.#k();
		for (let e of this.#v) e.image || this.#A(e);
		return this.#v;
	}
	beginSampleFacetBatch() {
		if (this.#h) throw Error("Nested sample facet batches are not supported.");
		this.#h = {
			viewGroups: /* @__PURE__ */ new WeakMap(),
			markGroups: /* @__PURE__ */ new WeakMap(),
			markGroupElements: /* @__PURE__ */ new Set(),
			rasterRuns: /* @__PURE__ */ new WeakMap()
		};
	}
	endSampleFacetBatch() {
		let e = this.#h;
		if (!e) throw Error("No sample facet batch is active.");
		for (let t of e.markGroupElements) t.childElementCount || t.remove();
		this.#h = void 0;
	}
	pushView(t, n) {
		let r = t.getPathString();
		if (s(this.#n)?.exportExcluded || e(t) && t.name.startsWith("scrollbar-")) {
			this.#n.push({
				view: t,
				node: this.currentNode,
				coords: n,
				exportExcluded: !0
			});
			return;
		}
		if (this.#d) {
			this.#n.push({
				view: t,
				node: this.currentNode,
				coords: n,
				exportExcluded: !1
			});
			return;
		}
		let i = t.getOpacity();
		i !== 1 && this.#k();
		let a = this.#h, o = a?.viewGroups.get(t);
		if (o) {
			if (o.parentNode !== this.currentNode) throw Error(`Sample-faceted view was rendered under multiple parents: ${r}`);
		} else {
			o = z("g", {
				id: Ie(t.name, this.#b++),
				"data-name": t.name,
				"data-view-path": r,
				...i === 1 ? {} : { opacity: I(i) }
			});
			let e = z("title");
			e.textContent = r, o.appendChild(e), this.currentNode.appendChild(o), a?.viewGroups.set(t, o);
		}
		this.#n.push({
			view: t,
			node: o,
			coords: n,
			exportExcluded: !1
		});
	}
	popView(e) {
		let t = this.#n.pop();
		if (t?.view !== e) throw Error("Unbalanced SVG view rendering context stack.");
		!this.#d && !t.exportExcluded && e.getOpacity() !== 1 && this.#k();
	}
	renderMark(e, t) {
		if (s(this.#n)?.exportExcluded) return;
		let n = t.sampleFacetRenderingOptions;
		if (n && n.locSize.size <= 0 || e.unitView.getEffectiveOpacity() <= 0) return;
		let r = c(t), i = l(r, e.properties.clip, this.currentCoords), a = f(this.width, this.height, i);
		if (!S(a)) return;
		if (this.requiresRasterization(e)) {
			this.#D(e, t, a);
			return;
		}
		let o = this.getVisibleInstanceCount(e);
		if (!this.#d && this.#g != null && o == 0) return;
		if (!this.#d && this.#g != null && o > this.#g) {
			this.#O(e, a);
			return;
		}
		let p = C(e, t, this.currentCoords, this.#p);
		if (!p) return;
		let m = u(e, t), h = g(this.currentCoords, r, e.properties.cullByVisibleRange), _ = !this.#d && this.#h != null, v = _ ? this.getClipPathUrl(i) : void 0, y = _ ? this.#h.markGroups.get(e)?.get(v ?? "") : void 0;
		!this.#d && !y && this.#k();
		let b = this.#d ? this.#m : this.#j(e, v), x = e.getOrder?.(), w = !this.#d && x && x.isActive(), T = (n, r = !1) => {
			let i = je(e, {
				coords: p,
				data: n,
				facetId: t.facetId,
				group: b,
				visibleBounds: a,
				anchorCullBounds: h,
				viewOpacity: 1,
				textMetrics: this.textMetrics,
				secondOrderPass: r,
				countOnly: this.#d,
				getViewportEdgeFadeMaskUrl: (e) => this.#d ? void 0 : this.getViewportEdgeFadeMaskUrl(e),
				getShadowFilterUrl: (e) => this.#d ? "" : this.getShadowFilterUrl(e),
				getRuleStrokeMaskUrl: (e, t, n, r, i) => this.getRuleStrokeMaskUrl(e, t, n, r, i),
				getPointClipPathUrl: (e) => this.getPointClipPathUrl(e),
				getShadowClipPathUrl: (e) => this.#d ? "" : this.getShadowClipPathUrl(e),
				getRectHatchPatternUrl: (e) => this.#d ? "" : this.getRectHatchPatternUrl(e),
				getLinkArcFadeMaskUrl: (e) => this.#d ? void 0 : this.getLinkArcFadeMaskUrl(e),
				getLegendGradientUrl: (e) => this.#d ? "" : this.getLegendGradientUrl(e),
				warn: (t) => {
					this.#d || this.#u.add(`${t} View: ${e.unitView.getPathString()}`);
				}
			});
			this.#d && this.#f.set(e, this.getVisibleInstanceCount(e) + i);
		};
		if (w && m) {
			let e = ce(d(m), 0, m.length, x.predicate, x.passes);
			for (let [t, n] of e.entries()) n.length !== 0 && T(n, t === 1);
		} else T(m ?? []);
		if (!this.#d && !_ && b.childElementCount > 0) {
			let e = this.getClipPathUrl(i);
			e && b.setAttribute("clip-path", e), this.currentNode.appendChild(b);
		}
	}
	#D(e, t, n) {
		if (this.#d && this.#_) return;
		let r = C(e, t, this.currentCoords, this.#p);
		if (!r) return;
		let i = u(e, t);
		if (!i?.length) return;
		let a = 0, o = {
			x1: Infinity,
			y1: Infinity,
			x2: -Infinity,
			y2: -Infinity
		};
		if (p(e, {
			coords: r,
			data: i,
			visibleBounds: n
		}, (e, t, r, i, s, c) => {
			let l = b(t, r, i, s, c), u = c?.clip ?? n;
			l.x1 = Math.max(u.x1, l.x1), l.y1 = Math.max(u.y1, l.y1), l.x2 = Math.min(u.x2, l.x2), l.y2 = Math.min(u.y2, l.y2), l.x2 > l.x1 && l.y2 > l.y1 && (Q(o, l), a++);
		}), a && (this.#f.set(e, this.getVisibleInstanceCount(e) + a), !this.#d)) {
			if (!this.#_) throw Error("Raster marks require asynchronous SVG export.");
			this.#O(e, o);
		}
	}
	#O(e, t) {
		let n = this.#n.findLast((e) => e.node.hasAttribute("opacity"))?.node ?? this.#e, r = this.#h?.rasterRuns.get(e);
		if (r) {
			if (r.opacityScope !== n) throw Error("Sample-faceted raster mark crossed SVG opacity scopes.");
			Q(r.bounds, t), r.viewNodes.add(this.currentNode);
			return;
		}
		let i = this.#y;
		if (i) Q(i.bounds, t);
		else {
			let e = document.createComment("raster-run");
			this.currentNode.appendChild(e), i = {
				marks: /* @__PURE__ */ new Set(),
				viewNodes: /* @__PURE__ */ new Set(),
				anchor: e,
				opacityScope: n,
				bounds: { ...t },
				image: void 0
			}, this.#y = i;
		}
		i.marks.add(e), i.viewNodes.add(this.currentNode), this.#h?.rasterRuns.set(e, i);
	}
	#k() {
		let e = this.#y;
		e && (this.#v.push(e), this.#y = void 0);
	}
	#A(e) {
		let t = Le(e.viewNodes), n = Array.from(e.marks, (e) => e.getType()), r = z("g", {
			id: `rasterized-${n.join("-")}-${this.#E++}`,
			"data-name": `Rasterized ${n.join(", ")}`,
			"data-rasterized": ""
		}), i = z("image", { preserveAspectRatio: "none" });
		r.appendChild(i);
		let a = e.anchor.parentNode;
		t == a ? t.insertBefore(r, e.anchor) : t.insertBefore(r, Re(a, t)), e.anchor.remove();
		for (let n of e.viewNodes) ze(n, t);
		e.image = i;
	}
	#j(e, t) {
		let n = this.#h;
		if (!n) return z("g", { "data-mark-type": e.getType() });
		let r = n.markGroups.get(e);
		r || (r = /* @__PURE__ */ new Map(), n.markGroups.set(e, r));
		let i = t ?? "", a = r.get(i);
		if (a) {
			if (a.parentNode !== this.currentNode) throw Error(`Sample-faceted mark was rendered under multiple parents: ${e.unitView.getPathString()}`);
		} else a = z("g", { "data-mark-type": e.getType() }), t && a.setAttribute("clip-path", t), this.currentNode.appendChild(a), r.set(i, a), n.markGroupElements.add(a);
		return a;
	}
	getClipPathUrl(e) {
		if (!e) return;
		let t = e.rect.flatten(), n = [
			e.clipX ? t.x : 0,
			e.clipY ? t.y : 0,
			e.clipX ? t.width : this.width,
			e.clipY ? t.height : this.height
		].map(L), r = n.join(","), i = this.#r.get(r);
		if (!i) {
			i = "clip-" + this.#x++;
			let e = z("clipPath", {
				id: i,
				clipPathUnits: "userSpaceOnUse"
			});
			e.appendChild(z("rect", {
				x: n[0],
				y: n[1],
				width: n[2],
				height: n[3]
			})), this.#t.appendChild(e), this.#r.set(r, i);
		}
		return `url(#${i})`;
	}
	getShadowFilterUrl(e) {
		let t = L(Math.max(e.blur / 2.5, .25)), n = L(e.offsetX), r = L(e.offsetY), i = [
			t,
			n,
			r
		].join(","), a = this.#a.get(i);
		if (!a) {
			a = "shadow-" + this.#C++;
			let e = z("filter", {
				id: a,
				x: 0,
				y: 0,
				width: L(this.width),
				height: L(this.height),
				filterUnits: "userSpaceOnUse",
				primitiveUnits: "userSpaceOnUse",
				"color-interpolation-filters": "sRGB"
			});
			e.appendChild(z("feGaussianBlur", {
				in: "SourceGraphic",
				stdDeviation: t,
				result: "blur"
			})), e.appendChild(z("feOffset", {
				in: "blur",
				dx: n,
				dy: r,
				result: "offsetBlur"
			})), this.#t.appendChild(e), this.#a.set(i, a);
		}
		return `url(#${a})`;
	}
	getRuleStrokeMaskUrl(e, t, n, r, i = !1) {
		let a = "rule-stroke-" + this.#x++, o = {
			x: -n - r,
			y: -n - r,
			width: t + 2 * (n + r),
			height: 2 * (n + r)
		}, s = z("mask", {
			id: a,
			...o,
			maskUnits: "userSpaceOnUse",
			maskContentUnits: "userSpaceOnUse",
			"mask-type": "luminance"
		});
		return s.append(z("rect", {
			...o,
			fill: i ? "black" : "white"
		}), z("path", {
			d: e,
			fill: i ? "white" : "black",
			stroke: "none"
		})), this.#t.appendChild(s), `url(#${a})`;
	}
	getPointClipPathUrl(e) {
		let t = this.#s.get(e);
		if (!t) {
			let n = Me(e);
			if (n === void 0) return;
			t = "point-clip-" + this.#x++;
			let r = z("clipPath", {
				id: t,
				clipPathUnits: "objectBoundingBox"
			});
			r.appendChild(z("path", { d: n })), this.#t.appendChild(r), this.#s.set(e, t);
		}
		return `url(#${t})`;
	}
	getShadowClipPathUrl(e) {
		let t = this.#o.get(e);
		if (!t) {
			t = "shadow-clip-" + this.#x++;
			let n = z("clipPath", {
				id: t,
				clipPathUnits: "userSpaceOnUse"
			});
			n.appendChild(z("path", {
				d: `M 0 0 V ${L(this.height)} H ${L(this.width)} V 0 Z ${e}`,
				"clip-rule": "evenodd",
				"fill-rule": "evenodd"
			})), this.#t.appendChild(n), this.#o.set(e, t);
		}
		return `url(#${t})`;
	}
	getRectHatchPatternUrl(e) {
		let t = JSON.stringify([
			e.type,
			e.fill,
			I(e.fillOpacity),
			e.stroke,
			I(e.strokeOpacity),
			I(e.strokeWidth)
		]), n = this.#c.get(t);
		return n || (n = "rect-hatch-" + this.#w++, this.#t.appendChild(Ne(n, e)), this.#c.set(t, n)), `url(#${n})`;
	}
	getLegendGradientUrl(e) {
		let t = "legend-gradient-" + this.#T++, n = z("linearGradient", {
			id: t,
			gradientUnits: "userSpaceOnUse",
			x1: L(e.x1),
			y1: L(e.y1),
			x2: L(e.x2),
			y2: L(e.y2)
		});
		for (let t of e.stops) n.appendChild(z("stop", {
			offset: I(t.offset),
			"stop-color": t.color
		}));
		return this.#t.appendChild(n), `url(#${t})`;
	}
	getLinkArcFadeMaskUrl(e) {
		let t = de(e.p1, e.p4, e.distances);
		if (!t) return;
		let n = this.#l.get(t.key);
		if (!n) {
			n = "link-arc-fade-" + this.#S++;
			let { gradient: e, mask: r } = Fe(n, this.width, this.height, t);
			this.#t.appendChild(e), this.#t.appendChild(r), this.#l.set(t.key, n);
		}
		return `url(#${n})`;
	}
	getViewportEdgeFadeMaskUrl(e) {
		let t = Object.entries(e).filter(([, e]) => e.width > 0 && Number.isFinite(e.distance));
		if (!t.length) return;
		let n = s(this.#n);
		if (!n) throw Error("No current view in SVG rendering context.");
		let r = this.#i.get(n.view);
		if (!r) {
			r = "edge-fade-" + this.#S++;
			let e = L(this.width), i = L(this.height), a = z("mask", {
				id: r,
				x: 0,
				y: 0,
				width: e,
				height: i,
				maskUnits: "userSpaceOnUse",
				maskContentUnits: "userSpaceOnUse",
				"mask-type": "luminance"
			});
			a.appendChild(z("rect", {
				width: e,
				height: i,
				fill: "white"
			}));
			for (let [o, s] of t) {
				let t = r + "-" + o, c = Be(t, o, s, n.coords);
				this.#t.appendChild(c), a.appendChild(z("rect", {
					width: e,
					height: i,
					fill: `url(#${t})`
				}));
			}
			this.#t.appendChild(a), this.#i.set(n.view, r);
		}
		return `url(#${r})`;
	}
	getSvg() {
		return this.#e;
	}
	getWarnings() {
		return Array.from(this.#u);
	}
	get currentNode() {
		return s(this.#n)?.node ?? this.#e;
	}
	get currentCoords() {
		let e = s(this.#n);
		if (!e) throw Error("No current view in SVG rendering context.");
		return e.coords;
	}
};
function Ie(e, t) {
	let n = e.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
	return `${/^[A-Za-z_]/.test(n) ? n : n ? "view-" + n : "view"}-${t}`;
}
function Q(e, t) {
	e.x1 = Math.min(e.x1, t.x1), e.y1 = Math.min(e.y1, t.y1), e.x2 = Math.max(e.x2, t.x2), e.y2 = Math.max(e.y2, t.y2);
}
function Le(e) {
	let [t, ...n] = Array.from(e), r = t;
	for (; n.some((e) => !r.contains(e));) r = r.parentNode;
	return r;
}
function Re(e, t) {
	let n = e;
	for (; n.parentNode != t;) n = n.parentNode;
	return n;
}
function ze(e, t) {
	let n = e;
	for (; n != t && n.matches("g[data-view-path]") && Array.from(n.children).every((e) => e.tagName == "title");) {
		let e = n.parentNode;
		n.remove(), n = e;
	}
}
function Be(e, t, n, r) {
	let i = t == "top" ? r.y + n.distance : t == "right" ? r.x2 - n.distance : t == "bottom" ? r.y2 - n.distance : r.x + n.distance, a = t == "left" || t == "right", o = i + (t == "top" || t == "left" ? 1 : -1) * n.width, s = z("linearGradient", {
		id: e,
		gradientUnits: "userSpaceOnUse",
		x1: L(a ? i : 0),
		y1: L(a ? 0 : i),
		x2: L(a ? o : 0),
		y2: L(a ? 0 : o)
	});
	return s.appendChild(z("stop", {
		offset: 0,
		"stop-color": "black",
		"stop-opacity": 1
	})), s.appendChild(z("stop", {
		offset: 1,
		"stop-color": "black",
		"stop-opacity": 0
	})), s;
}
//#endregion
//#region ../core/src/rendering/svg/index.js
function $({ viewRoot: e, logicalWidth: t, logicalHeight: r, background: a = "white", textMetrics: o = e.context.textMetrics }) {
	let s = new Z({ picking: !1 }, {
		width: t,
		height: r,
		background: a,
		textMetrics: o
	});
	return n(e, i.create(0, 0, t, r), { renderingOptions: { firstFacet: !0 } }).collectRenderCommands(s), {
		svg: s.getSvg(),
		warnings: s.getWarnings()
	};
}
async function Ve({ viewRoot: e, logicalWidth: t, logicalHeight: r }) {
	let a = new Z({ picking: !1 }, {
		width: t,
		height: r,
		background: null,
		textMetrics: await We(e)
	});
	return a.beginInstanceCounting(), n(e, i.create(0, 0, t, r), { renderingOptions: { firstFacet: !0 } }).collectRenderCommands(a), a.endInstanceCounting(), { layers: Array.from(a.getVisibleInstanceCounts(), ([e, t]) => ({
		viewName: e.unitView.name,
		viewTitle: e.unitView.getTitleText(),
		viewPath: e.unitView.getPathString(),
		markType: e.getType(),
		instanceCount: t,
		...a.requiresRasterization(e) && { requiresRasterization: !0 }
	})).filter((e) => e.instanceCount > 0) };
}
async function He(e) {
	return Ue({
		...e,
		maxVectorInstances: e.rasterization?.maxVectorInstances,
		pixelRatio: e.rasterization?.pixelRatio
	});
}
async function Ue({ viewRoot: e, rasterizeSvgRuns: t, logicalWidth: r, logicalHeight: o, background: s = "white", maxVectorInstances: c, pixelRatio: l = 2, textMetrics: u }) {
	u ??= await We(e), Ke({
		maxVectorInstances: c,
		pixelRatio: l
	});
	let d = new Z({ picking: !1 }, {
		width: r,
		height: o,
		background: s,
		maxVectorInstances: c,
		embedRasterMarks: !0,
		textMetrics: u
	}), f = i.create(0, 0, r, o), p = n(e, f, { renderingOptions: { firstFacet: !0 } });
	c != null && (d.beginInstanceCounting(), p.collectRenderCommands(d), d.endInstanceCounting()), p.collectRenderCommands(d);
	let m = d.getRasterRuns(), h = (e) => e.marks.values().some((e) => d.requiresRasterization(e));
	if (m.length) try {
		if (!t) throw new a("No SVG rasterizer is available.");
		await t({
			runs: m,
			viewRoot: e,
			layoutResult: p,
			textMetrics: u,
			logicalWidth: r,
			logicalHeight: o,
			pixelRatio: l
		});
	} catch (t) {
		if (t instanceof a) {
			if (m.some(h)) throw new a("SVG export requires a raster rendering backend for raster marks.", { cause: t });
			return Ge({
				viewRoot: e,
				logicalWidth: r,
				logicalHeight: o,
				background: s,
				textMetrics: u
			});
		}
		throw t;
	}
	return {
		svg: d.getSvg(),
		warnings: d.getWarnings(),
		rasterized: m.map((e) => ({
			targets: Array.from(e.marks, (e) => ({
				markType: e.getType(),
				instanceCount: d.getVisibleInstanceCount(e)
			})),
			reason: h(e) ? "raster-mark" : "instance-threshold",
			...c != null && { maxVectorInstances: c },
			pixelRatio: l
		}))
	};
}
async function We(e) {
	if (!document.fonts) return e.context.textMetrics;
	let t = re(document);
	return await oe(t, e), t;
}
function Ge(e) {
	let t = $(e);
	return {
		...t,
		warnings: [...t.warnings, "SVG rasterization was requested but no raster rendering backend is available; exported all marks as vectors."],
		rasterized: []
	};
}
function Ke(e) {
	if (e.maxVectorInstances !== void 0 && (!Number.isInteger(e.maxVectorInstances) || e.maxVectorInstances < 0)) throw RangeError("maxVectorInstances must be a non-negative integer.");
	if (e.pixelRatio != null && (!Number.isFinite(e.pixelRatio) || e.pixelRatio <= 0)) throw RangeError("SVG raster pixelRatio must be positive.");
}
//#endregion
export { Ve as analyzeSvgExport, Ue as createRasterizedSvg, $ as createSvg, He as createSvgExport };
