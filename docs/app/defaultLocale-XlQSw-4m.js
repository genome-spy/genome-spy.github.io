//#region ../../node_modules/vega-util/build/accessor.js
function e(e, t, n) {
	return Object.assign(e, {
		fields: t || [],
		fname: n
	});
}
//#endregion
//#region ../../node_modules/vega-util/build/getter.js
function t(e) {
	return e.length === 1 ? n(e[0]) : r(e);
}
var n = (e) => function(t) {
	return t[e];
}, r = (e) => {
	let t = e.length;
	return function(n) {
		for (let r = 0; r < t; ++r) n = n[e[r]];
		return n;
	};
};
//#endregion
//#region ../../node_modules/vega-util/build/error.js
function i(e) {
	throw Error(e);
}
//#endregion
//#region ../../node_modules/vega-util/build/splitAccessPath.js
function a(e) {
	let t = [], n = e.length, r = null, a = 0, o = "", s, c, l;
	e += "";
	function u() {
		t.push(o + e.substring(s, c)), o = "", s = c + 1;
	}
	for (s = c = 0; c < n; ++c) if (l = e[c], l === "\\") o += e.substring(s, c++), s = c;
	else if (l === r) u(), r = null, a = -1;
	else if (r) continue;
	else s === a && l === "\"" || s === a && l === "'" ? (s = c + 1, r = l) : l === "." && !a ? c > s ? u() : s = c + 1 : l === "[" ? (c > s && u(), a = s = c + 1) : l === "]" && (a || i("Access path missing open bracket: " + e), a > 0 && u(), a = 0, s = c + 1);
	return a && i("Access path missing closing bracket: " + e), r && i("Access path missing closing quote: " + e), c > s && (c++, u()), t;
}
//#endregion
//#region ../../node_modules/vega-util/build/field.js
function o(n, r, i) {
	let o = a(n), s = o.length === 1 ? o[0] : n;
	return e((i && i.get || t)(o), [s], r || s);
}
o("id");
var s = e((e) => e, [], "identity");
e(() => 0, [], "zero"), e(() => 1, [], "one"), e(() => !0, [], "true"), e(() => !1, [], "false");
//#endregion
//#region ../../node_modules/vega-util/build/interpreter.js
var c = /* @__PURE__ */ new Set([
	...Object.getOwnPropertyNames(Object.prototype).filter((e) => typeof Object.prototype[e] == "function"),
	"__proto__",
	"then"
]), l = Array.isArray;
//#endregion
//#region ../../node_modules/vega-util/build/isObject.js
function u(e) {
	return e === Object(e);
}
//#endregion
//#region ../../node_modules/vega-util/build/toNumber.js
function d(e) {
	return e == null || e === "" ? null : +e;
}
//#endregion
//#region ../../node_modules/vega-util/build/array.js
function f(e) {
	return e == null ? [] : l(e) ? e : [e];
}
//#endregion
//#region ../../node_modules/vega-util/build/isFunction.js
function p(e) {
	return typeof e == "function";
}
//#endregion
//#region ../../node_modules/vega-util/build/hasOwnProperty.js
function m(e, t) {
	return Object.hasOwn(e, t);
}
//#endregion
//#region ../../node_modules/vega-util/build/isString.js
function h(e) {
	return typeof e == "string";
}
//#endregion
//#region ../../node_modules/vega-util/build/stringValue.js
function g(e) {
	return l(e) ? `[${e.map((e) => e === null ? "null" : g(e))}]` : u(e) || h(e) ? JSON.stringify(e).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029") : e;
}
//#endregion
//#region ../../node_modules/d3-array/src/ticks.js
var _ = Math.sqrt(50), ee = Math.sqrt(10), v = Math.sqrt(2);
function y(e, t, n) {
	let r = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(r)), a = r / 10 ** i, o = a >= _ ? 10 : a >= ee ? 5 : a >= v ? 2 : 1, s, c, l;
	return i < 0 ? (l = 10 ** -i / o, s = Math.round(e * l), c = Math.round(t * l), s / l < e && ++s, c / l > t && --c, l = -l) : (l = 10 ** i * o, s = Math.round(e / l), c = Math.round(t / l), s * l < e && ++s, c * l > t && --c), c < s && .5 <= n && n < 2 ? y(e, t, n * 2) : [
		s,
		c,
		l
	];
}
function te(e, t, n) {
	if (t = +t, e = +e, n = +n, !(n > 0)) return [];
	if (e === t) return [e];
	let r = t < e, [i, a, o] = r ? y(t, e, n) : y(e, t, n);
	if (!(a >= i)) return [];
	let s = a - i + 1, c = Array(s);
	if (r) {
		if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
		else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
	} else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
	else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
	return c;
}
function b(e, t, n) {
	return t = +t, e = +e, n = +n, y(e, t, n)[2];
}
function ne(e, t, n) {
	t = +t, e = +e, n = +n;
	let r = t < e, i = r ? b(t, e, n) : b(e, t, n);
	return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
//#endregion
//#region ../../node_modules/d3-format/src/formatDecimal.js
function x(e) {
	return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function S(e, t) {
	if (!isFinite(e) || e === 0) return null;
	var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), r = e.slice(0, n);
	return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
//#endregion
//#region ../../node_modules/d3-format/src/exponent.js
function C(e) {
	return e = S(Math.abs(e)), e ? e[1] : NaN;
}
//#endregion
//#region ../../node_modules/d3-format/src/formatGroup.js
function re(e, t) {
	return function(n, r) {
		for (var i = n.length, a = [], o = 0, s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));) s = e[o = (o + 1) % e.length];
		return a.reverse().join(t);
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/formatNumerals.js
function ie(e) {
	return function(t) {
		return t.replace(/[0-9]/g, function(t) {
			return e[+t];
		});
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/formatSpecifier.js
var ae = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function oe(e) {
	if (!(t = ae.exec(e))) throw Error("invalid format: " + e);
	var t;
	return new se({
		fill: t[1],
		align: t[2],
		sign: t[3],
		symbol: t[4],
		zero: t[5],
		width: t[6],
		comma: t[7],
		precision: t[8] && t[8].slice(1),
		trim: t[9],
		type: t[10]
	});
}
oe.prototype = se.prototype;
function se(e) {
	this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
se.prototype.toString = function() {
	return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
//#endregion
//#region ../../node_modules/d3-format/src/formatTrim.js
function ce(e) {
	out: for (var t = e.length, n = 1, r = -1, i; n < t; ++n) switch (e[n]) {
		case ".":
			r = i = n;
			break;
		case "0":
			r === 0 && (r = n), i = n;
			break;
		default:
			if (!+e[n]) break out;
			r > 0 && (r = 0);
	}
	return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
//#endregion
//#region ../../node_modules/d3-format/src/formatPrefixAuto.js
var le;
function ue(e, t) {
	var n = S(e, t);
	if (!n) return le = void 0, e.toPrecision(t);
	var r = n[0], i = n[1], a = i - (le = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = r.length;
	return a === o ? r : a > o ? r + Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + Array(1 - a).join("0") + S(e, Math.max(0, t + a - 1))[0];
}
//#endregion
//#region ../../node_modules/d3-format/src/formatRounded.js
function de(e, t) {
	var n = S(e, t);
	if (!n) return e + "";
	var r = n[0], i = n[1];
	return i < 0 ? "0." + Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + Array(i - r.length + 2).join("0");
}
//#endregion
//#region ../../node_modules/d3-format/src/formatTypes.js
var fe = {
	"%": (e, t) => (e * 100).toFixed(t),
	b: (e) => Math.round(e).toString(2),
	c: (e) => e + "",
	d: x,
	e: (e, t) => e.toExponential(t),
	f: (e, t) => e.toFixed(t),
	g: (e, t) => e.toPrecision(t),
	o: (e) => Math.round(e).toString(8),
	p: (e, t) => de(e * 100, t),
	r: de,
	s: ue,
	X: (e) => Math.round(e).toString(16).toUpperCase(),
	x: (e) => Math.round(e).toString(16)
};
//#endregion
//#region ../../node_modules/d3-format/src/identity.js
function pe(e) {
	return e;
}
//#endregion
//#region ../../node_modules/d3-format/src/locale.js
var me = Array.prototype.map, he = [
	"y",
	"z",
	"a",
	"f",
	"p",
	"n",
	"µ",
	"m",
	"",
	"k",
	"M",
	"G",
	"T",
	"P",
	"E",
	"Z",
	"Y"
];
function ge(e) {
	var t = e.grouping === void 0 || e.thousands === void 0 ? pe : re(me.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", r = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? pe : ie(me.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", c = e.nan === void 0 ? "NaN" : e.nan + "";
	function l(e, l) {
		e = oe(e);
		var u = e.fill, d = e.align, f = e.sign, p = e.symbol, m = e.zero, h = e.width, g = e.comma, _ = e.precision, ee = e.trim, v = e.type;
		v === "n" ? (g = !0, v = "g") : fe[v] || (_ === void 0 && (_ = 12), ee = !0, v = "g"), (m || u === "0" && d === "=") && (m = !0, u = "0", d = "=");
		var y = (l && l.prefix !== void 0 ? l.prefix : "") + (p === "$" ? n : p === "#" && /[boxX]/.test(v) ? "0" + v.toLowerCase() : ""), te = (p === "$" ? r : /[%p]/.test(v) ? o : "") + (l && l.suffix !== void 0 ? l.suffix : ""), b = fe[v], ne = /[defgprs%]/.test(v);
		_ = _ === void 0 ? 6 : /[gprs]/.test(v) ? Math.max(1, Math.min(21, _)) : Math.max(0, Math.min(20, _));
		function x(e) {
			var n = y, r = te, o, l, p;
			if (v === "c") r = b(e) + r, e = "";
			else {
				e = +e;
				var x = e < 0 || 1 / e < 0;
				if (e = isNaN(e) ? c : b(Math.abs(e), _), ee && (e = ce(e)), x && +e == 0 && f !== "+" && (x = !1), n = (x ? f === "(" ? f : s : f === "-" || f === "(" ? "" : f) + n, r = (v === "s" && !isNaN(e) && le !== void 0 ? he[8 + le / 3] : "") + r + (x && f === "(" ? ")" : ""), ne) {
					for (o = -1, l = e.length; ++o < l;) if (p = e.charCodeAt(o), 48 > p || p > 57) {
						r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r, e = e.slice(0, o);
						break;
					}
				}
			}
			g && !m && (e = t(e, Infinity));
			var S = n.length + e.length + r.length, C = S < h ? Array(h - S + 1).join(u) : "";
			switch (g && m && (e = t(C + e, C.length ? h - r.length : Infinity), C = ""), d) {
				case "<":
					e = n + e + r + C;
					break;
				case "=":
					e = n + C + e + r;
					break;
				case "^":
					e = C.slice(0, S = C.length >> 1) + n + e + r + C.slice(S);
					break;
				default: e = C + n + e + r;
			}
			return a(e);
		}
		return x.toString = function() {
			return e + "";
		}, x;
	}
	function u(e, t) {
		var n = Math.max(-8, Math.min(8, Math.floor(C(t) / 3))) * 3, r = 10 ** -n, i = l((e = oe(e), e.type = "f", e), { suffix: he[8 + n / 3] });
		return function(e) {
			return i(r * e);
		};
	}
	return {
		format: l,
		formatPrefix: u
	};
}
//#endregion
//#region ../../node_modules/d3-format/src/defaultLocale.js
var w, _e, ve;
ye({
	thousands: ",",
	grouping: [3],
	currency: ["$", ""]
});
function ye(e) {
	return w = ge(e), _e = w.format, ve = w.formatPrefix, w;
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionFixed.js
function be(e) {
	return Math.max(0, -C(Math.abs(e)));
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionPrefix.js
function xe(e, t) {
	return Math.max(0, Math.max(-8, Math.min(8, Math.floor(C(t) / 3))) * 3 - C(Math.abs(e)));
}
//#endregion
//#region ../../node_modules/d3-format/src/precisionRound.js
function Se(e, t) {
	return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, C(t) - C(e)) + 1;
}
//#endregion
//#region ../../node_modules/d3-time/src/interval.js
var Ce = /* @__PURE__ */ new Date(), we = /* @__PURE__ */ new Date();
function T(e, t, n, r) {
	function i(t) {
		return e(t = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+t)), t;
	}
	return i.floor = (t) => (e(t = /* @__PURE__ */ new Date(+t)), t), i.ceil = (n) => (e(n = /* @__PURE__ */ new Date(n - 1)), t(n, 1), e(n), n), i.round = (e) => {
		let t = i(e), n = i.ceil(e);
		return e - t < n - e ? t : n;
	}, i.offset = (e, n) => (t(e = /* @__PURE__ */ new Date(+e), n == null ? 1 : Math.floor(n)), e), i.range = (n, r, a) => {
		let o = [];
		if (n = i.ceil(n), a = a == null ? 1 : Math.floor(a), !(n < r) || !(a > 0)) return o;
		let s;
		do
			o.push(s = /* @__PURE__ */ new Date(+n)), t(n, a), e(n);
		while (s < n && n < r);
		return o;
	}, i.filter = (n) => T((t) => {
		if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
	}, (e, r) => {
		if (e >= e) {
			if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
			else for (; --r >= 0;) for (; t(e, 1), !n(e););
		}
	}), n && (i.count = (t, r) => (Ce.setTime(+t), we.setTime(+r), e(Ce), e(we), Math.floor(n(Ce, we))), i.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? i.filter(r ? (t) => r(t) % e === 0 : (t) => i.count(0, t) % e === 0) : i)), i;
}
//#endregion
//#region ../../node_modules/d3-time/src/millisecond.js
var E = T(() => {}, (e, t) => {
	e.setTime(+e + t);
}, (e, t) => t - e);
E.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? T((t) => {
	t.setTime(Math.floor(t / e) * e);
}, (t, n) => {
	t.setTime(+t + n * e);
}, (t, n) => (n - t) / e) : E), E.range;
//#endregion
//#region ../../node_modules/d3-time/src/duration.js
var D = 1e3, O = D * 60, k = O * 60, A = k * 24, Te = A * 7, Ee = A * 30, De = A * 365, Oe = T((e) => {
	e.setTime(e - e.getMilliseconds());
}, (e, t) => {
	e.setTime(+e + t * D);
}, (e, t) => (t - e) / D, (e) => e.getUTCSeconds());
Oe.range;
//#endregion
//#region ../../node_modules/d3-time/src/minute.js
var ke = T((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * D);
}, (e, t) => {
	e.setTime(+e + t * O);
}, (e, t) => (t - e) / O, (e) => e.getMinutes());
ke.range;
var Ae = T((e) => {
	e.setUTCSeconds(0, 0);
}, (e, t) => {
	e.setTime(+e + t * O);
}, (e, t) => (t - e) / O, (e) => e.getUTCMinutes());
Ae.range;
//#endregion
//#region ../../node_modules/d3-time/src/hour.js
var je = T((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * D - e.getMinutes() * O);
}, (e, t) => {
	e.setTime(+e + t * k);
}, (e, t) => (t - e) / k, (e) => e.getHours());
je.range;
var Me = T((e) => {
	e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
	e.setTime(+e + t * k);
}, (e, t) => (t - e) / k, (e) => e.getUTCHours());
Me.range;
//#endregion
//#region ../../node_modules/d3-time/src/day.js
var j = T((e) => e.setHours(0, 0, 0, 0), (e, t) => e.setDate(e.getDate() + t), (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * O) / A, (e) => e.getDate() - 1);
j.range;
var M = T((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / A, (e) => e.getUTCDate() - 1);
M.range;
var Ne = T((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / A, (e) => Math.floor(e / A));
Ne.range;
//#endregion
//#region ../../node_modules/d3-time/src/week.js
function N(e) {
	return T((t) => {
		t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setDate(e.getDate() + t * 7);
	}, (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * O) / Te);
}
var Pe = N(0), P = N(1), Fe = N(2), Ie = N(3), F = N(4), Le = N(5), Re = N(6);
Pe.range, P.range, Fe.range, Ie.range, F.range, Le.range, Re.range;
function I(e) {
	return T((t) => {
		t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setUTCDate(e.getUTCDate() + t * 7);
	}, (e, t) => (t - e) / Te);
}
var ze = I(0), L = I(1), Be = I(2), Ve = I(3), R = I(4), He = I(5), Ue = I(6);
ze.range, L.range, Be.range, Ve.range, R.range, He.range, Ue.range;
//#endregion
//#region ../../node_modules/d3-time/src/month.js
var We = T((e) => {
	e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
We.range;
var Ge = T((e) => {
	e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
Ge.range;
//#endregion
//#region ../../node_modules/d3-time/src/year.js
var z = T((e) => {
	e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
z.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : T((t) => {
	t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, n) => {
	t.setFullYear(t.getFullYear() + n * e);
}), z.range;
var B = T((e) => {
	e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
B.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : T((t) => {
	t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
	t.setUTCFullYear(t.getUTCFullYear() + n * e);
}), B.range;
//#endregion
//#region ../../node_modules/vega-time/build/vega-time.js
var V = "year", Ke = "quarter", H = "month", U = "week", W = "isoweek", G = "date", qe = "dayofyear", K = "hours", q = "minutes", J = "seconds", Y = "milliseconds";
[
	V,
	Ke,
	H,
	U,
	W,
	G,
	"day",
	qe,
	K,
	q,
	J,
	Y
].reduce((e, t, n) => (e[t] = 1 + n, e), {}), U + "", V + W, W + "", U + "", V + W, W + "";
var Je = {
	[V]: z,
	[Ke]: We.every(3),
	[H]: We,
	[U]: Pe,
	[W]: P,
	[G]: j,
	day: j,
	[qe]: j,
	[K]: je,
	[q]: ke,
	[J]: Oe,
	[Y]: E
}, Ye = {
	[V]: B,
	[Ke]: Ge.every(3),
	[H]: Ge,
	[U]: ze,
	[W]: L,
	[G]: M,
	day: M,
	[qe]: M,
	[K]: Me,
	[q]: Ae,
	[J]: Oe,
	[Y]: E
};
function Xe(e) {
	return Je[e];
}
function Ze(e) {
	return Ye[e];
}
[
	V,
	H,
	G,
	K,
	q,
	J,
	Y
].slice(0, -1).slice(0, -1).slice(0, -1).slice(0, -1);
//#endregion
//#region ../../node_modules/d3-time-format/src/locale.js
function Qe(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
		return t.setFullYear(e.y), t;
	}
	return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function $e(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
		return t.setUTCFullYear(e.y), t;
	}
	return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function X(e, t, n) {
	return {
		y: e,
		m: t,
		d: n,
		H: 0,
		M: 0,
		S: 0,
		L: 0
	};
}
function et(e) {
	var t = e.dateTime, n = e.date, r = e.time, i = e.periods, a = e.days, o = e.shortDays, s = e.months, c = e.shortMonths, l = at(i), u = ot(i), d = at(a), f = ot(a), p = at(o), m = ot(o), h = at(s), g = ot(s), _ = at(c), ee = ot(c), v = {
		a: le,
		A: ue,
		b: de,
		B: fe,
		c: null,
		d: Dt,
		e: Dt,
		f: Mt,
		g: Ut,
		G: Gt,
		H: Ot,
		I: kt,
		j: At,
		L: jt,
		m: Nt,
		M: Pt,
		p: pe,
		q: me,
		Q: hn,
		s: gn,
		S: Ft,
		u: It,
		U: Lt,
		V: zt,
		w: Bt,
		W: Vt,
		x: null,
		X: null,
		y: Ht,
		Y: Wt,
		Z: Kt,
		"%": mn
	}, y = {
		a: he,
		A: ge,
		b: w,
		B: _e,
		c: null,
		d: qt,
		e: qt,
		f: Qt,
		g: un,
		G: fn,
		H: Jt,
		I: Yt,
		j: Xt,
		L: Zt,
		m: $t,
		M: en,
		p: ve,
		q: ye,
		Q: hn,
		s: gn,
		S: tn,
		u: nn,
		U: rn,
		V: on,
		w: sn,
		W: cn,
		x: null,
		X: null,
		y: ln,
		Y: dn,
		Z: pn,
		"%": mn
	}, te = {
		a: C,
		A: re,
		b: ie,
		B: ae,
		c: oe,
		d: _t,
		e: _t,
		f: Ct,
		g: pt,
		G: ft,
		H: yt,
		I: yt,
		j: vt,
		L: St,
		m: gt,
		M: bt,
		p: S,
		q: ht,
		Q: Tt,
		s: Et,
		S: xt,
		u: ct,
		U: lt,
		V: ut,
		w: st,
		W: dt,
		x: se,
		X: ce,
		y: pt,
		Y: ft,
		Z: mt,
		"%": wt
	};
	v.x = b(n, v), v.X = b(r, v), v.c = b(t, v), y.x = b(n, y), y.X = b(r, y), y.c = b(t, y);
	function b(e, t) {
		return function(n) {
			var r = [], i = -1, a = 0, o = e.length, s, c, l;
			for (n instanceof Date || (n = /* @__PURE__ */ new Date(+n)); ++i < o;) e.charCodeAt(i) === 37 && (r.push(e.slice(a, i)), (c = tt[s = e.charAt(++i)]) == null ? c = s === "e" ? " " : "0" : s = e.charAt(++i), (l = t[s]) && (s = l(n, c)), r.push(s), a = i + 1);
			return r.push(e.slice(a, i)), r.join("");
		};
	}
	function ne(e, t) {
		return function(n) {
			var r = X(1900, void 0, 1), i = x(r, e, n += "", 0), a, o;
			if (i != n.length) return null;
			if ("Q" in r) return new Date(r.Q);
			if ("s" in r) return new Date(r.s * 1e3 + ("L" in r ? r.L : 0));
			if (t && !("Z" in r) && (r.Z = 0), "p" in r && (r.H = r.H % 12 + r.p * 12), r.m === void 0 && (r.m = "q" in r ? r.q : 0), "V" in r) {
				if (r.V < 1 || r.V > 53) return null;
				"w" in r || (r.w = 1), "Z" in r ? (a = $e(X(r.y, 0, 1)), o = a.getUTCDay(), a = o > 4 || o === 0 ? L.ceil(a) : L(a), a = M.offset(a, (r.V - 1) * 7), r.y = a.getUTCFullYear(), r.m = a.getUTCMonth(), r.d = a.getUTCDate() + (r.w + 6) % 7) : (a = Qe(X(r.y, 0, 1)), o = a.getDay(), a = o > 4 || o === 0 ? P.ceil(a) : P(a), a = j.offset(a, (r.V - 1) * 7), r.y = a.getFullYear(), r.m = a.getMonth(), r.d = a.getDate() + (r.w + 6) % 7);
			} else ("W" in r || "U" in r) && ("w" in r || (r.w = "u" in r ? r.u % 7 : +("W" in r)), o = "Z" in r ? $e(X(r.y, 0, 1)).getUTCDay() : Qe(X(r.y, 0, 1)).getDay(), r.m = 0, r.d = "W" in r ? (r.w + 6) % 7 + r.W * 7 - (o + 5) % 7 : r.w + r.U * 7 - (o + 6) % 7);
			return "Z" in r ? (r.H += r.Z / 100 | 0, r.M += r.Z % 100, $e(r)) : Qe(r);
		};
	}
	function x(e, t, n, r) {
		for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
			if (r >= o) return -1;
			if (s = t.charCodeAt(i++), s === 37) {
				if (s = t.charAt(i++), c = te[s in tt ? t.charAt(i++) : s], !c || (r = c(e, n, r)) < 0) return -1;
			} else if (s != n.charCodeAt(r++)) return -1;
		}
		return r;
	}
	function S(e, t, n) {
		var r = l.exec(t.slice(n));
		return r ? (e.p = u.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function C(e, t, n) {
		var r = p.exec(t.slice(n));
		return r ? (e.w = m.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function re(e, t, n) {
		var r = d.exec(t.slice(n));
		return r ? (e.w = f.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function ie(e, t, n) {
		var r = _.exec(t.slice(n));
		return r ? (e.m = ee.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function ae(e, t, n) {
		var r = h.exec(t.slice(n));
		return r ? (e.m = g.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function oe(e, n, r) {
		return x(e, t, n, r);
	}
	function se(e, t, r) {
		return x(e, n, t, r);
	}
	function ce(e, t, n) {
		return x(e, r, t, n);
	}
	function le(e) {
		return o[e.getDay()];
	}
	function ue(e) {
		return a[e.getDay()];
	}
	function de(e) {
		return c[e.getMonth()];
	}
	function fe(e) {
		return s[e.getMonth()];
	}
	function pe(e) {
		return i[+(e.getHours() >= 12)];
	}
	function me(e) {
		return 1 + ~~(e.getMonth() / 3);
	}
	function he(e) {
		return o[e.getUTCDay()];
	}
	function ge(e) {
		return a[e.getUTCDay()];
	}
	function w(e) {
		return c[e.getUTCMonth()];
	}
	function _e(e) {
		return s[e.getUTCMonth()];
	}
	function ve(e) {
		return i[+(e.getUTCHours() >= 12)];
	}
	function ye(e) {
		return 1 + ~~(e.getUTCMonth() / 3);
	}
	return {
		format: function(e) {
			var t = b(e += "", v);
			return t.toString = function() {
				return e;
			}, t;
		},
		parse: function(e) {
			var t = ne(e += "", !1);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcFormat: function(e) {
			var t = b(e += "", y);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcParse: function(e) {
			var t = ne(e += "", !0);
			return t.toString = function() {
				return e;
			}, t;
		}
	};
}
var tt = {
	"-": "",
	_: " ",
	0: "0"
}, Z = /^\s*\d+/, nt = /^%/, rt = /[\\^$*+?|[\]().{}]/g;
function Q(e, t, n) {
	var r = e < 0 ? "-" : "", i = (r ? -e : e) + "", a = i.length;
	return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function it(e) {
	return e.replace(rt, "\\$&");
}
function at(e) {
	return RegExp("^(?:" + e.map(it).join("|") + ")", "i");
}
function ot(e) {
	return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function st(e, t, n) {
	var r = Z.exec(t.slice(n, n + 1));
	return r ? (e.w = +r[0], n + r[0].length) : -1;
}
function ct(e, t, n) {
	var r = Z.exec(t.slice(n, n + 1));
	return r ? (e.u = +r[0], n + r[0].length) : -1;
}
function lt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.U = +r[0], n + r[0].length) : -1;
}
function ut(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.V = +r[0], n + r[0].length) : -1;
}
function dt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.W = +r[0], n + r[0].length) : -1;
}
function ft(e, t, n) {
	var r = Z.exec(t.slice(n, n + 4));
	return r ? (e.y = +r[0], n + r[0].length) : -1;
}
function pt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), n + r[0].length) : -1;
}
function mt(e, t, n) {
	var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
	return r ? (e.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), n + r[0].length) : -1;
}
function ht(e, t, n) {
	var r = Z.exec(t.slice(n, n + 1));
	return r ? (e.q = r[0] * 3 - 3, n + r[0].length) : -1;
}
function gt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.m = r[0] - 1, n + r[0].length) : -1;
}
function _t(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.d = +r[0], n + r[0].length) : -1;
}
function vt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 3));
	return r ? (e.m = 0, e.d = +r[0], n + r[0].length) : -1;
}
function yt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.H = +r[0], n + r[0].length) : -1;
}
function bt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.M = +r[0], n + r[0].length) : -1;
}
function xt(e, t, n) {
	var r = Z.exec(t.slice(n, n + 2));
	return r ? (e.S = +r[0], n + r[0].length) : -1;
}
function St(e, t, n) {
	var r = Z.exec(t.slice(n, n + 3));
	return r ? (e.L = +r[0], n + r[0].length) : -1;
}
function Ct(e, t, n) {
	var r = Z.exec(t.slice(n, n + 6));
	return r ? (e.L = Math.floor(r[0] / 1e3), n + r[0].length) : -1;
}
function wt(e, t, n) {
	var r = nt.exec(t.slice(n, n + 1));
	return r ? n + r[0].length : -1;
}
function Tt(e, t, n) {
	var r = Z.exec(t.slice(n));
	return r ? (e.Q = +r[0], n + r[0].length) : -1;
}
function Et(e, t, n) {
	var r = Z.exec(t.slice(n));
	return r ? (e.s = +r[0], n + r[0].length) : -1;
}
function Dt(e, t) {
	return Q(e.getDate(), t, 2);
}
function Ot(e, t) {
	return Q(e.getHours(), t, 2);
}
function kt(e, t) {
	return Q(e.getHours() % 12 || 12, t, 2);
}
function At(e, t) {
	return Q(1 + j.count(z(e), e), t, 3);
}
function jt(e, t) {
	return Q(e.getMilliseconds(), t, 3);
}
function Mt(e, t) {
	return jt(e, t) + "000";
}
function Nt(e, t) {
	return Q(e.getMonth() + 1, t, 2);
}
function Pt(e, t) {
	return Q(e.getMinutes(), t, 2);
}
function Ft(e, t) {
	return Q(e.getSeconds(), t, 2);
}
function It(e) {
	var t = e.getDay();
	return t === 0 ? 7 : t;
}
function Lt(e, t) {
	return Q(Pe.count(z(e) - 1, e), t, 2);
}
function Rt(e) {
	var t = e.getDay();
	return t >= 4 || t === 0 ? F(e) : F.ceil(e);
}
function zt(e, t) {
	return e = Rt(e), Q(F.count(z(e), e) + (z(e).getDay() === 4), t, 2);
}
function Bt(e) {
	return e.getDay();
}
function Vt(e, t) {
	return Q(P.count(z(e) - 1, e), t, 2);
}
function Ht(e, t) {
	return Q(e.getFullYear() % 100, t, 2);
}
function Ut(e, t) {
	return e = Rt(e), Q(e.getFullYear() % 100, t, 2);
}
function Wt(e, t) {
	return Q(e.getFullYear() % 1e4, t, 4);
}
function Gt(e, t) {
	var n = e.getDay();
	return e = n >= 4 || n === 0 ? F(e) : F.ceil(e), Q(e.getFullYear() % 1e4, t, 4);
}
function Kt(e) {
	var t = e.getTimezoneOffset();
	return (t > 0 ? "-" : (t *= -1, "+")) + Q(t / 60 | 0, "0", 2) + Q(t % 60, "0", 2);
}
function qt(e, t) {
	return Q(e.getUTCDate(), t, 2);
}
function Jt(e, t) {
	return Q(e.getUTCHours(), t, 2);
}
function Yt(e, t) {
	return Q(e.getUTCHours() % 12 || 12, t, 2);
}
function Xt(e, t) {
	return Q(1 + M.count(B(e), e), t, 3);
}
function Zt(e, t) {
	return Q(e.getUTCMilliseconds(), t, 3);
}
function Qt(e, t) {
	return Zt(e, t) + "000";
}
function $t(e, t) {
	return Q(e.getUTCMonth() + 1, t, 2);
}
function en(e, t) {
	return Q(e.getUTCMinutes(), t, 2);
}
function tn(e, t) {
	return Q(e.getUTCSeconds(), t, 2);
}
function nn(e) {
	var t = e.getUTCDay();
	return t === 0 ? 7 : t;
}
function rn(e, t) {
	return Q(ze.count(B(e) - 1, e), t, 2);
}
function an(e) {
	var t = e.getUTCDay();
	return t >= 4 || t === 0 ? R(e) : R.ceil(e);
}
function on(e, t) {
	return e = an(e), Q(R.count(B(e), e) + (B(e).getUTCDay() === 4), t, 2);
}
function sn(e) {
	return e.getUTCDay();
}
function cn(e, t) {
	return Q(L.count(B(e) - 1, e), t, 2);
}
function ln(e, t) {
	return Q(e.getUTCFullYear() % 100, t, 2);
}
function un(e, t) {
	return e = an(e), Q(e.getUTCFullYear() % 100, t, 2);
}
function dn(e, t) {
	return Q(e.getUTCFullYear() % 1e4, t, 4);
}
function fn(e, t) {
	var n = e.getUTCDay();
	return e = n >= 4 || n === 0 ? R(e) : R.ceil(e), Q(e.getUTCFullYear() % 1e4, t, 4);
}
function pn() {
	return "+0000";
}
function mn() {
	return "%";
}
function hn(e) {
	return +e;
}
function gn(e) {
	return Math.floor(e / 1e3);
}
//#endregion
//#region ../../node_modules/d3-time-format/src/defaultLocale.js
var $, _n, vn, yn, bn;
xn({
	dateTime: "%x, %X",
	date: "%-m/%-d/%Y",
	time: "%-I:%M:%S %p",
	periods: ["AM", "PM"],
	days: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	shortDays: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	months: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	shortMonths: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	]
});
function xn(e) {
	return $ = et(e), _n = $.format, vn = $.parse, yn = $.utcFormat, bn = $.utcParse, $;
}
//#endregion
export { d as $, Oe as A, xe as B, j as C, Me as D, je as E, D as F, b as G, _e as H, Te as I, g as J, ne as K, De as L, k as M, O as N, ke as O, Ee as P, f as Q, E as R, ze as S, M as T, ve as U, be as V, oe as W, m as X, h as Y, p as Z, z as _, et as a, i as at, Ge as b, Y as c, Ke as d, u as et, J as f, Ze as g, Xe as h, bn as i, o as it, A as j, Ae as k, q as l, V as m, vn as n, c as nt, G as o, U as p, te as q, yn as r, s as rt, K as s, _n as t, l as tt, H as u, B as v, Ne as w, Pe as x, We as y, Se as z };
