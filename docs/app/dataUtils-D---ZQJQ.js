import { $ as e, B as t, H as n, J as r, K as i, U as a, V as o, W as s, X as c, Y as l, Z as u, a as d, at as f, d as ee, et as p, f as te, g as m, h, i as g, it as _, l as ne, m as re, n as v, o as ie, p as ae, r as y, rt as b, s as oe, t as x, tt as se, u as ce, z as le } from "./defaultLocale-XlQSw-4m.js";
import { t as ue } from "./dataSource-Dr6VyZh4.js";
//#region ../../node_modules/vega-util/build/extend.js
function S(e, ...t) {
	for (let n of t) for (let t in n) e[t] = n[t];
	return e;
}
//#endregion
//#region ../../node_modules/vega-util/build/isDate.js
function de(e) {
	return Object.prototype.toString.call(e) === "[object Date]";
}
//#endregion
//#region ../../node_modules/vega-util/build/isIterable.js
function fe(e) {
	return e != null && u(e[Symbol.iterator]);
}
//#endregion
//#region ../../node_modules/vega-util/build/isNumber.js
function pe(e) {
	return typeof e == "number";
}
//#endregion
//#region ../../node_modules/vega-util/build/toBoolean.js
function me(e) {
	return e == null || e === "" ? null : !e || e === "false" || e === "0" ? !1 : !!e;
}
//#endregion
//#region ../../node_modules/vega-util/build/toDate.js
var he = (e) => pe(e) || de(e) ? e : Date.parse(e);
function ge(e, t) {
	return t ||= he, e == null || e === "" ? null : t(e);
}
//#endregion
//#region ../../node_modules/vega-util/build/toString.js
function _e(e) {
	return e == null || e === "" ? null : e + "";
}
//#endregion
//#region ../../node_modules/d3-dsv/src/dsv.js
var C = {}, w = {}, T = 34, E = 10, D = 13;
function O(e) {
	return Function("d", "return {" + e.map(function(e, t) {
		return JSON.stringify(e) + ": d[" + t + "] || \"\"";
	}).join(",") + "}");
}
function ve(e, t) {
	var n = O(e);
	return function(r, i) {
		return t(n(r), i, e);
	};
}
function k(e) {
	var t = Object.create(null), n = [];
	return e.forEach(function(e) {
		for (var r in e) r in t || n.push(t[r] = r);
	}), n;
}
function A(e, t) {
	var n = e + "", r = n.length;
	return r < t ? Array(t - r + 1).join(0) + n : n;
}
function ye(e) {
	return e < 0 ? "-" + A(-e, 6) : e > 9999 ? "+" + A(e, 6) : A(e, 4);
}
function be(e) {
	var t = e.getUTCHours(), n = e.getUTCMinutes(), r = e.getUTCSeconds(), i = e.getUTCMilliseconds();
	return isNaN(e) ? "Invalid Date" : ye(e.getUTCFullYear(), 4) + "-" + A(e.getUTCMonth() + 1, 2) + "-" + A(e.getUTCDate(), 2) + (i ? "T" + A(t, 2) + ":" + A(n, 2) + ":" + A(r, 2) + "." + A(i, 3) + "Z" : r ? "T" + A(t, 2) + ":" + A(n, 2) + ":" + A(r, 2) + "Z" : n || t ? "T" + A(t, 2) + ":" + A(n, 2) + "Z" : "");
}
function j(e) {
	var t = RegExp("[\"" + e + "\n\r]"), n = e.charCodeAt(0);
	function r(e, t) {
		var n, r, a = i(e, function(e, i) {
			if (n) return n(e, i - 1);
			r = e, n = t ? ve(e, t) : O(e);
		});
		return a.columns = r || [], a;
	}
	function i(e, t) {
		var r = [], i = e.length, a = 0, o = 0, s, c = i <= 0, l = !1;
		e.charCodeAt(i - 1) === E && --i, e.charCodeAt(i - 1) === D && --i;
		function u() {
			if (c) return w;
			if (l) return l = !1, C;
			var t, r = a, o;
			if (e.charCodeAt(r) === T) {
				for (; a++ < i && e.charCodeAt(a) !== T || e.charCodeAt(++a) === T;);
				return (t = a) >= i ? c = !0 : (o = e.charCodeAt(a++)) === E ? l = !0 : o === D && (l = !0, e.charCodeAt(a) === E && ++a), e.slice(r + 1, t - 1).replace(/""/g, "\"");
			}
			for (; a < i;) {
				if ((o = e.charCodeAt(t = a++)) === E) l = !0;
				else if (o === D) l = !0, e.charCodeAt(a) === E && ++a;
				else if (o !== n) continue;
				return e.slice(r, t);
			}
			return c = !0, e.slice(r, i);
		}
		for (; (s = u()) !== w;) {
			for (var d = []; s !== C && s !== w;) d.push(s), s = u();
			t && (d = t(d, o++)) == null || r.push(d);
		}
		return r;
	}
	function a(t, n) {
		return t.map(function(t) {
			return n.map(function(e) {
				return u(t[e]);
			}).join(e);
		});
	}
	function o(t, n) {
		return n ??= k(t), [n.map(u).join(e)].concat(a(t, n)).join("\n");
	}
	function s(e, t) {
		return t ??= k(e), a(e, t).join("\n");
	}
	function c(e) {
		return e.map(l).join("\n");
	}
	function l(t) {
		return t.map(u).join(e);
	}
	function u(e) {
		return e == null ? "" : e instanceof Date ? be(e) : t.test(e += "") ? "\"" + e.replace(/"/g, "\"\"") + "\"" : e;
	}
	return {
		parse: r,
		parseRows: i,
		format: o,
		formatBody: s,
		formatRows: c,
		formatRow: l,
		formatValue: u
	};
}
//#endregion
//#region ../../node_modules/topojson-client/src/identity.js
function xe(e) {
	return e;
}
//#endregion
//#region ../../node_modules/topojson-client/src/transform.js
function Se(e) {
	if (e == null) return xe;
	var t, n, r = e.scale[0], i = e.scale[1], a = e.translate[0], o = e.translate[1];
	return function(e, s) {
		s || (t = n = 0);
		var c = 2, l = e.length, u = Array(l);
		for (u[0] = (t += e[0]) * r + a, u[1] = (n += e[1]) * i + o; c < l;) u[c] = e[c], ++c;
		return u;
	};
}
//#endregion
//#region ../../node_modules/topojson-client/src/reverse.js
function Ce(e, t) {
	for (var n, r = e.length, i = r - t; i < --r;) n = e[i], e[i++] = e[r], e[r] = n;
}
//#endregion
//#region ../../node_modules/topojson-client/src/feature.js
function we(e, t) {
	return typeof t == "string" && (t = e.objects[t]), t.type === "GeometryCollection" ? {
		type: "FeatureCollection",
		features: t.geometries.map(function(t) {
			return M(e, t);
		})
	} : M(e, t);
}
function M(e, t) {
	var n = t.id, r = t.bbox, i = t.properties == null ? {} : t.properties, a = N(e, t);
	return n == null && r == null ? {
		type: "Feature",
		properties: i,
		geometry: a
	} : r == null ? {
		type: "Feature",
		id: n,
		properties: i,
		geometry: a
	} : {
		type: "Feature",
		id: n,
		bbox: r,
		properties: i,
		geometry: a
	};
}
function N(e, t) {
	var n = Se(e.transform), r = e.arcs;
	function i(e, t) {
		t.length && t.pop();
		for (var i = r[e < 0 ? ~e : e], a = 0, o = i.length; a < o; ++a) t.push(n(i[a], a));
		e < 0 && Ce(t, o);
	}
	function a(e) {
		return n(e);
	}
	function o(e) {
		for (var t = [], n = 0, r = e.length; n < r; ++n) i(e[n], t);
		return t.length < 2 && t.push(t[0]), t;
	}
	function s(e) {
		for (var t = o(e); t.length < 4;) t.push(t[0]);
		return t;
	}
	function c(e) {
		return e.map(s);
	}
	function l(e) {
		var t = e.type, n;
		switch (t) {
			case "GeometryCollection": return {
				type: t,
				geometries: e.geometries.map(l)
			};
			case "Point":
				n = a(e.coordinates);
				break;
			case "MultiPoint":
				n = e.coordinates.map(a);
				break;
			case "LineString":
				n = o(e.arcs);
				break;
			case "MultiLineString":
				n = e.arcs.map(o);
				break;
			case "Polygon":
				n = c(e.arcs);
				break;
			case "MultiPolygon":
				n = e.arcs.map(c);
				break;
			default: return null;
		}
		return {
			type: t,
			coordinates: n
		};
	}
	return l(t);
}
//#endregion
//#region ../../node_modules/topojson-client/src/stitch.js
function Te(e, t) {
	var n = {}, r = {}, i = {}, a = [], o = -1;
	t.forEach(function(n, r) {
		var i = e.arcs[n < 0 ? ~n : n], a;
		i.length < 3 && !i[1][0] && !i[1][1] && (a = t[++o], t[o] = n, t[r] = a);
	}), t.forEach(function(e) {
		var t = s(e), n = t[0], a = t[1], o, c;
		if (o = i[n]) {
			if (delete i[o.end], o.push(e), o.end = a, c = r[a]) {
				delete r[c.start];
				var l = c === o ? o : o.concat(c);
				r[l.start = o.start] = i[l.end = c.end] = l;
			} else r[o.start] = i[o.end] = o;
		} else if (o = r[a]) {
			if (delete r[o.start], o.unshift(e), o.start = n, c = i[n]) {
				delete i[c.end];
				var u = c === o ? o : c.concat(o);
				r[u.start = c.start] = i[u.end = o.end] = u;
			} else r[o.start] = i[o.end] = o;
		} else o = [e], r[o.start = n] = i[o.end = a] = o;
	});
	function s(t) {
		var n = e.arcs[t < 0 ? ~t : t], r = n[0], i;
		return e.transform ? (i = [0, 0], n.forEach(function(e) {
			i[0] += e[0], i[1] += e[1];
		})) : i = n[n.length - 1], t < 0 ? [i, r] : [r, i];
	}
	function c(e, t) {
		for (var r in e) {
			var i = e[r];
			delete t[i.start], delete i.start, delete i.end, i.forEach(function(e) {
				n[e < 0 ? ~e : e] = 1;
			}), a.push(i);
		}
	}
	return c(i, r), c(r, i), t.forEach(function(e) {
		n[e < 0 ? ~e : e] || a.push([e]);
	}), a;
}
//#endregion
//#region ../../node_modules/topojson-client/src/mesh.js
function Ee(e) {
	return N(e, De.apply(this, arguments));
}
function De(e, t, n) {
	var r, i, a;
	if (arguments.length > 1) r = Oe(e, t, n);
	else for (i = 0, r = Array(a = e.arcs.length); i < a; ++i) r[i] = i;
	return {
		type: "MultiLineString",
		arcs: Te(e, r)
	};
}
function Oe(e, t, n) {
	var r = [], i = [], a;
	function o(e) {
		var t = e < 0 ? ~e : e;
		(i[t] || (i[t] = [])).push({
			i: e,
			g: a
		});
	}
	function s(e) {
		e.forEach(o);
	}
	function c(e) {
		e.forEach(s);
	}
	function l(e) {
		e.forEach(c);
	}
	function u(e) {
		switch (a = e, e.type) {
			case "GeometryCollection":
				e.geometries.forEach(u);
				break;
			case "LineString":
				s(e.arcs);
				break;
			case "MultiLineString":
			case "Polygon":
				c(e.arcs);
				break;
			case "MultiPolygon": l(e.arcs);
		}
	}
	return u(t), i.forEach(n == null ? function(e) {
		r.push(e[0].i);
	} : function(e) {
		n(e[0].g, e[e.length - 1].g) && r.push(e[0].i);
	}), r;
}
//#endregion
//#region ../../node_modules/vega-format/build/vega-format.js
function P(e) {
	let t = {};
	return (n) => t[n] || (t[n] = e(n));
}
function ke(e, t) {
	return (n) => {
		let r = e(n), i = r.indexOf(t);
		if (i < 0) return r;
		let a = Ae(r, i), o = a < r.length ? r.slice(a) : "";
		for (; --a > i;) if (r[a] !== "0") {
			++a;
			break;
		}
		return r.slice(0, a) + o;
	};
}
function Ae(e, t) {
	let n = e.lastIndexOf("e"), r;
	if (n > 0) return n;
	for (n = e.length; --n > t;) if (r = e.charCodeAt(n), r >= 48 && r <= 57) return n + 1;
}
function je(e) {
	let n = P(e.format), r = e.formatPrefix;
	return {
		format: n,
		formatPrefix: r,
		formatFloat(e) {
			let t = s(e || ",");
			if (t.precision == null) {
				switch (t.precision = 12, t.type) {
					case "%":
						t.precision -= 2;
						break;
					case "e": --t.precision;
				}
				return ke(n(t), n(".1f")(1)[1]);
			}
			return n(t);
		},
		formatSpan(e, a, c, l) {
			l = s(l ?? ",f");
			let u = i(e, a, c), d = Math.max(Math.abs(e), Math.abs(a)), f;
			if (l.precision == null) switch (l.type) {
				case "s": return isNaN(f = t(u, d)) || (l.precision = f), r(l, d);
				case "":
				case "e":
				case "g":
				case "p":
				case "r":
					isNaN(f = le(u, d)) || (l.precision = f - (l.type === "e"));
					break;
				case "f":
				case "%": isNaN(f = o(u)) || (l.precision = f - (l.type === "%") * 2);
			}
			return n(l);
		}
	};
}
Me();
function Me() {
	return je({
		format: n,
		formatPrefix: a
	});
}
function F(e, t, n) {
	n ||= {}, p(n) || f(`Invalid time multi-format specifier: ${n}`);
	let r = t(te), i = t(ne), a = t(oe), o = t(ie), s = t(ae), c = t(ce), l = t(ee), u = t(re), d = e(n.milliseconds || ".%L"), m = e(n.seconds || ":%S"), h = e(n.minutes || "%I:%M"), g = e(n.hours || "%I %p"), _ = e(n.date || n.day || "%a %d"), v = e(n.week || "%b %d"), y = e(n.month || "%B"), b = e(n.quarter || "%B"), x = e(n.year || "%Y");
	return (e) => (r(e) < e ? d : i(e) < e ? m : a(e) < e ? h : o(e) < e ? g : c(e) < e ? s(e) < e ? _ : v : u(e) < e ? l(e) < e ? y : b : x)(e);
}
function I(e) {
	let t = P(e.format), n = P(e.utcFormat);
	return {
		timeFormat: (e) => l(e) ? t(e) : F(t, h, e),
		utcFormat: (e) => l(e) ? n(e) : F(n, m, e),
		timeParse: P(e.parse),
		utcParse: P(e.utcParse)
	};
}
var L;
Ne();
function Ne() {
	return L = I({
		format: x,
		parse: v,
		utcFormat: y,
		utcParse: g
	});
}
function Pe(e) {
	return I(d(e));
}
function Fe(e) {
	return arguments.length ? L = Pe(e) : L;
}
//#endregion
//#region ../../node_modules/vega-loader/build/vega-loader.browser.js
var Ie = /^(data:|([A-Za-z]+:)?\/\/)/, Le = /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp|file|data):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i, Re = /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205f\u3000]/g, ze = "file://";
function Be(e) {
	return (t) => ({
		options: t || {},
		sanitize: He,
		load: Ve,
		fileAccess: !1,
		file: Ue(e),
		http: Ge
	});
}
async function Ve(e, t) {
	let n = await this.sanitize(e, t), r = n.href;
	return n.localFile ? this.file(r) : this.http(r, t?.http);
}
async function He(e, t) {
	t = S({}, this.options, t);
	let n = this.fileAccess, i = { href: null }, a, o, s, c = Le.test(e.replace(Re, ""));
	(e == null || typeof e != "string" || !c) && f("Sanitize failure, invalid URI: " + r(e));
	let l = Ie.test(e);
	return (s = t.baseURL) && !l && (!e.startsWith("/") && !s.endsWith("/") && (e = "/" + e), e = s + e), o = (a = e.startsWith(ze)) || t.mode === "file" || t.mode !== "http" && !l && n, a ? e = e.slice(7) : e.startsWith("//") && (t.defaultProtocol === "file" ? (e = e.slice(2), o = !0) : e = (t.defaultProtocol || "http") + ":" + e), Object.defineProperty(i, "localFile", { value: !!o }), i.href = e, t.target && (i.target = t.target + ""), t.rel && (i.rel = t.rel + ""), t.context === "image" && t.crossOrigin && (i.crossOrigin = t.crossOrigin + ""), i;
}
function Ue(e) {
	return e ? (t) => new Promise((n, r) => {
		e.readFile(t, (e, t) => {
			e ? r(e) : n(t);
		});
	}) : We;
}
async function We() {
	f("No file system access.");
}
async function Ge(e, t) {
	let n = S({}, this.options.http, t), r = t && t.response, i = await fetch(e, n);
	return i.ok ? u(i[r]) ? i[r]() : i.text() : f(i.status + "" + i.statusText);
}
var Ke = (e) => e != null && e === e, qe = (e) => e === "true" || e === "false" || e === !0 || e === !1, Je = (e) => !Number.isNaN(Date.parse(e)), R = (e) => !Number.isNaN(+e) && !(e instanceof Date), Ye = (e) => R(e) && Number.isInteger(+e), z = {
	boolean: me,
	integer: e,
	number: e,
	date: ge,
	string: _e,
	unknown: b
}, B = [
	qe,
	Ye,
	R,
	Je
], Xe = [
	"boolean",
	"integer",
	"number",
	"date"
];
function V(e, t) {
	if (!e || !e.length) return "unknown";
	let n = e.length, r = B.length, i = B.map((e, t) => t + 1);
	for (let a = 0, o = 0, s, c; a < n; ++a) for (c = t ? e[a][t] : e[a], s = 0; s < r; ++s) if (i[s] && Ke(c) && !B[s](c) && (i[s] = 0, ++o, o === B.length)) return "string";
	return Xe[i.reduce((e, t) => e === 0 ? t : e, 0) - 1];
}
function Ze(e, t) {
	return t.reduce((t, n) => (t[n] = V(e, n), t), {});
}
function H(e) {
	let t = function(t, n) {
		let r = { delimiter: e };
		return U(t, n ? S(n, r) : r);
	};
	return t.responseType = "text", t;
}
function U(e, t) {
	return t.header && (e = t.header.map(r).join(t.delimiter) + "\n" + e), j(t.delimiter).parse(e + "");
}
U.responseType = "text";
function Qe(e) {
	return typeof Buffer == "function" && u(Buffer.isBuffer) ? Buffer.isBuffer(e) : !1;
}
function W(e, t) {
	let n = t && t.property ? _(t.property) : b;
	return p(e) && !Qe(e) ? $e(n(e), t) : n(JSON.parse(e));
}
W.responseType = "json";
function $e(e, t) {
	return !se(e) && fe(e) && (e = [...e]), t && t.copy ? JSON.parse(JSON.stringify(e)) : e;
}
var et = {
	interior: (e, t) => e !== t,
	exterior: (e, t) => e === t
};
function G(e, t) {
	let n, r, i, a;
	return e = W(e, t), t && t.feature ? (n = we, i = t.feature) : t && t.mesh ? (n = Ee, i = t.mesh, a = et[t.filter]) : f("Missing TopoJSON feature or mesh parameter."), r = (r = e.objects[i]) ? n(e, r, a) : f("Invalid TopoJSON object: " + i), r && r.features || [r];
}
G.responseType = "json";
var K = {
	dsv: U,
	csv: H(","),
	tsv: H("	"),
	json: W,
	topojson: G
};
function q(e, t) {
	return arguments.length > 1 ? (K[e] = t, this) : c(K, e) ? K[e] : null;
}
function J(e, t, n, r) {
	t ||= {};
	let i = q(t.type || "json");
	return i || f("Unknown data format type: " + t.type), e = i(e, t), t.parse && tt(e, t.parse, n, r), c(e, "columns") && delete e.columns, e;
}
function tt(e, t, n, r) {
	if (!e.length) return;
	let i = Fe();
	n ||= i.timeParse, r ||= i.utcParse;
	let a = e.columns || Object.keys(e[0]), o, s, c, l, u, d;
	t === "auto" && (t = Ze(e, a)), a = Object.keys(t);
	let f = a.map((e) => {
		let i = t[e], a, o;
		if (i && (i.startsWith("date:") || i.startsWith("utc:"))) return a = i.split(/:(.+)?/, 2), o = a[1], (o[0] === "'" && o[o.length - 1] === "'" || o[0] === "\"" && o[o.length - 1] === "\"") && (o = o.slice(1, -1)), (a[0] === "utc" ? r : n)(o);
		if (!z[i]) throw Error("Illegal format pattern: " + e + ":" + i);
		return z[i];
	});
	for (c = 0, u = e.length, d = a.length; c < u; ++c) for (o = e[c], l = 0; l < d; ++l) s = a[l], o[s] = f[l](o[s]);
}
var nt = Be(null);
//#endregion
//#region ../core/src/data/sources/inlineSource.js
function Y(e) {
	return "values" in e;
}
var rt = class extends ue {
	constructor(e, t) {
		if (super(t), this.params = e, typeof e.values == "string" && !e?.format?.type) throw Error("Data format type (csv, dsv, ...) must be specified if a string is provided!");
	}
	get label() {
		return "inlineSource";
	}
	get supportsDictionaryEncoding() {
		return !0;
	}
	isTrivial() {
		let e = this.params.values, t = Array.isArray(e) ? e[0] : e;
		return !!(t && Object.keys(t).length == 0 && t.constructor === Object);
	}
	updateDynamicData(e) {
		this.#e(e);
	}
	loadSynchronously() {
		this.#e(this.params.values);
	}
	#e(e) {
		let t = [], n = (e) => e;
		if (Array.isArray(e)) e.length > 0 && (t = e, n = dt(e[0]));
		else if (typeof e == "object") t = [e];
		else if (typeof e == "string") t = J(e, Q(Z(this.params)));
		else throw Error("\"values\" in data configuration is not an array, object, or a string!");
		this.reset(), this.beginBatch({ type: "file" });
		for (let e of t) this.appendRow(n(e));
		this.complete();
	}
	async load() {
		this.loadSynchronously();
	}
}, it = /* @__PURE__ */ new Set([
	"csv",
	"tsv",
	"dsv"
]), X = /* @__PURE__ */ new Set([
	"gz",
	"bgz",
	"bgzf"
]), at = /* @__PURE__ */ new Set(["application/gzip", "application/x-gzip"]);
function Z(e, t = []) {
	if (!Y(e) && !$(e)) return;
	let n = { ...e.format };
	if (n.type ??= $(e) && st(t), n.parse === void 0 && gt(n.type) && (n.parse = "auto"), !n.type) throw Error("Format for the data source was not defined and it could not be inferred: " + JSON.stringify(e));
	return n;
}
function Q(e) {
	let t = { ...e };
	return (mt(t) || ht(t)) && t.columns && !("header" in t) && (t.header = t.columns), t;
}
function ot(e) {
	return q(e)?.responseType ?? "text";
}
function st(e) {
	if (Array.isArray(e) && (e = e[0]), e) {
		let t = ut(e).split("/").pop()?.toLowerCase();
		if (!t) return;
		let n = t.split(".");
		for (; n.length > 1 && X.has(n.at(-1));) n.pop();
		let r = n.at(-1);
		if (r && q(r)) return r;
	}
}
function ct(e) {
	let t = ut(e).split("/").pop()?.toLowerCase();
	if (!t) return !1;
	let n = t.split(".").at(-1);
	return !!n && X.has(n);
}
function lt(e) {
	return !!e && at.has(e.split(";")[0].trim().toLowerCase());
}
function ut(e) {
	return e.replace(/[?#].*$/, "");
}
var dt = (e) => typeof e == "object" ? pt : ft, ft = (e) => ({ data: e }), pt = (e) => e;
function mt(e) {
	return e.type == "csv" || e.type == "tsv";
}
function ht(e) {
	return e.type == "dsv";
}
function $(e) {
	return "url" in e;
}
function gt(e) {
	return it.has(e);
}
//#endregion
export { lt as a, Q as c, q as d, V as f, j as g, z as h, mt as i, rt as l, J as m, Z as n, dt as o, nt as p, ct as r, ot as s, st as t, Y as u };
