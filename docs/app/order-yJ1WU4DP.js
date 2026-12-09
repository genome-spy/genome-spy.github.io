import { Mt as e, fr as t, jt as n, n as r } from "./triangleProjection-DRTzMRoM.js";
import { H as i } from "./defaultLocale-XlQSw-4m.js";
import { C as a, l as o } from "./rasterization-Bv7WFLhb.js";
import { g as s } from "./specError-7ouePmo_.js";
import { S as c, b as l, c as u, d, f, o as p, p as m, s as h, u as g, y as _ } from "./raster-BVrCxmyj.js";
//#region ../core/src/rendering/immediate/geometry/polygonUnion.js
var v = 1e-8;
function y(e) {
	let t = e.flatMap((e, t) => e.map((n, r) => ({
		a: n,
		b: e[(r + 1) % e.length],
		polygonIndex: t
	}))), n = [];
	for (let r of t) {
		let i = [0, 1];
		for (let e of t) r.polygonIndex != e.polygonIndex && b(r, e, i);
		i.sort((e, t) => e - t);
		for (let t = 0; t < i.length - 1; t++) {
			let a = i[t], o = i[t + 1];
			if (o - a <= v) continue;
			let s = E(r.a, r.b, a), c = E(r.a, r.b, o), l = E(s, c, .5);
			e.some((e, t) => t != r.polygonIndex && w(l, e)) || n.push({
				a: s,
				b: c,
				polygonIndex: r.polygonIndex
			});
		}
	}
	return C(S(n));
}
function b(e, t, n) {
	let r = O(e.b, e.a), i = O(t.b, t.a), a = O(t.a, e.a), o = A(r, i);
	if (Math.abs(o) > v) {
		let e = A(a, i) / o, t = A(a, r) / o;
		e > v && e < .99999999 && t >= -1e-8 && t <= 1.00000001 && n.push(e);
	} else Math.abs(A(a, r)) <= v && (x(e, t.a, n), x(e, t.b, n));
}
function x(e, t, n) {
	let r = O(e.b, e.a), i = k(r, r), a = k(O(t, e.a), r) / i;
	a > v && a < .99999999 && n.push(a);
}
function S(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = D(n.a) + ":" + D(n.b), r = D(n.b) + ":" + D(n.a);
		t.has(r) ? t.delete(r) : t.has(e) || t.set(e, n);
	}
	return Array.from(t.values());
}
function C(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = D(n.a), r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	let n = new Set(e), r = [];
	for (; n.size;) {
		let e = n.values().next().value, i = [e.a], a = e;
		for (;;) {
			if (n.delete(a), i.push(a.b), D(a.b) == D(i[0])) {
				i.pop();
				break;
			}
			let e = (t.get(D(a.b)) ?? []).find((e) => n.has(e));
			if (!e) throw Error("Cannot chain SVG polygon union boundary.");
			a = e;
		}
		r.push(i);
	}
	return r;
}
function w(e, t) {
	let n = !1;
	for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
		let a = t[i], o = t[r];
		if (T(e, a, o)) return !1;
		a.y > e.y != o.y > e.y && e.x < (o.x - a.x) * (e.y - a.y) / (o.y - a.y) + a.x && (n = !n);
	}
	return n;
}
function T(e, t, n) {
	return Math.abs(A(O(e, t), O(n, t))) <= v && k(O(e, t), O(e, n)) <= v;
}
function E(e, t, n) {
	return {
		x: e.x + (t.x - e.x) * n,
		y: e.y + (t.y - e.y) * n
	};
}
function D(e) {
	return `${Math.round(e.x / v)},${Math.round(e.y / v)}`;
}
function O(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function k(e, t) {
	return e.x * t.x + e.y * t.y;
}
function A(e, t) {
	return e.x * t.y - e.y * t.x;
}
//#endregion
//#region ../core/src/rendering/immediate/marks/arrow.js
function j(e) {
	let t = e.properties, n = f(e, t.headSpacing);
	return {
		configuredRHeadSlope: H(f(e, t.headAngle)),
		configuredRHeadNotchSlope: H(f(e, t.headNotchAngle)),
		headShape: f(e, t.headShape),
		headWidth: f(e, t.headWidth),
		minSize: f(e, t.minSize),
		stem: f(e, t.stem),
		startNotch: f(e, t.startNotch),
		minStemLength: f(e, t.minStemLength),
		headSpacing: n,
		repeatHeads: n != null && n >= 0,
		headPlacement: f(e, t.headPlacement)
	};
}
function M(e, t, n, r, i) {
	let { viewOpacity: a } = n, o = e.encoders, s = g(o.stroke);
	return N(e, t, n, (e) => {
		let n = t.stem ? L(e.tail, e.tip, e.tangent, e.normal, e.stemHalfWidth, e.rHeadSlope, t.startNotch && !e.bidirectional, e.bidirectional) : null, c = n ? [n] : [];
		F(e, (t, n, r, i) => {
			let a = {
				x: t,
				y: n
			};
			c.push(e.renderedHeadShape == "open" ? R(a, r, i, e.headHalfWidth, e.rHeadSlope, e.rHeadNotchSlope, e.size) : I(a, r, i, e.headHalfWidth, e.rHeadSlope, e.rHeadNotchSlope));
		});
		let l = i ?? m(o.stroke(e.datum)), u = p(o.strokeOpacity, e.datum) * s(l) * a > 0 && e.strokeWidth > 0;
		r({
			datum: e.datum,
			boundaryLoops: c.length == 1 || !u ? c : y(c),
			strokeWidth: e.strokeWidth,
			headShapeFallback: e.headShapeFallback
		});
	});
}
function N(e, t, n, r) {
	let { coords: i, visibleBounds: o, countOnly: s } = n, l = c(n), u = l(), f = e.encoders;
	if (u === void 0) return 0;
	let m = d(i, f, "x", u, a(e, "x")), h = d(i, f, "y", u, a(e, "y")), g = [0, 0], v = [0, 0], y = {
		datum: {},
		tail: {
			x: 0,
			y: 0
		},
		tip: {
			x: 0,
			y: 0
		},
		tangent: {
			x: 0,
			y: 0
		},
		normal: {
			x: 0,
			y: 0
		},
		reverseTangent: {
			x: 0,
			y: 0
		},
		reverseNormal: {
			x: 0,
			y: 0
		},
		size: 0,
		stemHalfWidth: 0,
		headHalfWidth: 0,
		headAxisLength: 0,
		rHeadSlope: 0,
		rHeadNotchSlope: 0,
		strokeWidth: 0,
		repeatSpacing: Infinity,
		headRepeatFootprint: 0,
		geometryLength: 0,
		bidirectional: !1,
		stemContainsHead: !1,
		renderedHeadShape: "triangle",
		headShapeFallback: !1
	}, b = 0;
	for (let e = u; e !== void 0; e = l()) {
		m(e, g), h(e, v);
		let n = P(f.direction, e), i = n == "reverse", a = n == "both", c = i ? g[1] : g[0], l = i ? v[1] : v[0], u = i ? g[0] : g[1], d = i ? v[0] : v[1], x = u - c, S = d - l, C = Math.hypot(x, S);
		if (C == 0) continue;
		let w = x / C, T = S / C, E = Math.max(p(f.size, e), t.minSize), D = E / 2, O = Math.max(t.headWidth * E, 0) / 2, k = z({
			segmentLength: C,
			headHalfWidth: O,
			stemHalfWidth: t.stem ? D : -D,
			configuredRHeadSlope: t.configuredRHeadSlope,
			configuredRHeadNotchSlope: t.configuredRHeadNotchSlope,
			headRepeat: t.repeatHeads && !a,
			headPlacement: t.headPlacement,
			startNotch: t.startNotch && !a,
			minStemLength: t.minStemLength,
			headShape: t.headShape,
			bidirectional: a
		}), A = t.headShape == "open" ? k : Math.min(t.configuredRHeadNotchSlope, k), j = t.headShape == "open" ? E : 0, M = t.headPlacement == "outside" ? V(O, k, A, j) : 0, N = u + w * M, F = d + T * M;
		a && (c -= w * M, l -= T * M);
		let I = O * k, L = Math.hypot(O, I), R = t.headShape == "open" && L > 0 ? E * O / L : 0, B = N - w * (I + R), H = F - T * (I + R), U = a ? c + w * (I + R) : c, W = a ? l + T * (I + R) : l, K = p(f.strokeWidth, e), ee = Math.max(t.stem ? D : 0, O) + K * 2;
		if (!_(o, Math.min(c, N, B, U), Math.min(l, F, H, W), Math.max(c, N, B, U), Math.max(l, F, H, W), ee) || (b++, s)) continue;
		let q = t.headShape == "triangle" || t.headShape == "open" ? t.headShape : "triangle", te = I + j / Math.hypot(k, 1), ne = !t.repeatHeads || a ? Infinity : Math.max((t.headSpacing ?? 0) * E, te);
		y.datum = e, G(y.tail, c, l), G(y.tip, N, F), G(y.tangent, w, T), G(y.normal, -T, w), G(y.reverseTangent, -w, -T), G(y.reverseNormal, T, -w), y.size = E, y.stemHalfWidth = D, y.headHalfWidth = O, y.headAxisLength = I, y.rHeadSlope = k, y.rHeadNotchSlope = A, y.strokeWidth = K, y.repeatSpacing = ne, y.headRepeatFootprint = te, y.geometryLength = Math.hypot(N - c, F - l), y.bidirectional = a, y.stemContainsHead = t.stem && q == "triangle" && (!t.repeatHeads || a) && O <= D, y.renderedHeadShape = q, y.headShapeFallback = q != t.headShape, r(y);
	}
	return b;
}
function P(e, t) {
	let n = h(e, t);
	switch (n) {
		case "forward":
		case "reverse":
		case "both": return n;
		default: throw Error(`Invalid value for "direction" channel: ${n}`);
	}
}
function F(e, t) {
	e.bidirectional && !e.stemContainsHead && t(e.tail.x, e.tail.y, e.reverseTangent, e.reverseNormal);
	for (let n = 0; !e.stemContainsHead && !(n > 0 && n + e.headRepeatFootprint > e.geometryLength || (t(e.tip.x - e.tangent.x * n, e.tip.y - e.tangent.y * n, e.tangent, e.normal), !(e.repeatSpacing > 0) || !Number.isFinite(e.repeatSpacing))); n += e.repeatSpacing);
}
function I(e, t, n, r, i, a) {
	let o = r * i, s = o - r * a, c = U(U(e, W(t, -o)), W(n, r)), l = U(U(e, W(t, -o)), W(n, -r));
	return [
		e,
		c,
		U(e, W(t, -s)),
		l
	];
}
function L(e, t, n, r, i, a, o, s) {
	let c = i * a, l = U(U(t, W(n, -c)), W(r, i)), u = U(U(t, W(n, -c)), W(r, -i)), d = U(e, W(r, i)), f = U(e, W(r, -i));
	return s ? [
		t,
		l,
		U(U(e, W(n, c)), W(r, i)),
		e,
		U(U(e, W(n, c)), W(r, -i)),
		u
	] : [
		t,
		l,
		d,
		...o ? [U(e, W(n, i * a))] : [],
		f,
		u
	];
}
function R(e, t, n, r, i, a, o) {
	let s = r * i, c = U(U(e, W(t, -s)), W(n, r)), l = U(U(e, W(t, -s)), W(n, -r)), u = Math.hypot(r, s), d = u > 0 ? o * r / u : 0, f = u > 0 ? o * s / u : 0, p = U(U(c, W(t, -d)), W(n, -f)), m = U(U(l, W(t, -d)), W(n, f));
	return [
		e,
		c,
		p,
		U(e, W(t, -(s + d - (r - f) * a))),
		m,
		l
	];
}
function z({ segmentLength: e, headHalfWidth: t, stemHalfWidth: n, configuredRHeadSlope: r, configuredRHeadNotchSlope: i, headRepeat: a, headPlacement: o, startNotch: s, minStemLength: c, headShape: l, bidirectional: u }) {
	if (a || n < 0) return r;
	if (o == "outside") return !s || n <= 0 ? r : Math.min(r, Math.max(e - c, 0) / n);
	if (l != "triangle") return r;
	let d = Math.max(e - c, 0) / (u ? 2 : 1);
	return B(n, t, r, i) <= d ? r : d < n * i ? n > 0 ? K(d / n, 0, r) : 0 : K((d + (t - n) * i) / t, 0, r);
}
function B(e, t, n, r) {
	return t * n - (t - e) * Math.min(r, n);
}
function V(e, t, n, r) {
	if (e <= 0) return 0;
	let i = e * t, a = Math.hypot(e, i);
	return i + r * e / a - (e - r * i / a) * n;
}
function H(e) {
	let t = K(e, 1, 90) * Math.PI / 180;
	return 1 / Math.max(Math.tan(t), 1e-6);
}
function U(e, t) {
	return {
		x: e.x + t.x,
		y: e.y + t.y
	};
}
function W(e, t) {
	return {
		x: e.x * t,
		y: e.y * t
	};
}
function G(e, t, n) {
	e.x = t, e.y = n;
}
function K(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
//#endregion
//#region ../core/src/rendering/immediate/linkFading.js
var ee = 4;
function q(e, t, n) {
	let r = t[0] - e[0], i = t[1] - e[1], a = Math.hypot(r, i);
	if (a == 0) return;
	let o = -i / a, s = r / a;
	(o < 0 || o == 0 && s < 0) && (o = -o, s = -s);
	let c = o * e[0] + s * e[1], [l, u] = n, d = JSON.stringify([
		J(o, 6),
		J(s, 6),
		J(c, 1),
		J(l, 1),
		J(u, 1)
	]);
	return {
		normalX: o,
		normalY: s,
		offset: c,
		start: l,
		end: u,
		key: d
	};
}
function te(e, t, n = !1) {
	let r = f(e, e.properties.arcFadingDistance);
	return t != "arc" && t != "dome" || r === !1 || r[0] <= 0 || r[1] <= 0 || n && f(e, e.properties.noFadingOnSecondPass) ? !1 : r;
}
function ne(e, t) {
	let n = [], r = (r) => {
		for (let i = 0; i <= ee; i++) {
			let a = i / ee, o = r ? t + (e - t) * a : e + (t - e) * a, s = r ? (t - o) / (2 * t) : (t + o) / (2 * t), c = (o - e) / (t - e);
			n.push({
				offset: s,
				opacity: 1 - re(c)
			});
		}
	};
	return r(!0), r(!1), n;
}
function re(e) {
	let t = Math.max(0, Math.min(1, e));
	return t * t * (3 - 2 * t);
}
function J(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
//#endregion
//#region ../core/src/rendering/immediate/geometry/linkGeometry.js
function ie(e, t, n, r) {
	return r.shape == "orthogonal" ? {
		type: "orthogonal",
		points: [
			e,
			r.orient == "horizontal" ? [e[0], t[1]] : [t[0], e[1]],
			t
		]
	} : {
		type: "cubic",
		points: ae(e, t, n, r)
	};
}
function ae(e, t, n, r) {
	if (r.shape == "arc") {
		let i = [...e], a = [...t], o = X(a, i), s = le(o);
		if (s == 0) return [
			i,
			i,
			a,
			a
		];
		let c = Z(o, 1 / s), l = [-c[1], c[0]];
		s = oe(i, a, s, r.maxChordLength, n);
		let u = Math.max(s / 2 * r.arcHeightFactor, r.minArcHeight), d = Z(l, (r.flipArc ? -u : u) / .75);
		return [
			i,
			Y(i, d),
			Y(a, d),
			a
		];
	}
	if (r.shape == "dome") {
		let i, a, o;
		r.orient == "vertical" ? (i = [Math.min(e[0], t[0]), t[1]], a = [Math.max(e[0], t[0]), t[1]], o = [0, e[1] - t[1]]) : (i = [t[0], Math.min(e[1], t[1])], a = [t[0], Math.max(e[1], t[1])], o = [e[0] - t[0], 0]);
		let s = le(X(a, i));
		oe(i, a, s, r.maxChordLength, n), r.clampApex && se(i, a, r.orient, n);
		let c = Z(o, 1 / .75);
		return [
			i,
			Y(i, c),
			Y(a, c),
			a
		];
	}
	if (r.shape == "diagonal") {
		if (r.orient == "vertical") {
			let n = (e[1] + t[1]) / 2;
			return [
				e,
				[e[0], n],
				[t[0], n],
				t
			];
		}
		{
			let n = (e[0] + t[0]) / 2;
			return [
				e,
				[n, e[1]],
				[n, t[1]],
				t
			];
		}
	}
	if (r.shape == "line") {
		let n = Z(Y(e, t), .5);
		return [
			e,
			n,
			n,
			t
		];
	}
	throw Error(`Unsupported link shape: ${r.shape}`);
}
function oe(e, t, n, r, i) {
	if (n <= r) return n;
	let a = Z(X(t, e), 1 / n);
	return ce(e, i, 2) ? (ue(t, Y(e, Z(a, r))), r) : ce(t, i, 2) ? (ue(e, X(t, Z(a, r))), r) : n;
}
function se(e, t, n, r) {
	n == "vertical" ? (t[0] > 0 && (e[0] = Math.max(e[0], -t[0])), e[0] < r.width && (t[0] = Math.min(t[0], 2 * r.width - e[0]))) : (t[1] > 0 && (e[1] = Math.max(e[1], -t[1])), e[1] < r.height && (t[1] = Math.min(t[1], 2 * r.height - e[1])));
}
function ce(e, t, n) {
	return e[0] >= -t.width * n && e[0] <= t.width * (1 + n) && e[1] >= -t.height * n && e[1] <= t.height * (1 + n);
}
function Y(e, t) {
	return [e[0] + t[0], e[1] + t[1]];
}
function X(e, t) {
	return [e[0] - t[0], e[1] - t[1]];
}
function Z(e, t) {
	return [e[0] * t, e[1] * t];
}
function le(e) {
	return Math.hypot(e[0], e[1]);
}
function ue(e, t) {
	e[0] = t[0], e[1] = t[1];
}
//#endregion
//#region ../core/src/rendering/immediate/marks/link.js
function de(e) {
	let t = e.properties;
	return {
		shape: f(e, t.linkShape),
		orient: f(e, t.orient),
		arcHeightFactor: f(e, t.arcHeightFactor),
		flipArc: r(e.unitView) === "down",
		minArcHeight: f(e, t.minArcHeight),
		maxChordLength: f(e, t.maxChordLength),
		clampApex: f(e, t.clampApex)
	};
}
function fe(e, t, n, r) {
	let { coords: i, visibleBounds: o } = n, s = c(n), l = s(), u = e.encoders;
	if (l === void 0) return 0;
	let f = d(i, u, "x", l, a(e, "x")), m = d(i, u, "y", l, a(e, "y")), h = [0, 0], g = [0, 0], v = i.x, y = i.y, b = {
		width: i.width,
		height: i.height
	}, x = y + b.height, S = a(e, "x") || a(e, "y"), C = 0;
	for (let e = l; e !== void 0; e = s()) {
		if (f(e, h), m(e, g), (S || t.shape == "orthogonal") && h[0] === h[1] && g[0] === g[1]) continue;
		let [i, a] = h, [s, c] = g, l = ie([i - v, x - s], [a - v, x - c], b, t), d = Infinity, y = Infinity, w = -Infinity, T = -Infinity;
		for (let e of l.points) e[0] += v, e[1] = x - e[1], d = Math.min(d, e[0]), y = Math.min(y, e[1]), w = Math.max(w, e[0]), T = Math.max(T, e[1]);
		let E = p(u.size, e);
		_(o, d, y, w, T, Math.max(E, n.minPickingSize ?? 0) / 2) && (C++, r({
			datum: e,
			geometry: l,
			strokeWidth: E
		}));
	}
	return C;
}
//#endregion
//#region ../core/src/rendering/immediate/marks/point.js
function pe(e) {
	let t = o(f(e, e.strokeAlignSource));
	return {
		inwardStroke: t === 0,
		outsideStroke: t === 2,
		lineInwardStroke: e.properties.strokeAlign == null ? t === 0 : !!f(e, e.properties.inwardStroke)
	};
}
function me(t, n, r, i) {
	let o = c(r), s = o();
	if (s === void 0) return 0;
	let { coords: u, visibleBounds: f, anchorCullBounds: m, forEachCandidate: g } = r, v = t.encoders, y = d(u, v, "x", s), b = d(u, v, "y", s), x = [0, 0], S = [0, 0], C = t.getSemanticThreshold(), w = t.getSemanticThreshold("selected"), T = {
		datum: {},
		shape: "circle",
		x: 0,
		y: 0,
		radius: 0,
		geometryRadius: 0,
		boundsRadius: 0,
		angle: 0,
		strokeWidth: 0,
		lineShape: !1
	}, E = a(t, "x"), D = a(t, "y"), O = 0, k = (r) => {
		let a = p(v.semanticScore, r);
		if (a < C && (a < w || !t.isPreservedBySelection(r))) return;
		y(r, x), b(r, S);
		let o = x[0] + p(v.dx, r), s = S[0] - p(v.dy, r);
		if (E && (o = e(o, u.x, u.x2)), D && (s = e(s, u.y, u.y2)), l(m, o, s)) return;
		let c = Math.sqrt(p(v.size, r)) / 2, d = h(v.shape, r), g = p(v.strokeWidth, r), k = d == "x" || d == "+", A = k ? n.lineInwardStroke : n.inwardStroke;
		if (A && c <= 0) return;
		let j = A && !k ? Math.min(g, c) : g, M = A && !k ? c - j / 2 : c, N = A ? 0 : n.outsideStroke && !k ? Math.max(0, g) * (d === "circle" ? 1 : d.startsWith("triangle-") ? 2 : Math.SQRT2) : g / 2, P = c * Math.SQRT2 + N;
		_(f, o - P, s - P, o + P, s + P) && (i && (T.datum = r, T.shape = d, T.x = o, T.y = s, T.radius = c, T.geometryRadius = M, T.boundsRadius = P, T.angle = p(v.angle, r), T.strokeWidth = j, T.lineShape = k, i(T)), O++);
	};
	if (g) g(k);
	else for (let e = s; e !== void 0; e = o()) k(e);
	return O;
}
//#endregion
//#region ../core/src/rendering/immediate/geometry/pointPath.js
function he(e, t, n, r, i, a = 0) {
	let o = r * .4 + a, s = r * .15 + a;
	if (a > 0) {
		if (e === "diamond") r += Math.SQRT2 * a;
		else if (e.startsWith("triangle-")) {
			r += Math.sqrt(3) * a;
			let i = a / 2;
			e === "triangle-up" ? n -= i : e === "triangle-right" ? t += i : e === "triangle-down" ? n += i : e === "triangle-left" && (t -= i);
		} else r += a;
	}
	let c = Math.sqrt(3) * r / 2;
	switch (e) {
		case "diamond": return i.moveTo(t, n - r), i.lineTo(t + r, n), i.lineTo(t, n + r), i.lineTo(t - r, n), i.closePath(), !0;
		case "cross": return i.moveTo(t - o, n - r), i.lineTo(t + o, n - r), i.lineTo(t + o, n - o), i.lineTo(t + r, n - o), i.lineTo(t + r, n + o), i.lineTo(t + o, n + o), i.lineTo(t + o, n + r), i.lineTo(t - o, n + r), i.lineTo(t - o, n + o), i.lineTo(t - r, n + o), i.lineTo(t - r, n - o), i.lineTo(t - o, n - o), i.closePath(), !0;
		case "triangle-up": return i.moveTo(t, n - c), i.lineTo(t + r, n + c), i.lineTo(t - r, n + c), i.closePath(), !0;
		case "triangle-right": return i.moveTo(t + c, n), i.lineTo(t - c, n + r), i.lineTo(t - c, n - r), i.closePath(), !0;
		case "triangle-down": return i.moveTo(t, n + c), i.lineTo(t - r, n - c), i.lineTo(t + r, n - c), i.closePath(), !0;
		case "triangle-left": return i.moveTo(t - c, n), i.lineTo(t + c, n - r), i.lineTo(t + c, n + r), i.closePath(), !0;
		case "tick-up": return Q(i, t - s, n - r, t + s, n + a), !0;
		case "tick-right": return Q(i, t - a, n - s, t + r, n + s), !0;
		case "tick-down": return Q(i, t - s, n - a, t + s, n + r), !0;
		case "tick-left": return Q(i, t - r, n - s, t + a, n + s), !0;
		case "+": return i.moveTo(t - r, n), i.lineTo(t + r, n), i.moveTo(t, n - r), i.lineTo(t, n + r), !0;
		case "x": return i.moveTo(t - r, n - r), i.lineTo(t + r, n + r), i.moveTo(t + r, n - r), i.lineTo(t - r, n + r), !0;
		default: return !1;
	}
}
function Q(e, t, n, r, i) {
	e.moveTo(t, n), e.lineTo(r, n), e.lineTo(r, i), e.lineTo(t, i), e.closePath();
}
//#endregion
//#region ../core/src/rendering/immediate/marks/rect.js
var ge = .1;
function _e(e) {
	let t = e.properties, n = f(e, t.cornerRadius), r = {
		topLeft: f(e, t.cornerRadiusTopLeft ?? n),
		topRight: f(e, t.cornerRadiusTopRight ?? n),
		bottomRight: f(e, t.cornerRadiusBottomRight ?? n),
		bottomLeft: f(e, t.cornerRadiusBottomLeft ?? n)
	}, i = {
		blur: f(e, t.shadowBlur ?? 0),
		color: f(e, t.shadowColor ?? "black"),
		offsetX: f(e, t.shadowOffsetX ?? 0),
		offsetY: f(e, t.shadowOffsetY ?? 0),
		opacity: f(e, t.shadowOpacity ?? 0)
	}, a = f(e, t.hatch ?? "none"), o = !xe(r);
	return {
		cornerRadii: r,
		minWidth: f(e, t.minWidth),
		minHeight: f(e, t.minHeight),
		minOpacity: f(e, t.minOpacity),
		shadow: i,
		hatch: a,
		hasCornerRadii: o,
		canPadSeams: a == "none" && i.opacity == 0 && !o
	};
}
function ve(e, t, n, r) {
	let { coords: i, visibleBounds: o, viewOpacity: s } = n, l = c(n), f = l(), h = e.encoders;
	if (f === void 0) return 0;
	let v = g(h.fill), y = h.strokeWidth.constant, b = h.fillOpacity.constant, x = y ? p(h.strokeWidth, f) : 0, S = b ? p(h.fillOpacity, f) : 0, C = u(h.fill, f), w = t.shadow.opacity > 0 ? t.shadow.blur + Math.max(Math.abs(t.shadow.offsetX), Math.abs(t.shadow.offsetY)) : 0, T = d(i, h, "x", f, a(e, "x")), E = d(i, h, "y", f, a(e, "y")), D = [0, 0], O = [0, 0], k = a(e, "x"), A = a(e, "y"), j = {
		datum: {},
		x: 0,
		y: 0,
		width: 0,
		height: 0,
		radii: {
			topLeft: 0,
			topRight: 0,
			bottomRight: 0,
			bottomLeft: 0
		},
		opacityFactor: 1,
		strokeWidth: 0,
		fill: "none",
		fillOpacity: 0
	}, M = 0;
	for (let e = f; e !== void 0; e = l()) {
		if (T(e, D), E(e, O), k && D[0] === D[1] || A && O[0] === O[1]) continue;
		let n = Math.min(D[0], D[1]), i = Math.min(O[0], O[1]), a = Math.abs(D[1] - D[0]), c = Math.abs(O[1] - O[0]), l = ye(a, t.minWidth), u = ye(c, t.minHeight), d = Math.max(t.minOpacity, l * u);
		a < t.minWidth && (n -= (t.minWidth - a) / 2, a = t.minWidth), c < t.minHeight && (i -= (t.minHeight - c) / 2, c = t.minHeight);
		let f = y ? x : p(h.strokeWidth, e), g = C ?? m(h.fill(e)), N = (b ? S : p(h.fillOpacity, e)) * s, P = f == 0 && N * v(g) == 1 && d == 1 && t.canPadSeams && g != "none" ? ge : 0;
		P && (n -= P, i -= P, a += P * 2, c += P * 2), _(o, n, i, n + a, i + c, f / 2 + w) && (M++, j.datum = e, j.x = n, j.y = i, j.width = a, j.height = c, j.opacityFactor = d, j.strokeWidth = f, j.fill = g, j.fillOpacity = N, t.hasCornerRadii && be(t.cornerRadii, a, c, j.radii), r(j));
	}
	return M;
}
function ye(e, t) {
	return t > 0 && e < t ? e / t : 1;
}
function be(e, t, n, r) {
	let i = Math.min(t, n) / 2;
	r.topLeft = Math.max(0, Math.min(e.topLeft, i)), r.topRight = Math.max(0, Math.min(e.topRight, i)), r.bottomRight = Math.max(0, Math.min(e.bottomRight, i)), r.bottomLeft = Math.max(0, Math.min(e.bottomLeft, i));
}
function xe(e) {
	return e.topLeft == 0 && e.topRight == 0 && e.bottomRight == 0 && e.bottomLeft == 0;
}
//#endregion
//#region ../core/src/utils/clipSegment.js
function Se(e, t, n, r, i, a, o, s, c) {
	if (!Number.isFinite(e) || !Number.isFinite(t) || !Number.isFinite(n) || !Number.isFinite(r)) return !1;
	let l = n - e, u = r - t, d = 0, f = 1;
	if (l == 0) {
		if (e < i || e > o) return !1;
	} else {
		let t = (i - e) / l, n = (o - e) / l;
		d = Math.max(d, Math.min(t, n)), f = Math.min(f, Math.max(t, n));
	}
	if (u == 0) {
		if (t < a || t > s) return !1;
	} else {
		let e = (a - t) / u, n = (s - t) / u;
		d = Math.max(d, Math.min(e, n)), f = Math.min(f, Math.max(e, n));
	}
	return d > f ? !1 : (c[0] = e + d * l, c[1] = t + d * u, c[2] = e + f * l, c[3] = t + f * u, !0);
}
//#endregion
//#region ../core/src/rendering/immediate/marks/rule.js
function Ce(e) {
	let t = "strokeAlign" in e.properties ? f(e, e.properties.strokeAlign) : "outside";
	return {
		strokeAlign: t === "inside" || t === "center" ? t : "outside",
		minLength: f(e, e.properties.minLength),
		strokeCap: f(e, e.properties.strokeCap)
	};
}
function we(e, t, n, r) {
	let { coords: i, visibleBounds: o } = n, s = e.encoders, l = c(n), f = l();
	if (f === void 0) return 0;
	let h = d(i, s, "x", f), v = d(i, s, "y", f), y = [0, 0], b = [0, 0], x = {
		datum: {},
		x1: 0,
		y1: 0,
		x2: 0,
		y2: 0,
		size: 0,
		strokeWidth: 0,
		stroke: "none",
		strokeOpacity: 0
	}, S = a(e, "x"), C = a(e, "y"), w = [
		0,
		0,
		0,
		0
	], T = 0, E = e.getType() === "rule", D = E ? u(s.stroke, f) : "none", O = E ? g(s.stroke) : () => 0;
	for (let e = f; e !== void 0; e = l()) {
		h(e, y), v(e, b);
		let [n, a] = y, [c, l] = b, u = p(s.size, e);
		if (u <= 0) continue;
		let d = D ?? m(s.stroke(e)), f = E ? p(s.strokeOpacity, e) : 0, g = E && f * O(d) > 0 ? Math.max(0, p(s.strokeWidth, e)) : 0, k = u + 2 * g + t.minLength + 1, A = Math.max(o.x2 - o.x1, k), j = Math.max(o.y2 - o.y1, k);
		if (!Se(n, c, a, l, S ? i.x : o.x1 - A, C ? i.y : o.y1 - j, S ? i.x2 : o.x2 + A, C ? i.y2 : o.y2 + j, w) || ([n, c, a, l] = w, n === a && c === l)) continue;
		let M = a - n, N = l - c, P = Math.hypot(M, N);
		if (P > 0 && P < t.minLength) {
			let e = (t.minLength - P) / 2, r = M / P, i = N / P;
			n -= r * e, c -= i * e, a += r * e, l += i * e;
		}
		_(o, n, c, a, l, (u / 2 + g) * (t.strokeCap === "square" ? Math.SQRT2 : 1)) && (T++, x.datum = e, x.x1 = n, x.y1 = c, x.x2 = a, x.y2 = l, x.size = u, x.strokeWidth = g, x.stroke = d, x.strokeOpacity = f, r(x));
	}
	return T;
}
//#endregion
//#region ../core/src/rendering/immediate/marks/text.js
function Te(e) {
	let t = e.properties;
	return {
		align: f(e, t.align),
		baseline: f(e, t.baseline),
		logoLetters: f(e, t.logoLetters),
		paddingX: f(e, t.paddingX),
		paddingY: f(e, t.paddingY),
		flushX: f(e, t.flushX),
		flushY: f(e, t.flushY),
		squeeze: f(e, t.squeeze),
		dx: f(e, t.dx),
		dy: f(e, t.dy)
	};
}
function Ee(e, t, r, o) {
	let { coords: u, visibleBounds: f, anchorCullBounds: m } = r, h = c(r), g = h(), { align: _, baseline: v } = t, y = e.encoders;
	if (g === void 0) return 0;
	let b = y.size.constant ? p(y.size, g) : 0, x = y.angle.constant ? p(y.angle, g) : 0, S = d(u, y, "x", g, a(e, "x")), C = d(u, y, "y", g, a(e, "y")), w = e.encoding.text, T = "format" in w ? i(w.format) : (e) => e, E = [0, 0], D = [0, 0], O = {
		width: 0,
		height: 0
	}, k = {
		x: 0,
		y: 0
	}, A = {
		position: 0,
		scale: 0
	}, j = {
		scaleX: 0,
		scaleY: 0,
		originX: 0,
		originY: 0
	}, M = Array(8).fill(0), N = {
		datum: {},
		text: "",
		x: 0,
		y: 0,
		size: 0,
		width: 0,
		angle: 0,
		dx: t.dx,
		dy: t.dy,
		fadeOpacity: 1,
		scale: 1,
		logoTransform: void 0,
		multiCharacterLogo: !1,
		boundsQuad: M
	}, P = !!y.x2, F = !!y.y2, I = P && a(e, "x"), L = F && a(e, "y"), R = 0;
	for (let e = g; e !== void 0; e = h()) {
		let i = T(y.text(e)), a = s(i) ? i : i === null ? "" : "" + i;
		if (!a || (S(e, E), C(e, D), I && E[0] === E[1] || L && D[0] === D[1])) continue;
		let [c, d] = E, [h, g] = D, w = y.size.constant ? b : p(y.size, e), z = y.angle.constant ? x : p(y.angle, e);
		if (t.logoLetters) {
			let n = w, i = w;
			if (P && (n = d - c, c = (c + d) / 2), F && (i = h - g, h = (h + g) / 2), De(M, c, h, Math.abs(n), Math.abs(i), "center", "middle", z, t.dx, t.dy), !n || !i || l(m, c, h) || !Oe(f, M)) continue;
			let s = r.measureLogoInkBounds(a);
			if (!s) continue;
			R++, N.datum = e, N.text = a, N.x = c, N.y = h, N.size = 100, N.width = s.xMax - s.xMin, N.angle = z, N.fadeOpacity = 1, N.scale = 1, j.scaleX = n / N.width, j.scaleY = i / (s.yMax - s.yMin), j.originX = (s.xMin + s.xMax) / 2, j.originY = (s.yMin + s.yMax) / 2, N.logoTransform = j, N.multiCharacterLogo = a.length > 1, o(N);
			continue;
		}
		let B = r.fontMeasurement.measureWidth(a, w);
		ke(B, w, z, O), P || F ? je(_, v, z, k) : (k.x = Me[_], k.y = Ne[v]);
		let V = 1;
		if (P && (Ae(Math.min(c, d), Math.max(c, d), O.width, t.paddingX, k.x, t.flushX, u.x, u.x2, A), c = A.position, V *= A.scale), F && (Ae(Math.min(h, g), Math.max(h, g), O.height * V, t.paddingY, k.y, t.flushY, u.y, u.y2, A), h = A.position, V *= A.scale), l(m, c, h)) continue;
		let H = 1;
		if (V < 1) {
			if (!t.squeeze || V < 3 / w) continue;
			H = n(3 / w, 6 / w, V);
		}
		let U = w * V, W = B * V;
		De(M, c, h, W, U, _, v, z, t.dx, t.dy), Oe(f, M) && (R++, N.datum = e, N.text = a, N.x = c, N.y = h, N.size = w, N.width = W, N.angle = z, N.fadeOpacity = H, N.scale = V, N.logoTransform = void 0, N.multiCharacterLogo = !1, o(N));
	}
	return R;
}
function De(e, t, n, r, i, a, o, s, c, l) {
	let u = t + c - (Me[a] + 1) / 2 * r, d = n + l - (Ne[o] + 1) / 2 * i, f = u + r, p = d + i, m = s * Math.PI / 180, h = Math.sin(m), g = Math.cos(m);
	return $(e, 0, t, n, u, d, h, g), $(e, 2, t, n, f, d, h, g), $(e, 4, t, n, f, p, h, g), $(e, 6, t, n, u, p, h, g), e;
}
function Oe(e, t) {
	return _(e, Math.min(t[0], t[2], t[4], t[6]), Math.min(t[1], t[3], t[5], t[7]), Math.max(t[0], t[2], t[4], t[6]), Math.max(t[1], t[3], t[5], t[7]), 1);
}
function $(e, t, n, r, i, a, o, s) {
	e[t] = n + (i - n) * s - (a - r) * o, e[t + 1] = r + (i - n) * o + (a - r) * s;
}
function ke(e, t, n, r) {
	let i = n * Math.PI / 180, a = Math.abs(Math.sin(i)), o = Math.abs(Math.cos(i));
	r.width = e * o + t * a, r.height = e * a + t * o;
}
function Ae(e, t, n, r, i, a, o, s, c) {
	let l = t - e, u = n + 2 * r;
	if (e > s || t < o) {
		c.position = 0, c.scale = 0;
		return;
	}
	let d = Math.max(0, l - u), f;
	if (i == 0) {
		let n = e + t;
		if (a) {
			let e = Math.max(0, 2 * o + u - n);
			n += Math.min(e, d);
			let t = Math.max(0, u + n - 2 * s);
			n -= Math.min(t, d);
		}
		f = n / 2;
	} else if (i < 0) {
		let t = e;
		a && (t += Math.min(Math.max(0, o - t), d)), f = t + r;
	} else {
		let e = t;
		a && (e -= Math.min(Math.max(0, e - s), d)), f = e - r;
	}
	c.position = f, c.scale = Math.max(0, Math.min(1, (l - r) / u));
}
function je(e, t, n, r) {
	let i = Me[e], a = -Ne[t], o = ((n + 45) % 360 + 360) % 360, s, c;
	o < 90 ? (s = i, c = a) : o < 180 ? (s = a, c = -i) : o < 270 ? (s = -i, c = a) : (s = -a, c = i), r.x = s, r.y = -c;
}
var Me = {
	left: -1,
	center: 0,
	right: 1
}, Ne = {
	top: -1,
	middle: 0,
	bottom: 1,
	alphabetic: 1,
	baseline: 1
}, Pe = [
	"Lato",
	"Avenir Next",
	"Avenir",
	"Segoe UI",
	"Ubuntu",
	"Noto Sans",
	"Helvetica Neue",
	"Helvetica",
	"Arial",
	"sans-serif"
], Fe = /* @__PURE__ */ new Set([
	"serif",
	"sans-serif",
	"monospace",
	"cursive",
	"fantasy",
	"system-ui",
	"ui-serif",
	"ui-sans-serif",
	"ui-monospace",
	"ui-rounded",
	"emoji",
	"math",
	"fangsong"
]), Ie = {
	thin: 100,
	light: 300,
	regular: 400,
	normal: 400,
	medium: 500,
	bold: 700,
	black: 900
};
function Le(e) {
	let t = e ?? "Lato";
	return [t, ...Pe.filter((e) => e.toLowerCase() != t.toLowerCase())].map(Ve).join(", ");
}
function Re(e) {
	if (typeof e == "number") return e;
	let t = Ie[e];
	if (t === void 0) throw Error("Unknown font weight: " + e);
	return t;
}
function ze(e) {
	return {
		style: e.fontStyle ?? "normal",
		weight: Re(e.fontWeight ?? "normal"),
		family: Le(e.font)
	};
}
function Be(e, t) {
	switch (e) {
		case "top": return .79 * t;
		case "middle": return .35 * t;
		case "bottom": return -.21 * t;
		case "alphabetic":
		case "baseline": return 0;
		default: throw Error(`Unknown text baseline: ${e}`);
	}
}
function Ve(e) {
	let t = e.toLowerCase();
	return Fe.has(t) ? t : `'${e.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
}
//#endregion
//#region ../core/src/rendering/nativeTextMetrics.js
var He = "Mg", Ue = 100, We = class {
	#e;
	#t;
	#n = new t([], JSON.stringify);
	#r = [];
	#i;
	constructor(e, t) {
		this.#e = e, this.#t = t, e.fontKerning = "normal", e.direction = "ltr", e.textAlign = "left", e.textBaseline = "alphabetic";
	}
	requestFont(e) {
		let t = ze(e), n = this.#n.get(t);
		if (!n) {
			n = new Ge((e, n) => this.#a(t, e, n)), this.#n.set(t, n);
			let e = this.#t?.load(Je(t, 16));
			e && this.#r.push(e.then(() => n.invalidateCache()));
		}
		return n;
	}
	async waitUntilReady() {
		await Promise.all(this.#r);
	}
	#a(e, t, n) {
		let r = Je(e, n);
		return r != this.#i && (this.#e.font = r, this.#i = r), this.#e.measureText(t);
	}
}, Ge = class {
	#e;
	#t = NaN;
	#n = /* @__PURE__ */ new Float64Array(128);
	#r = NaN;
	#i = Array(128);
	constructor(e) {
		this.#e = e, this.#n.fill(NaN);
	}
	measureWidth(e, t) {
		this.#a(t);
		let n = e.length == 1 ? e.charCodeAt(0) : 128;
		if (n < 128) {
			let r = this.#n[n];
			if (!Number.isNaN(r)) return r;
			let i = this.#e(e, t).width;
			return this.#n[n] = i, i;
		}
		return this.#e(e, t).width;
	}
	getHeight(e) {
		if (this.#a(e), Number.isNaN(this.#r)) {
			let t = this.#e(He, e);
			this.#r = t.actualBoundingBoxAscent + t.actualBoundingBoxDescent;
		}
		return this.#r;
	}
	measureInkBounds(e) {
		let t = e.length == 1 ? e.charCodeAt(0) : 128;
		if (t < 128 && this.#i[t] !== void 0) return this.#i[t];
		let n = Ke(this.#e(e, Ue));
		return t < 128 && (this.#i[t] = n), n;
	}
	invalidateCache() {
		this.#t = NaN, this.#n.fill(NaN), this.#r = NaN, this.#i.fill(void 0);
	}
	#a(e) {
		e != this.#t && (this.#t = e, this.#n.fill(NaN), this.#r = NaN);
	}
};
function Ke(e) {
	let t = {
		xMin: -e.actualBoundingBoxLeft,
		xMax: e.actualBoundingBoxRight,
		yMin: -e.actualBoundingBoxAscent,
		yMax: e.actualBoundingBoxDescent
	};
	return t.xMax > t.xMin && t.yMax > t.yMin ? t : null;
}
function qe(e, t) {
	let n = e.requestFont(t);
	return n instanceof Ge ? (e) => n.measureInkBounds(e) : (e) => {
		let t = n.measureWidth(e, Ue), r = n.getHeight(Ue);
		return t > 0 && r > 0 ? {
			xMin: 0,
			xMax: t,
			yMin: -r,
			yMax: 0
		} : null;
	};
}
function Je(e, t) {
	return `${e.style} ${e.weight} ${t}px ${e.family}`;
}
function Ye(e) {
	let t = e.createElement("canvas").getContext("2d");
	if (!t) throw Error("Canvas2D text measurement is unavailable.");
	return new We(t, e.fonts);
}
async function Xe(e, t) {
	t.visit((t) => {
		let n = t.mark;
		n?.getType() == "text" && e.requestFont(n.properties);
	}), await e.waitUntilReady();
}
//#endregion
//#region ../core/src/rendering/immediate/order.js
function Ze(e, t, n, r, i) {
	let a = [], o = [];
	for (let i = t; i < n; i++) {
		let t = e[i];
		(r(t) ? a : o).push(t);
	}
	return i.map((e) => e === "matching" ? a : o);
}
//#endregion
export { j as C, N as E, te as S, M as T, me as _, Le as a, ne as b, Te as c, we as d, Se as f, pe as g, he as h, qe as i, Ee as l, ve as m, Ye as n, Be as o, _e as p, Xe as r, Re as s, Ze as t, Ce as u, de as v, F as w, q as x, fe as y };
