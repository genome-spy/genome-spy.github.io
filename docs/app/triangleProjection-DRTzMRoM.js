import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, K as u, L as d, M as f, N as p, O as m, P as h, Q as ee, R as te, S as ne, T as re, U as ie, V as ae, W as oe, X as se, Y as ce, Z as le, _ as ue, at as g, b as de, j as fe, k as pe, nt as me, q as he, r as ge, t as _e, tt as ve, v as ye, w as be, x as xe, y as Se, z as Ce } from "./defaultLocale-XlQSw-4m.js";
import { C as we, S as Te, _ as Ee, a as De, d as Oe, g as ke, h as Ae, i as je, l as Me, m as Ne, p as Pe, t as Fe, u as _ } from "./specError-7ouePmo_.js";
//#region \0rolldown/runtime.js
var Ie = Object.defineProperty, Le = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Re = (e, t) => {
	let n = {};
	for (var r in e) Ie(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || Ie(n, Symbol.toStringTag, { value: "Module" }), n;
};
//#endregion
//#region ../../node_modules/vega-util/build/peek.js
function ze(e) {
	return e[e.length - 1];
}
//#endregion
//#region ../../node_modules/vega-util/build/toSet.js
function Be(e) {
	let t = {}, n = e.length;
	for (let r = 0; r < n; ++r) t[e[r] + ""] = !0;
	return t;
}
//#endregion
//#region ../../node_modules/d3-array/src/ascending.js
function Ve(e, t) {
	return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
//#endregion
//#region ../../node_modules/d3-array/src/descending.js
function He(e, t) {
	return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
//#endregion
//#region ../../node_modules/d3-array/src/bisector.js
function Ue(e) {
	let t, n, r;
	e.length === 2 ? (t = e === Ve || e === He ? e : We, n = e, r = e) : (t = Ve, n = (t, n) => Ve(e(t), n), r = (t, n) => e(t) - n);
	function i(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) < 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function a(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) <= 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	function o(e, t, n = 0, a = e.length) {
		let o = i(e, t, n, a - 1);
		return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
	}
	return {
		left: i,
		center: o,
		right: a
	};
}
function We() {
	return 0;
}
//#endregion
//#region ../../node_modules/d3-array/src/number.js
function Ge(e) {
	return e === null ? NaN : +e;
}
function* Ke(e, t) {
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (yield t);
	else {
		let n = -1;
		for (let r of e) (r = t(r, ++n, e)) != null && (r = +r) >= r && (yield r);
	}
}
//#endregion
//#region ../../node_modules/d3-array/src/bisect.js
var qe = Ue(Ve), v = qe.right, Je = qe.left;
Ue(Ge).center;
//#endregion
//#region ../../node_modules/internmap/src/index.js
var Ye = class extends Map {
	constructor(e, t = $e) {
		if (super(), Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: t }
		}), e != null) for (let [t, n] of e) this.set(t, n);
	}
	get(e) {
		return super.get(Xe(this, e));
	}
	has(e) {
		return super.has(Xe(this, e));
	}
	set(e, t) {
		return super.set(Ze(this, e), t);
	}
	delete(e) {
		return super.delete(Qe(this, e));
	}
};
function Xe({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : n;
}
function Ze({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function Qe({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) && (n = e.get(r), e.delete(r)), n;
}
function $e(e) {
	return typeof e == "object" && e ? e.valueOf() : e;
}
//#endregion
//#region ../../node_modules/d3-array/src/permute.js
function et(e, t) {
	return Array.from(t, (t) => e[t]);
}
//#endregion
//#region ../../node_modules/d3-array/src/sort.js
function tt(e, ...t) {
	if (typeof e[Symbol.iterator] != "function") throw TypeError("values is not iterable");
	e = Array.from(e);
	let [n] = t;
	if (n && n.length !== 2 || t.length > 1) {
		let r = Uint32Array.from(e, (e, t) => t);
		return t.length > 1 ? (t = t.map((t) => e.map(t)), r.sort((e, n) => {
			for (let r of t) {
				let t = rt(r[e], r[n]);
				if (t) return t;
			}
		})) : (n = e.map(n), r.sort((e, t) => rt(n[e], n[t]))), et(e, r);
	}
	return e.sort(nt(n));
}
function nt(e = Ve) {
	if (e === Ve) return rt;
	if (typeof e != "function") throw TypeError("compare is not a function");
	return (t, n) => {
		let r = e(t, n);
		return r || r === 0 ? r : (e(n, n) === 0) - (e(t, t) === 0);
	};
}
function rt(e, t) {
	return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : +(e > t));
}
//#endregion
//#region ../../node_modules/d3-array/src/max.js
function it(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n < t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n < i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
//#endregion
//#region ../../node_modules/d3-array/src/min.js
function at(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n > t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n > i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
//#endregion
//#region ../../node_modules/d3-array/src/quickselect.js
function ot(e, t, n = 0, r = Infinity, i) {
	if (t = Math.floor(t), n = Math.floor(Math.max(0, n)), r = Math.floor(Math.min(e.length - 1, r)), !(n <= t && t <= r)) return e;
	for (i = i === void 0 ? rt : nt(i); r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1), u = Math.max(n, Math.floor(t - o * c / a + l)), d = Math.min(r, Math.floor(t + (a - o) * c / a + l));
			ot(e, t, u, d, i);
		}
		let a = e[t], o = n, s = r;
		for (st(e, n, t), i(e[r], a) > 0 && st(e, n, r); o < s;) {
			for (st(e, o, s), ++o, --s; i(e[o], a) < 0;) ++o;
			for (; i(e[s], a) > 0;) --s;
		}
		i(e[n], a) === 0 ? st(e, n, s) : (++s, st(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
	return e;
}
function st(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
//#endregion
//#region ../../node_modules/d3-array/src/quantile.js
function ct(e, t, n) {
	if (e = Float64Array.from(Ke(e, n)), (r = e.length) && !isNaN(t = +t)) {
		if (t <= 0 || r < 2) return at(e);
		if (t >= 1) return it(e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = it(ot(e, a).subarray(0, a + 1));
		return o + (at(e.subarray(a + 1)) - o) * (i - a);
	}
}
function lt(e, t, n = Ge) {
	if ((r = e.length) && !isNaN(t = +t)) {
		if (t <= 0 || r < 2) return +n(e[0], 0, e);
		if (t >= 1) return +n(e[r - 1], r - 1, e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = +n(e[a], a, e);
		return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
	}
}
//#endregion
//#region ../../node_modules/d3-array/src/range.js
function ut(e, t, n) {
	e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
	for (var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i); ++r < i;) a[r] = e + r * n;
	return a;
}
//#endregion
//#region ../../node_modules/d3-time/src/ticks.js
function dt(e, n, r, i, a, s) {
	let c = [
		[
			t,
			1,
			o
		],
		[
			t,
			5,
			5 * o
		],
		[
			t,
			15,
			15 * o
		],
		[
			t,
			30,
			30 * o
		],
		[
			s,
			1,
			p
		],
		[
			s,
			5,
			5 * p
		],
		[
			s,
			15,
			15 * p
		],
		[
			s,
			30,
			30 * p
		],
		[
			a,
			1,
			f
		],
		[
			a,
			3,
			3 * f
		],
		[
			a,
			6,
			6 * f
		],
		[
			a,
			12,
			12 * f
		],
		[
			i,
			1,
			fe
		],
		[
			i,
			2,
			2 * fe
		],
		[
			r,
			1,
			l
		],
		[
			n,
			1,
			h
		],
		[
			n,
			3,
			3 * h
		],
		[
			e,
			1,
			d
		]
	];
	function m(e, t, n) {
		let r = t < e;
		r && ([e, t] = [t, e]);
		let i = n && typeof n.range == "function" ? n : ee(e, t, n), a = i ? i.range(e, +t + 1) : [];
		return r ? a.reverse() : a;
	}
	function ee(t, n, r) {
		let i = Math.abs(n - t) / r, a = Ue(([, , e]) => e).right(c, i);
		if (a === c.length) return e.every(u(t / d, n / d, r));
		if (a === 0) return te.every(Math.max(u(t, n, r), 1));
		let [o, s] = c[i / c[a - 1][2] < c[a][2] / i ? a - 1 : a];
		return o.every(s);
	}
	return [m, ee];
}
var [ft, pt] = dt(ye, de, ne, be, i, pe), [mt, ht] = dt(ue, Se, xe, r, a, m), y = "__uniqueId", gt = 1e4, _t = 1, vt = class {
	#e = [];
	#t = 0;
	#n = -1;
	reset() {
		this.#t = 0, this.#n = -1;
	}
	next() {
		if (++this.#n % 1e4 == 0) {
			let e = this.#t++;
			e === this.#e.length && this.#e.push(_t++), this.#n = this.#e[e] * gt;
		}
		return this.#n;
	}
}, yt = 0;
function bt(e, t, n, r) {
	let i = Array.from(t, (e) => {
		let t = JSON.stringify(e);
		return `if (!(${t} in datum)) missingField(datum, ${t});`;
	}).join("\n");
	return Function("missingField", "context", `"use strict";
        return function createAccessor(globalObject) {
            // accessor ${yt++}
            return function accessDatum(datum) {
                ${i}
                ${e}
            }${r ? ".bind(context)" : ""};
        };`)((e, t) => {
		throw Fe(/* @__PURE__ */ Error(`Invalid field "${t}". Available fields or properties: ${Object.keys(e).join(", ")}`), n);
	}, r);
}
//#endregion
//#region ../core/src/utils/field.js
function xt(e, t, n) {
	let r = we(e), i = r.length === 1 ? r[0] : e, a = bt(`return datum${r.map((e) => `[${JSON.stringify(e)}]`).join("")};`, r.length === 1 ? r : [], n)();
	return je(a, [i], t ?? i);
}
//#endregion
//#region ../../node_modules/d3-scale/src/init.js
function b(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			this.range(e);
			break;
		default: this.range(t).domain(e);
	}
	return this;
}
function St(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			typeof e == "function" ? this.interpolator(e) : this.range(e);
			break;
		default: this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
	}
	return this;
}
//#endregion
//#region ../../node_modules/d3-scale/src/ordinal.js
var Ct = Symbol("implicit");
function wt() {
	var e = new Ye(), t = [], n = [], r = Ct;
	function i(i) {
		let a = e.get(i);
		if (a === void 0) {
			if (r !== Ct) return r;
			e.set(i, a = t.push(i) - 1);
		}
		return n[a % n.length];
	}
	return i.domain = function(n) {
		if (!arguments.length) return t.slice();
		t = [], e = new Ye();
		for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
		return i;
	}, i.range = function(e) {
		return arguments.length ? (n = Array.from(e), i) : n.slice();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return wt(t, n).unknown(r);
	}, b.apply(i, arguments), i;
}
//#endregion
//#region ../../node_modules/d3-color/src/define.js
function Tt(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function Et(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
//#endregion
//#region ../../node_modules/d3-color/src/color.js
function x() {}
var Dt = .7, Ot = 1 / Dt, kt = "\\s*([+-]?\\d+)\\s*", At = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", S = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", jt = /^#([0-9a-f]{3,8})$/, Mt = RegExp(`^rgb\\(${kt},${kt},${kt}\\)$`), Nt = RegExp(`^rgb\\(${S},${S},${S}\\)$`), Pt = RegExp(`^rgba\\(${kt},${kt},${kt},${At}\\)$`), Ft = RegExp(`^rgba\\(${S},${S},${S},${At}\\)$`), It = RegExp(`^hsl\\(${At},${S},${S}\\)$`), Lt = RegExp(`^hsla\\(${At},${S},${S},${At}\\)$`), Rt = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
};
Tt(x, C, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: zt,
	formatHex: zt,
	formatHex8: Bt,
	formatHsl: Vt,
	formatRgb: Ht,
	toString: Ht
});
function zt() {
	return this.rgb().formatHex();
}
function Bt() {
	return this.rgb().formatHex8();
}
function Vt() {
	return en(this).formatHsl();
}
function Ht() {
	return this.rgb().formatRgb();
}
function C(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = jt.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Ut(t) : n === 3 ? new w(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Wt(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Wt(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Mt.exec(e)) ? new w(t[1], t[2], t[3], 1) : (t = Nt.exec(e)) ? new w(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Pt.exec(e)) ? Wt(t[1], t[2], t[3], t[4]) : (t = Ft.exec(e)) ? Wt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = It.exec(e)) ? $t(t[1], t[2] / 100, t[3] / 100, 1) : (t = Lt.exec(e)) ? $t(t[1], t[2] / 100, t[3] / 100, t[4]) : Rt.hasOwnProperty(e) ? Ut(Rt[e]) : e === "transparent" ? new w(NaN, NaN, NaN, 0) : null;
}
function Ut(e) {
	return new w(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Wt(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new w(e, t, n, r);
}
function Gt(e) {
	return e instanceof x || (e = C(e)), e ? (e = e.rgb(), new w(e.r, e.g, e.b, e.opacity)) : new w();
}
function Kt(e, t, n, r) {
	return arguments.length === 1 ? Gt(e) : new w(e, t, n, r ?? 1);
}
function w(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Tt(w, Kt, Et(x, {
	brighter(e) {
		return e = e == null ? Ot : Ot ** +e, new w(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Dt : Dt ** +e, new w(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new w(Zt(this.r), Zt(this.g), Zt(this.b), Xt(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: qt,
	formatHex: qt,
	formatHex8: Jt,
	formatRgb: Yt,
	toString: Yt
}));
function qt() {
	return `#${Qt(this.r)}${Qt(this.g)}${Qt(this.b)}`;
}
function Jt() {
	return `#${Qt(this.r)}${Qt(this.g)}${Qt(this.b)}${Qt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Yt() {
	let e = Xt(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${Zt(this.r)}, ${Zt(this.g)}, ${Zt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Xt(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Zt(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Qt(e) {
	return e = Zt(e), (e < 16 ? "0" : "") + e.toString(16);
}
function $t(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new T(e, t, n, r);
}
function en(e) {
	if (e instanceof T) return new T(e.h, e.s, e.l, e.opacity);
	if (e instanceof x || (e = C(e)), !e) return new T();
	if (e instanceof T) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new T(o, s, c, e.opacity);
}
function tn(e, t, n, r) {
	return arguments.length === 1 ? en(e) : new T(e, t, n, r ?? 1);
}
function T(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Tt(T, tn, Et(x, {
	brighter(e) {
		return e = e == null ? Ot : Ot ** +e, new T(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Dt : Dt ** +e, new T(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new w(an(e >= 240 ? e - 240 : e + 120, i, r), an(e, i, r), an(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new T(nn(this.h), rn(this.s), rn(this.l), Xt(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = Xt(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${nn(this.h)}, ${rn(this.s) * 100}%, ${rn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function nn(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function rn(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function an(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
//#endregion
//#region ../../node_modules/d3-color/src/math.js
var on = Math.PI / 180, sn = 180 / Math.PI, cn = 18, ln = .96422, un = 1, dn = .82521, fn = 4 / 29, pn = 6 / 29, mn = 3 * pn * pn, hn = pn * pn * pn;
function gn(e) {
	if (e instanceof E) return new E(e.l, e.a, e.b, e.opacity);
	if (e instanceof D) return wn(e);
	e instanceof w || (e = Gt(e));
	var t = xn(e.r), n = xn(e.g), r = xn(e.b), i = vn((.2225045 * t + .7168786 * n + .0606169 * r) / un), a, o;
	return t === n && n === r ? a = o = i : (a = vn((.4360747 * t + .3850649 * n + .1430804 * r) / ln), o = vn((.0139322 * t + .0971045 * n + .7141733 * r) / dn)), new E(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function _n(e, t, n, r) {
	return arguments.length === 1 ? gn(e) : new E(e, t, n, r ?? 1);
}
function E(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
Tt(E, _n, Et(x, {
	brighter(e) {
		return new E(this.l + cn * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new E(this.l - cn * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = ln * yn(t), e = un * yn(e), n = dn * yn(n), new w(bn(3.1338561 * t - 1.6168667 * e - .4906146 * n), bn(-.9787684 * t + 1.9161415 * e + .033454 * n), bn(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function vn(e) {
	return e > hn ? e ** (1 / 3) : e / mn + fn;
}
function yn(e) {
	return e > pn ? e * e * e : mn * (e - fn);
}
function bn(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function xn(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function Sn(e) {
	if (e instanceof D) return new D(e.h, e.c, e.l, e.opacity);
	if (e instanceof E || (e = gn(e)), e.a === 0 && e.b === 0) return new D(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * sn;
	return new D(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function Cn(e, t, n, r) {
	return arguments.length === 1 ? Sn(e) : new D(e, t, n, r ?? 1);
}
function D(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function wn(e) {
	if (isNaN(e.h)) return new E(e.l, 0, 0, e.opacity);
	var t = e.h * on;
	return new E(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Tt(D, Cn, Et(x, {
	brighter(e) {
		return new D(this.h, this.c, this.l + cn * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new D(this.h, this.c, this.l - cn * (e ?? 1), this.opacity);
	},
	rgb() {
		return wn(this).rgb();
	}
}));
//#endregion
//#region ../../node_modules/d3-color/src/cubehelix.js
var Tn = -.14861, En = 1.78277, Dn = -.29227, On = -.90649, kn = 1.97294, An = kn * On, jn = kn * En, Mn = En * Dn - On * Tn;
function Nn(e) {
	if (e instanceof Fn) return new Fn(e.h, e.s, e.l, e.opacity);
	e instanceof w || (e = Gt(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (Mn * r + An * t - jn * n) / (Mn + An - jn), a = r - i, o = (kn * (n - i) - Dn * a) / On, s = Math.sqrt(o * o + a * a) / (kn * i * (1 - i)), c = s ? Math.atan2(o, a) * sn - 120 : NaN;
	return new Fn(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function Pn(e, t, n, r) {
	return arguments.length === 1 ? Nn(e) : new Fn(e, t, n, r ?? 1);
}
function Fn(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Tt(Fn, Pn, Et(x, {
	brighter(e) {
		return e = e == null ? Ot : Ot ** +e, new Fn(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Dt : Dt ** +e, new Fn(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * on, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new w(255 * (t + n * (Tn * r + En * i)), 255 * (t + n * (Dn * r + On * i)), 255 * (t + kn * r * n), this.opacity);
	}
}));
//#endregion
//#region ../../node_modules/d3-interpolate/src/basis.js
function In(e, t, n, r, i) {
	var a = e * e, o = a * e;
	return ((1 - 3 * e + 3 * a - o) * t + (4 - 6 * a + 3 * o) * n + (1 + 3 * e + 3 * a - 3 * o) * r + o * i) / 6;
}
function Ln(e) {
	var t = e.length - 1;
	return function(n) {
		var r = n <= 0 ? n = 0 : n >= 1 ? (n = 1, t - 1) : Math.floor(n * t), i = e[r], a = e[r + 1], o = r > 0 ? e[r - 1] : 2 * i - a, s = r < t - 1 ? e[r + 2] : 2 * a - i;
		return In((n - r / t) * t, o, i, a, s);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/basisClosed.js
function Rn(e) {
	var t = e.length;
	return function(n) {
		var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t), i = e[(r + t - 1) % t], a = e[r % t], o = e[(r + 1) % t], s = e[(r + 2) % t];
		return In((n - r / t) * t, i, a, o, s);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/constant.js
var zn = (e) => () => e;
//#endregion
//#region ../../node_modules/d3-interpolate/src/color.js
function Bn(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function Vn(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Hn(e, t) {
	var n = t - e;
	return n ? Bn(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : zn(isNaN(e) ? t : e);
}
function Un(e) {
	return (e = +e) == 1 ? O : function(t, n) {
		return n - t ? Vn(t, n, e) : zn(isNaN(t) ? n : t);
	};
}
function O(e, t) {
	var n = t - e;
	return n ? Bn(e, n) : zn(isNaN(e) ? t : e);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/rgb.js
var Wn = (function e(t) {
	var n = Un(t);
	function r(e, t) {
		var r = n((e = Kt(e)).r, (t = Kt(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = O(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function Gn(e) {
	return function(t) {
		for (var n = t.length, r = Array(n), i = Array(n), a = Array(n), o = 0, s; o < n; ++o) s = Kt(t[o]), r[o] = s.r || 0, i[o] = s.g || 0, a[o] = s.b || 0;
		return r = e(r), i = e(i), a = e(a), s.opacity = 1, function(e) {
			return s.r = r(e), s.g = i(e), s.b = a(e), s + "";
		};
	};
}
var Kn = Gn(Ln), qn = Gn(Rn);
//#endregion
//#region ../../node_modules/d3-interpolate/src/numberArray.js
function Jn(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function Yn(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/array.js
function Xn(e, t) {
	return (Yn(t) ? Jn : Zn)(e, t);
}
function Zn(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = A(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/date.js
function Qn(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/number.js
function k(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/object.js
function $n(e, t) {
	var n = {}, r = {}, i;
	for (i in (typeof e != "object" || !e) && (e = {}), (typeof t != "object" || !t) && (t = {}), t) i in e ? n[i] = A(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/string.js
var er = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, tr = new RegExp(er.source, "g");
function nr(e) {
	return function() {
		return e;
	};
}
function rr(e) {
	return function(t) {
		return e(t) + "";
	};
}
function ir(e, t) {
	var n = er.lastIndex = tr.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = er.exec(e)) && (i = tr.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: k(r, i)
	})), n = tr.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? rr(c[0].x) : nr(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/value.js
function A(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? zn(t) : (n === "number" ? k : n === "string" ? (r = C(t)) ? (t = r, Wn) : ir : t instanceof C ? Wn : t instanceof Date ? Qn : Yn(t) ? Jn : Array.isArray(t) ? Zn : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? $n : k)(e, t);
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/discrete.js
function ar(e) {
	var t = e.length;
	return function(n) {
		return e[Math.max(0, Math.min(t - 1, Math.floor(n * t)))];
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/hue.js
function or(e, t) {
	var n = Hn(+e, +t);
	return function(e) {
		var t = n(e);
		return t - 360 * Math.floor(t / 360);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/round.js
function sr(e, t) {
	return e = +e, t = +t, function(n) {
		return Math.round(e * (1 - n) + t * n);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/transform/decompose.js
var cr = 180 / Math.PI, lr = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function ur(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * cr,
		skewX: Math.atan(c) * cr,
		scaleX: o,
		scaleY: s
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/transform/parse.js
var dr;
function fr(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? lr : ur(t.a, t.b, t.c, t.d, t.e, t.f);
}
function pr(e) {
	return e == null || (dr ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), dr.setAttribute("transform", e), !(e = dr.transform.baseVal.consolidate())) ? lr : (e = e.matrix, ur(e.a, e.b, e.c, e.d, e.e, e.f));
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/transform/index.js
function mr(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: k(e, i)
			}, {
				i: c - 2,
				x: k(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: k(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: k(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: k(e, n)
			}, {
				i: s - 2,
				x: k(t, r)
			});
		} else (n !== 1 || r !== 1) && a.push(i(a) + "scale(" + n + "," + r + ")");
	}
	return function(t, n) {
		var r = [], i = [];
		return t = e(t), n = e(n), a(t.translateX, t.translateY, n.translateX, n.translateY, r, i), o(t.rotate, n.rotate, r, i), s(t.skewX, n.skewX, r, i), c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i), t = n = null, function(e) {
			for (var t = -1, n = i.length, a; ++t < n;) r[(a = i[t]).i] = a.x(e);
			return r.join("");
		};
	};
}
var hr = mr(fr, "px, ", "px)", "deg)"), gr = mr(pr, ", ", ")", ")"), _r = 1e-12;
function vr(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function yr(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function br(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var xr = (function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < _r) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var ee = Math.sqrt(p), te = (u * u - s * s + r * p) / (2 * s * n * ee), ne = (u * u - s * s - r * p) / (2 * u * n * ee), re = Math.log(Math.sqrt(te * te + 1) - te);
			h = (Math.log(Math.sqrt(ne * ne + 1) - ne) - re) / t, m = function(e) {
				var r = e * h, i = vr(re), c = s / (n * ee) * (i * br(t * r + re) - yr(re));
				return [
					a + c * d,
					o + c * f,
					s * i / vr(t * r + re)
				];
			};
		}
		return m.duration = h * 1e3 * t / Math.SQRT2, m;
	}
	return i.rho = function(t) {
		var n = Math.max(.001, +t), r = n * n;
		return e(n, r, r * r);
	}, i;
})(Math.SQRT2, 2, 4);
//#endregion
//#region ../../node_modules/d3-interpolate/src/hsl.js
function Sr(e) {
	return function(t, n) {
		var r = e((t = tn(t)).h, (n = tn(n)).h), i = O(t.s, n.s), a = O(t.l, n.l), o = O(t.opacity, n.opacity);
		return function(e) {
			return t.h = r(e), t.s = i(e), t.l = a(e), t.opacity = o(e), t + "";
		};
	};
}
var Cr = Sr(Hn), wr = Sr(O);
//#endregion
//#region ../../node_modules/d3-interpolate/src/lab.js
function Tr(e, t) {
	var n = O((e = _n(e)).l, (t = _n(t)).l), r = O(e.a, t.a), i = O(e.b, t.b), a = O(e.opacity, t.opacity);
	return function(t) {
		return e.l = n(t), e.a = r(t), e.b = i(t), e.opacity = a(t), e + "";
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/hcl.js
function Er(e) {
	return function(t, n) {
		var r = e((t = Cn(t)).h, (n = Cn(n)).h), i = O(t.c, n.c), a = O(t.l, n.l), o = O(t.opacity, n.opacity);
		return function(e) {
			return t.h = r(e), t.c = i(e), t.l = a(e), t.opacity = o(e), t + "";
		};
	};
}
var Dr = Er(Hn), Or = Er(O);
//#endregion
//#region ../../node_modules/d3-interpolate/src/cubehelix.js
function kr(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = Pn(t)).h, (r = Pn(r)).h), a = O(t.s, r.s), o = O(t.l, r.l), s = O(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
var Ar = kr(Hn), jr = kr(O);
//#endregion
//#region ../../node_modules/d3-interpolate/src/piecewise.js
function Mr(e, t) {
	t === void 0 && (t = e, e = A);
	for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;) a[n] = e(i, i = t[++n]);
	return function(e) {
		var t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
		return a[t](e - t);
	};
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/quantize.js
function Nr(e, t) {
	for (var n = Array(t), r = 0; r < t; ++r) n[r] = e(r / (t - 1));
	return n;
}
//#endregion
//#region ../../node_modules/d3-interpolate/src/index.js
var Pr = /* @__PURE__ */ Re({
	interpolate: () => A,
	interpolateArray: () => Xn,
	interpolateBasis: () => Ln,
	interpolateBasisClosed: () => Rn,
	interpolateCubehelix: () => Ar,
	interpolateCubehelixLong: () => jr,
	interpolateDate: () => Qn,
	interpolateDiscrete: () => ar,
	interpolateHcl: () => Dr,
	interpolateHclLong: () => Or,
	interpolateHsl: () => Cr,
	interpolateHslLong: () => wr,
	interpolateHue: () => or,
	interpolateLab: () => Tr,
	interpolateNumber: () => k,
	interpolateNumberArray: () => Jn,
	interpolateObject: () => $n,
	interpolateRgb: () => Wn,
	interpolateRgbBasis: () => Kn,
	interpolateRgbBasisClosed: () => qn,
	interpolateRound: () => sr,
	interpolateString: () => ir,
	interpolateTransformCss: () => hr,
	interpolateTransformSvg: () => gr,
	interpolateZoom: () => xr,
	piecewise: () => Mr,
	quantize: () => Nr
});
//#endregion
//#region ../../node_modules/d3-scale/src/constant.js
function Fr(e) {
	return function() {
		return e;
	};
}
//#endregion
//#region ../../node_modules/d3-scale/src/number.js
function Ir(e) {
	return +e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/continuous.js
var Lr = [0, 1];
function j(e) {
	return e;
}
function Rr(e, t) {
	return (t -= e = +e) ? function(n) {
		return (n - e) / t;
	} : Fr(isNaN(t) ? NaN : .5);
}
function zr(e, t) {
	var n;
	return e > t && (n = e, e = t, t = n), function(n) {
		return Math.max(e, Math.min(t, n));
	};
}
function Br(e, t, n) {
	var r = e[0], i = e[1], a = t[0], o = t[1];
	return i < r ? (r = Rr(i, r), a = n(o, a)) : (r = Rr(r, i), a = n(a, o)), function(e) {
		return a(r(e));
	};
}
function Vr(e, t, n) {
	var r = Math.min(e.length, t.length) - 1, i = Array(r), a = Array(r), o = -1;
	for (e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;) i[o] = Rr(e[o], e[o + 1]), a[o] = n(t[o], t[o + 1]);
	return function(t) {
		var n = v(e, t, 1, r) - 1;
		return a[n](i[n](t));
	};
}
function Hr(e, t) {
	return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Ur() {
	var e = Lr, t = Lr, n = A, r, i, a, o = j, s, c, l;
	function u() {
		var n = Math.min(e.length, t.length);
		return o !== j && (o = zr(e[0], e[n - 1])), s = n > 2 ? Vr : Br, c = l = null, d;
	}
	function d(i) {
		return i == null || isNaN(i = +i) ? a : (c ||= s(e.map(r), t, n))(r(o(i)));
	}
	return d.invert = function(n) {
		return o(i((l ||= s(t, e.map(r), k))(n)));
	}, d.domain = function(t) {
		return arguments.length ? (e = Array.from(t, Ir), u()) : e.slice();
	}, d.range = function(e) {
		return arguments.length ? (t = Array.from(e), u()) : t.slice();
	}, d.rangeRound = function(e) {
		return t = Array.from(e), n = sr, u();
	}, d.clamp = function(e) {
		return arguments.length ? (o = e ? !0 : j, u()) : o !== j;
	}, d.interpolate = function(e) {
		return arguments.length ? (n = e, u()) : n;
	}, d.unknown = function(e) {
		return arguments.length ? (a = e, d) : a;
	}, function(e, t) {
		return r = e, i = t, u();
	};
}
function Wr() {
	return Ur()(j, j);
}
//#endregion
//#region ../../node_modules/d3-scale/src/tickFormat.js
function Gr(e, t, r, i) {
	var a = u(e, t, r), o;
	switch (i = oe(i ?? ",f"), i.type) {
		case "s":
			var s = Math.max(Math.abs(e), Math.abs(t));
			return i.precision == null && !isNaN(o = n(a, s)) && (i.precision = o), ie(i, s);
		case "":
		case "e":
		case "g":
		case "p":
		case "r":
			i.precision == null && !isNaN(o = Ce(a, Math.max(Math.abs(e), Math.abs(t)))) && (i.precision = o - (i.type === "e"));
			break;
		case "f":
		case "%": i.precision == null && !isNaN(o = ae(a)) && (i.precision = o - (i.type === "%") * 2);
	}
	return c(i);
}
//#endregion
//#region ../../node_modules/d3-scale/src/linear.js
function Kr(e) {
	var t = e.domain;
	return e.ticks = function(e) {
		var n = t();
		return he(n[0], n[n.length - 1], e ?? 10);
	}, e.tickFormat = function(e, n) {
		var r = t();
		return Gr(r[0], r[r.length - 1], e ?? 10, n);
	}, e.nice = function(n) {
		n ??= 10;
		var r = t(), i = 0, a = r.length - 1, o = r[i], c = r[a], l, u, d = 10;
		for (c < o && (u = o, o = c, c = u, u = i, i = a, a = u); d-- > 0;) {
			if (u = s(o, c, n), u === l) return r[i] = o, r[a] = c, t(r);
			if (u > 0) o = Math.floor(o / u) * u, c = Math.ceil(c / u) * u;
			else if (u < 0) o = Math.ceil(o * u) / u, c = Math.floor(c * u) / u;
			else break;
			l = u;
		}
		return e;
	}, e;
}
function qr() {
	var e = Wr();
	return e.copy = function() {
		return Hr(e, qr());
	}, b.apply(e, arguments), Kr(e);
}
//#endregion
//#region ../../node_modules/d3-scale/src/identity.js
function Jr(e) {
	var t;
	function n(e) {
		return e == null || isNaN(e = +e) ? t : e;
	}
	return n.invert = n, n.domain = n.range = function(t) {
		return arguments.length ? (e = Array.from(t, Ir), n) : e.slice();
	}, n.unknown = function(e) {
		return arguments.length ? (t = e, n) : t;
	}, n.copy = function() {
		return Jr(e).unknown(t);
	}, e = arguments.length ? Array.from(e, Ir) : [0, 1], Kr(n);
}
//#endregion
//#region ../../node_modules/d3-scale/src/nice.js
function Yr(e, t) {
	e = e.slice();
	var n = 0, r = e.length - 1, i = e[n], a = e[r], o;
	return a < i && (o = n, n = r, r = o, o = i, i = a, a = o), e[n] = t.floor(i), e[r] = t.ceil(a), e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/log.js
function Xr(e) {
	return Math.log(e);
}
function Zr(e) {
	return Math.exp(e);
}
function Qr(e) {
	return -Math.log(-e);
}
function $r(e) {
	return -Math.exp(-e);
}
function ei(e) {
	return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function ti(e) {
	return e === 10 ? ei : e === Math.E ? Math.exp : (t) => e ** +t;
}
function ni(e) {
	return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function ri(e) {
	return (t, n) => -e(-t, n);
}
function ii(e) {
	let t = e(Xr, Zr), n = t.domain, r = 10, i, a;
	function o() {
		return i = ni(r), a = ti(r), n()[0] < 0 ? (i = ri(i), a = ri(a), e(Qr, $r)) : e(Xr, Zr), t;
	}
	return t.base = function(e) {
		return arguments.length ? (r = +e, o()) : r;
	}, t.domain = function(e) {
		return arguments.length ? (n(e), o()) : n();
	}, t.ticks = (e) => {
		let t = n(), o = t[0], s = t[t.length - 1], c = s < o;
		c && ([o, s] = [s, o]);
		let l = i(o), u = i(s), d, f, p = e == null ? 10 : +e, m = [];
		if (!(r % 1) && u - l < p) {
			if (l = Math.floor(l), u = Math.ceil(u), o > 0) {
				for (; l <= u; ++l) for (d = 1; d < r; ++d) if (f = l < 0 ? d / a(-l) : d * a(l), !(f < o)) {
					if (f > s) break;
					m.push(f);
				}
			} else for (; l <= u; ++l) for (d = r - 1; d >= 1; --d) if (f = l > 0 ? d / a(-l) : d * a(l), !(f < o)) {
				if (f > s) break;
				m.push(f);
			}
			m.length * 2 < p && (m = he(o, s, p));
		} else m = he(l, u, Math.min(u - l, p)).map(a);
		return c ? m.reverse() : m;
	}, t.tickFormat = (e, n) => {
		if (e ??= 10, n ??= r === 10 ? "s" : ",", typeof n != "function" && (!(r % 1) && (n = oe(n)).precision == null && (n.trim = !0), n = c(n)), e === Infinity) return n;
		let o = Math.max(1, r * e / t.ticks().length);
		return (e) => {
			let t = e / a(Math.round(i(e)));
			return t * r < r - .5 && (t *= r), t <= o ? n(e) : "";
		};
	}, t.nice = () => n(Yr(n(), {
		floor: (e) => a(Math.floor(i(e))),
		ceil: (e) => a(Math.ceil(i(e)))
	})), t;
}
function ai() {
	let e = ii(Ur()).domain([1, 10]);
	return e.copy = () => Hr(e, ai()).base(e.base()), b.apply(e, arguments), e;
}
//#endregion
//#region ../../node_modules/d3-scale/src/symlog.js
function oi(e) {
	return function(t) {
		return Math.sign(t) * Math.log1p(Math.abs(t / e));
	};
}
function si(e) {
	return function(t) {
		return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
	};
}
function ci(e) {
	var t = 1, n = e(oi(t), si(t));
	return n.constant = function(n) {
		return arguments.length ? e(oi(t = +n), si(t)) : t;
	}, Kr(n);
}
function li() {
	var e = ci(Ur());
	return e.copy = function() {
		return Hr(e, li()).constant(e.constant());
	}, b.apply(e, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/pow.js
function ui(e) {
	return function(t) {
		return t < 0 ? -((-t) ** +e) : t ** +e;
	};
}
function di(e) {
	return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function fi(e) {
	return e < 0 ? -e * e : e * e;
}
function pi(e) {
	var t = e(j, j), n = 1;
	function r() {
		return n === 1 ? e(j, j) : n === .5 ? e(di, fi) : e(ui(n), ui(1 / n));
	}
	return t.exponent = function(e) {
		return arguments.length ? (n = +e, r()) : n;
	}, Kr(t);
}
function mi() {
	var e = pi(Ur());
	return e.copy = function() {
		return Hr(e, mi()).exponent(e.exponent());
	}, b.apply(e, arguments), e;
}
function hi() {
	return mi.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/d3-scale/src/quantile.js
function gi() {
	var e = [], t = [], n = [], r;
	function i() {
		var r = 0, i = Math.max(1, t.length);
		for (n = Array(i - 1); ++r < i;) n[r - 1] = lt(e, r / i);
		return a;
	}
	function a(e) {
		return e == null || isNaN(e = +e) ? r : t[v(n, e)];
	}
	return a.invertExtent = function(r) {
		var i = t.indexOf(r);
		return i < 0 ? [NaN, NaN] : [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
	}, a.domain = function(t) {
		if (!arguments.length) return e.slice();
		e = [];
		for (let n of t) n != null && !isNaN(n = +n) && e.push(n);
		return e.sort(Ve), i();
	}, a.range = function(e) {
		return arguments.length ? (t = Array.from(e), i()) : t.slice();
	}, a.unknown = function(e) {
		return arguments.length ? (r = e, a) : r;
	}, a.quantiles = function() {
		return n.slice();
	}, a.copy = function() {
		return gi().domain(e).range(t).unknown(r);
	}, b.apply(a, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/quantize.js
function _i() {
	var e = 0, t = 1, n = 1, r = [.5], i = [0, 1], a;
	function o(e) {
		return e != null && e <= e ? i[v(r, e, 0, n)] : a;
	}
	function s() {
		var i = -1;
		for (r = Array(n); ++i < n;) r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
		return o;
	}
	return o.domain = function(n) {
		return arguments.length ? ([e, t] = n, e = +e, t = +t, s()) : [e, t];
	}, o.range = function(e) {
		return arguments.length ? (n = (i = Array.from(e)).length - 1, s()) : i.slice();
	}, o.invertExtent = function(a) {
		var o = i.indexOf(a);
		return o < 0 ? [NaN, NaN] : o < 1 ? [e, r[0]] : o >= n ? [r[n - 1], t] : [r[o - 1], r[o]];
	}, o.unknown = function(e) {
		return arguments.length && (a = e), o;
	}, o.thresholds = function() {
		return r.slice();
	}, o.copy = function() {
		return _i().domain([e, t]).range(i).unknown(a);
	}, b.apply(Kr(o), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/threshold.js
function vi() {
	var e = [.5], t = [0, 1], n, r = 1;
	function i(i) {
		return i != null && i <= i ? t[v(e, i, 0, r)] : n;
	}
	return i.domain = function(n) {
		return arguments.length ? (e = Array.from(n), r = Math.min(e.length, t.length - 1), i) : e.slice();
	}, i.range = function(n) {
		return arguments.length ? (t = Array.from(n), r = Math.min(e.length, t.length - 1), i) : t.slice();
	}, i.invertExtent = function(n) {
		var r = t.indexOf(n);
		return [e[r - 1], e[r]];
	}, i.unknown = function(e) {
		return arguments.length ? (n = e, i) : n;
	}, i.copy = function() {
		return vi().domain(e).range(t).unknown(n);
	}, b.apply(i, arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/time.js
function yi(e) {
	return new Date(e);
}
function bi(e) {
	return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function xi(e, t, n, r, i, a, o, s, c, l) {
	var u = Wr(), d = u.invert, f = u.domain, p = l(".%L"), m = l(":%S"), h = l("%I:%M"), ee = l("%I %p"), te = l("%a %d"), ne = l("%b %d"), re = l("%B"), ie = l("%Y");
	function ae(e) {
		return (c(e) < e ? p : s(e) < e ? m : o(e) < e ? h : a(e) < e ? ee : r(e) < e ? i(e) < e ? te : ne : n(e) < e ? re : ie)(e);
	}
	return u.invert = function(e) {
		return new Date(d(e));
	}, u.domain = function(e) {
		return arguments.length ? f(Array.from(e, bi)) : f().map(yi);
	}, u.ticks = function(t) {
		var n = f();
		return e(n[0], n[n.length - 1], t ?? 10);
	}, u.tickFormat = function(e, t) {
		return t == null ? ae : l(t);
	}, u.nice = function(e) {
		var n = f();
		return (!e || typeof e.range != "function") && (e = t(n[0], n[n.length - 1], e ?? 10)), e ? f(Yr(n, e)) : u;
	}, u.copy = function() {
		return Hr(u, xi(e, t, n, r, i, a, o, s, c, l));
	}, u;
}
function Si() {
	return b.apply(xi(mt, ht, ue, Se, xe, r, a, m, t, _e).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/utcTime.js
function Ci() {
	return b.apply(xi(ft, pt, ye, de, ne, re, i, pe, t, ge).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
//#endregion
//#region ../../node_modules/d3-scale/src/sequential.js
function wi() {
	var e = 0, t = 1, n, r, i, a, o = j, s = !1, c;
	function l(e) {
		return e == null || isNaN(e = +e) ? c : o(i === 0 ? .5 : (e = (a(e) - n) * i, s ? Math.max(0, Math.min(1, e)) : e));
	}
	l.domain = function(o) {
		return arguments.length ? ([e, t] = o, n = a(e = +e), r = a(t = +t), i = n === r ? 0 : 1 / (r - n), l) : [e, t];
	}, l.clamp = function(e) {
		return arguments.length ? (s = !!e, l) : s;
	}, l.interpolator = function(e) {
		return arguments.length ? (o = e, l) : o;
	};
	function u(e) {
		return function(t) {
			var n, r;
			return arguments.length ? ([n, r] = t, o = e(n, r), l) : [o(0), o(1)];
		};
	}
	return l.range = u(A), l.rangeRound = u(sr), l.unknown = function(e) {
		return arguments.length ? (c = e, l) : c;
	}, function(o) {
		return a = o, n = o(e), r = o(t), i = n === r ? 0 : 1 / (r - n), l;
	};
}
function M(e, t) {
	return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function Ti() {
	var e = Kr(wi()(j));
	return e.copy = function() {
		return M(e, Ti());
	}, St.apply(e, arguments);
}
function Ei() {
	var e = ii(wi()).domain([1, 10]);
	return e.copy = function() {
		return M(e, Ei()).base(e.base());
	}, St.apply(e, arguments);
}
function Di() {
	var e = ci(wi());
	return e.copy = function() {
		return M(e, Di()).constant(e.constant());
	}, St.apply(e, arguments);
}
function Oi() {
	var e = pi(wi());
	return e.copy = function() {
		return M(e, Oi()).exponent(e.exponent());
	}, St.apply(e, arguments);
}
function ki() {
	return Oi.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/d3-scale/src/diverging.js
function Ai() {
	var e = 0, t = .5, n = 1, r = 1, i, a, o, s, c, l = j, u, d = !1, f;
	function p(e) {
		return isNaN(e = +e) ? f : (e = .5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c), l(d ? Math.max(0, Math.min(1, e)) : e));
	}
	p.domain = function(l) {
		return arguments.length ? ([e, t, n] = l, i = u(e = +e), a = u(t = +t), o = u(n = +n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p) : [
			e,
			t,
			n
		];
	}, p.clamp = function(e) {
		return arguments.length ? (d = !!e, p) : d;
	}, p.interpolator = function(e) {
		return arguments.length ? (l = e, p) : l;
	};
	function m(e) {
		return function(t) {
			var n, r, i;
			return arguments.length ? ([n, r, i] = t, l = Mr(e, [
				n,
				r,
				i
			]), p) : [
				l(0),
				l(.5),
				l(1)
			];
		};
	}
	return p.range = m(A), p.rangeRound = m(sr), p.unknown = function(e) {
		return arguments.length ? (f = e, p) : f;
	}, function(l) {
		return u = l, i = l(e), a = l(t), o = l(n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p;
	};
}
function ji() {
	var e = Kr(Ai()(j));
	return e.copy = function() {
		return M(e, ji());
	}, St.apply(e, arguments);
}
function Mi() {
	var e = ii(Ai()).domain([
		.1,
		1,
		10
	]);
	return e.copy = function() {
		return M(e, Mi()).base(e.base());
	}, St.apply(e, arguments);
}
function Ni() {
	var e = ci(Ai());
	return e.copy = function() {
		return M(e, Ni()).constant(e.constant());
	}, St.apply(e, arguments);
}
function Pi() {
	var e = pi(Ai());
	return e.copy = function() {
		return M(e, Pi()).exponent(e.exponent());
	}, St.apply(e, arguments);
}
function Fi() {
	return Pi.apply(null, arguments).exponent(.5);
}
//#endregion
//#region ../../node_modules/d3-scale-chromatic/src/colors.js
function N(e) {
	for (var t = e.length / 6 | 0, n = Array(t), r = 0; r < t;) n[r] = "#" + e.slice(r * 6, ++r * 6);
	return n;
}
//#endregion
//#region ../../node_modules/d3-scale-chromatic/src/categorical/category10.js
var Ii = N("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf"), Li = N("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666"), Ri = N("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666"), zi = N("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0"), Bi = N("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928"), Vi = N("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2"), Hi = N("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc"), Ui = N("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999"), Wi = N("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3"), Gi = N("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f");
//#endregion
//#region ../../node_modules/vega-scale/build/vega-scale.js
function Ki(e, t, n) {
	let r = e - t + n * 2;
	return e ? r > 0 ? r : 1 : 0;
}
var qi = "identity", Ji = "linear", Yi = "sqrt", Xi = "symlog", Zi = "time", Qi = "sequential", $i = "diverging", ea = "quantile", ta = "quantize", na = "threshold", ra = "ordinal", ia = "point", aa = "band", oa = "bin-ordinal", P = "continuous", sa = "discrete", ca = "discretizing", F = "interpolating", la = "temporal";
function ua(e) {
	return function(t) {
		let n = t[0], r = t[1], i;
		return r < n && (i = n, n = r, r = i), [e.invert(n), e.invert(r)];
	};
}
function da(e) {
	return function(t) {
		let n = e.range(), r = t[0], i = t[1], a = -1, o, s, c, l;
		for (i < r && (s = r, r = i, i = s), c = 0, l = n.length; c < l; ++c) n[c] >= r && n[c] <= i && (a < 0 && (a = c), o = c);
		if (!(a < 0)) return r = e.invertExtent(n[a]), i = e.invertExtent(n[o]), [r[0] === void 0 ? r[1] : r[0], i[1] === void 0 ? i[0] : i[1]];
	};
}
function fa() {
	let e = wt().unknown(void 0), t = e.domain, n = e.range, r = [0, 1], i, a, o = !1, s = 0, c = 0, l = .5;
	delete e.unknown;
	function u() {
		let e = t().length, u = r[1] < r[0], d = r[1 - u], f = Ki(e, s, c), p = r[u - 0];
		i = (d - p) / (f || 1), o && (i = Math.floor(i)), p += (d - p - i * (e - s)) * l, a = i * (1 - s), o && (p = Math.round(p), a = Math.round(a));
		let m = ut(e).map((e) => p + i * e);
		return n(u ? m.reverse() : m);
	}
	return e.domain = function(e) {
		return arguments.length ? (t(e), u()) : t();
	}, e.range = function(e) {
		return arguments.length ? (r = [+e[0], +e[1]], u()) : r.slice();
	}, e.rangeRound = function(e) {
		return r = [+e[0], +e[1]], o = !0, u();
	}, e.bandwidth = function() {
		return a;
	}, e.step = function() {
		return i;
	}, e.round = function(e) {
		return arguments.length ? (o = !!e, u()) : o;
	}, e.padding = function(e) {
		return arguments.length ? (c = Math.max(0, Math.min(1, e)), s = c, u()) : s;
	}, e.paddingInner = function(e) {
		return arguments.length ? (s = Math.max(0, Math.min(1, e)), u()) : s;
	}, e.paddingOuter = function(e) {
		return arguments.length ? (c = Math.max(0, Math.min(1, e)), u()) : c;
	}, e.align = function(e) {
		return arguments.length ? (l = Math.max(0, Math.min(1, e)), u()) : l;
	}, e.invertRange = function(e) {
		if (e[0] == null || e[1] == null) return;
		let i = r[1] < r[0], o = i ? n().reverse() : n(), s = o.length - 1, c = +e[0], l = +e[1], u, d, f;
		if (c === c && l === l && (l < c && (f = c, c = l, l = f), !(l < o[0] || c > r[1 - i]))) return u = Math.max(0, v(o, c) - 1), d = c === l ? u : v(o, l) - 1, c - o[u] > a + 1e-10 && ++u, i && (f = u, u = s - d, d = s - f), u > d ? void 0 : t().slice(u, d + 1);
	}, e.invert = function(t) {
		let n = e.invertRange([t, t]);
		return n && n[0];
	}, e.copy = function() {
		return fa().domain(t()).range(r).round(o).paddingInner(s).paddingOuter(c).align(l);
	}, u();
}
function pa(e) {
	let t = e.copy;
	return e.padding = e.paddingOuter, delete e.paddingInner, e.copy = function() {
		return pa(t());
	}, e;
}
function ma() {
	return pa(fa().paddingInner(1));
}
var ha = Array.prototype.map;
function ga(t) {
	return ha.call(t, e);
}
var _a = Array.prototype.slice;
function va() {
	let e = [], t = [];
	function n(n) {
		return n == null || n !== n ? void 0 : t[(v(e, n) - 1) % t.length];
	}
	return n.domain = function(t) {
		return arguments.length ? (e = ga(t), n) : e.slice();
	}, n.range = function(e) {
		return arguments.length ? (t = _a.call(e), n) : t.slice();
	}, n.tickFormat = function(t, n) {
		return Gr(e[0], ze(e), t ?? 10, n);
	}, n.copy = function() {
		return va().domain(n.domain()).range(n.range());
	}, n;
}
var ya = /* @__PURE__ */ new Map(), ba = Symbol("vega_scale");
function xa(e) {
	return e[ba] = !0, e;
}
function Sa(e, t, n) {
	let r = function() {
		let n = t();
		return n.invertRange ||= n.invert ? ua(n) : n.invertExtent ? da(n) : void 0, n.type = e, xa(n);
	};
	return r.metadata = Be(ee(n)), r;
}
function I(e, t, n) {
	return arguments.length > 1 ? (ya.set(e, Sa(e, t, n)), this) : Ca(e) ? ya.get(e) : void 0;
}
I(qi, Jr), I(Ji, qr, P), I("log", ai, [P, "log"]), I("pow", mi, P), I(Yi, hi, P), I(Xi, li, P), I(Zi, Si, [P, la]), I("utc", Ci, [P, la]), I(Qi, Ti, [P, F]), I(`${Qi}-${Ji}`, Ti, [P, F]), I(`${Qi}-log`, Ei, [
	P,
	F,
	"log"
]), I(`${Qi}-pow`, Oi, [P, F]), I(`${Qi}-${Yi}`, ki, [P, F]), I(`${Qi}-${Xi}`, Di, [P, F]), I(`${$i}-${Ji}`, ji, [P, F]), I(`${$i}-log`, Mi, [
	P,
	F,
	"log"
]), I(`${$i}-pow`, Pi, [P, F]), I(`${$i}-${Yi}`, Fi, [P, F]), I(`${$i}-${Xi}`, Ni, [P, F]), I(ea, gi, [ca, ea]), I(ta, _i, ca), I(na, vi, ca), I(oa, va, [sa, ca]), I(ra, wt, sa), I(aa, fa, sa), I(ia, ma, sa);
function Ca(e) {
	return ya.has(e);
}
function wa(e, t) {
	let n = ya.get(e);
	return n && n.metadata[t];
}
function Ta(e) {
	return wa(e, P);
}
function Ea(e) {
	return wa(e, sa);
}
function Da(e) {
	return wa(e, ca);
}
function Oa(e) {
	return wa(e, "log");
}
function ka(e) {
	return wa(e, F);
}
function Aa(e, t) {
	let n = t[0], r = ze(t) - n;
	return function(t) {
		return e(n + t * r);
	};
}
function ja(e, t, n) {
	return Mr(Na(t || "rgb", n), e);
}
function Ma(e, t) {
	let n = Array(t), r = t + 1;
	for (let i = 0; i < t;) n[i] = e(++i / r);
	return n;
}
function Na(e, t) {
	let n = Pr[Pa(e)];
	return t != null && n && n.gamma ? n.gamma(t) : n;
}
function Pa(e) {
	return "interpolate" + e.toLowerCase().split("-").map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
var Fa = {
	blues: "cfe1f2bed8eca8cee58fc1de74b2d75ba3cf4592c63181bd206fb2125ca40a4a90",
	greens: "d3eecdc0e6baabdda594d3917bc77d60ba6c46ab5e329a512089430e7735036429",
	greys: "e2e2e2d4d4d4c4c4c4b1b1b19d9d9d8888887575756262624d4d4d3535351e1e1e",
	oranges: "fdd8b3fdc998fdb87bfda55efc9244f87f2cf06b18e4580bd14904b93d029f3303",
	purples: "e2e1efd4d4e8c4c5e0b4b3d6a3a0cc928ec3827cb97566ae684ea25c3696501f8c",
	reds: "fdc9b4fcb49afc9e80fc8767fa7051f6573fec3f2fdc2a25c81b1db21218970b13",
	blueGreen: "d5efedc1e8e0a7ddd18bd2be70c6a958ba9144ad77319c5d2089460e7736036429",
	bluePurple: "ccddecbad0e4a8c2dd9ab0d4919cc98d85be8b6db28a55a6873c99822287730f71",
	greenBlue: "d3eecec5e8c3b1e1bb9bd8bb82cec269c2ca51b2cd3c9fc7288abd1675b10b60a1",
	orangeRed: "fddcaffdcf9bfdc18afdad77fb9562f67d53ee6545e24932d32d1ebf130da70403",
	purpleBlue: "dbdaebc8cee4b1c3de97b7d87bacd15b9fc93a90c01e7fb70b70ab056199045281",
	purpleBlueGreen: "dbd8eac8cee4b0c3de93b7d872acd1549fc83892bb1c88a3097f8702736b016353",
	purpleRed: "dcc9e2d3b3d7ce9eccd186c0da6bb2e14da0e23189d91e6fc61159ab07498f023a",
	redPurple: "fccfccfcbec0faa9b8f98faff571a5ec539ddb3695c41b8aa908808d0179700174",
	yellowGreen: "e4f4acd1eca0b9e2949ed68880c97c62bb6e47aa5e3297502083440e723b036034",
	yellowOrangeBrown: "feeaa1fedd84fecc63feb746fca031f68921eb7215db5e0bc54c05ab3d038f3204",
	yellowOrangeRed: "fee087fed16ffebd59fea849fd903efc7335f9522bee3423de1b20ca0b22af0225",
	blueOrange: "134b852f78b35da2cb9dcae1d2e5eff2f0ebfce0bafbbf74e8932fc5690d994a07",
	brownBlueGreen: "704108a0651ac79548e3c78af3e6c6eef1eac9e9e48ed1c74da79e187a72025147",
	purpleGreen: "5b1667834792a67fb6c9aed3e6d6e8eff0efd9efd5aedda971bb75368e490e5e29",
	purpleOrange: "4114696647968f83b7b9b4d6dadbebf3eeeafce0bafbbf74e8932fc5690d994a07",
	redBlue: "8c0d25bf363adf745ef4ae91fbdbc9f2efeed2e5ef9dcae15da2cb2f78b3134b85",
	redGrey: "8c0d25bf363adf745ef4ae91fcdccbfaf4f1e2e2e2c0c0c0969696646464343434",
	yellowGreenBlue: "eff9bddbf1b4bde5b594d5b969c5be45b4c22c9ec02182b82163aa23479c1c3185",
	redYellowBlue: "a50026d4322cf16e43fcac64fedd90faf8c1dcf1ecabd6e875abd04a74b4313695",
	redYellowGreen: "a50026d4322cf16e43fcac63fedd8df9f7aed7ee8ea4d86e64bc6122964f006837",
	pinkYellowGreen: "8e0152c0267edd72adf0b3d6faddedf5f3efe1f2cab6de8780bb474f9125276419",
	spectral: "9e0142d13c4bf0704afcac63fedd8dfbf8b0e0f3a1a9dda269bda94288b55e4fa2",
	viridis: "440154470e61481a6c482575472f7d443a834144873d4e8a39568c35608d31688e2d708e2a788e27818e23888e21918d1f988b1fa08822a8842ab07f35b77943bf7154c56866cc5d7ad1518fd744a5db36bcdf27d2e21be9e51afde725",
	magma: "0000040404130b0924150e3720114b2c11603b0f704a107957157e651a80721f817f24828c29819a2e80a8327db6377ac43c75d1426fde4968e95462f1605df76f5cfa7f5efc8f65fe9f6dfeaf78febf84fece91fddea0fcedaffcfdbf",
	inferno: "0000040403130c0826170c3b240c4f330a5f420a68500d6c5d126e6b176e781c6d86216b932667a12b62ae305cbb3755c73e4cd24644dd513ae65c30ed6925f3771af8850ffb9506fca50afcb519fac62df6d645f2e661f3f484fcffa4",
	plasma: "0d088723069033059742039d5002a25d01a66a00a87801a88405a7900da49c179ea72198b12a90ba3488c33d80cb4779d35171da5a69e16462e76e5bed7953f2834cf68f44fa9a3dfca636fdb32ffec029fcce25f9dc24f5ea27f0f921",
	cividis: "00205100235800265d002961012b65042e670831690d346b11366c16396d1c3c6e213f6e26426e2c456e31476e374a6e3c4d6e42506e47536d4c566d51586e555b6e5a5e6e5e616e62646f66676f6a6a706e6d717270717573727976737c79747f7c75827f758682768985778c8877908b78938e789691789a94789e9778a19b78a59e77a9a177aea575b2a874b6ab73bbaf71c0b26fc5b66dc9b96acebd68d3c065d8c462ddc85fe2cb5ce7cf58ebd355f0d652f3da4ff7de4cfae249fce647",
	rainbow: "6e40aa883eb1a43db3bf3cafd83fa4ee4395fe4b83ff576eff6659ff7847ff8c38f3a130e2b72fcfcc36bee044aff05b8ff4576ff65b52f6673af27828ea8d1ddfa319d0b81cbecb23abd82f96e03d82e14c6edb5a5dd0664dbf6e40aa",
	sinebow: "ff4040fc582af47218e78d0bd5a703bfbf00a7d5038de70b72f41858fc2a40ff402afc5818f4720be78d03d5a700bfbf03a7d50b8de71872f42a58fc4040ff582afc7218f48d0be7a703d5bf00bfd503a7e70b8df41872fc2a58ff4040",
	turbo: "23171b32204a3e2a71453493493eae4b49c54a53d7485ee44569ee4074f53c7ff8378af93295f72e9ff42ba9ef28b3e926bce125c5d925cdcf27d5c629dcbc2de3b232e9a738ee9d3ff39347f68950f9805afc7765fd6e70fe667cfd5e88fc5795fb51a1f84badf545b9f140c5ec3cd0e637dae034e4d931ecd12ef4c92bfac029ffb626ffad24ffa223ff9821ff8d1fff821dff771cfd6c1af76118f05616e84b14df4111d5380fcb2f0dc0260ab61f07ac1805a313029b0f00950c00910b00",
	browns: "eedbbdecca96e9b97ae4a865dc9856d18954c7784cc0673fb85536ad44339f3632",
	tealBlues: "bce4d89dd3d181c3cb65b3c245a2b9368fae347da0306a932c5985",
	teals: "bbdfdfa2d4d58ac9c975bcbb61b0af4da5a43799982b8b8c1e7f7f127273006667",
	warmGreys: "dcd4d0cec5c1c0b8b4b3aaa7a59c9998908c8b827f7e7673726866665c5a59504e",
	goldGreen: "f4d166d5ca60b6c35c98bb597cb25760a6564b9c533f8f4f33834a257740146c36",
	goldOrange: "f4d166f8be5cf8aa4cf5983bf3852aef701be2621fd65322c54923b142239e3a26",
	goldRed: "f4d166f6be59f9aa51fc964ef6834bee734ae56249db5247cf4244c43141b71d3e",
	lightGreyRed: "efe9e6e1dad7d5cbc8c8bdb9bbaea9cd967ddc7b43e15f19df4011dc000b",
	lightGreyTeal: "e4eaead6dcddc8ced2b7c2c7a6b4bc64b0bf22a6c32295c11f85be1876bc",
	lightMulti: "e0f1f2c4e9d0b0de9fd0e181f6e072f6c053f3993ef77440ef4a3c",
	lightOrange: "f2e7daf7d5baf9c499fab184fa9c73f68967ef7860e8645bde515bd43d5b",
	lightTealBlue: "e3e9e0c0dccf9aceca7abfc859afc0389fb9328dad2f7ca0276b95255988",
	darkBlue: "3232322d46681a5c930074af008cbf05a7ce25c0dd38daed50f3faffffff",
	darkGold: "3c3c3c584b37725e348c7631ae8b2bcfa424ecc31ef9de30fff184ffffff",
	darkGreen: "3a3a3a215748006f4d048942489e4276b340a6c63dd2d836ffeb2cffffaa",
	darkMulti: "3737371f5287197d8c29a86995ce3fffe800ffffff",
	darkRed: "3434347036339e3c38cc4037e75d1eec8620eeab29f0ce32ffeb2c"
}, Ia = {
	accent: Li,
	category10: Ii,
	category20: "1f77b4aec7e8ff7f0effbb782ca02c98df8ad62728ff98969467bdc5b0d58c564bc49c94e377c2f7b6d27f7f7fc7c7c7bcbd22dbdb8d17becf9edae5",
	category20b: "393b795254a36b6ecf9c9ede6379398ca252b5cf6bcedb9c8c6d31bd9e39e7ba52e7cb94843c39ad494ad6616be7969c7b4173a55194ce6dbdde9ed6",
	category20c: "3182bd6baed69ecae1c6dbefe6550dfd8d3cfdae6bfdd0a231a35474c476a1d99bc7e9c0756bb19e9ac8bcbddcdadaeb636363969696bdbdbdd9d9d9",
	dark2: Ri,
	observable10: zi,
	paired: Bi,
	pastel1: Vi,
	pastel2: Hi,
	set1: Ui,
	set2: Wi,
	set3: Gi,
	tableau10: "4c78a8f58518e4575672b7b254a24beeca3bb279a2ff9da69d755dbab0ac",
	tableau20: "4c78a89ecae9f58518ffbf7954a24b88d27ab79a20f2cf5b43989483bcb6e45756ff9d9879706ebab0acd67195fcbfd2b279a2d6a5c99e765fd8b5a5"
};
function La(e) {
	if (ve(e)) return e;
	let t = e.length / 6 | 0, n = Array(t);
	for (let r = 0; r < t;) n[r] = "#" + e.slice(r * 6, ++r * 6);
	return n;
}
function Ra(e, t) {
	for (let n in e) Ba(n, t(e[n]));
}
var za = {};
Ra(Ia, La), Ra(Fa, (e) => ja(La(e)));
function Ba(e, t) {
	return e &&= e.toLowerCase(), arguments.length > 1 ? (za[e] = t, this) : za[e];
}
//#endregion
//#region ../core/src/utils/indexer.js
function Va() {
	let e = 0, t, n = 0, r = /* @__PURE__ */ new Map(), i = (i) => (i === t || (n = r.get(i), n === void 0 && (n = e++, r.set(i, n)), t = i), n);
	return i.addAll = (e) => {
		for (let t of e) i(t);
	}, i.invert = (e) => {
		for (let t of r.entries()) if (t[1] == e) return t[0];
	}, i.domain = () => [...r.keys()], i;
}
//#endregion
//#region ../core/src/selection/categorySelection.js
function Ha(e) {
	return typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e);
}
function Ua() {
	let e = Va();
	return (t) => e(Ha(t) ? t : null);
}
function Wa(e, t = [], n = !0) {
	let r = new Set(t);
	if (!Array.from(r).every(Ha)) throw Error("Category selections require finite scalar values.");
	if (!n && r.size > 1) throw Error("Single category selections accept at most one distinct value.");
	return {
		type: "categories",
		component: e,
		values: r
	};
}
function Ga(e, t) {
	if (!Array.isArray(t) || t.some((e) => !Array.isArray(e) || e.length !== 1)) throw Error("Category tuples must contain exactly one finite scalar value.");
	return Wa(e.encodings[0], t.map((e) => e[0]), !!e.toggle);
}
function Ka(e, t, n) {
	if (!Ha(t)) return n ? void 0 : Wa(e.component);
	let r = n ? new Set(e.values) : /* @__PURE__ */ new Set();
	return n && r.has(t) ? r.delete(t) : r.add(t), {
		...e,
		values: r
	};
}
function qa(e, t, n) {
	return e.values.size === 0 ? n : Ha(t) && e.values.has(t);
}
function Ja(e, t, n) {
	let r = Object.entries(e).map(([e, t]) => [e, To(t)]), [i, a] = r.find(([e]) => e === t) ?? r.find(([, e]) => e?.resolutionChannel === t) ?? [];
	if (!So(a)) throw Error(`Category selection input "${t}" must encode a field.`);
	let o = n(a.resolutionChannel ?? t);
	if (!["nominal", "ordinal"].includes(a.type) || !o || !Ea(o.type)) throw Error(`Category selection input "${t}" requires a nominal or ordinal field with a discrete scale.`);
	return {
		input: i,
		field: a.field
	};
}
//#endregion
//#region ../core/src/selection/selectionPredicateTree.js
function Ya(e, t) {
	if (!("test" in e) || !("ref" in e.test)) return e;
	let n = e.test.ref;
	if (!Object.hasOwn(t, n)) throw Error(`Unknown predicate "${n}" in unit view.`);
	return {
		...e,
		test: t[n]
	};
}
function Xa(e) {
	let t = "test" in e ? e.test : {
		param: e.param,
		...e.empty === void 0 ? {} : { empty: e.empty },
		...e.project === void 0 ? {} : { project: e.project }
	}, n = (e) => {
		if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Selection predicate must be an object.");
		let t = e, r = [
			"param",
			"and",
			"or",
			"not"
		].filter((e) => e in t);
		if (r.length !== 1) throw Error("Selection predicate must have exactly one operator.");
		let i = r[0];
		if (i === "param") {
			if (typeof t.param == "string") {
				let { project: e } = t;
				if (Object.keys(t).some((e) => ![
					"param",
					"empty",
					"project"
				].includes(e)) || typeof (t.empty ?? !0) != "boolean" || "project" in t && e !== "source" && (!e || typeof e != "object" || Array.isArray(e))) throw Error("Invalid selection parameter predicate.");
				return {
					param: ou(t.param),
					empty: t.empty ?? !0,
					...e ? { project: e === "source" ? e : { ...e } } : {}
				};
			}
			if (!t.param || typeof t.param != "object" || Object.keys(t.param).length !== 1 || !Array.isArray(t.param.or) || Object.keys(t).some((e) => !["param", "empty"].includes(e)) || typeof (t.empty ?? !0) != "boolean") throw Error("Invalid flat selection union.");
			if (t.param.or.length === 0) throw Error("Selection test \"or\" must be a nonempty array.");
			let e = Array.from(new Set(t.param.or.map(ou))), n = e.map((e) => ({ selectionActive: e })), r = e.map((e, t) => ({ all: [{
				param: e,
				empty: !0
			}, n[t]] }));
			return { any: t.empty === !1 ? r : [...r, { not: { any: n } }] };
		}
		if (Object.keys(t).length !== 1) throw Error("Selection predicate operators cannot be mixed.");
		if (i === "not") return { not: n(t.not) };
		let a = t[i];
		if (!Array.isArray(a) || a.length === 0) throw Error(`Selection test "${i}" must be a nonempty array.`);
		let o = a.map(n);
		return i === "and" ? { all: o } : { any: o };
	};
	return n(t);
}
function* Za(e, t) {
	if ("not" in e) yield* Za(e.not, t === void 0 ? void 0 : !t);
	else if ("all" in e || "any" in e) for (let n of "all" in e ? e.all : e.any) yield* Za(n, t);
	else t !== !1 && (yield e);
}
function Qa(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Za(e)) if ("param" in n) t.add(n.param);
	else {
		let { selectionActive: e } = n;
		t.add(typeof e == "string" ? e : e.param);
	}
	return Array.from(t);
}
function $a(e) {
	return "type" in e && e.type === "interval" && e.projections.some(({ component: e }) => Zl(e));
}
function eo(e, t = !1) {
	return t ? e.flatMap((e) => {
		let t = to(Za(e, !0));
		return !t.length || "type" in e ? t : [{ all: [e, { any: t }] }];
	}) : to(e.values().flatMap((e) => Za(e)));
}
function to(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if ("type" in n && n.type !== "categories" && !$a(n)) {
		let e = {
			...n,
			empty: !1
		};
		t.set(JSON.stringify(e), e);
	}
	return Array.from(t.values());
}
function no(e) {
	if ("param" in e) return e.empty;
	if ("selectionActive" in e) return !1;
	if ("not" in e) return !no(e.not);
	let t = "all" in e ? e.all : e.any;
	return "all" in e ? t.every(no) : t.some(no);
}
function ro(e, t, n, r, i, a) {
	let o = (e) => {
		let t = n.findSelectionCapability?.(e);
		if (t) return t;
		let r = n.findValue(e);
		if (!r || ![
			"single",
			"multi",
			"interval",
			"categories"
		].includes(r.type)) throw Error(`Selection parameter "${e}" was not found.`);
		return {
			type: r.type,
			components: r.type === "categories" ? [{ component: r.component }] : r.type === "interval" ? Object.keys(r.intervals).map((e) => ({ component: e })) : []
		};
	}, s = t, c = (e) => {
		let t = s[e];
		if (t && "field" in t) return t.field;
		if (t && "condition" in t) return (Array.isArray(t.condition) ? t.condition : [t.condition]).find((e) => "field" in e)?.field;
	}, l = (e, t, r) => {
		if (!r || typeof r != "object" || Object.keys(r).length !== 1 || typeof r.field != "string" || !r.field.trim()) throw Error(`Selection "${e}" project target for "${t}" must be a channel or a field object.`);
		return {
			component: t,
			input: t,
			field: r.field,
			fieldTarget: r,
			location: n.getSpecLocation?.(r, ["field"])
		};
	}, u = (e) => {
		if ("all" in e) return { all: e.all.map(u) };
		if ("any" in e) return { any: e.any.map(u) };
		if ("not" in e) return { not: u(e.not) };
		let n = "param" in e ? e.param : e.selectionActive, d = o(n);
		if ("selectionActive" in e) return { selectionActive: {
			param: n,
			type: d.type,
			components: d.components.map(({ component: e }) => e)
		} };
		let { project: f } = e;
		if (f === "source") {
			let { source: e } = d;
			if (d.type !== "interval" || !e || !("mark" in e.spec)) throw Error(`Selection "${n}" needs one unit view declaring an interval brush for project: "source".`);
			let t = e.getEncoding();
			f = Object.fromEntries(d.components.map(({ component: e }) => {
				let r = e === "x" || e === "y" ? t[e] : void 0;
				if (!r || !("field" in r) || "condition" in r) throw Error(`Selection "${n}" project: "source" requires an unconditional positional field for "${e}".`);
				return [e, { field: r.field }];
			}));
		}
		if (d.type === "categories") {
			let r = d.components[0].component;
			if (f && (Object.keys(f).length !== 1 || !(r in f))) throw Error(`Selection "${n}" project must cover its declared component: ${r}.`);
			let i = f ? f[r] : r;
			return {
				param: n,
				type: "categories",
				empty: e.empty,
				projections: [typeof i == "string" ? {
					component: r,
					...Ja(t, i, a)
				} : l(n, r, i)]
			};
		}
		if (f && d.type !== "interval") throw Error(`Selection "${n}" is not an interval selection; project is invalid.`);
		if (d.type !== "interval") return {
			param: n,
			type: d.type,
			empty: e.empty
		};
		let p = d.components.map(({ component: e }) => e);
		if (f && (Object.keys(f).length !== p.length || p.some((e) => !(e in f)))) throw Error(`Selection "${n}" project must cover its declared components: ${p.join(", ")}.`);
		let m = d.components.map(({ component: e, type: t }) => {
			let a = f?.[e];
			if (f && typeof a != "string") {
				let r = l(n, e, a);
				if (t !== "quantitative" || !["x", "y"].includes(e)) throw Error(`Selection "${n}" field targets require quantitative positional intervals.`);
				return r;
			}
			let o = typeof a == "string" ? a : e;
			if (Zl(e)) {
				let t = (o === "color" ? [
					"color",
					"fill",
					"stroke"
				] : [o]).find((e) => s[e] && "field" in s[e] && !("condition" in s[e])), r = s[t];
				if (!t || !Zl(o) || r.type !== "quantitative") throw Error(`Selection "${n}" requires an unconditional quantitative input for "${o}".`);
				return {
					component: e,
					input: t,
					field: r.field
				};
			}
			if (![e, e + "2"].includes(o)) throw Error(`Selection "${n}" has unsupported component "${e}".`);
			let u = s[o];
			if (f && (!u || !("field" in u))) throw Error(`Selection "${n}" project target "${o}" must be an unconditional field encoding.`);
			let d = c(o);
			if (!d) throw Error(`Selection "${n}" has no field for "${o}".`);
			if (f) {
				let r = i?.(o) ?? ("type" in u ? u.type : void 0) ?? ("type" in s[e] ? s[e].type : void 0);
				if (![
					"quantitative",
					"index",
					"locus"
				].includes(t) || r !== t) throw Error(`Selection "${n}" project target "${o}" must have matching quantitative, index, or locus type (${t} vs ${r}).`);
			}
			let p = e + "2", m = f ? void 0 : c(p);
			return {
				component: e,
				input: o,
				field: d,
				...m && m !== d ? {
					secondaryInput: p,
					secondaryField: m,
					hitTest: r
				} : {}
			};
		});
		return {
			param: n,
			type: "interval",
			empty: e.empty,
			projections: m
		};
	};
	return u(e);
}
function io(e, t) {
	if ("all" in e || "any" in e) {
		let n = ("all" in e ? e.all : e.any).map((e) => io(e, t));
		return "all" in e ? (e) => n.every((t) => t(e)) : (e) => n.some((t) => t(e));
	}
	if ("not" in e) {
		let n = io(e.not, t);
		return (e) => !n(e);
	}
	if ("selectionActive" in e) {
		let { param: n, components: r } = e.selectionActive;
		return () => ao(t(n), r);
	}
	let { param: n, type: r, empty: i } = e;
	if (r === "categories") {
		let { field: r, location: a } = e.projections[0], o = xt(r, void 0, a);
		return (e) => qa(t(n), o(e), i);
	}
	if (r === "single") return (e) => {
		let r = t(n);
		return r.uniqueId == null ? i : r.uniqueId === e[y];
	};
	if (r === "multi") return (e) => {
		let r = t(n);
		return r.data.size === 0 ? i : r.data.has(e[y]);
	};
	let a = e.projections.map((e) => ({
		...e,
		read: xt(e.field, void 0, e.location),
		readSecondary: e.secondaryField ? xt(e.secondaryField) : void 0
	})), o = a.map(({ component: e }) => e);
	return (e) => {
		let r = t(n);
		if (!ao(r, o)) return i;
		for (let t of a) {
			let n = r.intervals[t.component], i = t.read(e), a = t.readSecondary?.(e);
			if ((t.fieldTarget || Zl(t.component)) && !Number.isFinite(i)) return !1;
			let [o, s] = n;
			if (o === s || !(a === void 0 ? o <= i && i < s : t.hitTest === "endpoints" ? o <= i && i < s || o <= a && a < s : t.hitTest === "encloses" ? o <= Math.min(i, a) && Math.max(i, a) <= s : o < Math.max(i, a) && Math.min(i, a) < s)) return !1;
		}
		return !0;
	};
}
function ao(e, t) {
	if (e.type === "interval") {
		let n = e.intervals, r = t ?? Object.keys(n);
		return r.length > 0 && r.every((e) => !!n[e]);
	}
	return Jl(e);
}
//#endregion
//#region ../core/src/encoder/accessor.js
function oo(e, t, n, r) {
	if (!e) throw Error("Cannot create an accessor without a channel.");
	function i(n) {
		let r = n;
		return r.fields ??= [], r.constant = r.fields.length === 0, r.channelDef = t, r.channel = e, r.sourceKey = lo(t), r.scaleChannel = ((wo(t) && t.resolutionChannel) ?? (Jo(e) && e)) || void 0, r.equals = (e) => e ? r === e || r.sourceKey !== void 0 && r.sourceKey === e.sourceKey : !1, r.asNumberAccessor = () => r, r;
	}
	function a(e) {
		if (Q(e)) {
			let t = i(n.createExpression(e));
			if (t.fields.length > 0) throw Error("Expression in DatumDef/ValueDef cannot access data fields: " + e.expr);
			return t;
		}
		{
			let t = e;
			return i(() => t);
		}
	}
	if (So(t)) try {
		let e = n?.getSpecLocation?.(t, ["field"]), a = xt(t.field, void 0, e), o = ("type" in t ? t.type : r) === "quantitative" ? so : void 0, s = i(o ? Object.assign((e) => o(a(e)), { fields: a.fields }) : a);
		return s.fieldBinding = {
			field: t.field,
			normalize: o,
			location: e
		}, s;
	} catch (e) {
		throw Error(`Invalid field definition: ${e.message}`, { cause: e });
	}
	if (ko(t)) return i(n.createExpression(t));
	if (Co(t)) return a(t.datum);
	if (xo(t)) return a(t.value);
	throw Error(`Invalid channel definition: "${e}": ${JSON.stringify(t)}! The channel definition must contain one of the following properties: "field", "datum", "value" or "expr".`);
}
function so(e) {
	return Number.isFinite(e) ? e : NaN;
}
function co(e) {
	return e.scaleChannel !== void 0;
}
function lo(e) {
	if (So(e)) return "field|" + e.field;
	if (ko(e)) return "expr|" + e.expr;
	if (Co(e)) return "constant|" + fo(e.datum);
	if (xo(e)) return "constant|" + fo(e.value);
	throw Error("Cannot derive an accessor source key from channel definition: " + JSON.stringify(e));
}
function uo(e, t) {
	let n = e.sourceKey ?? lo(e.channelDef);
	return `${t}|${e.scaleChannel}|${n}`;
}
function fo(e) {
	return Q(e) ? "expr:" + e.expr : e === void 0 ? "undefined" : JSON.stringify(e);
}
//#endregion
//#region ../core/src/encoder/encoder.js
function po(e, t, n, r = "intersects", i, a) {
	let o, s, c = Qa(e), l = () => (o ??= ro(e, t, n, r, i, a), o);
	return c.every((e) => n.findValue(e)) && l(), Object.defineProperty((e) => !c.some((e) => !n.findValue(e)) && (s ??= io(l(), (e) => n.findValue(e)), s(e)), "selection", { get: l });
}
function mo(e, t, n, r, i = "intersects", a, o) {
	let s = Ao(t) || jo(t) ? Array.isArray(t.condition) ? t.condition : [t.condition] : [], c = [...s, t], l = c.map((t, l) => {
		let u = s[l], d = oo(e, t, r, Lo(e) ? a?.(e) : void 0);
		if (Ko(e) && xo(t)) {
			let e = t.value;
			if (e !== null && !Q(e) && (typeof e != "string" || !C(e))) throw Fe(/* @__PURE__ */ Error("Invalid color: " + JSON.stringify(e)), r.getSpecLocation?.(t, ["value"]));
		}
		let f = u ? Pl(u) : void 0;
		return {
			accessor: d,
			predicate: f ? po(f, n, r, i, a, o) : du(l === c.length - 1)
		};
	});
	if (l.filter((e) => !e.accessor.constant).length > 1) throw Error("Only one accessor can be non-constant. Channel: " + e);
	return l;
}
function ho(e, t) {
	let n = {}, r = e.mark.selectionEncoding, i = (t) => e.getScaleResolution(t)?.getScale(), a = (t, n) => {
		let r = e.getScaleResolution(t);
		e.paramRuntime.operation("encoder scale", [r.getMappingRef()], () => r.getScale(), n);
	};
	for (let [o, s] of Object.entries(t)) {
		if (!s) continue;
		let t = o;
		go(t) || (n[t] = yo(mo(t, s, r, e.paramRuntime, e.mark.defaultHitTestMode, (t) => e.getScaleResolution(t)?.type, i), i, a));
	}
	return n;
}
function go(e) {
	return e === "key" || e === "search" || e === "tooltip" || e === "order";
}
function _o(e) {
	return e.branches.map((e) => e.accessor);
}
function vo(e) {
	return e.branches.find((e) => !e.accessor.constant)?.accessor;
}
function yo(e, t, n) {
	if (e.length === 1) {
		let r = bo(e[0].accessor, t, n);
		return Object.assign(r, { branches: e });
	}
	let r = e.map((e) => e.predicate), i = e.map((e) => bo(e.accessor, t, n)), a = Object.assign((e) => {
		for (let t = 0; t < i.length; t++) if (r[t](e)) return i[t](e);
	}, {
		constant: !1,
		branches: e,
		channelDef: e.at(-1).accessor.channelDef
	});
	return Object.defineProperty(a, "scale", {
		enumerable: !0,
		get: () => i.find((e) => e.scale)?.scale
	});
}
function bo(e, t, n) {
	let { channel: r, scaleChannel: i, channelDef: a } = e, o = e.scaleChannel ? t(i) : void 0;
	if (i && !o) throw Error(`Missing scale! "${r}": ${JSON.stringify(a)}`);
	let s = Object.assign(o ? (t) => o(e(t)) : (t) => e(t), {
		scale: o,
		constant: e.constant,
		branches: [{
			accessor: e,
			predicate: du(!0)
		}],
		channelDef: a
	});
	return o && n?.(i, (e) => {
		o = e, s.scale = e;
	}), s;
}
function xo(e) {
	return e && "value" in e;
}
function So(e) {
	return e && "field" in e;
}
function Co(e) {
	return e && "datum" in e;
}
function wo(e) {
	return So(e) || Co(e) || ko(e) || Oo(e);
}
function To(e) {
	if (jo(e)) {
		let t = e.condition;
		return (Array.isArray(t) ? t : [t]).find((e) => wo(e));
	}
	if (wo(e)) return e;
}
function Eo(e) {
	let t = e && To(e);
	return t != null && t.type != "quantitative" && t.scale !== null;
}
function Do(e, t) {
	let n = e.mark.encoding[t];
	if (Array.isArray(n)) throw Error("Not a channel def with scale!");
	{
		let e = To(n);
		if (e) return e;
	}
	throw Error("Not a channel def with scale!");
}
function Oo(e) {
	return e && "chrom" in e;
}
function ko(e) {
	return e && "expr" in e;
}
function Ao(e) {
	return (So(e) || Co(e)) && "condition" in e;
}
function jo(e) {
	return xo(e) && "condition" in e;
}
var Mo = ["x", "y"], No = ["x2", "y2"], Po = ["xOffset", "yOffset"], Fo = [...Mo, ...No];
function Io(e) {
	return Mo.includes(e);
}
function Lo(e) {
	return Fo.includes(e);
}
function Ro(e) {
	return Po.includes(e);
}
function zo(e) {
	return Go(e) == "x" ? "xOffset" : "yOffset";
}
function Bo(e, t, n) {
	return t ?? (n ? 0 : e);
}
var Vo = {
	x: "x2",
	y: "y2"
}, Ho = Object.fromEntries([
	...Object.entries(Vo),
	["xOffset", "x2Offset"],
	["yOffset", "y2Offset"]
].map((e) => [e[1], e[0]]));
function Uo(e) {
	return e in Ho;
}
function Wo(e) {
	let t = Vo[e];
	if (t) return t;
	throw Error(`${e} has no secondary channel!`);
}
function Go(e) {
	return Ho[e] ?? e;
}
function Ko(e) {
	return [
		"color",
		"fill",
		"stroke"
	].includes(Go(e));
}
function qo(e) {
	return ["shape", "direction"].includes(e);
}
function Jo(e) {
	return [
		"x",
		"y",
		"x2",
		"y2",
		"xOffset",
		"yOffset",
		"x2Offset",
		"y2Offset",
		"color",
		"fill",
		"stroke",
		"opacity",
		"fillOpacity",
		"strokeOpacity",
		"strokeWidth",
		"size",
		"shape",
		"direction",
		"angle",
		"dx",
		"dy"
	].includes(e);
}
function Yo(e) {
	switch (e) {
		case "shape": return [
			"circle",
			"square",
			"cross",
			"diamond",
			"triangle-up",
			"triangle-right",
			"triangle-down",
			"triangle-left",
			"tick-up",
			"tick-right",
			"tick-down",
			"tick-left",
			"x",
			"+"
		];
		case "direction": return [
			"forward",
			"reverse",
			"both"
		];
	}
}
function Xo(e) {
	if (!qo(e)) throw Error("Not a discrete channel: " + e);
	let t = new Map(Yo(e).map((e, t) => [e, t]));
	return (n) => {
		let r = t.get(n);
		if (r !== void 0) return r;
		throw Error(`Invalid value for "${e}" channel: ${n}`);
	};
}
//#endregion
//#region ../../node_modules/vega-expression/build/vega-expression.js
var Zo = "RawCode", Qo = "Literal", $o = "Property", es = "Identifier", ts = "ArrayExpression", ns = "BinaryExpression", rs = "CallExpression", is = "ConditionalExpression", as = "LogicalExpression", os = "MemberExpression", ss = "ObjectExpression", cs = "UnaryExpression";
function L(e) {
	this.type = e;
}
L.prototype.visit = function(e) {
	let t, n, r;
	if (e(this)) return 1;
	for (t = ls(this), n = 0, r = t.length; n < r; ++n) if (t[n].visit(e)) return 1;
};
function ls(e) {
	switch (e.type) {
		case ts: return e.elements;
		case ns:
		case as: return [e.left, e.right];
		case rs: return [e.callee].concat(e.arguments);
		case is: return [
			e.test,
			e.consequent,
			e.alternate
		];
		case os: return [e.object, e.property];
		case ss: return e.properties;
		case $o: return [e.key, e.value];
		case cs: return [e.argument];
		case es:
		case Qo:
		case Zo:
		default: return [];
	}
}
var R, z, B, V, H, us = 1, ds = 2, fs = 3, U = 4, ps = 5, ms = 6, W = 7, hs = 8, gs = 9;
R = {}, R[us] = "Boolean", R[ds] = "<end>", R[fs] = "Identifier", R[U] = "Keyword", R[ps] = "Null", R[ms] = "Numeric", R[W] = "Punctuator", R[hs] = "String", R[gs] = "RegularExpression";
var _s = "ArrayExpression", vs = "BinaryExpression", ys = "CallExpression", bs = "ConditionalExpression", xs = "Identifier", Ss = "Literal", Cs = "LogicalExpression", ws = "MemberExpression", Ts = "ObjectExpression", Es = "Property", Ds = "UnaryExpression", G = "Unexpected token %0", Os = "Unexpected number", ks = "Unexpected string", As = "Unexpected identifier", js = "Unexpected reserved word", Ms = "Unexpected end of input", Ns = "Invalid regular expression", Ps = "Invalid regular expression: missing /", Fs = "Octal literals are not allowed in strict mode.", Is = "Duplicate data property in object literal not allowed in strict mode", K = "ILLEGAL", Ls = "Disabled.", Rs = /* @__PURE__ */ RegExp("[\\xAA\\xB5\\xBA\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02C1\\u02C6-\\u02D1\\u02E0-\\u02E4\\u02EC\\u02EE\\u0370-\\u0374\\u0376\\u0377\\u037A-\\u037D\\u037F\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03F5\\u03F7-\\u0481\\u048A-\\u052F\\u0531-\\u0556\\u0559\\u0561-\\u0587\\u05D0-\\u05EA\\u05F0-\\u05F2\\u0620-\\u064A\\u066E\\u066F\\u0671-\\u06D3\\u06D5\\u06E5\\u06E6\\u06EE\\u06EF\\u06FA-\\u06FC\\u06FF\\u0710\\u0712-\\u072F\\u074D-\\u07A5\\u07B1\\u07CA-\\u07EA\\u07F4\\u07F5\\u07FA\\u0800-\\u0815\\u081A\\u0824\\u0828\\u0840-\\u0858\\u08A0-\\u08B2\\u0904-\\u0939\\u093D\\u0950\\u0958-\\u0961\\u0971-\\u0980\\u0985-\\u098C\\u098F\\u0990\\u0993-\\u09A8\\u09AA-\\u09B0\\u09B2\\u09B6-\\u09B9\\u09BD\\u09CE\\u09DC\\u09DD\\u09DF-\\u09E1\\u09F0\\u09F1\\u0A05-\\u0A0A\\u0A0F\\u0A10\\u0A13-\\u0A28\\u0A2A-\\u0A30\\u0A32\\u0A33\\u0A35\\u0A36\\u0A38\\u0A39\\u0A59-\\u0A5C\\u0A5E\\u0A72-\\u0A74\\u0A85-\\u0A8D\\u0A8F-\\u0A91\\u0A93-\\u0AA8\\u0AAA-\\u0AB0\\u0AB2\\u0AB3\\u0AB5-\\u0AB9\\u0ABD\\u0AD0\\u0AE0\\u0AE1\\u0B05-\\u0B0C\\u0B0F\\u0B10\\u0B13-\\u0B28\\u0B2A-\\u0B30\\u0B32\\u0B33\\u0B35-\\u0B39\\u0B3D\\u0B5C\\u0B5D\\u0B5F-\\u0B61\\u0B71\\u0B83\\u0B85-\\u0B8A\\u0B8E-\\u0B90\\u0B92-\\u0B95\\u0B99\\u0B9A\\u0B9C\\u0B9E\\u0B9F\\u0BA3\\u0BA4\\u0BA8-\\u0BAA\\u0BAE-\\u0BB9\\u0BD0\\u0C05-\\u0C0C\\u0C0E-\\u0C10\\u0C12-\\u0C28\\u0C2A-\\u0C39\\u0C3D\\u0C58\\u0C59\\u0C60\\u0C61\\u0C85-\\u0C8C\\u0C8E-\\u0C90\\u0C92-\\u0CA8\\u0CAA-\\u0CB3\\u0CB5-\\u0CB9\\u0CBD\\u0CDE\\u0CE0\\u0CE1\\u0CF1\\u0CF2\\u0D05-\\u0D0C\\u0D0E-\\u0D10\\u0D12-\\u0D3A\\u0D3D\\u0D4E\\u0D60\\u0D61\\u0D7A-\\u0D7F\\u0D85-\\u0D96\\u0D9A-\\u0DB1\\u0DB3-\\u0DBB\\u0DBD\\u0DC0-\\u0DC6\\u0E01-\\u0E30\\u0E32\\u0E33\\u0E40-\\u0E46\\u0E81\\u0E82\\u0E84\\u0E87\\u0E88\\u0E8A\\u0E8D\\u0E94-\\u0E97\\u0E99-\\u0E9F\\u0EA1-\\u0EA3\\u0EA5\\u0EA7\\u0EAA\\u0EAB\\u0EAD-\\u0EB0\\u0EB2\\u0EB3\\u0EBD\\u0EC0-\\u0EC4\\u0EC6\\u0EDC-\\u0EDF\\u0F00\\u0F40-\\u0F47\\u0F49-\\u0F6C\\u0F88-\\u0F8C\\u1000-\\u102A\\u103F\\u1050-\\u1055\\u105A-\\u105D\\u1061\\u1065\\u1066\\u106E-\\u1070\\u1075-\\u1081\\u108E\\u10A0-\\u10C5\\u10C7\\u10CD\\u10D0-\\u10FA\\u10FC-\\u1248\\u124A-\\u124D\\u1250-\\u1256\\u1258\\u125A-\\u125D\\u1260-\\u1288\\u128A-\\u128D\\u1290-\\u12B0\\u12B2-\\u12B5\\u12B8-\\u12BE\\u12C0\\u12C2-\\u12C5\\u12C8-\\u12D6\\u12D8-\\u1310\\u1312-\\u1315\\u1318-\\u135A\\u1380-\\u138F\\u13A0-\\u13F4\\u1401-\\u166C\\u166F-\\u167F\\u1681-\\u169A\\u16A0-\\u16EA\\u16EE-\\u16F8\\u1700-\\u170C\\u170E-\\u1711\\u1720-\\u1731\\u1740-\\u1751\\u1760-\\u176C\\u176E-\\u1770\\u1780-\\u17B3\\u17D7\\u17DC\\u1820-\\u1877\\u1880-\\u18A8\\u18AA\\u18B0-\\u18F5\\u1900-\\u191E\\u1950-\\u196D\\u1970-\\u1974\\u1980-\\u19AB\\u19C1-\\u19C7\\u1A00-\\u1A16\\u1A20-\\u1A54\\u1AA7\\u1B05-\\u1B33\\u1B45-\\u1B4B\\u1B83-\\u1BA0\\u1BAE\\u1BAF\\u1BBA-\\u1BE5\\u1C00-\\u1C23\\u1C4D-\\u1C4F\\u1C5A-\\u1C7D\\u1CE9-\\u1CEC\\u1CEE-\\u1CF1\\u1CF5\\u1CF6\\u1D00-\\u1DBF\\u1E00-\\u1F15\\u1F18-\\u1F1D\\u1F20-\\u1F45\\u1F48-\\u1F4D\\u1F50-\\u1F57\\u1F59\\u1F5B\\u1F5D\\u1F5F-\\u1F7D\\u1F80-\\u1FB4\\u1FB6-\\u1FBC\\u1FBE\\u1FC2-\\u1FC4\\u1FC6-\\u1FCC\\u1FD0-\\u1FD3\\u1FD6-\\u1FDB\\u1FE0-\\u1FEC\\u1FF2-\\u1FF4\\u1FF6-\\u1FFC\\u2071\\u207F\\u2090-\\u209C\\u2102\\u2107\\u210A-\\u2113\\u2115\\u2119-\\u211D\\u2124\\u2126\\u2128\\u212A-\\u212D\\u212F-\\u2139\\u213C-\\u213F\\u2145-\\u2149\\u214E\\u2160-\\u2188\\u2C00-\\u2C2E\\u2C30-\\u2C5E\\u2C60-\\u2CE4\\u2CEB-\\u2CEE\\u2CF2\\u2CF3\\u2D00-\\u2D25\\u2D27\\u2D2D\\u2D30-\\u2D67\\u2D6F\\u2D80-\\u2D96\\u2DA0-\\u2DA6\\u2DA8-\\u2DAE\\u2DB0-\\u2DB6\\u2DB8-\\u2DBE\\u2DC0-\\u2DC6\\u2DC8-\\u2DCE\\u2DD0-\\u2DD6\\u2DD8-\\u2DDE\\u2E2F\\u3005-\\u3007\\u3021-\\u3029\\u3031-\\u3035\\u3038-\\u303C\\u3041-\\u3096\\u309D-\\u309F\\u30A1-\\u30FA\\u30FC-\\u30FF\\u3105-\\u312D\\u3131-\\u318E\\u31A0-\\u31BA\\u31F0-\\u31FF\\u3400-\\u4DB5\\u4E00-\\u9FCC\\uA000-\\uA48C\\uA4D0-\\uA4FD\\uA500-\\uA60C\\uA610-\\uA61F\\uA62A\\uA62B\\uA640-\\uA66E\\uA67F-\\uA69D\\uA6A0-\\uA6EF\\uA717-\\uA71F\\uA722-\\uA788\\uA78B-\\uA78E\\uA790-\\uA7AD\\uA7B0\\uA7B1\\uA7F7-\\uA801\\uA803-\\uA805\\uA807-\\uA80A\\uA80C-\\uA822\\uA840-\\uA873\\uA882-\\uA8B3\\uA8F2-\\uA8F7\\uA8FB\\uA90A-\\uA925\\uA930-\\uA946\\uA960-\\uA97C\\uA984-\\uA9B2\\uA9CF\\uA9E0-\\uA9E4\\uA9E6-\\uA9EF\\uA9FA-\\uA9FE\\uAA00-\\uAA28\\uAA40-\\uAA42\\uAA44-\\uAA4B\\uAA60-\\uAA76\\uAA7A\\uAA7E-\\uAAAF\\uAAB1\\uAAB5\\uAAB6\\uAAB9-\\uAABD\\uAAC0\\uAAC2\\uAADB-\\uAADD\\uAAE0-\\uAAEA\\uAAF2-\\uAAF4\\uAB01-\\uAB06\\uAB09-\\uAB0E\\uAB11-\\uAB16\\uAB20-\\uAB26\\uAB28-\\uAB2E\\uAB30-\\uAB5A\\uAB5C-\\uAB5F\\uAB64\\uAB65\\uABC0-\\uABE2\\uAC00-\\uD7A3\\uD7B0-\\uD7C6\\uD7CB-\\uD7FB\\uF900-\\uFA6D\\uFA70-\\uFAD9\\uFB00-\\uFB06\\uFB13-\\uFB17\\uFB1D\\uFB1F-\\uFB28\\uFB2A-\\uFB36\\uFB38-\\uFB3C\\uFB3E\\uFB40\\uFB41\\uFB43\\uFB44\\uFB46-\\uFBB1\\uFBD3-\\uFD3D\\uFD50-\\uFD8F\\uFD92-\\uFDC7\\uFDF0-\\uFDFB\\uFE70-\\uFE74\\uFE76-\\uFEFC\\uFF21-\\uFF3A\\uFF41-\\uFF5A\\uFF66-\\uFFBE\\uFFC2-\\uFFC7\\uFFCA-\\uFFCF\\uFFD2-\\uFFD7\\uFFDA-\\uFFDC]"), zs = /* @__PURE__ */ RegExp("[\\xAA\\xB5\\xBA\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02C1\\u02C6-\\u02D1\\u02E0-\\u02E4\\u02EC\\u02EE\\u0300-\\u0374\\u0376\\u0377\\u037A-\\u037D\\u037F\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03F5\\u03F7-\\u0481\\u0483-\\u0487\\u048A-\\u052F\\u0531-\\u0556\\u0559\\u0561-\\u0587\\u0591-\\u05BD\\u05BF\\u05C1\\u05C2\\u05C4\\u05C5\\u05C7\\u05D0-\\u05EA\\u05F0-\\u05F2\\u0610-\\u061A\\u0620-\\u0669\\u066E-\\u06D3\\u06D5-\\u06DC\\u06DF-\\u06E8\\u06EA-\\u06FC\\u06FF\\u0710-\\u074A\\u074D-\\u07B1\\u07C0-\\u07F5\\u07FA\\u0800-\\u082D\\u0840-\\u085B\\u08A0-\\u08B2\\u08E4-\\u0963\\u0966-\\u096F\\u0971-\\u0983\\u0985-\\u098C\\u098F\\u0990\\u0993-\\u09A8\\u09AA-\\u09B0\\u09B2\\u09B6-\\u09B9\\u09BC-\\u09C4\\u09C7\\u09C8\\u09CB-\\u09CE\\u09D7\\u09DC\\u09DD\\u09DF-\\u09E3\\u09E6-\\u09F1\\u0A01-\\u0A03\\u0A05-\\u0A0A\\u0A0F\\u0A10\\u0A13-\\u0A28\\u0A2A-\\u0A30\\u0A32\\u0A33\\u0A35\\u0A36\\u0A38\\u0A39\\u0A3C\\u0A3E-\\u0A42\\u0A47\\u0A48\\u0A4B-\\u0A4D\\u0A51\\u0A59-\\u0A5C\\u0A5E\\u0A66-\\u0A75\\u0A81-\\u0A83\\u0A85-\\u0A8D\\u0A8F-\\u0A91\\u0A93-\\u0AA8\\u0AAA-\\u0AB0\\u0AB2\\u0AB3\\u0AB5-\\u0AB9\\u0ABC-\\u0AC5\\u0AC7-\\u0AC9\\u0ACB-\\u0ACD\\u0AD0\\u0AE0-\\u0AE3\\u0AE6-\\u0AEF\\u0B01-\\u0B03\\u0B05-\\u0B0C\\u0B0F\\u0B10\\u0B13-\\u0B28\\u0B2A-\\u0B30\\u0B32\\u0B33\\u0B35-\\u0B39\\u0B3C-\\u0B44\\u0B47\\u0B48\\u0B4B-\\u0B4D\\u0B56\\u0B57\\u0B5C\\u0B5D\\u0B5F-\\u0B63\\u0B66-\\u0B6F\\u0B71\\u0B82\\u0B83\\u0B85-\\u0B8A\\u0B8E-\\u0B90\\u0B92-\\u0B95\\u0B99\\u0B9A\\u0B9C\\u0B9E\\u0B9F\\u0BA3\\u0BA4\\u0BA8-\\u0BAA\\u0BAE-\\u0BB9\\u0BBE-\\u0BC2\\u0BC6-\\u0BC8\\u0BCA-\\u0BCD\\u0BD0\\u0BD7\\u0BE6-\\u0BEF\\u0C00-\\u0C03\\u0C05-\\u0C0C\\u0C0E-\\u0C10\\u0C12-\\u0C28\\u0C2A-\\u0C39\\u0C3D-\\u0C44\\u0C46-\\u0C48\\u0C4A-\\u0C4D\\u0C55\\u0C56\\u0C58\\u0C59\\u0C60-\\u0C63\\u0C66-\\u0C6F\\u0C81-\\u0C83\\u0C85-\\u0C8C\\u0C8E-\\u0C90\\u0C92-\\u0CA8\\u0CAA-\\u0CB3\\u0CB5-\\u0CB9\\u0CBC-\\u0CC4\\u0CC6-\\u0CC8\\u0CCA-\\u0CCD\\u0CD5\\u0CD6\\u0CDE\\u0CE0-\\u0CE3\\u0CE6-\\u0CEF\\u0CF1\\u0CF2\\u0D01-\\u0D03\\u0D05-\\u0D0C\\u0D0E-\\u0D10\\u0D12-\\u0D3A\\u0D3D-\\u0D44\\u0D46-\\u0D48\\u0D4A-\\u0D4E\\u0D57\\u0D60-\\u0D63\\u0D66-\\u0D6F\\u0D7A-\\u0D7F\\u0D82\\u0D83\\u0D85-\\u0D96\\u0D9A-\\u0DB1\\u0DB3-\\u0DBB\\u0DBD\\u0DC0-\\u0DC6\\u0DCA\\u0DCF-\\u0DD4\\u0DD6\\u0DD8-\\u0DDF\\u0DE6-\\u0DEF\\u0DF2\\u0DF3\\u0E01-\\u0E3A\\u0E40-\\u0E4E\\u0E50-\\u0E59\\u0E81\\u0E82\\u0E84\\u0E87\\u0E88\\u0E8A\\u0E8D\\u0E94-\\u0E97\\u0E99-\\u0E9F\\u0EA1-\\u0EA3\\u0EA5\\u0EA7\\u0EAA\\u0EAB\\u0EAD-\\u0EB9\\u0EBB-\\u0EBD\\u0EC0-\\u0EC4\\u0EC6\\u0EC8-\\u0ECD\\u0ED0-\\u0ED9\\u0EDC-\\u0EDF\\u0F00\\u0F18\\u0F19\\u0F20-\\u0F29\\u0F35\\u0F37\\u0F39\\u0F3E-\\u0F47\\u0F49-\\u0F6C\\u0F71-\\u0F84\\u0F86-\\u0F97\\u0F99-\\u0FBC\\u0FC6\\u1000-\\u1049\\u1050-\\u109D\\u10A0-\\u10C5\\u10C7\\u10CD\\u10D0-\\u10FA\\u10FC-\\u1248\\u124A-\\u124D\\u1250-\\u1256\\u1258\\u125A-\\u125D\\u1260-\\u1288\\u128A-\\u128D\\u1290-\\u12B0\\u12B2-\\u12B5\\u12B8-\\u12BE\\u12C0\\u12C2-\\u12C5\\u12C8-\\u12D6\\u12D8-\\u1310\\u1312-\\u1315\\u1318-\\u135A\\u135D-\\u135F\\u1380-\\u138F\\u13A0-\\u13F4\\u1401-\\u166C\\u166F-\\u167F\\u1681-\\u169A\\u16A0-\\u16EA\\u16EE-\\u16F8\\u1700-\\u170C\\u170E-\\u1714\\u1720-\\u1734\\u1740-\\u1753\\u1760-\\u176C\\u176E-\\u1770\\u1772\\u1773\\u1780-\\u17D3\\u17D7\\u17DC\\u17DD\\u17E0-\\u17E9\\u180B-\\u180D\\u1810-\\u1819\\u1820-\\u1877\\u1880-\\u18AA\\u18B0-\\u18F5\\u1900-\\u191E\\u1920-\\u192B\\u1930-\\u193B\\u1946-\\u196D\\u1970-\\u1974\\u1980-\\u19AB\\u19B0-\\u19C9\\u19D0-\\u19D9\\u1A00-\\u1A1B\\u1A20-\\u1A5E\\u1A60-\\u1A7C\\u1A7F-\\u1A89\\u1A90-\\u1A99\\u1AA7\\u1AB0-\\u1ABD\\u1B00-\\u1B4B\\u1B50-\\u1B59\\u1B6B-\\u1B73\\u1B80-\\u1BF3\\u1C00-\\u1C37\\u1C40-\\u1C49\\u1C4D-\\u1C7D\\u1CD0-\\u1CD2\\u1CD4-\\u1CF6\\u1CF8\\u1CF9\\u1D00-\\u1DF5\\u1DFC-\\u1F15\\u1F18-\\u1F1D\\u1F20-\\u1F45\\u1F48-\\u1F4D\\u1F50-\\u1F57\\u1F59\\u1F5B\\u1F5D\\u1F5F-\\u1F7D\\u1F80-\\u1FB4\\u1FB6-\\u1FBC\\u1FBE\\u1FC2-\\u1FC4\\u1FC6-\\u1FCC\\u1FD0-\\u1FD3\\u1FD6-\\u1FDB\\u1FE0-\\u1FEC\\u1FF2-\\u1FF4\\u1FF6-\\u1FFC\\u200C\\u200D\\u203F\\u2040\\u2054\\u2071\\u207F\\u2090-\\u209C\\u20D0-\\u20DC\\u20E1\\u20E5-\\u20F0\\u2102\\u2107\\u210A-\\u2113\\u2115\\u2119-\\u211D\\u2124\\u2126\\u2128\\u212A-\\u212D\\u212F-\\u2139\\u213C-\\u213F\\u2145-\\u2149\\u214E\\u2160-\\u2188\\u2C00-\\u2C2E\\u2C30-\\u2C5E\\u2C60-\\u2CE4\\u2CEB-\\u2CF3\\u2D00-\\u2D25\\u2D27\\u2D2D\\u2D30-\\u2D67\\u2D6F\\u2D7F-\\u2D96\\u2DA0-\\u2DA6\\u2DA8-\\u2DAE\\u2DB0-\\u2DB6\\u2DB8-\\u2DBE\\u2DC0-\\u2DC6\\u2DC8-\\u2DCE\\u2DD0-\\u2DD6\\u2DD8-\\u2DDE\\u2DE0-\\u2DFF\\u2E2F\\u3005-\\u3007\\u3021-\\u302F\\u3031-\\u3035\\u3038-\\u303C\\u3041-\\u3096\\u3099\\u309A\\u309D-\\u309F\\u30A1-\\u30FA\\u30FC-\\u30FF\\u3105-\\u312D\\u3131-\\u318E\\u31A0-\\u31BA\\u31F0-\\u31FF\\u3400-\\u4DB5\\u4E00-\\u9FCC\\uA000-\\uA48C\\uA4D0-\\uA4FD\\uA500-\\uA60C\\uA610-\\uA62B\\uA640-\\uA66F\\uA674-\\uA67D\\uA67F-\\uA69D\\uA69F-\\uA6F1\\uA717-\\uA71F\\uA722-\\uA788\\uA78B-\\uA78E\\uA790-\\uA7AD\\uA7B0\\uA7B1\\uA7F7-\\uA827\\uA840-\\uA873\\uA880-\\uA8C4\\uA8D0-\\uA8D9\\uA8E0-\\uA8F7\\uA8FB\\uA900-\\uA92D\\uA930-\\uA953\\uA960-\\uA97C\\uA980-\\uA9C0\\uA9CF-\\uA9D9\\uA9E0-\\uA9FE\\uAA00-\\uAA36\\uAA40-\\uAA4D\\uAA50-\\uAA59\\uAA60-\\uAA76\\uAA7A-\\uAAC2\\uAADB-\\uAADD\\uAAE0-\\uAAEF\\uAAF2-\\uAAF6\\uAB01-\\uAB06\\uAB09-\\uAB0E\\uAB11-\\uAB16\\uAB20-\\uAB26\\uAB28-\\uAB2E\\uAB30-\\uAB5A\\uAB5C-\\uAB5F\\uAB64\\uAB65\\uABC0-\\uABEA\\uABEC\\uABED\\uABF0-\\uABF9\\uAC00-\\uD7A3\\uD7B0-\\uD7C6\\uD7CB-\\uD7FB\\uF900-\\uFA6D\\uFA70-\\uFAD9\\uFB00-\\uFB06\\uFB13-\\uFB17\\uFB1D-\\uFB28\\uFB2A-\\uFB36\\uFB38-\\uFB3C\\uFB3E\\uFB40\\uFB41\\uFB43\\uFB44\\uFB46-\\uFBB1\\uFBD3-\\uFD3D\\uFD50-\\uFD8F\\uFD92-\\uFDC7\\uFDF0-\\uFDFB\\uFE00-\\uFE0F\\uFE20-\\uFE2D\\uFE33\\uFE34\\uFE4D-\\uFE4F\\uFE70-\\uFE74\\uFE76-\\uFEFC\\uFF10-\\uFF19\\uFF21-\\uFF3A\\uFF3F\\uFF41-\\uFF5A\\uFF66-\\uFFBE\\uFFC2-\\uFFC7\\uFFCA-\\uFFCF\\uFFD2-\\uFFD7\\uFFDA-\\uFFDC]");
function Bs(e, t) {
	/* istanbul ignore next */
	if (!e) throw Error("ASSERT: " + t);
}
function q(e) {
	return e >= 48 && e <= 57;
}
function Vs(e) {
	return "0123456789abcdefABCDEF".includes(e);
}
function Hs(e) {
	return "01234567".includes(e);
}
function Us(e) {
	return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e >= 5760 && [
		5760,
		6158,
		8192,
		8193,
		8194,
		8195,
		8196,
		8197,
		8198,
		8199,
		8200,
		8201,
		8202,
		8239,
		8287,
		12288,
		65279
	].includes(e);
}
function Ws(e) {
	return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function Gs(e) {
	return e === 36 || e === 95 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 92 || e >= 128 && Rs.test(String.fromCharCode(e));
}
function Ks(e) {
	return e === 36 || e === 95 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 92 || e >= 128 && zs.test(String.fromCharCode(e));
}
var qs = {
	if: 1,
	in: 1,
	do: 1,
	var: 1,
	for: 1,
	new: 1,
	try: 1,
	let: 1,
	this: 1,
	else: 1,
	case: 1,
	void: 1,
	with: 1,
	enum: 1,
	while: 1,
	break: 1,
	catch: 1,
	throw: 1,
	const: 1,
	yield: 1,
	class: 1,
	super: 1,
	return: 1,
	typeof: 1,
	delete: 1,
	switch: 1,
	export: 1,
	import: 1,
	public: 1,
	static: 1,
	default: 1,
	finally: 1,
	extends: 1,
	package: 1,
	private: 1,
	function: 1,
	continue: 1,
	debugger: 1,
	interface: 1,
	protected: 1,
	instanceof: 1,
	implements: 1
};
function Js() {
	for (; B < V;) {
		let e = z.charCodeAt(B);
		if (Us(e) || Ws(e)) ++B;
		else break;
	}
}
function Ys(e) {
	var t, n, r, i = 0;
	for (n = e === "u" ? 4 : 2, t = 0; t < n; ++t) B < V && Vs(z[B]) ? (r = z[B++], i = i * 16 + "0123456789abcdef".indexOf(r.toLowerCase())) : Y({}, G, K);
	return String.fromCharCode(i);
}
function Xs() {
	var e = z[B], t = 0, n, r;
	for (e === "}" && Y({}, G, K); B < V && (e = z[B++], Vs(e));) t = t * 16 + "0123456789abcdef".indexOf(e.toLowerCase());
	return (t > 1114111 || e !== "}") && Y({}, G, K), t <= 65535 ? String.fromCharCode(t) : (n = (t - 65536 >> 10) + 55296, r = (t - 65536 & 1023) + 56320, String.fromCharCode(n, r));
}
function Zs() {
	var e = z.charCodeAt(B++), t = String.fromCharCode(e);
	for (e === 92 && (z.charCodeAt(B) !== 117 && Y({}, G, K), ++B, e = Ys("u"), (!e || e === "\\" || !Gs(e.charCodeAt(0))) && Y({}, G, K), t = e); B < V && (e = z.charCodeAt(B), Ks(e));) ++B, t += String.fromCharCode(e), e === 92 && (t = t.substr(0, t.length - 1), z.charCodeAt(B) !== 117 && Y({}, G, K), ++B, e = Ys("u"), (!e || e === "\\" || !Ks(e.charCodeAt(0))) && Y({}, G, K), t += e);
	return t;
}
function Qs() {
	for (var e = B++, t; B < V;) {
		if (t = z.charCodeAt(B), t === 92) return B = e, Zs();
		if (Ks(t)) ++B;
		else break;
	}
	return z.slice(e, B);
}
function $s() {
	var e = B, t = z.charCodeAt(B) === 92 ? Zs() : Qs();
	return {
		type: t.length === 1 ? fs : qs.hasOwnProperty(t) ? U : t === "null" ? ps : t === "true" || t === "false" ? us : fs,
		value: t,
		start: e,
		end: B
	};
}
function ec() {
	var e = B, t = z.charCodeAt(B), n, r = z[B], i, a, o;
	switch (t) {
		case 46:
		case 40:
		case 41:
		case 59:
		case 44:
		case 123:
		case 125:
		case 91:
		case 93:
		case 58:
		case 63:
		case 126: return ++B, {
			type: W,
			value: String.fromCharCode(t),
			start: e,
			end: B
		};
		default: if (n = z.charCodeAt(B + 1), n === 61) switch (t) {
			case 43:
			case 45:
			case 47:
			case 60:
			case 62:
			case 94:
			case 124:
			case 37:
			case 38:
			case 42: return B += 2, {
				type: W,
				value: String.fromCharCode(t) + String.fromCharCode(n),
				start: e,
				end: B
			};
			case 33:
			case 61: return B += 2, z.charCodeAt(B) === 61 && ++B, {
				type: W,
				value: z.slice(e, B),
				start: e,
				end: B
			};
		}
	}
	if (o = z.substr(B, 4), o === ">>>=") return B += 4, {
		type: W,
		value: o,
		start: e,
		end: B
	};
	if (a = o.substr(0, 3), a === ">>>" || a === "<<=" || a === ">>=") return B += 3, {
		type: W,
		value: a,
		start: e,
		end: B
	};
	if (i = a.substr(0, 2), r === i[1] && "+-<>&|".includes(r) || i === "=>") return B += 2, {
		type: W,
		value: i,
		start: e,
		end: B
	};
	if (i === "//" && Y({}, G, K), "<>=!+-*%&|^/".includes(r)) return ++B, {
		type: W,
		value: r,
		start: e,
		end: B
	};
	Y({}, G, K);
}
function tc(e) {
	let t = "";
	for (; B < V && Vs(z[B]);) t += z[B++];
	return t.length === 0 && Y({}, G, K), Gs(z.charCodeAt(B)) && Y({}, G, K), {
		type: ms,
		value: parseInt("0x" + t, 16),
		start: e,
		end: B
	};
}
function nc(e) {
	let t = "0" + z[B++];
	for (; B < V && Hs(z[B]);) t += z[B++];
	return (Gs(z.charCodeAt(B)) || q(z.charCodeAt(B))) && Y({}, G, K), {
		type: ms,
		value: parseInt(t, 8),
		octal: !0,
		start: e,
		end: B
	};
}
function rc() {
	var e, t, n = z[B];
	if (Bs(q(n.charCodeAt(0)) || n === ".", "Numeric literal must start with a decimal digit or a decimal point"), t = B, e = "", n !== ".") {
		if (e = z[B++], n = z[B], e === "0") {
			if (n === "x" || n === "X") return ++B, tc(t);
			if (Hs(n)) return nc(t);
			n && q(n.charCodeAt(0)) && Y({}, G, K);
		}
		for (; q(z.charCodeAt(B));) e += z[B++];
		n = z[B];
	}
	if (n === ".") {
		for (e += z[B++]; q(z.charCodeAt(B));) e += z[B++];
		n = z[B];
	}
	if (n === "e" || n === "E") {
		if (e += z[B++], n = z[B], (n === "+" || n === "-") && (e += z[B++]), q(z.charCodeAt(B))) for (; q(z.charCodeAt(B));) e += z[B++];
		else Y({}, G, K);
	}
	return Gs(z.charCodeAt(B)) && Y({}, G, K), {
		type: ms,
		value: parseFloat(e),
		start: t,
		end: B
	};
}
function ic() {
	var e = "", t, n, r, i, a = !1;
	for (t = z[B], Bs(t === "'" || t === "\"", "String literal must starts with a quote"), n = B, ++B; B < V;) {
		if (r = z[B++], r === t) {
			t = "";
			break;
		}
		if (r === "\\") {
			if (r = z[B++], !r || !Ws(r.charCodeAt(0))) switch (r) {
				case "u":
				case "x":
					z[B] === "{" ? (++B, e += Xs()) : e += Ys(r);
					break;
				case "n":
					e += "\n";
					break;
				case "r":
					e += "\r";
					break;
				case "t":
					e += "	";
					break;
				case "b":
					e += "\b";
					break;
				case "f":
					e += "\f";
					break;
				case "v":
					e += "\v";
					break;
				default: Hs(r) ? (i = "01234567".indexOf(r), i !== 0 && (a = !0), B < V && Hs(z[B]) && (a = !0, i = i * 8 + "01234567".indexOf(z[B++]), "0123".includes(r) && B < V && Hs(z[B]) && (i = i * 8 + "01234567".indexOf(z[B++]))), e += String.fromCharCode(i)) : e += r;
			}
			else r === "\r" && z[B] === "\n" && ++B;
		} else if (Ws(r.charCodeAt(0))) break;
		else e += r;
	}
	return t !== "" && Y({}, G, K), {
		type: hs,
		value: e,
		octal: a,
		start: n,
		end: B
	};
}
function ac(e, t) {
	let n = e;
	t.includes("u") && (n = n.replace(/\\u\{([0-9a-fA-F]+)\}/g, (e, t) => {
		if (parseInt(t, 16) <= 1114111) return "x";
		Y({}, Ns);
	}).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "x"));
	try {
		new RegExp(n);
	} catch {
		Y({}, Ns);
	}
	try {
		return new RegExp(e, t);
	} catch {
		return null;
	}
}
function oc() {
	var e = z[B], t, n, r, i;
	for (Bs(e === "/", "Regular expression literal must start with a slash"), t = z[B++], n = !1, r = !1; B < V;) if (e = z[B++], t += e, e === "\\") e = z[B++], Ws(e.charCodeAt(0)) && Y({}, Ps), t += e;
	else if (Ws(e.charCodeAt(0))) Y({}, Ps);
	else if (n) e === "]" && (n = !1);
	else if (e === "/") {
		r = !0;
		break;
	} else e === "[" && (n = !0);
	return r || Y({}, Ps), i = t.substr(1, t.length - 2), {
		value: i,
		literal: t
	};
}
function sc() {
	for (var e, t = "", n = ""; B < V && (e = z[B], Ks(e.charCodeAt(0)));) ++B, e === "\\" && B < V ? Y({}, G, K) : (n += e, t += e);
	return n.search(/[^gimuy]/g) >= 0 && Y({}, Ns, n), {
		value: n,
		literal: t
	};
}
function cc() {
	var e, t, n, r;
	return H = null, Js(), e = B, t = oc(), n = sc(), r = ac(t.value, n.value), {
		literal: t.literal + n.literal,
		value: r,
		regex: {
			pattern: t.value,
			flags: n.value
		},
		start: e,
		end: B
	};
}
function lc(e) {
	return e.type === fs || e.type === U || e.type === us || e.type === ps;
}
function uc() {
	if (Js(), B >= V) return {
		type: ds,
		start: B,
		end: B
	};
	let e = z.charCodeAt(B);
	return Gs(e) ? $s() : e === 40 || e === 41 || e === 59 ? ec() : e === 39 || e === 34 ? ic() : e === 46 ? q(z.charCodeAt(B + 1)) ? rc() : ec() : q(e) ? rc() : ec();
}
function J() {
	let e = H;
	return B = e.end, H = uc(), B = e.end, e;
}
function dc() {
	let e = B;
	H = uc(), B = e;
}
function fc(e) {
	let t = new L(_s);
	return t.elements = e, t;
}
function pc(e, t, n) {
	let r = new L(e === "||" || e === "&&" ? Cs : vs);
	return r.operator = e, r.left = t, r.right = n, r;
}
function mc(e, t) {
	let n = new L(ys);
	return n.callee = e, n.arguments = t, n;
}
function hc(e, t, n) {
	let r = new L(bs);
	return r.test = e, r.consequent = t, r.alternate = n, r;
}
function gc(e) {
	let t = new L(xs);
	return t.name = e, t;
}
function _c(e) {
	let t = new L(Ss);
	return t.value = e.value, t.raw = z.slice(e.start, e.end), e.regex && (t.raw === "//" && (t.raw = "/(?:)/"), t.regex = e.regex), t;
}
function vc(e, t, n) {
	let r = new L(ws);
	return r.computed = e === "[", r.object = t, r.property = n, r.computed || (n.member = !0), r;
}
function yc(e) {
	let t = new L(Ts);
	return t.properties = e, t;
}
function bc(e, t, n) {
	let r = new L(Es);
	return r.key = t, r.value = n, r.kind = e, r;
}
function xc(e, t) {
	let n = new L(Ds);
	return n.operator = e, n.argument = t, n.prefix = !0, n;
}
function Y(e, t) {
	var n, r = Array.prototype.slice.call(arguments, 2), i = t.replace(/%(\d)/g, (e, t) => (Bs(t < r.length, "Message reference must be in range"), r[t]));
	throw n = Error(i), n.index = B, n.description = i, n;
}
function Sc(e) {
	e.type === ds && Y(e, Ms), e.type === ms && Y(e, Os), e.type === hs && Y(e, ks), e.type === fs && Y(e, As), e.type === U && Y(e, js), Y(e, G, e.value);
}
function X(e) {
	let t = J();
	(t.type !== W || t.value !== e) && Sc(t);
}
function Z(e) {
	return H.type === W && H.value === e;
}
function Cc(e) {
	return H.type === U && H.value === e;
}
function wc() {
	let e = [];
	for (B = H.start, X("["); !Z("]");) Z(",") ? (J(), e.push(null)) : (e.push(Bc()), Z("]") || X(","));
	return J(), fc(e);
}
function Tc() {
	B = H.start;
	let e = J();
	return e.type === hs || e.type === ms ? (e.octal && Y(e, Fs), _c(e)) : gc(e.value);
}
function Ec() {
	var e, t, n, r;
	if (B = H.start, e = H, e.type === fs) return n = Tc(), X(":"), r = Bc(), bc("init", n, r);
	if (e.type === ds || e.type === W) Sc(e);
	else return t = Tc(), X(":"), r = Bc(), bc("init", t, r);
}
function Dc() {
	var e = [], t, n, r, i = {}, a = String;
	for (B = H.start, X("{"); !Z("}");) t = Ec(), n = t.key.type === xs ? t.key.name : a(t.key.value), r = "$" + n, Object.prototype.hasOwnProperty.call(i, r) ? Y({}, Is) : i[r] = !0, e.push(t), Z("}") || X(",");
	return X("}"), yc(e);
}
function Oc() {
	X("(");
	let e = Vc();
	return X(")"), e;
}
var kc = { if: 1 };
function Ac() {
	var e, t, n;
	if (Z("(")) return Oc();
	if (Z("[")) return wc();
	if (Z("{")) return Dc();
	if (e = H.type, B = H.start, e === fs || kc[H.value]) n = gc(J().value);
	else if (e === hs || e === ms) H.octal && Y(H, Fs), n = _c(J());
	else if (e === U) throw Error(Ls);
	else e === us ? (t = J(), t.value = t.value === "true", n = _c(t)) : e === ps ? (t = J(), t.value = null, n = _c(t)) : Z("/") || Z("/=") ? (n = _c(cc()), dc()) : Sc(J());
	return n;
}
function jc() {
	let e = [];
	if (X("("), !Z(")")) for (; B < V && (e.push(Bc()), !Z(")"));) X(",");
	return X(")"), e;
}
function Mc() {
	B = H.start;
	let e = J();
	return lc(e) || Sc(e), gc(e.value);
}
function Nc() {
	return X("."), Mc();
}
function Pc() {
	X("[");
	let e = Vc();
	return X("]"), e;
}
function Fc() {
	for (var e = Ac(), t, n;;) if (Z(".")) n = Nc(), e = vc(".", e, n);
	else if (Z("(")) t = jc(), e = mc(e, t);
	else if (Z("[")) n = Pc(), e = vc("[", e, n);
	else break;
	return e;
}
function Ic() {
	let e = Fc();
	if (H.type === W && (Z("++") || Z("--"))) throw Error(Ls);
	return e;
}
function Lc() {
	var e, t;
	if (H.type !== W && H.type !== U) t = Ic();
	else if (Z("++") || Z("--")) throw Error(Ls);
	else if (Z("+") || Z("-") || Z("~") || Z("!")) e = J(), t = Lc(), t = xc(e.value, t);
	else if (Cc("delete") || Cc("void") || Cc("typeof")) throw Error(Ls);
	else t = Ic();
	return t;
}
function Rc(e) {
	let t = 0;
	if (e.type !== W && e.type !== U) return 0;
	switch (e.value) {
		case "||":
			t = 1;
			break;
		case "&&":
			t = 2;
			break;
		case "|":
			t = 3;
			break;
		case "^":
			t = 4;
			break;
		case "&":
			t = 5;
			break;
		case "==":
		case "!=":
		case "===":
		case "!==":
			t = 6;
			break;
		case "<":
		case ">":
		case "<=":
		case ">=":
		case "instanceof":
		case "in":
			t = 7;
			break;
		case "<<":
		case ">>":
		case ">>>":
			t = 8;
			break;
		case "+":
		case "-":
			t = 9;
			break;
		case "*":
		case "/":
		case "%": t = 11;
	}
	return t;
}
function zc() {
	var e = H, t, n, r, i, a, o, s, c = Lc(), l;
	if (r = H, i = Rc(r), i === 0) return c;
	for (r.prec = i, J(), t = [e, H], o = Lc(), a = [
		c,
		r,
		o
	]; (i = Rc(H)) > 0;) {
		for (; a.length > 2 && i <= a[a.length - 2].prec;) o = a.pop(), s = a.pop().value, c = a.pop(), t.pop(), n = pc(s, c, o), a.push(n);
		r = J(), r.prec = i, a.push(r), t.push(H), n = Lc(), a.push(n);
	}
	for (l = a.length - 1, n = a[l], t.pop(); l > 1;) t.pop(), n = pc(a[l - 1].value, a[l - 2], n), l -= 2;
	return n;
}
function Bc() {
	var e = zc(), t, n;
	return Z("?") && (J(), t = Bc(), X(":"), n = Bc(), e = hc(e, t, n)), e;
}
function Vc() {
	let e = Bc();
	if (Z(",")) throw Error(Ls);
	return e;
}
function Hc(e) {
	z = e, B = 0, V = z.length, H = null, dc();
	let t = Vc();
	if (H.type !== ds) throw Error("Unexpect token after expression.");
	return t;
}
var Uc = {
	NaN: "NaN",
	E: "Math.E",
	LN2: "Math.LN2",
	LN10: "Math.LN10",
	LOG2E: "Math.LOG2E",
	LOG10E: "Math.LOG10E",
	PI: "Math.PI",
	SQRT1_2: "Math.SQRT1_2",
	SQRT2: "Math.SQRT2",
	MIN_VALUE: "Number.MIN_VALUE",
	MAX_VALUE: "Number.MAX_VALUE"
};
function Wc(e) {
	function t(t, n, r, i) {
		let a = e(n[0]);
		return r && (a = r + "(" + a + ")", r.lastIndexOf("new ", 0) === 0 && (a = "(" + a + ")")), a + "." + t + (i < 0 ? "" : i === 0 ? "()" : "(" + n.slice(1).map(e).join(",") + ")");
	}
	function n(e, n, r) {
		return (i) => t(e, i, n, r);
	}
	let r = "new Date", i = "String", a = "RegExp";
	return {
		isNaN: "Number.isNaN",
		isFinite: "Number.isFinite",
		abs: "Math.abs",
		acos: "Math.acos",
		asin: "Math.asin",
		atan: "Math.atan",
		atan2: "Math.atan2",
		ceil: "Math.ceil",
		cos: "Math.cos",
		exp: "Math.exp",
		floor: "Math.floor",
		hypot: "Math.hypot",
		log: "Math.log",
		max: "Math.max",
		min: "Math.min",
		pow: "Math.pow",
		random: "Math.random",
		round: "Math.round",
		sin: "Math.sin",
		sqrt: "Math.sqrt",
		tan: "Math.tan",
		clamp: function(t) {
			t.length < 3 && g("Missing arguments to clamp function."), t.length > 3 && g("Too many arguments to clamp function.");
			let n = t.map(e);
			return "Math.max(" + n[1] + ", Math.min(" + n[2] + "," + n[0] + "))";
		},
		now: "Date.now",
		utc: "Date.UTC",
		datetime: r,
		date: n("getDate", r, 0),
		day: n("getDay", r, 0),
		year: n("getFullYear", r, 0),
		month: n("getMonth", r, 0),
		hours: n("getHours", r, 0),
		minutes: n("getMinutes", r, 0),
		seconds: n("getSeconds", r, 0),
		milliseconds: n("getMilliseconds", r, 0),
		time: n("getTime", r, 0),
		timezoneoffset: n("getTimezoneOffset", r, 0),
		utcdate: n("getUTCDate", r, 0),
		utcday: n("getUTCDay", r, 0),
		utcyear: n("getUTCFullYear", r, 0),
		utcmonth: n("getUTCMonth", r, 0),
		utchours: n("getUTCHours", r, 0),
		utcminutes: n("getUTCMinutes", r, 0),
		utcseconds: n("getUTCSeconds", r, 0),
		utcmilliseconds: n("getUTCMilliseconds", r, 0),
		length: n("length", null, -1),
		parseFloat: "parseFloat",
		parseInt: "parseInt",
		upper: n("toUpperCase", i, 0),
		lower: n("toLowerCase", i, 0),
		substring: n("substring", i),
		split: n("split", i),
		trim: n("trim", i, 0),
		btoa: "btoa",
		atob: "atob",
		encodeURIComponent: "encodeURIComponent",
		regexp: a,
		test: n("test", a),
		if: function(t) {
			t.length < 3 && g("Missing arguments to if function."), t.length > 3 && g("Too many arguments to if function.");
			let n = t.map(e);
			return "(" + n[0] + "?" + n[1] + ":" + n[2] + ")";
		}
	};
}
function Gc(e) {
	let t = e && e.length - 1;
	return t && (e[0] === "\"" && e[t] === "\"" || e[0] === "'" && e[t] === "'") ? e.slice(1, -1) : e;
}
function Kc(e) {
	e ||= {};
	let t = e.allowed ? Be(e.allowed) : {}, n = e.forbidden ? Be(e.forbidden) : {}, r = e.constants || Uc, i = (e.functions || Wc)(d), a = e.globalvar, o = e.fieldvar, s = le(a) ? a : (e) => `${a}["${e}"]`, c = {}, l = {}, u = 0;
	function d(e) {
		if (ce(e)) return e;
		let t = f[e.type];
		return t ?? g("Unsupported type: " + e.type), t(e);
	}
	let f = {
		Literal: (e) => e.raw,
		Identifier: (e) => {
			let i = e.name;
			return u > 0 ? i : se(n, i) ? g("Illegal identifier: " + i) : se(r, i) ? r[i] : se(t, i) ? i : (c[i] = 1, s(i));
		},
		MemberExpression: (e) => {
			let t = !e.computed, n = d(e.object);
			t && (u += 1);
			let r = d(e.property);
			return n === o && (l[Gc(r)] = 1), t && --u, n + (t ? "." + r : "[" + r + "]");
		},
		CallExpression: (e) => {
			e.callee.type !== "Identifier" && g("Illegal callee type: " + e.callee.type);
			let t = e.callee.name, n = e.arguments, r = se(i, t) && i[t];
			return r || g("Unrecognized function: " + t), le(r) ? r(n) : r + "(" + n.map(d).join(",") + ")";
		},
		ArrayExpression: (e) => "[" + e.elements.map(d).join(",") + "]",
		BinaryExpression: (e) => "(" + d(e.left) + " " + e.operator + " " + d(e.right) + ")",
		UnaryExpression: (e) => "(" + e.operator + d(e.argument) + ")",
		ConditionalExpression: (e) => "(" + d(e.test) + "?" + d(e.consequent) + ":" + d(e.alternate) + ")",
		LogicalExpression: (e) => "(" + d(e.left) + e.operator + d(e.right) + ")",
		ObjectExpression: (e) => {
			for (let t of e.properties) {
				let e = t.key.type === "Literal" ? String(t.key.value) : t.key.name;
				me.has(e) && g("Illegal property: " + e);
			}
			return "{" + e.properties.map(d).join(",") + "}";
		},
		Property: (e) => {
			u += 1;
			let t = d(e.key);
			return --u, t + ":" + d(e.value);
		}
	};
	function p(e) {
		let t = {
			code: d(e),
			globals: Object.keys(c),
			fields: Object.keys(l)
		};
		return c = {}, l = {}, t;
	}
	return p.functions = i, p.constants = r, p;
}
//#endregion
//#region ../core/src/data/formats/bedColor.js
function qc(e, t = null) {
	if (e == null) {
		if (t === null) return null;
		if (typeof t == "string" && C(t)) return t;
		throw Error(`bedColor() expected a CSS fallback color, got ${JSON.stringify(t)}.`);
	}
	if (e === "0" || e === 0) return "#000000";
	let n = typeof e == "string" && /^(\d+),(\d+),(\d+)$/.exec(e);
	if (n) {
		let e = Number(n[1]), t = Number(n[2]), r = Number(n[3]);
		if (e <= 255 && t <= 255 && r <= 255) return "#" + (e << 16 | t << 8 | r).toString(16).padStart(6, "0");
	}
	throw Error(`bedColor() expected 0 or three comma-separated integers from 0 to 255, got ${JSON.stringify(e)}.`);
}
//#endregion
//#region ../core/src/utils/smoothstep.js
function Jc(e, t, n) {
	return n = (n - e) / (t - e), n = Math.max(0, Math.min(1, n)), n * n * (3 - 2 * n);
}
//#endregion
//#region ../core/src/utils/clamp.js
function Yc(e, t = 0, n = 1) {
	return Math.max(t, Math.min(n, e));
}
//#endregion
//#region ../core/src/utils/linearstep.js
function Xc(e, t, n) {
	return Yc((n - e) / (t - e), 0, 1);
}
//#endregion
//#region ../core/src/utils/formatUnit.js
var Zc = /* @__PURE__ */ new Map(), Qc = /\d[a-zµ]$/i;
function $c(e, t, n = 6) {
	let r = t === "bp", i = r && Math.abs(e) < 1 ? "r" : "s", a = `.${Yc(n, 1, 21)}~${i}`, o = Zc.get(a);
	o || (o = c(a), Zc.set(a, o));
	let s = o(e);
	if (Qc.test(s)) {
		let e = s.at(-1);
		return `${s.slice(0, -1)} ${e}${r ? "b" : t}`;
	}
	return s + " " + t;
}
//#endregion
//#region ../core/src/genome/indexGapMapping.js
function el(e, t, n = !1) {
	let r = 0, i = e.length;
	for (; r < i;) {
		let a = r + i >>> 1;
		e[a] < t || !n && e[a] === t ? r = a + 1 : i = a;
	}
	return r;
}
var tl = /* @__PURE__ */ new WeakSet();
function nl(e) {
	if (e && tl.has(e)) return e;
	let t = Array.from(new Set(e ?? [])).sort((e, t) => e - t);
	if (t.some((e) => !Number.isSafeInteger(e) || e < 0 || e >= 2 ** 44)) throw Error("Gap positions must be integers in [0, 2^44).");
	return tl.add(t), Object.freeze(t);
}
function rl(e = {}) {
	return e.gapWidth !== 0 && e.gapWidth !== null && e.gapPositions != null && !(Array.isArray(e.gapPositions) && e.gapPositions.length === 0);
}
function il(e, t) {
	let n = {
		positions: [],
		width: 0,
		axisLength: () => 1
	};
	return Object.assign(e, {
		gapPositions(r) {
			return arguments.length ? (n.positions = nl(r), t(), e) : n.positions;
		},
		gapWidth(r) {
			if (!arguments.length) return n.width;
			if (r != null && (!Number.isFinite(r) || r < 0)) throw Error("Gap width must be a finite nonnegative number.");
			return n.width = r ?? 0, t(), e;
		},
		axisLength(r) {
			return arguments.length ? (n.axisLength = typeof r == "function" ? r : () => r, t(), e) : n.axisLength();
		}
	}), Object.assign(n, { enabled: () => e.props ? rl(e.props) : n.width > 0 && n.positions.length > 0 });
}
function al(e) {
	return e.gapWidth > 0 && e.gapPositions.length > 0;
}
function ol(e) {
	let t = (t) => {
		let n = e[t]?.scale;
		return !!n && rl(n.props);
	};
	return Number(t("x")) | Number(t("y")) << 1;
}
//#endregion
//#region ../core/src/utils/expression.js
function sl(e) {
	return _(e) || ArrayBuffer.isView(e) ? e : null;
}
function cl(e) {
	return sl(e) || (ke(e) ? e : null);
}
var ll = {
	selectionActive: Jl,
	selectionValues: Hl,
	selectionContains: Ul,
	selectionBounds: Wl,
	clamp: Yc,
	tickStep: u,
	bedColor: qc,
	format(e, t) {
		return c(t)(e);
	},
	formatUnit: $c,
	join(e, t) {
		return sl(e).join(t);
	},
	indexof(e, t, n) {
		return cl(e).indexOf(t, n);
	},
	inrange: Me,
	lastindexof(e, t, n) {
		return cl(e).lastIndexOf(t, n);
	},
	reverse(e) {
		return ke(e) ? Array.from(e).reverse().join("") : sl(e).slice().reverse();
	},
	slice(e, t, n) {
		return cl(e).slice(t, n);
	},
	mapHasKey(e, t) {
		return e.has(t);
	},
	isArray: _,
	isBoolean: Oe,
	isDefined(e) {
		return e !== void 0;
	},
	isNumber: Pe,
	isObject: Ne,
	isRegExp: Ae,
	isString: ke,
	isValid(e) {
		return e != null && e === e;
	},
	lerp: Ee,
	linearstep: Xc,
	replace(e, t, n) {
		return String(e).replace(t, n);
	},
	sort(e) {
		return sl(e).slice().sort(De);
	},
	center(e) {
		let t = sl(e);
		return (t[0] + t[t.length - 1]) / 2;
	},
	span(e) {
		return Te(e);
	},
	smoothstep: Jc
};
function ul(e, t) {
	let n = !1;
	try {
		let { globals: t } = fl((e, t, r) => (n = !0, r.forEach(e), "0"))(Hc(e));
		return {
			usesScaleHelper: n,
			globals: t
		};
	} catch (n) {
		throw dl(e, n, t);
	}
}
function dl(e, t, n) {
	return Fe(Error(`Invalid expression: ${e}, ${t.message}`, { cause: t }), n);
}
function fl(e) {
	return Kc({
		allowed: ["datum", "undefined"],
		globalvar: "globalObject",
		fieldvar: "datum",
		functions: (t) => {
			let n = Wc(t);
			for (let e in ll) n[e] = `this.${e}`;
			for (let r of [
				"scale",
				"invert",
				"domain",
				"range",
				"bandwidth",
				"bandstep",
				"linearize",
				"zoomLevel"
			]) n[r] = (n) => e(t, r, n);
			return n;
		}
	});
}
function pl(e, t, n, r) {
	if (t === "zoomLevel" && n.length === 0) {
		let e = [];
		for (let t of ["x", "y"]) {
			let n = r(t);
			n && e.push(n + "()");
		}
		return `Math.sqrt(${e.join("*") || "1"})`;
	}
	if (n.length === 0) throw Error(`Scale helper "${t}" requires a literal channel name.`);
	if ((t === "scale" || t === "invert" || t === "linearize") && n.length < 2) throw Error(`Scale helper "${t}" requires a channel name and a value.`);
	if (t === "zoomLevel" && n.length > 1) throw Error("Scale helper \"zoomLevel\" accepts zero arguments or one literal channel name.");
	if (t === "bandstep" && n.length > 2) throw Error("Scale helper \"bandstep\" accepts a channel and an optional pixel extent.");
	let i = ml(n[0]);
	if (!i) throw Error(`Scale helper "${t}" requires a literal channel name.`);
	let a = r(i);
	if (!a) throw Error(`Unknown scale channel "${i}" in expression helper "${t}".`);
	return `${a}(${n.slice(1).map(e).join(",")})`;
}
function ml(e) {
	return e?.type === "Literal" && typeof e.value == "string" ? e.value : void 0;
}
function hl(e, t) {
	let n = (n) => _l(t, e, n);
	if (e === "domain") return () => n(() => t.getDomain());
	if (e === "range") return () => n(() => t.getScale().range());
	if (e === "bandwidth") return () => n(() => {
		let e = t.getScale();
		if (typeof e.bandwidth != "function") throw Error(`Scale channel "${t.channel}" does not support bandwidth().`);
		return e.bandwidth();
	});
	if (e === "bandstep") return (e) => n(() => {
		let n = t.getScale();
		if (typeof n.step != "function") throw Error(`Scale channel "${t.channel}" does not support bandstep().`);
		if (e !== void 0 && (!Number.isFinite(e) || e < 0)) throw Error("bandstep() extent must be finite and nonnegative.");
		if (rl(n.props) && e === void 0) throw Error("bandstep() requires a pixel extent for a scale with grouping gaps.");
		if (e === 0) return 0;
		let r = n.gapMapping?.(e)?.step ?? n.step(), i = n.range();
		return Math.sign(i[i.length - 1] - i[0]) * Math.abs(r);
	});
	if (e === "scale") return (e) => n(() => t.getScale()(e));
	if (e === "invert") return (e) => n(() => t.getScale().invert(e));
	if (e === "linearize") return (e) => n(() => e == null ? null : typeof t.fromComplex == "function" ? t.fromComplex(e) : e);
	if (e === "zoomLevel") return () => n(() => t.getZoomLevel());
	throw Error("Unknown scale helper: " + e);
}
var gl = /* @__PURE__ */ new WeakSet();
function _l(e, t, n) {
	if (gl.has(e)) throw Error(`Scale helper cycle detected while evaluating ${t}("${e.channel}").`);
	gl.add(e);
	try {
		return n();
	} finally {
		gl.delete(e);
	}
}
function vl(e, t) {
	return e === "domain" ? t.getDomainRef() : e === "linearize" ? t.getConfigurationRef() : e === "zoomLevel" ? t.getZoomLevelRef() : t.getMappingRef();
}
function yl(e, t, n) {
	if (n !== "formula" && n !== "filter") throw Error("Unknown block expression kind: " + n);
	let r = n === "formula" ? `
            if (selection || !length) {
                const output = new Array(length);
                if (selection) {
                    for (const datum of selection) output[datum] = (${e});
                }
                return output;
            }
            let datum = 0;
            let value = (${e});
            const numbers = typeof value === "number"
                ? new Float64Array(length)
                : undefined;
            if (numbers) {
                numbers[0] = value;
                for (datum = 1; datum < length; datum++) {
                    value = (${e});
                    if (typeof value !== "number") break;
                    numbers[datum] = value;
                }
                if (datum === length) return numbers;
            }
            const output = new Array(length);
            if (numbers) {
                for (let i = 0; i < datum; i++) output[i] = numbers[i];
            }
            output[datum++] = value;
            for (; datum < length; datum++) output[datum] = (${e});
            return output;
        ` : `
            const output = new Uint32Array(selection?.length ?? length);
            let size = 0;
            if (selection) {
                for (const datum of selection) {
                    if ((${e})) output[size++] = datum;
                }
            } else {
                for (let datum = 0; datum < length; datum++) {
                    if ((${e})) output[size++] = datum;
                }
            }
            return size === output.length ? output : output.subarray(0, size);
        `;
	return Function("globalObject", "length", "selection", `"use strict";
        try {
            ${r}
        } catch (cause) {
            throw new Error(${t} + cause.message, { cause });
        }`).bind(ll);
}
function bl(e, t = {}, n = {}) {
	let r = n.diagnosticSource ?? e;
	try {
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = fl((e, r, s) => (o.has(r) || o.set(r, /* @__PURE__ */ new Set()), pl(e, r, s, (e) => {
			let s = n.resolveScaleResolution?.(e);
			if (!s) return;
			let c = r + ":" + e, l = i.get(c);
			if (l) return l;
			a.add(vl(r, s)), o.get(r).add(s);
			let u = "__scale_helper_" + (i.size + 1);
			t[u] = hl(r, s);
			let d = `globalObject["${u}"]`;
			return i.set(c, d), d;
		}))), c = Hc(e), l = /* @__PURE__ */ new Set();
		c.visit((e) => {
			e.type === "MemberExpression" && e.object.type === "Identifier" && e.object.name === "datum" && (!e.computed && e.property.type === "Identifier" ? l.add(e.property.name) : e.computed && e.property.type === "Literal" && (typeof e.property.value == "string" || typeof e.property.value == "number") && l.add(String(e.property.value)));
		});
		let u = s(c), d = JSON.stringify(`Error evaluating expression: ${r}, `), f = bt(`try {
                return (${u.code});
            } catch (cause) {
                throw new Error(${d} + cause.message, { cause });
            }`, l, n.specLocation, ll), p = f(t);
		return p.createEvaluator = f, l.size === 0 && (p.createBlockEvaluator = (e) => yl(u.code, d, e)), p.fields = u.fields, p.globals = u.globals, p.code = u.code, p.scaleBindings = o, p.scaleDependencies = Array.from(a), p;
	} catch (e) {
		throw dl(r, e, n.specLocation);
	}
}
var xl = Kc({
	forbidden: [],
	allowed: ["event"],
	globalvar: "globalObject"
});
function Sl(e, t) {
	try {
		let t = xl(Hc(e));
		return Function("event", "globalObject", `"use strict";
            try {
                return !!(${t.code});
            } catch (e) {
                throw new Error("Error evaluating expression: " + ${JSON.stringify(e)} + ", " + e.message, e);
            }`);
	} catch (n) {
		throw dl(e, n, t);
	}
}
//#endregion
//#region ../core/src/utils/interactionConfig.js
function Cl(e) {
	if (typeof e == "string") {
		let t = e.match(/^([a-zA-Z]+)(?:\[(.+)\])?$/);
		if (!t) throw Error(`Invalid event type string: ${e}`);
		let [, n, r] = t, i = { type: n };
		return r && (i.filter = r), i;
	}
	return e;
}
function wl(e, t) {
	return e?.filter ? Sl(e.filter, t) : () => !0;
}
function Tl(e, t, n) {
	return e.getSpecLocation(t, [n, ...typeof t?.[n] == "object" ? ["filter"] : []]);
}
function El(e, t, n) {
	if (!t.includes(e.type)) throw Error(n);
	return e;
}
//#endregion
//#region ../core/src/selection/selection.js
function Dl(e) {
	return {
		type: "single",
		datum: e,
		uniqueId: e?.[y]
	};
}
function Ol(e) {
	return e ??= [], {
		type: "multi",
		data: new Map(e.map((e) => [e[y], e]))
	};
}
function kl(e, t) {
	if (!t || t.length === 0) return;
	let n = t.map((e) => xt(e)), r = (e) => n.map((t) => t(e));
	if (Rl(e)) return e.datum ? [r(e.datum)] : [];
	if (zl(e)) return [...e.data.values()].map(r);
	throw Error(`Expected a point selection, got: ${JSON.stringify(e)}`);
}
function Al(e, t, n, r) {
	if (!t || t.length === 0) return;
	if (e === "single" && n.length > 1) throw Error("Single point selections expect at most one key tuple.");
	let i = [], a = [];
	for (let e of n) {
		let n = r(t, e);
		n ? i.push(n) : a.push(e);
	}
	return {
		selection: e === "single" ? Dl(i[0] ?? null) : Ol(i),
		unresolved: a
	};
}
function jl(e) {
	return {
		type: "interval",
		intervals: Object.fromEntries(e.map((e) => [e, null]))
	};
}
function Ml(e, { add: t, remove: n, toggle: r }) {
	let i = e.data;
	for (let e of t ?? []) i.set(e[y], e);
	for (let e of n ?? []) i.delete(e[y]);
	for (let e of r ?? []) {
		let t = e[y];
		i.has(t) ? i.delete(t) : i.set(t, e);
	}
	return {
		type: "multi",
		data: i
	};
}
function Nl(e, t) {
	let n = !!(e.empty ?? !0), r = ou(e.param), i = e.fields ?? {};
	if (Rl(t)) return `${r}.uniqueId == null ? ${n} : ${r}.uniqueId === datum[${JSON.stringify(y)}]`;
	if (zl(t)) return `${r}.data.size == 0 ? ${n} : mapHasKey(${r}.data, datum[${JSON.stringify(y)}])`;
	if (Ll(t)) {
		let a = Object.keys(t.intervals);
		if (a.some(Zl)) {
			let e = a[0];
			if (Object.keys(i).length !== 1 || !i[e]) throw Error(`Numeric filter fields must map "${e}".`);
			let t = "datum" + we(i[e]).map((e) => `[${JSON.stringify(e)}]`).join(""), o = `${r}.intervals.${e}`;
			return `${o} ? (isNumber(${t}) && isFinite(${t}) && ${o}[0] < ${o}[1] && ${o}[0] <= ${t} && ${t} < ${o}[1]) : ${n}`;
		}
		let o = Object.keys(i).filter(Io);
		if (o.length === 0) throw Error("Filtering using interval selections requires at least one primary positional channel in the config! " + JSON.stringify(e));
		if (o.some((e) => !a.includes(e))) throw Error(`Selection channels (${a.join(", ")}) do not match the fields: ${JSON.stringify(e)}!`);
		let s = (e) => `datum[${JSON.stringify(e)}]`;
		return a.map((e) => {
			let t = Wo(e), a = i[e], o = i[t] ?? i[e], c = `${r}.intervals.${e}[0] <= ${s(o)}`, l = `${s(a)} <= ${r}.intervals.${e}[1]`, u = `${r}.intervals.${e}[0] < ${r}.intervals.${e}[1]`;
			return `(${r}.intervals.${e} ? (${u} && ${c} && ${l}) : ${n})`;
		}).join(" && ");
	}
	throw Error(`Unrecognized selection type : ${JSON.stringify(t)}`);
}
function Pl(e) {
	if ("param" in e || "test" in e) return Xa(e);
}
function Fl(e) {
	return e?.selection ? Qa(e.selection) : [];
}
function Il(e) {
	let t = Object.values(e).flatMap((e) => e.branches.flatMap(({ predicate: e }) => e.selection ? [e.selection] : [])), n = /* @__PURE__ */ new Set();
	return t.filter((e) => {
		let t = JSON.stringify(e);
		return !n.has(t) && (n.add(t), !0);
	});
}
function Ll(e) {
	return e.type === "interval";
}
function Rl(e) {
	return e.type === "single";
}
function zl(e) {
	return e.type === "multi";
}
function Bl(e) {
	return e.type === "categories";
}
function Vl(e) {
	return e.encodings ? Wa(e.encodings[0]) : e.toggle ? Ol() : Dl(null);
}
function Hl(e, t) {
	if (!Bl(e)) throw Error("selectionValues requires a category point selection.");
	if (e.component !== t) throw Error(`Undeclared selection component "${t}".`);
	return Array.from(e.values);
}
function Ul(e, t, n) {
	if (!Bl(e)) throw Error("selectionContains requires a category point selection.");
	if (e.component !== t) throw Error(`Undeclared selection component "${t}".`);
	return qa(e, n, !1);
}
function Wl(e, t) {
	if (!Ll(e)) throw Error("selectionBounds requires an interval selection.");
	if (!Object.hasOwn(e.intervals, t)) throw Error(`Undeclared selection component "${t}".`);
	let n = e.intervals[t];
	return n ? n.slice() : null;
}
function Gl(e, t) {
	let n = typeof e == "string" ? { type: e } : { ...e };
	return n.on = n.on ? Cl(n.on) : Kl(n) ? { type: "click" } : void 0, n.clear = n.clear === !1 || t === "legend" && n.type === "point" && n.clear == null ? void 0 : n.clear === !0 || n.clear == null ? { type: "dblclick" } : Cl(n.clear), Kl(n) && n.on.type === "click" && n.toggle === void 0 && (n.toggle = !0), n;
}
function Kl(e) {
	return e && e.type == "point";
}
function ql(e) {
	return e && e.type == "interval";
}
function Jl(e) {
	if (Rl(e)) return e.uniqueId != null;
	if (zl(e)) return e.data.size > 0;
	if (Bl(e)) return e.values.size > 0;
	if (Ll(e)) return Yl(e);
	throw Error("Unsupported selection value.");
}
function Yl(e) {
	return Object.values(e.intervals).some((e) => e && e.length === 2);
}
function Xl(e, t) {
	return Object.entries(e.intervals).every(([e, n]) => (e == "x" || e == "y") && n && n[0] < n[1] && n[0] <= t[e] && n[1] >= t[e]);
}
function Zl(e) {
	return e === "color" || e === "fill" || e === "stroke";
}
function Ql(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t && Zl(e) && t[1] === "Infinity" ? [t[0], Infinity] : t]));
}
function $l(e, t) {
	let n = e?.[t];
	if (!e || Object.keys(e).length !== 1 || n === void 0 || n !== null && (!Array.isArray(n) || n.length !== 2 || !Number.isFinite(n[0]) || !(Number.isFinite(n[1]) || n[1] === Infinity) || n[0] > n[1])) throw Error(`Interval requires a finite lower and finite or unbounded upper endpoint for "${t}".`);
}
//#endregion
//#region ../core/src/ruler/rulerValue.js
function eu(e = ["x"], t = {}) {
	let n = {};
	for (let r of e) n[r] = t[r] ?? null;
	return {
		type: "ruler",
		values: n
	};
}
//#endregion
//#region ../core/src/paramRuntime/paramUtils.js
function Q(e) {
	return typeof e == "object" && !!e && "expr" in e && ke(e.expr);
}
function tu(e) {
	if (Q(e)) throw Error("ExprRef " + JSON.stringify(e) + " not allowed here. Expected a scalar value.");
	return e;
}
function nu(e) {
	return ("expr" in e || "bind" in e) && !("select" in e) && !("ruler" in e);
}
function ru(e) {
	return !("expr" in e) && "select" in e;
}
function iu(e) {
	return !("bind" in e && e.bind === "legend") || "select" in e && typeof e.select == "object" && e.select.on !== void 0;
}
function au(e) {
	return !("expr" in e || "bind" in e || "select" in e) && "ruler" in e;
}
function ou(e) {
	if (!/^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(e)) throw Error("Invalid parameter name: " + e + ". Must be a valid JavaScript identifier.");
	return e;
}
function su(e, t, n) {
	if ("select" in e) {
		let t = Gl(e.select);
		if (Kl(t)) {
			if (t.encodings && e.value !== void 0) {
				let n = t.encodings[0], r = e.value;
				return Wa(n, r.map((e) => e[n]), !!t.toggle);
			}
			return Vl(t);
		}
		if (ql(t)) {
			if (t.encodings?.some(Zl) && (!("bind" in e) || e.bind !== "legend" || t.encodings.length !== 1 || t.extent !== void 0)) throw Error(`Numeric interval "${e.name}" requires one legend-bound color, fill, or stroke component without an extent.`);
			if (!t.encodings) throw Error("Interval selection \"" + e.name + "\" must have encodings defined!");
			return e.value ? {
				type: "interval",
				intervals: {
					...jl(t.encodings).intervals,
					...Ql(e.value)
				}
			} : jl(t.encodings);
		}
		throw Error("Unknown selection config for parameter \"" + e.name + "\".");
	}
	if ("ruler" in e) return eu(e.ruler.encodings, e.value);
	if ("expr" in e) {
		let r = n ?? t?.createExpression(e);
		if (!r) throw Error("Cannot evaluate expression for parameter \"" + e.name + "\".");
		return r(null);
	}
	return "value" in e ? e.value : null;
}
function cu(e, t, n, r, i = []) {
	let a = { ...t }, o = [];
	for (let [r, i] of Object.entries(t)) if (Q(i)) {
		let t = e.createExpression(i), s = o.push({
			key: r,
			fn: t
		}) - 1;
		Object.defineProperty(a, r, {
			enumerable: !0,
			get: n ? () => c.get()[s] : () => t(null)
		});
	} else a[r] = i;
	if (!n) return a;
	for (let { key: t, expr: n } of i) o.push({
		key: t,
		fn: e.createExpression(n)
	});
	if (!o.length) return a;
	let s = Array.from(new Set(o.flatMap(({ fn: e }) => e.dependencies))), c = e.computed("expression properties", s, () => o.map(({ fn: e }) => e(null)), { equals: lu }), l = c.get(), u = e.effect([c], () => {
		let e = c.get(), t = new Set(o.filter((t, n) => l[n] !== e[n]).map(({ key: e }) => e));
		l = e, n(t);
	});
	return r?.(c.dispose), r?.(u), a;
}
function lu(e, t) {
	return e.every((e, n) => e === t[n]);
}
function uu(e, t, n, r) {
	if (!Q(t)) return t;
	let i = () => {
		throw Error(n);
	}, a = e.watchExpression ? e.watchExpression(t, i, {
		scopeOwned: !1,
		registerDisposer: r
	}) : e.createExpression(t);
	if (!e.watchExpression) {
		let e = a.subscribe(i);
		r?.(e);
	}
	return a();
}
function du(e) {
	return Object.assign(() => e, {
		dependencies: [],
		subscribe: () => () => void 0,
		invalidate: () => void 0,
		identifier: () => "constant",
		scaleBindings: /* @__PURE__ */ new Map(),
		fields: [],
		globals: [],
		code: JSON.stringify(e)
	});
}
//#endregion
//#region ../core/src/utils/specOrigin.js
var fu = /* @__PURE__ */ new WeakMap();
function $(e, t, n) {
	let r = fu.get(e);
	return fu.set(t, {
		source: r?.source ?? e,
		path: n ?? r?.path
	}), t;
}
function pu(e) {
	let t = structuredClone(e);
	function n(e, t) {
		if (e && typeof e == "object" && !fu.has(t)) {
			$(e, t);
			for (let r of Object.keys(e)) n(e[r], t[r]);
		}
	}
	return n(e, t), t;
}
function mu(e, t, n) {
	if (!e || !t) return;
	let r = fu.get(e), i = t(r?.source ?? e);
	return i === void 0 ? void 0 : {
		origin: i,
		path: r?.path ?? n
	};
}
//#endregion
//#region ../core/src/scales/scaleResolutionConstants.js
var hu = "quantitative", gu = "ordinal", _u = "nominal", vu = "locus", yu = "index", bu = class extends Error {
	constructor(e, t) {
		super(e), this.name = "ViewError", this.view = t;
	}
	withSpecLocation(e = this.view.spec, t = []) {
		return Fe(this, this.view.paramRuntime.getSpecLocation(e, t)), this;
	}
}, xu = /* @__PURE__ */ new WeakMap();
function Su(e, t) {
	xu.set(e, t);
}
function Cu(e) {
	return xu.get(e);
}
function wu(e) {
	return xu.has(e);
}
function Tu(e) {
	let t = e;
	for (; t;) {
		let n = xu.get(t);
		if (n === "excludeSubtree" || t === e && n === "exclude") return !0;
		t = t.layoutParent;
	}
	return !1;
}
//#endregion
//#region ../core/src/view/postScaleParams.js
var Eu = /* @__PURE__ */ new WeakMap();
function Du(e, t) {
	Eu.set(e, t);
}
function Ou(e) {
	return Eu.get(e);
}
//#endregion
//#region ../core/src/scales/scaleRules.js
function ku(e) {
	return e === "band" || e === "point";
}
function Au(e) {
	return e && [
		"linear",
		"index",
		"locus"
	].includes(e.type) && e.domain().length === 2 && !e.props.clamp && !e.props.round && !rl(e.props) && !("paddingInner" in e && e.paddingInner()) && !("paddingOuter" in e && e.paddingOuter());
}
function ju(e) {
	return ku(e) || Ta(e) && !Ea(e);
}
function Mu(e, t) {
	if (t == "index" || t == "locus") {
		if (Io(e)) return t;
		throw Error(e + " does not support " + t + " data type. Only positional channels do.");
	}
	let n = {
		x: [
			"band",
			"band",
			"linear"
		],
		y: [
			"band",
			"band",
			"linear"
		],
		xOffset: [
			"band",
			"band",
			"linear"
		],
		yOffset: [
			"band",
			"band",
			"linear"
		],
		size: [
			void 0,
			"point",
			"linear"
		],
		opacity: [
			void 0,
			"point",
			"linear"
		],
		fillOpacity: [
			void 0,
			"point",
			"linear"
		],
		strokeOpacity: [
			void 0,
			"point",
			"linear"
		],
		color: [
			"ordinal",
			"ordinal",
			"linear"
		],
		fill: [
			"ordinal",
			"ordinal",
			"linear"
		],
		stroke: [
			"ordinal",
			"ordinal",
			"linear"
		],
		strokeWidth: [
			void 0,
			void 0,
			"linear"
		],
		shape: [
			"ordinal",
			"ordinal",
			void 0
		],
		dx: [
			void 0,
			void 0,
			"null"
		],
		dy: [
			void 0,
			void 0,
			"null"
		],
		angle: [
			void 0,
			void 0,
			"linear"
		],
		sample: [
			"null",
			void 0,
			void 0
		]
	}, r = ["sample"].includes(e) ? "null" : n[e] ? n[e][[
		_u,
		gu,
		hu
	].indexOf(t)] : t == "quantitative" ? "linear" : "ordinal";
	if (r === void 0) throw Error("Channel \"" + e + "\" is not compatible with \"" + t + "\" data type. Use of a proper scale may be needed.");
	return r;
}
function Nu(e, t, n, r) {
	if (n) {
		if (["index", "locus"].includes(n) && !Io(e)) throw Error(`Index and locus scales are only supported on positional channels (x/y). Channel "${e}" resolves to scale type "${n}".`);
		if (["index", "locus"].includes(t) && n !== t || n === "locus" && n !== t) throw Error(`${r} "${n}" is incompatible with "${t}" data.`);
	}
}
function Pu(e, t) {
	Lo(t) && e.type !== "ordinal" && (e.range = [0, 1]), t == "opacity" && Ta(e.type) && e.clamp === void 0 && (e.clamp = !0);
}
//#endregion
//#region ../core/src/view/multiscale.js
var Fu = .5;
function Iu(e) {
	return "multiscale" in e && _(e.multiscale);
}
function Lu(e) {
	if (!e.multiscale.length) throw Error("\"multiscale\" must contain at least one child view.");
	let t = Ru(e.stops, e.multiscale.length), n = e.multiscale.map((n, r) => {
		if (e.multiscale.length === 1) return n;
		let i = {
			...Bu(r, e.multiscale.length, t),
			layer: [n]
		};
		return t.transition && Du(i, [{
			name: "multiscaleOpacity",
			expr: Vu(r, e.multiscale.length, t),
			transition: t.transition
		}]), i;
	}), r = { ...e };
	return delete r.multiscale, delete r.stops, {
		...r,
		layer: n
	};
}
function Ru(e, t) {
	let n = "unitsPerPixel", r, i = "auto", a = Fu, o;
	if (_(e)) r = zu(e, t, "stops");
	else if (Ne(e)) n = e.metric ?? "unitsPerPixel", r = zu(e.values, t, "stops.values"), i = e.channel ?? "auto", o = e.transition, a = o ? Fu : e.fade ?? Fu;
	else throw Error("\"stops\" must be an array or an object with \"values\".");
	if (n !== "unitsPerPixel") throw Error("Only \"unitsPerPixel\" is supported for \"stops.metric\" in multiscale.");
	if (![
		"x",
		"y",
		"auto"
	].includes(i)) throw Error("\"stops.channel\" must be one of \"x\", \"y\", or \"auto\".");
	if (!o && (!Number.isFinite(a) || a < 0 || a > .5)) throw Error("\"stops.fade\" must be a finite number in range [0, 0.5].");
	if (o && i === "auto") throw Error("Transitioned multiscale stops require \"stops.channel\" to be \"x\" or \"y\".");
	if (r.forEach((e, t) => {
		if (!Q(e) && (!Number.isFinite(e) || e <= 0)) throw Error("Invalid stop value at index " + t + ". Stop values must be positive finite numbers.");
	}), !r.some(Q)) {
		let e = r;
		for (let t = 1; t < e.length; t++) if (e[t - 1] <= e[t]) throw Error("\"stops.values\" must be strictly decreasing for \"unitsPerPixel\".");
		if (!o) {
			for (let t = 0; t < e.length - 1; t++) if (e[t] * (1 - a) <= e[t + 1] * (1 + a)) throw Error("Adjacent transitions overlap. Reduce fade or increase stop spacing.");
		}
	}
	return {
		metric: n,
		values: r,
		channel: i,
		fade: a,
		transition: o
	};
}
function zu(e, t, n) {
	if (!_(e)) throw Error("\"" + n + "\" must be an array of numbers or ExprRefs.");
	let r = t - 1;
	if (e.length !== r) throw Error("Invalid stop count for multiscale. Expected " + r + ", got " + e.length + ".");
	for (let t of e) if (!Q(t) && !Number.isFinite(t)) throw Error("\"" + n + "\" must contain only numbers or ExprRefs.");
	return e;
}
function Bu(e, t, n) {
	return n.transition ? { opacity: { expr: "multiscaleOpacity" } } : { opacity: Uu(e, t, n) };
}
function Vu(e, t, n) {
	let r = n.channel === "x" ? "width" : "height", i = `abs(span(domain('${n.channel}'))) / max(${r}, 1)`;
	return e === 0 ? i + " >= " + Hu(n.values[0]) + " ? 1 : 0" : e === t - 1 ? i + " < " + Hu(n.values.at(-1)) + " ? 1 : 0" : i + " < " + Hu(n.values[e - 1]) + " && " + i + " >= " + Hu(n.values[e]) + " ? 1 : 0";
}
function Hu(e) {
	return Q(e) ? "(" + e.expr + ")" : String(e);
}
function Uu(e, t, n) {
	let r, i, a = n.values.map((e) => ({
		hi: Wu(e, 1 + n.fade),
		lo: Wu(e, 1 - n.fade)
	}));
	if (e === 0) r = [a[0].hi, a[0].lo];
	else if (e === t - 1) {
		let e = a.at(-1);
		r = [e.hi, e.lo];
	} else {
		let t = a[e - 1], n = a[e];
		r = [
			t.hi,
			t.lo,
			n.hi,
			n.lo
		];
	}
	return i = e === 0 ? [1, 0] : e === t - 1 ? [0, 1] : [
		0,
		1,
		1,
		0
	], {
		channel: n.channel,
		unitsPerPixel: r,
		values: i
	};
}
function Wu(e, t) {
	return Q(e) ? { expr: "(" + e.expr + ") * " + t } : e * t;
}
//#endregion
//#region ../core/src/view/viewSpecGuards.js
function Gu(e) {
	return "mark" in e && (ke(e.mark) || Ne(e.mark));
}
function Ku(e) {
	return "layer" in e && Ne(e.layer);
}
function qu(e) {
	return Gu(e) || Ku(e) || Iu(e);
}
function Ju(e) {
	return "facet" in e && Ne(e.facet) && "spec" in e && Ne(e.spec);
}
function Yu(e) {
	return "import" in e;
}
function Xu(e) {
	return "vconcat" in e && _(e.vconcat);
}
function Zu(e) {
	return "hconcat" in e && _(e.hconcat);
}
function Qu(e) {
	return "concat" in e && _(e.concat);
}
function $u(e) {
	return "surround" in e && Ne(e.surround) && "spec" in e;
}
//#endregion
//#region ../core/src/view/triangleProjection.js
var ed = [
	"locus",
	"index",
	"quantitative"
], td = /* @__PURE__ */ new Set([
	"rule",
	"arrow",
	"link"
]), nd = "__trianglePlotAspect";
function rd(e) {
	if (!(e && Tu(e))) {
		for (; e; e = e.dataParent) if (id(e.spec) !== void 0) return e;
	}
}
function id(e) {
	return e && "projection" in e ? e.projection : void 0;
}
function ad(e) {
	let t = id(e);
	if (t !== void 0) {
		if (t === null) return null;
		if (t === "triangle") return "up";
		if (t.type === "triangle") {
			let { direction: e } = t;
			if (e === "up" || e === "down") return e;
		}
		throw Error("Unknown view projection: " + JSON.stringify(t));
	}
}
function od(e) {
	return ad(rd(e)?.spec) ?? void 0;
}
function sd(e, t, n) {
	let r = ad(e);
	if (r === null || !r && !od(t)) return e;
	let i = $(e, { ...e });
	if (r ? i.scales = {
		...e.scales,
		y: {
			type: "linear",
			domain: { expr: `${nd} > 0 ? [0, 2 * ${nd} * abs(invert('x', 1) - invert('x', 0))] : [0, 1]` },
			nice: !1,
			clamp: !1,
			reverse: r === "down",
			round: !1,
			zoom: !1
		}
	} : e.scales?.y && (i.scales = { ...e.scales }, delete i.scales.y), e.axes?.y && (i.axes = { ...e.axes }, delete i.axes.y), !Gu(i)) return i;
	let a = i.mark, o = typeof a == "string" ? a : a.type;
	if (o === "raster") return i;
	if (o === "rect" || o === "tick") throw Error(`The ${o} mark does not support triangle projection. Set projection to null to place it in the frame.`);
	i.mark = $(typeof a == "object" ? a : e, {
		...typeof a == "string" ? { type: a } : a,
		clip: !0
	});
	let { x: s, y: c, x2: l, y2: u } = {
		...n && t?.getEncoding(),
		...e.encoding
	};
	if (!s || !("type" in s) || !ed.includes(s.type)) throw Error("Triangle projection requires an x encoding of type locus, index, or quantitative.");
	let d = s.type, f = /* @__PURE__ */ new Set(), [p, m] = cd(s, c, d, f);
	if (i.encoding = {
		...e.encoding,
		x: $(s, {
			type: d,
			expr: p,
			band: 0,
			buildIndex: !1,
			axis: s.axis,
			scale: "scale" in s ? s.scale : void 0,
			title: s.title ?? null
		}),
		y: $(c, {
			type: "quantitative",
			expr: m,
			axis: null
		})
	}, td.has(o) || o === "text" && (l || u)) {
		let e = o === "link";
		if (!e && !l && !u) throw Error(`A projected ${o} requires an x2 or y2 endpoint.`);
		let [t, n] = cd(l ?? (e ? { datum: 0 } : s), u ?? (e ? { datum: 0 } : c), d, f);
		i.encoding.x2 = $(l ?? s, {
			expr: t,
			band: 0
		}), i.encoding.y2 = $(u ?? c, { expr: n });
	}
	return i.transform = [...e.transform ?? [], {
		type: "filter",
		expr: Array.from(f, (e) => `isNumber(${e}) && isFinite(${e})`).join(" && ")
	}], i;
}
function cd(e, t, n, r) {
	let i = ld(e, n, "x"), a = ld(t, n, "y");
	r.add(i), r.add(a);
	let o = `(${i} + ${a}) / 2`;
	return [n === "quantitative" ? o : `floor(${o})`, `${a} - ${i}`];
}
function ld(e, t, n) {
	if (e && !("condition" in e) && (!("type" in e) || e.type === void 0 || e.type === t) && (!("scale" in e) || e.scale !== null)) {
		if ("field" in e) return ud(e.field);
		if ("expr" in e) return `(${e.expr})`;
		if ("chrom" in e && t === "locus") {
			let t = ud(e.chrom), n = e.pos ? ud(e.pos) : "0";
			return `(isValid(${t}) && isNumber(${n}) && isFinite(${n}) ? linearize('x', {chrom: ${t}, pos: ${n} - ${e.offset ?? 0}}) : null)`;
		}
		if ("datum" in e) {
			if (typeof e.datum == "number") return JSON.stringify(e.datum);
			if (t === "locus" && e.datum && typeof e.datum == "object" && "chrom" in e.datum) return `linearize('x', ${JSON.stringify(e.datum)})`;
		}
	}
	throw Error(`Triangle projection needs a ${t} coordinate on ${n}. Use projection: null for frame-relative positions.`);
}
function ud(e) {
	return "datum" + we(e).map((e) => `[${JSON.stringify(e)}]`).join("");
}
function dd(e) {
	let t = rd(e);
	if (!t || !ad(t.spec)) return;
	let n = e.getScaleResolution("x");
	if (!n || n !== t.getScaleResolution("x")) throw new bu("Triangle projection requires one shared x scale.", e);
	if (fd(n.getScale(), e), e.getMarkType() !== "raster" && e.getScaleResolution("y") !== t.getScaleResolution("y")) throw new bu("Triangle projection uses one derived y scale.", e);
}
function fd(e, t) {
	if (!Au(e)) throw new bu("Triangle projection requires an unrounded, unclamped linear scale or an unpadded index or locus scale without gaps.", t);
}
//#endregion
export { Ol as $, A as $n, ko as $t, yu as A, ra as An, nl as At, Q as B, Na as Bn, Do as Bt, Nu as C, qa as Cn, ul as Ct, Tu as D, oa as Dn, al as Dt, wu as E, aa as En, ol as Et, mu as F, Yi as Fn, Hc as Ft, uu as G, Da as Gn, Go as Gt, ru as H, Aa as Hn, _o as Ht, $ as I, Xi as In, bo as It, eu as J, Ma as Jn, Jo as Jt, ou as K, ka as Kn, Wo as Kt, cu as L, na as Ln, ho as Lt, _u as M, ea as Mn, Yc as Mt, gu as N, ta as Nn, Jc as Nt, Su as O, $i as On, rl as Ot, pu as P, Qi as Pn, Kc as Pt, jl as Q, sr as Qn, qo as Qt, su as R, Zi as Rn, po as Rt, ju as S, Ja as Sn, El as St, Cu as T, Va as Tn, el as Tt, nu as U, Ta as Un, vo as Ut, au as V, ja as Vn, Xo as Vt, du as W, Ea as Wn, zo as Wt, Vl as X, Ba as Xn, Ko as Xt, Gl as Y, I as Yn, Oo as Yt, Il as Z, ai as Zn, Co as Zt, Lu as _, Xa as _n, Re as _r, Ml as _t, dd as a, Uo as an, y as ar, Bl as at, ku as b, Ga as bn, wl as bt, Ju as c, Bo as cn, lt as cr, ql as ct, Ku as d, co as dn, tt as dr, Jl as dt, So as en, C as er, Dl as et, qu as f, eo as fn, Ye as fr, Rl as ft, Iu as g, ao as gn, Le as gr, Xl as gt, Xu as h, Qa as hn, Ue as hr, Al as ht, sd as i, Io as in, vt as ir, Yl as it, vu as j, ia as jn, Xc as jt, bu as k, Ji as kn, il as kt, Zu as l, oo as ln, at as lr, zl as lt, Gu as m, Ya as mn, v as mr, Pl as mt, od as n, Ro as nn, Ct as nr, kl as nt, fd as o, xo as on, ut as or, Zl as ot, $u as p, io as pn, Je as pr, Nl as pt, tu as q, Oa as qn, wo as qt, ad as r, Lo as rn, xt as rr, Fl as rt, Qu as s, Mo as sn, ct as sr, Ll as st, nd as t, Eo as tn, Kt as tr, Ql as tt, Yu as u, uo as un, it as ur, Kl as ut, Pu as v, Za as vn, $l as vt, Ou as w, Ka as wn, bl as wt, Au as x, Ua as xn, Tl as xt, Mu as y, no as yn, Cl as yt, iu as z, Ki as zn, To as zt };
