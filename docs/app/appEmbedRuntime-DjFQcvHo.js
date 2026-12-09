import { $ as e, Gn as t, H as n, Jt as r, Mt as i, Nt as a, Q as o, R as s, U as c, Un as l, Wn as u, Xn as d, Y as f, _r as p, at as m, bn as h, cr as g, ct as _, d as v, dr as y, er as b, ft as x, gr as S, gt as C, ht as ee, it as w, lt as te, m as ne, mr as T, nt as E, or as re, ot as ie, rr as D, sr as O, st as ae, tt as oe, ut as k, vt as se } from "./triangleProjection-DRTzMRoM.js";
import { $ as ce, A as le, B as ue, C as de, D as fe, E as pe, F as me, G as he, H as ge, I as _e, J as ve, K as ye, L as be, M as xe, N as Se, O as Ce, P as we, Q as Te, R as Ee, S as De, T as Oe, U as ke, V as Ae, W as je, X as Me, Y as Ne, Z as Pe, _ as Fe, _t as Ie, a as Le, at as Re, b as ze, c as Be, ct as Ve, d as He, dt as A, et as Ue, f as We, ft as Ge, g as Ke, gt as j, h as qe, ht as Je, i as Ye, it as Xe, j as Ze, k as Qe, l as $e, lt as et, m as tt, mt as M, n as nt, nt as rt, o as it, ot as at, p as ot, pt as st, q as ct, r as lt, rt as ut, s as dt, st as ft, t as pt, tt as mt, u as ht, ut as N, v as gt, w as _t, x as vt, y as yt, z as bt } from "./ref-Ce54NrlX.js";
import { G as xt, H as St, q as Ct } from "./defaultLocale-XlQSw-4m.js";
import { c as wt, f as Tt, m as Et, n as Dt, o as Ot, p as kt, s as At } from "./dataUtils-D---ZQJQ.js";
import { c as jt, l as Mt } from "./scaleNull-C5_QU96o.js";
import { L as Nt, j as Pt, s as Ft, z as It } from "./rasterization-Bv7WFLhb.js";
import { n as Lt, t as Rt } from "./deepEqual-BuNZZyLK.js";
import { D as zt, K as Bt, L as Vt, _ as Ht, a as Ut, c as Wt, f as Gt, g as Kt, h as qt, i as Jt, k as Yt, m as Xt, n as Zt, p as Qt, q as $t, r as en, s as tn, t as nn, w as rn, y as an } from "./viewSelectors-D07A8CBT.js";
import { t as on } from "./dataSource-Dr6VyZh4.js";
import { i as sn, o as cn, r as ln } from "./clipOptions-w0Jcfkh9.js";
import { n as un, r as dn, t as fn } from "./url-DCO3vP2S.js";
import { t as pn } from "./debounce-FGbymg9y.js";
import { i as mn, r as hn, t as gn } from "./containerView-D9JH5JJv.js";
import { t as _n } from "./contigNames-BdICKFi0.js";
import { r as vn, t as yn } from "./performanceProfiler-CPLEjApa.js";
//#region ../../node_modules/d3-array/src/array.js
var bn = Array.prototype, xn = bn.slice;
bn.map;
//#endregion
//#region ../../node_modules/d3-array/src/constant.js
function Sn(e) {
	return () => e;
}
//#endregion
//#region ../../node_modules/d3-array/src/nice.js
function Cn(e, t, n) {
	let r;
	for (;;) {
		let i = xt(e, t, n);
		if (i === r || i === 0 || !isFinite(i)) return [e, t];
		i > 0 ? (e = Math.floor(e / i) * i, t = Math.ceil(t / i) * i) : i < 0 && (e = Math.ceil(e * i) / i, t = Math.floor(t * i) / i), r = i;
	}
}
//#endregion
//#region ../../node_modules/d3-array/src/threshold/sturges.js
function wn(e) {
	return Math.max(1, Math.ceil(Math.log(et(e)) / Math.LN2) + 1);
}
//#endregion
//#region ../../node_modules/d3-array/src/bin.js
function Tn() {
	var e = Mt, t = Ve, n = wn;
	function r(r) {
		Array.isArray(r) || (r = Array.from(r));
		var i, a = r.length, o, s, c = Array(a);
		for (i = 0; i < a; ++i) c[i] = e(r[i], i, r);
		var l = t(c), u = l[0], d = l[1], f = n(c, u, d);
		if (!Array.isArray(f)) {
			let e = d, n = +f;
			if (t === Ve && ([u, d] = Cn(u, d, n)), f = Ct(u, d, n), f[0] <= u && (s = xt(u, d, n)), f[f.length - 1] >= d) {
				if (e >= d && t === Ve) {
					let e = xt(u, d, n);
					isFinite(e) && (e > 0 ? d = (Math.floor(d / e) + 1) * e : e < 0 && (d = (Math.ceil(d * -e) + 1) / -e));
				} else f.pop();
			}
		}
		for (var p = f.length, m = 0, h = p; f[m] <= u;) ++m;
		for (; f[h - 1] > d;) --h;
		(m || h < p) && (f = f.slice(m, h), p = h - m);
		var g = Array(p + 1), _;
		for (i = 0; i <= p; ++i) _ = g[i] = [], _.x0 = i > 0 ? f[i - 1] : u, _.x1 = i < p ? f[i] : d;
		if (isFinite(s)) {
			if (s > 0) for (i = 0; i < a; ++i) (o = c[i]) != null && u <= o && o <= d && g[Math.min(p, Math.floor((o - u) / s))].push(r[i]);
			else if (s < 0) {
				for (i = 0; i < a; ++i) if ((o = c[i]) != null && u <= o && o <= d) {
					let e = Math.floor((u - o) * s);
					g[Math.min(p, e + (f[e] <= o))].push(r[i]);
				}
			}
		} else for (i = 0; i < a; ++i) (o = c[i]) != null && u <= o && o <= d && g[T(f, o, 0, p)].push(r[i]);
		return g;
	}
	return r.value = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : Sn(t), r) : e;
	}, r.domain = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : Sn([e[0], e[1]]), r) : t;
	}, r.thresholds = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : Sn(Array.isArray(e) ? xn.call(e) : e), r) : n;
	}, r;
}
//#endregion
//#region ../../node_modules/d3-ease/src/quad.js
function En(e) {
	return ((e *= 2) <= 1 ? e * e : --e * (2 - e) + 1) / 2;
}
//#endregion
//#region ../../node_modules/d3-ease/src/math.js
function Dn(e) {
	return (2 ** (-10 * e) - .0009765625) * 1.0009775171065494;
}
//#endregion
//#region ../../node_modules/d3-ease/src/exp.js
function On(e) {
	return 1 - Dn(e);
}
//#endregion
//#region ../core/src/img/bowtie.svg
var kn = "data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%20fill-rule='evenodd'%20clip-rule='evenodd'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-miterlimit='1.5'%3e%3cpath%20d='M4.7%2021.2s.4%202.3%201.3%203.6C7%2026%209.8%2028%209.8%2028s3.4-2.6%206.4-8.5c0%200%201%20.1%201.9-.4.9-.6.8-.4%201-1.2%200%200%202.9.5%206.6%200%202.1-.3%204.3-1%206.2-2.5%200%200-1.1-1.7-2.5-5.1-.5-1.3-2-1.8-4.6-4.6l-8.2%208.6-11.9%206.9z'%20fill-opacity='.1'/%3e%3cpath%20d='M12.7%2014.8s-4-1.8-12%202.7c0%200%201%203.7%202.5%205.3%201.4%201.5%202.3%203.6%204.6%204.6%200%200%204.7-3%206.9-9.2l3-2s4.7%202.8%2012.6-1.6c0%200-.6-3.3-3-6-2.6-3-3.8-4.7-3.8-4.7s-4.1%202.3-7.5%209.3l-3.3%201.6z'%20fill='%237fbbdd'/%3e%3cpath%20d='M12.4%2015.5c-.7-.5-2.4-.8-4.4-.4-2%20.4-4%201.3-4.8%201.8-.5.3-1.2%201-1.2%201.4%200%20.7.3%201.8.8%202.4.3.3.7.5%201.4.6.8%200%202.5-1.4%203.5-2%201-.6%201.6-.8%202.7-1.2l-2.9%202.4c-1.3%201.2-2.2%201.5-2.4%202.3%200%20.5%200%201.4.5%201.8.4.5.6.8%201.6.8.6%200%201%200%202.6-1.5.9-.9%202.3-3%202.7-3.7.6-1.1%201-2.2.7-3-.2-1-.4-1.4-.8-1.7zM17.4%2014.2c-.3-.5-.9-1.2-.2-2.5l1.9-3c.5-.8%202-2.3%202.6-2.6.6-.4%201.5-.6%202-.2.6.4%201%201%201.3%201.5.4.6.7%201.3.2%202-.7%201-1.6.9-2.8%201.7-1.2.8-1.9%201.2-2.5%201.9l3.8-1.8c1.3-.6%202.7-1.1%203.4-.7.8.5.8.7%201%201.4.3%201-.2%201.9-.8%202.4-.5.6-1.5.9-2.6%201.2-1.4.4-4.5%201-5.8.5-1.3-.5-1.3-1.4-1.5-1.8z'%20fill='%23fff'/%3e%3cpath%20d='M12.7%2014.8s-4-1.8-12%202.7c0%200%201%203.7%202.5%205.3%201.4%201.5%202.3%203.6%204.6%204.6%200%200%204.7-3%206.9-9.2l3-2s4.7%202.8%2012.6-1.6c0%200-.6-3.3-3-6-2.6-3-3.8-4.7-3.8-4.7s-4.1%202.3-7.5%209.3l-3.3%201.6z'%20fill='none'%20stroke='%23000'%20stroke-width='.5'/%3e%3cpath%20d='M12.4%2014.9s2.1-2%203-2c1.1%200%202.3%202.7%202.3%203.5%200%20.8-2.1%202.4-3.1%202.3%200%200%200-1.2-.7-2.6-.8-1.3-1.5-1.2-1.5-1.2z'%20fill='%237fbbdd'/%3e%3cpath%20d='M13.8%2015.3c.9.8.6%202%201.4%201.8%201-.2%201.4-.8%201.3-1.5%200-.7%200-.8-.4-1.6-.3-.7-1-1.1-2-.5-.7.5-1.4%201.3-1.4%201.3s.2-.3%201.1.5z'%20fill='%23fff'/%3e%3cpath%20d='M12.4%2014.9s2.1-2%203-2c1.1%200%202.3%202.7%202.3%203.5%200%20.8-2.1%202.4-3.1%202.3%200%200%200-1.2-.7-2.6-.8-1.3-1.5-1.2-1.5-1.2z'%20fill='none'%20stroke='%23000'%20stroke-width='.5'/%3e%3c/svg%3e", An = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20style='fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5'%20viewBox='0%200%2064%2064'%3e%3cpath%20d='M208.6%20548.2s11.2%2046.2%2031.2%2071c20%2024.9%2079.3%2061.6%2079.3%2061.6S385.6%20623%20438%20498.3c0%200%2018.1%201%2036-11.9%2017.7-12.7%2016.3-7.9%2021-24.8%200%200%2057%206.3%20131-9.7%2041.7-9.1%2084.3-26.3%20121.5-58.8%200%200-25.4-32.9-58-101.7-12.4-26.1-41.9-34.3-98.7-88L438.1%20391.2%20208.6%20548.2Z'%20style='fill-opacity:.11'%20transform='matrix(.10221%20.00684%20-.00671%20.10035%20-8%20-13.2)'/%3e%3cg%20transform='rotate(-35.4%2034.2%2080.8)%20scale(.10057)'%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'%20style='fill:%237fbbdd'/%3e%3cclipPath%20id='a'%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'/%3e%3c/clipPath%3e%3cg%20clip-path='url(%23a)'%3e%3cpath%20d='M386.9%20397.2c-15.6-13.6-51.8-22.4-96.3-16.7-44.5%205.8-93.8%2021.8-111.8%2031.6-10.6%205.7-27.3%2017.3-28.1%2027.2-1.2%2014.2%202.9%2037.8%2015%2052%206%207.2%2014.2%2012.1%2028.1%2014.1%2017.9%202.6%2059-24.8%2081.6-36.2%2024-12%2038.6-14.6%2063-22.2%200%200-47%2031.6-68.2%2047.4-30.6%2022.9-51.6%2028-57.3%2045.5-3.1%209.4-.7%2027.9%207.5%2037.6%209%2011%2012.8%2017.6%2034.2%2020.1%2012.7%201.5%2022%201.2%2059.8-28.6%2021.7-17.2%2055.9-59.2%2067-74.4%2016.2-22%2023.8-43.1%2021.3-59.6-3.7-23.6-8.4-31.3-15.8-37.8Z'%20style='fill:%23fff'%20transform='scale(.88664)%20rotate(31.2%20485%20792.2)'/%3e%3cpath%20d='M484.7%20379c-5.4-11.1-17.6-28.5-.8-53.8a739%20739%200%200%201%2044.2-60.6c13.2-16.3%2046.7-46.2%2059.6-52%2013-6%2033.3-8.7%2044.2.2%2011%209.1%2016.5%2020.6%2023%2032.7%207.4%2013.8%2012.4%2029.3%201.6%2042.8-15.4%2019.2-34.3%2017-61.6%2031.5-27.7%2014.8-42.3%2023.1-55.7%2035.9%200%200%2052.2-21.6%2082-31.2%2029.8-9.7%2059.8-20%2074.8-8.5s14.6%2015.5%2018.4%2031.2c4.7%2019.4-7.2%2038-20.1%2048.6-13%2010.7-34.3%2016-57.4%2021-30.5%206.8-96.6%2015.1-124%202.6-27.5-12.6-24.4-32.8-28.2-40.5Z'%20style='fill:%23fff'%20transform='scale(.87906)%20rotate(31.2%20487.2%20893.5)'/%3e%3c/g%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'%20style='fill:none;stroke:%23000;stroke-width:16.57px'/%3e%3c/g%3e%3cg%20transform='rotate(-4.2%20-78%20211)%20scale(.10057)'%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'%20style='fill:%237fbbdd'/%3e%3cclipPath%20id='b'%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'/%3e%3c/clipPath%3e%3cg%20clip-path='url(%23b)'%3e%3cpath%20d='M413.3%20402.7c17.5%2018.9%2010%2045.7%2028.4%2043.4%2021.7-2.7%2030.9-15.7%2031.6-32.7.7-17-1-19.5-7.1-38-6.1-18.7-18.2-23.2-43.4-18.2-20.8%204.1-17.8%203-24%2010-6.4%207-14.5%2026-14.5%2026s8.4-12.7%2029%209.5Z'%20style='fill:%23fff'%20transform='matrix(.90907%200%200%20.85852%2037%2052.2)'/%3e%3c/g%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'%20style='fill:none;stroke:%23000;stroke-width:16.57px'/%3e%3c/g%3e%3c/svg%3e";
//#endregion
//#region ../app/src/sampleView/metadata/metadataValidation.js
function jn(e, t) {
	let n = /* @__PURE__ */ new Map();
	function r(e, t = 1, r = null) {
		let i = n.get(e);
		i || (i = {
			message: e,
			count: 0,
			cases: []
		}, n.set(e, i)), i.count += t, r && i.cases.push(r);
	}
	let i = new Set(e), a = /* @__PURE__ */ new Set();
	for (let e of t) {
		if (!("sample" in e)) {
			r(Mn);
			continue;
		}
		if (e.sample == null || e.sample === "") {
			r(Nn);
			continue;
		}
		let t = String(e.sample);
		a.has(t) && r(Pn, 1, t), a.add(t);
	}
	return a.size === 0 && r(Fn), n.size > 0 ? { error: Array.from(n.values()) } : { statistics: {
		unknownSamples: a.difference(i),
		notCoveredSamples: i.difference(a),
		samplesInBoth: a.intersection(i)
	} };
}
var Mn = "Missing sample field in metadata record", Nn = "Empty sample field in metadata record", Pn = "Duplicate sample IDs found in metadata", Fn = "No valid samples found in metadata";
//#endregion
//#region ../app/src/utils/escapeSeparator.js
function In(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ln(e, t = "/") {
	let n = In(t);
	return e.replace(new RegExp(n, "g"), "\\" + t);
}
function Rn(e, t = "/") {
	return e.map((e) => Ln(e, t)).join(t);
}
function zn(e, t = "/") {
	if (!t) return [e];
	let n = t, r = [], i = "";
	for (let t = 0; t < e.length; t++) {
		let a = e[t];
		if (a === "\\") {
			if (e.substring(t + 1, t + 1 + n.length) === n) {
				i += n, t += n.length;
				continue;
			}
			i += "\\";
		} else e.substring(t, t + n.length) === n ? (r.push(i), i = "", t += n.length - 1) : i += a;
	}
	return r.push(i), r;
}
//#endregion
//#region ../app/src/utils/dataLayout.js
function Bn(e, t = /* @__PURE__ */ new Set()) {
	if (e.length === 0) return {};
	let n = e[0], r = Object.keys(n).filter((e) => !t.has(e)), i = {};
	for (let t of r) i[t] = e.map((e) => e[t]);
	return i;
}
function Vn(e) {
	let t = Object.keys(e);
	if (t.length === 0) return [];
	let n = e[t[0]]?.length ?? 0;
	for (let r of t) {
		if (!Array.isArray(e[r])) throw Error(`Column "${r}" is not an array`);
		if (e[r].length !== n) throw Error(`All columns must have identical lengths; "${r}" has length ${e[r].length}, expected ${n}`);
	}
	let r = [];
	for (let i = 0; i < n; i++) {
		let n = {};
		for (let r of t) n[r] = e[r][i];
		r.push(n);
	}
	return r;
}
var Hn = "(Root)";
function Un(e) {
	return zn(e, "/").at(-1) ?? "";
}
function Wn(e, t) {
	let n = typeof t == "string" && t.length > 0 ? (e) => zn(e, t) : (e) => [e], r = {
		part: Hn,
		attribute: "",
		path: "",
		children: /* @__PURE__ */ new Map(),
		parent: null
	};
	for (let t of e) {
		let e = n(t), i = r;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (!i.children.has(r)) {
				let a = {
					part: r,
					path: Rn(e.slice(0, n + 1), "/"),
					attribute: t,
					children: /* @__PURE__ */ new Map(),
					parent: i
				};
				i.children.set(r, a);
			}
			i = i.children.get(r);
		}
	}
	return r;
}
function* Gn(e) {
	if (e) {
		yield e;
		for (let t of e.children.values()) yield* Gn(t);
	}
}
function* Kn(e) {
	for (let t = e.parent; t != null; t = t.parent) yield t;
}
function qn(e) {
	for (let t of [
		".",
		"_",
		"/"
	]) {
		let n = [];
		for (let r of e || []) r && r.indexOf(t) >= 0 && n.push(r);
		if (n.length < 2) continue;
		let r = /* @__PURE__ */ new Map();
		for (let e of n) {
			let n = e.split(t);
			if (n.length >= 2) {
				let e = n[0];
				e && r.set(e, (r.get(e) || 0) + 1);
			}
		}
		for (let e of r.values()) if (e >= 2) return t;
	}
	return null;
}
function Jn(e) {
	return e.length ? Rn(e, "/") + "/" : "";
}
function Yn(e, t = [], n = []) {
	if (!t.length) return e;
	let r = Jn(t), i = {};
	for (let [t, a] of Object.entries(e)) n.includes(t) ? i[t] = a : i[r + t] = a;
	return i;
}
function Xn(e, t, n = "/") {
	return Rn(zn(e, t), n);
}
function Zn(e, t = {}, n, r, i = /* @__PURE__ */ new Set()) {
	let a = er(e, i);
	if (n != null && typeof n != "string") throw Error("attributeGroupSeparator must be a string");
	return a = tr(a, n), r ? (a = rr(a, r, n), t = ir(t, r, n)) : t[""] && (t = Qn(t, { attributeNames: Object.keys(a).filter((e) => e !== "sample") })), {
		columnarMetadata: a,
		attributeDefs: t
	};
}
function Qn(e, t) {
	let n = e[""];
	if (!n) return e;
	let r = {};
	for (let [t, n] of Object.entries(e)) t !== "" && (r[t] = n);
	for (let e of t.attributeNames) {
		if (r[e]) continue;
		let t = zn(e, "/"), i = !1;
		for (let e = 1; e < t.length; e++) if (r[Rn(t.slice(0, e), "/")]) {
			i = !0;
			break;
		}
		i || (r[e] = { ...n });
	}
	return r;
}
function $n(e, t, n) {
	let r = e.filter((e) => t.has(String(e.sample))), i = n.metadataNodeTypes.get("") ?? null, a = n.scales.get("") ?? null, o = (e) => [
		"nominal",
		"ordinal",
		"quantitative"
	].includes(e), s = o(i), c = Array.from(n.metadataNodeTypes.entries().filter(([e, t]) => e !== "" && o(t)).map(([e]) => e)), l = new Set(n.metadataNodeTypes.entries().filter(([, e]) => e === "unset").map(([e]) => e)), u = Object.fromEntries(c.map((e) => {
		let t = { type: n.metadataNodeTypes.get(e) }, r = n.scales.get(e);
		return r && (t.scale = r), [e, t];
	}));
	if (!n.addUnderGroup && s) {
		let e = { type: i };
		a && (e.scale = a), u = Qn({
			...u,
			"": e
		}, { attributeNames: Array.from(n.metadataNodeTypes.entries().filter(([, e]) => e === "inherit").map(([e]) => e)) });
	}
	let d = Zn(r, u, n.separator, n.addUnderGroup, l);
	if (n.addUnderGroup && s) {
		let e = Rn(nr(n.addUnderGroup, n.separator ?? void 0), "/");
		if (e && !d.attributeDefs[e]) {
			let t = { type: i };
			a && (t.scale = a), d.attributeDefs[e] = t;
		}
	}
	return d;
}
function er(e, t = /* @__PURE__ */ new Set()) {
	return Bn(e, t);
}
function tr(e, t) {
	let n = { sample: e.sample };
	for (let [r, i] of Object.entries(e)) {
		if (r === "sample") continue;
		let e = typeof t == "string" && t.length > 0 ? Xn(r, t, "/") : Rn([r], "/");
		n[e] = i;
	}
	return n;
}
function nr(e, t) {
	return typeof t == "string" && t.length > 0 ? zn(e, t) : [e];
}
function rr(e, t, n) {
	return ar(e, nr(t, n));
}
function ir(e, t, n) {
	let r = nr(t, n), i = Rn(r, "/"), a = {}, o;
	for (let [t, n] of Object.entries(e)) t === "" ? o = n : a[t] = n;
	let s = Yn(a, r);
	return o && !s[i] && (s[i] = o), s;
}
function ar(e, t = []) {
	return Yn(e, t, ["sample"]);
}
function or(e) {
	switch (Tt(e)) {
		case "integer":
		case "number": return "quantitative";
		default: return "nominal";
	}
}
function sr(e, t) {
	let n = /* @__PURE__ */ new Map();
	function r(t) {
		for (let e of Kn(t)) {
			let t = n.get(e.path);
			if (t && t !== "unset") return "inherit";
		}
		if (t.children.size > 0) {
			let n = /* @__PURE__ */ new Set();
			for (let r of Gn(t)) if (r !== t && r.children.size === 0) {
				let t = e.get(r.attribute);
				t && n.add(t);
			}
			return n.size === 1 ? n.values().next().value : "unset";
		}
		return e.get(t.attribute) ?? "unset";
	}
	for (let e of Gn(t)) n.set(e.path, r(e));
	return n;
}
function cr(e, t = {}, n) {
	let r = structuredClone(t ?? {}), i = Wn(e.attributeNames, n), a = /* @__PURE__ */ new Map();
	function o(e) {
		e.path && a.set(e.path, e);
		for (let t of e.children.values()) o(t);
	}
	o(i);
	for (let t of e.attributeNames) {
		let i = r[t], o = null;
		if (n != null) {
			let e = Xn(t, n, "/"), i = a.get(e)?.parent;
			for (; i && (o = r[i.path]?.type, o == null);) i = i.parent;
		}
		if (!o && (i || (i = {}, r[t] = i), !i.type)) {
			let n = Object.values(e.entities).map((e) => e[t]);
			i.type = or(n);
		}
	}
	return r;
}
function lr(e, t) {
	let n = new Set(e.attributeNames), r = new Set(t.attributeNames), i = n.intersection(r);
	if (i.size > 0) throw Error(`Duplicate attribute names: ${Array.from(i).join(", ")}`);
	let a = [...n, ...r], o = e.attributeDefs ?? {}, s = t.attributeDefs ?? {}, c = { ...o };
	for (let e of Object.keys(s)) c[e] = e in c ? dr(c[e], s[e], e) : s[e];
	let l = Object.keys(e.entities), u = Object.keys(t.entities), d = /* @__PURE__ */ new Set([...l, ...u]), f = {};
	for (let r of d) {
		let i = e.entities[r] ?? {}, o = t.entities[r] ?? {}, s = {};
		for (let e of a) s[e] = n.has(e) ? i[e] : o[e];
		f[r] = s;
	}
	return {
		entities: f,
		attributeNames: a,
		attributeDefs: c
	};
}
function ur(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function dr(e, t, n, r = "") {
	if (Rt(e, t)) return e;
	let i = { ...e };
	for (let [e, a] of Object.entries(t)) {
		if (!(e in i)) {
			i[e] = a;
			continue;
		}
		let t = i[e];
		if (Rt(t, a)) continue;
		if (ur(t) && ur(a)) {
			i[e] = dr(t, a, n, r ? r + "." + e : e);
			continue;
		}
		let o = r ? r + "." + e : e, s = fr(t), c = fr(a);
		throw Error("Conflicting attribute definition for key \"" + n + "\" at \"" + o + "\". Existing value: " + s + "; incoming value: " + c + ". Align the source-level/group defaults (type/scale/visibility) before importing into the same group.");
	}
	return i;
}
function fr(e) {
	try {
		return JSON.stringify(e) ?? String(e);
	} catch {
		return String(e);
	}
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceAttributes.js
function pr(e, t) {
	return t ? Xn(e, t, "/") : Rn([e], "/");
}
function mr(e, t) {
	let n = e.attributes;
	if (!n) return {};
	let r = e.attributeGroupSeparator, i = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = zn(pr(e, r), "/");
		for (let e = 1; e <= t.length; e++) i.add(Rn(t.slice(0, e), "/"));
	}
	i.add("");
	let a = {}, o = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(n)) {
		let n = pr(e, r);
		if (!i.has(n)) continue;
		let s = o.get(n);
		if (s) throw Error("Metadata source attributes has conflicting keys \"" + s + "\" and \"" + e + "\" that both resolve to \"" + n + "\".");
		o.set(n, e), a[n] = { ...t };
	}
	return a;
}
//#endregion
//#region ../core/src/utils/topK.js
function hr(e, t, n = (e) => +e, r = 0, i = e.length) {
	let a = i - r;
	if (t <= 0 || a <= 0) return [];
	let o = new Lt(), s = 0;
	for (; s < t && s < a; s++) o.push(s, n(e[r + s]));
	for (; s < a; s++) {
		let t = n(e[r + s]);
		t > o.peekValue() && (o.push(s, t), o.pop());
	}
	let c = o.peekValue(), l = [], u = 0, d = 0;
	for (s = 0; s < a; s++) n(e[r + s]) > c && u++;
	let f = t - u;
	for (s = 0; s < a; s++) {
		let t = n(e[r + s]);
		(t > c || t === c && d++ < f) && l.push(s);
	}
	return l.sort((t, i) => {
		let a = n(e[r + t]), o = n(e[r + i]);
		return a > o ? -1 : a < o ? 1 : t - i;
	}), l.map((t) => e[r + t]);
}
//#endregion
//#region ../app/src/sampleView/metadata/exampleValues.js
function gr(e, t) {
	return hr(e.map((e) => String(e ?? "").trim()).filter(Boolean), t, _r);
}
function _r(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
//#endregion
//#region ../app/src/sampleView/metadata/adapters/tableMetadataSourceAdapter.js
var vr = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e, t = {}) {
		this.#e = e, this.#t = t.sampleIdField ?? (e.backend.backend === "data" ? e.backend.sampleIdField ?? "sample" : "sample"), this.#n = t.baseUrl, this.#i = /* @__PURE__ */ new Set([
			this.#t,
			...t.excludedColumns ?? [],
			...e.excludeColumns ?? []
		]);
	}
	async listColumns(e) {
		let t = await this.#a(e), n = this.#t, r = /* @__PURE__ */ new Set();
		for (let e of t) for (let t of Object.keys(e)) t !== n && (this.#c(t) || r.add(t));
		return Array.from(r).map((e) => ({ id: e }));
	}
	async listSampleIds(e) {
		return (await this.#a(e)).map((e) => String(e[this.#t] ?? ""));
	}
	async listSamples(e = {}, t) {
		let n = await this.#a(t), r = this.#t;
		return n.map((t) => {
			let n = String(t[r] ?? ""), i = e.displayNameField ? t[e.displayNameField] : void 0;
			return {
				id: n,
				displayName: i == null ? n : String(i)
			};
		});
	}
	async listIdentifierExamples(e, t) {
		return [{
			name: "column",
			primary: !0,
			examples: gr((await this.listColumns(t)).map((e) => e.id), e)
		}];
	}
	async resolveColumns(e, t) {
		let n = await this.listColumns(t), r = new Set(n.map((e) => e.id)), i = [], a = /* @__PURE__ */ new Set();
		for (let t of e) r.has(t) ? i.includes(t) || i.push(t) : a.add(t);
		return {
			columnIds: i,
			missing: Array.from(a)
		};
	}
	async fetchColumns(e, t) {
		let n = await this.#a(t), r = this.#t, i = new Set(e.sampleIds);
		for (let t of e.columnIds) if (this.#c(t)) throw Error("Column \"" + t + "\" is excluded by metadata source configuration.");
		let a = [];
		for (let t of n) {
			let n = String(t[r] ?? "");
			if (!i.has(n)) continue;
			let o = { sample: n };
			for (let n of e.columnIds) o[n] = t[n];
			a.push(o);
		}
		if (a.length === 0) throw Error("Metadata source rows do not match any sample ids in the current view.");
		let o = jn(e.sampleIds, a);
		if ("error" in o) {
			let e = o.error[0];
			throw Error("Invalid metadata source payload: " + String(e.message));
		}
		if (o.statistics.samplesInBoth.size === 0) throw Error("Metadata source rows do not match any sample ids in the current view.");
		let s = mr(this.#e, e.columnIds), c = e.groupPath ?? this.#e.groupPath, l = Zn(a, s, this.#e.attributeGroupSeparator, c);
		return e.replace !== void 0 && (l.replace = e.replace), l;
	}
	async #a(e) {
		return this.#r ||= this.loadRows(e).catch((e) => {
			throw this.#r = void 0, e;
		}), this.#r;
	}
	async loadRows(e) {
		let t = this.#e.backend;
		if (t.backend !== "data") throw Error("Table metadata loading requires a data backend.");
		let n = t.data;
		if ("url" in n) return this.#o(n, e);
		if ("values" in n) return this.#s(n);
		throw Error("Metadata source data backend supports only UrlData and InlineData.");
	}
	async #o(e, t) {
		if (typeof e.url != "string") throw Error("Metadata source UrlData currently supports only string URLs.");
		let n = fn(this.#n, e.url), r = Dt(e, n), i = At(r.type), a;
		try {
			a = await fetch(n, { signal: t });
		} catch (e) {
			throw Error("Could not load metadata source: " + e.message, { cause: e });
		}
		if (!a.ok) throw Error("Could not load metadata source: " + a.status + " " + a.statusText);
		let o;
		return o = typeof a[i] == "function" ? await a[i]() : await a.text(), Et(o, wt(r));
	}
	async #s(e) {
		let t = e.values, n = [];
		if (Array.isArray(t)) {
			if (t.length > 0) {
				let e = Ot(t[0]);
				n = t.map((t) => e(t));
			}
		} else if (typeof t == "object") n = [t];
		else if (typeof t == "string") n = Et(t, wt(Dt(e)));
		else throw Error("Inline metadata source values must be an array, object, or a string.");
		return n;
	}
	#c(e) {
		return this.#i.has(e);
	}
};
//#endregion
//#region ../app/node_modules/vega-util/build/vega-util.js
function yr(e, t, n) {
	return e.fields = t || [], e.fname = n, e;
}
function br(e) {
	return e.length === 1 ? xr(e[0]) : Sr(e);
}
var xr = (e) => function(t) {
	return t[e];
}, Sr = (e) => {
	let t = e.length;
	return function(n) {
		for (let r = 0; r < t; ++r) n = n[e[r]];
		return n;
	};
};
function Cr(e) {
	throw Error(e);
}
function wr(e) {
	let t = [], n = e.length, r = null, i = 0, a = "", o, s, c;
	e += "";
	function l() {
		t.push(a + e.substring(o, s)), a = "", o = s + 1;
	}
	for (o = s = 0; s < n; ++s) if (c = e[s], c === "\\") a += e.substring(o, s++), o = s;
	else if (c === r) l(), r = null, i = -1;
	else if (r) continue;
	else o === i && c === "\"" || o === i && c === "'" ? (o = s + 1, r = c) : c === "." && !i ? s > o ? l() : o = s + 1 : c === "[" ? (s > o && l(), i = o = s + 1) : c === "]" && (i || Cr("Access path missing open bracket: " + e), i > 0 && l(), i = 0, o = s + 1);
	return i && Cr("Access path missing closing bracket: " + e), r && Cr("Access path missing closing quote: " + e), s > o && (s++, l()), t;
}
function Tr(e, t, n) {
	let r = wr(e);
	return e = r.length === 1 ? r[0] : e, yr((n && n.get || br)(r), [e], t || e);
}
Tr("id");
var Er = yr((e) => e, [], "identity");
yr(() => 0, [], "zero"), yr(() => 1, [], "one"), yr(() => !0, [], "true"), yr(() => !1, [], "false"), [...Object.getOwnPropertyNames(Object.prototype).filter((e) => typeof Object.prototype[e] == "function")], Array.isArray;
function Dr(e) {
	return e === Object(e);
}
function Or(e) {
	return e[e.length - 1];
}
function kr(e) {
	return e == null || e === "" ? null : +e;
}
function Ar(e, t, n, r, i) {
	let a = r(e[0]), o = r(Or(e)), s = t == null ? (a + o) / 2 : r(t);
	return [i(s + (a - s) * n), i(s + (o - s) * n)];
}
function jr(e, t, n) {
	return Ar(e, t, n, kr, Er);
}
function Mr(e) {
	return typeof e == "number";
}
function Nr(e) {
	return typeof e == "string";
}
//#endregion
//#region ../core/src/search.js
function Pr(e) {
	let t = Ke(e);
	function n(e) {
		t.ensureActive();
		let n = e ? t.getView(e) : t.getRoot(), r = [];
		return n.visit((i) => {
			let a = t.getHandle(i);
			if (a.type !== "unit") return;
			let o = i, s = mn(o.getEncoding()) ?? [];
			if (!s.length) {
				if (e && n === i) throw Error("The requested unit view does not declare searchable fields.");
				return;
			}
			let c = o.getDataReadout();
			r.push({
				unit: o,
				fields: s,
				source: {
					view: a,
					dataRevision: c?.dataRevision ?? null,
					readiness: c?.isPublicationReady() ? "ready" : "pending",
					scan: "unscanned",
					rowsExamined: 0,
					coverage: "loaded"
				}
			});
		}), r;
	}
	return {
		findDatums(e, t) {
			if (typeof e != "string" || !e.length) throw Error("Query must be a non-empty string.");
			Fr(t?.limit);
			let r = t.mode ?? "exact";
			if (r !== "exact" && r !== "prefix") throw Error("Mode must be exact or prefix.");
			if (t.target !== void 0 && t.target !== "zoomable") throw Error("Target must be zoomable when provided.");
			if (t.field !== void 0 && (typeof t.field != "string" || !t.field.length)) throw Error("Field must be a non-empty declared search field.");
			let i = n(t.view).map((e) => {
				let n = e.unit.getSearchAccessors(), r = e.fields.map((e, t) => ({
					field: e,
					accessor: n[t]
				})).filter(({ field: e }) => !t.field || e === t.field);
				return r.length || (e.source.scan = "excluded"), {
					...e,
					fields: r
				};
			});
			if (t.field && !i.some(({ fields: e }) => e.length)) throw Error("The requested scope does not search the field " + t.field + ".");
			let a = new Intl.Collator("en", {
				usage: "search",
				sensitivity: "base"
			}), o = [], s = {
				matches: o,
				truncated: !1,
				sources: i.map(({ source: e }) => e)
			};
			for (let { unit: n, fields: c, source: l } of i) {
				if (l.scan === "excluded" || l.readiness === "pending") continue;
				l.scan = "partial";
				let i = Lr(n);
				for (let [u, d] of n.getDataReadout().getFacetBatches()) for (let n of d) {
					l.rowsExamined++;
					let d = c.filter(({ accessor: t }) => {
						let i = t(n);
						if (i == null) return !1;
						let o = String(i);
						return a.compare(r === "prefix" ? o.slice(0, e.length) : o, e) === 0;
					});
					if (!d.length) continue;
					let f = i(n);
					if (!t.target || f.targets.some((e) => e.zoomable)) {
						if (o.length === t.limit) return s.truncated = !0, s;
						o.push({
							view: l.view,
							datum: qe(n),
							fields: d.map(({ field: e }) => e),
							facetId: u === void 0 ? void 0 : structuredClone(u),
							...f
						});
					}
				}
				l.scan = "complete";
			}
			return s;
		},
		listSearchableViews(e = {}) {
			let t = e.exampleLimit ?? 3;
			return Fr(t), n(e.view).map(({ unit: e, fields: n, source: r }) => {
				let i = e.getEncoding(), a = Array.isArray(i.search) ? i.search : [i.search], o = n.map((e, t) => ({
					field: e,
					description: Ir(a[t].description),
					examples: []
				}));
				if (r.readiness === "ready" && t > 0) {
					let n = e.getSearchAccessors();
					r.scan = "complete";
					for (let i of e.getDataReadout().getData()) if (r.rowsExamined++, o.forEach((e, r) => {
						if (e.examples.length === t) return;
						let a = n[r](i);
						a != null && !e.examples.includes(String(a)) && e.examples.push(String(a));
					}), o.every((e) => e.examples.length === t)) {
						r.scan = "partial";
						break;
					}
				}
				return {
					view: r.view,
					title: e.getTitleText() ?? e.explicitName ?? "view",
					description: Ir(e.spec.description),
					fields: o,
					source: r
				};
			});
		}
	};
}
function Fr(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("Limit must be a nonnegative safe integer.");
}
function Ir(e) {
	return Array.isArray(e) ? e.join(" ") : e;
}
function Lr(e) {
	let t = [], n = [];
	for (let r of ["x", "y"]) {
		let i = e.mark.encoders[r];
		if (!i) continue;
		let a = r === "x" ? "x2" : "y2", o = e.getEncoding()[a] ? e.mark.encoders[a] : void 0, s = i.branches[0].accessor, c = o?.branches[0].accessor, d = e.getScaleResolution(r), f = d?.getScale().type;
		if (i.branches.length !== 1 || o && o.branches.length !== 1 || s.constant || !s.scaleChannel || !d || f !== "locus" && (!l(f) || u(f) || !c) || c && (c.constant || !c.scaleChannel)) {
			t.push({
				channel: r,
				reason: "unsupported-projection"
			});
			continue;
		}
		let p = f === "locus" ? d.getAssembly().contigs.reduce((e, t) => e + t.size, 0) : Infinity;
		n.push({
			channel: r,
			accessor: s,
			accessor2: c,
			resolution: d,
			extent: p,
			kind: f === "locus" ? "locus" : "numeric"
		});
	}
	return (e) => {
		let r = [], i = t.map((e) => ({ ...e }));
		for (let { channel: t, accessor: a, accessor2: o, resolution: s, extent: c, kind: l } of n) {
			let n = a(e), u = o ? o(e) : Number(n) + 1, d = n == null || n === "" ? NaN : Number(n), f = u == null || u === "" ? NaN : Number(u), p = [Math.min(d, f), Math.max(d, f)];
			!Number.isFinite(d) || !Number.isFinite(f) || d === f || l === "locus" && (p[0] < 0 || p[1] > c) ? i.push({
				channel: t,
				reason: "invalid-position"
			}) : r.push({
				kind: l,
				channel: t,
				scale: s,
				interval: p,
				zoomable: s.isZoomable()
			});
		}
		return {
			targets: r,
			targetIssues: i
		};
	};
}
//#endregion
//#region ../../node_modules/lit-html/directives/class-map.js
var Rr = je(class extends he {
	constructor(e) {
		if (super(e), e.type !== ye.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return " " + Object.keys(e).filter((t) => e[t]).join(" ") + " ";
	}
	update(e, [t]) {
		if (this.st === void 0) {
			this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter((e) => e !== "")));
			for (let e in t) t[e] && !this.nt?.has(e) && this.st.add(e);
			return this.render(t);
		}
		let n = e.element.classList;
		for (let e of this.st) e in t || (n.remove(e), this.st.delete(e));
		for (let e in t) {
			let r = !!t[e];
			r === this.st.has(e) || this.nt?.has(e) || (r ? (n.add(e), this.st.add(e)) : (n.remove(e), this.st.delete(e)));
		}
		return st;
	}
}), zr = {
	prefix: "fas",
	iconName: "trash-can",
	icon: [
		448,
		512,
		[61460, "trash-alt"],
		"f2ed",
		"M135.2 17.7C140.6 6.8 151.7 0 163.8 0L284.2 0c12.1 0 23.2 6.8 28.6 17.7L320 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 7.2-14.3zM32 128l384 0 0 320c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-320zm96 64c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16l0 224c0 8.8 7.2 16 16 16s16-7.2 16-16l0-224c0-8.8-7.2-16-16-16z"
	]
}, Br = {
	prefix: "fas",
	iconName: "forward-step",
	icon: [
		320,
		512,
		["step-forward"],
		"f051",
		"M52.5 440.6c-9.5 7.9-22.8 9.7-34.1 4.4S0 428.4 0 416L0 96C0 83.6 7.2 72.3 18.4 67s24.5-3.6 34.1 4.4l192 160L256 241l0-145c0-17.7 14.3-32 32-32s32 14.3 32 32l0 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-145-11.5 9.6-192 160z"
	]
}, Vr = {
	prefix: "fas",
	iconName: "caret-right",
	icon: [
		256,
		512,
		[],
		"f0da",
		"M246.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-9.2-9.2-22.9-11.9-34.9-6.9s-19.8 16.6-19.8 29.6l0 256c0 12.9 7.8 24.6 19.8 29.6s25.7 2.2 34.9-6.9l128-128z"
	]
}, Hr = {
	prefix: "fas",
	iconName: "paste",
	icon: [
		512,
		512,
		["file-clipboard"],
		"f0ea",
		"M160 0c-23.7 0-44.4 12.9-55.4 32L48 32C21.5 32 0 53.5 0 80L0 400c0 26.5 21.5 48 48 48l144 0 0-272c0-44.2 35.8-80 80-80l48 0 0-16c0-26.5-21.5-48-48-48l-56.6 0C204.4 12.9 183.7 0 160 0zM272 128c-26.5 0-48 21.5-48 48l0 272 0 16c0 26.5 21.5 48 48 48l192 0c26.5 0 48-21.5 48-48l0-220.1c0-12.7-5.1-24.9-14.1-33.9l-67.9-67.9c-9-9-21.2-14.1-33.9-14.1L320 128l-48 0zM160 40a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"
	]
}, Ur = {
	prefix: "fas",
	iconName: "table",
	icon: [
		512,
		512,
		[],
		"f0ce",
		"M64 256l0-96 160 0 0 96L64 256zm0 64l160 0 0 96L64 416l0-96zm224 96l0-96 160 0 0 96-160 0zM448 256l-160 0 0-96 160 0 0 96zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"
	]
}, Wr = {
	prefix: "fas",
	iconName: "caret-left",
	icon: [
		256,
		512,
		[],
		"f0d9",
		"M9.4 278.6c-12.5-12.5-12.5-32.8 0-45.3l128-128c9.2-9.2 22.9-11.9 34.9-6.9s19.8 16.6 19.8 29.6l0 256c0 12.9-7.8 24.6-19.8 29.6s-25.7 2.2-34.9-6.9l-128-128z"
	]
}, Gr = {
	prefix: "fas",
	iconName: "circle-exclamation",
	icon: [
		512,
		512,
		["exclamation-circle"],
		"f06a",
		"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"
	]
}, Kr = {
	prefix: "fas",
	iconName: "pen-to-square",
	icon: [
		512,
		512,
		["edit"],
		"f044",
		"M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L362.3 51.7l97.9 97.9 30.1-30.1c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L437.7 172.3 339.7 74.3 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"
	]
}, qr = {
	prefix: "fas",
	iconName: "bookmark",
	icon: [
		384,
		512,
		[128278, 61591],
		"f02e",
		"M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z"
	]
}, Jr = {
	prefix: "fas",
	iconName: "arrow-pointer",
	icon: [
		320,
		512,
		["mouse-pointer"],
		"f245",
		"M0 55.2L0 426c0 12.2 9.9 22 22 22c6.3 0 12.4-2.7 16.6-7.5L121.2 346l58.1 116.3c7.9 15.8 27.1 22.2 42.9 14.3s22.2-27.1 14.3-42.9L179.8 320l118.1 0c12.2 0 22.1-9.9 22.1-22.1c0-6.3-2.7-12.3-7.4-16.5L38.6 37.9C34.3 34.1 28.9 32 23.2 32C10.4 32 0 42.4 0 55.2z"
	]
}, Yr = {
	prefix: "fas",
	iconName: "maximize",
	icon: [
		512,
		512,
		["expand-arrows-alt"],
		"f31e",
		"M200 32L56 32C42.7 32 32 42.7 32 56l0 144c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l40-40 79 79-79 79L73 295c-6.9-6.9-17.2-8.9-26.2-5.2S32 302.3 32 312l0 144c0 13.3 10.7 24 24 24l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-40-40 79-79 79 79-40 40c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8l144 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2l-40 40-79-79 79-79 40 40c6.9 6.9 17.2 8.9 26.2 5.2s14.8-12.5 14.8-22.2l0-144c0-13.3-10.7-24-24-24L312 32c-9.7 0-18.5 5.8-22.2 14.8s-1.7 19.3 5.2 26.2l40 40-79 79-79-79 40-40c6.9-6.9 8.9-17.2 5.2-26.2S209.7 32 200 32z"
	]
}, Xr = {
	prefix: "fas",
	iconName: "file-arrow-up",
	icon: [
		384,
		512,
		["file-upload"],
		"f574",
		"M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-288-128 0c-17.7 0-32-14.3-32-32L224 0 64 0zM256 0l0 128 128 0L256 0zM216 408c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-102.1-31 31c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l72-72c9.4-9.4 24.6-9.4 33.9 0l72 72c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-31-31L216 408z"
	]
}, Zr = {
	prefix: "fas",
	iconName: "file-import",
	icon: [
		512,
		512,
		["arrow-right-to-file"],
		"f56f",
		"M128 64c0-35.3 28.7-64 64-64L352 0l0 128c0 17.7 14.3 32 32 32l128 0 0 288c0 35.3-28.7 64-64 64l-256 0c-35.3 0-64-28.7-64-64l0-112 174.1 0-39 39c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l80-80c9.4-9.4 9.4-24.6 0-33.9l-80-80c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l39 39L128 288l0-224zm0 224l0 48L24 336c-13.3 0-24-10.7-24-24s10.7-24 24-24l104 0zM512 128l-128 0L384 0 512 128z"
	]
}, Qr = {
	prefix: "fas",
	iconName: "arrow-down-wide-short",
	icon: [
		576,
		512,
		["sort-amount-asc", "sort-amount-down"],
		"f160",
		"M151.6 469.6C145.5 476.2 137 480 128 480s-17.5-3.8-23.6-10.4l-88-96c-11.9-13-11.1-33.3 2-45.2s33.3-11.1 45.2 2L96 365.7 96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 301.7 32.4-35.4c11.9-13 32.2-13.9 45.2-2s13.9 32.2 2 45.2l-88 96zM320 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32l160 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-160 0zm0-128c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L320 96z"
	]
}, $r = Qr, P = {
	prefix: "fas",
	iconName: "filter",
	icon: [
		512,
		512,
		[],
		"f0b0",
		"M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z"
	]
}, ei = {
	prefix: "fas",
	iconName: "object-group",
	icon: [
		576,
		512,
		[],
		"f247",
		"M32 119.4C12.9 108.4 0 87.7 0 64C0 28.7 28.7 0 64 0c23.7 0 44.4 12.9 55.4 32l337.1 0C467.6 12.9 488.3 0 512 0c35.3 0 64 28.7 64 64c0 23.7-12.9 44.4-32 55.4l0 273.1c19.1 11.1 32 31.7 32 55.4c0 35.3-28.7 64-64 64c-23.7 0-44.4-12.9-55.4-32l-337.1 0c-11.1 19.1-31.7 32-55.4 32c-35.3 0-64-28.7-64-64c0-23.7 12.9-44.4 32-55.4l0-273.1zM456.6 96L119.4 96c-5.6 9.7-13.7 17.8-23.4 23.4l0 273.1c9.7 5.6 17.8 13.7 23.4 23.4l337.1 0c5.6-9.7 13.7-17.8 23.4-23.4l0-273.1c-9.7-5.6-17.8-13.7-23.4-23.4zM128 160c0-17.7 14.3-32 32-32l128 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32l0-96zM256 320l32 0c35.3 0 64-28.7 64-64l0-32 64 0c17.7 0 32 14.3 32 32l0 96c0 17.7-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32l0-32z"
	]
}, ti = {
	prefix: "fas",
	iconName: "circle",
	icon: [
		512,
		512,
		[
			128308,
			128309,
			128992,
			128993,
			128994,
			128995,
			128996,
			9679,
			9898,
			9899,
			11044,
			61708,
			61915
		],
		"f111",
		"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z"
	]
}, ni = {
	prefix: "fas",
	iconName: "wrench",
	icon: [
		512,
		512,
		[128295],
		"f0ad",
		"M352 320c88.4 0 160-71.6 160-160c0-15.3-2.2-30.1-6.2-44.2c-3.1-10.8-16.4-13.2-24.3-5.3l-76.8 76.8c-3 3-7.1 4.7-11.3 4.7L336 192c-8.8 0-16-7.2-16-16l0-57.4c0-4.2 1.7-8.3 4.7-11.3l76.8-76.8c7.9-7.9 5.4-21.2-5.3-24.3C382.1 2.2 367.3 0 352 0C263.6 0 192 71.6 192 160c0 19.1 3.4 37.5 9.5 54.5L19.9 396.1C7.2 408.8 0 426.1 0 444.1C0 481.6 30.4 512 67.9 512c18 0 35.3-7.2 48-19.9L297.5 310.5c17 6.2 35.4 9.5 54.5 9.5zM80 408a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"
	]
}, ri = {
	prefix: "fas",
	iconName: "file-image",
	icon: [
		384,
		512,
		[128443],
		"f1c5",
		"M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-288-128 0c-17.7 0-32-14.3-32-32L224 0 64 0zM256 0l0 128 128 0L256 0zM64 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm152 32c5.3 0 10.2 2.6 13.2 6.9l88 128c3.4 4.9 3.7 11.3 1 16.5s-8.2 8.6-14.2 8.6l-88 0-40 0-48 0-48 0c-5.8 0-11.1-3.1-13.9-8.1s-2.8-11.2 .2-16.1l48-80c2.9-4.8 8.1-7.8 13.7-7.8s10.8 2.9 13.7 7.8l12.8 21.4 48.3-70.2c3-4.3 7.9-6.9 13.2-6.9z"
	]
}, ii = {
	prefix: "fas",
	iconName: "circle-question",
	icon: [
		512,
		512,
		[62108, "question-circle"],
		"f059",
		"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"
	]
}, ai = {
	prefix: "fas",
	iconName: "pen",
	icon: [
		512,
		512,
		[128394],
		"f304",
		"M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"
	]
}, oi = {
	prefix: "fas",
	iconName: "file-code",
	icon: [
		384,
		512,
		[],
		"f1c9",
		"M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-288-128 0c-17.7 0-32-14.3-32-32L224 0 64 0zM256 0l0 128 128 0L256 0zM153 289l-31 31 31 31c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0L71 337c-9.4-9.4-9.4-24.6 0-33.9l48-48c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9zM265 255l48 48c9.4 9.4 9.4 24.6 0 33.9l-48 48c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l31-31-31-31c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"
	]
}, si = {
	prefix: "fas",
	iconName: "arrow-rotate-right",
	icon: [
		512,
		512,
		[
			8635,
			"arrow-right-rotate",
			"arrow-rotate-forward",
			"redo"
		],
		"f01e",
		"M386.3 160L336 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 51.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0s-87.5 229.3 0 316.8s229.3 87.5 316.8 0c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0c-62.5 62.5-163.8 62.5-226.3 0s-62.5-163.8 0-226.3s163.8-62.5 226.3 0L386.3 160z"
	]
}, ci = {
	prefix: "fas",
	iconName: "trash",
	icon: [
		448,
		512,
		[],
		"f1f8",
		"M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"
	]
}, li = {
	prefix: "fas",
	iconName: "circle-info",
	icon: [
		512,
		512,
		["info-circle"],
		"f05a",
		"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"
	]
}, ui = {
	prefix: "fas",
	iconName: "arrow-rotate-left",
	icon: [
		512,
		512,
		[
			8634,
			"arrow-left-rotate",
			"arrow-rotate-back",
			"arrow-rotate-backward",
			"undo"
		],
		"f0e2",
		"M125.7 160l50.3 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L48 224c-17.7 0-32-14.3-32-32L16 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 51.2L97.6 97.6c87.5-87.5 229.3-87.5 316.8 0s87.5 229.3 0 316.8s-229.3 87.5-316.8 0c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0c62.5 62.5 163.8 62.5 226.3 0s62.5-163.8 0-226.3s-163.8-62.5-226.3 0L125.7 160z"
	]
}, di = {
	prefix: "fas",
	iconName: "backward-step",
	icon: [
		320,
		512,
		["step-backward"],
		"f048",
		"M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29l0-320c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241 64 96c0-17.7-14.3-32-32-32S0 78.3 0 96L0 416c0 17.7 14.3 32 32 32s32-14.3 32-32l0-145 11.5 9.6 192 160z"
	]
}, fi = {
	prefix: "fas",
	iconName: "sliders",
	icon: [
		512,
		512,
		["sliders-h"],
		"f1de",
		"M0 416c0 17.7 14.3 32 32 32l54.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 448c17.7 0 32-14.3 32-32s-14.3-32-32-32l-246.7 0c-12.3-28.3-40.5-48-73.3-48s-61 19.7-73.3 48L32 384c-17.7 0-32 14.3-32 32zm128 0a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zM320 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm32-80c-32.8 0-61 19.7-73.3 48L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l246.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48l54.7 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-54.7 0c-12.3-28.3-40.5-48-73.3-48zM192 128a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm73.3-64C253 35.7 224.8 16 192 16s-61 19.7-73.3 48L32 64C14.3 64 0 78.3 0 96s14.3 32 32 32l86.7 0c12.3 28.3 40.5 48 73.3 48s61-19.7 73.3-48L480 128c17.7 0 32-14.3 32-32s-14.3-32-32-32L265.3 64z"
	]
}, pi = {
	prefix: "fas",
	iconName: "ellipsis-vertical",
	icon: [
		128,
		512,
		["ellipsis-v"],
		"f142",
		"M64 360a56 56 0 1 0 0 112 56 56 0 1 0 0-112zm0-160a56 56 0 1 0 0 112 56 56 0 1 0 0-112zM120 96A56 56 0 1 0 8 96a56 56 0 1 0 112 0z"
	]
}, mi = pi, hi = {
	prefix: "fas",
	iconName: "download",
	icon: [
		512,
		512,
		[],
		"f019",
		"M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 242.7-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7 288 32zM64 352c-35.3 0-64 28.7-64 64l0 32c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-32c0-35.3-28.7-64-64-64l-101.5 0-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352 64 352zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"
	]
}, gi = {
	prefix: "fas",
	iconName: "arrow-up-wide-short",
	icon: [
		576,
		512,
		["sort-amount-up"],
		"f161",
		"M151.6 42.4C145.5 35.8 137 32 128 32s-17.5 3.8-23.6 10.4l-88 96c-11.9 13-11.1 33.3 2 45.2s33.3 11.1 45.2-2L96 146.3 96 448c0 17.7 14.3 32 32 32s32-14.3 32-32l0-301.7 32.4 35.4c11.9 13 32.2 13.9 45.2 2s13.9-32.2 2-45.2l-88-96zM320 480l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128l224 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L320 32c-17.7 0-32 14.3-32 32s14.3 32 32 32z"
	]
}, _i = {
	prefix: "fas",
	iconName: "upload",
	icon: [
		512,
		512,
		[],
		"f093",
		"M288 109.3L288 352c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-242.7-73.4 73.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l128-128c12.5-12.5 32.8-12.5 45.3 0l128 128c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L288 109.3zM64 352l128 0c0 35.3 28.7 64 64 64s64-28.7 64-64l128 0c35.3 0 64 28.7 64 64l0 32c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64l0-32c0-35.3 28.7-64 64-64zM432 456a24 24 0 1 0 0-48 24 24 0 1 0 0 48z"
	]
}, vi = {
	prefix: "fas",
	iconName: "ellipsis",
	icon: [
		448,
		512,
		["ellipsis-h"],
		"f141",
		"M8 256a56 56 0 1 1 112 0A56 56 0 1 1 8 256zm160 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm216-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z"
	]
}, yi = {
	prefix: "fas",
	iconName: "medal",
	icon: [
		512,
		512,
		[127941],
		"f5a2",
		"M4.1 38.2C1.4 34.2 0 29.4 0 24.6C0 11 11 0 24.6 0L133.9 0c11.2 0 21.7 5.9 27.4 15.5l68.5 114.1c-48.2 6.1-91.3 28.6-123.4 61.9L4.1 38.2zm503.7 0L405.6 191.5c-32.1-33.3-75.2-55.8-123.4-61.9L350.7 15.5C356.5 5.9 366.9 0 378.1 0L487.4 0C501 0 512 11 512 24.6c0 4.8-1.4 9.6-4.1 13.6zM80 336a176 176 0 1 1 352 0A176 176 0 1 1 80 336zm184.4-94.9c-3.4-7-13.3-7-16.8 0l-22.4 45.4c-1.4 2.8-4 4.7-7 5.1L168 298.9c-7.7 1.1-10.7 10.5-5.2 16l36.3 35.4c2.2 2.2 3.2 5.2 2.7 8.3l-8.6 49.9c-1.3 7.6 6.7 13.5 13.6 9.9l44.8-23.6c2.7-1.4 6-1.4 8.7 0l44.8 23.6c6.9 3.6 14.9-2.2 13.6-9.9l-8.6-49.9c-.5-3 .5-6.1 2.7-8.3l36.3-35.4c5.6-5.4 2.5-14.8-5.2-16l-50.1-7.3c-3-.4-5.7-2.4-7-5.1l-22.4-45.4z"
	]
}, bi = {
	prefix: "fas",
	iconName: "font",
	icon: [
		448,
		512,
		[],
		"f031",
		"M254 52.8C249.3 40.3 237.3 32 224 32s-25.3 8.3-30 20.8L57.8 416 32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-1.8 0 18-48 159.6 0 18 48-1.8 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-25.8 0L254 52.8zM279.8 304l-111.6 0L224 155.1 279.8 304z"
	]
}, xi = {
	prefix: "fas",
	iconName: "chevron-down",
	icon: [
		512,
		512,
		[],
		"f078",
		"M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"
	]
}, Si = {
	prefix: "fas",
	iconName: "arrow-up",
	icon: [
		384,
		512,
		[8593],
		"f062",
		"M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2 160 448c0 17.7 14.3 32 32 32s32-14.3 32-32l0-306.7L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
	]
}, Ci = {
	prefix: "fas",
	iconName: "plus",
	icon: [
		448,
		512,
		[
			10133,
			61543,
			"add"
		],
		"2b",
		"M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"
	]
}, wi = {
	prefix: "fas",
	iconName: "expand",
	icon: [
		448,
		512,
		[],
		"f065",
		"M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM64 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM448 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96z"
	]
}, Ti = {
	prefix: "fas",
	iconName: "xmark",
	icon: [
		384,
		512,
		[
			128473,
			10005,
			10006,
			10060,
			215,
			"close",
			"multiply",
			"remove",
			"times"
		],
		"f00d",
		"M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"
	]
}, Ei = {
	prefix: "fas",
	iconName: "hashtag",
	icon: [
		448,
		512,
		[62098],
		"23",
		"M181.3 32.4c17.4 2.9 29.2 19.4 26.3 36.8L197.8 128l95.1 0 11.5-69.3c2.9-17.4 19.4-29.2 36.8-26.3s29.2 19.4 26.3 36.8L357.8 128l58.2 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-68.9 0L325.8 320l58.2 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-68.9 0-11.5 69.3c-2.9 17.4-19.4 29.2-36.8 26.3s-29.2-19.4-26.3-36.8l9.8-58.7-95.1 0-11.5 69.3c-2.9 17.4-19.4 29.2-36.8 26.3s-29.2-19.4-26.3-36.8L90.2 384 32 384c-17.7 0-32-14.3-32-32s14.3-32 32-32l68.9 0 21.3-128L64 192c-17.7 0-32-14.3-32-32s14.3-32 32-32l68.9 0 11.5-69.3c2.9-17.4 19.4-29.2 36.8-26.3zM187.1 192L165.8 320l95.1 0 21.3-128-95.1 0z"
	]
}, Di = {
	prefix: "fas",
	iconName: "up-down",
	icon: [
		256,
		512,
		[
			8597,
			11021,
			"arrows-alt-v"
		],
		"f338",
		"M145.6 7.7C141 2.8 134.7 0 128 0s-13 2.8-17.6 7.7l-104 112c-6.5 7-8.2 17.2-4.4 25.9S14.5 160 24 160l56 0 0 192-56 0c-9.5 0-18.2 5.7-22 14.4s-2.1 18.9 4.4 25.9l104 112c4.5 4.9 10.9 7.7 17.6 7.7s13-2.8 17.6-7.7l104-112c6.5-7 8.2-17.2 4.4-25.9s-12.5-14.4-22-14.4l-56 0 0-192 56 0c9.5 0 18.2-5.7 22-14.4s2.1-18.9-4.4-25.9l-104-112z"
	]
}, Oi = {
	prefix: "fas",
	iconName: "check",
	icon: [
		448,
		512,
		[10003, 10004],
		"f00c",
		"M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"
	]
}, ki = {
	prefix: "fas",
	iconName: "triangle-exclamation",
	icon: [
		512,
		512,
		[
			9888,
			"exclamation-triangle",
			"warning"
		],
		"f071",
		"M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"
	]
}, Ai = {
	prefix: "fas",
	iconName: "database",
	icon: [
		448,
		512,
		[],
		"f1c0",
		"M448 80l0 48c0 44.2-100.3 80-224 80S0 172.2 0 128L0 80C0 35.8 100.3 0 224 0S448 35.8 448 80zM393.2 214.7c20.8-7.4 39.9-16.9 54.8-28.6L448 288c0 44.2-100.3 80-224 80S0 332.2 0 288L0 186.1c14.9 11.8 34 21.2 54.8 28.6C99.7 230.7 159.5 240 224 240s124.3-9.3 169.2-25.3zM0 346.1c14.9 11.8 34 21.2 54.8 28.6C99.7 390.7 159.5 400 224 400s124.3-9.3 169.2-25.3c20.8-7.4 39.9-16.9 54.8-28.6l0 85.9c0 44.2-100.3 80-224 80S0 476.2 0 432l0-85.9z"
	]
}, ji = {
	prefix: "fas",
	iconName: "share",
	icon: [
		512,
		512,
		["mail-forward"],
		"f064",
		"M307 34.8c-11.5 5.1-19 16.6-19 29.2l0 64-112 0C78.8 128 0 206.8 0 304C0 417.3 81.5 467.9 100.2 478.1c2.5 1.4 5.3 1.9 8.1 1.9c10.9 0 19.7-8.9 19.7-19.7c0-7.5-4.3-14.4-9.8-19.5C108.8 431.9 96 414.4 96 384c0-53 43-96 96-96l96 0 0 64c0 12.6 7.4 24.1 19 29.2s25 3 34.4-5.4l160-144c6.7-6.1 10.6-14.7 10.6-23.8s-3.8-17.7-10.6-23.8l-160-144c-9.4-8.5-22.9-10.6-34.4-5.4z"
	]
}, Mi = {
	prefix: "fas",
	iconName: "circle-xmark",
	icon: [
		512,
		512,
		[
			61532,
			"times-circle",
			"xmark-circle"
		],
		"f057",
		"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"
	]
}, Ni = {
	prefix: "fas",
	iconName: "brush",
	icon: [
		384,
		512,
		[],
		"f55d",
		"M162.4 6c-1.5-3.6-5-6-8.9-6l-19 0c-3.9 0-7.5 2.4-8.9 6L104.9 57.7c-3.2 8-14.6 8-17.8 0L66.4 6c-1.5-3.6-5-6-8.9-6L48 0C21.5 0 0 21.5 0 48L0 224l0 22.4L0 256l9.6 0 364.8 0 9.6 0 0-9.6 0-22.4 0-176c0-26.5-21.5-48-48-48L230.5 0c-3.9 0-7.5 2.4-8.9 6L200.9 57.7c-3.2 8-14.6 8-17.8 0L162.4 6zM0 288l0 32c0 35.3 28.7 64 64 64l64 0 0 64c0 35.3 28.7 64 64 64s64-28.7 64-64l0-64 64 0c35.3 0 64-28.7 64-64l0-32L0 288zM192 432a16 16 0 1 1 0 32 16 16 0 1 1 0-32z"
	]
}, Pi = j`
    .svg-inline--fa {
        display: var(--fa-display, inline-block);
        height: 1em;
        overflow: visible;
        vertical-align: -0.125em;
        box-sizing: content-box;
    }
`;
function Fi({ prefix: e, iconName: t, icon: n }) {
	let [r, i, , , a] = n;
	return Je`<svg
        aria-hidden="true"
        focusable="false"
        data-prefix=${e}
        data-icon=${t}
        class=${"svg-inline--fa fa-" + t}
        role="img"
        viewBox=${`0 0 ${r} ${i}`}
    >
        ${typeof a == "string" ? Je`<path fill="currentColor" d=${a}></path>` : Je`<g class="fa-duotone-group">
                      ${a.map((e, t) => {
		let n = t === 0 ? "secondary" : "primary", r = t === 0 ? .4 : 1;
		return Je`<path
                              class=${"fa-" + n}
                              fill=${`var(--fa-${n}-color, currentColor)`}
                              opacity=${`var(--fa-${n}-opacity, ${r})`}
                              d=${e}
                          ></path>`;
	})}
                  </g>`}
    </svg>`;
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/internal/dialogLayoutStyles.js
var Ii = j`
    gs-dialog:has(> .gs-dialog-layout)::part(dialog) {
        min-inline-size: min(300px, calc(100% - 2rem));
        padding: 0;
    }

    :where(.gs-dialog-layout) > :is(header, section, footer) {
        padding: var(--gs-basic-spacing, 10px);
    }

    :where(.gs-dialog-layout) > header {
        font-weight: bold;
        padding-bottom: 0;

        > :where(h1, h2, h3, h4, h5, h6) {
            font: inherit;
            margin: 0;
        }
    }

    :where(.gs-dialog-layout) > section {
        > :first-child {
            margin-top: 0;
        }

        > :last-child {
            margin-bottom: 0;
        }
    }

    :where(.gs-dialog-layout) > footer {
        border-top: 1px solid
            var(--gs-dialog-stroke-color, var(--gs-divider-color, #d0d0d0));

        .btn.btn-primary {
            --gs-dialog-primary-bg: var(--gs-theme-primary, #51678d);
            background: var(
                --gs-primary-button-background,
                var(--gs-dialog-primary-bg)
            );
            border-color: oklch(
                from var(--gs-dialog-primary-bg) calc(l - 0.08) c h
            );
            color: var(--gs-theme-on-primary, #fff);

            &:hover:not(:disabled) {
                background: var(
                    --gs-primary-button-hover-background,
                    var(
                        --gs-primary-button-background,
                        oklch(
                            from var(--gs-dialog-primary-bg) calc(l - 0.05) c h
                        )
                    )
                );
            }

            &:disabled {
                background: var(
                    --gs-disabled-background,
                    oklch(from var(--gs-dialog-primary-bg) calc(l + 0.08) c h)
                );
                border-color: oklch(
                    from var(--gs-dialog-primary-bg) calc(l - 0.02) c h
                );
                color: var(
                    --gs-disabled-text,
                    oklch(from var(--gs-theme-on-primary, #fff) l c h / 0.6)
                );
            }
        }
    }

    :where(.gs-dialog-layout) > footer:where(:has(> .btn)),
    :where(.gs-dialog-layout) > footer > div {
        display: flex;
        justify-content: flex-end;
        gap: var(--gs-basic-spacing, 10px);
    }
`, Li = j`
    :host {
        --basic-spacing: var(--gs-basic-spacing, 10px);
        --form-control-color: var(--gs-control-text, #212529);
        --form-control-border-color: var(--gs-control-border, #ced4da);
        --form-control-border: 1px solid var(--form-control-border-color);
        --form-control-border-radius: var(--gs-control-radius, 0.25em);
    }

    .btn {
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 0.2em;

        &.reverse {
            flex-direction: row-reverse;
        }

        padding: 4px 12px;
        margin: 0;
        font-size: 1em;
        line-height: 20px;
        color: var(--gs-control-text, #333333);
        text-align: center;
        vertical-align: middle;
        background: var(--gs-button-background, #fff);
        border: 1px solid var(--gs-control-border, #b3b3b3);
        border-radius: var(--gs-control-radius, 4px);
        box-shadow: var(--gs-button-shadow, none);

        &:hover:not(:disabled) {
            background: var(
                --gs-button-hover-background,
                var(--gs-hover-background, var(--gs-button-background, #f0f2f4))
            );
        }

        &:active:not(:disabled),
        &.chosen:not(:disabled) {
            background: var(
                --gs-button-selected-background,
                var(--gs-selected-background, #dfe5eb)
            );
            box-shadow: var(--gs-button-selected-shadow, none);
        }

        &:disabled {
            color: var(--gs-disabled-text, #a0a0a0);
            background: var(--gs-disabled-background, #f4f4f4);
            box-shadow: none;
        }

        &:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: 2px;
        }

        &:not(:disabled) {
            cursor: pointer;
        }

        svg:first-child:not(:last-child) {
            font-size: 85%;
            margin-right: 0.3em;
        }

        svg:last-child:not(:first-child) {
            font-size: 85%;
            margin-left: 0.3em;
        }
    }

    .btn[type="color"] {
        padding: 2px;
    }

    .btn-group {
        display: flex;

        /* TODO: Extract to another class */
        font-size: 1.3em;

        .btn {
            flex-grow: 1;

            &:focus-visible {
                z-index: 1;
            }
        }

        .btn:not(:first-child) {
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
            margin-left: -1px;
        }
        .btn:not(:last-child) {
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
        }
    }

    .gs-form-group {
        > p:first-child {
            margin-top: 0;
        }

        &:not(:first-child) {
            margin-top: 0.5em;
        }

        &:not(:last-child) {
            margin-bottom: var(--basic-spacing);
        }

        label,
        div.label {
            display: inline-block;
            margin-bottom: 0.5em;
        }

        input[type="range"] {
            display: block;
            width: 100%;
        }

        input[type="text"],
        input[type="number"],
        select,
        textarea,
        .fake-input {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 0.375em 0.75em;
            font-size: 1em;
            font-family: var(--font-family);
            line-height: 1.5;
            color: var(--form-control-color);
            background-color: var(--gs-control-background, #fff);
            background-clip: padding-box;
            border: var(--form-control-border);
            border-radius: var(--form-control-border-radius);
            transition:
                border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;

            /*
        // Doesn't work reliably
        &:invalid:not(:focus) {
            border-color: red;
            box-shadow: 0 0 5px 0px red;
        }
        */

            &::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            &:focus-visible {
                outline-color: var(--gs-focus-color, revert);
            }
        }

        select {
            /* Copy-pasted from Bootstrap 5.1 */
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23343a40' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
            background-repeat: no-repeat;
            background-position: right 0.75rem center;
            background-size: 16px 12px;
            appearance: none;
        }

        :is(input, select, textarea, div, label) + small {
            display: block;
            margin-top: 0.3em;
            color: var(--gs-muted-text, #606060);
        }

        label + small {
            margin-top: -0.3em;
        }

        :is(input, select, textarea).is-invalid,
        .fake-input.is-invalid {
            border-color: var(--danger-color, #dc3545);
            box-shadow: 0 0 0 0.2rem rgb(220 53 69 / 25%);
        }

        .invalid-feedback {
            display: block;
            margin-top: 0.25em;
            color: var(--danger-color, #dc3545);
            font-size: 0.875em;
        }

        .threshold-flex {
            display: flex;
            gap: var(--basic-spacing);

            &:not(:last-child) {
                margin-bottom: var(--basic-spacing);
            }

            * {
                margin-bottom: 0 !important; /* TODO: without important */
            }

            > :first-child {
                width: 5em;
            }

            > :last-child {
                padding: 0 var(--basic-spacing);
            }
        }

        .input-group {
            display: flex;
            gap: var(--basic-spacing);
        }
    }

    .gs-alert {
        display: flex;
        align-items: center;

        position: relative;
        padding: var(--basic-spacing);
        margin-bottom: var(--basic-spacing);
        border: 1px solid transparent;
        border-radius: var(--form-control-border-radius);
        contain: inline-size;
        max-width: 100%;

        > svg:first-child {
            width: 2em;
            height: 2em;
            margin-right: var(--basic-spacing);
        }

        &.danger {
            color: #58151c;
            background-color: #f8d7da;
            border-color: #f1aeb5;
        }

        &.warning {
            color: #664d03;
            background-color: #fff3cd;
            border-color: #ffecb5;
        }

        &.info {
            color: #055160;
            background-color: #cff4fc;
            border-color: #b6effb;
        }

        > div,
        > span {
            flex: 1 1 auto;
            min-width: 0;
        }

        > div {
            > :first-child {
                margin-top: 0;
            }

            > :last-child {
                margin-bottom: 0;
            }
        }

        ul,
        ol {
            padding-inline-start: 2em;
        }
    }

    .badge {
        display: inline-block;
        padding: 0.25em 0.5em;
        font-size: 75%;
        font-weight: 700;
        line-height: 1;
        background-color: #d0d0d0;
        border-radius: 0.25rem;
    }
`, Ri = /* @__PURE__ */ new Set([
	"text",
	"search",
	"email",
	"url",
	"password",
	"tel",
	"number",
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), F = class extends N {
	static properties = {
		dialogTitle: {},
		dialogDescribedBy: {
			type: String,
			attribute: "dialog-described-by"
		},
		modal: { type: Boolean }
	};
	#e;
	#t;
	#n;
	openOnConnect = !0;
	static styles = [
		Li,
		Ii,
		Pi,
		j`
            dialog {
                font-family: var(--gs-font-family, sans-serif);
                font-size: var(--gs-font-size, 14px);
                padding: 0;

                box-shadow: 0px 3px 15px 0px rgba(0, 0, 0, 0.21);
                background: var(--gs-dialog-background, white);
                color: var(--gs-dialog-text, #212529);
                border-radius: var(--gs-dialog-radius, 3px);
                border: none;
                min-width: 300px;

                opacity: 1;
                transition: opacity 0.2s ease-in-out;

                @starting-style {
                    opacity: 0;
                }

                @media (prefers-reduced-motion: no-preference) {
                    transform: translateY(0);
                    transition-property: opacity, transform;

                    @starting-style {
                        transform: translateY(-15px);
                    }
                }
            }

            dialog.closing {
                opacity: 0;

                @media (prefers-reduced-motion: no-preference) {
                    transform: translateY(-15px);
                }
            }

            dialog:modal {
                overscroll-behavior: contain;
            }

            dialog::backdrop {
                background-color: var(
                    --gs-dialog-backdrop,
                    rgb(75 75 75 / 40%)
                );
                opacity: 1;
                overflow: hidden;
                overscroll-behavior: contain;
                transition: opacity 0.3s ease-in-out;

                @starting-style {
                    opacity: 0;
                }
            }

            dialog.closing::backdrop {
                opacity: 0;
                transition-duration: 0.2s;
            }

            @media (prefers-reduced-motion: reduce) {
                dialog,
                dialog::backdrop,
                dialog.closing::backdrop {
                    transition-duration: 0.1s;
                }
            }
        `
	];
	constructor() {
		super(), this.dialogTitle = null, this.dialogDescribedBy = null, this.modal = !0, this.addEventListener("keydown", (e) => {
			this.#r(e), e.stopPropagation();
		});
	}
	#r(e) {
		if (!e.defaultPrevented && e.key == "Enter" && !e.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey) {
			let t = e.composedPath().find((e) => e instanceof HTMLElement);
			if (this.#i(t)) {
				let t = this.#a();
				t && (e.preventDefault(), t.click());
			}
		}
	}
	#i(e) {
		let t = this.renderRoot instanceof ShadowRoot ? this.renderRoot : null, n = e ?? t?.activeElement;
		if (!n) return !0;
		let r = n.closest("input");
		if (!r) return !1;
		let i = (r.type || "text").toLowerCase();
		return Ri.has(i);
	}
	#a() {
		return this.renderRoot.querySelector("footer button[data-primary]:not(:disabled)");
	}
	firstUpdated() {
		this.#e = this.renderRoot.querySelector("dialog");
		let e = this.#t ?? this.openOnConnect;
		this.#t = void 0, e && this.openDialog();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.#t = void 0, this.dialogOpen && this.#u();
	}
	get dialogOpen() {
		return this.#e?.open ?? !1;
	}
	openDialog(e = this.modal) {
		!this.isConnected || this.dialogOpen || this.#t || (this.modal = e, this.#e ? (this.#n = void 0, this.#e.classList.remove("closing"), e ? this.#e.showModal() : this.#e.show(), this.#o(), this.dialogOpen && (this.#s(), this.dispatchEvent(new Event("gs-dialog-opened")))) : this.#t = !0);
	}
	#o() {
		this.toggleAttribute("open", this.dialogOpen);
	}
	#s() {
		let e = this.renderRoot.querySelector("[autofocus]");
		if (!e) return;
		let t = () => {
			this.isConnected && this.dialogOpen && e.focus();
		};
		queueMicrotask(t), requestAnimationFrame(t);
	}
	finish(e) {
		this.dispatchEvent(new CustomEvent("gs-dialog-finished", {
			detail: e,
			bubbles: !0,
			composed: !0
		}));
	}
	canCancel() {
		return !0;
	}
	#c(e) {
		e?.preventDefault(), this.#e.open && !this.#e.classList.contains("closing") && this.canCancel() && (this.finish({
			ok: !1,
			reason: "cancel"
		}), this.triggerClose());
	}
	#l() {
		this.dialogOpen || (this.#o(), this.dispatchEvent(new CustomEvent("gs-dialog-closed", {
			bubbles: !0,
			composed: !0
		})));
	}
	#u() {
		this.#n = void 0, this.#e.close(), this.#o();
	}
	triggerClose() {
		let e = this.#e;
		if (!e) {
			this.#t = !1;
			return;
		}
		if (!e.open || e.classList.contains("closing")) return;
		e.classList.add("closing");
		let t = e.getAnimations().find((e) => e instanceof CSSTransition && e.transitionProperty === "opacity");
		if (t) {
			this.#n = t;
			let e = () => {
				this.#n === t && this.#u();
			};
			t.finished.then(e, e);
		} else this.#u();
	}
	onCloseButtonClick() {
		typeof this.#e.requestClose == "function" ? this.#e.requestClose() : this.#c();
	}
	renderHeader() {
		return M`${this.dialogTitle ? M`<span id="dialog-title">${this.dialogTitle}</span>` : A}`;
	}
	renderBody() {
		return M``;
	}
	renderFooter() {
		let e = this.renderButtons();
		return e?.length ? M`<div>${e}</div>` : A;
	}
	renderButtons() {
		return [this.makeCloseButton()];
	}
	makeButton(e, t, n = {}) {
		let { iconDef: r, autofocus: i = !1, disabled: a = !1, preventMouseDown: o = !1, isPrimary: s = !1 } = n, c = e == "Next", l = ["btn"];
		return c && l.push("reverse"), s && l.push("btn-primary"), M`<button
            class=${l.join(" ")}
            part=${s ? "button primary-button" : "button"}
            type="button"
            title=${e}
            ?autofocus=${i}
            ?disabled=${a}
            ?data-primary=${s}
            @mousedown=${o ? (e) => e.preventDefault() : void 0}
            @click=${async () => {
			await t() || this.triggerClose();
		}}
        >
            ${r ? Fi(r) : A} ${e}
        </button>`;
	}
	makeCloseButton(e = "Close", { autofocus: t = !1 } = {}) {
		return this.makeButton(e, () => (this.onCloseButtonClick(), !0), {
			autofocus: t,
			disabled: !this.canCancel(),
			preventMouseDown: !0
		});
	}
	renderDialogContent() {
		let e = this.renderHeader(), t = this.renderFooter();
		return M`
            ${e ? M`<header part="header">${e}</header>` : A}
            <section part="body">${this.renderBody()}</section>
            ${t ? M`<footer part="footer">${t}</footer>` : A}
        `;
	}
	render() {
		return M`
            <dialog
                class="gs-dialog-layout"
                part="dialog"
                aria-labelledby=${this.dialogTitle ? "dialog-title" : A}
                aria-label="GenomeSpy"
                aria-describedby=${this.dialogDescribedBy || A}
                closedby=${this.canCancel() ? A : "none"}
                @cancel=${this.#c}
                @close=${this.#l}
            >
                ${this.renderDialogContent()}
            </dialog>
        `;
	}
};
(class extends F {
	static properties = {
		...F.properties,
		dialogTitle: { attribute: "dialog-title" },
		dismissDisabled: {
			type: Boolean,
			attribute: "dismiss-disabled"
		}
	};
	static styles = [...F.styles, j`
            :host {
                display: contents;
            }

            dialog {
                box-sizing: border-box;
                min-width: 0;
                padding: var(--gs-basic-spacing, 10px);
            }
        `];
	openOnConnect = !1;
	constructor() {
		super(), this.dismissDisabled = !1;
	}
	get open() {
		return this.dialogOpen;
	}
	showModal() {
		this.openDialog(!0);
	}
	show() {
		this.openDialog(!1);
	}
	close() {
		this.triggerClose();
	}
	canCancel() {
		return !this.dismissDisabled;
	}
	renderDialogContent() {
		return M`<span id="dialog-title" hidden>${this.dialogTitle}</span
            ><slot @submit=${this.#e}></slot>`;
	}
	#e(e) {
		let t = e.target;
		this.open && !e.defaultPrevented && t instanceof HTMLFormElement && (e.submitter?.getAttribute("formmethod") ?? t.getAttribute("method"))?.toLowerCase() === "dialog" && e.composedPath().find((t) => t === e.currentTarget || t instanceof HTMLDialogElement) === e.currentTarget && (e.preventDefault(), this.close());
	}
});
async function zi(e, t, n) {
	return Ui(e, t, n, !0).promise;
}
function Bi(e, t, n, r) {
	return zi(e, t, r).then(n);
}
function Vi(e, t, n) {
	return Bi(e, t, (e) => !!e.ok, n);
}
function Hi(e, t, n) {
	return Ui(e, t, n);
}
function Ui(e, t, { mount: n = document.body } = {}, r = !1) {
	let i = n.ownerDocument.createElement(e);
	if (!(i instanceof F)) throw TypeError(`Register "${e}" as a BaseDialog subclass before mounting it.`);
	let a = i;
	if (t?.(a), r && !a.openOnConnect) throw TypeError(`"${e}" does not open on connect. Use showDialogWithElement() to open it manually.`);
	let o = new Promise((e) => {
		let t = (n) => {
			n.composedPath()[0] === a && (a.removeEventListener("gs-dialog-finished", t), e(n.detail));
		}, n = (r) => {
			r.composedPath()[0] === a && (a.removeEventListener("gs-dialog-finished", t), a.removeEventListener("gs-dialog-closed", n), a.remove(), e({
				ok: !1,
				reason: "cancel"
			}));
		};
		a.addEventListener("gs-dialog-finished", t), a.addEventListener("gs-dialog-closed", n);
	});
	return n.appendChild(a), {
		element: a,
		promise: o
	};
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/messageDialog.js
var Wi = {
	warning: ki,
	error: Mi,
	info: li
}, Gi = class extends F {
	static properties = {
		...super.properties,
		message: {},
		type: { type: String },
		confirm: { type: Boolean }
	};
	static styles = [...super.styles, j`
            .message-flex {
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: calc(var(--gs-basic-spacing, 10px) * 2);
                padding: var(--gs-basic-spacing, 10px);
                box-sizing: border-box;
                max-width: 400px;
            }

            .icon svg {
                height: 3em;
            }
        `];
	constructor() {
		super(), this.message = "", this.type = "info", this.confirm = !1;
	}
	renderButtons() {
		return this.confirm ? [this.makeCloseButton("Cancel"), this.makeButton("OK", () => {
			this.finish({ ok: !0 }), this.triggerClose();
		}, { isPrimary: !0 })] : super.renderButtons();
	}
	renderBody() {
		if (this.type) {
			let e = Wi[this.type];
			return M`<div class="message-flex">
                ${e ? M`<div class="icon">${Fi(e)}</div>` : A}
                <div class="message">${this.message}</div>
            </div>`;
		}
		return M`${this.message}`;
	}
};
function Ki(e = customElements) {
	e.get("gs-message-dialog") || e.define("gs-message-dialog", Gi);
}
function qi(e, t = {}) {
	return Ki(t.mount?.ownerDocument.defaultView.customElements), Vi("gs-message-dialog", (n) => {
		n.message = e, n.dialogTitle = t.title, n.type = t.type, n.confirm = t.confirm;
	}, t);
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/messageDialog.js
Ki();
//#endregion
//#region ../app/src/components/generic/appDialogOptions.js
function Ji(e) {
	if (e?.mount) return e;
	let t = document.body.querySelector(":scope > .gs-app-dialogs");
	return t || (t = document.createElement("div"), t.className = "gs-app-dialogs gs-app-theme", document.body.append(t)), {
		...e,
		mount: t
	};
}
//#endregion
//#region ../app/src/components/generic/messageDialog.js
var I = (e, t) => qi(e, Ji(t)), Yi = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, Xi = je(class extends he {
	constructor(e) {
		if (super(e), e.type !== ye.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = lt(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = dt(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = dt(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = dt(i[d], a[m]), Be(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = dt(i[f], a[p]), Be(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = Yi(o, p, m), u = Yi(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = Be(e, i[d]);
					dt(t, a[p]), c[p] = t;
				} else c[p] = dt(n, a[p]), Be(e, i[d], n), i[t] = null;
				p++;
			} else Ye(i[f]), f--;
		} else Ye(i[d]), d++;
		for (; p <= m;) {
			let t = Be(e, c[m + 1]);
			dt(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && Ye(e);
		}
		return this.ut = o, Le(e, c), st;
	}
}), Zi = class extends N {
	static properties = {
		items: { attribute: !1 },
		selectedValues: { attribute: !1 },
		placeholder: { type: String },
		selectedItemName: { type: String },
		itemMarker: { attribute: !1 },
		search: { state: !0 }
	};
	static styles = [
		Pi,
		Li,
		j`
            :host {
                display: flex;
                flex-direction: column;
                gap: var(--gs-basic-spacing, 0.5em);
            }

            /** Duplicates gs-form-group styles. TODO: Fix. */
            input[type="text"] {
                display: block;
                width: 100%;
                box-sizing: border-box;
                padding: 0.375em 0.75em;
                font-size: 1em;
                font-family: var(--font-family);
                line-height: 1.5;
                color: var(--form-control-color);
                background-color: var(--gs-control-background, #fff);
                background-clip: padding-box;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                transition:
                    border-color 0.15s ease-in-out,
                    box-shadow 0.15s ease-in-out;
            }

            input:focus-visible {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            input[type="text"]::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            .checkbox-list-wrapper {
                position: relative;
            }

            .search-note {
                position: absolute;
                inset: 0;
                display: grid;
                justify-content: center;
                align-content: center;

                color: var(--gs-muted-text, #808080);
                font-size: 85%;

                pointer-events: none;

                > * {
                    position: relative;
                    top: 0.7em;
                }
            }

            .checkbox-list {
                color: var(--form-control-color);
                background-color: var(--gs-control-background, transparent);
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                overflow: auto;
                max-height: 200px;
                box-sizing: border-box;

                padding: 0.375em 0.75em;

                margin: 0;
            }

            .color {
                display: inline-block;
                width: 0.5em;
                height: 1em;
                margin-right: 0.3em;
            }

            li {
                list-style: none;
            }

            input[type="checkbox"] {
                accent-color: var(--gs-theme-primary, auto);
            }

            label.checkbox {
                display: block;

                &:hover {
                    background-color: var(--gs-hover-background, #f4f4f4);
                }
            }

            small {
                display: block;
                color: var(--gs-muted-text, #606060);
                text-box-edge: cap alphabetic;
                text-box-trim: trim-both;
            }
        `
	];
	constructor() {
		super(), this.items = [], this.selectedValues = [], this.placeholder = "Type something to filter the list", this.selectedItemName = "items", this.itemMarker = () => A, this.search = "";
	}
	getFilteredItems() {
		return this.items.filter((e) => {
			let t = e.searchText ?? e.label.toLowerCase();
			return this.search.length === 0 || t.includes(this.search);
		});
	}
	#e(e) {
		this.search = e.value.toLowerCase();
	}
	#t(e) {
		let t = e.target, n = new Set(this.selectedValues), r = this.items[+t.value];
		t.checked ? n.add(r.value) : n.delete(r.value), this.selectedValues = this.items.map((e) => e.value).filter((e) => n.has(e)), this.dispatchEvent(new Qi(this.selectedValues));
	}
	#n(e) {
		if (e.key == "ArrowDown") this.renderRoot.querySelector(".checkbox-list li:first-child input[type='checkbox']")?.focus(), e.preventDefault(), e.stopPropagation();
		else if (e.key == "Enter") {
			let t = this.getFilteredItems();
			if (t.length == 1) {
				let e = new Set(this.selectedValues);
				e.add(t[0].value), this.selectedValues = this.items.map((e) => e.value).filter((t) => e.has(t)), this.dispatchEvent(new Qi(this.selectedValues));
			}
			e.stopPropagation();
		}
	}
	#r(e) {
		let t = e.target;
		if (t.type == "checkbox") {
			if (e.key == "ArrowDown") (t.closest("li").nextElementSibling?.querySelector("input[type='checkbox']"))?.focus(), e.preventDefault();
			else if (e.key == "ArrowUp") {
				let n = t.closest("li").previousElementSibling?.querySelector("input[type='checkbox']");
				n ? n.focus() : this.#i(), e.preventDefault();
			} else e.key == "Esc" ? (this.#i(), e.stopPropagation()) : e.key == "Tab" && !e.shiftKey ? this.renderRoot.querySelector(".checkbox-list li:last-child input")?.focus() : e.key == "Tab" && e.shiftKey && this.renderRoot.querySelector(".checkbox-list li:first-child input")?.focus();
		}
	}
	focus(e) {
		this.#i(e);
	}
	#i(e) {
		this.renderRoot.querySelector("input[type='text']")?.focus(e);
	}
	updated() {
		let e = this.renderRoot.querySelector(".checkbox-list");
		e && (e.style.minHeight = `${e.offsetHeight}px`);
	}
	render() {
		let e = new Set(this.selectedValues), t = this.getFilteredItems();
		return M`
            <input
                autofocus
                part="input"
                type="text"
                placeholder=${this.placeholder}
                @keydown=${(e) => this.#n(e)}
                @input=${(e) => this.#e(e.currentTarget)}
            />
            <div class="checkbox-list-wrapper">
                <ul
                    class="checkbox-list"
                    part="list"
                    @input=${(e) => this.#t(e)}
                    @keydown=${(e) => this.#r(e)}
                >
                    ${Xi(t, (e) => e.value, (t) => M`<li>
                                <label class="checkbox">
                                    ${this.itemMarker(t.value)}
                                    <input
                                        type="checkbox"
                                        .checked=${e.has(t.value)}
                                        .value=${String(this.items.indexOf(t))}
                                    />
                                    ${t.label}
                                </label>
                            </li>`)}
                </ul>
                ${t.length == 0 ? M`<div class="search-note">
                              <div>Nothing found</div>
                          </div>` : t.length == 1 && this.items.length > 1 ? M`<div class="search-note">
                                <div>
                                    ${Fi(Si)} Hit enter to select
                                    the exact match
                                </div>
                            </div>` : A}
            </div>
            <small>
                The number of selected ${this.selectedItemName}:
                <strong>${e.size}</strong>
            </small>
        `;
	}
}, Qi = class extends Event {
	values;
	constructor(e) {
		super("change", {
			bubbles: !0,
			composed: !0
		}), this.values = e;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/searchableCheckboxList.js
customElements.define("gs-searchable-checkbox-list", Zi);
//#endregion
//#region ../../node_modules/lit-html/directives/live.js
var $i = je(class extends he {
	constructor(e) {
		if (super(e), e.type !== ye.PROPERTY && e.type !== ye.ATTRIBUTE && e.type !== ye.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
		if (!it(e)) throw Error("`live` bindings can only contain a single expression");
	}
	render(e) {
		return e;
	}
	update(e, [t]) {
		if (t === st || t === A) return t;
		let n = e.element, r = e.name;
		if (e.type === ye.PROPERTY) {
			if (t === n[r]) return st;
		} else if (e.type === ye.BOOLEAN_ATTRIBUTE) {
			if (!!t === n.hasAttribute(r)) return st;
		} else if (e.type === ye.ATTRIBUTE && n.getAttribute(r) === t + "") return st;
		return Le(e), t;
	}
}), ea = class extends N {
	static properties = {
		label: { type: String },
		value: { type: String },
		options: { attribute: !1 }
	};
	static styles = [Li, j`
            :host {
                display: block;
            }

            .btn-group {
                font-size: inherit;
            }

            label {
                position: relative;
            }

            input {
                position: absolute;
                width: 1px;
                height: 1px;
                clip-path: inset(50%);
            }

            label:has(input:focus-visible) {
                outline: 2px solid var(--gs-focus-color, #2563a6);
                outline-offset: 2px;
                z-index: 1;
            }

            @media (forced-colors: active) {
                label.chosen {
                    border-color: Highlight;
                }
            }
        `];
	constructor() {
		super(), this.label = "", this.value = "", this.options = [];
	}
	#e(e) {
		e.stopPropagation(), this.value = e.currentTarget.value, this.dispatchEvent(new ta(this.value));
	}
	render() {
		return M`<div
            class="btn-group"
            role="radiogroup"
            aria-label=${this.label}
        >
            ${this.options.map(({ value: e, label: t, ariaLabel: n }) => M`<label
                        class=${e === this.value ? "btn chosen" : "btn"}
                        part="segment"
                        title=${n ?? A}
                    >
                        <input
                            type="radio"
                            name="option"
                            .value=${e}
                            .checked=${$i(e === this.value)}
                            aria-label=${n ?? A}
                            @change=${this.#e}
                        />
                        ${t}
                    </label>`)}
        </div>`;
	}
}, ta = class extends Event {
	constructor(e) {
		super("change", {
			bubbles: !0,
			composed: !0
		}), this.value = e;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/segmentedControl.js
customElements.define("gs-segmented-control", ea);
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/histogram.js
var na = j`
    :host {
        display: block;
        font-size: inherit;
        font-family: inherit;
    }

    .histogram-widget {
        position: relative;

        --grid-color: var(--gs-divider-color, #333);
        --background-color: var(--gs-histogram-background, #f0f0f0);
    }

    .histogram-plot {
        position: relative;
    }

    .histogram-bars {
        position: relative;
        height: 4em;
        background-color: var(--background-color);

        border-top-left-radius: 0.25em;
        border-top-right-radius: 0.25em;
        overflow: hidden;

        > div {
            position: absolute;
            background-color: var(--gs-theme-primary, #808080);
        }
    }

    .histogram-thresholds {
        position: absolute;
        height: 100%;
        width: 100%;
        top: 0;
    }

    .histogram-threshold {
        position: absolute;
        width: 1px;
        height: 100%;
        background-color: var(--gs-control-text, black);
    }

    .histogram-knob {
        --size: 1.2em;
        position: absolute;
        top: calc(var(--size) * -0.5);
        left: calc(0.5px - var(--size) * 0.5);
        width: var(--size);
        height: var(--size);
        border-radius: var(--size);

        background: var(--gs-control-text, black);
        color: var(--gs-control-background, white);

        font-size: 80%;
        text-align: center;
        vertical-align: middle;

        cursor: col-resize;
    }

    .histogram-domain {
        position: absolute;
        width: 100%;

        height: 0.5em;

        border: 1px solid var(--grid-color);
        border-bottom-style: none;
    }

    .histogram-extent {
        display: flex;
        justify-content: space-between;

        font-size: 90%;

        > div {
            margin: 0.1em 0.3em;
            margin-bottom: 0;
        }
    }

    .histogram-hint {
        position: absolute;
        inset: 0;
        font-size: 85%;

        display: flex;
        align-items: center;
        justify-content: center;

        pointer-events: none;

        opacity: 0;
        transition: opacity 0.3s;

        &.visible {
            opacity: 1;
        }

        span {
            position: relative;
            top: -30%;

            background-color: color-mix(
                in srgb,
                var(--background-color) 70%,
                transparent
            );
            color: var(--gs-muted-text, #333);
            cursor: default;
        }
    }
`, ra = class extends N {
	static properties = {
		values: { attribute: !1 },
		thresholds: { attribute: !1 },
		operators: { attribute: !1 },
		colors: { attribute: !1 },
		showThresholdNumbers: { type: Boolean },
		binCount: {
			type: Number,
			attribute: "bin-count"
		}
	};
	static styles = na;
	#e;
	#t;
	#n = 0;
	constructor() {
		super(), this.values = [], this.thresholds = [], this.operators = [], this.colors = ca, this.showThresholdNumbers = !1, this.binCount = 40, this.#e = Tn().thresholds(this.binCount), this.#t = this.#e([]);
	}
	willUpdate(e) {
		e.has("binCount") && (this.#e = Tn().thresholds(this.binCount)), (e.has("values") || e.has("binCount")) && (this.#t = this.#e(this.values));
	}
	get domain() {
		return [this.#t.at(0).x0, this.#t.at(-1).x1];
	}
	#r(e) {
		if (performance.now() < this.#n + 200) return;
		let t = e.target, n = e.clientX - t.getBoundingClientRect().left - t.clientLeft;
		this.#a("add", 0, n / t.offsetWidth * 100);
	}
	#i(e, t) {
		let n = e.target.closest(".histogram-threshold"), r = n.offsetLeft, i = n.offsetParent.offsetWidth;
		e.preventDefault(), e.stopPropagation(), this.style.cursor = "col-resize", aa(e, (e, n) => {
			this.#a("adjust", t, (r + e) / i * 100);
		}, () => {
			this.#n = performance.now(), this.style.cursor = "";
		});
	}
	#a(e, t, n) {
		let r = Math.max(0, Math.min(100, n)) / 100, [i, a] = this.domain, o = i * (1 - r) + a * r;
		this.dispatchEvent(new ia(e, t, +o.toPrecision(3)));
	}
	#o(e) {
		let t = this.#t, n = 90 / t.map((e) => e.length).reduce((e, t) => Math.max(e, t), 0), r = [], i = this.thresholds.length == 1 && this.operators[0] == "eq", a = [
			-Infinity,
			...this.thresholds,
			Infinity
		], o = [
			!1,
			...this.operators.map((e) => ["lte", "gt"].includes(e)),
			!0
		], s = ["gt", "gte"].includes(this.operators[0]) ? (e) => a.length - e - 2 : (e) => e;
		for (let c = 0; c < t.length; c++) {
			let l = t[c], u = e(l.x0), d = 0;
			if (i) for (let e = 0; e <= 1; e++) {
				let t = sa(l, this.thresholds[0], e > 0);
				t && r.push({
					x: u,
					y: d * n,
					height: t * n,
					group: e
				}), d += t;
			}
			else if (this.thresholds.length) for (let e = 0; e < a.length - 1; e++) {
				let t = s(e), i = oa(l, a[t], a[t + 1], !o[t], o[t + 1]);
				i && r.push({
					x: u,
					y: d * n,
					height: i * n,
					group: e
				}), d += i;
			}
			else {
				let e = l.length;
				e && r.push({
					x: u,
					y: d,
					height: e * n,
					group: null
				});
			}
		}
		return r;
	}
	render() {
		let e = this.domain.map(Number), [t, n] = e, r = n - t, i = (e) => e == null || Number.isNaN(Number(e)) ? NaN : r === 0 ? 50 : (e - t) / r * 100, a = 100 / this.#t.length, o = this.#o(i).map((e) => M`<div
                    style=${ke({
			width: a + .01 + "%",
			left: e.x + "%",
			bottom: e.y + "%",
			height: e.height + "%",
			backgroundColor: typeof e.group == "number" ? this.colors[e.group % this.colors.length] : void 0
		})}
                ></div>`);
		return M`<div class="histogram-widget">
            <div class="histogram-plot" part="plot">
                <div class="histogram-bars">${o}</div>
                <div class="histogram-thresholds" @click=${this.#r}>
                    ${this.thresholds.map((e, t) => {
			let n = i(e);
			return n >= 0 && n <= 100 ? M`<div
                                  class="histogram-threshold"
                                  style=${ke({ left: n + "%" })}
                              >
                                  <div
                                      class="histogram-knob"
                                      @mousedown=${(e) => this.#i(e, t)}
                                  >
                                      ${this.showThresholdNumbers ? t + 1 : A}
                                  </div>
                              </div>` : A;
		})}
                </div>
                <div
                    class=${Rr({
			"histogram-hint": !0,
			visible: !this.thresholds.length
		})}
                >
                    <span>Click here to add a threshold!</span>
                </div>
            </div>
            <div class="histogram-domain"></div>
            <div class="histogram-extent">
                ${e.map((e) => M`<div>${e}</div>`)}
            </div>
        </div>`;
	}
}, ia = class extends Event {
	constructor(e, t, n) {
		super(e), this.index = t, this.value = n;
	}
};
function aa(e, t, n) {
	let r = e.clientX, i = e.clientY, a = function(e) {
		t(e.clientX - r, e.clientY - i);
	}, o = function(e) {
		document.removeEventListener("mousemove", a), document.removeEventListener("mouseup", o), n?.(e.clientX - r, e.clientY - i);
	};
	document.addEventListener("mousemove", a), document.addEventListener("mouseup", o);
}
function oa(e, t, n, r = !0, i = !1) {
	let a = r ? (e) => e >= t : (e) => e > t, o = i ? (e) => e <= n : (e) => e < n, s = 0;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		a(n) && o(n) && s++;
	}
	return s;
}
function sa(e, t, n = !1) {
	let r = 0;
	for (let n = 0; n < e.length; n++) r += +(e[n] == t);
	return n ? e.length - r : r;
}
var ca = [
	"#1f77b4",
	"#ff7f0e",
	"#2ca02c",
	"#d62728",
	"#9467bd",
	"#8c564b"
];
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/histogram.js
customElements.define("gs-histogram", ra);
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/thresholdComparisonInput.js
var la = [
	{
		value: "lt",
		label: "<",
		ariaLabel: "Less than"
	},
	{
		value: "lte",
		label: "≤",
		ariaLabel: "Less than or equal to"
	},
	{
		value: "eq",
		label: "=",
		ariaLabel: "Equal to"
	},
	{
		value: "gte",
		label: "≥",
		ariaLabel: "Greater than or equal to"
	},
	{
		value: "gt",
		label: ">",
		ariaLabel: "Greater than"
	}
];
function ua(e) {
	let t = e.trim();
	if (!t) return;
	let n = Number(t);
	return Number.isFinite(n) ? n : void 0;
}
function da(e) {
	return ha(e) ? [e] : [];
}
function fa(e, t) {
	return ha(e) ? e : t;
}
var pa = class extends N {
	static properties = {
		values: { attribute: !1 },
		operator: { type: String },
		operand: { type: Number },
		autofocus: {
			type: Boolean,
			reflect: !0
		},
		label: {
			type: String,
			attribute: "aria-label"
		},
		placeholder: { type: String }
	};
	static styles = [Li, j`
            :host {
                display: block;
            }

            .operator {
                margin-bottom: 1em;
                font-size: 1.3em;
            }

            input {
                margin-top: 0.5em;
            }
        `];
	constructor() {
		super(), this.values = [], this.operator = "lt", this.operand = void 0, this.autofocus = !1, this.label = "Threshold value", this.placeholder = "... or enter a numeric value here";
	}
	get #e() {
		return this.values.filter(ha);
	}
	#t(e) {
		e.stopPropagation(), this.operator = e.value, this.#a();
	}
	#n(e) {
		let t = e.target.value, n = ua(t);
		(n !== void 0 || t.trim() === "") && (this.operand = n, this.#a());
	}
	#r(e) {
		let t = fa(this.operand, e.value);
		t !== this.operand && (this.operand = t, this.#a());
	}
	#i(e) {
		this.operand = e.value, this.#a();
	}
	#a() {
		this.dispatchEvent(new ma(this.operator, this.operand));
	}
	focus(e) {
		this.renderRoot.querySelector("input")?.focus(e);
	}
	render() {
		let e = this.#e;
		return M`
            <div class="gs-form-group">
                <gs-segmented-control
                    class="operator"
                    label="Comparison operator"
                    .options=${la}
                    .value=${this.operator}
                    @change=${(e) => this.#t(e)}
                ></gs-segmented-control>

                ${e.length ? M`<gs-histogram
                              .values=${e}
                              .thresholds=${da(this.operand)}
                              .operators=${[this.operator]}
                              .colors=${["var(--gs-theme-primary, #1f77b4)", "var(--gs-control-border, #ddd)"]}
                              .showThresholdNumbers=${!1}
                              @add=${(e) => this.#r(e)}
                              @adjust=${(e) => this.#i(e)}
                          ></gs-histogram>` : A}

                <input
                    type="number"
                    part="input"
                    aria-label=${this.label || "Threshold value"}
                    placeholder=${this.placeholder}
                    .value=${ha(this.operand) ? String(this.operand) : ""}
                    @input=${(e) => this.#n(e)}
                />
            </div>
        `;
	}
}, ma = class extends Event {
	operator;
	operand;
	constructor(e, t) {
		super("change", {
			bubbles: !0,
			composed: !0
		}), this.operator = e, this.operand = t;
	}
};
function ha(e) {
	return typeof e == "number" && Number.isFinite(e);
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/thresholdComparisonInput.js
customElements.define("gs-threshold-comparison-input", pa);
//#endregion
//#region ../app/src/components/generic/baseDialog.js
var L = (e, t, n) => zi(e, t, Ji(n)), ga = (e, t, n, r) => Bi(e, t, n, Ji(r)), _a = (e, t, n) => Vi(e, t, Ji(n)), va = (e, t, n) => Hi(e, t, Ji(n));
//#endregion
//#region ../app/src/sampleView/attributeValues.js
function ya(e) {
	return (t) => t.sampleIds.map((n) => e(n, t.sampleHierarchy));
}
function ba(e, t, n, r = {}) {
	return e.valuesProvider({
		sampleIds: t,
		sampleHierarchy: n,
		interval: r.interval,
		aggregation: r.aggregation
	});
}
//#endregion
//#region ../app/src/sampleView/attributeDialogs/advancedAttributeFilterDialog.js
var xa = class extends F {
	static properties = {
		...super.properties,
		categories: {},
		attributeInfo: {},
		sampleView: {},
		categoryToMarker: {}
	};
	constructor() {
		super(), this.categories = [], this.attributeInfo = null, this.sampleView = null, this.categoryToMarker = () => A, this.selection = [];
	}
	willUpdate(e) {
		e.has("attributeInfo") && (this.dialogTitle = `Filter by ${this.attributeInfo.name}`);
	}
	renderBody() {
		return M`<div class="gs-form-group">
            <p>Select one or more categories and choose an action.</p>
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.categories}
                .selectedValues=${this.selection}
                .selectedItemName=${"categories"}
                .itemMarker=${this.categoryToMarker}
                @change=${(e) => {
			this.selection = e.values;
		}}
            ></gs-searchable-checkbox-list>
        </div>`;
	}
	renderButtons() {
		return [
			this.makeButton("Cancel", () => this.finish({ ok: !1 })),
			this.makeButton("Remove", () => this.#e(!0), { iconDef: zr }),
			this.makeButton("Retain", () => this.#e(!1), {
				iconDef: P,
				isPrimary: !0
			})
		];
	}
	#e(e) {
		this.sampleView.dispatchAttributeAction(this.sampleView.actions.filterByNominal({
			values: this.categories.map((e) => e.value).filter((e) => this.selection.includes(e)),
			attribute: this.attributeInfo.attribute,
			remove: e
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-discrete-attribute-filter-dialog", xa);
var Sa = class extends F {
	static properties = {
		...super.properties,
		attributeInfo: {},
		sampleView: {},
		operator: {},
		operand: {}
	};
	constructor() {
		super(), this.attributeInfo = null, this.sampleView = null, this.operator = "lt", this.operand = void 0;
	}
	willUpdate(e) {
		e.has("attributeInfo") && (this.dialogTitle = `Filter by ${this.attributeInfo.name}`);
	}
	#e(e) {
		this.operator = e.operator, this.operand = e.operand;
	}
	renderBody() {
		let e = ba(this.attributeInfo, this.sampleView.leafSamples, this.sampleView.sampleHierarchy);
		return M`<div class="gs-form-group">
            <label
                >Retain samples where
                <em>${this.attributeInfo.name}</em> is</label
            >
            <gs-threshold-comparison-input
                autofocus
                .values=${e}
                .operator=${this.operator}
                .operand=${this.operand}
                @change=${(e) => this.#e(e)}
            ></gs-threshold-comparison-input>
        </div>`;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => this.finish({ ok: !1 })), this.makeButton("Retain", () => this.#t(), {
			iconDef: P,
			isPrimary: !0
		})];
	}
	#t() {
		this.sampleView.dispatchAttributeAction(this.sampleView.actions.filterByQuantitative({
			attribute: this.attributeInfo.attribute,
			operator: this.operator,
			operand: this.operand
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-quantitative-attribute-filter-dialog", Sa);
function Ca(e, n) {
	let r = e.scale?.type;
	u(r) ? Ta(e, n) : l(r) || t(r) ? Da(e, n) : e.type === "identifier" ? wa(e, n) : I("Not implemented (yet).");
}
function wa(e, t) {
	Ea(t.getSamples().map((e) => e.id), e, t);
}
function Ta(e, t) {
	let n = e.scale;
	Ea(n.domain(), e, t, (e) => M`<span
            class="color"
            style=${ke({ backgroundColor: n(e).toString() })}
        ></span>`);
}
function Ea(e, t, n, r = (e) => A) {
	let i = new Set(ba(t, n.leafSamples, n.sampleHierarchy)), a = e.filter((e) => i.has(e)).map((e) => ({
		value: e,
		label: `${e}`,
		searchText: `${e}`.toLowerCase()
	}));
	return L("gs-discrete-attribute-filter-dialog", (e) => {
		e.categories = a, e.attributeInfo = t, e.sampleView = n, e.categoryToMarker = r;
	});
}
function Da(e, t) {
	return L("gs-quantitative-attribute-filter-dialog", (n) => {
		n.attributeInfo = e, n.sampleView = t;
	});
}
//#endregion
//#region ../../node_modules/@fortawesome/fontawesome-svg-core/index.mjs
function Oa(e, t, n) {
	return (t = ja(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ka(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function R(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ka(Object(n), !0).forEach(function(t) {
			Oa(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ka(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Aa(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function ja(e) {
	var t = Aa(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
var Ma = () => {}, Na = {}, Pa = {}, Fa = null, Ia = {
	mark: Ma,
	measure: Ma
};
try {
	typeof window < "u" && (Na = window), typeof document < "u" && (Pa = document), typeof MutationObserver < "u" && (Fa = MutationObserver), typeof performance < "u" && (Ia = performance);
} catch {}
var { userAgent: La = "" } = Na.navigator || {}, Ra = Na, z = Pa, za = Fa, Ba = Ia;
Ra.document;
var Va = !!z.documentElement && !!z.head && typeof z.addEventListener == "function" && typeof z.createElement == "function", Ha = ~La.indexOf("MSIE") || ~La.indexOf("Trident/"), Ua = /fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/, Wa = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i, Ga = {
	classic: {
		fa: "solid",
		fas: "solid",
		"fa-solid": "solid",
		far: "regular",
		"fa-regular": "regular",
		fal: "light",
		"fa-light": "light",
		fat: "thin",
		"fa-thin": "thin",
		fab: "brands",
		"fa-brands": "brands"
	},
	duotone: {
		fa: "solid",
		fad: "solid",
		"fa-solid": "solid",
		"fa-duotone": "solid",
		fadr: "regular",
		"fa-regular": "regular",
		fadl: "light",
		"fa-light": "light",
		fadt: "thin",
		"fa-thin": "thin"
	},
	sharp: {
		fa: "solid",
		fass: "solid",
		"fa-solid": "solid",
		fasr: "regular",
		"fa-regular": "regular",
		fasl: "light",
		"fa-light": "light",
		fast: "thin",
		"fa-thin": "thin"
	},
	"sharp-duotone": {
		fa: "solid",
		fasds: "solid",
		"fa-solid": "solid",
		fasdr: "regular",
		"fa-regular": "regular",
		fasdl: "light",
		"fa-light": "light",
		fasdt: "thin",
		"fa-thin": "thin"
	}
}, Ka = {
	GROUP: "duotone-group",
	SWAP_OPACITY: "swap-opacity",
	PRIMARY: "primary",
	SECONDARY: "secondary"
}, qa = [
	"fa-classic",
	"fa-duotone",
	"fa-sharp",
	"fa-sharp-duotone"
], B = "classic", Ja = "duotone", Ya = [
	B,
	Ja,
	"sharp",
	"sharp-duotone"
], Xa = {
	classic: {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal",
		100: "fat"
	},
	duotone: {
		900: "fad",
		400: "fadr",
		300: "fadl",
		100: "fadt"
	},
	sharp: {
		900: "fass",
		400: "fasr",
		300: "fasl",
		100: "fast"
	},
	"sharp-duotone": {
		900: "fasds",
		400: "fasdr",
		300: "fasdl",
		100: "fasdt"
	}
}, Za = {
	"Font Awesome 6 Free": {
		900: "fas",
		400: "far"
	},
	"Font Awesome 6 Pro": {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal",
		100: "fat"
	},
	"Font Awesome 6 Brands": {
		400: "fab",
		normal: "fab"
	},
	"Font Awesome 6 Duotone": {
		900: "fad",
		400: "fadr",
		normal: "fadr",
		300: "fadl",
		100: "fadt"
	},
	"Font Awesome 6 Sharp": {
		900: "fass",
		400: "fasr",
		normal: "fasr",
		300: "fasl",
		100: "fast"
	},
	"Font Awesome 6 Sharp Duotone": {
		900: "fasds",
		400: "fasdr",
		normal: "fasdr",
		300: "fasdl",
		100: "fasdt"
	}
}, Qa = /* @__PURE__ */ new Map([
	["classic", {
		defaultShortPrefixId: "fas",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin",
			"brands"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["sharp", {
		defaultShortPrefixId: "fass",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["duotone", {
		defaultShortPrefixId: "fad",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}],
	["sharp-duotone", {
		defaultShortPrefixId: "fasds",
		defaultStyleId: "solid",
		styleIds: [
			"solid",
			"regular",
			"light",
			"thin"
		],
		futureStyleIds: [],
		defaultFontWeight: 900
	}]
]), $a = {
	classic: {
		solid: "fas",
		regular: "far",
		light: "fal",
		thin: "fat",
		brands: "fab"
	},
	duotone: {
		solid: "fad",
		regular: "fadr",
		light: "fadl",
		thin: "fadt"
	},
	sharp: {
		solid: "fass",
		regular: "fasr",
		light: "fasl",
		thin: "fast"
	},
	"sharp-duotone": {
		solid: "fasds",
		regular: "fasdr",
		light: "fasdl",
		thin: "fasdt"
	}
}, eo = [
	"fak",
	"fa-kit",
	"fakd",
	"fa-kit-duotone"
], to = {
	kit: {
		fak: "kit",
		"fa-kit": "kit"
	},
	"kit-duotone": {
		fakd: "kit-duotone",
		"fa-kit-duotone": "kit-duotone"
	}
}, no = ["kit"], ro = {
	kit: { "fa-kit": "fak" },
	"kit-duotone": { "fa-kit-duotone": "fakd" }
}, io = ["fak", "fakd"], ao = {
	kit: { fak: "fa-kit" },
	"kit-duotone": { fakd: "fa-kit-duotone" }
}, oo = {
	kit: { kit: "fak" },
	"kit-duotone": { "kit-duotone": "fakd" }
}, so = {
	GROUP: "duotone-group",
	SWAP_OPACITY: "swap-opacity",
	PRIMARY: "primary",
	SECONDARY: "secondary"
}, co = [
	"fa-classic",
	"fa-duotone",
	"fa-sharp",
	"fa-sharp-duotone"
], lo = [
	"fak",
	"fa-kit",
	"fakd",
	"fa-kit-duotone"
], uo = {
	"Font Awesome Kit": {
		400: "fak",
		normal: "fak"
	},
	"Font Awesome Kit Duotone": {
		400: "fakd",
		normal: "fakd"
	}
}, fo = {
	classic: {
		"fa-brands": "fab",
		"fa-duotone": "fad",
		"fa-light": "fal",
		"fa-regular": "far",
		"fa-solid": "fas",
		"fa-thin": "fat"
	},
	duotone: {
		"fa-regular": "fadr",
		"fa-light": "fadl",
		"fa-thin": "fadt"
	},
	sharp: {
		"fa-solid": "fass",
		"fa-regular": "fasr",
		"fa-light": "fasl",
		"fa-thin": "fast"
	},
	"sharp-duotone": {
		"fa-solid": "fasds",
		"fa-regular": "fasdr",
		"fa-light": "fasdl",
		"fa-thin": "fasdt"
	}
}, po = {
	classic: [
		"fas",
		"far",
		"fal",
		"fat",
		"fad"
	],
	duotone: [
		"fadr",
		"fadl",
		"fadt"
	],
	sharp: [
		"fass",
		"fasr",
		"fasl",
		"fast"
	],
	"sharp-duotone": [
		"fasds",
		"fasdr",
		"fasdl",
		"fasdt"
	]
}, mo = {
	classic: {
		fab: "fa-brands",
		fad: "fa-duotone",
		fal: "fa-light",
		far: "fa-regular",
		fas: "fa-solid",
		fat: "fa-thin"
	},
	duotone: {
		fadr: "fa-regular",
		fadl: "fa-light",
		fadt: "fa-thin"
	},
	sharp: {
		fass: "fa-solid",
		fasr: "fa-regular",
		fasl: "fa-light",
		fast: "fa-thin"
	},
	"sharp-duotone": {
		fasds: "fa-solid",
		fasdr: "fa-regular",
		fasdl: "fa-light",
		fasdt: "fa-thin"
	}
}, ho = [
	"fa-solid",
	"fa-regular",
	"fa-light",
	"fa-thin",
	"fa-duotone",
	"fa-brands"
], go = [
	"fa",
	"fas",
	"far",
	"fal",
	"fat",
	"fad",
	"fadr",
	"fadl",
	"fadt",
	"fab",
	"fass",
	"fasr",
	"fasl",
	"fast",
	"fasds",
	"fasdr",
	"fasdl",
	"fasdt",
	...co,
	...ho
], _o = [
	"solid",
	"regular",
	"light",
	"thin",
	"duotone",
	"brands"
], vo = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10
], yo = vo.concat([
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	18,
	19,
	20
]), bo = [
	...Object.keys(po),
	..._o,
	"2xs",
	"xs",
	"sm",
	"lg",
	"xl",
	"2xl",
	"beat",
	"border",
	"fade",
	"beat-fade",
	"bounce",
	"flip-both",
	"flip-horizontal",
	"flip-vertical",
	"flip",
	"fw",
	"inverse",
	"layers-counter",
	"layers-text",
	"layers",
	"li",
	"pull-left",
	"pull-right",
	"pulse",
	"rotate-180",
	"rotate-270",
	"rotate-90",
	"rotate-by",
	"shake",
	"spin-pulse",
	"spin-reverse",
	"spin",
	"stack-1x",
	"stack-2x",
	"stack",
	"ul",
	so.GROUP,
	so.SWAP_OPACITY,
	so.PRIMARY,
	so.SECONDARY
].concat(vo.map((e) => `${e}x`), yo.map((e) => `w-${e}`)), xo = {
	"Font Awesome 5 Free": {
		900: "fas",
		400: "far"
	},
	"Font Awesome 5 Pro": {
		900: "fas",
		400: "far",
		normal: "far",
		300: "fal"
	},
	"Font Awesome 5 Brands": {
		400: "fab",
		normal: "fab"
	},
	"Font Awesome 5 Duotone": { 900: "fad" }
}, So = "___FONT_AWESOME___", Co = 16, wo = "fa", To = "svg-inline--fa", Eo = "data-fa-i2svg", Do = "data-fa-pseudo-element", Oo = "data-fa-pseudo-element-pending", ko = "data-prefix", Ao = "data-icon", jo = "fontawesome-i2svg", Mo = "async", No = [
	"HTML",
	"HEAD",
	"STYLE",
	"SCRIPT"
], Po = (() => {
	try {
		return !0;
	} catch {
		return !1;
	}
})();
function Fo(e) {
	return new Proxy(e, { get(e, t) {
		return t in e ? e[t] : e[B];
	} });
}
var Io = R({}, Ga);
Io[B] = R(R(R(R({}, { "fa-duotone": "duotone" }), Ga[B]), to.kit), to["kit-duotone"]);
var Lo = Fo(Io), Ro = R({}, $a);
Ro[B] = R(R(R(R({}, { duotone: "fad" }), Ro[B]), oo.kit), oo["kit-duotone"]);
var zo = Fo(Ro), Bo = R({}, mo);
Bo[B] = R(R({}, Bo[B]), ao.kit);
var Vo = Fo(Bo), Ho = R({}, fo);
Ho[B] = R(R({}, Ho[B]), ro.kit), Fo(Ho);
var Uo = Ua, Wo = "fa-layers-text", Go = Wa;
Fo(R({}, Xa));
var Ko = [
	"class",
	"data-prefix",
	"data-icon",
	"data-fa-transform",
	"data-fa-mask"
], qo = Ka, Jo = [...no, ...bo], Yo = Ra.FontAwesomeConfig || {};
function Xo(e) {
	var t = z.querySelector("script[" + e + "]");
	if (t) return t.getAttribute(e);
}
function Zo(e) {
	return e === "" ? !0 : e === "false" ? !1 : e === "true" || e;
}
z && typeof z.querySelector == "function" && [
	["data-family-prefix", "familyPrefix"],
	["data-css-prefix", "cssPrefix"],
	["data-family-default", "familyDefault"],
	["data-style-default", "styleDefault"],
	["data-replacement-class", "replacementClass"],
	["data-auto-replace-svg", "autoReplaceSvg"],
	["data-auto-add-css", "autoAddCss"],
	["data-auto-a11y", "autoA11y"],
	["data-search-pseudo-elements", "searchPseudoElements"],
	["data-observe-mutations", "observeMutations"],
	["data-mutate-approach", "mutateApproach"],
	["data-keep-original-source", "keepOriginalSource"],
	["data-measure-performance", "measurePerformance"],
	["data-show-missing-icons", "showMissingIcons"]
].forEach((e) => {
	let [t, n] = e, r = Zo(Xo(t));
	r != null && (Yo[n] = r);
});
var Qo = {
	styleDefault: "solid",
	familyDefault: B,
	cssPrefix: wo,
	replacementClass: To,
	autoReplaceSvg: !0,
	autoAddCss: !0,
	autoA11y: !0,
	searchPseudoElements: !1,
	observeMutations: !0,
	mutateApproach: "async",
	keepOriginalSource: !0,
	measurePerformance: !1,
	showMissingIcons: !0
};
Yo.familyPrefix && (Yo.cssPrefix = Yo.familyPrefix);
var $o = R(R({}, Qo), Yo);
$o.autoReplaceSvg || ($o.observeMutations = !1);
var V = {};
Object.keys(Qo).forEach((e) => {
	Object.defineProperty(V, e, {
		enumerable: !0,
		set: function(t) {
			$o[e] = t, es.forEach((e) => e(V));
		},
		get: function() {
			return $o[e];
		}
	});
}), Object.defineProperty(V, "familyPrefix", {
	enumerable: !0,
	set: function(e) {
		$o.cssPrefix = e, es.forEach((e) => e(V));
	},
	get: function() {
		return $o.cssPrefix;
	}
}), Ra.FontAwesomeConfig = V;
var es = [];
function ts(e) {
	return es.push(e), () => {
		es.splice(es.indexOf(e), 1);
	};
}
var ns = Co, rs = {
	size: 16,
	x: 0,
	y: 0,
	rotate: 0,
	flipX: !1,
	flipY: !1
};
function is(e) {
	if (!e || !Va) return;
	let t = z.createElement("style");
	t.setAttribute("type", "text/css"), t.innerHTML = e;
	let n = z.head.childNodes, r = null;
	for (let e = n.length - 1; e > -1; e--) {
		let t = n[e], i = (t.tagName || "").toUpperCase();
		["STYLE", "LINK"].indexOf(i) > -1 && (r = t);
	}
	return z.head.insertBefore(t, r), e;
}
var as = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function os() {
	let e = 12, t = "";
	for (; e-- > 0;) t += as[Math.random() * 62 | 0];
	return t;
}
function ss(e) {
	let t = [];
	for (let n = (e || []).length >>> 0; n--;) t[n] = e[n];
	return t;
}
function cs(e) {
	return e.classList ? ss(e.classList) : (e.getAttribute("class") || "").split(" ").filter((e) => e);
}
function ls(e) {
	return `${e}`.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function us(e) {
	return Object.keys(e || {}).reduce((t, n) => t + `${n}="${ls(e[n])}" `, "").trim();
}
function ds(e) {
	return Object.keys(e || {}).reduce((t, n) => t + `${n}: ${e[n].trim()};`, "");
}
function fs(e) {
	return e.size !== rs.size || e.x !== rs.x || e.y !== rs.y || e.rotate !== rs.rotate || e.flipX || e.flipY;
}
function ps(e) {
	let { transform: t, containerWidth: n, iconWidth: r } = e;
	return {
		outer: { transform: `translate(${n / 2} 256)` },
		inner: { transform: `${`translate(${t.x * 32}, ${t.y * 32}) `} ${`scale(${t.size / 16 * (t.flipX ? -1 : 1)}, ${t.size / 16 * (t.flipY ? -1 : 1)}) `} ${`rotate(${t.rotate} 0 0)`}` },
		path: { transform: `translate(${r / 2 * -1} -256)` }
	};
}
function ms(e) {
	let { transform: t, width: n = Co, height: r = Co, startCentered: i = !1 } = e, a = "";
	return a += i && Ha ? `translate(${t.x / ns - n / 2}em, ${t.y / ns - r / 2}em) ` : i ? `translate(calc(-50% + ${t.x / ns}em), calc(-50% + ${t.y / ns}em)) ` : `translate(${t.x / ns}em, ${t.y / ns}em) `, a += `scale(${t.size / ns * (t.flipX ? -1 : 1)}, ${t.size / ns * (t.flipY ? -1 : 1)}) `, a += `rotate(${t.rotate}deg) `, a;
}
var hs = ":root, :host {\n  --fa-font-solid: normal 900 1em/1 \"Font Awesome 6 Free\";\n  --fa-font-regular: normal 400 1em/1 \"Font Awesome 6 Free\";\n  --fa-font-light: normal 300 1em/1 \"Font Awesome 6 Pro\";\n  --fa-font-thin: normal 100 1em/1 \"Font Awesome 6 Pro\";\n  --fa-font-duotone: normal 900 1em/1 \"Font Awesome 6 Duotone\";\n  --fa-font-duotone-regular: normal 400 1em/1 \"Font Awesome 6 Duotone\";\n  --fa-font-duotone-light: normal 300 1em/1 \"Font Awesome 6 Duotone\";\n  --fa-font-duotone-thin: normal 100 1em/1 \"Font Awesome 6 Duotone\";\n  --fa-font-brands: normal 400 1em/1 \"Font Awesome 6 Brands\";\n  --fa-font-sharp-solid: normal 900 1em/1 \"Font Awesome 6 Sharp\";\n  --fa-font-sharp-regular: normal 400 1em/1 \"Font Awesome 6 Sharp\";\n  --fa-font-sharp-light: normal 300 1em/1 \"Font Awesome 6 Sharp\";\n  --fa-font-sharp-thin: normal 100 1em/1 \"Font Awesome 6 Sharp\";\n  --fa-font-sharp-duotone-solid: normal 900 1em/1 \"Font Awesome 6 Sharp Duotone\";\n  --fa-font-sharp-duotone-regular: normal 400 1em/1 \"Font Awesome 6 Sharp Duotone\";\n  --fa-font-sharp-duotone-light: normal 300 1em/1 \"Font Awesome 6 Sharp Duotone\";\n  --fa-font-sharp-duotone-thin: normal 100 1em/1 \"Font Awesome 6 Sharp Duotone\";\n}\n\nsvg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {\n  overflow: visible;\n  box-sizing: content-box;\n}\n\n.svg-inline--fa {\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285705em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left {\n  margin-right: var(--fa-pull-margin, 0.3em);\n  width: auto;\n}\n.svg-inline--fa.fa-pull-right {\n  margin-left: var(--fa-pull-margin, 0.3em);\n  width: auto;\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  top: 0.25em;\n}\n.svg-inline--fa.fa-fw {\n  width: var(--fa-fw-width, 1.25em);\n}\n\n.fa-layers svg.svg-inline--fa {\n  bottom: 0;\n  left: 0;\n  margin: auto;\n  position: absolute;\n  right: 0;\n  top: 0;\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: 1em;\n}\n.fa-layers svg.svg-inline--fa {\n  transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  transform: translate(-50%, -50%);\n  transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-counter-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  transform: scale(var(--fa-layers-scale, 0.25));\n  transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: 0.625em;\n  line-height: 0.1em;\n  vertical-align: 0.225em;\n}\n\n.fa-xs {\n  font-size: 0.75em;\n  line-height: 0.0833333337em;\n  vertical-align: 0.125em;\n}\n\n.fa-sm {\n  font-size: 0.875em;\n  line-height: 0.0714285718em;\n  vertical-align: 0.0535714295em;\n}\n\n.fa-lg {\n  font-size: 1.25em;\n  line-height: 0.05em;\n  vertical-align: -0.075em;\n}\n\n.fa-xl {\n  font-size: 1.5em;\n  line-height: 0.0416666682em;\n  vertical-align: -0.125em;\n}\n\n.fa-2xl {\n  font-size: 2em;\n  line-height: 0.03125em;\n  vertical-align: -0.1875em;\n}\n\n.fa-fw {\n  text-align: center;\n  width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-left: var(--fa-li-margin, 2.5em);\n  padding-left: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  left: calc(-1 * var(--fa-li-width, 2em));\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.08em);\n  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);\n}\n\n.fa-pull-left {\n  float: left;\n  margin-right: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right {\n  float: right;\n  margin-left: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  animation-name: fa-beat;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  animation-name: fa-bounce;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  animation-name: fa-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  animation-name: fa-beat-fade;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  animation-name: fa-flip;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  animation-name: fa-shake;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  animation-name: fa-spin;\n  animation-delay: var(--fa-animation-delay, 0s);\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 2s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  animation-name: fa-spin;\n  animation-direction: var(--fa-animation-direction, normal);\n  animation-duration: var(--fa-animation-duration, 1s);\n  animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n.fa-bounce,\n.fa-fade,\n.fa-beat-fade,\n.fa-flip,\n.fa-pulse,\n.fa-shake,\n.fa-spin,\n.fa-spin-pulse {\n    animation-delay: -1ms;\n    animation-duration: 1ms;\n    animation-iteration-count: 1;\n    transition-delay: 0s;\n    transition-duration: 0s;\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    transform: scale(1);\n  }\n  45% {\n    transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-shake {\n  0% {\n    transform: rotate(-15deg);\n  }\n  4% {\n    transform: rotate(15deg);\n  }\n  8%, 24% {\n    transform: rotate(-18deg);\n  }\n  12%, 28% {\n    transform: rotate(18deg);\n  }\n  16% {\n    transform: rotate(-22deg);\n  }\n  20% {\n    transform: rotate(22deg);\n  }\n  32% {\n    transform: rotate(-12deg);\n  }\n  36% {\n    transform: rotate(12deg);\n  }\n  40%, 100% {\n    transform: rotate(0deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.fa-stack {\n  display: inline-block;\n  vertical-align: middle;\n  height: 2em;\n  position: relative;\n  width: 2.5em;\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  bottom: 0;\n  left: 0;\n  margin: auto;\n  position: absolute;\n  right: 0;\n  top: 0;\n  z-index: var(--fa-stack-z-index, auto);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  height: 1em;\n  width: 1.25em;\n}\n.svg-inline--fa.fa-stack-2x {\n  height: 2em;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.sr-only,\n.fa-sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n\n.sr-only-focusable:not(:focus),\n.fa-sr-only-focusable:not(:focus) {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}";
function gs() {
	let e = wo, t = To, n = V.cssPrefix, r = V.replacementClass, i = hs;
	if (n !== e || r !== t) {
		let a = RegExp(`\\.${e}\\-`, "g"), o = RegExp(`\\--${e}\\-`, "g"), s = RegExp(`\\.${t}`, "g");
		i = i.replace(a, `.${n}-`).replace(o, `--${n}-`).replace(s, `.${r}`);
	}
	return i;
}
var _s = !1;
function vs() {
	V.autoAddCss && !_s && (is(gs()), _s = !0);
}
var ys = {
	mixout() {
		return { dom: {
			css: gs,
			insertCss: vs
		} };
	},
	hooks() {
		return {
			beforeDOMElementCreation() {
				vs();
			},
			beforeI2svg() {
				vs();
			}
		};
	}
}, bs = Ra || {};
bs[So] || (bs[So] = {}), bs[So].styles || (bs[So].styles = {}), bs[So].hooks || (bs[So].hooks = {}), bs[So].shims || (bs[So].shims = []);
var xs = bs[So], Ss = [], Cs = function() {
	z.removeEventListener("DOMContentLoaded", Cs), ws = 1, Ss.map((e) => e());
}, ws = !1;
Va && (ws = (z.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(z.readyState), ws || z.addEventListener("DOMContentLoaded", Cs));
function Ts(e) {
	Va && (ws ? setTimeout(e, 0) : Ss.push(e));
}
function Es(e) {
	let { tag: t, attributes: n = {}, children: r = [] } = e;
	return typeof e == "string" ? ls(e) : `<${t} ${us(n)}>${r.map(Es).join("")}</${t}>`;
}
function Ds(e, t, n) {
	if (e && e[t] && e[t][n]) return {
		prefix: t,
		iconName: n,
		icon: e[t][n]
	};
}
var Os = function(e, t) {
	return function(n, r, i, a) {
		return e.call(t, n, r, i, a);
	};
}, ks = function(e, t, n, r) {
	var i = Object.keys(e), a = i.length, o = r === void 0 ? t : Os(t, r), s, c, l;
	for (n === void 0 ? (s = 1, l = e[i[0]]) : (s = 0, l = n); s < a; s++) c = i[s], l = o(l, e[c], c, e);
	return l;
};
function As(e) {
	let t = [], n = 0, r = e.length;
	for (; n < r;) {
		let i = e.charCodeAt(n++);
		if (i >= 55296 && i <= 56319 && n < r) {
			let r = e.charCodeAt(n++);
			(r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
		} else t.push(i);
	}
	return t;
}
function js(e) {
	let t = As(e);
	return t.length === 1 ? t[0].toString(16) : null;
}
function Ms(e, t) {
	let n = e.length, r = e.charCodeAt(t), i;
	return r >= 55296 && r <= 56319 && n > t + 1 && (i = e.charCodeAt(t + 1), i >= 56320 && i <= 57343) ? (r - 55296) * 1024 + i - 56320 + 65536 : r;
}
function Ns(e) {
	return Object.keys(e).reduce((t, n) => {
		let r = e[n];
		return r.icon ? t[r.iconName] = r.icon : t[n] = r, t;
	}, {});
}
function Ps(e, t) {
	let { skipHooks: n = !1 } = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = Ns(t);
	typeof xs.hooks.addPack == "function" && !n ? xs.hooks.addPack(e, Ns(t)) : xs.styles[e] = R(R({}, xs.styles[e] || {}), r), e === "fas" && Ps("fa", t);
}
var { styles: Fs, shims: Is } = xs, Ls = Object.keys(Vo), Rs = Ls.reduce((e, t) => (e[t] = Object.keys(Vo[t]), e), {}), zs = null, Bs = {}, Vs = {}, Hs = {}, Us = {}, Ws = {};
function Gs(e) {
	return ~Jo.indexOf(e);
}
function Ks(e, t) {
	let n = t.split("-"), r = n[0], i = n.slice(1).join("-");
	return r === e && i !== "" && !Gs(i) ? i : null;
}
var qs = () => {
	let e = (e) => ks(Fs, (t, n, r) => (t[r] = ks(n, e, {}), t), {});
	Bs = e((e, t, n) => (t[3] && (e[t[3]] = n), t[2] && t[2].filter((e) => typeof e == "number").forEach((t) => {
		e[t.toString(16)] = n;
	}), e)), Vs = e((e, t, n) => (e[n] = n, t[2] && t[2].filter((e) => typeof e == "string").forEach((t) => {
		e[t] = n;
	}), e)), Ws = e((e, t, n) => {
		let r = t[2];
		return e[n] = n, r.forEach((t) => {
			e[t] = n;
		}), e;
	});
	let t = "far" in Fs || V.autoFetchSvg, n = ks(Is, (e, n) => {
		let r = n[0], i = n[1], a = n[2];
		return i === "far" && !t && (i = "fas"), typeof r == "string" && (e.names[r] = {
			prefix: i,
			iconName: a
		}), typeof r == "number" && (e.unicodes[r.toString(16)] = {
			prefix: i,
			iconName: a
		}), e;
	}, {
		names: {},
		unicodes: {}
	});
	Hs = n.names, Us = n.unicodes, zs = nc(V.styleDefault, { family: V.familyDefault });
};
ts((e) => {
	zs = nc(e.styleDefault, { family: V.familyDefault });
}), qs();
function Js(e, t) {
	return (Bs[e] || {})[t];
}
function Ys(e, t) {
	return (Vs[e] || {})[t];
}
function Xs(e, t) {
	return (Ws[e] || {})[t];
}
function Zs(e) {
	return Hs[e] || {
		prefix: null,
		iconName: null
	};
}
function Qs(e) {
	let t = Us[e], n = Js("fas", e);
	return t || (n ? {
		prefix: "fas",
		iconName: n
	} : null) || {
		prefix: null,
		iconName: null
	};
}
function $s() {
	return zs;
}
var ec = () => ({
	prefix: null,
	iconName: null,
	rest: []
});
function tc(e) {
	let t = B, n = Ls.reduce((e, t) => (e[t] = `${V.cssPrefix}-${t}`, e), {});
	return Ya.forEach((r) => {
		(e.includes(n[r]) || e.some((e) => Rs[r].includes(e))) && (t = r);
	}), t;
}
function nc(e) {
	let { family: t = B } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = Lo[t][e];
	if (t === Ja && !e) return "fad";
	let r = zo[t][e] || zo[t][n], i = e in xs.styles ? e : null;
	return r || i || null;
}
function rc(e) {
	let t = [], n = null;
	return e.forEach((e) => {
		let r = Ks(V.cssPrefix, e);
		r ? n = r : e && t.push(e);
	}), {
		iconName: n,
		rest: t
	};
}
function ic(e) {
	return e.sort().filter((e, t, n) => n.indexOf(e) === t);
}
function ac(e) {
	let { skipLookups: t = !1 } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = null, r = go.concat(lo), i = ic(e.filter((e) => r.includes(e))), a = ic(e.filter((e) => !go.includes(e))), [o = null] = i.filter((e) => (n = e, !qa.includes(e))), s = tc(i), c = R(R({}, rc(a)), {}, { prefix: nc(o, { family: s }) });
	return R(R(R({}, c), lc({
		values: e,
		family: s,
		styles: Fs,
		config: V,
		canonical: c,
		givenPrefix: n
	})), oc(t, n, c));
}
function oc(e, t, n) {
	let { prefix: r, iconName: i } = n;
	if (e || !r || !i) return {
		prefix: r,
		iconName: i
	};
	let a = t === "fa" ? Zs(i) : {}, o = Xs(r, i);
	return i = a.iconName || o || i, r = a.prefix || r, r === "far" && !Fs.far && Fs.fas && !V.autoFetchSvg && (r = "fas"), {
		prefix: r,
		iconName: i
	};
}
var sc = Ya.filter((e) => e !== B || e !== Ja), cc = Object.keys(mo).filter((e) => e !== B).map((e) => Object.keys(mo[e])).flat();
function lc(e) {
	let { values: t, family: n, canonical: r, givenPrefix: i = "", styles: a = {}, config: o = {} } = e, s = n === Ja, c = t.includes("fa-duotone") || t.includes("fad"), l = o.familyDefault === "duotone", u = r.prefix === "fad" || r.prefix === "fa-duotone";
	return !s && (c || l || u) && (r.prefix = "fad"), (t.includes("fa-brands") || t.includes("fab")) && (r.prefix = "fab"), !r.prefix && sc.includes(n) && (Object.keys(a).find((e) => cc.includes(e)) || o.autoFetchSvg) && (r.prefix = Qa.get(n).defaultShortPrefixId, r.iconName = Xs(r.prefix, r.iconName) || r.iconName), (r.prefix === "fa" || i === "fa") && (r.prefix = $s() || "fas"), r;
}
var uc = class {
	constructor() {
		this.definitions = {};
	}
	add() {
		let e = [...arguments].reduce(this._pullDefinitions, {});
		Object.keys(e).forEach((t) => {
			this.definitions[t] = R(R({}, this.definitions[t] || {}), e[t]), Ps(t, e[t]);
			let n = Vo[B][t];
			n && Ps(n, e[t]), qs();
		});
	}
	reset() {
		this.definitions = {};
	}
	_pullDefinitions(e, t) {
		let n = t.prefix && t.iconName && t.icon ? { 0: t } : t;
		return Object.keys(n).map((t) => {
			let { prefix: r, iconName: i, icon: a } = n[t], o = a[2];
			e[r] || (e[r] = {}), o.length > 0 && o.forEach((t) => {
				typeof t == "string" && (e[r][t] = a);
			}), e[r][i] = a;
		}), e;
	}
}, dc = [], fc = {}, pc = {}, mc = Object.keys(pc);
function hc(e, t) {
	let { mixoutsTo: n } = t;
	return dc = e, fc = {}, Object.keys(pc).forEach((e) => {
		mc.indexOf(e) === -1 && delete pc[e];
	}), dc.forEach((e) => {
		let t = e.mixout ? e.mixout() : {};
		if (Object.keys(t).forEach((e) => {
			typeof t[e] == "function" && (n[e] = t[e]), typeof t[e] == "object" && Object.keys(t[e]).forEach((r) => {
				n[e] || (n[e] = {}), n[e][r] = t[e][r];
			});
		}), e.hooks) {
			let t = e.hooks();
			Object.keys(t).forEach((e) => {
				fc[e] || (fc[e] = []), fc[e].push(t[e]);
			});
		}
		e.provides && e.provides(pc);
	}), n;
}
function gc(e, t) {
	var n = [...arguments].slice(2);
	return (fc[e] || []).forEach((e) => {
		t = e.apply(null, [t, ...n]);
	}), t;
}
function _c(e) {
	var t = [...arguments].slice(1);
	(fc[e] || []).forEach((e) => {
		e.apply(null, t);
	});
}
function vc() {
	let e = arguments[0], t = Array.prototype.slice.call(arguments, 1);
	return pc[e] ? pc[e].apply(null, t) : void 0;
}
function yc(e) {
	e.prefix === "fa" && (e.prefix = "fas");
	let { iconName: t } = e, n = e.prefix || $s();
	if (t) return t = Xs(n, t) || t, Ds(bc.definitions, n, t) || Ds(xs.styles, n, t);
}
var bc = new uc(), xc = {
	noAuto: () => {
		V.autoReplaceSvg = !1, V.observeMutations = !1, _c("noAuto");
	},
	config: V,
	dom: {
		i2svg: function() {
			let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
			return Va ? (_c("beforeI2svg", e), vc("pseudoElements2svg", e), vc("i2svg", e)) : Promise.reject(/* @__PURE__ */ Error("Operation requires a DOM of some kind."));
		},
		watch: function() {
			let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, { autoReplaceSvgRoot: t } = e;
			V.autoReplaceSvg === !1 && (V.autoReplaceSvg = !0), V.observeMutations = !0, Ts(() => {
				Sc({ autoReplaceSvgRoot: t }), _c("watch", e);
			});
		}
	},
	parse: { icon: (e) => {
		if (e === null) return null;
		if (typeof e == "object" && e.prefix && e.iconName) return {
			prefix: e.prefix,
			iconName: Xs(e.prefix, e.iconName) || e.iconName
		};
		if (Array.isArray(e) && e.length === 2) {
			let t = e[1].indexOf("fa-") === 0 ? e[1].slice(3) : e[1], n = nc(e[0]);
			return {
				prefix: n,
				iconName: Xs(n, t) || t
			};
		}
		if (typeof e == "string" && (e.indexOf(`${V.cssPrefix}-`) > -1 || e.match(Uo))) {
			let t = ac(e.split(" "), { skipLookups: !0 });
			return {
				prefix: t.prefix || $s(),
				iconName: Xs(t.prefix, t.iconName) || t.iconName
			};
		}
		if (typeof e == "string") {
			let t = $s();
			return {
				prefix: t,
				iconName: Xs(t, e) || e
			};
		}
	} },
	library: bc,
	findIconDefinition: yc,
	toHtml: Es
}, Sc = function() {
	let { autoReplaceSvgRoot: e = z } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	(Object.keys(xs.styles).length > 0 || V.autoFetchSvg) && Va && V.autoReplaceSvg && xc.dom.i2svg({ node: e });
};
function Cc(e, t) {
	return Object.defineProperty(e, "abstract", { get: t }), Object.defineProperty(e, "html", { get: function() {
		return e.abstract.map((e) => Es(e));
	} }), Object.defineProperty(e, "node", { get: function() {
		if (!Va) return;
		let t = z.createElement("div");
		return t.innerHTML = e.html, t.children;
	} }), e;
}
function wc(e) {
	let { children: t, main: n, mask: r, attributes: i, styles: a, transform: o } = e;
	if (fs(o) && n.found && !r.found) {
		let { width: e, height: t } = n, r = {
			x: e / t / 2,
			y: .5
		};
		i.style = ds(R(R({}, a), {}, { "transform-origin": `${r.x + o.x / 16}em ${r.y + o.y / 16}em` }));
	}
	return [{
		tag: "svg",
		attributes: i,
		children: t
	}];
}
function Tc(e) {
	let { prefix: t, iconName: n, children: r, attributes: i, symbol: a } = e, o = a === !0 ? `${t}-${V.cssPrefix}-${n}` : a;
	return [{
		tag: "svg",
		attributes: { style: "display: none;" },
		children: [{
			tag: "symbol",
			attributes: R(R({}, i), {}, { id: o }),
			children: r
		}]
	}];
}
function Ec(e) {
	let { icons: { main: t, mask: n }, prefix: r, iconName: i, transform: a, symbol: o, title: s, maskId: c, titleId: l, extra: u, watchable: d = !1 } = e, { width: f, height: p } = n.found ? n : t, m = io.includes(r), h = [V.replacementClass, i ? `${V.cssPrefix}-${i}` : ""].filter((e) => u.classes.indexOf(e) === -1).filter((e) => e !== "" || !!e).concat(u.classes).join(" "), g = {
		children: [],
		attributes: R(R({}, u.attributes), {}, {
			"data-prefix": r,
			"data-icon": i,
			class: h,
			role: u.attributes.role || "img",
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: `0 0 ${f} ${p}`
		})
	}, _ = m && !~u.classes.indexOf("fa-fw") ? { width: `${f / p * 16 * .0625}em` } : {};
	d && (g.attributes[Eo] = ""), s && (g.children.push({
		tag: "title",
		attributes: { id: g.attributes["aria-labelledby"] || `title-${l || os()}` },
		children: [s]
	}), delete g.attributes.title);
	let v = R(R({}, g), {}, {
		prefix: r,
		iconName: i,
		main: t,
		mask: n,
		maskId: c,
		transform: a,
		symbol: o,
		styles: R(R({}, _), u.styles)
	}), { children: y, attributes: b } = n.found && t.found ? vc("generateAbstractMask", v) || {
		children: [],
		attributes: {}
	} : vc("generateAbstractIcon", v) || {
		children: [],
		attributes: {}
	};
	return v.children = y, v.attributes = b, o ? Tc(v) : wc(v);
}
function Dc(e) {
	let { content: t, width: n, height: r, transform: i, title: a, extra: o, watchable: s = !1 } = e, c = R(R(R({}, o.attributes), a ? { title: a } : {}), {}, { class: o.classes.join(" ") });
	s && (c[Eo] = "");
	let l = R({}, o.styles);
	fs(i) && (l.transform = ms({
		transform: i,
		startCentered: !0,
		width: n,
		height: r
	}), l["-webkit-transform"] = l.transform);
	let u = ds(l);
	u.length > 0 && (c.style = u);
	let d = [];
	return d.push({
		tag: "span",
		attributes: c,
		children: [t]
	}), a && d.push({
		tag: "span",
		attributes: { class: "sr-only" },
		children: [a]
	}), d;
}
function Oc(e) {
	let { content: t, title: n, extra: r } = e, i = R(R(R({}, r.attributes), n ? { title: n } : {}), {}, { class: r.classes.join(" ") }), a = ds(r.styles);
	a.length > 0 && (i.style = a);
	let o = [];
	return o.push({
		tag: "span",
		attributes: i,
		children: [t]
	}), n && o.push({
		tag: "span",
		attributes: { class: "sr-only" },
		children: [n]
	}), o;
}
var { styles: kc } = xs;
function Ac(e) {
	let t = e[0], n = e[1], [r] = e.slice(4), i = null;
	return i = Array.isArray(r) ? {
		tag: "g",
		attributes: { class: `${V.cssPrefix}-${qo.GROUP}` },
		children: [{
			tag: "path",
			attributes: {
				class: `${V.cssPrefix}-${qo.SECONDARY}`,
				fill: "currentColor",
				d: r[0]
			}
		}, {
			tag: "path",
			attributes: {
				class: `${V.cssPrefix}-${qo.PRIMARY}`,
				fill: "currentColor",
				d: r[1]
			}
		}]
	} : {
		tag: "path",
		attributes: {
			fill: "currentColor",
			d: r
		}
	}, {
		found: !0,
		width: t,
		height: n,
		icon: i
	};
}
var jc = {
	found: !1,
	width: 512,
	height: 512
};
function Mc(e, t) {
	!Po && !V.showMissingIcons && e && console.error(`Icon with name "${e}" and prefix "${t}" is missing.`);
}
function Nc(e, t) {
	let n = t;
	return t === "fa" && V.styleDefault !== null && (t = $s()), new Promise((r, i) => {
		if (n === "fa") {
			let n = Zs(e) || {};
			e = n.iconName || e, t = n.prefix || t;
		}
		if (e && t && kc[t] && kc[t][e]) {
			let n = kc[t][e];
			return r(Ac(n));
		}
		Mc(e, t), r(R(R({}, jc), {}, { icon: V.showMissingIcons && e && vc("missingIconAbstract") || {} }));
	});
}
var Pc = () => {}, Fc = V.measurePerformance && Ba && Ba.mark && Ba.measure ? Ba : {
	mark: Pc,
	measure: Pc
}, Ic = "FA \"6.7.2\"", Lc = (e) => (Fc.mark(`${Ic} ${e} begins`), () => Rc(e)), Rc = (e) => {
	Fc.mark(`${Ic} ${e} ends`), Fc.measure(`${Ic} ${e}`, `${Ic} ${e} begins`, `${Ic} ${e} ends`);
}, zc = {
	begin: Lc,
	end: Rc
}, Bc = () => {};
function Vc(e) {
	return typeof (e.getAttribute ? e.getAttribute(Eo) : null) == "string";
}
function Hc(e) {
	let t = e.getAttribute ? e.getAttribute(ko) : null, n = e.getAttribute ? e.getAttribute(Ao) : null;
	return t && n;
}
function Uc(e) {
	return e && e.classList && e.classList.contains && e.classList.contains(V.replacementClass);
}
function Wc() {
	return V.autoReplaceSvg === !0 ? Yc.replace : Yc[V.autoReplaceSvg] || Yc.replace;
}
function Gc(e) {
	return z.createElementNS("http://www.w3.org/2000/svg", e);
}
function Kc(e) {
	return z.createElement(e);
}
function qc(e) {
	let { ceFn: t = e.tag === "svg" ? Gc : Kc } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (typeof e == "string") return z.createTextNode(e);
	let n = t(e.tag);
	return Object.keys(e.attributes || []).forEach(function(t) {
		n.setAttribute(t, e.attributes[t]);
	}), (e.children || []).forEach(function(e) {
		n.appendChild(qc(e, { ceFn: t }));
	}), n;
}
function Jc(e) {
	let t = ` ${e.outerHTML} `;
	return t = `${t}Font Awesome fontawesome.com `, t;
}
var Yc = {
	replace: function(e) {
		let t = e[0];
		if (t.parentNode) {
			if (e[1].forEach((e) => {
				t.parentNode.insertBefore(qc(e), t);
			}), t.getAttribute(Eo) === null && V.keepOriginalSource) {
				let e = z.createComment(Jc(t));
				t.parentNode.replaceChild(e, t);
			} else t.remove();
		}
	},
	nest: function(e) {
		let t = e[0], n = e[1];
		if (~cs(t).indexOf(V.replacementClass)) return Yc.replace(e);
		let r = RegExp(`${V.cssPrefix}-.*`);
		if (delete n[0].attributes.id, n[0].attributes.class) {
			let e = n[0].attributes.class.split(" ").reduce((e, t) => (t === V.replacementClass || t.match(r) ? e.toSvg.push(t) : e.toNode.push(t), e), {
				toNode: [],
				toSvg: []
			});
			n[0].attributes.class = e.toSvg.join(" "), e.toNode.length === 0 ? t.removeAttribute("class") : t.setAttribute("class", e.toNode.join(" "));
		}
		let i = n.map((e) => Es(e)).join("\n");
		t.setAttribute(Eo, ""), t.innerHTML = i;
	}
};
function Xc(e) {
	e();
}
function Zc(e, t) {
	let n = typeof t == "function" ? t : Bc;
	if (e.length === 0) n();
	else {
		let t = Xc;
		V.mutateApproach === Mo && (t = Ra.requestAnimationFrame || Xc), t(() => {
			let t = Wc(), r = zc.begin("mutate");
			e.map(t), r(), n();
		});
	}
}
var Qc = !1;
function $c() {
	Qc = !0;
}
function el() {
	Qc = !1;
}
var tl = null;
function nl(e) {
	if (!za || !V.observeMutations) return;
	let { treeCallback: t = Bc, nodeCallback: n = Bc, pseudoElementsCallback: r = Bc, observeMutationsRoot: i = z } = e;
	tl = new za((e) => {
		if (Qc) return;
		let i = $s();
		ss(e).forEach((e) => {
			if (e.type === "childList" && e.addedNodes.length > 0 && !Vc(e.addedNodes[0]) && (V.searchPseudoElements && r(e.target), t(e.target)), e.type === "attributes" && e.target.parentNode && V.searchPseudoElements && r(e.target.parentNode), e.type === "attributes" && Vc(e.target) && ~Ko.indexOf(e.attributeName)) {
				if (e.attributeName === "class" && Hc(e.target)) {
					let { prefix: t, iconName: n } = ac(cs(e.target));
					e.target.setAttribute(ko, t || i), n && e.target.setAttribute(Ao, n);
				} else Uc(e.target) && n(e.target);
			}
		});
	}), Va && tl.observe(i, {
		childList: !0,
		attributes: !0,
		characterData: !0,
		subtree: !0
	});
}
function rl() {
	tl && tl.disconnect();
}
function il(e) {
	let t = e.getAttribute("style"), n = [];
	return t && (n = t.split(";").reduce((e, t) => {
		let n = t.split(":"), r = n[0], i = n.slice(1);
		return r && i.length > 0 && (e[r] = i.join(":").trim()), e;
	}, {})), n;
}
function al(e) {
	let t = e.getAttribute("data-prefix"), n = e.getAttribute("data-icon"), r = e.innerText === void 0 ? "" : e.innerText.trim(), i = ac(cs(e));
	return i.prefix ||= $s(), t && n && (i.prefix = t, i.iconName = n), i.iconName && i.prefix || (i.prefix && r.length > 0 && (i.iconName = Ys(i.prefix, e.innerText) || Js(i.prefix, js(e.innerText))), !i.iconName && V.autoFetchSvg && e.firstChild && e.firstChild.nodeType === Node.TEXT_NODE && (i.iconName = e.firstChild.data)), i;
}
function ol(e) {
	let t = ss(e.attributes).reduce((e, t) => (e.name !== "class" && e.name !== "style" && (e[t.name] = t.value), e), {}), n = e.getAttribute("title"), r = e.getAttribute("data-fa-title-id");
	return V.autoA11y && (n ? t["aria-labelledby"] = `${V.replacementClass}-title-${r || os()}` : (t["aria-hidden"] = "true", t.focusable = "false")), t;
}
function sl() {
	return {
		iconName: null,
		title: null,
		titleId: null,
		prefix: null,
		transform: rs,
		symbol: !1,
		mask: {
			iconName: null,
			prefix: null,
			rest: []
		},
		maskId: null,
		extra: {
			classes: [],
			styles: {},
			attributes: {}
		}
	};
}
function cl(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : { styleParser: !0 }, { iconName: n, prefix: r, rest: i } = al(e), a = ol(e), o = gc("parseNodeAttributes", {}, e), s = t.styleParser ? il(e) : [];
	return R({
		iconName: n,
		title: e.getAttribute("title"),
		titleId: e.getAttribute("data-fa-title-id"),
		prefix: r,
		transform: rs,
		mask: {
			iconName: null,
			prefix: null,
			rest: []
		},
		maskId: null,
		symbol: !1,
		extra: {
			classes: i,
			styles: s,
			attributes: a
		}
	}, o);
}
var { styles: ll } = xs;
function ul(e) {
	let t = V.autoReplaceSvg === "nest" ? cl(e, { styleParser: !1 }) : cl(e);
	return ~t.extra.classes.indexOf(Wo) ? vc("generateLayersText", e, t) : vc("generateSvgReplacementMutation", e, t);
}
function dl() {
	return [...eo, ...go];
}
function fl(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
	if (!Va) return Promise.resolve();
	let n = z.documentElement.classList, r = (e) => n.add(`${jo}-${e}`), i = (e) => n.remove(`${jo}-${e}`), a = V.autoFetchSvg ? dl() : qa.concat(Object.keys(ll));
	a.includes("fa") || a.push("fa");
	let o = [`.${Wo}:not([${Eo}])`].concat(a.map((e) => `.${e}:not([${Eo}])`)).join(", ");
	if (o.length === 0) return Promise.resolve();
	let s = [];
	try {
		s = ss(e.querySelectorAll(o));
	} catch {}
	if (s.length > 0) r("pending"), i("complete");
	else return Promise.resolve();
	let c = zc.begin("onTree"), l = s.reduce((e, t) => {
		try {
			let n = ul(t);
			n && e.push(n);
		} catch (e) {
			Po || e.name === "MissingIcon" && console.error(e);
		}
		return e;
	}, []);
	return new Promise((e, n) => {
		Promise.all(l).then((n) => {
			Zc(n, () => {
				r("active"), r("complete"), i("pending"), typeof t == "function" && t(), c(), e();
			});
		}).catch((e) => {
			c(), n(e);
		});
	});
}
function pl(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
	ul(e).then((e) => {
		e && Zc([e], t);
	});
}
function ml(e) {
	return function(t) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = (t || {}).icon ? t : yc(t || {}), { mask: i } = n;
		return i &&= (i || {}).icon ? i : yc(i || {}), e(r, R(R({}, n), {}, { mask: i }));
	};
}
var hl = function(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, { transform: n = rs, symbol: r = !1, mask: i = null, maskId: a = null, title: o = null, titleId: s = null, classes: c = [], attributes: l = {}, styles: u = {} } = t;
	if (!e) return;
	let { prefix: d, iconName: f, icon: p } = e;
	return Cc(R({ type: "icon" }, e), () => (_c("beforeDOMElementCreation", {
		iconDefinition: e,
		params: t
	}), V.autoA11y && (o ? l["aria-labelledby"] = `${V.replacementClass}-title-${s || os()}` : (l["aria-hidden"] = "true", l.focusable = "false")), Ec({
		icons: {
			main: Ac(p),
			mask: i ? Ac(i.icon) : {
				found: !1,
				width: null,
				height: null,
				icon: {}
			}
		},
		prefix: d,
		iconName: f,
		transform: R(R({}, rs), n),
		symbol: r,
		title: o,
		maskId: a,
		titleId: s,
		extra: {
			attributes: l,
			styles: u,
			classes: c
		}
	})));
}, gl = {
	mixout() {
		return { icon: ml(hl) };
	},
	hooks() {
		return { mutationObserverCallbacks(e) {
			return e.treeCallback = fl, e.nodeCallback = pl, e;
		} };
	},
	provides(e) {
		e.i2svg = function(e) {
			let { node: t = z, callback: n = () => {} } = e;
			return fl(t, n);
		}, e.generateSvgReplacementMutation = function(e, t) {
			let { iconName: n, title: r, titleId: i, prefix: a, transform: o, symbol: s, mask: c, maskId: l, extra: u } = t;
			return new Promise((t, d) => {
				Promise.all([Nc(n, a), c.iconName ? Nc(c.iconName, c.prefix) : Promise.resolve({
					found: !1,
					width: 512,
					height: 512,
					icon: {}
				})]).then((c) => {
					let [d, f] = c;
					t([e, Ec({
						icons: {
							main: d,
							mask: f
						},
						prefix: a,
						iconName: n,
						transform: o,
						symbol: s,
						maskId: l,
						title: r,
						titleId: i,
						extra: u,
						watchable: !0
					})]);
				}).catch(d);
			});
		}, e.generateAbstractIcon = function(e) {
			let { children: t, attributes: n, main: r, transform: i, styles: a } = e, o = ds(a);
			o.length > 0 && (n.style = o);
			let s;
			return fs(i) && (s = vc("generateAbstractTransformGrouping", {
				main: r,
				transform: i,
				containerWidth: r.width,
				iconWidth: r.width
			})), t.push(s || r.icon), {
				children: t,
				attributes: n
			};
		};
	}
}, _l = { mixout() {
	return { layer(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, { classes: n = [] } = t;
		return Cc({ type: "layer" }, () => {
			_c("beforeDOMElementCreation", {
				assembler: e,
				params: t
			});
			let r = [];
			return e((e) => {
				Array.isArray(e) ? e.map((e) => {
					r = r.concat(e.abstract);
				}) : r = r.concat(e.abstract);
			}), [{
				tag: "span",
				attributes: { class: [`${V.cssPrefix}-layers`, ...n].join(" ") },
				children: r
			}];
		});
	} };
} }, vl = { mixout() {
	return { counter(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, { title: n = null, classes: r = [], attributes: i = {}, styles: a = {} } = t;
		return Cc({
			type: "counter",
			content: e
		}, () => (_c("beforeDOMElementCreation", {
			content: e,
			params: t
		}), Oc({
			content: e.toString(),
			title: n,
			extra: {
				attributes: i,
				styles: a,
				classes: [`${V.cssPrefix}-layers-counter`, ...r]
			}
		})));
	} };
} }, yl = {
	mixout() {
		return { text(e) {
			let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, { transform: n = rs, title: r = null, classes: i = [], attributes: a = {}, styles: o = {} } = t;
			return Cc({
				type: "text",
				content: e
			}, () => (_c("beforeDOMElementCreation", {
				content: e,
				params: t
			}), Dc({
				content: e,
				transform: R(R({}, rs), n),
				title: r,
				extra: {
					attributes: a,
					styles: o,
					classes: [`${V.cssPrefix}-layers-text`, ...i]
				}
			})));
		} };
	},
	provides(e) {
		e.generateLayersText = function(e, t) {
			let { title: n, transform: r, extra: i } = t, a = null, o = null;
			if (Ha) {
				let t = parseInt(getComputedStyle(e).fontSize, 10), n = e.getBoundingClientRect();
				a = n.width / t, o = n.height / t;
			}
			return V.autoA11y && !n && (i.attributes["aria-hidden"] = "true"), Promise.resolve([e, Dc({
				content: e.innerHTML,
				width: a,
				height: o,
				transform: r,
				title: n,
				extra: i,
				watchable: !0
			})]);
		};
	}
}, bl = /* @__PURE__ */ RegExp("\"", "ug"), xl = [1105920, 1112319], Sl = R(R(R(R({}, { FontAwesome: {
	normal: "fas",
	400: "fas"
} }), Za), xo), uo), Cl = Object.keys(Sl).reduce((e, t) => (e[t.toLowerCase()] = Sl[t], e), {}), wl = Object.keys(Cl).reduce((e, t) => {
	let n = Cl[t];
	return e[t] = n[900] || [...Object.entries(n)][0][1], e;
}, {});
function Tl(e) {
	let t = e.replace(bl, ""), n = Ms(t, 0), r = n >= xl[0] && n <= xl[1], i = t.length === 2 && t[0] === t[1];
	return {
		value: js(i ? t[0] : t),
		isSecondary: r || i
	};
}
function El(e, t) {
	let n = e.replace(/^['"]|['"]$/g, "").toLowerCase(), r = parseInt(t), i = isNaN(r) ? "normal" : r;
	return (Cl[n] || {})[i] || wl[n];
}
function Dl(e, t) {
	let n = `${Oo}${t.replace(":", "-")}`;
	return new Promise((r, i) => {
		if (e.getAttribute(n) !== null) return r();
		let a = ss(e.children).filter((e) => e.getAttribute(Do) === t)[0], o = Ra.getComputedStyle(e, t), s = o.getPropertyValue("font-family"), c = s.match(Go), l = o.getPropertyValue("font-weight"), u = o.getPropertyValue("content");
		if (a && !c) return e.removeChild(a), r();
		if (c && u !== "none" && u !== "") {
			let u = o.getPropertyValue("content"), d = El(s, l), { value: f, isSecondary: p } = Tl(u), m = c[0].startsWith("FontAwesome"), h = Js(d, f), g = h;
			if (m) {
				let e = Qs(f);
				e.iconName && e.prefix && (h = e.iconName, d = e.prefix);
			}
			if (h && !p && (!a || a.getAttribute(ko) !== d || a.getAttribute(Ao) !== g)) {
				e.setAttribute(n, g), a && e.removeChild(a);
				let o = sl(), { extra: s } = o;
				s.attributes[Do] = t, Nc(h, d).then((i) => {
					let a = Ec(R(R({}, o), {}, {
						icons: {
							main: i,
							mask: ec()
						},
						prefix: d,
						iconName: g,
						extra: s,
						watchable: !0
					})), c = z.createElementNS("http://www.w3.org/2000/svg", "svg");
					t === "::before" ? e.insertBefore(c, e.firstChild) : e.appendChild(c), c.outerHTML = a.map((e) => Es(e)).join("\n"), e.removeAttribute(n), r();
				}).catch(i);
			} else r();
		} else r();
	});
}
function Ol(e) {
	return Promise.all([Dl(e, "::before"), Dl(e, "::after")]);
}
function kl(e) {
	return e.parentNode !== document.head && !~No.indexOf(e.tagName.toUpperCase()) && !e.getAttribute(Do) && (!e.parentNode || e.parentNode.tagName !== "svg");
}
function Al(e) {
	if (Va) return new Promise((t, n) => {
		let r = ss(e.querySelectorAll("*")).filter(kl).map(Ol), i = zc.begin("searchPseudoElements");
		$c(), Promise.all(r).then(() => {
			i(), el(), t();
		}).catch(() => {
			i(), el(), n();
		});
	});
}
var jl = {
	hooks() {
		return { mutationObserverCallbacks(e) {
			return e.pseudoElementsCallback = Al, e;
		} };
	},
	provides(e) {
		e.pseudoElements2svg = function(e) {
			let { node: t = z } = e;
			V.searchPseudoElements && Al(t);
		};
	}
}, Ml = !1, Nl = {
	mixout() {
		return { dom: { unwatch() {
			$c(), Ml = !0;
		} } };
	},
	hooks() {
		return {
			bootstrap() {
				nl(gc("mutationObserverCallbacks", {}));
			},
			noAuto() {
				rl();
			},
			watch(e) {
				let { observeMutationsRoot: t } = e;
				Ml ? el() : nl(gc("mutationObserverCallbacks", { observeMutationsRoot: t }));
			}
		};
	}
}, Pl = (e) => e.toLowerCase().split(" ").reduce((e, t) => {
	let n = t.toLowerCase().split("-"), r = n[0], i = n.slice(1).join("-");
	if (r && i === "h") return e.flipX = !0, e;
	if (r && i === "v") return e.flipY = !0, e;
	if (i = parseFloat(i), isNaN(i)) return e;
	switch (r) {
		case "grow":
			e.size += i;
			break;
		case "shrink":
			e.size -= i;
			break;
		case "left":
			e.x -= i;
			break;
		case "right":
			e.x += i;
			break;
		case "up":
			e.y -= i;
			break;
		case "down":
			e.y += i;
			break;
		case "rotate": e.rotate += i;
	}
	return e;
}, {
	size: 16,
	x: 0,
	y: 0,
	flipX: !1,
	flipY: !1,
	rotate: 0
}), Fl = {
	mixout() {
		return { parse: { transform: (e) => Pl(e) } };
	},
	hooks() {
		return { parseNodeAttributes(e, t) {
			let n = t.getAttribute("data-fa-transform");
			return n && (e.transform = Pl(n)), e;
		} };
	},
	provides(e) {
		e.generateAbstractTransformGrouping = function(e) {
			let { main: t, transform: n, containerWidth: r, iconWidth: i } = e, a = {
				outer: { transform: `translate(${r / 2} 256)` },
				inner: { transform: `${`translate(${n.x * 32}, ${n.y * 32}) `} ${`scale(${n.size / 16 * (n.flipX ? -1 : 1)}, ${n.size / 16 * (n.flipY ? -1 : 1)}) `} ${`rotate(${n.rotate} 0 0)`}` },
				path: { transform: `translate(${i / 2 * -1} -256)` }
			};
			return {
				tag: "g",
				attributes: R({}, a.outer),
				children: [{
					tag: "g",
					attributes: R({}, a.inner),
					children: [{
						tag: t.icon.tag,
						children: t.icon.children,
						attributes: R(R({}, t.icon.attributes), a.path)
					}]
				}]
			};
		};
	}
}, Il = {
	x: 0,
	y: 0,
	width: "100%",
	height: "100%"
};
function Ll(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
	return e.attributes && (e.attributes.fill || t) && (e.attributes.fill = "black"), e;
}
function Rl(e) {
	return e.tag === "g" ? e.children : [e];
}
hc([
	ys,
	gl,
	_l,
	vl,
	yl,
	jl,
	Nl,
	Fl,
	{
		hooks() {
			return { parseNodeAttributes(e, t) {
				let n = t.getAttribute("data-fa-mask"), r = n ? ac(n.split(" ").map((e) => e.trim())) : ec();
				return r.prefix ||= $s(), e.mask = r, e.maskId = t.getAttribute("data-fa-mask-id"), e;
			} };
		},
		provides(e) {
			e.generateAbstractMask = function(e) {
				let { children: t, attributes: n, main: r, mask: i, maskId: a, transform: o } = e, { width: s, icon: c } = r, { width: l, icon: u } = i, d = ps({
					transform: o,
					containerWidth: l,
					iconWidth: s
				}), f = {
					tag: "rect",
					attributes: R(R({}, Il), {}, { fill: "white" })
				}, p = c.children ? { children: c.children.map(Ll) } : {}, m = {
					tag: "g",
					attributes: R({}, d.inner),
					children: [Ll(R({
						tag: c.tag,
						attributes: R(R({}, c.attributes), d.path)
					}, p))]
				}, h = {
					tag: "g",
					attributes: R({}, d.outer),
					children: [m]
				}, g = `mask-${a || os()}`, _ = `clip-${a || os()}`, v = {
					tag: "mask",
					attributes: R(R({}, Il), {}, {
						id: g,
						maskUnits: "userSpaceOnUse",
						maskContentUnits: "userSpaceOnUse"
					}),
					children: [f, h]
				}, y = {
					tag: "defs",
					children: [{
						tag: "clipPath",
						attributes: { id: _ },
						children: Rl(u)
					}, v]
				};
				return t.push(y, {
					tag: "rect",
					attributes: R({
						fill: "currentColor",
						"clip-path": `url(#${_})`,
						mask: `url(#${g})`
					}, Il)
				}), {
					children: t,
					attributes: n
				};
			};
		}
	},
	{ provides(e) {
		let t = !1;
		Ra.matchMedia && (t = Ra.matchMedia("(prefers-reduced-motion: reduce)").matches), e.missingIconAbstract = function() {
			let e = [], n = { fill: "currentColor" }, r = {
				attributeType: "XML",
				repeatCount: "indefinite",
				dur: "2s"
			};
			e.push({
				tag: "path",
				attributes: R(R({}, n), {}, { d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z" })
			});
			let i = R(R({}, r), {}, { attributeName: "opacity" }), a = {
				tag: "circle",
				attributes: R(R({}, n), {}, {
					cx: "256",
					cy: "364",
					r: "28"
				}),
				children: []
			};
			return t || a.children.push({
				tag: "animate",
				attributes: R(R({}, r), {}, {
					attributeName: "r",
					values: "28;14;28;28;14;28;"
				})
			}, {
				tag: "animate",
				attributes: R(R({}, i), {}, { values: "1;0;1;1;0;1;" })
			}), e.push(a), e.push({
				tag: "path",
				attributes: R(R({}, n), {}, {
					opacity: "1",
					d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
				}),
				children: t ? [] : [{
					tag: "animate",
					attributes: R(R({}, i), {}, { values: "1;0;0;0;0;1;" })
				}]
			}), t || e.push({
				tag: "path",
				attributes: R(R({}, n), {}, {
					opacity: "0",
					d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"
				}),
				children: [{
					tag: "animate",
					attributes: R(R({}, i), {}, { values: "0;0;1;1;0;0;" })
				}]
			}), {
				tag: "g",
				attributes: { class: "missing" },
				children: e
			};
		};
	} },
	{ hooks() {
		return { parseNodeAttributes(e, t) {
			let n = t.getAttribute("data-fa-symbol");
			return e.symbol = n === null ? !1 : n === "" || n, e;
		} };
	} }
], { mixoutsTo: xc }), xc.noAuto, xc.config, xc.library;
var zl = xc.dom;
xc.parse, xc.findIconDefinition, xc.toHtml;
var H = xc.icon;
xc.layer, xc.text, xc.counter;
//#endregion
//#region ../../node_modules/redux/dist/redux.mjs
function U(e) {
	return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Bl = typeof Symbol == "function" && Symbol.observable || "@@observable", Vl = () => Math.random().toString(36).substring(7).split("").join("."), Hl = {
	INIT: `@@redux/INIT${/* @__PURE__ */ Vl()}`,
	REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Vl()}`,
	PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Vl()}`
};
function Ul(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Wl(e, t, n) {
	if (typeof e != "function") throw Error(U(2));
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(U(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(U(1));
		return n(Wl)(e, t);
	}
	let r = e, i = t, a = /* @__PURE__ */ new Map(), o = a, s = 0, c = !1;
	function l() {
		o === a && (o = /* @__PURE__ */ new Map(), a.forEach((e, t) => {
			o.set(t, e);
		}));
	}
	function u() {
		if (c) throw Error(U(3));
		return i;
	}
	function d(e) {
		if (typeof e != "function") throw Error(U(4));
		if (c) throw Error(U(5));
		let t = !0;
		l();
		let n = s++;
		return o.set(n, e), function() {
			if (t) {
				if (c) throw Error(U(6));
				t = !1, l(), o.delete(n), a = null;
			}
		};
	}
	function f(e) {
		if (!Ul(e)) throw Error(U(7));
		if (e.type === void 0) throw Error(U(8));
		if (typeof e.type != "string") throw Error(U(17));
		if (c) throw Error(U(9));
		try {
			c = !0, i = r(i, e);
		} finally {
			c = !1;
		}
		return (a = o).forEach((e) => {
			e();
		}), e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(U(10));
		r = e, f({ type: Hl.REPLACE });
	}
	function m() {
		let e = d;
		return {
			subscribe(t) {
				if (typeof t != "object" || !t) throw Error(U(11));
				function n() {
					let e = t;
					e.next && e.next(u());
				}
				return n(), { unsubscribe: e(n) };
			},
			[Bl]() {
				return this;
			}
		};
	}
	return f({ type: Hl.INIT }), {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p,
		[Bl]: m
	};
}
function Gl(e) {
	Object.keys(e).forEach((t) => {
		let n = e[t];
		if (n(void 0, { type: Hl.INIT }) === void 0) throw Error(U(12));
		if (n(void 0, { type: Hl.PROBE_UNKNOWN_ACTION() }) === void 0) throw Error(U(13));
	});
}
function Kl(e) {
	let t = Object.keys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof e[i] == "function" && (n[i] = e[i]);
	}
	let r = Object.keys(n), i;
	try {
		Gl(n);
	} catch (e) {
		i = e;
	}
	return function(e = {}, t) {
		if (i) throw i;
		let a = !1, o = {};
		for (let i = 0; i < r.length; i++) {
			let s = r[i], c = n[s], l = e[s], u = c(l, t);
			if (u === void 0) throw t && t.type, Error(U(14));
			o[s] = u, a ||= u !== l;
		}
		return a ||= r.length !== Object.keys(e).length, a ? o : e;
	};
}
function ql(...e) {
	return e.length === 0 ? (e) => e : e.length === 1 ? e[0] : e.reduce((e, t) => (...n) => e(t(...n)));
}
function Jl(...e) {
	return (t) => (n, r) => {
		let i = t(n, r), a = () => {
			throw Error(U(15));
		}, o = {
			getState: i.getState,
			dispatch: (e, ...t) => a(e, ...t)
		};
		return a = ql(...e.map((e) => e(o)))(i.dispatch), {
			...i,
			dispatch: a
		};
	};
}
function Yl(e) {
	return Ul(e) && "type" in e && typeof e.type == "string";
}
//#endregion
//#region ../../node_modules/immer/dist/immer.mjs
var Xl = Symbol.for("immer-nothing"), Zl = Symbol.for("immer-draftable"), W = Symbol.for("immer-state");
function Ql(e, ...t) {
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var $l = Object, eu = $l.getPrototypeOf, tu = "constructor", nu = "prototype", ru = "configurable", iu = "enumerable", au = "writable", ou = "value", su = (e) => !!e && !!e[W];
function cu(e) {
	return e ? du(e) || yu(e) || !!e[Zl] || !!e[tu]?.[Zl] || bu(e) || xu(e) : !1;
}
var lu = $l[nu][tu].toString(), uu = /* @__PURE__ */ new WeakMap();
function du(e) {
	if (!e || !Su(e)) return !1;
	let t = eu(e);
	if (t === null || t === $l[nu]) return !0;
	let n = $l.hasOwnProperty.call(t, tu) && t[tu];
	if (n === Object) return !0;
	if (!Cu(n)) return !1;
	let r = uu.get(n);
	return r === void 0 && (r = Function.toString.call(n), uu.set(n, r)), r === lu;
}
function fu(e) {
	return su(e) || Ql(15, e), e[W].base_;
}
function pu(e, t, n = !0) {
	mu(e) === 0 ? (n ? Reflect.ownKeys(e) : $l.keys(e)).forEach((n) => {
		t(n, e[n], e);
	}) : e.forEach((n, r) => t(r, n, e));
}
function mu(e) {
	let t = e[W];
	return t ? t.type_ : yu(e) ? 1 : bu(e) ? 2 : xu(e) ? 3 : 0;
}
var hu = (e, t, n = mu(e)) => n === 2 ? e.has(t) : $l[nu].hasOwnProperty.call(e, t), gu = (e, t, n = mu(e)) => n === 2 ? e.get(t) : e[t], _u = (e, t, n, r = mu(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
};
function vu(e, t) {
	return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var yu = Array.isArray, bu = (e) => e instanceof Map, xu = (e) => e instanceof Set, Su = (e) => typeof e == "object", Cu = (e) => typeof e == "function", wu = (e) => typeof e == "boolean";
function Tu(e) {
	let t = +e;
	return Number.isInteger(t) && String(t) === e;
}
var Eu = (e) => e.copy_ || e.base_, Du = (e) => e.modified_ ? e.copy_ : e.base_;
function Ou(e, t) {
	if (bu(e)) return new Map(e);
	if (xu(e)) return new Set(e);
	if (yu(e)) return Array[nu].slice.call(e);
	let n = du(e);
	if (t === !0 || t === "class_only" && !n) {
		let t = $l.getOwnPropertyDescriptors(e);
		delete t[W];
		let n = Reflect.ownKeys(t);
		for (let r = 0; r < n.length; r++) {
			let i = n[r], a = t[i];
			a[au] === !1 && (a[au] = !0, a[ru] = !0), (a.get || a.set) && (t[i] = {
				[ru]: !0,
				[au]: !0,
				[iu]: a[iu],
				[ou]: e[i]
			});
		}
		return $l.create(eu(e), t);
	}
	{
		let t = eu(e);
		if (t !== null && n) return { ...e };
		let r = $l.create(t);
		return $l.assign(r, e);
	}
}
function ku(e, t = !1) {
	return Mu(e) || su(e) || !cu(e) || (mu(e) > 1 && $l.defineProperties(e, {
		set: ju,
		add: ju,
		clear: ju,
		delete: ju
	}), $l.freeze(e), t && pu(e, (e, t) => {
		ku(t, !0);
	}, !1)), e;
}
function Au() {
	Ql(2);
}
var ju = { [ou]: Au };
function Mu(e) {
	return e === null || !Su(e) || $l.isFrozen(e);
}
var Nu = "MapSet", Pu = "Patches", Fu = "ArrayMethods", Iu = {};
function Lu(e) {
	let t = Iu[e];
	return t || Ql(0, e), t;
}
var Ru = (e) => !!Iu[e], zu, Bu = () => zu, Vu = (e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	canAutoFreeze_: !0,
	unfinalizedDrafts_: 0,
	handledSet_: /* @__PURE__ */ new Set(),
	processedForPatches_: /* @__PURE__ */ new Set(),
	mapSetPlugin_: Ru(Nu) ? Lu(Nu) : void 0,
	arrayMethodsPlugin_: Ru(Fu) ? Lu(Fu) : void 0
});
function Hu(e, t) {
	t && (e.patchPlugin_ = Lu(Pu), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Uu(e) {
	Wu(e), e.drafts_.forEach(Ku), e.drafts_ = null;
}
function Wu(e) {
	e === zu && (zu = e.parent_);
}
var Gu = (e) => zu = Vu(zu, e);
function Ku(e) {
	let t = e[W];
	t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function qu(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0];
	if (e !== void 0 && e !== n) {
		n[W].modified_ && (Uu(t), Ql(4)), cu(e) && (e = Ju(t, e));
		let { patchPlugin_: r } = t;
		r && r.generateReplacementPatches_(n[W].base_, e, t);
	} else e = Ju(t, n);
	return Yu(t, e, !0), Uu(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === Xl ? void 0 : e;
}
function Ju(e, t) {
	if (Mu(t)) return t;
	let n = t[W];
	if (!n) return rd(t, e.handledSet_, e);
	if (!Zu(n, e)) return t;
	if (!n.modified_) return n.base_;
	if (!n.finalized_) {
		let { callbacks_: t } = n;
		if (t) for (; t.length > 0;) t.pop()(e);
		td(n, e);
	}
	return n.copy_;
}
function Yu(e, t, n = !1) {
	!e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && ku(t, n);
}
function Xu(e) {
	e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var Zu = (e, t) => e.scope_ === t, Qu = [];
function $u(e, t, n, r) {
	let i = Eu(e), a = e.type_;
	if (r !== void 0 && gu(i, r, a) === t) {
		_u(i, r, n, a);
		return;
	}
	if (!e.draftLocations_) {
		let t = e.draftLocations_ = /* @__PURE__ */ new Map();
		pu(i, (e, n) => {
			if (su(n)) {
				let r = t.get(n) || [];
				r.push(e), t.set(n, r);
			}
		});
	}
	let o = e.draftLocations_.get(t) ?? Qu;
	for (let e of o) _u(i, e, n, a);
}
function ed(e, t, n) {
	e.callbacks_.push(function(r) {
		let i = t;
		if (!i || !Zu(i, r)) return;
		r.mapSetPlugin_?.fixSetContents(i);
		let a = Du(i);
		$u(e, i.draft_ ?? i, a, n), td(i, r);
	});
}
function td(e, t) {
	if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
		let { patchPlugin_: n } = t;
		if (n) {
			let r = n.getPath(e);
			r && n.generatePatches_(e, r, t);
		}
		Xu(e);
	}
}
function nd(e, t, n) {
	let { scope_: r } = e;
	if (su(n)) {
		let i = n[W];
		Zu(i, r) && i.callbacks_.push(function() {
			fd(e), $u(e, n, Du(i), t);
		});
	} else cu(n) && e.callbacks_.push(function() {
		let i = Eu(e);
		e.type_ === 3 ? i.has(n) && rd(n, r.handledSet_, r) : gu(i, t, e.type_) === n && r.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && rd(gu(e.copy_, t, e.type_), r.handledSet_, r);
	});
}
function rd(e, t, n) {
	return !n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1 || su(e) || t.has(e) || !cu(e) || Mu(e) || (t.add(e), pu(e, (r, i) => {
		if (su(i)) {
			let t = i[W];
			Zu(t, n) && (_u(e, r, Du(t), e.type_), Xu(t));
		} else cu(i) && rd(i, t, n);
	})), e;
}
function id(e, t) {
	let n = yu(e), r = {
		type_: +!!n,
		scope_: t ? t.scope_ : Bu(),
		modified_: !1,
		finalized_: !1,
		assigned_: void 0,
		parent_: t,
		base_: e,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: !1,
		callbacks_: void 0
	}, i = r, a = ad;
	n && (i = [r], a = od);
	let { revoke: o, proxy: s } = Proxy.revocable(i, a);
	return r.draft_ = s, r.revoke_ = o, [s, r];
}
var ad = {
	get(e, t) {
		if (t === W) return e;
		let n = e.scope_.arrayMethodsPlugin_, r = e.type_ === 1 && typeof t == "string";
		if (r && n?.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
		let i = Eu(e);
		if (!hu(i, t, e.type_)) return ld(e, i, t);
		let a = i[t];
		if (e.finalized_ || !cu(a) || r && e.operationMethod && n?.isMutatingArrayMethod(e.operationMethod) && Tu(t)) return a;
		if (a === sd(e.base_, t) || cd(e, t, a)) {
			fd(e);
			let n = e.type_ === 1 ? +t : t, r = md(e.scope_, a, e, n);
			return e.copy_[n] = r;
		}
		return a;
	},
	has(e, t) {
		return t in Eu(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(Eu(e));
	},
	set(e, t, n) {
		let r = ud(Eu(e), t);
		if (r?.set) return r.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = sd(Eu(e), t), i = r?.[W];
			if (i && i.base_ === n) return e.copy_[t] = n, e.assigned_.set(t, !1), !0;
			if (vu(n, r) && (n !== void 0 || hu(e.base_, t, e.type_))) return !0;
			fd(e), dd(e);
		}
		return e.copy_[t] === n && (n !== void 0 || hu(e.copy_, t, e.type_)) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = n, e.assigned_.set(t, !0), nd(e, t, n)), !0;
	},
	deleteProperty(e, t) {
		return fd(e), sd(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), dd(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = Eu(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			[au]: !0,
			[ru]: e.type_ !== 1 || t !== "length",
			[iu]: r[iu],
			[ou]: n[t]
		};
	},
	defineProperty() {
		Ql(11);
	},
	getPrototypeOf(e) {
		return eu(e.base_);
	},
	setPrototypeOf() {
		Ql(12);
	}
}, od = {};
for (let e in ad) {
	let t = ad[e];
	od[e] = function() {
		let e = arguments;
		return e[0] = e[0][0], t.apply(this, e);
	};
}
od.deleteProperty = function(e, t) {
	return od.set.call(this, e, t, void 0);
}, od.set = function(e, t, n) {
	return ad.set.call(this, e[0], t, n, e[0]);
};
function sd(e, t) {
	let n = e[W];
	return (n ? Eu(n) : e)[t];
}
function cd(e, t, n) {
	return e.type_ !== 1 || !e.allIndicesReassigned_ || e.assigned_?.get(t) || !cu(n) || n[W] ? !1 : e.baseRefs_.has(n);
}
function ld(e, t, n) {
	let r = ud(t, n);
	return r ? ou in r ? r[ou] : r.get?.call(e.draft_) : void 0;
}
function ud(e, t) {
	if (!(t in e)) return;
	let n = eu(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = eu(n);
	}
}
function dd(e) {
	e.modified_ || (e.modified_ = !0, e.parent_ && dd(e.parent_));
}
function fd(e) {
	e.copy_ ||= (e.assigned_ = /* @__PURE__ */ new Map(), Ou(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
var pd = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, n) => {
			if (Cu(e) && !Cu(t)) {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			Cu(t) || Ql(6), n !== void 0 && !Cu(n) && Ql(7);
			let r;
			if (cu(e)) {
				let i = Gu(this), a = md(i, e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? Uu(i) : Wu(i);
				}
				return Hu(i, n), qu(r, i);
			}
			if (!e || !Su(e)) {
				if (r = t(e), r === void 0 && (r = e), r === Xl && (r = void 0), this.autoFreeze_ && ku(r, !0), n) {
					let t = [], i = [];
					Lu(Pu).generateReplacementPatches_(e, r, {
						patches_: t,
						inversePatches_: i
					}), n(t, i);
				}
				return r;
			}
			Ql(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (Cu(e)) return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, wu(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze), wu(e?.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy), wu(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		cu(e) || Ql(8), su(e) && (e = hd(e));
		let t = Gu(this), n = md(t, e, void 0);
		return n[W].isManual_ = !0, Wu(t), n;
	}
	finishDraft(e, t) {
		let n = e && e[W];
		(!n || !n.isManual_) && Ql(9);
		let { scope_: r } = n;
		return Hu(r, t), qu(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = Lu(Pu).applyPatches_;
		return su(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function md(e, t, n, r) {
	let [i, a] = bu(t) ? Lu(Nu).proxyMap_(t, n) : xu(t) ? Lu(Nu).proxySet_(t, n) : id(t, n);
	return (n?.scope_ ?? Bu()).drafts_.push(i), a.callbacks_ = n?.callbacks_ ?? [], a.key_ = r, n && r !== void 0 ? ed(n, a, r) : a.callbacks_.push(function(e) {
		e.mapSetPlugin_?.fixSetContents(a);
		let { patchPlugin_: t } = e;
		a.modified_ && t && t.generatePatches_(a, [], e);
	}), i;
}
function hd(e) {
	return su(e) || Ql(10, e), gd(e);
}
function gd(e) {
	if (!cu(e) || Mu(e)) return e;
	let t = e[W], n, r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		t.finalized_ = !0, n = Ou(e, t.scope_.immer_.useStrictShallowCopy_), r = t.scope_.immer_.shouldUseStrictIteration();
	} else n = Ou(e, !0);
	return pu(n, (e, t) => {
		_u(n, e, gd(t));
	}, r), t && (t.finalized_ = !1), n;
}
globalThis.Iterator?.from;
var _d = new pd().produce, vd = class {
	constructor(e) {
		this.value = e;
	}
	deref() {
		return this.value;
	}
}, yd = typeof WeakRef > "u" ? vd : WeakRef, bd = 0, xd = 1;
function Sd() {
	return {
		s: bd,
		v: void 0,
		o: null,
		p: null
	};
}
function Cd(e) {
	return e instanceof yd ? e.deref() : e;
}
function wd(e, t = {}) {
	let n = Sd(), { resultEqualityCheck: r, maxSize: i } = t, a = i !== void 0;
	if (a && (!Number.isInteger(i) || i < 1)) throw TypeError(`maxSize must be a positive integer, received: ${i}`);
	let o = null, s = 0, c, l = 0;
	function u() {
		s >= i && (o = n, n = Sd(), s = 0);
	}
	function d() {
		let t = n, { length: i } = arguments;
		for (let e = 0, n = i; e < n; e++) {
			let n = arguments[e];
			if (typeof n == "function" || typeof n == "object" && n) {
				let e = t.o;
				e === null && (t.o = e = /* @__PURE__ */ new WeakMap());
				let r = e.get(n);
				r === void 0 ? (t = Sd(), e.set(n, t)) : t = r;
			} else {
				let e = t.p;
				e === null && (t.p = e = /* @__PURE__ */ new Map());
				let r = e.get(n);
				r === void 0 ? (t = Sd(), e.set(n, t), s++) : t = r;
			}
		}
		if (t.s === xd) return t.v;
		if (o !== null) {
			let e = o;
			for (let t = 0, n = i; t < n; t++) {
				let n = arguments[t], r;
				if (typeof n == "function" || typeof n == "object" && n) {
					let t = e.o;
					r = t === null ? void 0 : t.get(n);
				} else {
					let t = e.p;
					r = t === null ? void 0 : t.get(n);
				}
				if (r === void 0) {
					e = null;
					break;
				}
				e = r;
			}
			if (e !== null && e.s === xd) {
				let n = t;
				return n.s = xd, n.v = e.v, u(), e.v;
			}
		}
		let d = t, f = e.apply(null, arguments);
		if (l++, r) {
			let e = Cd(c);
			e != null && r(e, f) && (f = e, l !== 0 && l--), c = typeof f == "object" && f || typeof f == "function" ? /* @__PURE__ */ new yd(f) : f;
		}
		return d.s = xd, d.v = f, a && u(), f;
	}
	return d.clearCache = () => {
		n = Sd(), o = null, s = 0, d.resetResultsCount();
	}, d.resultsCount = () => l, d.resetResultsCount = () => {
		l = 0;
	}, d;
}
function Td(e, t = `expected a function, instead received ${typeof e}`) {
	if (typeof e != "function") throw TypeError(t);
}
function Ed(e, t = "expected all items to be functions, instead received the following types: ") {
	if (!e.every((e) => typeof e == "function")) {
		let n = e.map((e) => typeof e == "function" ? `function ${e.name || "unnamed"}()` : typeof e).join(", ");
		throw TypeError(`${t}[${n}]`);
	}
}
var Dd = (e) => Array.isArray(e) ? e : [e];
function Od(e) {
	let t = Array.isArray(e[0]) ? e[0] : e;
	return Ed(t, "createSelector expects all input-selectors to be functions, but received the following types: "), t;
}
function kd(e, ...t) {
	let n = typeof e == "function" ? {
		memoize: e,
		memoizeOptions: t
	} : e, r = (...e) => {
		let t = 0, r = 0, i, a = {}, o = e.pop();
		typeof o == "object" && (a = o, o = e.pop()), Td(o, `createSelector expects an output function after the inputs, but received: [${typeof o}]`);
		let { memoize: s, memoizeOptions: c = [], argsMemoize: l = wd, argsMemoizeOptions: u = [] } = {
			...n,
			...a
		}, d = Dd(c), f = Dd(u), p = Od(e), m = s(function() {
			return t++, o.apply(null, arguments);
		}, ...d), h = l(function() {
			r++;
			let { length: e } = p, t = Array(e);
			for (let n = 0; n < e; n++) t[n] = p[n].apply(null, arguments);
			return i = m.apply(null, t), i;
		}, ...f);
		return Object.assign(h, {
			resultFunc: o,
			memoizedResultFunc: m,
			dependencies: p,
			dependencyRecomputations: () => r,
			resetDependencyRecomputations: () => {
				r = 0;
			},
			lastResult: () => i,
			recomputations: () => t,
			resetRecomputations: () => {
				t = 0;
			},
			memoize: s,
			argsMemoize: l
		});
	};
	return Object.assign(r, { withTypes: () => r }), r;
}
var Ad = /* @__PURE__ */ kd(wd);
//#endregion
//#region ../../node_modules/redux-thunk/dist/redux-thunk.mjs
function jd(e) {
	return ({ dispatch: t, getState: n }) => (r) => (i) => typeof i == "function" ? i(t, n, e) : r(i);
}
var Md = jd(), Nd = jd, Pd = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
	if (arguments.length !== 0) return typeof arguments[0] == "object" ? ql : ql.apply(null, arguments);
};
typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
function Fd(e, t) {
	function n(...n) {
		if (t) {
			let r = t(...n);
			if (!r) throw Error(lf(0));
			return {
				type: e,
				payload: r.payload,
				..."meta" in r && { meta: r.meta },
				..."error" in r && { error: r.error }
			};
		}
		return {
			type: e,
			payload: n[0]
		};
	}
	return n.toString = () => `${e}`, n.type = e, n.match = (t) => Yl(t) && t.type === e, n;
}
var Id = class e extends Array {
	constructor(...t) {
		super(...t), Object.setPrototypeOf(this, e.prototype);
	}
	static get [Symbol.species]() {
		return e;
	}
	concat(...e) {
		return super.concat.apply(this, e);
	}
	prepend(...t) {
		return t.length === 1 && Array.isArray(t[0]) ? new e(...t[0].concat(this)) : new e(...t.concat(this));
	}
};
function Ld(e) {
	return cu(e) ? _d(e, () => {}) : e;
}
function Rd(e, t, n) {
	return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function zd(e) {
	return typeof e == "boolean";
}
var Bd = () => function(e) {
	let { thunk: t = !0, immutableCheck: n = !0, serializableCheck: r = !0, actionCreatorCheck: i = !0 } = e ?? {}, a = new Id();
	return t && (zd(t) ? a.push(Md) : a.push(Nd(t.extraArgument))), a;
}, Vd = "RTK_autoBatch", Hd = (e) => (t) => {
	setTimeout(t, e);
}, Ud = (e, t) => (n) => {
	let r = !1, i, a, o = () => {
		r || (r = !0, cancelAnimationFrame(i), clearTimeout(a), n());
	};
	i = e(o), a = setTimeout(o, t);
}, Wd = (e = { type: "raf" }) => (t) => (...n) => {
	let r = t(...n), i = !0, a = !1, o = !1, s = /* @__PURE__ */ new Set(), c = e.type === "tick" ? queueMicrotask : e.type === "raf" ? typeof window < "u" && window.requestAnimationFrame ? Ud(window.requestAnimationFrame, 100) : Hd(10) : e.type === "callback" ? e.queueNotification : Hd(e.timeout), l = () => {
		o = !1, a && (a = !1, s.forEach((e) => e()));
	};
	return Object.assign({}, r, {
		subscribe(e) {
			let t = r.subscribe(() => i && e());
			return s.add(e), () => {
				t(), s.delete(e);
			};
		},
		dispatch(e) {
			try {
				return i = !e?.meta?.[Vd], a = !i, a && (o || (o = !0, c(l))), r.dispatch(e);
			} finally {
				i = !0;
			}
		}
	});
}, Gd = (e) => function(t) {
	let { autoBatch: n = !0 } = t ?? {}, r = new Id(e);
	return n && r.push(Wd(typeof n == "object" ? n : void 0)), r;
};
function Kd(e) {
	let t = Bd(), { reducer: n = void 0, middleware: r, devTools: i = !0, duplicateMiddlewareCheck: a = !0, preloadedState: o = void 0, enhancers: s = void 0 } = e || {}, c;
	if (typeof n == "function") c = n;
	else if (Ul(n)) c = Kl(n);
	else throw Error(lf(1));
	let l;
	l = typeof r == "function" ? r(t) : t();
	let u = ql;
	i && (u = Pd({
		trace: !1,
		...typeof i == "object" && i
	}));
	let d = Gd(Jl(...l)), f = typeof s == "function" ? s(d) : d(), p = u(...f);
	return Wl(c, o, p);
}
function qd(e) {
	let t = {}, n = [], r, i = {
		addCase(e, n) {
			let r = typeof e == "string" ? e : e.type;
			if (!r) throw Error(lf(28));
			if (r in t) throw Error(lf(29));
			return t[r] = n, i;
		},
		addAsyncThunk(e, r) {
			return r.pending && (t[e.pending.type] = r.pending), r.rejected && (t[e.rejected.type] = r.rejected), r.fulfilled && (t[e.fulfilled.type] = r.fulfilled), r.settled && n.push({
				matcher: e.settled,
				reducer: r.settled
			}), i;
		},
		addMatcher(e, t) {
			return n.push({
				matcher: e,
				reducer: t
			}), i;
		},
		addDefaultCase(e) {
			return r = e, i;
		}
	};
	return e(i), [
		t,
		n,
		r
	];
}
function Jd(e) {
	return typeof e == "function";
}
function Yd(e, t) {
	let [n, r, i] = qd(t), a;
	if (Jd(e)) a = () => Ld(e());
	else {
		let t = Ld(e);
		a = () => t;
	}
	function o(e = a(), t) {
		let o = [n[t.type], ...r.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e)];
		return o.filter((e) => !!e).length === 0 && (o = [i]), o.reduce((e, n) => {
			if (n) {
				if (su(e)) {
					let r = n(e, t);
					return r === void 0 ? e : r;
				}
				if (cu(e)) return _d(e, (e) => n(e, t));
				{
					let r = n(e, t);
					if (r === void 0) {
						if (e === null) return e;
						throw Error(lf(9));
					}
					return r;
				}
			}
			return e;
		}, e);
	}
	return o.getInitialState = a, o;
}
var Xd = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function Zd(e, t) {
	return `${e}/${t}`;
}
function Qd({ creators: e } = {}) {
	let t = e?.asyncThunk?.[Xd];
	return function(e) {
		let { name: n, reducerPath: r = n } = e;
		if (!n) throw Error(lf(11));
		let i = (typeof e.reducers == "function" ? e.reducers(tf()) : e.reducers) || {}, a = Object.keys(i), o = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: []
		}, s = {
			addCase(e, t) {
				let n = typeof e == "string" ? e : e.type;
				if (!n) throw Error(lf(12));
				if (n in o.sliceCaseReducersByType) throw Error(lf(13));
				return o.sliceCaseReducersByType[n] = t, s;
			},
			addMatcher(e, t) {
				return o.sliceMatchers.push({
					matcher: e,
					reducer: t
				}), s;
			},
			exposeAction(e, t) {
				return o.actionCreators[e] = t, s;
			},
			exposeCaseReducer(e, t) {
				return o.sliceCaseReducersByName[e] = t, s;
			}
		};
		a.forEach((r) => {
			let a = i[r], o = {
				reducerName: r,
				type: Zd(n, r),
				createNotation: typeof e.reducers == "function"
			};
			rf(a) ? of(o, a, s, t) : nf(o, a, s);
		});
		function c() {
			let [t = {}, n = [], r = void 0] = typeof e.extraReducers == "function" ? qd(e.extraReducers) : [e.extraReducers], i = {
				...t,
				...o.sliceCaseReducersByType
			};
			return Yd(e.initialState, (e) => {
				for (let t in i) e.addCase(t, i[t]);
				for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
				for (let t of n) e.addMatcher(t.matcher, t.reducer);
				r && e.addDefaultCase(r);
			});
		}
		let l = (e) => e, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new WeakMap(), f;
		function p(e, t) {
			return f ||= c(), f(e, t);
		}
		function m() {
			return f ||= c(), f.getInitialState();
		}
		function h(t, n = !1) {
			function r(e) {
				let i = e[t];
				return i === void 0 && n && (i = Rd(d, r, m)), i;
			}
			function i(t = l) {
				return Rd(Rd(u, n, () => /* @__PURE__ */ new WeakMap()), t, () => {
					let r = {};
					for (let [i, a] of Object.entries(e.selectors ?? {})) r[i] = $d(a, t, () => Rd(d, t, m), n);
					return r;
				});
			}
			return {
				reducerPath: t,
				getSelectors: i,
				get selectors() {
					return i(r);
				},
				selectSlice: r
			};
		}
		let g = {
			name: n,
			reducer: p,
			actions: o.actionCreators,
			caseReducers: o.sliceCaseReducersByName,
			getInitialState: m,
			...h(r),
			injectInto(e, { reducerPath: t, ...n } = {}) {
				let i = t ?? r;
				return e.inject({
					reducerPath: i,
					reducer: p
				}, n), {
					...g,
					...h(i, !0)
				};
			}
		};
		return g;
	};
}
function $d(e, t, n, r) {
	function i(i, ...a) {
		let o = t(i);
		return o === void 0 && r && (o = n()), e(o, ...a);
	}
	return i.unwrapped = e, i;
}
var ef = /* @__PURE__ */ Qd();
function tf() {
	function e(e, t) {
		return {
			_reducerDefinitionType: "asyncThunk",
			payloadCreator: e,
			...t
		};
	}
	return e.withTypes = () => e, {
		reducer(e) {
			return Object.assign({ [e.name](...t) {
				return e(...t);
			} }[e.name], { _reducerDefinitionType: "reducer" });
		},
		preparedReducer(e, t) {
			return {
				_reducerDefinitionType: "reducerWithPrepare",
				prepare: e,
				reducer: t
			};
		},
		asyncThunk: e
	};
}
function nf({ type: e, reducerName: t, createNotation: n }, r, i) {
	let a, o;
	if ("reducer" in r) {
		if (n && !af(r)) throw Error(lf(17));
		a = r.reducer, o = r.prepare;
	} else a = r;
	i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? Fd(e, o) : Fd(e));
}
function rf(e) {
	return e._reducerDefinitionType === "asyncThunk";
}
function af(e) {
	return e._reducerDefinitionType === "reducerWithPrepare";
}
function of({ type: e, reducerName: t }, n, r, i) {
	if (!i) throw Error(lf(18));
	let { payloadCreator: a, fulfilled: o, pending: s, rejected: c, settled: l, options: u } = n, d = i(e, a, u);
	r.exposeAction(t, d), o && r.addCase(d.fulfilled, o), s && r.addCase(d.pending, s), c && r.addCase(d.rejected, c), l && r.addMatcher(d.settled, l), r.exposeCaseReducer(t, {
		fulfilled: o || sf,
		pending: s || sf,
		rejected: c || sf,
		settled: l || sf
	});
}
function sf() {}
var { assign: cf } = Object;
function lf(e) {
	return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
//#endregion
//#region ../../node_modules/mapsort/compiled/esm/mapsort.min.js
function uf(e, t) {
	var n = e + "", r = t + "";
	return n < r ? -1 : n == r ? 0 : 1;
}
function df(e) {
	if (typeof e != "function") throw TypeError(e + " is not a function");
}
function ff(e, t, n) {
	df(t), n !== void 0 && df(n);
	var r, i = [], a = [], o = [];
	i.forEach.call(e, function(e, s, c) {
		if (r = t(e, s, c), r === void 0) return void o.push(e);
		if (!n && typeof r == "symbol") throw TypeError("Can't convert symbol to string");
		i.push(s), a[s] = r;
	}), n ||= uf, i.sort(function(e, t) {
		return n(a[e], a[t]);
	});
	var s = i.map(function(t) {
		return e[t];
	}).concat(o);
	return s.length != e.length && (s.length = e.length), s;
}
//#endregion
//#region ../app/src/utils/predicates/comparison.js
var pf = {
	lt: (e, t) => e < t,
	lte: (e, t) => e <= t,
	eq: (e, t) => e == t,
	gte: (e, t) => e >= t,
	gt: (e, t) => e > t
};
function mf(e, t) {
	let n = pf[e];
	return (e) => n(e, t);
}
//#endregion
//#region ../app/src/sampleView/state/sampleOperations.js
function hf(e, t) {
	let n = (e) => e.copy().range(re(0, e.domain().length)).unknown(-1), r = (e) => e ?? "";
	switch (t.type) {
		case "quantitative":
			r = (e) => Mr(e) && !isNaN(e) ? e : -Infinity;
			break;
		case "ordinal":
			r = n(t.scale);
			break;
		case "nominal": r = (e) => e || "";
	}
	return (t) => r(e(t));
}
function gf(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		let t = n.has(e);
		return n.add(e), t;
	};
	return e.filter((e) => !r(t(e)));
}
function _f(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = (e) => (r.size < n && r.add(e), r.has(e));
	return e.filter((e) => i(t(e)));
}
function vf(e, t, n, r) {
	if (r.operator === "in" && r.required === "all") return yf(e, t, n, r.values);
	let i = bf(r), a = /* @__PURE__ */ new Set();
	for (let r of e) i(n(r)) && a.add(t(r));
	return a;
}
function yf(e, t, n, r) {
	if (r.length === 0) return /* @__PURE__ */ new Set();
	let i = new Set(r), a = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = n(r);
		if (!i.has(e)) continue;
		let o = t(r), s = a.get(o);
		s || (s = /* @__PURE__ */ new Set(), a.set(o, s)), s.add(e);
	}
	let o = /* @__PURE__ */ new Set();
	for (let [e, t] of a) r.every((e) => t.has(e)) && o.add(e);
	return o;
}
function bf(e) {
	if (e.operator === "in") {
		let t = new Set(e.values);
		return (e) => t.has(e);
	}
	return mf(e.operator, e.operand);
}
function xf(e, t, n = !1) {
	return ff(e, t, (e, t) => (n && ([e, t] = [t, e]), e < t ? -1 : +(e > t)));
}
function Sf(e, t, n, r) {
	let i = mf(n, r);
	return e.filter((e) => i(t(e)));
}
function Cf(e, t, n, r) {
	let i = new Set(r), a = (e) => i.has(e), o = n == "remove" ? (e) => !a(e) : a;
	return e.filter((e) => o(t(e)));
}
function wf(e, t) {
	let n = (e) => e != null;
	return e.filter((e) => n(t(e)));
}
function Tf(e, t) {
	let n = [];
	for (let r of e) {
		let e = /* @__PURE__ */ new Set();
		for (let n of r) e.add(t(n));
		e.size > 0 && n.push(e);
	}
	if (!n.length) return [];
	let r = [];
	for (let e of n[0]) {
		let t = !0;
		for (let r = 1; r < n.length && t; r++) t = n[r].has(e);
		t && r.push(e);
	}
	return r;
}
//#endregion
//#region ../../node_modules/redux-undo/dist/redux-undo.mjs
var Ef = {
	UNDO: "@@redux-undo/UNDO",
	REDO: "@@redux-undo/REDO",
	JUMP_TO_FUTURE: "@@redux-undo/JUMP_TO_FUTURE",
	JUMP_TO_PAST: "@@redux-undo/JUMP_TO_PAST",
	JUMP: "@@redux-undo/JUMP",
	CLEAR_HISTORY: "@@redux-undo/CLEAR_HISTORY"
}, Df = {
	undo() {
		return { type: Ef.UNDO };
	},
	redo() {
		return { type: Ef.REDO };
	},
	jumpToFuture(e) {
		return {
			type: Ef.JUMP_TO_FUTURE,
			index: e
		};
	},
	jumpToPast(e) {
		return {
			type: Ef.JUMP_TO_PAST,
			index: e
		};
	},
	jump(e) {
		return {
			type: Ef.JUMP,
			index: e
		};
	},
	clearHistory() {
		return { type: Ef.CLEAR_HISTORY };
	}
};
function Of(e, t = []) {
	return Array.isArray(e) ? e : typeof e == "string" ? [e] : t;
}
function kf(e) {
	return typeof e.present < "u" && typeof e.future < "u" && typeof e.past < "u" && Array.isArray(e.future) && Array.isArray(e.past);
}
function Af(e, t, n, r = null) {
	return {
		past: e,
		present: t,
		future: n,
		group: r,
		_latestUnfiltered: t,
		index: e.length,
		limit: e.length + n.length + 1
	};
}
var jf, Mf, Nf = {
	prevState: "#9E9E9E",
	action: "#03A9F4",
	nextState: "#4CAF50"
};
function Pf() {
	Mf = {
		header: [],
		prev: [],
		action: [],
		next: [],
		msgs: []
	};
}
function Ff() {
	let { header: e, prev: t, next: n, action: r, msgs: i } = Mf;
	console.group ? (console.groupCollapsed(...e), console.log(...t), console.log(...r), console.log(...n), console.log(...i), console.groupEnd()) : (console.log(...e), console.log(...t), console.log(...r), console.log(...n), console.log(...i));
}
function If(e, t, n) {
	return [
		`%c${e}`,
		`color: ${t}; font-weight: bold`,
		n
	];
}
function Lf(e, t) {
	Pf(), jf && (console.group ? (Mf.header = [
		"%credux-undo",
		"font-style: italic",
		"action",
		e.type
	], Mf.action = If("action", Nf.action, e), Mf.prev = If("prev history", Nf.prevState, t)) : (Mf.header = ["redux-undo action", e.type], Mf.action = ["action", e], Mf.prev = ["prev history", t]));
}
function Rf(e) {
	jf && (console.group ? Mf.next = If("next history", Nf.nextState, e) : Mf.next = ["next history", e], Ff());
}
function G(...e) {
	jf && (Mf.msgs = Mf.msgs.concat([...e, "\n"]));
}
function zf(e) {
	jf = e;
}
function Bf(e, t) {
	let n = Af([], e, []);
	return t && (n._latestUnfiltered = null), n;
}
function Vf(e, t, n, r) {
	let i = e.past.length + 1;
	G("inserting", t), G("new free: ", n - i);
	let { past: a, _latestUnfiltered: o } = e, s = n && n <= i, c = a.slice(+!!s);
	return Af(o == null ? c : [...c, o], t, [], r);
}
function Hf(e, t) {
	if (t < 0 || t >= e.future.length) return e;
	let { past: n, future: r, _latestUnfiltered: i } = e, a = [
		...n,
		i,
		...r.slice(0, t)
	], o = r[t];
	return Af(a, o, r.slice(t + 1));
}
function Uf(e, t) {
	if (t < 0 || t >= e.past.length) return e;
	let { past: n, future: r, _latestUnfiltered: i } = e, a = n.slice(0, t), o = [
		...n.slice(t + 1),
		i,
		...r
	], s = n[t];
	return Af(a, s, o);
}
function Wf(e, t) {
	return t > 0 ? Hf(e, t - 1) : t < 0 ? Uf(e, e.past.length + t) : e;
}
function Gf(e, t) {
	return t.indexOf(e) > -1 ? e : !e;
}
function Kf(e, t = {}) {
	zf(t.debug);
	let n = {
		limit: void 0,
		filter: () => !0,
		groupBy: () => null,
		undoType: Ef.UNDO,
		redoType: Ef.REDO,
		jumpToPastType: Ef.JUMP_TO_PAST,
		jumpToFutureType: Ef.JUMP_TO_FUTURE,
		jumpType: Ef.JUMP,
		neverSkipReducer: !1,
		ignoreInitialState: !1,
		syncFilter: !1,
		...t,
		initTypes: Of(t.initTypes, ["@@redux-undo/INIT"]),
		clearHistoryType: Of(t.clearHistoryType, [Ef.CLEAR_HISTORY])
	}, r = n.neverSkipReducer ? (t, n, ...r) => ({
		...t,
		present: e(t.present, n, ...r)
	}) : (e) => e, i;
	return (t = i, a = {}, ...o) => {
		Lf(a, t);
		let s = t;
		if (!i) {
			if (G("history is uninitialized"), t === void 0) return s = Bf(e(t, { type: "@@redux-undo/CREATE_HISTORY" }, ...o), n.ignoreInitialState), G("do not set initialState on probe actions"), Rf(s), s;
			kf(t) ? (s = i = n.ignoreInitialState ? t : Af(t.past, t.present, t.future), G("initialHistory initialized: initialState is a history", i)) : (s = i = Bf(t, n.ignoreInitialState), G("initialHistory initialized: initialState is not a history", i));
		}
		let c;
		switch (a.type) {
			case void 0: return s;
			case n.undoType: return c = Wf(s, -1), G("perform undo"), Rf(c), r(c, a, ...o);
			case n.redoType: return c = Wf(s, 1), G("perform redo"), Rf(c), r(c, a, ...o);
			case n.jumpToPastType: return c = Uf(s, a.index), G(`perform jumpToPast to ${a.index}`), Rf(c), r(c, a, ...o);
			case n.jumpToFutureType: return c = Hf(s, a.index), G(`perform jumpToFuture to ${a.index}`), Rf(c), r(c, a, ...o);
			case n.jumpType: return c = Wf(s, a.index), G(`perform jump to ${a.index}`), Rf(c), r(c, a, ...o);
			case Gf(a.type, n.clearHistoryType): return c = Bf(s.present, n.ignoreInitialState), G("perform clearHistory"), Rf(c), r(c, a, ...o);
			default:
				if (c = e(s.present, a, ...o), n.initTypes.some((e) => e === a.type)) return G("reset history due to init action"), Rf(i), i;
				if (s._latestUnfiltered === c) return s;
				if (typeof n.filter == "function" && !n.filter(a, c, s)) {
					let e = Af(s.past, c, s.future, s.group);
					return n.syncFilter || (e._latestUnfiltered = s._latestUnfiltered), G("filter ignored action, not storing it in past"), Rf(e), e;
				}
				let t = n.groupBy(a, c, s);
				if (t != null && t === s.group) {
					let e = Af(s.past, c, s.future, s.group);
					return G("groupBy grouped the action with the previous action"), Rf(e), e;
				}
				return s = Vf(s, c, n.limit, t), G("inserted new state into history"), Rf(s), s;
		}
	};
}
//#endregion
//#region ../app/src/state/provenanceReducerBuilder.js
var qf = "_augmented";
function Jf(e) {
	return (t) => (Array.isArray(e) ? e : Object.keys(e)).some((e) => Nr(e) && t.type.startsWith(e));
}
function Yf(e) {
	if ("payload" in e) {
		let t = e.payload;
		if (typeof t == "object" && "_augmented" in t) {
			let { [qf]: n, ...r } = t;
			return {
				...e,
				payload: r
			};
		}
	}
	return e;
}
function Xf(e) {
	return (t, n) => e(n) ? Yf(n) : t ?? null;
}
function Zf(e, t = {}) {
	let n = Jf(e), r = Xf(n);
	return Kf(Kl({
		...e,
		lastAction: r
	}), {
		filter: n,
		ignoreInitialState: !0,
		...t
	});
}
//#endregion
//#region ../app/src/sampleView/sampleViewTypes.js
function Qf(e) {
	return "aggregation" in e && "interval" in e && ($f(e.interval) || ep(e.interval));
}
function $f(e) {
	return Array.isArray(e);
}
function ep(e) {
	return typeof e == "object" && !!e && "type" in e && e.type === "selection" && "selector" in e;
}
var tp = new Map([
	{
		op: "itemCount",
		label: "Item count",
		description: "Number of features in the interval",
		preservesScaleDomain: !1
	},
	{
		op: "count",
		label: "Count",
		description: "Number of non-missing values in the interval",
		preservesScaleDomain: !1
	},
	{
		op: "min",
		label: "Min",
		description: "Smallest value in the interval",
		preservesScaleDomain: !0
	},
	{
		op: "max",
		label: "Max",
		description: "Largest value in the interval",
		preservesScaleDomain: !0
	},
	{
		op: "weightedMean",
		label: "Weighted mean",
		description: "Mean weighted by clipped overlap length (or 1 for points)",
		preservesScaleDomain: !0
	},
	{
		op: "variance",
		label: "Variance",
		description: "Population variance weighted by clipped overlap length",
		preservesScaleDomain: !1
	}
].map((e) => [e.op, e]));
function np(e) {
	let t = tp.get(e);
	if (!t) throw Error("Unknown aggregation op: " + e);
	return t;
}
function rp(e) {
	return np(e).label.toLowerCase();
}
function ip(e) {
	return e === "count" ? "count" : rp(e);
}
function ap(e) {
	return e.operator === "in" ? e.field + " in {" + e.values.map(sp).join(", ") + "}" : e.field + " " + op(e.operator) + " " + sp(e.value);
}
function op(e) {
	switch (e) {
		case "eq": return "=";
		case "lt": return "<";
		case "lte": return "<=";
		case "gt": return ">";
		case "gte": return ">=";
		case "in": return "in";
		default: throw Error("Unknown feature filter operator: " + e);
	}
}
function sp(e) {
	return e === null ? "null" : String(e);
}
function cp(e) {
	let t = e.specifier;
	return !t || typeof t != "object" || !Qf(t) || np(t.aggregation.op).preservesScaleDomain;
}
function lp(e, t, n) {
	let r = n ? " where " + ap(n) : "";
	return e === "itemCount" ? ip(e) + (n ? "(" + r.trim() + ")" : "") : e === "count" ? ip(e) + "(" + t + r + ")" : rp(e) + "(" + t + r + ")";
}
//#endregion
//#region ../app/src/utils/emptyToUndefined.js
function up(e) {
	return e ?? void 0;
}
//#endregion
//#region ../app/src/sampleView/metadata/derivedMetadataNameUtils.js
function dp(e, t) {
	let n = hp(e);
	if (n.length === 0) return e.trim();
	let { prefix: r, restTokens: i } = fp(n), a = r && i.length > 0 ? "_" : "", o = Math.max(0, t - r.length - a.length);
	if (i.length === 0) return r.length > 0 ? r : e.trim();
	let s = mp(i, o, r.length > 0), c = r + a + s;
	if (a && c.length > t) {
		let e = r + s;
		e.length <= t && (c = e);
	}
	return c.length > t ? c.slice(0, t) : c;
}
function fp(e) {
	let t = e.map((e) => e.toLowerCase());
	for (let n of [
		{
			match: ["weighted", "mean"],
			prefix: "wMean"
		},
		{
			match: ["item", "count"],
			prefix: "n"
		},
		{
			match: ["count"],
			prefix: "n"
		},
		{
			match: ["mean"],
			prefix: "mean"
		},
		{
			match: ["median"],
			prefix: "med"
		},
		{
			match: ["min"],
			prefix: "min"
		},
		{
			match: ["max"],
			prefix: "max"
		},
		{
			match: ["variance"],
			prefix: "var"
		},
		{
			match: ["stdev"],
			prefix: "sd"
		},
		{
			match: ["stddev"],
			prefix: "sd"
		},
		{
			match: ["sd"],
			prefix: "sd"
		},
		{
			match: ["sum"],
			prefix: "sum"
		}
	]) if (pp(t, n.match)) return {
		prefix: n.prefix,
		restTokens: e.slice(n.match.length)
	};
	return {
		prefix: "",
		restTokens: e
	};
}
function pp(e, t) {
	if (e.length < t.length) return !1;
	for (let n = 0; n < t.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
function mp(e, t, n) {
	let r = [], i = _p(e, !1), a = _p(e, !0), o = n ? [a, i] : [i, a];
	for (let e of o) e.length > 0 && !r.includes(e) && r.push(e);
	if (e.length > 2) {
		let t = _p([e[0], e[e.length - 1]], !0);
		t !== a && r.push(t);
	}
	for (let t = e.length - 1; t > 0; --t) {
		let n = _p(e.slice(0, t), !0);
		r.includes(n) || r.push(n);
	}
	for (let e of r) if (e.length <= t) return e;
	return r[0].slice(0, t);
}
function hp(e) {
	let t = e.trim();
	if (!t) return [];
	let n = t.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").replace(/([a-zA-Z])([0-9])/g, "$1 $2").replace(/([0-9])([a-zA-Z])/g, "$1 $2").replace(/[^a-zA-Z0-9]+/g, " "), r = /* @__PURE__ */ new Set([
		"the",
		"of",
		"and",
		"or",
		"for",
		"to",
		"a",
		"an"
	]);
	return n.split(" ").map((e) => e.trim()).filter((e) => e.length > 0).filter((e) => !r.has(e.toLowerCase()));
}
function gp(e, t, n) {
	return /^[A-Z0-9]+$/.test(e) ? e : n && t === 0 ? e[0].toLowerCase() : e.length <= 4 ? e : e.length <= 8 ? e.slice(0, 4) : e.slice(0, 3);
}
function _p(e, t) {
	return vp(e.map((e, n) => gp(e, n, t)));
}
function vp(e) {
	return e.map((e, t) => t === 0 || e.length === 0 || /^[A-Z0-9]+$/.test(e) ? e : e[0].toUpperCase() + e.slice(1)).join("");
}
//#endregion
//#region ../app/src/sampleView/metadata/deriveMetadataUtils.js
function yp(e, t = {}) {
	if (!e) throw Error("Attribute info is missing.");
	let n = e.type;
	if (n === "nominal" || n === "ordinal" || n === "quantitative") return n;
	if (t.strict === !1) return null;
	throw Error("Unsupported data type: " + n);
}
function bp(e, t, n, r) {
	let i = e.trim();
	if (i.length === 0) return "Attribute name is required.";
	let a = xp(i, t.trim(), yp(r));
	return n.includes(a) ? "Name already exists. Choose another name or group." : null;
}
function xp(e, t, n) {
	let r = { [e]: { type: n } };
	if (t.length === 0) return Object.keys(r)[0];
	let i = ir(r, t, "/");
	return Object.keys(i)[0];
}
function Sp(e, t) {
	let n = Tp(t.scale);
	return {
		attribute: e,
		name: t.name,
		groupPath: up(t.groupPath),
		...n ? { scale: n } : t.scale === null ? { scale: null } : {}
	};
}
function Cp(e, t) {
	return e.scale === void 0 ? wp(t) : Tp(e.scale);
}
function wp(e) {
	if (cp(e.attribute)) return Tp("scaleSpec" in e ? e.scaleSpec : e.scale?.props);
}
function Tp(e) {
	if (!e) return;
	let t = structuredClone(e), n = t.range;
	return n && (!Array.isArray(n) || !n.every(Ep)) && delete t.range, Object.keys(t).length > 0 ? t : void 0;
}
function Ep(e) {
	return typeof e == "string" && b(e) != null;
}
function Dp(e, t) {
	let n = new Set(t), r = Op(e) ?? (e.name && e.name.length > 0 ? e.name.trim() : "Derived"), i = [], a = r.length > 20, o = a ? dp(r, 20) : "";
	if (a && o.length > 0 && o !== r && i.push(o), i.push(r), !a && n.has(r)) {
		let e = dp(r, 20);
		e.length > 0 && e !== r && i.push(e);
	}
	for (let e of i) {
		let t = Mp(e, n);
		if (t) return t;
	}
	throw Error("Unable to generate a unique metadata attribute name.");
}
function Op(e) {
	let t = e.attribute.specifier;
	if (!t || typeof t != "object" || !Qf(t) || !t.featureFilter) return null;
	let n = kp(t.featureFilter);
	return t.aggregation.op === "count" || t.aggregation.op === "itemCount" ? n + "_count" : jp(t.aggregation.op) + "_" + n + "_" + t.field;
}
function kp(e) {
	return e.operator === "eq" ? Ap(sp(e.value)) : e.operator === "in" ? e.values.map((e) => Ap(sp(e))).join("_") : Ap(e.field) + "_" + e.operator + "_" + Ap(sp(e.value));
}
function Ap(e) {
	return e.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function jp(e) {
	switch (e) {
		case "itemCount": return "count";
		case "count": return "count";
		case "min": return "min";
		case "max": return "max";
		case "weightedMean": return "wMean";
		case "variance": return "var";
		default: throw Error("Unknown aggregation op: " + e);
	}
}
function Mp(e, t) {
	if (!t.has(e)) return e;
	for (let n = 2; n < 2 ** 53 - 1; n += 1) {
		let r = Np(e, "-" + String(n));
		if (!t.has(r)) return r;
	}
	return null;
}
function Np(e, t) {
	if (e.length + t.length <= 32) return e + t;
	let n = Math.max(1, 32 - t.length);
	return e.slice(0, n) + t;
}
//#endregion
//#region ../app/src/sampleView/state/sampleSlice.js
var Pp = "sampleView";
function Fp() {
	return {
		sampleData: void 0,
		sampleMetadata: {
			entities: {},
			attributeNames: []
		},
		groupMetadata: [],
		rootGroup: {
			name: "ROOT",
			title: "Root",
			samples: []
		}
	};
}
function Ip(e) {
	let t = e.payload[qf]?.values;
	if (!t) throw Error("No accessed values provided. Did you remember to use SampleView.dispatchAttributeAction()?");
	return (e) => t[e];
}
function Lp(e) {
	let t = e.payload[qf], n = t?.values, r = t?.conditionValues;
	if (!n || !r) throw Error("No accessed category and condition values provided. Did you remember to use SampleView.dispatchAttributeAction()?");
	return {
		categoryAccessor: (e) => n[e],
		conditionAccessor: (e) => r[e]
	};
}
function Rp(e) {
	if (!Number.isInteger(e) || e < 1) throw Error("Grouping level must be a positive integer.");
	return e - 1;
}
function zp(e, t) {
	let n = {};
	for (let r of Gp(e)) for (let e of r.samples) n[e] = t(e);
	return n;
}
function Bp(e, t) {
	if (!e.sampleData) throw Error("Samples must be set before setting metadata!");
	let n = t.columnarMetadata, r = Object.keys(n).filter((e) => e !== "sample"), i = {
		entities: Object.fromEntries(Vn(n).map((e) => {
			let { sample: t, ...n } = e;
			return [String(t), n];
		})),
		attributeNames: r
	}, a = cr(i, t.attributeDefs, "/"), o = {
		...i,
		attributeDefs: a
	}, s = fu(e.sampleMetadata) ?? e.sampleMetadata, c = t.replace ? o : lr(s, o);
	e.sampleMetadata = t.replace ? ku(o) : ku(c);
}
var Vp = ef({
	name: Pp,
	initialState: Fp(),
	reducers: {
		setSamples: (e, t) => {
			let n = t.payload.samples;
			if (e.sampleData) throw Error("Samples have already been set!");
			if (n.some((e) => e.id === void 0 || e.id === null)) throw Error("The sample data contains missing sample ids or the \"sample\" column is missing!");
			if (new Set(n.map((e) => e.id)).size != n.length) throw Error("The sample data contains duplicate sample ids!");
			let r = n.map((e, t) => ({
				...e,
				indexNumber: t
			}));
			e.sampleData = {
				ids: r.map((e) => e.id),
				entities: Object.fromEntries(r.map((e) => [e.id, e]))
			}, e.rootGroup = {
				name: "ROOT",
				title: "Root",
				samples: e.sampleData.ids
			};
		},
		addMetadata: (e, t) => {
			Bp(e, t.payload);
		},
		deriveMetadata: (e, t) => {
			let n = t.payload[qf]?.metadata;
			if (!n) throw Error("Derived metadata payload is missing. Did you remember to use IntentExecutor.dispatch()?");
			Bp(e, n);
		},
		addMetadataFromSource: (e, t) => {
			let n = t.payload[qf]?.metadata;
			if (!n) throw Error("Metadata source payload is missing. Did you remember to use IntentExecutor.dispatch()?");
			Bp(e, n);
		},
		sortBy: (e, t) => {
			Up(e, (e) => xf(e, Ip(t), Hp(t.payload.order)));
		},
		retainFirstOfEach: (e, t) => {
			Up(e, (e) => gf(e, Ip(t)));
		},
		retainFirstNCategories: (e, t) => {
			Up(e, (e) => _f(e, Ip(t), t.payload.n));
		},
		filterByQuantitative: (e, t) => {
			Up(e, (e) => Sf(e, Ip(t), t.payload.operator, t.payload.operand));
		},
		retainCategoriesByAttribute: (e, t) => {
			let { categoryAccessor: n, conditionAccessor: r } = Lp(t), i = vf(Gp(e).flatMap((e) => e.samples), n, r, t.payload.condition);
			Up(e, (e) => e.filter((e) => i.has(n(e))));
		},
		filterByNominal: (e, t) => {
			Up(e, (e) => Cf(e, Ip(t), t.payload.remove ? "remove" : "retain", t.payload.values));
		},
		removeUndefined: (e, t) => {
			Up(e, (e) => wf(e, Ip(t)));
		},
		groupCustomCategories: (e, t) => {
			let n = gm(Ip(t), t.payload.groups);
			Wp(e, (e) => $p(e, n, Object.keys(t.payload.groups))), e.groupMetadata.push({ attribute: t.payload.attribute });
		},
		groupByNominal: (e, t) => {
			Wp(e, (e) => $p(e, Ip(t), t.payload[qf].domain)), e.groupMetadata.push({ attribute: t.payload.attribute });
		},
		groupToQuartiles: (e, t) => {
			Wp(e, (e) => rm(e, Ip(t))), e.groupMetadata.push({ attribute: t.payload.attribute });
		},
		groupByThresholds: (e, t) => {
			Wp(e, (e) => nm(e, Ip(t), t.payload.thresholds, t.payload.groupTitles)), e.groupMetadata.push({ attribute: t.payload.attribute });
		},
		removeGroup: (e, t) => {
			let n = e.rootGroup;
			if (Jp(n)) im(n, t.payload.path);
			else throw Error("Cannot remove sample groups before grouping.");
		},
		retainGroupsByRank: (e, t) => {
			let n = e.rootGroup;
			if (Jp(n)) am(n, Rp(t.payload.level), t.payload.measure, t.payload.limit, t.payload.order);
			else throw Error("Cannot retain sample groups before grouping.");
		},
		retainGroupsBySize: (e, t) => {
			let n = e.rootGroup;
			if (Jp(n)) om(n, Rp(t.payload.level), t.payload.measure, t.payload.operator, t.payload.operand);
			else throw Error("Cannot retain sample groups before grouping.");
		},
		ungroup: (e, t) => {
			let n = e.rootGroup;
			if (Jp(n)) {
				let r = Rp(t.payload.level);
				sm(n, r), e.groupMetadata.splice(r);
			} else throw Error("Cannot ungroup samples before grouping.");
		},
		retainMatched: (e, t) => {
			let n = Ip(t), r = Tf(Gp(e).map((e) => e.samples), n);
			Up(e, (e) => Cf(e, n, "retain", r));
		}
	}
});
function Hp(e) {
	let t = e ?? "descending";
	if (t === "ascending") return !1;
	if (t === "descending") return !0;
	throw Error("Invalid sort order: " + t);
}
function Up(e, t) {
	for (let n of Gp(e)) n.samples = t(n.samples);
}
function Wp(e, t) {
	for (let n of Gp(e)) t(n);
}
function Gp(e) {
	return Kp(e).map((e) => It(e));
}
function Kp(e) {
	let t = [], n = [], r = (e) => {
		if (t.push(e), Jp(e)) for (let t of e.groups) r(t);
		else n.push([...t]);
		t.pop();
	};
	return r(e.rootGroup), n;
}
function qp(e) {
	return Kp(e).filter((e) => e.at(-1).samples.length > 0);
}
function Jp(e) {
	return "groups" in e;
}
function* Yp(e) {
	if (yield [e], Jp(e)) for (let t of e.groups) for (let n of Yp(t)) yield [e, ...n];
}
var Xp = Ad((e) => e.sampleData?.entities, (e) => e && Object.values(e));
function Zp(e, t, n) {
	if (!e.type.startsWith("sampleView/")) return e;
	let r = e.type.split("/")[1];
	if (!(r in Vp.actions)) throw Error(`Invalid action type: ${r}`);
	if (!e.payload.attribute) return e;
	let i = n(e.payload.attribute);
	if (!i) throw Error(`Attribute info for attribute "${e.payload.attribute}" not found`);
	if (r === "deriveMetadata") return Qp(e, t, i);
	let a = i.accessor, o = r == "sortBy" ? hf((e) => a(e, t), i) : a, s = { values: zp(t, (e) => o(e, t)) };
	if (r == "groupByNominal" && (s.domain = i.scale?.domain()), r === "retainCategoriesByAttribute") {
		let r = n(e.payload.condition.attribute);
		s.conditionValues = zp(t, (e) => r.accessor(e, t));
	}
	return {
		...e,
		payload: {
			...e.payload,
			[qf]: s
		}
	};
}
function Qp(e, t, n) {
	if (!t.sampleData) throw Error("Sample data has not been initialized.");
	let r = e.payload.name.trim();
	if (r.length === 0) throw Error("Derived metadata name is missing.");
	let i = t.sampleData.ids, a = n.valuesProvider({
		sampleIds: i,
		sampleHierarchy: t
	});
	if (a.length !== i.length) throw Error("Derived metadata values length does not match sample ids.");
	let o = {
		sample: i,
		[r]: a
	}, s = yp(n, { strict: !1 }), c = Cp(e.payload, n), l = { [r]: {
		type: up(s),
		...c ? { scale: c } : {}
	} }, u = e.payload.groupPath?.trim() ?? "", d = u.length > 0 ? {
		columnarMetadata: rr(o, u, "/"),
		attributeDefs: ir(l, u, "/")
	} : {
		columnarMetadata: o,
		attributeDefs: l
	};
	return {
		...e,
		payload: {
			...e.payload,
			[qf]: { metadata: d }
		}
	};
}
//#endregion
//#region ../app/src/sampleView/state/groupOperations.js
function $p(e, t, n, r, i) {
	if (r && !n) throw Error("Custom labels need explicit group order!");
	let a = jt(e.samples, t), o = n ? n.map((e, t) => ({
		name: e,
		title: r ? r[t] : void 0,
		generatedTitle: i ? i[t] : void 0,
		samples: a.get(e)
	})).filter((e) => e.samples) : [...a].map(([e, t]) => ({
		name: e,
		title: void 0,
		generatedTitle: void 0,
		samples: t
	})), s = e;
	s.groups = o.map((e) => ({
		name: "" + e.name,
		title: e.title ?? e.name,
		...e.generatedTitle ? { generatedTitle: e.generatedTitle } : {},
		samples: e.samples
	})), delete e.samples;
}
function em(e, t) {
	if (!e) return;
	if (e.length !== t) throw Error(`Expected ${t} threshold group titles, got ${e.length}.`);
	let n = e.map((e) => e.trim()), r = /* @__PURE__ */ new Set();
	for (let e of n) {
		if (!e) throw Error("Threshold group titles must be non-empty.");
		if (r.has(e)) throw Error(`Duplicate threshold group title: "${e}".`);
		r.add(e);
	}
	return n;
}
function tm(e, t, n, r) {
	let i = (e) => `Group ${e + 1}`, a = re(n.length - 1).reverse(), o = re(n.length - 1).map((e) => hm(n[e], n[e + 1])), s = em(r, o.length), c = dm(t, n.slice(1, n.length - 1));
	$p(e, (e) => i(c(e)), a.map(i), a.map((e) => s?.[e] ?? o[e]), a.map((e) => o[e]));
}
function nm(e, t, n, r) {
	tm(e, t, [
		{
			operator: "lt",
			operand: -Infinity
		},
		...n,
		{
			operator: "lte",
			operand: Infinity
		}
	], r);
}
function rm(e, t) {
	let n = pm(fm(e.samples, t, [
		0,
		.25,
		.5,
		.75,
		1
	]));
	n.length == 1 && n.push(n[0]), tm(e, t, n.map((e, t, n) => ({
		operator: t == n.length - 1 ? "lte" : "lt",
		operand: e
	})));
}
function im(e, t) {
	if (t.length == 0) throw Error("Cannot remove the root sample group.");
	let n = e.groups.findIndex((e) => e.name == t[0]);
	if (n < 0) throw Error("Sample group path not found: " + t.join(" / "));
	if (t.length == 1) e.groups.splice(n, 1);
	else if (t.length > 1) {
		let r = e.groups[n];
		if (Jp(r)) im(r, t.slice(1));
		else throw Error("Sample group path does not refer to a nested group: " + t.join(" / "));
	}
}
function am(e, t, n, r, i) {
	if (n !== "size") throw Error("Unsupported group measure: " + n);
	um(e, t, (e) => {
		let t = e.groups.map((e, t) => ({
			group: e,
			index: t,
			size: lm(e)
		})).sort((e, t) => e.size === t.size ? e.index - t.index : i === "descending" ? t.size - e.size : e.size - t.size).slice(0, r), n = new Set(t.map((e) => e.group));
		e.groups = e.groups.filter((e) => n.has(e));
	});
}
function om(e, t, n, r, i) {
	if (n !== "size") throw Error("Unsupported group measure: " + n);
	let a = mf(r, i);
	um(e, t, (e) => {
		e.groups = e.groups.filter((e) => a(lm(e)));
	});
}
function sm(e, t) {
	um(e, t, (e) => {
		let t = e;
		t.samples = e.groups.flatMap((e) => cm(e)), delete e.groups;
	});
}
function cm(e) {
	return Jp(e) ? e.groups.flatMap((e) => cm(e)) : e.samples;
}
function lm(e) {
	return Jp(e) ? e.groups.reduce((e, t) => e + lm(t), 0) : e.samples.length;
}
function um(e, t, n) {
	if (!Number.isInteger(t) || t < 0) throw Error("Grouping level must be a non-negative integer.");
	let r = !1, i = (e, a) => {
		if (a === t) r = !0, n(e);
		else for (let t of e.groups) Jp(t) && i(t, a + 1);
	};
	if (i(e, 0), !r) throw Error("Grouping level not found: " + t);
}
function dm(e, t) {
	return (n) => {
		let r = e(n);
		if (Mr(r) && !isNaN(r)) {
			for (let e = 0; e < t.length; e++) if (t[e].operator == "lt") {
				if (r < t[e].operand) return e;
			} else if (r <= t[e].operand) return e;
			return t.length;
		}
	};
}
function fm(e, t, n) {
	let r = y(e.map(t).filter((e) => Mr(e) && !isNaN(e)));
	return n.map((e) => g(r, e));
}
function pm(e) {
	let t = [e[0]];
	for (let n = 1; n < e.length; n++) e[n] != e[n - 1] && t.push(e[n]);
	return t;
}
var mm = St(".3~r"), hm = (e, t) => `${e.operator == "lt" ? "[" : "("}${mm(e.operand)}, ${mm(t.operand)}${t.operator == "lte" ? "]" : ")"}`;
function gm(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [e, r] of Object.entries(t)) for (let t of r) n.set(t, e);
	return (t) => n.get(e(t));
}
//#endregion
//#region ../app/src/sampleView/attributeDialogs/groupByThresholdsDialog.js
var _m = class extends F {
	static properties = {
		...super.properties,
		attributeInfo: {},
		sampleView: {},
		thresholds: {},
		groupTitles: {},
		validationError: {},
		values: {}
	};
	static styles = [...super.styles, j`
            .group-by-thresholds-form {
                width: 27em;
            }

            .group-color {
                display: inline-block;
                width: 0.7em;
                height: 0.7em;
            }

            .threshold-groups {
                margin-top: var(--gs-basic-spacing);

                text-align: left;
                font-size: 90%;

                :is(th, td) {
                    padding-right: 1em;

                    &:nth-child(2) {
                        min-width: 9em;
                    }
                }

                input[type="text"] {
                    width: 12em;
                    margin-bottom: 0;
                    padding-top: 0.2em;
                    padding-bottom: 0.2em;
                }
            }

            gs-histogram {
                margin-top: var(--gs-basic-spacing, 10px);
                margin-bottom: var(--gs-basic-spacing, 10px);
            }
        `];
	constructor() {
		super(), this.thresholds = [], this.groupTitles = [], this.validationError = void 0, this.attributeInfo = null, this.sampleView = null, this.values = [];
	}
	willUpdate(e) {
		e.has("attributeInfo") && this.attributeInfo && (this.dialogTitle = `Group by threshold on ${this.attributeInfo.name}`);
	}
	#e(e, t) {
		return t > 0 && (e = Math.max(e, this.thresholds[t - 1].operand)), t < this.thresholds.length - 1 && (e = Math.min(e, this.thresholds[t + 1].operand)), e;
	}
	#t() {
		let e = this.thresholds.length + 1;
		for (; this.groupTitles.length < e;) this.groupTitles.push("");
		this.groupTitles.length > e && (this.groupTitles.length = e);
	}
	#n(e) {
		return this.groupTitles[e] ?? "";
	}
	#r() {
		return Array.from({ length: this.thresholds.length + 1 }, (e, t) => this.#n(t));
	}
	#i(e, t) {
		let n = e.target.value;
		this.thresholds[t].operator = n, this.validationError = void 0, this.requestUpdate();
	}
	#a(e, t) {
		let n = e.target.value;
		/^\d+(\.\d+)?$/.test(n) && (this.thresholds[t].operand = this.#e(+n, t), this.validationError = void 0, this.requestUpdate());
	}
	#o(e, t) {
		this.groupTitles[t] = e.target.value, this.validationError = void 0, this.requestUpdate();
	}
	#s(e) {
		let t = this.thresholds.findIndex((t) => t.operand > e.value), n = t < 0 ? this.thresholds.length : t;
		this.#t(), this.thresholds.splice(n, 0, {
			operand: e.value,
			operator: "lt"
		}), this.groupTitles.splice(n + 1, 0, ""), this.validationError = void 0, this.requestUpdate();
	}
	#c(e) {
		this.thresholds[e.index].operand = this.#e(e.value, e.index), this.validationError = void 0, this.requestUpdate();
	}
	#l(e) {
		this.#t(), this.thresholds.splice(e, 1), this.groupTitles.splice(e + 1, 1), this.validationError = void 0, this.requestUpdate();
	}
	#u() {
		let e = this.#r().map((e) => e.trim());
		if (e.every((e) => !e)) return;
		let t = e.findIndex((e) => !e);
		if (t >= 0) throw Error(`Group ${t + 1} is missing a title.`);
		let n = /* @__PURE__ */ new Set();
		for (let t of e) {
			if (n.has(t)) throw Error(`Duplicate group title: "${t}".`);
			n.add(t);
		}
		return e;
	}
	renderBody() {
		return M`<div class="gs-form-group group-by-thresholds-form">
            ${this.validationError ? M`<div class="gs-alert danger">
                      ${H(Gr).node[0]}
                      <span>${this.validationError}</span>
                  </div>` : A}

            <label>Split into groups using the thresholds:</label>

            <gs-histogram
                .values=${this.values}
                .thresholds=${this.thresholds.map((e) => e.operand)}
                .operators=${this.thresholds.map((e) => e.operator)}
                .showThresholdNumbers=${!0}
                @add=${(e) => this.#s(e)}
                @adjust=${(e) => this.#c(e)}
            ></gs-histogram>

            ${this.thresholds.map((e, t) => M` <div class="threshold-flex">
                        <select
                            .value=${e.operator}
                            @change=${(e) => this.#i(e, t)}
                        >
                            <option value="lt">${"<"}</option>
                            <option value="lte">${"≤"}</option>
                        </select>
                        <input
                            .value=${"" + e.operand}
                            type="text"
                            placeholder="Numeric value"
                            @input=${(e) => this.#a(e, t)}
                            @blur=${(e) => {
			e.target.value = "" + this.thresholds[t].operand;
		}}
                        />
                        <button
                            @click=${() => this.#l(t)}
                            class="btn"
                            title="Remove"
                        >
                            ${H(ci).node[0]}
                        </button>
                    </div>`)}
            ${this.thresholds.length ? M`<small>
                          The operator specifies whether the upper endpoint of
                          the interval (<em>i.e.</em>, the group) is exclusive
                          (&lt;) or inclusive(&le;).
                      </small>
                      ${(() => {
			let e = [
				{
					operand: -Infinity,
					operator: "lt"
				},
				...this.thresholds,
				{
					operand: Infinity,
					operator: "lte"
				}
			], t = dm((e) => e, e), n = Array(e.length - 1).fill(0);
			for (let e of this.values) n[t(e) - 1]++;
			let r = [];
			for (let t = 1; t < e.length; t++) r.push({
				index: t - 1,
				name: t,
				interval: hm(e[t - 1], e[t]),
				n: n[t - 1]
			});
			return M`<table class="threshold-groups">
                <thead>
                    <tr>
                        <th>Group</th>
                        <th>Interval</th>
                        <th>n</th>
                        <th>Custom title</th>
                    </tr>
                </thead>
                <tbody>
                    ${r.map((e) => M`
                            <tr>
                                <td>
                                    <span
                                        class="group-color"
                                        style="background-color: ${ca[e.index]}"
                                    ></span>
                                    ${e.name}
                                </td>
                                <td>${e.interval}</td>
                                <td>${e.n}</td>
                                <td>
                                    <input
                                        .value=${this.#n(e.index)}
                                        type="text"
                                        placeholder="Defaults to interval"
                                        @input=${(t) => this.#o(t, e.index)}
                                    />
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>`;
		})()}` : A}
        </div>`;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => this.finish({ ok: !1 })), this.makeButton("Group", () => this.#d(), {
			iconDef: ei,
			isPrimary: !0
		})];
	}
	#d() {
		if (!this.thresholds.length) throw Error("At least one threshold is required.");
		let e;
		try {
			e = this.#u();
		} catch (e) {
			return this.validationError = e.message, this.requestUpdate(), !0;
		}
		this.sampleView.dispatchAttributeAction(this.sampleView.actions.groupByThresholds({
			attribute: this.attributeInfo.attribute,
			thresholds: this.thresholds,
			...e ? { groupTitles: e } : {}
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-group-by-thresholds-dialog", _m);
function vm(e, t) {
	return L("gs-group-by-thresholds-dialog", (n) => {
		n.thresholds = [], n.groupTitles = [""], n.validationError = void 0, n.attributeInfo = e, n.sampleView = t, n.values = ba(e, t.leafSamples, t.sampleHierarchy);
	});
}
//#endregion
//#region ../app/src/sampleView/attributeDialogs/retainFirstNCategoriesDialog.js
var ym = class extends F {
	static properties = {
		...super.properties,
		attributeInfo: {},
		sampleView: {},
		n: { type: Number }
	};
	constructor() {
		super(), this.attributeInfo = null, this.sampleView = null, this.n = 5;
	}
	firstUpdated() {
		super.firstUpdated?.();
		let e = this.attributeInfo?.title ?? "attribute";
		this.dialogTitle = M`Retain first n categories of <em>${e}</em>`;
	}
	renderBody() {
		let e = this.attributeInfo?.title ?? "attribute";
		return M`
            <div class="gs-alert info">
                ${H(li).node[0]}
                <span>
                    Retain all samples from the first distinct
                    <em>${e}</em> values in the current sample order. Sort
                    samples first to control which values come first.
                </span>
            </div>
            <div class="gs-form-group">
                <label>Number of categories to retain:</label>
                <input
                    autofocus
                    type="number"
                    min="1"
                    .valueAsNumber=${this.n}
                    @change=${(e) => {
			this.n = e.currentTarget.valueAsNumber;
		}}
                />
            </div>
        `;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => {
			this.finish({ ok: !1 });
		}), this.makeButton("Retain", () => this.#e(), {
			iconDef: P,
			isPrimary: !0
		})];
	}
	#e() {
		try {
			this.sampleView.dispatchAttributeAction(this.sampleView.actions.retainFirstNCategories({
				attribute: this.attributeInfo.attribute,
				n: this.n
			})), this.finish({
				ok: !0,
				data: { n: this.n }
			});
		} catch (e) {
			console.warn(e), this.finish({
				ok: !1,
				reason: "error"
			});
		}
	}
};
customElements.define("gs-retain-first-n-categories-dialog", ym);
function bm(e, t) {
	return L("gs-retain-first-n-categories-dialog", (n) => {
		n.attributeInfo = e, n.sampleView = t;
	});
}
//#endregion
//#region ../app/src/sampleView/attributeDialogs/retainCategoriesByAttributeDialog.js
var xm = class extends F {
	static properties = {
		...super.properties,
		categoryAttributeInfo: {},
		conditionAttributeInfo: {},
		sampleView: {},
		operator: {},
		operand: {},
		values: {},
		required: {}
	};
	static styles = [...super.styles, j`
            .retain-categories-form {
                width: 25em;
            }

            .gs-form-group {
                .requirement-row {
                    margin-top: var(--gs-basic-spacing);
                    display: grid;
                    gap: 0.2em;

                    label {
                        margin-bottom: 0;
                    }
                }
            }
        `];
	constructor() {
		super(), this.categoryAttributeInfo = null, this.conditionAttributeInfo = null, this.sampleView = null, this.operator = "gt", this.operand = void 0, this.values = [], this.required = "any";
	}
	willUpdate(e) {
		(e.has("categoryAttributeInfo") || e.has("conditionAttributeInfo")) && (this.dialogTitle = "Retain categories by condition");
	}
	#e(e) {
		this.operator = e.operator, this.operand = e.operand;
	}
	renderBody() {
		return M`<div class="gs-form-group retain-categories-form">
            <p>
                Retain all ${this.categoryAttributeInfo.title} categories where
                ${this.conditionAttributeInfo.type === "quantitative" ? "at least one sample has" : "samples have"}
                ${this.conditionAttributeInfo.title} matching:
            </p>
            ${this.conditionAttributeInfo.type === "quantitative" ? this.#t() : this.#n()}
        </div>`;
	}
	#t() {
		let e = ba(this.conditionAttributeInfo, this.sampleView.leafSamples, this.sampleView.sampleHierarchy);
		return M`<gs-threshold-comparison-input
            autofocus
            .values=${e}
            .operator=${this.operator}
            .operand=${this.operand}
            @change=${(e) => this.#e(e)}
        ></gs-threshold-comparison-input>`;
	}
	#n() {
		return M`
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.#a()}
                .selectedValues=${this.values}
                .selectedItemName=${"values"}
                .itemMarker=${this.#o()}
                @change=${(e) => {
			this.values = e.values;
		}}
            ></gs-searchable-checkbox-list>
            <div class="requirement-row">
                <label>
                    <input
                        type="radio"
                        name="required"
                        value="any"
                        .checked=${this.required === "any"}
                        @change=${() => {
			this.required = "any";
		}}
                    />
                    Any selected value exists
                </label>
                <label>
                    <input
                        type="radio"
                        name="required"
                        value="all"
                        .checked=${this.required === "all"}
                        @change=${() => {
			this.required = "all";
		}}
                    />
                    All selected values exist
                </label>
            </div>
        `;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => this.finish({ ok: !1 })), this.makeButton("Retain", () => this.#i(), {
			iconDef: P,
			isPrimary: !0,
			disabled: this.#r()
		})];
	}
	#r() {
		return this.conditionAttributeInfo?.type === "quantitative" ? !ha(this.operand) : this.values.length === 0;
	}
	#i() {
		let e;
		if (this.conditionAttributeInfo.type === "quantitative") {
			if (!ha(this.operand)) throw Error("Quantitative category condition is missing a value.");
			e = {
				attribute: this.conditionAttributeInfo.attribute,
				operator: this.operator,
				operand: this.operand
			};
		} else e = {
			attribute: this.conditionAttributeInfo.attribute,
			operator: "in",
			values: this.values,
			required: this.required
		};
		this.sampleView.dispatchAttributeAction(this.sampleView.actions.retainCategoriesByAttribute({
			attribute: this.categoryAttributeInfo.attribute,
			condition: e
		})), this.finish({ ok: !0 });
	}
	#a() {
		return Cm(this.conditionAttributeInfo, this.sampleView).map((e) => ({
			value: e,
			label: `${e}`,
			searchText: `${e}`.toLowerCase()
		}));
	}
	#o() {
		let e = this.conditionAttributeInfo.scale;
		return e ? (t) => M`<span
                class="color"
                style=${ke({ backgroundColor: e(t).toString() })}
            ></span>` : () => A;
	}
};
customElements.define("gs-retain-categories-by-attribute-dialog", xm);
function Sm(e, t, n) {
	return L("gs-retain-categories-by-attribute-dialog", (r) => {
		r.categoryAttributeInfo = e, r.conditionAttributeInfo = t, r.sampleView = n, r.operator = "gt", r.operand = void 0, r.values = [], r.required = "any";
	});
}
function Cm(e, t) {
	let n = e.scale?.domain?.();
	return Array.isArray(n) ? n.filter((n) => wm(e, t).has(n)) : Array.from(wm(e, t));
}
function wm(e, t) {
	return new Set(ba(e, t.leafSamples, t.sampleHierarchy));
}
//#endregion
//#region ../../node_modules/lit-html/directives/map.js
function* Tm(e, t) {
	if (e !== void 0) {
		let n = 0;
		for (let r of e) yield t(r, n++);
	}
}
//#endregion
//#region ../../node_modules/lit-html/directives/join.js
function* Em(e, t) {
	let n = typeof t == "function";
	if (e !== void 0) {
		let r = -1;
		for (let i of e) r > -1 && (yield n ? t(r) : t), r++, yield i;
	}
}
//#endregion
//#region ../app/src/sampleView/attributeFormatting.js
function Dm(e) {
	return e.shortTitle ? M`<em class="attribute">${e.shortTitle}</em>` : e.emphasizedName;
}
//#endregion
//#region ../app/src/sampleView/state/actionInfo.js
var Om = St(".4"), km = {
	lt: "<",
	lte: "≤",
	eq: "=",
	gte: "≥",
	gt: ">"
};
function Am(e, t = !0) {
	let n = Array.from(e, (e, t) => M`${t > 0 ? ", " : ""}<strong>${e}</strong>`);
	return t ? M`{${n}}` : M`${n}`;
}
function jm(e) {
	let t = e.slice(0, 3).map((e) => M`<em>${e}</em>`);
	return t.length === 1 ? M`${t[0]}` : t.length === 2 ? M`${t[0]} and ${t[1]}` : M`${t[0]}, ${t[1]}, and ${t[2]}`;
}
var Mm = {
	setSamples: ({ template: e }) => ({
		...e,
		title: "Set samples",
		icon: Oi
	}),
	addMetadata: ({ template: e, payload: t }) => ({
		...e,
		title: t.replace ? "Set metadata" : "Add metadata",
		icon: Ur
	}),
	deriveMetadata: ({ template: e, payload: t, attributeTitle: n }) => {
		let r = t.groupPath ? t.groupPath + "/" + t.name : t.name, i = n ?? "attribute";
		return {
			...e,
			title: "Add derived metadata",
			provenanceTitle: M`Add derived metadata
                <strong>${r}</strong> from ${i}`,
			icon: Ur
		};
	},
	addMetadataFromSource: ({ template: e, payload: t }) => {
		let n = Array.isArray(t.columnIds) ? t.columnIds : [], r = t.sourceId ? M` from <strong>${t.sourceId}</strong> source` : "", i = n.length === 1 ? "attribute" : "attributes", a = n.length > 0 && n.length <= 3 ? jm(n) : M`<strong>${n.length}</strong> ${i}`;
		return {
			...e,
			title: "Import metadata from source",
			provenanceTitle: M`Import ${a}${r}`,
			icon: Ur
		};
	},
	sortBy: ({ payload: e, template: t, attributeTitle: n }) => {
		let r = e.order ?? "descending";
		return {
			...t,
			title: "Sort " + r,
			provenanceTitle: M` Sort by ${n}, ${r} `,
			icon: r === "ascending" ? gi : $r
		};
	},
	retainFirstOfEach: ({ template: e, attributeName: t, attributeTitle: n }) => ({
		...e,
		title: M` Retain the first sample for each ${t} `,
		provenanceTitle: M`
            Retain the first sample for each ${n}
        `,
		icon: yi
	}),
	retainFirstNCategories: ({ payload: e, template: t, attributeName: n, attributeTitle: r }) => ({
		...t,
		title: M`
            Retain first <strong>n</strong> categories of ${n}...
        `,
		provenanceTitle: M`
            Retain first <strong>${e.n}</strong> categories of
            ${r}
        `,
		icon: yi
	}),
	filterByNominal: ({ payload: e, template: t, attributeName: n, attributeTitle: r }) => {
		let i = e.values, a = (t) => M`
            ${e.remove ? "Remove" : "Retain"} samples having
            ${i[0] === void 0 || i[0] === null ? M` undefined ${t} ` : M`${t}
                  ${i.length > 1 ? M`in ${Am(i)}` : M`<span class="operator">=</span>
                            <strong>${i[0]}</strong>`} `}
        `;
		return {
			...t,
			title: a(n),
			provenanceTitle: a(r),
			icon: e.remove ? zr : P
		};
	},
	filterByQuantitative: ({ payload: e, template: t, attributeName: n, attributeTitle: r }) => {
		let i = (t) => M`
            Retain samples having ${t}
            <span class="operator"
                >${km[e.operator]}</span
            >
            <strong>${Om(e.operand)}</strong>
        `;
		return {
			...t,
			title: i(n),
			provenanceTitle: i(r),
			icon: P
		};
	},
	retainCategoriesByAttribute: ({ payload: e, template: t, attributeName: n, attributeTitle: r, conditionAttributeName: i, conditionAttributeTitle: a }) => {
		let o = e.condition, s;
		return s = o.operator === "in" && o.required === "all" ? (e, t) => M`
                Retain ${e} values where samples include all ${t}
                values in ${Am(o.values)}
            ` : (e, t) => M`
                Retain ${e} values where any sample has ${t}
                ${Nm(o)}
            `, {
			...t,
			title: s(n, i),
			provenanceTitle: s(r, a),
			icon: P
		};
	},
	removeUndefined: ({ template: e, attributeTitle: t }) => ({
		...e,
		title: "Remove samples having missing attribute",
		provenanceTitle: M`
            Remove samples having missing ${t}
        `,
		icon: zr
	}),
	groupCustomCategories: ({ payload: e, template: t, attributeTitle: n }) => {
		let r = e.groups, i = M`Create custom groups based on
        ${n}.
        ${Tm(Object.entries(r), ([e, t], n) => M`${n > 0 ? ", " : ""}<strong>${e}</strong> =
                    ${Am(t)}`)}`;
		return {
			...t,
			title: "Group arbitrarily...",
			provenanceTitle: i,
			icon: ei
		};
	},
	groupByNominal: ({ template: e, attributeTitle: t }) => ({
		...e,
		title: "Group by",
		provenanceTitle: M` Group by ${t} `,
		icon: ei
	}),
	groupToQuartiles: ({ template: e, attributeTitle: t }) => ({
		...e,
		title: "Group by quartiles",
		provenanceTitle: M` Group by quartiles on ${t} `,
		icon: ei
	}),
	groupByThresholds: ({ payload: e, template: t, attributeTitle: n }) => ({
		...t,
		title: "Group by thresholds",
		provenanceTitle: M`
            Group by thresholds
            ${Am(e.thresholds.map((e) => `${km[e.operator]} ${e.operand}`))}
            ${e.groupTitles ? M` as
                      ${Am(e.groupTitles)}` : ""}
            on ${n}
        `,
		icon: ei
	}),
	removeGroup: ({ payload: e }) => ({
		title: "Remove group",
		provenanceTitle: M`
            Remove group
            ${Em(e.path.map((e) => M`<strong>${e}</strong>`), " / ")}
        `,
		icon: zr
	}),
	retainGroupsByRank: ({ payload: e }) => {
		let t = e.order === "descending" ? "largest" : "smallest";
		return {
			title: "Retain top/bottom-k groups by size",
			provenanceTitle: M`
                Retain the
                <strong>${e.limit}</strong>
                <strong>${t}</strong>
                groups by size at level
                <strong>${e.level}</strong>
            `,
			icon: P
		};
	},
	retainGroupsBySize: ({ payload: e }) => ({
		title: "Retain groups by size threshold",
		provenanceTitle: M`
            Retain groups at level
            <strong>${e.level}</strong>
            where size
            <span class="operator"
                >${km[e.operator]}</span
            >
            <strong>${Om(e.operand)}</strong>
        `,
		icon: P
	}),
	ungroup: ({ payload: e }) => ({
		title: "Ungroup",
		provenanceTitle: M`
            Ungroup from level
            <strong>${e.level}</strong>
        `,
		icon: ei
	}),
	retainMatched: ({ template: e, attributeName: t, attributeTitle: n }) => ({
		...e,
		title: "Retain values present in all groups",
		provenanceTitle: M`
            Retain ${n} values present in all groups
        `,
		icon: P
	})
};
function Nm(e) {
	return e.operator === "in" ? M`in ${Am(e.values)}` : M`
            <span class="operator">${km[e.operator]}</span>
            <strong>${Om(e.operand)}</strong>
        `;
}
function Pm(e, t) {
	if (!e.type.startsWith("sampleView")) return;
	let n = e.payload && typeof e.payload == "object" ? e.payload : {}, r = (e) => {
		if (!e) return {};
		try {
			let n = t(e), r = e && typeof e == "object" && "specifier" in e && typeof e.specifier == "string" ? M` <em>${e.specifier}</em> ` : void 0, i = n ? Dm(n) : r;
			return {
				attributeInfo: n,
				attributeName: i,
				attributeTitle: n?.title ?? i
			};
		} catch {
			let t = e && typeof e == "object" && "specifier" in e && typeof e.specifier == "string" ? M` <em>${e.specifier}</em> ` : void 0;
			return {
				attributeInfo: void 0,
				attributeName: t,
				attributeTitle: t
			};
		}
	}, { attributeName: i, attributeTitle: a } = r("attribute" in n && n.attribute ? n.attribute : null), { attributeName: o, attributeTitle: s } = r("condition" in n && n.condition && typeof n.condition == "object" && "attribute" in n.condition ? n.condition.attribute : null), c = { attributeName: i }, l = e.type.substring(Pp.length + 1), u = Mm[l];
	return u ? u({
		payload: n,
		template: c,
		attributeName: i,
		attributeTitle: a,
		conditionAttributeName: o,
		conditionAttributeTitle: s
	}) : {
		...c,
		title: l,
		provenanceTitle: l,
		icon: ti
	};
}
//#endregion
//#region ../app/src/sampleView/attributeDialogs/createCustomGroupsDialog.js
var Fm = j`
    .group-arbitrarily-form {
        span.na {
            color: gray;
            font-style: italic;
            font-size: 90%;
        }

        span.color {
            display: inline-block;
            width: 0.7em;
            height: 1em;
            margin-right: 0.7em;
        }

        div.table {
            color: var(--form-control-color);
            border: var(--form-control-border);
            border-radius: var(--form-control-border-radius);
            overflow-x: auto;
            max-height: 20em;

            padding: 0.375em 0.75em;
            padding-top: 0;

            margin: 0;

            table {
                position: relative;
                border-collapse: collapse;
            }

            td:first-child {
                padding-right: 0.7em;
            }

            th {
                text-align: left;
                background: white;
                background: linear-gradient(
                    rgba(255, 255, 255, 1) 0%,
                    rgba(253, 253, 255, 1) 90%,
                    rgba(255, 255, 255, 0) 100%
                );

                position: sticky;
                top: 0;

                padding-top: 0.55em;
                padding-bottom: 0.375em;
            }
        }

        &.gs-form-group select {
            padding-top: 0.1em;
            padding-bottom: 0.1em;
        }
    }
`, Im = class extends F {
	static properties = {
		...super.properties,
		attributeInfo: {},
		sampleView: {},
		values: {},
		groups: {}
	};
	static styles = [...super.styles, Fm];
	constructor() {
		super(), this.attributeInfo = null, this.sampleView = null, this.values = [], this.groups = {};
	}
	willUpdate(e) {
		e.has("attributeInfo") && this.attributeInfo && (this.dialogTitle = M`Create custom groups using
                <em>${this.attributeInfo.name}</em>`);
	}
	#e(e, t) {
		for (let [t, n] of Object.entries(this.groups)) if (n.includes(e)) {
			let r = n.indexOf(e);
			n.splice(r, 1), n.length === 0 && delete this.groups[t];
		}
		t && (t in this.groups ? this.groups[t].push(e) : this.groups[t] = [e], this.requestUpdate());
	}
	#t(e, t) {
		let n = "", r = (e) => n = e.target.value;
		I(M`<div class="gs-form-group">
                <input
                    type="text"
                    id="group-name"
                    @change=${r}
                    @keydown=${r}
                />
            </div>`, {
			confirm: !0,
			title: "Group name"
		}).then((r) => {
			n = n.trim(), r && n.length > 0 ? this.#e(e, n) : t && (t.value = ""), t?.focus();
		});
	}
	#n(e, t = "", n = "") {
		let r = M` <p>
                Select a large number of ${e} by pasting them into the text
                area below. The ${e} should be separated by a newline.
            </p>
            <div class="gs-form-group">
                <label for="paste-group-name">Group name</label>
                <input
                    type="text"
                    id="paste-group-name"
                    placeholder="New or existing group name"
                    .value=${t}
                    required
                    @change=${(e) => t = e.target.value}
                />

                <label for="paste-group-categories">${zm(e)}</label>
                <textarea
                    id="paste-group-categories"
                    placeholder="Type or paste ${e} here, one per line"
                    .value=${n}
                    required
                    rows="8"
                    @change=${(e) => n = e.target.value}
                ></textarea>
            </div>`, i = async () => {
			if (t.trim().length === 0) return await I("Please enter a group name.", {
				title: "There's a problem",
				type: "warning"
			}), !0;
			let r = n.split(/[\r\n]+/g).map((e) => e.trim()).filter((e) => e.length > 0), i = /* @__PURE__ */ new Set();
			for (let e of r) this.values.includes(e) || i.add(e);
			if (i.size > 0) return await I(M`The following ${e} were not found:
                    ${Am(i, !1)}`, {
				title: "There's a problem",
				type: "warning"
			}), !0;
			for (let e of r) this.#e(e, t);
		};
		I(r, {
			title: `Paste ${e}`,
			confirm: !0
		}).then(async (r) => {
			r && await i() && this.#n(e, t, n);
		});
	}
	#r(e, t) {
		let n = t.target, r = n.value;
		r === "__newGroup__" ? this.#t(e, n) : this.#e(e, r);
	}
	renderBody() {
		let e = this.attributeInfo, t = e.type == "identifier" ? "Identifier" : "Category", n = e.scale, r = n ? (e) => M`<span
                      class="color"
                      style=${ke({ backgroundColor: n(e)?.toString() ?? "inherit" })}
                  ></span>` : () => A, i = gm((e) => e, this.groups), a = Object.keys(this.groups);
		return M`
            <div class="gs-alert info">
                ${H(li).node[0]}
                <span>
                    Define custom groups by collecting multiple categories or
                    identifiers under a single label. Each category or
                    identifier you assign determines how samples are grouped.
                </span>
            </div>
            <div class="gs-form-group group-arbitrarily-form">
                <div class="table">
                    <table>
                        <tr>
                            <th>${t}</th>
                            <th>Group</th>
                        </tr>
                        ${Tm(this.values, (e) => {
			let t = i(e);
			return M`<tr>
                <td>
                    ${e == null ? M`<span class="na">NA</span>` : M`${r(e)}${e}`}
                </td>
                <td>
                    <select
                        @change=${(t) => this.#r(e, t)}
                        @keydown=${(e) => e.stopPropagation()}
                    >
                        <option .selected=${!t} value="">
                            - No group -
                        </option>
                        ${Tm(a, (e) => M`<option
                                    .selected=${e === t}
                                    value=${e}
                                >
                                    ${e}
                                </option>`)}
                        <hr />
                        <option value="__newGroup__">Create new group</option>
                    </select>
                </td>
            </tr>`;
		})}
                    </table>
                </div>
            </div>
        `;
	}
	renderButtons() {
		let e = this.attributeInfo.type == "identifier" ? "identifiers" : "categories";
		return [
			this.makeButton("Paste " + e, () => (this.#n(e), !0), { iconDef: Hr }),
			this.makeButton("Cancel", () => this.finish({ ok: !1 })),
			this.makeButton("Group", () => this.#i(), {
				iconDef: ei,
				isPrimary: !0
			})
		];
	}
	#i() {
		this.sampleView.dispatchAttributeAction(this.sampleView.actions.groupCustomCategories({
			attribute: this.attributeInfo.attribute,
			groups: this.groups
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-create-custom-groups-dialog", Im);
function Lm(e, t) {
	return L("gs-create-custom-groups-dialog", (n) => {
		n.attributeInfo = e, n.sampleView = t, n.values = Rm(e, t.leafSamples, t.sampleHierarchy), n.groups = {};
	});
}
function Rm(e, t, n) {
	let r = e.accessor, i = new Set(t.map((e) => r(e, n)));
	return Array.from(i).sort();
}
function zm(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
//#endregion
//#region ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var Bm = Math.min, Vm = Math.max, Hm = Math.round, Um = Math.floor, Wm = (e) => ({
	x: e,
	y: e
}), Gm = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Km(e, t, n) {
	return Vm(e, Bm(t, n));
}
function qm(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Jm(e) {
	return e.split("-")[0];
}
function Ym(e) {
	return e.split("-")[1];
}
function Xm(e) {
	return e === "x" ? "y" : "x";
}
function Zm(e) {
	return e === "y" ? "height" : "width";
}
function Qm(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function $m(e) {
	return Xm(Qm(e));
}
function eh(e, t, n) {
	n === void 0 && (n = !1);
	let r = Ym(e), i = $m(e), a = Zm(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = lh(o)), [o, lh(o)];
}
function th(e) {
	let t = lh(e);
	return [
		nh(e),
		t,
		nh(t)
	];
}
function nh(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var rh = ["left", "right"], ih = ["right", "left"], ah = ["top", "bottom"], oh = ["bottom", "top"];
function sh(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? ih : rh : t ? rh : ih;
		case "left":
		case "right": return t ? ah : oh;
		default: return [];
	}
}
function ch(e, t, n, r) {
	let i = Ym(e), a = sh(Jm(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(nh)))), a;
}
function lh(e) {
	let t = Jm(e);
	return Gm[t] + e.slice(t.length);
}
function uh(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function dh(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : uh(e);
}
function fh(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region ../../node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function ph(e, t, n) {
	let { reference: r, floating: i } = e, a = Qm(t), o = $m(t), s = Zm(o), c = Jm(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = Ym(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function mh(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = qm(t, e), p = dh(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = fh(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = fh(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var hh = 50, gh = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: mh
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = ph(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < hh && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = ph(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, _h = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = qm(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Jm(r), _ = Qm(o), v = Jm(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [lh(o)] : th(o)), x = p !== "none";
			!d && x && b.push(...ch(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), ee = [], w = i.flip?.overflows || [];
			if (l && ee.push(C[g]), u) {
				let e = eh(r, a, y);
				ee.push(C[e[0]], C[e[1]]);
			}
			if (w = [...w, {
				placement: r,
				overflows: ee
			}], !ee.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === Qm(t) || w.every((e) => Qm(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: w
					},
					reset: { placement: t }
				};
				let n = w.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = w.filter((e) => {
							if (x) {
								let t = Qm(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, vh = /*#__PURE__*/ new Set(["left", "top"]);
async function yh(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Jm(n), s = Ym(n), c = Qm(n) === "y", l = vh.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = qm(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var bh = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await yh(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, xh = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = qm(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Qm(i), p = Xm(f), m = u[p], h = u[f], g = (e, t) => Km(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
};
//#endregion
//#region ../../node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Sh() {
	return typeof window < "u";
}
function Ch(e) {
	return Th(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function K(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function wh(e) {
	return ((Th(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function Th(e) {
	return Sh() ? e instanceof Node || e instanceof K(e).Node : !1;
}
function Eh(e) {
	return Sh() ? e instanceof Element || e instanceof K(e).Element : !1;
}
function Dh(e) {
	return Sh() ? e instanceof HTMLElement || e instanceof K(e).HTMLElement : !1;
}
function Oh(e) {
	return !Sh() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof K(e).ShadowRoot;
}
function kh(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Bh(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Ah(e) {
	return /^(table|td|th)$/.test(Ch(e));
}
function jh(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Mh = /transform|translate|scale|rotate|perspective|filter/, Nh = /paint|layout|strict|content/, Ph = (e) => !!e && e !== "none", Fh;
function Ih(e) {
	let t = Eh(e) ? Bh(e) : e;
	return Ph(t.transform) || Ph(t.translate) || Ph(t.scale) || Ph(t.rotate) || Ph(t.perspective) || !Rh() && (Ph(t.backdropFilter) || Ph(t.filter)) || Mh.test(t.willChange || "") || Nh.test(t.contain || "");
}
function Lh(e) {
	let t = Hh(e);
	for (; Dh(t) && !zh(t);) {
		if (Ih(t)) return t;
		if (jh(t)) return null;
		t = Hh(t);
	}
	return null;
}
function Rh() {
	return Fh ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), Fh;
}
function zh(e) {
	return /^(html|body|#document)$/.test(Ch(e));
}
function Bh(e) {
	return K(e).getComputedStyle(e);
}
function Vh(e) {
	return Eh(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Hh(e) {
	if (Ch(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Oh(e) && e.host || wh(e);
	return Oh(t) ? t.host : t;
}
function Uh(e) {
	let t = Hh(e);
	return zh(t) ? (e.ownerDocument || e).body : Dh(t) && kh(t) ? t : Uh(t);
}
function Wh(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Uh(e), i = r === e.ownerDocument?.body, a = K(r);
	if (i) {
		let e = Gh(a);
		return t.concat(a, a.visualViewport || [], kh(r) ? r : [], e && n ? Wh(e) : []);
	}
	return t.concat(r, Wh(r, [], n));
}
function Gh(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region ../../node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Kh(e) {
	let t = Bh(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = Dh(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Hm(n) !== a || Hm(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function qh(e) {
	return Eh(e) ? e : e.contextElement;
}
function Jh(e) {
	let t = qh(e);
	if (!Dh(t)) return Wm(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Kh(t), o = (a ? Hm(n.width) : n.width) / r, s = (a ? Hm(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Yh = /*#__PURE__*/ Wm(0);
function Xh(e) {
	let t = K(e);
	return !Rh() || !t.visualViewport ? Yh : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Zh(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === K(e);
}
function Qh(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = qh(e), o = Wm(1);
	t && (r ? Eh(r) && (o = Jh(r)) : o = Jh(e));
	let s = Zh(a, n, r) ? Xh(a) : Wm(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = K(a), t = Eh(r) ? K(r) : r, n = e, i = Gh(n);
		for (; i && t !== n;) {
			let e = Jh(i), t = i.getBoundingClientRect(), r = Bh(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = K(i), i = Gh(n);
		}
	}
	return fh({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function $h(e, t) {
	let n = Vh(e).scrollLeft;
	return t ? t.left + n : Qh(wh(e)).left + n;
}
function eg(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - $h(e, n),
		y: n.top + t.scrollTop
	};
}
function tg(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = wh(r), s = t ? jh(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Wm(1), u = Wm(0), d = Dh(r);
	if ((d || !a) && ((Ch(r) !== "body" || kh(o)) && (c = Vh(r)), d)) {
		let e = Qh(r);
		l = Jh(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? eg(o, c) : Wm(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function ng(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function rg(e) {
	let t = Vh(e), n = e.ownerDocument.body, r = Vm(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Vm(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + $h(e), o = -t.scrollTop;
	return Bh(n).direction === "rtl" && (a += Vm(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var ig = 25;
function ag(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = K(e), a = wh(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !Rh() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if ($h(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= ig && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function og(e, t) {
	let n = Qh(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Jh(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function sg(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = ag(e, n, t);
	else if (t === "document") r = rg(wh(e));
	else if (Eh(t)) r = og(t, n);
	else {
		let n = Xh(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return fh(r);
}
function cg(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Wh(e, [], !1).filter((e) => Eh(e) && Ch(e) !== "body"), i = null, a = Bh(e).position === "fixed", o = a ? Hh(e) : e;
	for (; Eh(o) && !zh(o);) {
		let e = Bh(o), t = Ih(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Hh(o);
	}
	return t.set(e, r), r;
}
function lg(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? jh(t) ? [] : cg(t, this._c) : [].concat(n), r], o = sg(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = sg(t, a[e], i);
		s = Vm(n.top, s), c = Bm(n.right, c), l = Bm(n.bottom, l), u = Vm(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function ug(e) {
	let { width: t, height: n } = Kh(e);
	return {
		width: t,
		height: n
	};
}
function dg(e, t, n) {
	let r = Dh(t), i = wh(t), a = n === "fixed", o = Qh(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Wm(0);
	if ((r || !a) && ((Ch(t) !== "body" || kh(i)) && (s = Vh(t)), r)) {
		let e = Qh(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = $h(i));
	let l = i && !r && !a ? eg(i, s) : Wm(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function fg(e) {
	return Bh(e).position === "static";
}
function pg(e, t) {
	if (!Dh(e) || Bh(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return wh(e) === n && (n = n.ownerDocument.body), n;
}
function mg(e, t) {
	let n = K(e);
	if (jh(e)) return n;
	if (!Dh(e)) {
		let t = Hh(e);
		for (; t && !zh(t);) {
			if (Eh(t) && !fg(t)) return t;
			t = Hh(t);
		}
		return n;
	}
	let r = pg(e, t);
	for (; r && Ah(r) && fg(r);) r = pg(r, t);
	return r && zh(r) && fg(r) && !Ih(r) ? n : r || Lh(e) || n;
}
var hg = async function(e) {
	let t = this.getOffsetParent || mg, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: dg(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function gg(e) {
	return Bh(e).direction === "rtl";
}
var _g = {
	convertOffsetParentRelativeRectToViewportRelativeRect: tg,
	getDocumentElement: wh,
	getClippingRect: lg,
	getOffsetParent: mg,
	getElementRects: hg,
	getClientRects: ng,
	getDimensions: ug,
	getScale: Jh,
	isElement: Eh,
	isRTL: gg
};
function vg(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function yg(e, t, n) {
	let r = null, i, a = wh(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = Um(d), h = Um(a.clientWidth - (u + f)), g = Um(a.clientHeight - (d + p)), _ = Um(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Vm(0, Bm(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!vg(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = K(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function bg(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = qh(e), u = i || a ? [...l ? Wh(l) : [], ...t ? Wh(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? yg(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Qh(e) : null;
	c && g();
	function g() {
		let t = Qh(e);
		h && !vg(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var xg = bh, Sg = xh, Cg = _h, wg = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		..._g,
		...i.platform,
		_c: r
	};
	return gh(e, t, {
		...i,
		platform: a
	});
}, Tg = { type: "divider" }, Eg = 0;
function Dg({ mount: e, onOpen: t, lightDismiss: n = !1 } = {}) {
	let r, i, a = [], o = [], s = /* @__PURE__ */ new WeakMap(), c = null, l = null, u = null, d, f, p, m = /* @__PURE__ */ new WeakMap();
	function h(e) {
		clearTimeout(f), f = setTimeout(e, 150);
	}
	function g() {
		return !!r;
	}
	function _(e, t = !1) {
		if (e?.type == "contextmenu" && e.preventDefault(), r) {
			clearTimeout(f), w(0), l?.setAttribute("aria-expanded", "false"), l?.removeAttribute("aria-controls"), l = null, u = null, i.remove(), i = void 0, r.remove(), r = void 0, document.removeEventListener("focusin", v), document.removeEventListener("keydown", b), document.removeEventListener("pointerdown", y, !0), C = void 0, d = void 0;
			let e = p;
			p = void 0, typeof e == "function" && e(), t && c?.isConnected && c.focus(), c = null;
		}
	}
	function v(e) {
		let t = e.composedPath();
		r && !t.includes(l) && !t.includes(u) && !t.includes(i) && _();
	}
	function y(e) {
		let t = e.composedPath();
		!t.includes(l) && !t.includes(i) && _();
	}
	function b(e) {
		e.key === "Escape" && !e.defaultPrevented && r && !e.composedPath().includes(i) && (e.preventDefault(), _(void 0, !0));
	}
	function x(e) {
		return !!(r && C === e);
	}
	function S() {
		_(void 0, !0);
	}
	let C;
	function ee() {
		let a = e ?? document.body;
		p = t?.();
		let o = performance.now();
		r = document.createElement("div"), r.classList.add("gs-context-menu-backdrop"), n ? (r.style.pointerEvents = "none", document.addEventListener("pointerdown", y, !0)) : (r.addEventListener("click", _), r.addEventListener("contextmenu", _), r.addEventListener("mouseup", () => {
			performance.now() - o > 500 && _();
		}, { once: !0 })), a.appendChild(r), i = document.createElement("div"), i.className = "gs-context-menu-popup-layer", i.addEventListener("contextmenu", (e) => {
			e.target instanceof Element && e.target.closest("a[href]") || _(e);
		}), a.appendChild(i), document.addEventListener("focusin", v), document.addEventListener("keydown", b);
	}
	function w(e) {
		if (!(e >= a.length)) {
			for (let t = e; t < a.length; t++) {
				let e = a[t];
				e && (m.get(e)?.(), m.delete(e), e.remove());
				let n = o[t];
				n && (s.delete(n), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-controls"), n.closest("li")?.classList.remove("active"));
			}
			a.length = e, o.length = e;
		}
	}
	function te(e, t, n, r) {
		e.style.top = "0", e.addEventListener("mouseenter", () => clearTimeout(f)), e.addEventListener("mouseup", (e) => e.stopPropagation()), e.addEventListener("click", (e) => e.stopPropagation()), i.append(e);
		let a = !/^(top|bottom)/.test(r), o = n === 0 && a ? [xg(2), Cg()] : [Cg()];
		a || o.push(Sg({ padding: 4 }));
		let s = () => {
			wg(t, e, {
				strategy: "fixed",
				placement: r,
				middleware: o
			}).then(({ x: t, y: n }) => {
				if (!e.isConnected) return;
				let r = e.querySelector("li");
				r && a && (n -= r.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop), e.style.left = `${t}px`, e.style.top = `${n}px`;
			});
		};
		t instanceof HTMLElement ? m.set(e, bg(t, e, s)) : s();
	}
	function ne(e) {
		return Array.from(e.querySelectorAll("[role='menuitem'], [role='menuitemradio'], [role='menuitemcheckbox']"));
	}
	function T(e) {
		return e.getAttribute("aria-label") ?? e.querySelector(".menu-item-label")?.textContent?.trim();
	}
	function E(e, t = "first") {
		let n = ne(e), r = t === "last" ? n.at(-1) : t === "checked" ? n.find((e) => e.getAttribute("aria-checked") === "true") ?? n[0] : n[0];
		r instanceof HTMLElement ? r.focus() : e.focus();
	}
	function re(e, t) {
		if (e.type === "divider") return M`<li
                role="separator"
                aria-orientation="horizontal"
                class="menu-divider"
            ></li>`;
		if (e.type === "header") return M`<li
                role="separator"
                aria-orientation="horizontal"
                aria-label=${typeof e.label == "string" ? e.label : A}
                class="menu-header"
            >
                ${e.label || "-"}
            </li>`;
		if (e.type === "group") {
			if (typeof e.label != "string" || !Array.isArray(e.items)) throw TypeError("A menu group requires a text label and an items array.");
			return M`
                <li role="none" class="menu-group">
                    <div class="menu-header" aria-hidden="true">
                        ${e.label}
                    </div>
                    <ul role="group" aria-label=${e.label}>
                        ${e.items.map((e) => re(e, t))}
                    </ul>
                </li>
            `;
		}
		let n = e.label || "-", r = !!e.submenu, i = e.type === "radio" || e.type === "checkbox", o = i && e.checked ? M`<span class="menu-check">✓</span>` : e.icon ? Fi(e.icon) : A, s = M`
            <span>
                ${i || e.icon ? M`<span
                              class="menu-item-leading"
                              aria-hidden="true"
                              >${o}</span
                          >` : A}
                <span class="menu-item-label">${n}</span>
            </span>
        `;
		if (e.type === "link") return M`
                <li role="none" class="menu-item-row">
                    <a
                        class=${e.disabled ? "disabled-item" : "choice-item"}
                        role="menuitem"
                        tabindex="-1"
                        data-menu-key=${e.key ?? A}
                        href=${e.disabled ? A : e.href}
                        target=${e.target ?? A}
                        rel=${e.target === "_blank" ? "noopener" : A}
                        aria-disabled=${e.disabled ? "true" : A}
                        @click=${ie}
                        @auxclick=${ie}
                        >${s}</a
                    >
                </li>
            `;
		let c = e.disabled || !r && !e.callback;
		return M`
            <li role="none" class="menu-item-row">
                <button
                    type="button"
                    role=${i ? "menuitem" + e.type : "menuitem"}
                    class=${r ? "submenu-item" : c ? "disabled-item" : "choice-item"}
                    tabindex="-1"
                    data-menu-key=${e.key ?? A}
                    aria-haspopup=${r ? "menu" : A}
                    aria-expanded=${r ? "false" : A}
                    aria-disabled=${c ? "true" : A}
                    aria-checked=${i ? String(!!e.checked) : A}
                    aria-current=${e.current ? "step" : A}
                    @mouseenter=${r && !c ? (n) => {
			let r = n.currentTarget;
			h(() => {
				O(e, r, t + 1, !1);
			});
		} : A}
                    @mouseleave=${r ? () => h(() => {
			a[t + 1]?.contains(document.activeElement) || w(t + 1);
		}) : A}
                    @click=${(n) => {
			c || (r ? O(e, n.currentTarget, t + 1, !0) : (_(void 0, !0), e.callback()));
		}}
                >
                    ${s}
                    ${e.shortcut ? M`<span class="kbd-shortcut" aria-hidden="true"
                                  >${e.shortcut}</span
                              >` : A}
                </button>
                ${e.ellipsisSubmenu && !e.disabled ? M`<button
                              type="button"
                              role="menuitem"
                              tabindex="-1"
                              class="menu-ellipsis"
                              aria-label=${`Actions for ${n}`}
                              aria-haspopup="menu"
                              aria-expanded="false"
                              @click=${(r) => {
			O({
				label: `Actions for ${n}`,
				submenu: e.ellipsisSubmenu
			}, r.currentTarget, t + 1, !0);
		}}
                          >
                              <span aria-hidden="true"
                                  >${Fi(mi)}</span
                              >
                          </button>` : A}
            </li>
        `;
	}
	function ie(e) {
		let t = e.currentTarget;
		if (e.button > 1 || !t.hasAttribute("href")) return;
		let n = i;
		setTimeout(() => {
			i === n && _(void 0, !0);
		}, 0);
	}
	function D(e, t, n, r, i, o) {
		w(n);
		let s = document.createElement("ul");
		return s.className = "gs-context-menu", s.id = `gs-command-menu-${++Eg}`, s.setAttribute("role", "menu"), s.setAttribute("aria-label", r), s.tabIndex = -1, s.addEventListener("keydown", (e) => ae(e, n)), Ge(e.map((e) => re(e, n)), s), te(s, t, n, i), a[n] = s, o && E(s, o), s;
	}
	async function O(e, t, n, r) {
		if (!t.isConnected || t.matches(":disabled, [aria-disabled=\"true\"]")) return;
		let i = d === "command", c = i ? E : k;
		if (o[n] === t && a[n]) {
			r && c(a[n]);
			return;
		}
		let l = Symbol();
		s.set(t, l);
		let u = i ? T(t)?.replace(/\s+/g, " ") || "Submenu" : String(e.label || "Settings"), f = [{ label: i ? "Could not open submenu." : "Could not open settings." }], p = (e) => i ? D(e, t, n, u, "right-start", r ? "first" : !1) : le(e, t, n, u, "right-start", r), m, h;
		try {
			m = typeof e.submenu == "function" ? e.submenu() : e.submenu, h = p(m instanceof Promise ? [{ label: "Loading..." }] : m);
		} catch {
			m = f, h = p(f);
		}
		if (o[n] = t, t.setAttribute("aria-expanded", "true"), t.setAttribute("aria-controls", h.id), t.closest("li")?.classList.add("active"), !(m instanceof Promise)) return;
		let g = await m.catch(() => f);
		if (s.get(t) !== l || !h.isConnected) return;
		let _ = (e) => i ? e.map((e) => re(e, n)) : ce(e, n), v = h.contains(document.activeElement);
		try {
			Ge(_(g), h);
		} catch {
			Ge(_(f), h);
		}
		v && c(h);
	}
	function ae(e, t) {
		let n = a[t], r = ne(n), i = r.indexOf(document.activeElement), s = r[i];
		if (e.key === "Tab") {
			oe(e);
			return;
		}
		if (e.key === "Escape" || e.key === "ArrowLeft" && t > 0) {
			if (e.preventDefault(), t > 0) {
				let e = o[t];
				w(t), e.focus();
			} else _(void 0, !0);
			return;
		}
		let c;
		e.key === "ArrowDown" && (c = (i + 1) % r.length), e.key === "ArrowUp" && (c = (i - 1 + r.length) % r.length), e.key === "Home" && (c = 0), e.key === "End" && (c = r.length - 1), c === void 0 ? e.key === "ArrowRight" && s?.hasAttribute("aria-haspopup") ? (e.preventDefault(), s.click()) : (e.key === " " || e.key === "Enter" && !(s instanceof HTMLAnchorElement)) && (e.preventDefault(), s?.click()) : (e.preventDefault(), r[c]?.focus());
	}
	function oe(e) {
		let t = l ?? c;
		if (t?.getRootNode() instanceof ShadowRoot) {
			_(void 0, !0);
			return;
		}
		e.preventDefault();
		let n = e.shiftKey, r = Array.from(document.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex='0']")).filter((e) => {
			if (e.closest(".gs-context-menu-popup-layer")) return !1;
			for (let t = e; t; t = t.parentElement) {
				let e = getComputedStyle(t);
				if (t.hasAttribute("inert") || e.display === "none" || e.visibility === "hidden") return !1;
			}
			return !0;
		}), i = r.indexOf(t), a = r[i === -1 ? n ? r.length - 1 : 0 : (i + (n ? -1 : 1) + r.length) % r.length] ?? t;
		_(), a instanceof HTMLElement && a.focus();
	}
	function k(e) {
		(e.querySelector("ul input:not([disabled]), ul select:not([disabled]), ul textarea:not([disabled]), ul button:not([disabled])") ?? e).focus();
	}
	function se(e, t) {
		if (e.type === "divider") return M`<li class="menu-divider" aria-hidden="true"></li>`;
		if (e.type === "header") return M`<li class="menu-header">${e.label || "-"}</li>`;
		if (e.type !== void 0) throw TypeError(`Menu item type "${e.type}" requires command mode.`);
		let n = !!e.submenu, r = !n && !e.callback && !e.customContent, i = n ? M`<button
                  type="button"
                  class=${e.customContent ? "settings-submenu-button" : "submenu-item"}
                  data-control-key=${e.key ? `${e.key}:settings` : A}
                  aria-label=${e.customContent ? `Settings for ${e.label}` : A}
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  ?disabled=${e.disabled}
                  @click=${(n) => {
			e.disabled || O(e, n.currentTarget, t + 1, !0);
		}}
              >
                  ${e.customContent ? A : e.label}
              </button>` : A;
		return M`<li
            class=${n ? "control-submenu-row" : A}
            @mouseenter=${n && !e.disabled ? (n) => {
			let r = n.currentTarget.querySelector("button[aria-haspopup='dialog']");
			h(() => {
				O(e, r, t + 1, !1);
			});
		} : A}
            @mouseleave=${n ? () => h(() => {
			a[t + 1]?.contains(document.activeElement) || w(t + 1);
		}) : A}
        >
            ${e.customContent ? e.customContent : e.callback ? M`<button
                            type="button"
                            class="choice-item"
                            data-control-key=${e.key ?? A}
                            ?disabled=${e.disabled}
                            @click=${() => {
			e.disabled || (_(void 0, !0), e.callback());
		}}
                        >
                            ${e.icon ? M`<span
                                          class="menu-item-icon"
                                          aria-hidden="true"
                                          >${Fi(e.icon)}</span
                                      >` : A}
                            ${e.label}
                        </button>` : r ? M`<span class="disabled-item"
                              >${e.label || "-"}</span
                          >` : A}
            ${i}
        </li>`;
	}
	function ce(e, t) {
		return M`<ul>
            ${e.map((e) => se(e, t))}
        </ul>`;
	}
	function le(e, t, n, r, i, o) {
		w(n);
		let s = document.createElement("div");
		return s.className = "gs-context-menu gs-controls-popup", s.id = `gs-controls-popup-${++Eg}`, s.setAttribute("role", "dialog"), s.setAttribute("aria-label", r), s.tabIndex = -1, s.addEventListener("keydown", (e) => ue(e, n)), Ge(ce(e, n), s), te(s, t, n, i), a[n] = s, o && k(s), s;
	}
	function ue(e, t) {
		if (e.key === "Escape") {
			if (e.preventDefault(), e.stopPropagation(), t > 0) {
				let e = o[t];
				w(t), e.focus();
			} else _(void 0, !0);
		} else if (e.key === "Tab") {
			let t = Array.from(i.querySelectorAll(".gs-controls-popup button:not([disabled]), .gs-controls-popup input:not([disabled]), .gs-controls-popup select:not([disabled]), .gs-controls-popup textarea:not([disabled])")), n = /* @__PURE__ */ new Map();
			for (let e of t) e instanceof HTMLInputElement && e.type === "radio" && e.name && (e.checked || !n.has(e.name)) && n.set(e.name, e);
			let r = t.filter((e) => !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name || n.get(e.name) === e), a = r.indexOf(document.activeElement);
			(a === -1 || e.shiftKey && a === 0 || !e.shiftKey && a === r.length - 1) && oe(e);
		}
	}
	function de(e, t, n) {
		n ??= "bottom-start";
		let i = e.mode ?? "controls";
		if (r && (C !== t || d !== i) && _(), C = t, r) {
			if (clearTimeout(f), u = e.interactionBoundary ?? null, e.label && a[0].setAttribute("aria-label", e.label), i === "command") {
				let t = a[0].contains(document.activeElement), n = a.slice(1).some((e) => e.contains(document.activeElement)), r = t ? document.activeElement : null, i = r?.getAttribute("data-menu-key"), o = r ? T(r) : void 0;
				w(1), Ge(e.items.map((e) => re(e, 0)), a[0]);
				let s = ne(a[0]).find((e) => i == null ? o !== void 0 && T(e) === o : e.getAttribute("data-menu-key") === i);
				(t || n) && (s instanceof HTMLElement ? s.focus() : E(a[0], e.initialFocus));
			} else {
				let t = document.activeElement instanceof HTMLElement ? document.activeElement.dataset.controlKey : void 0, n = a[0];
				if (w(1), Ge(ce(e.items, 0), n), t) {
					let e = Array.from(n.querySelectorAll("[data-control-key]")).find((e) => e.dataset.controlKey === t);
					e instanceof HTMLElement && !e.matches(":disabled") ? e.focus() : k(n);
				}
			}
		} else {
			d = i, u = e.interactionBoundary ?? null, c = t instanceof HTMLElement ? t : document.activeElement instanceof HTMLElement ? document.activeElement : null;
			try {
				ee(), t instanceof HTMLElement && (l = t, l.setAttribute("aria-haspopup", i === "command" ? "menu" : "dialog"), l.setAttribute("aria-expanded", "true"));
				let r = i === "command" ? D(e.items, t, 0, e.label ?? l?.getAttribute("aria-label") ?? l?.getAttribute("title") ?? l?.textContent?.trim() ?? "Context menu", n, e.initialFocus ?? "first") : le(e.items, t, 0, e.label ?? "Settings", n, !0);
				l?.getRootNode() === r.getRootNode() && l.setAttribute("aria-controls", r.id);
			} catch (e) {
				throw _(void 0, !0), e;
			}
		}
	}
	function fe(e, t) {
		de({
			...e,
			mode: "command",
			label: e.label ?? "Context menu"
		}, Og(t), "right-start"), t.preventDefault();
	}
	return {
		contextMenu: fe,
		dropdownMenu: de,
		isContextMenuOpen: g,
		isDropdownOpenFor: x,
		dismissDropdownMenu: S
	};
}
function Og(e) {
	return { getBoundingClientRect() {
		return {
			width: 0,
			height: 0,
			x: e.clientX,
			y: e.clientY,
			top: e.clientY,
			left: e.clientX,
			right: e.clientX,
			bottom: e.clientY,
			toJSON: void 0
		};
	} };
}
//#endregion
//#region ../app/src/utils/ui/contextMenu.js
var { contextMenu: kg, dropdownMenu: Ag, isContextMenuOpen: jg, isDropdownOpenFor: Mg, dismissDropdownMenu: Ng } = Dg({ onOpen() {
	let { classList: e } = document.body, t = [ve, ct].filter((t) => !e.contains(t));
	return e.add(...t), () => e.remove(...t);
} }), Pg = "SAMPLE_ATTRIBUTE", Fg = 20;
function Ig(e, t, n, r) {
	let i = Vp.actions, a = t.attribute, o = r.sampleHierarchy, s = t?.type ?? "identifier", c = [];
	e && c.push({
		label: e,
		type: "header"
	});
	let l = (e, t, n, i) => {
		let a = r.provenance.getActionInfo(e);
		return {
			label: i ?? a.title,
			icon: a.icon,
			callback: t ? void 0 : n ?? (() => r.dispatchAttributeAction(e))
		};
	};
	return c.push({
		icon: Qr,
		label: "Sort",
		submenu: [l(i.sortBy({
			attribute: a,
			order: "ascending"
		}), !1, void 0, "Ascending"), l(i.sortBy({
			attribute: a,
			order: "descending"
		}), !1, void 0, "Descending")]
	}), c.push({
		icon: P,
		label: "Filter",
		submenu: (() => {
			let e = [];
			if (s === "quantitative") {
				let r = Number(n);
				if (Jg(n) && Number.isFinite(r)) {
					for (let { operator: o, label: s } of Lg) e.push(l(i.filterByQuantitative({
						attribute: a,
						operator: o,
						operand: r
					}), !1, void 0, M`${Dm(t)}
                            ${s} ${n}`));
					e.push(Tg);
				}
			} else Jg(n) && e.push(l(i.filterByNominal({
				attribute: a,
				values: [n]
			}), !1, void 0, M`Retain <strong>${n}</strong>`), l(i.filterByNominal({
				attribute: a,
				remove: !0,
				values: [n]
			}), !1, void 0, M`Remove <strong>${n}</strong>`), Tg);
			if (e.push(l(i.removeUndefined({ attribute: a }), !1, void 0, "Remove missing values")), s != "quantitative" && s != "identifier") {
				let n = Rg(t, r);
				n.length && e.push({
					icon: P,
					label: "Retain values based on another attribute",
					submenu: n
				});
			}
			return e.push({
				icon: P,
				label: "Advanced filter...",
				callback: () => Ca(t, r)
			}), e;
		})()
	}), c.push({
		icon: ei,
		label: "Group",
		submenu: (() => {
			let e = [];
			return s == "quantitative" ? e.push(l(i.groupToQuartiles({ attribute: a }), !1, void 0, "By quartiles"), {
				icon: ei,
				label: "By thresholds...",
				callback: () => vm(t, r)
			}) : (s != "identifier" && e.push(l(i.groupByNominal({ attribute: a }), !1, void 0, M`By ${Dm(t)}`)), e.push({
				icon: ei,
				label: "By custom categories...",
				callback: () => Lm(t, r)
			})), e;
		})()
	}), s != "quantitative" && s != "identifier" && c.push({
		icon: yi,
		label: "Retain",
		submenu: [
			{
				label: "By current order",
				type: "header"
			},
			l(i.retainFirstOfEach({ attribute: a }), !1, void 0, M`First sample for each
                        ${Dm(t)}`),
			l(i.retainFirstNCategories({
				attribute: a,
				n: void 0
			}), !1, () => bm(t, r), M`First
                            <strong>n</strong> ${Dm(t)}
                            values...`),
			Tg,
			l(i.retainMatched({ attribute: a }), !o.groupMetadata.length, void 0, "Values present in all groups")
		]
	}), c;
}
var Lg = [
	{
		operator: "lt",
		label: "<"
	},
	{
		operator: "lte",
		label: "≤"
	},
	{
		operator: "eq",
		label: "="
	},
	{
		operator: "gte",
		label: "≥"
	},
	{
		operator: "gt",
		label: ">"
	}
];
function Rg(e, t) {
	let n = e.attribute;
	if (n.type !== Pg || typeof n.specifier != "string") return [];
	let r = (t.metadataView?.getVisibleAttributeNames() ?? t.sampleHierarchy.sampleMetadata.attributeNames).filter((e) => e !== n.specifier).map((e) => {
		let n = t.compositeAttributeInfoSource.getAttributeInfo({
			type: Pg,
			specifier: e
		});
		if (Kg(n)) return n;
	}).filter((e) => e);
	return [{
		label: M`Select
            ${Dm(e)} using...`,
		type: "header"
	}, ...zg(e, r, t)];
}
function zg(e, t, n) {
	let r = new Map(t.map((e) => [e.name, e])), i = Wn(t.map((e) => e.name), "/");
	return Array.from(i.children.values()).map((t) => Bg(e, r, t, n));
}
function Bg(e, t, n, r) {
	if (n.children.size > 0) return {
		label: n.part,
		submenu: () => Array.from(n.children.values()).map((n) => Bg(e, t, n, r))
	};
	let i = t.get(n.path);
	if (!i) throw Error("No attribute info for menu leaf: " + n.path);
	return {
		icon: Gg(i),
		label: n.part,
		submenu: () => Vg(e, i, r)
	};
}
function Vg(e, t, n) {
	return [{
		label: M`Retain
            ${Dm(e)} values where any
            sample has ${Dm(t)}
            matching:`,
		type: "header"
	}, ...Hg(e, t, n)];
}
function Hg(e, t, n) {
	if (t.type === "quantitative") {
		let r = Ug(t).map(({ label: t, condition: r }) => Wg(e, n, t, r));
		return r.push({
			label: "Choose custom threshold...",
			callback: () => Sm(e, t, n)
		}), r;
	}
	{
		let { values: r, availableCount: i, unavailableCount: a } = qg(t, n), o = r.map((r) => Wg(e, n, "= " + String(r), {
			attribute: t.attribute,
			operator: "in",
			values: [r]
		}));
		return a > 0 && o.push({
			label: `${a} unavailable omitted`,
			type: "header"
		}), i > r.length && o.push({
			label: `${r.length} of ${i} shown`,
			type: "header"
		}), o.push({
			label: "Choose custom values...",
			callback: () => Sm(e, t, n)
		}), o;
	}
}
function Ug(e) {
	let t = e.attribute;
	return [
		{
			label: "= 0",
			condition: {
				attribute: t,
				operator: "eq",
				operand: 0
			}
		},
		{
			label: "> 0",
			condition: {
				attribute: t,
				operator: "gt",
				operand: 0
			}
		},
		{
			label: ">= 1",
			condition: {
				attribute: t,
				operator: "gte",
				operand: 1
			}
		}
	];
}
function Wg(e, t, n, r) {
	return {
		label: n,
		callback: () => t.dispatchAttributeAction(t.actions.retainCategoriesByAttribute({
			attribute: e.attribute,
			condition: r
		}))
	};
}
function Gg(e) {
	return e.type === "quantitative" ? Ei : bi;
}
function Kg(e) {
	return e.type === "quantitative" || e.type === "nominal" || e.type === "ordinal";
}
function qg(e, t) {
	let n = new Set(ba(e, t.leafSamples, t.sampleHierarchy)), r = e.scale?.domain?.();
	if (Array.isArray(r)) {
		let e = r.filter((e) => n.has(e));
		return {
			values: e.slice(0, Fg),
			availableCount: e.length,
			unavailableCount: r.length - e.length
		};
	}
	let i = Array.from(n);
	return {
		values: i.slice(0, Fg),
		availableCount: i.length,
		unavailableCount: 0
	};
}
function Jg(e) {
	return e != null && e !== "" && !(typeof e == "number" && isNaN(e));
}
//#endregion
//#region ../app/src/charts/chartDialogUtils.js
async function Yg(e, t, n, r = ".chart-container") {
	if (!t) throw Error("Chart is not ready for export.");
	let i = e.querySelector(r);
	if (!i) throw Error("Cannot find chart container.");
	let { blob: a } = await t.imageExport.raster({
		logicalWidth: i.clientWidth,
		logicalHeight: i.clientHeight,
		pixelRatio: 3,
		background: "white"
	}), o = URL.createObjectURL(a), s = document.createElement("a");
	s.href = o, s.download = n, document.body.appendChild(s);
	try {
		s.click();
	} finally {
		s.remove(), URL.revokeObjectURL(o);
	}
}
async function Xg(e, t) {
	let n = t.namedData.length > 0 ? {
		...t.spec,
		datasets: {
			...t.spec.datasets,
			...Object.fromEntries(t.namedData.map((e) => [e.name, e.rows]))
		}
	} : t.spec;
	return $e(e, n);
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/formController.js
var Zg = class {
	constructor(e) {
		this._host = e, this._fields = /* @__PURE__ */ new Map(), this._errors = /* @__PURE__ */ new Map(), e.addController(this);
	}
	hostConnected() {}
	hostDisconnected() {}
	defineField(e, t) {
		if (this._fields.has(e)) throw Error("Field already defined: " + e);
		this._fields.set(e, t);
	}
	getValue(e) {
		let t = this.#e(e);
		return this._host[t.valueKey];
	}
	setValue(e, t) {
		let n = this.#e(e);
		this._host[n.valueKey] = t;
	}
	validateField(e) {
		return this.#e(e).validate(this.getValue(e));
	}
	error(e) {
		return this._errors.get(e) || null;
	}
	revalidate(e) {
		let t = this.validateField(e);
		this.#t(e, t);
	}
	getAffectedFields(e) {
		let t = this.#e(e);
		return t.affects ? t.affects : [];
	}
	validateAll() {
		let e = /* @__PURE__ */ new Map();
		for (let t of this._fields.keys()) {
			let n = this.validateField(t);
			n && e.set(t, n);
		}
		return this._errors = e, this._host.requestUpdate(), e.size > 0;
	}
	hasErrors() {
		for (let e of this._fields.keys()) if (this.validateField(e)) return !0;
		return !1;
	}
	reset() {
		this._errors = /* @__PURE__ */ new Map(), this._host.requestUpdate();
	}
	feedback(e) {
		let t = this.error(e);
		return t ? M`<div class="invalid-feedback">${t}</div>` : A;
	}
	#e(e) {
		let t = this._fields.get(e);
		if (t) return t;
		throw Error("Unknown field: " + e);
	}
	#t(e, t) {
		let n = new Map(this._errors);
		t ? n.set(e, t) : n.delete(e), this._errors = n, this._host.requestUpdate();
	}
}, Qg = je(class extends he {
	constructor(e) {
		if (super(e), e.type !== ye.ELEMENT) throw Error("formField must be used on an element part.");
		this._abortController = null;
	}
	render(e, t, n) {
		return A;
	}
	update(e, t) {
		let [n, r, i] = t, a = i?.validateOnInput === "always" ? "always" : "onError", o = e.element;
		if (!(o instanceof HTMLInputElement || o instanceof HTMLTextAreaElement || o instanceof HTMLSelectElement)) throw Error("formField requires an input, textarea, or select element.");
		let s = n.getValue(r);
		o.value !== s && (o.value = s);
		let c = () => {
			n.error(r) ? (o.classList.add("is-invalid"), o.setAttribute("aria-invalid", "true")) : (o.classList.remove("is-invalid"), o.setAttribute("aria-invalid", "false"));
		};
		return this._abortController && this._abortController.abort(), this._abortController = new AbortController(), o.addEventListener("input", (e) => {
			let t = e.currentTarget;
			n.setValue(r, t.value), (a === "always" || n.error(r)) && n.revalidate(r);
			for (let e of n.getAffectedFields(r)) n.error(e) && n.revalidate(e);
			c();
		}, { signal: this._abortController.signal }), o.addEventListener("blur", () => {
			n.revalidate(r);
			for (let e of n.getAffectedFields(r)) n.revalidate(e);
			c();
		}, { signal: this._abortController.signal }), c(), A;
	}
});
//#endregion
//#region ../app/src/components/dialogs/enterBookmarkDialog.js
function $g(e) {
	if (e != null) {
		let t = String(e).trim();
		if (t.length) return t;
	}
}
var e_ = class extends F {
	static properties = {
		...super.properties,
		bookmarkDatabase: {},
		bookmark: {},
		mode: { type: String },
		originalName: {},
		bookmarkName: { state: !0 },
		bookmarkNotes: { state: !0 }
	};
	static styles = [...super.styles, j`
            dialog {
                width: 500px;
            }
        `];
	constructor() {
		super(), this.bookmarkDatabase = null, this.bookmark = null, this.mode = "add", this.originalName = void 0, this.bookmarkName = "", this.bookmarkNotes = "", this.dialogTitle = "", this._form = new Zg(this), this._form.defineField("name", {
			valueKey: "bookmarkName",
			validate: () => this.#t()
		}), this._form.defineField("notes", {
			valueKey: "bookmarkNotes",
			validate: () => null
		});
	}
	willUpdate(e) {
		e.has("mode") && (this.dialogTitle = {
			add: "Add bookmark",
			edit: "Edit bookmark",
			share: "Share the current view state as a bookmark"
		}[this.mode] ?? "Bookmark");
	}
	renderBody() {
		let e = this.mode;
		return M`
            ${e == "edit" ? M`<div class="gs-alert warning">
                      ${H(Gr).node[0]} The current
                      visualization state will be updated to the bookmark you
                      are editing.
                  </div>` : void 0}
            ${e == "share" ? M`<div class="gs-alert info">
                      ${H(li).node[0]}<span
                          >You can add an optional title and notes, which will
                          be shown to the recipient when the bookmark link is
                          opened.</span
                      >
                  </div>` : void 0}

            <div class="gs-form-group">
                <label for="bookmark-title">Title</label>
                <input
                    autofocus
                    id="bookmark-title"
                    type="text"
                    ${Qg(this._form, "name")}
                    .placeholder=${e == "share" ? "Add an optional title" : ""}
                />
                ${this._form.feedback("name")}
            </div>

            <div class="gs-form-group">
                <label for="bookmark-notes">Notes (optional)</label>
                <textarea
                    id="bookmark-notes"
                    rows="4"
                    ${Qg(this._form, "notes")}
                    .placeholder=${e == "share" ? "... and notes" : ""}
                ></textarea>
                <small
                    >Notes will be shown when the bookmark is loaded. You can
                    use
                    <a
                        href="https://www.markdownguide.org/basic-syntax/"
                        target="_blank"
                        rel="noopener"
                        >markdown</a
                    >
                    for formatting.</small
                >
            </div>
        `;
	}
	renderButtons() {
		let e = this._form.hasErrors();
		return [this.makeCloseButton("Cancel"), this.mode == "share" ? this.makeButton("Make a link", () => this.#e(), {
			iconDef: ji,
			disabled: e,
			isPrimary: !0
		}) : this.makeButton("Save", () => this.#e(), {
			disabled: e,
			isPrimary: !0
		})];
	}
	async #e() {
		let e = this.bookmark, t = this.mode;
		if (this._form.validateAll()) return !0;
		if (!e) throw Error("Bookmark data is missing.");
		e.name = $g(this.bookmarkName), e.notes = $g(this.bookmarkNotes);
		let n = !0;
		try {
			this.bookmarkDatabase && !(t && e.name == this.originalName) && await this.bookmarkDatabase.get(e.name) && (n = await I(M`A bookmark with the name
                        <em>${e.name}</em> already exists. It will be
                        overwritten.`, {
				title: "Bookmark already exists",
				confirm: !0,
				type: "warning"
			}));
		} catch (e) {
			console.warn(e);
		}
		if (n) this.finish({ ok: !0 });
		else return !0;
	}
	#t() {
		return this.mode == "share" ? null : this.bookmarkName.trim().length === 0 ? "Name is required." : null;
	}
};
customElements.define("gs-enter-bookmark-dialog", e_);
function t_(e, t, n) {
	return _a("gs-enter-bookmark-dialog", (r) => {
		r.bookmarkDatabase = e, r.bookmark = t, r.mode = n, r.originalName = t.name, r.bookmarkName = t.name ?? "", r.bookmarkNotes = t.notes ?? "", r._form.reset();
	});
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/tabs.js
var n_ = class extends N {
	static properties = {
		label: { type: String },
		tabs: { attribute: !1 },
		value: { type: String }
	};
	static styles = j`
        :host {
            display: block;
            --tab-border: var(--gs-control-border, #ced4da);
        }

        :host([hidden]) {
            display: none;
        }

        [role="tablist"] {
            display: flex;
            margin-block-end: var(--gs-basic-spacing, 10px);

            &::after {
                content: "";
                flex: 1;
                border-block-end: 1px solid
                    var(--gs-divider-color, var(--tab-border));
            }
        }

        [role="tab"] {
            padding: 0.6em var(--gs-basic-spacing, 10px);
            border: 1px solid transparent;
            border-block-end-color: var(--gs-divider-color, var(--tab-border));
            border-radius: var(--gs-control-radius, 5px)
                var(--gs-control-radius, 5px) 0 0;
            background: var(--gs-control-background, transparent);
            color: var(--gs-control-text, inherit);
            font: inherit;
            cursor: pointer;

            &:hover {
                background: var(
                    --gs-hover-background,
                    var(--gs-control-background, #f0f2f4)
                );
            }

            &[aria-selected="true"] {
                border-color: var(--tab-border);
                border-block-end-color: transparent;
                background: var(
                    --gs-selected-background,
                    var(--gs-control-background, transparent)
                );
                font-weight: 600;
            }

            &:focus-visible {
                z-index: 1;
            }
        }

        [role]:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: 2px;
        }

        @media (forced-colors: active) {
            [role="tab"][aria-selected="true"] {
                border-color: Highlight;
            }
        }
    `;
	constructor() {
		super(), this.label = "Tabs", this.tabs = [], this.value = "";
	}
	willUpdate() {
		this.tabs.length && !this.tabs.some((e) => e.value === this.value) && (this.value = this.tabs[0].value);
	}
	#e(e) {
		let t = this.tabs[e].value;
		this.renderRoot.querySelector("#tab-" + e).focus(), t !== this.value && (this.value = t, this.dispatchEvent(new r_(t)));
	}
	#t(e, t) {
		if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
		let n = this.tabs.length, r;
		switch (e.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				let i = getComputedStyle(this).direction === "rtl";
				r = (t + (e.key === "ArrowRight" === i ? -1 : 1) + n) % n;
				break;
			}
			case "Home":
				r = 0;
				break;
			case "End":
				r = n - 1;
				break;
			default: return;
		}
		e.preventDefault(), this.#e(r);
	}
	render() {
		return M`
            <div part="tablist" role="tablist" aria-label=${this.label}>
                ${Xi(this.tabs, (e) => e.value, ({ value: e, label: t }, n) => M`
                        <button
                            type="button"
                            part="tab"
                            role="tab"
                            id=${"tab-" + n}
                            aria-controls=${"panel-" + n}
                            aria-selected=${String(this.value === e)}
                            tabindex=${this.value === e ? 0 : -1}
                            @click=${() => this.#e(n)}
                            @keydown=${(e) => this.#t(e, n)}
                        >
                            ${t}
                        </button>
                    `)}
            </div>
            ${Xi(this.tabs, (e) => e.value, ({ value: e }, t) => M`
                    <div
                        part="panel"
                        role="tabpanel"
                        id=${"panel-" + t}
                        aria-labelledby=${"tab-" + t}
                        tabindex="0"
                        ?hidden=${this.value !== e}
                    >
                        <slot name=${e}></slot>
                    </div>
                `)}
        `;
	}
}, r_ = class extends Event {
	constructor(e) {
		super("gs-tab-change", {
			bubbles: !0,
			composed: !0
		}), this.value = e;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/tabs.js
customElements.define("gs-tabs", n_);
//#endregion
//#region ../../node_modules/lz-string/libs/lz-string.js
var i_ = /* @__PURE__ */ S(((e, t) => {
	var n = (function() {
		var e = String.fromCharCode, t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", r = {};
		function i(e, t) {
			if (!r[e]) {
				r[e] = {};
				for (var n = 0; n < e.length; n++) r[e][e.charAt(n)] = n;
			}
			return r[e][t];
		}
		var a = {
			compressToBase64: function(e) {
				if (e == null) return "";
				var n = a._compress(e, 6, function(e) {
					return t.charAt(e);
				});
				switch (n.length % 4) {
					default:
					case 0: return n;
					case 1: return n + "===";
					case 2: return n + "==";
					case 3: return n + "=";
				}
			},
			decompressFromBase64: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 32, function(n) {
					return i(t, e.charAt(n));
				});
			},
			compressToUTF16: function(t) {
				return t == null ? "" : a._compress(t, 15, function(t) {
					return e(t + 32);
				}) + " ";
			},
			decompressFromUTF16: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 16384, function(t) {
					return e.charCodeAt(t) - 32;
				});
			},
			compressToUint8Array: function(e) {
				for (var t = a.compress(e), n = new Uint8Array(t.length * 2), r = 0, i = t.length; r < i; r++) {
					var o = t.charCodeAt(r);
					n[r * 2] = o >>> 8, n[r * 2 + 1] = o % 256;
				}
				return n;
			},
			decompressFromUint8Array: function(t) {
				if (t == null) return a.decompress(t);
				for (var n = Array(t.length / 2), r = 0, i = n.length; r < i; r++) n[r] = t[r * 2] * 256 + t[r * 2 + 1];
				var o = [];
				return n.forEach(function(t) {
					o.push(e(t));
				}), a.decompress(o.join(""));
			},
			compressToEncodedURIComponent: function(e) {
				return e == null ? "" : a._compress(e, 6, function(e) {
					return n.charAt(e);
				});
			},
			decompressFromEncodedURIComponent: function(e) {
				return e == null ? "" : e == "" ? null : (e = e.replace(/ /g, "+"), a._decompress(e.length, 32, function(t) {
					return i(n, e.charAt(t));
				}));
			},
			compress: function(t) {
				return a._compress(t, 16, function(t) {
					return e(t);
				});
			},
			_compress: function(e, t, n) {
				if (e == null) return "";
				for (var r, i, a = {}, o = {}, s = "", c = "", l = "", u = 2, d = 3, f = 2, p = [], m = 0, h = 0, g = 0; g < e.length; g += 1) if (s = e.charAt(g), Object.prototype.hasOwnProperty.call(a, s) || (a[s] = d++, o[s] = !0), c = l + s, Object.prototype.hasOwnProperty.call(a, c)) l = c;
				else {
					if (Object.prototype.hasOwnProperty.call(o, l)) {
						if (l.charCodeAt(0) < 256) {
							for (r = 0; r < f; r++) m <<= 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++;
							for (i = l.charCodeAt(0), r = 0; r < 8; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						} else {
							for (i = 1, r = 0; r < f; r++) m = m << 1 | i, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i = 0;
							for (i = l.charCodeAt(0), r = 0; r < 16; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						}
						u--, u == 0 && (u = 2 ** f, f++), delete o[l];
					} else for (i = a[l], r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
					u--, u == 0 && (u = 2 ** f, f++), a[c] = d++, l = String(s);
				}
				if (l !== "") {
					if (Object.prototype.hasOwnProperty.call(o, l)) {
						if (l.charCodeAt(0) < 256) {
							for (r = 0; r < f; r++) m <<= 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++;
							for (i = l.charCodeAt(0), r = 0; r < 8; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						} else {
							for (i = 1, r = 0; r < f; r++) m = m << 1 | i, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i = 0;
							for (i = l.charCodeAt(0), r = 0; r < 16; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						}
						u--, u == 0 && (u = 2 ** f, f++), delete o[l];
					} else for (i = a[l], r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
					u--, u == 0 && (u = 2 ** f, f++);
				}
				for (i = 2, r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
				for (;;) {
					if (m <<= 1, h == t - 1) {
						p.push(n(m));
						break;
					}
					h++;
				}
				return p.join("");
			},
			decompress: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 32768, function(t) {
					return e.charCodeAt(t);
				});
			},
			_decompress: function(t, n, r) {
				var i = [], a = 4, o = 4, s = 3, c = "", l = [], u, d, f, p, m, h, g, _ = {
					val: r(0),
					position: n,
					index: 1
				};
				for (u = 0; u < 3; u += 1) i[u] = u;
				for (f = 0, m = 4, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
				switch (f) {
					case 0:
						for (f = 0, m = 256, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
						g = e(f);
						break;
					case 1:
						for (f = 0, m = 2 ** 16, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
						g = e(f);
						break;
					case 2: return "";
				}
				for (i[3] = g, d = g, l.push(g);;) {
					if (_.index > t) return "";
					for (f = 0, m = 2 ** s, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
					switch (g = f) {
						case 0:
							for (f = 0, m = 256, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
							i[o++] = e(f), g = o - 1, a--;
							break;
						case 1:
							for (f = 0, m = 2 ** 16, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
							i[o++] = e(f), g = o - 1, a--;
							break;
						case 2: return l.join("");
					}
					if (a == 0 && (a = 2 ** s, s++), i[g]) c = i[g];
					else if (g === o) c = d + d.charAt(0);
					else return null;
					l.push(c), i[o++] = d + c.charAt(0), a--, d = c, a == 0 && (a = 2 ** s, s++);
				}
			}
		};
		return a;
	})();
	typeof define == "function" && define.amd ? define(function() {
		return n;
	}) : t !== void 0 && t != null ? t.exports = n : typeof angular < "u" && angular != null && angular.module("LZString", []).factory("LZString", function() {
		return n;
	});
})), a_ = /* @__PURE__ */ S(((e, t) => {
	t.exports = {};
})), o_ = i_();
function s_() {
	return typeof process < "u" ? new (a_()).TextEncoder() : new TextEncoder();
}
var c_;
function l_() {
	let e, t = [];
	for (let n = 0; n < 256; n++) {
		e = n;
		for (let t = 0; t < 8; t++) e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
		t[n] = e;
	}
	return t;
}
function u_(e) {
	c_ ??= l_();
	let t = -1, n = s_().encode(e);
	for (let e = 0; e < n.length; e++) t = t >>> 8 ^ c_[(t ^ n[e]) & 255];
	return (t ^ -1) >>> 0;
}
function d_(e) {
	return ("00000000" + u_(e).toString(16)).slice(-8);
}
//#endregion
//#region ../app/src/utils/urlHash.js
function f_(e) {
	let t = (0, o_.compressToEncodedURIComponent)(JSON.stringify(e));
	return "#" + t + d_(t);
}
function p_(e) {
	if (!e || e.length < 10) throw Error("The state string in the URL is too short.");
	let t = e.slice(1, -8), n = e.slice(-8);
	if (d_(t) !== n) throw Error("The state string in the URL is corrupted.");
	return JSON.parse((0, o_.decompressFromEncodedURIComponent)(t));
}
//#endregion
//#region ../app/src/components/dialogs/shareBookmarkDialog.js
var m_ = [{
	value: "url",
	label: "URL"
}, {
	value: "json",
	label: "JSON"
}], h_ = class extends F {
	static properties = {
		...super.properties,
		bookmark: {},
		global: { type: Boolean }
	};
	static styles = [...super.styles, j`
            .copy-url {
                position: relative;

                button {
                    --color: rgb(66, 127, 240);
                    position: absolute;

                    --pad: 0.4em;
                    right: var(--pad);
                    top: var(--pad);
                    bottom: var(--pad);

                    box-shadow: 0 0 var(--pad) * 0.5 var(--pad) * 0.5 white;
                    border: 1px solid var(--color);
                    border-radius: 3px;
                    color: var(--color);
                    background-color: white;

                    &:hover {
                        color: white;
                        background-color: var(--color);
                    }
                }
            }
        `];
	constructor() {
		super(), this.bookmark = null, this.global = !1, this.dialogTitle = "Share Bookmark";
	}
	renderBody() {
		let e = this.bookmark ?? { name: "" }, t = JSON.stringify(e, void 0, 2), n = window.location, r = n.origin + n.pathname + n.search + (this.global ? "#bookmark:" + e.name.replaceAll(" ", "-") : f_(e));
		return M`
            <gs-tabs
                label="Bookmark format"
                .tabs=${m_}
                style="width: 600px; max-width: 100%"
            >
                <div slot="url" class="gs-form-group">
                    <label for="bookmark-url">Here's a link for you:</label>
                    <div class="copy-url">
                        <input id="bookmark-url" type="text" .value=${r} />
                        <button type="button" @click=${async () => {
			try {
				await navigator.clipboard.writeText(r), this.finish({ ok: !0 }), this.triggerClose();
			} catch {}
		}}>
                            Copy
                        </button>
                    </div>
                    <small>
                        The bookmark URL contains all the bookmarked data,
                        including the possible notes, which will be shown when
                        the link is opened.
                    </small>
                </div>
                <div slot="json" class="gs-form-group">
                    <textarea
                        id="bookmark-json"
                        aria-label="Bookmark JSON"
                        style="height: 250px"
                    >
${t}</textarea>
                    <small>
                        The JSON-formatted bookmark is currently available for
                        development purposes.
                    </small>
                </div>
            </gs-tabs>
        `;
	}
};
customElements.define("gs-share-bookmark-dialog", h_);
function g_(e, t) {
	return L("gs-share-bookmark-dialog", (n) => {
		n.bookmark = e, n.global = !!t;
	});
}
//#endregion
//#region ../app/src/charts/plotBookmarkActions.js
function __(e) {
	return {
		kind: "sample_attribute_plot",
		definition: e.request
	};
}
async function v_(e, t) {
	let n = e.getLocalBookmarkDatabase();
	if (!n) return;
	let r = e.createBookmark([__(t)]);
	if (await t_(n, r, "add")) try {
		await e.saveLocalBookmark(r);
	} catch (e) {
		I(`${e}`, { title: "Cannot save the bookmark!" });
	}
}
async function y_(e, t) {
	let n = e.createBookmark([__(t)]);
	await t_(void 0, n, "share") && g_(n, !1);
}
//#endregion
//#region ../app/src/charts/plotDialog.js
var b_ = class extends F {
	static properties = {
		...super.properties,
		plot: {},
		bookmarkContext: {}
	};
	static styles = [...super.styles, j`
            .plot-shell {
                inline-size: min(70vw, 700px);
                block-size: min(60vh, 450px);
                display: flex;
            }

            .chart-container {
                flex: 1;
                min-width: 0;
                min-height: 0;
            }
        `];
	constructor() {
		super(), this.plot = null, this.bookmarkContext = void 0, this._api = null;
	}
	connectedCallback() {
		super.connectedCallback(), this.addEventListener("gs-dialog-closed", () => {
			this._api?.finalize(), this._api = null;
		}, { once: !0 });
	}
	firstUpdated() {
		super.firstUpdated?.(), this.#e();
	}
	renderBody() {
		return this.plot ? M`<div class="plot-shell">
            <div class="chart-container"></div>
        </div>` : M``;
	}
	renderButtons() {
		return this.plot ? [
			this.makeButton("Add bookmark", () => (this.#t(), !0), {
				iconDef: qr,
				disabled: !this.bookmarkContext?.getLocalBookmarkDatabase()
			}),
			this.makeButton("Share", () => (this.#n(), !0), {
				iconDef: ji,
				disabled: !this.bookmarkContext
			}),
			this.makeButton("Save PNG", async () => (await Yg(this.renderRoot, this._api, this.plot.filename), !0), { iconDef: hi }),
			this.makeCloseButton()
		] : [this.makeCloseButton()];
	}
	async #e() {
		if (!this.plot) throw Error("Plot dialog requires a plot.");
		let e = this.renderRoot.querySelector(".chart-container");
		if (!e) throw Error("Cannot find chart container.");
		this._api = await Xg(e, this.plot);
	}
	async #t() {
		this.bookmarkContext && this.plot && await v_(this.bookmarkContext, this.plot);
	}
	async #n() {
		this.bookmarkContext && this.plot && await y_(this.bookmarkContext, this.plot);
	}
};
customElements.define("gs-sample-attribute-plot-dialog", b_);
function x_(e, t = {}) {
	return L("gs-sample-attribute-plot-dialog", (n) => {
		let r = n;
		r.plot = e, r.bookmarkContext = t.bookmarkContext, r.dialogTitle = e.title;
	});
}
//#endregion
//#region ../app/src/charts/boxplotChart.js
var S_ = Object.freeze({
	statsName: "boxplot_stats",
	outliersName: "boxplot_outliers",
	groupField: "group",
	valueField: "value",
	sampleField: "sample",
	groupType: "nominal",
	bandPadding: .3,
	groupTitle: void 0,
	valueTitle: void 0,
	width: void 0,
	height: void 0,
	embedOptions: void 0,
	coef: void 0,
	dropNaN: void 0
});
function C_(e = {}) {
	let t = {
		...S_,
		...e
	};
	return t.groupTitle === void 0 && (t.groupTitle = t.groupField), t.valueTitle === void 0 && (t.valueTitle = t.valueField), t;
}
function w_(e) {
	let t = e.groupField, n = e.valueField, r = e.valueTitle, i = {
		data: { name: e.statsName },
		encoding: { x: {
			field: t,
			type: e.groupType,
			scale: { padding: e.bandPadding },
			title: e.groupTitle
		} },
		layer: []
	};
	e.width != null && (i.width = e.width), e.height != null && (i.height = e.height);
	let a = {
		name: "outliers",
		data: { name: e.outliersName },
		mark: {
			type: "point",
			filled: !1,
			size: 30,
			stroke: "black",
			opacity: .5
		},
		encoding: { y: {
			field: n,
			type: "quantitative"
		} }
	}, o = {
		name: "whiskers",
		transform: [
			{
				type: "formula",
				expr: "datum.q1",
				as: "lowerQuantile"
			},
			{
				type: "formula",
				expr: "datum.q3",
				as: "upperQuantile"
			},
			{
				type: "regexFold",
				columnRegex: ["^(.*)Quantile$", "^(.*)Whisker$"],
				asValue: ["quantile", "whisker"],
				asKey: "which"
			}
		],
		mark: {
			type: "rule",
			tooltip: null
		},
		encoding: {
			y: {
				field: "quantile",
				type: "quantitative"
			},
			y2: { field: "whisker" }
		}
	}, s = {
		name: "box",
		mark: {
			type: "rect",
			stroke: "black",
			strokeWidth: 1,
			fill: "#ccd5ae",
			tooltip: null
		},
		encoding: {
			y: {
				field: "q3",
				type: "quantitative",
				axis: { title: r }
			},
			y2: { field: "q1" }
		}
	}, c = {
		name: "median",
		mark: {
			type: "rule",
			color: "black",
			size: 2,
			strokeCap: "butt",
			tooltip: null
		},
		encoding: {
			y: {
				field: "median",
				type: "quantitative"
			},
			x: {
				field: t,
				type: e.groupType,
				band: 0,
				title: e.groupTitle,
				axis: { labelAngle: 0 }
			},
			x2: {
				field: t,
				band: 1
			}
		}
	};
	return i.layer.push(a, o, s, c), i;
}
function T_(e = {}) {
	return w_(C_(e));
}
//#endregion
//#region ../app/src/utils/templateResultToString.js
function E_(e) {
	if (typeof document < "u" && document.createElement) {
		let t = document.createElement("div");
		return Ge(e, t), O_(t.textContent ?? "");
	}
	return O_(k_(D_(e)));
}
function D_(e) {
	if (e == null) return "";
	if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return String(e);
	if (Array.isArray(e)) return e.map((e) => D_(e)).join("");
	if (typeof e == "object" && "strings" in e && "values" in e && Array.isArray(e.strings) && Array.isArray(e.values)) {
		let t = e.strings[0] ?? "";
		for (let n = 0; n < e.values.length; n++) t += D_(e.values[n]) + (e.strings[n + 1] ?? "");
		return t;
	}
	return typeof e == "object" && Symbol.iterator in e && typeof e[Symbol.iterator] == "function" ? Array.from(e, (e) => D_(e)).join("") : "";
}
function O_(e) {
	return e.replace(/\s+/g, " ").trim();
}
function k_(e) {
	return e.replace(/<[^>]*>/g, "");
}
//#endregion
//#region ../app/src/charts/chartDataUtils.js
function A_(e) {
	let t = e.attribute.specifier;
	return !t || typeof t != "object" ? {} : Qf(t) && $f(t.interval) ? {
		interval: t.interval,
		aggregation: t.aggregation
	} : {};
}
function j_(e, t) {
	let n = e[e.length - 1];
	return (e.length > 1 ? e.slice(1).map((e) => e.title || e.name) : [n.title || n.name]).join(t);
}
function M_(e) {
	let t = e[e.length - 1];
	if (!("samples" in t)) throw Error("Expected a sample group leaf node.");
	return t.samples;
}
function N_(e) {
	return e.replaceAll("\\", "\\\\").replaceAll(".", "\\.").replaceAll("[", "\\[").replaceAll("]", "\\]");
}
function P_(e, t, n = " / ") {
	return t.length === 0 ? null : t.map((t) => E_(e.getAttributeInfo(t.attribute).title)).join(n);
}
//#endregion
//#region ../app/src/charts/hierarchyBarplotData.js
var F_ = Object.freeze({
	categoryField: "category",
	groupField: "group",
	countField: "Count",
	groupLabelSeparator: " / ",
	grouped: void 0
});
function I_(e, t, n = {}) {
	if (!e.sampleData) throw Error("Sample data has not been initialized.");
	if (t.type !== "nominal" && t.type !== "ordinal") throw Error("Bar plot requires a categorical attribute.");
	let r = {
		...F_,
		grouped: e.groupMetadata.length > 0 || "groups" in e.rootGroup,
		...n
	}, i = [], a = [], o = /* @__PURE__ */ new Set(), s = [], c = [], l = A_(t), u = 0, d = 0, f = 0;
	for (let n of Kp(e)) {
		let p = j_(n, r.groupLabelSeparator), m = M_(n);
		u += m.length;
		let h = ba(t, m, e, l);
		if (h.length !== m.length) throw Error("Attribute values length does not match sample ids.");
		let g = /* @__PURE__ */ new Map(), _ = 0, v = 0;
		for (let e of h) {
			if (e == null) {
				f++, v++;
				continue;
			}
			let t = e;
			d++, _++, g.set(t, (g.get(t) ?? 0) + 1), o.has(t) || (o.add(t), a.push(t));
		}
		if (g.size !== 0) {
			c.push({
				title: p,
				sampleCount: m.length,
				nonMissingCount: _,
				missingCount: v,
				counts: g
			}), r.grouped && s.push(p);
			for (let [e, t] of g) i.push({
				[r.categoryField]: e,
				[r.countField]: t,
				...r.grouped ? { [r.groupField]: p } : {}
			});
		}
	}
	return {
		rows: i,
		categoryDomain: a,
		groupDomain: s,
		grouped: r.grouped,
		sampleCount: u,
		nonMissingCount: d,
		missingCount: f,
		groupSummaries: c
	};
}
//#endregion
//#region ../app/src/utils/statistics/boxplot.js
function L_(e, t, n = {}) {
	let { coef: r = 1.5, dropNaN: i = !0 } = n, a = [];
	for (let n of e) {
		let e = t(n), r = typeof e == "number" ? e : Number(e);
		(!i || Number.isFinite(r)) && a.push({
			obj: n,
			v: r
		});
	}
	if (a.length === 0) return {
		statistics: null,
		outliers: []
	};
	a.sort((e, t) => e.v - t.v);
	let o = a.map((e) => e.v), s = O(o, .25), c = O(o, .5), l = O(o, .75);
	if (s == null || c == null || l == null) return {
		statistics: null,
		outliers: []
	};
	let u = l - s, d = s - r * u, f = l + r * u, p = o[0], m = o[o.length - 1], h, g, _ = [];
	if (r === 0) h = p, g = m;
	else {
		let e = 0;
		for (; e < o.length && o[e] < d;) e++;
		h = o[Math.min(e, o.length - 1)];
		let t = o.length - 1;
		for (; t >= 0 && o[t] > f;) t--;
		g = o[Math.max(t, 0)];
		for (let e of a) (e.v < d || e.v > f) && _.push(e.obj);
	}
	return {
		statistics: {
			n: e.length,
			nValid: a.length,
			q1: s,
			median: c,
			q3: l,
			iqr: u,
			lowerFence: d,
			upperFence: f,
			lowerWhisker: h,
			upperWhisker: g,
			min: p,
			max: m
		},
		outliers: _
	};
}
//#endregion
//#region ../app/src/charts/hierarchyBoxplotData.js
var R_ = Object.freeze({
	groupField: "group",
	valueField: "value",
	sampleField: "sample",
	groupLabelSeparator: " / ",
	coef: void 0,
	dropNaN: void 0
});
function z_(e, t, n = {}) {
	if (!e.sampleData) throw Error("Sample data has not been initialized.");
	if (t.type !== "quantitative") throw Error("Boxplot requires a quantitative attribute.");
	let r = t.attribute.specifier;
	if (typeof r == "string" && !e.sampleMetadata.attributeNames.includes(r)) throw Error("Unknown metadata attribute: " + String(r));
	let i = {
		...R_,
		...n
	}, a = [], o = [], s = [], c = [], l = A_(t), u = 0, d = 0, f = 0;
	for (let n of Kp(e)) {
		let r = j_(n, i.groupLabelSeparator), p = M_(n);
		u += p.length;
		let m = ba(t, p, e, l);
		if (m.length !== p.length) throw Error("Attribute values length does not match sample ids.");
		let h = p.map((e, t) => ({
			[i.sampleField]: e,
			[i.valueField]: m[t]
		}));
		if (h.length === 0) continue;
		let { statistics: g, outliers: _ } = L_(h, (e) => e[i.valueField], {
			coef: i.coef,
			dropNaN: i.dropNaN
		});
		g ? (d += g.nValid, f += g.n - g.nValid, a.push({
			[i.groupField]: r,
			...g
		}), s.push(r), c.push({
			title: r,
			sampleCount: g.n,
			nonMissingCount: g.nValid,
			missingCount: g.n - g.nValid,
			min: g.min,
			q1: g.q1,
			median: g.median,
			q3: g.q3,
			max: g.max,
			iqr: g.iqr,
			outlierCount: _.length
		})) : f += h.length;
		for (let e of _) o.push({
			[i.groupField]: r,
			[i.sampleField]: e[i.sampleField],
			[i.valueField]: e[i.valueField]
		});
	}
	return {
		statsRows: a,
		outlierRows: o,
		groupDomain: s,
		sampleCount: u,
		nonMissingCount: d,
		missingCount: f,
		groupSummaries: c
	};
}
//#endregion
//#region ../app/src/charts/hierarchyScatterplotData.js
var B_ = Object.freeze({
	groupField: "group",
	xField: "x",
	yField: "y",
	sampleField: "sample",
	groupLabelSeparator: " / "
});
function V_(e, t, n, r = {}) {
	if (!e.sampleData) throw Error("Sample data has not been initialized.");
	if (t.type !== "quantitative" || n.type !== "quantitative") throw Error("Scatterplot requires quantitative attributes.");
	let i = {
		...B_,
		...r
	}, a = [], o = [], s = [], c = A_(t), l = A_(n), u = 0, d = 0;
	for (let r of Kp(e)) {
		let f = j_(r, i.groupLabelSeparator), p = M_(r);
		u += p.length;
		let m = ba(t, p, e, c), h = ba(n, p, e, l);
		if (m.length !== p.length) throw Error("X attribute values length does not match sample ids.");
		if (h.length !== p.length) throw Error("Y attribute values length does not match sample ids.");
		let g = !1, _ = 0;
		for (let e = 0; e < p.length; e += 1) {
			let t = m[e], n = h[e];
			if (t == null || n == null) {
				d++;
				continue;
			}
			let r = typeof t == "number" ? t : Number(t), o = typeof n == "number" ? n : Number(n);
			!Number.isFinite(r) || !Number.isFinite(o) ? d++ : (a.push({
				[i.sampleField]: p[e],
				[i.xField]: r,
				[i.yField]: o,
				[i.groupField]: f
			}), g = !0, _++);
		}
		g && (o.push(f), s.push({
			title: f,
			plottedPointCount: _
		}));
	}
	return {
		rows: a,
		groupDomain: o,
		sampleCount: u,
		missingPairCount: d,
		groupSummaries: s
	};
}
//#endregion
//#region ../app/src/utils/statistics/fieldSummary.js
var H_ = 15, U_ = new Intl.Collator("en", {
	numeric: !0,
	sensitivity: "base"
});
function W_(e, t, n, r = H_) {
	let i = Array.from(e.entries()).sort(K_), a = i.slice(0, r).map(([e, n]) => ({
		value: e,
		count: n,
		share: t > 0 ? n / t : 0
	})), o = i.slice(r).reduce((e, [, t]) => e + t, 0), s = e.size > r;
	return {
		nonMissingCount: t,
		missingCount: n,
		distinctCount: e.size,
		categories: a,
		truncated: s,
		...s ? {
			otherCount: o,
			otherShare: t > 0 ? o / t : 0
		} : {}
	};
}
function G_(e, t) {
	let n = Array.from(e.entries()).sort(K_)[0];
	return n ? {
		value: n[0],
		count: n[1],
		share: t > 0 ? n[1] / t : 0
	} : void 0;
}
function K_(e, t) {
	return t[1] === e[1] ? U_.compare(String(e[0]), String(t[0])) : t[1] - e[1];
}
//#endregion
//#region ../app/src/utils/colorScaleSummary.js
function q_(e) {
	let t = e;
	if (!t || typeof t.domain != "function" || typeof t.range != "function") return;
	let n = t.domain(), r = t.range();
	if (Array.isArray(n) && Array.isArray(r) && r.every((e) => typeof e == "string")) return {
		domain: n,
		range: r
	};
}
function J_(e, t, n, r) {
	let i = Y_(n, r);
	return i ? e.map((e) => {
		let n = i.get(t(e));
		return n === void 0 ? e : {
			...e,
			color: n
		};
	}) : e;
}
function Y_(e, t) {
	if (!Array.isArray(e) || !Array.isArray(t) || !t.every((e) => typeof e == "string")) return;
	let n = /* @__PURE__ */ new Map();
	return e.forEach((e, r) => {
		let i = t[r];
		typeof i == "string" && n.set(e, i);
	}), n;
}
//#endregion
//#region ../app/src/charts/hierarchySampleAttributePlots.js
var X_ = "hierarchy_barplot", Z_ = "hierarchy_boxplot_stats", Q_ = "hierarchy_boxplot_outliers", $_ = "hierarchy_scatterplot_points";
function ev(e) {
	let t = e.attributeInfoSource.getAttributeInfo(e.attributeInfo.attribute), n = E_(t.title), r = E_(t.emphasizedName), i = t.type, a = P_(e.attributeInfoSource, e.sampleHierarchy.groupMetadata) ?? "Group", o = "Count", { rows: s, categoryDomain: c, groupDomain: l, grouped: u, sampleCount: d, nonMissingCount: f, missingCount: p, groupSummaries: m } = I_(e.sampleHierarchy, e.attributeInfo, {
		categoryField: n,
		groupField: a,
		countField: o
	}), h = uv(t, c), g = u ? a : n, _ = u ? a : r, v = u ? l : c, y = u ? "nominal" : i, b = {
		data: { name: X_ },
		mark: { type: "rect" },
		encoding: {
			x: {
				field: N_(g),
				type: y,
				band: .8,
				title: _,
				axis: { labelAngle: 0 }
			},
			y: u ? {
				field: "y0",
				type: "quantitative",
				title: "Count"
			} : {
				field: N_(o),
				type: "quantitative",
				title: "Count"
			},
			...u ? { y2: { field: "y1" } } : {},
			color: {
				field: N_(n),
				type: i,
				title: r,
				scale: h,
				legend: u ? {} : null
			}
		},
		...u ? { transform: [{
			type: "stack",
			field: N_(o),
			groupby: [N_(g)],
			as: ["y0", "y1"]
		}] } : {}
	}, x = b.encoding.x;
	return x.scale = {
		...x.scale ?? {},
		domain: v
	}, {
		kind: "sample_attribute_plot",
		plotType: "barplot",
		request: {
			plotType: "barplot",
			attribute: e.attributeInfo.attribute
		},
		title: `Bar plot of ${E_(t.title)}`,
		spec: b,
		namedData: [{
			name: X_,
			rows: s
		}],
		filename: "genomespy-barplot.png",
		summary: {
			groupCount: l.length > 0 ? l.length : 1,
			sampleCount: d,
			plottedCount: f
		},
		characterization: rv({
			rows: s,
			categoryFieldName: n,
			xTitle: _,
			colorTitle: u ? r : void 0,
			countFieldName: o,
			colorScale: h,
			nonMissingCount: f,
			missingCount: p,
			groupSummaries: m,
			grouped: u
		})
	};
}
function tv(e) {
	let t = e.attributeInfoSource.getAttributeInfo(e.attributeInfo.attribute), n = P_(e.attributeInfoSource, e.sampleHierarchy.groupMetadata), r = E_(t.emphasizedName), i = n ?? "Group", a = E_(t.title), { statsRows: o, outlierRows: s, groupDomain: c, sampleCount: l, nonMissingCount: u, groupSummaries: d } = z_(e.sampleHierarchy, e.attributeInfo, {
		groupField: i,
		valueField: a,
		sampleField: "sample"
	}), f = T_({
		statsName: Z_,
		outliersName: Q_,
		groupField: N_(i),
		valueField: N_(a),
		sampleField: "sample",
		groupTitle: n ?? "Group",
		valueTitle: r
	}), p = f.encoding.x;
	return p.scale = {
		...p.scale ?? {},
		domain: c.slice().reverse()
	}, {
		kind: "sample_attribute_plot",
		plotType: "boxplot",
		request: {
			plotType: "boxplot",
			attribute: e.attributeInfo.attribute
		},
		title: `Boxplot of ${E_(t.title)}`,
		spec: f,
		namedData: [{
			name: Z_,
			rows: o
		}, {
			name: Q_,
			rows: s
		}],
		filename: "genomespy-boxplot.png",
		summary: {
			groupCount: c.length > 0 ? c.length : 1,
			sampleCount: l,
			plottedCount: u
		},
		characterization: iv(d)
	};
}
function nv(e) {
	let t = e.attributeInfoSource.getAttributeInfo(e.xAttributeInfo.attribute), n = e.attributeInfoSource.getAttributeInfo(e.yAttributeInfo.attribute), r = E_(t.title), i = E_(n.title), a = E_(t.emphasizedName), o = E_(n.emphasizedName), s = P_(e.attributeInfoSource, e.sampleHierarchy.groupMetadata), c = s ?? "Group", { rows: l, groupDomain: u, sampleCount: d, missingPairCount: f, groupSummaries: p } = V_(e.sampleHierarchy, e.xAttributeInfo, e.yAttributeInfo, {
		groupField: c,
		xField: r,
		yField: i,
		sampleField: "sample"
	}), m = {
		x: {
			field: N_(r),
			type: "quantitative",
			title: a
		},
		y: {
			field: N_(i),
			type: "quantitative",
			title: o
		}
	}, h = e.colorScaleDomain ?? u, g = dv(u, c, s ?? "Group", h, e.colorScaleRange), _ = {
		data: { name: $_ },
		mark: {
			type: "point",
			filled: !1,
			size: 30,
			opacity: .7
		},
		encoding: {
			...m,
			...g ? { color: g } : {}
		}
	};
	return {
		kind: "sample_attribute_plot",
		plotType: "scatterplot",
		request: {
			plotType: "scatterplot",
			xAttribute: e.xAttributeInfo.attribute,
			yAttribute: e.yAttributeInfo.attribute
		},
		title: `Scatterplot of ${r} vs ${i}`,
		spec: _,
		namedData: [{
			name: $_,
			rows: l
		}],
		filename: "genomespy-scatterplot.png",
		summary: {
			groupCount: u.length > 0 ? u.length : 1,
			sampleCount: d,
			plottedCount: l.length
		},
		characterization: av({
			rows: l,
			xFieldName: r,
			yFieldName: i,
			xAxisTitle: a,
			yAxisTitle: o,
			missingPairCount: f,
			groupSummaries: p,
			colorScaleDomain: h,
			colorScaleRange: e.colorScaleRange
		})
	};
}
function rv(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.rows) {
		let r = n[e.categoryFieldName], i = Number(n[e.countFieldName]);
		t.set(r, (t.get(r) ?? 0) + i);
	}
	let n = W_(t, e.nonMissingCount, e.missingCount), r = J_(n.categories, (e) => e.value, e.colorScale.domain, e.colorScale.range);
	return {
		kind: "category_counts",
		encoding: {
			x: {
				role: e.grouped ? "current_sample_groups" : "plotted_attribute",
				title: e.xTitle
			},
			y: {
				role: "count",
				title: "count"
			},
			...e.colorTitle ? { color: {
				role: "plotted_attribute",
				title: e.colorTitle
			} } : {}
		},
		...n,
		categories: r,
		...e.grouped ? { groups: e.groupSummaries.map((e) => ({
			title: e.title,
			sampleCount: e.sampleCount,
			nonMissingCount: e.nonMissingCount,
			missingCount: e.missingCount,
			...ov(e.counts, e.nonMissingCount)
		})) } : {}
	};
}
function iv(e) {
	let t = e.map((e) => ({ ...e })), n = t.filter((e) => e.nonMissingCount > 0).slice().sort((e, t) => e.median - t.median), r = n[0], i = n[n.length - 1];
	return {
		kind: "quantitative_distribution",
		groups: t,
		...i ? { highestMedianGroup: i.title } : {},
		...r ? { lowestMedianGroup: r.title } : {},
		...i && r ? { largestMedianDifference: i.median - r.median } : {}
	};
}
function av(e) {
	let t = e.rows.map((t) => Number(t[e.xFieldName])), n = e.rows.map((t) => Number(t[e.yFieldName])), r = cv(t, n);
	return {
		kind: "quantitative_relationship",
		axisMapping: [{
			axis: "x",
			attributeIndex: 0,
			title: e.xAxisTitle
		}, {
			axis: "y",
			attributeIndex: 1,
			title: e.yAxisTitle
		}],
		missingPairCount: e.missingPairCount,
		x: sv(t),
		y: sv(n),
		...r === void 0 ? {} : { correlation: lv(r) },
		...e.groupSummaries.length > 1 ? { groups: J_(e.groupSummaries, (e) => e.title, e.colorScaleDomain, e.colorScaleRange) } : {}
	};
}
function ov(e, t) {
	let n = G_(e, t);
	return n ? { topCategory: n } : {};
}
function sv(e) {
	let t = e.filter((e) => Number.isFinite(e));
	return t.length === 0 ? {} : {
		min: Math.min(...t),
		max: Math.max(...t)
	};
}
function cv(e, t) {
	if (e.length !== t.length || e.length < 3) return;
	let n = e.reduce((e, t) => e + t, 0) / e.length, r = t.reduce((e, t) => e + t, 0) / t.length, i = 0, a = 0, o = 0;
	for (let s = 0; s < e.length; s += 1) {
		let c = e[s] - n, l = t[s] - r;
		i += c * c, a += l * l, o += c * l;
	}
	if (i !== 0 && a !== 0) return o / Math.sqrt(i * a);
}
function lv(e) {
	return {
		method: "pearson",
		r: e
	};
}
function uv(e, t) {
	let n = e.scale, r = n && typeof n.domain == "function" ? n.domain() : t, i = n && typeof n.range == "function" ? n.range() : void 0;
	return {
		domain: r,
		...i ? { range: i } : {}
	};
}
function dv(e, t, n, r, i) {
	if (e.length !== 0) return {
		field: N_(t),
		type: "nominal",
		title: n,
		scale: {
			domain: r ?? e,
			...i ? { range: i } : {}
		}
	};
}
//#endregion
//#region ../app/src/charts/sampleAttributePlotUtils.js
function fv(e) {
	if (e.sampleHierarchy.groupMetadata.length !== 1) return;
	let t = e.sampleHierarchy.groupMetadata[0].attribute;
	if (t.type !== "SAMPLE_ATTRIBUTE") return;
	let n = e.compositeAttributeInfoSource.getAttributeInfo(t);
	if (n.type === "quantitative") return;
	let r = q_(n.scale);
	if (r) return {
		domain: r.domain.map(String),
		range: r.range
	};
}
//#endregion
//#region ../app/src/sampleView/plotMenuItems.js
var pv = "SAMPLE_ATTRIBUTE";
function mv(e, t, n, r = {}) {
	let { includeDivider: i = !0 } = r, a = t.type === "nominal" || t.type === "ordinal", o = t.type === "quantitative";
	if (!a && !o) return;
	if (i && e.push(Tg), a) {
		e.push({
			label: "Show bar plot...",
			callback: () => x_(ev({
				attributeInfo: t,
				sampleHierarchy: n.sampleHierarchy,
				attributeInfoSource: n.compositeAttributeInfoSource
			}), { bookmarkContext: n.plotBookmarkContext })
		});
		return;
	}
	if (!o) return;
	let s = n.sampleHierarchy.sampleMetadata.attributeNames.map((e) => n.compositeAttributeInfoSource.getAttributeInfo({
		type: pv,
		specifier: e
	})).filter((e) => e.type === "quantitative"), c = fv(n);
	e.push({
		label: "Show boxplot...",
		callback: () => x_(tv({
			attributeInfo: t,
			sampleHierarchy: n.sampleHierarchy,
			attributeInfoSource: n.compositeAttributeInfoSource
		}), { bookmarkContext: n.plotBookmarkContext })
	}), s.length !== 0 && e.push({
		label: "Create scatterplot against...",
		submenu: [{
			label: "Choose the secondary attribute",
			type: "header"
		}, ...s.map((e) => ({
			label: Dm(e),
			callback: () => x_(nv({
				xAttributeInfo: t,
				yAttributeInfo: e,
				sampleHierarchy: n.sampleHierarchy,
				attributeInfoSource: n.compositeAttributeInfoSource,
				colorScaleDomain: c?.domain,
				colorScaleRange: c?.range
			}), { bookmarkContext: n.plotBookmarkContext })
		}))]
	});
}
//#endregion
//#region ../app/src/state/subscribeTo.js
function hv(e, t, n, r = (e, t) => e === t) {
	let i = t(e.getState());
	return e.subscribe(() => {
		let a = t(e.getState());
		if (!r(i, a)) {
			let e = i;
			i = a, n(a, e);
		}
	});
}
function gv(e) {
	let t = !1, n, r, i = () => {
		t = !1, e(n, r), r = void 0;
	};
	return (e, a) => {
		n = e, r ??= a, t || (t = !0, queueMicrotask(i));
	};
}
//#endregion
//#region ../app/src/sampleView/unknownAttributeInfoError.js
var _v = class extends Error {
	constructor(e) {
		super(e), this.name = "UnknownAttributeInfoError";
	}
};
//#endregion
//#region ../app/src/utils/readyGate.js
function vv() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function yv() {
	return {
		promise: Promise.resolve(),
		resolve: () => void 0,
		reject: () => void 0
	};
}
function bv(e, t, n, r) {
	return n ? new Promise((i, a) => {
		let o = () => {
			r && r(), a(Error(t));
		};
		n.aborted ? o() : (n.addEventListener("abort", o, { once: !0 }), e.then((e) => {
			n.removeEventListener("abort", o), i(e);
		}, (e) => {
			n.removeEventListener("abort", o), a(e);
		}));
	}) : e;
}
var xv = class {
	#e;
	#t = yv();
	constructor(e) {
		this.#e = e;
	}
	reset() {
		let e = vv();
		return this.#t = e, e;
	}
	wait(e) {
		return bv(this.#t.promise, this.#e, e);
	}
};
function Sv(e) {
	let t = !1;
	return (n) => {
		t || (t = !0, n ? e.reject(n) : e.resolve());
	};
}
var Cv = class {
	#e = /* @__PURE__ */ new Set();
	#t;
	constructor(e) {
		this.#t = e;
	}
	wait(e, t) {
		let n, r = new Promise((e) => {
			n = e;
		}), i = {
			predicate: e,
			resolve: n
		};
		return this.#e.add(i), bv(r, this.#t, t, () => {
			this.#e.delete(i);
		});
	}
	resolveMatching(e) {
		if (this.#e.size) for (let t of this.#e) t.predicate(e) && (this.#e.delete(t), t.resolve());
	}
}, wv = "SAMPLE_ATTRIBUTE", Tv = class extends gt {
	#e;
	#t;
	#n = /* @__PURE__ */ new Map();
	#r = 0;
	#i = !1;
	#a = Promise.resolve();
	#o = new xv("Metadata readiness was aborted.");
	#s = /* @__PURE__ */ new WeakMap();
	#c;
	constructor(e, t) {
		let n = e.spec.metadata ?? {}, r = {
			name: "sample-metadata",
			title: typeof n.title == "string" ? { text: n.title } : n.title === void 0 ? {
				text: "Sample metadata",
				orient: "none"
			} : n.title,
			configurableVisibility: !0,
			datasets: { metadata: [] },
			data: { name: "metadata" },
			hconcat: [],
			spacing: n.spacing ?? 1,
			resolve: {
				scale: {
					default: "independent",
					y: "shared"
				},
				axis: { default: "independent" }
			}
		};
		super(r, e.context, t, t, "sample-metadata"), this.#e = e, this._attributeHighlighState = {
			backgroundOpacity: 1,
			currentAttribute: void 0,
			abortController: new AbortController()
		}, this.#c = (e) => this.getAttributeInfo(e.specifier), this.#e.compositeAttributeInfoSource.addAttributeInfoSource(wv, this.#c), this.registerDisposer(hv(this.#e.provenance.store, (e) => e.provenance.present.sampleView.sampleMetadata, (e) => {
			this.#f(e);
		})), this.addInteractionListener("contextmenu", this.handleContextMenu.bind(this)), this.addInteractionListener("mousemove", (e) => {
			let t = e.target, n = this.#e.findSampleForMouseEvent(e), r = this.#g(t)?.attribute.specifier;
			if (n && e.mouseEvent.buttons === 0) {
				let e = JSON.stringify([n.id, r]);
				this.context.updateTooltip(e, (e) => {
					let [t, n] = JSON.parse(e);
					return Promise.resolve(this.#_(t, n));
				});
			}
			r && this.#l(r);
		}), this.addInteractionListener("mouseleave", () => {
			this.#l(void 0);
		});
	}
	getEncoding() {
		return {};
	}
	arrange(e, t, n = {}) {
		if (!this.isConfiguredVisible()) return;
		let r = t.shrink(this.getOverhang());
		super.arrange(e, t, {
			...n,
			clipRect: this.#e.locationManager.clipBySummary(r)
		});
	}
	#l(e) {
		let t = this._attributeHighlighState;
		if (e != t.currentAttribute) {
			if (e) {
				let n = !t.currentAttribute;
				t.currentAttribute = e, n && this.#u(.1, {
					duration: 1e3,
					delay: t.backgroundOpacity < 1 ? 0 : 500
				}), this.context.animator.requestRender();
			} else t.currentAttribute && (t.currentAttribute = void 0, this.#u(1, {
				duration: 200,
				delay: 0
			}), this.context.animator.requestRender());
		}
	}
	#u(e, t) {
		let n = this._attributeHighlighState;
		n.abortController.abort(), n.abortController = new AbortController(), this.context.animator.transition({
			from: n.backgroundOpacity,
			to: e,
			...t,
			onUpdate: (e) => {
				n.backgroundOpacity = e;
			},
			easingFunction: En,
			signal: n.abortController.signal
		}).catch((e) => {});
	}
	#d(e) {
		let t = this._attributeHighlighState;
		return e == t.currentAttribute ? 1 : t.backgroundOpacity;
	}
	handleContextMenu(e) {
		let t = this.#e.findSampleForMouseEvent(e);
		if (!t) {
			e.mouseEvent.preventDefault();
			return;
		}
		let n = this.#e.sampleHierarchy.sampleMetadata.entities[t.id], r = [this.#e.makePeekMenuItem(e.point.y - this.#e.childCoords.y, t.id), Tg], i = this.#g(e.target);
		if (i) {
			let e = i.attribute.specifier, t = n?.[e];
			r.push(...Ig(M`Attribute: <strong>${e}</strong>`, i, t, this.#e)), mv(r, i, this.#e);
		}
		kg({ items: r }, e.mouseEvent);
	}
	async #f(e) {
		if (this.#i) return;
		this.#t = e.entities;
		let t = new Set(e.attributeNames);
		for (let n of Object.values(e.entities)) for (let e of Object.keys(n)) t.add(e);
		let n = "_sampleId";
		for (; t.has(n);) n = "_" + n;
		let r = ++this.#r, i = Sv(this.#o.reset()), a = this.#a, { promise: o, resolve: s } = Promise.withResolvers();
		this.#a = o, await a;
		try {
			if (this.#p(r) || (await this.#h(r, n), this.#p(r)) || (await this.syncGuideViews(), this.#p(r)) || (we(this), tt(this, "metadata", this.#m(e, n)), this.#e.onMetadataViewsChanged?.(this), await Ne(this), await this.paramRuntime.whenPropagated(), this.#p(r))) return;
			this.context.requestLayoutReflow();
		} catch (e) {
			if (!this.#i) throw i(e instanceof Error ? e : Error(String(e))), e;
		} finally {
			s(), i();
		}
	}
	#p(e) {
		return this.#i || e !== this.#r;
	}
	#m(e, t) {
		let n = this.#e.sampleHierarchy.sampleData.entities, r = Object.entries(e.entities).map(([e, n]) => ({
			...n,
			[t]: e
		}));
		return Object.keys(e.entities).some((e) => !Object.hasOwn(n, e)) && console.warn("Some metadata entries do not match any sample data"), r;
	}
	awaitMetadataReady(e) {
		return this.#o.wait(e);
	}
	async whenMetadataSettled() {
		let e;
		do
			e = this.#a, await e;
		while (e !== this.#a);
	}
	async #h(e, t) {
		this.setChildren([]), this.#n.clear();
		let n = this.getScaleResolution("y"), r = /* @__PURE__ */ new Map();
		n?.isScaleInitialized() && r.set(n, []);
		let i = Wn(this.getAttributeNames(), "/"), a = this.#e.sampleHierarchy.sampleMetadata.attributeDefs, o = async (n, i, s) => {
			for (let c of n.children.values()) {
				if (this.#p(e)) return;
				if (c.children.size == 0) {
					let n = c.path, o = {
						...s,
						title: c.part,
						...a?.[n] ?? {}
					}, l = await this.context.createOrImportView(Ev(n, o, t, this.#e.spec.metadata), i, i, `attribute-${n}`, void 0, { deferredScaleRegistrations: r });
					if (this.#p(e)) {
						l.disposeSubtree();
						return;
					}
					let u = l.findDescendantByName(kv(n));
					if (!(u instanceof Te)) throw Error("Cannot find metadata foreground view for " + n);
					l.opacityFunction = (e) => e * this.#d(n), i.appendChild(l), this.#n.set(n, u);
					for (let e of l.getDescendants()) this.#s.set(e, n);
				} else {
					let e = a?.[c.path] ?? {}, t = `attributeGroup-${c.path}`, n = {
						name: t,
						hconcat: [],
						configurableVisibility: !0,
						title: {
							text: e.title ?? c.part,
							orient: "none"
						},
						visible: e.visible ?? !0,
						spacing: this.#e.spec.metadata?.spacing ?? 1,
						resolve: {
							scale: {
								default: "independent",
								y: "shared"
							},
							axis: { default: "independent" }
						}
					}, r = new gt(n, this.context, i, i, t);
					i.appendChild(r), await o(c, r, {
						...s,
						...e,
						visible: void 0,
						title: void 0
					});
				}
			}
		};
		if (await o(i, this, {}), !this.#p(e)) {
			for (let e of this.getDescendants()) e instanceof Te && e.name.startsWith("title") && (e.mark.properties.clip = "never");
			Ee(this), ce.registerInBatch(r, !0);
		}
	}
	getAttributeNames() {
		return this.#e.sampleHierarchy.sampleMetadata.attributeNames;
	}
	getVisibleAttributeNames() {
		return Array.from(this.#n.entries()).filter(([, e]) => e.isVisible()).map(([e]) => e);
	}
	#g(e) {
		let t = this.#s.get(e);
		if (t) return this.getAttributeInfo(t);
	}
	getAttributeInfo(e) {
		let t = this.#n.get(e);
		if (!t) throw new _v("No such attribute: " + e);
		let n = this.#e.sampleHierarchy.sampleMetadata.attributeDefs[e] ?? {}, r = t.getScaleResolution("color");
		return {
			name: e,
			attribute: {
				type: wv,
				specifier: e
			},
			accessor: (t, n) => n.sampleMetadata.entities[t]?.[e],
			valuesProvider: ya((t, n) => n.sampleMetadata.entities[t]?.[e]),
			type: r.type,
			scale: r.getScale(),
			title: M`<em class="attribute">${e}</em>`,
			shortTitle: n.title ?? Un(e),
			emphasizedName: e,
			description: t.spec.description
		};
	}
	#_(e, t) {
		let n = this.#n, r = (e, t) => Mv(t) ? this.getAttributeInfo(e).scale(t) : "transparent", i = this.#t[e], a = M`
            <div class="autoscroll-container">
                <table class="attributes">
                    ${Object.entries(i).filter(([e]) => n.get(e).isVisible()).map(([e, n]) => M`
                                <tr
                                    class=${Rr({ hovered: e == t })}
                                >
                                    <th>${jv(e)}</th>
                                    <td>${be(n)}</td>
                                    <td
                                        class="color"
                                        style="background-color: ${r(e, n)}"
                                    ></td>
                                </tr>
                            `)}
                </table>
            </div>
        `;
		return M`
            <div class="title">
                <strong>${e}</strong>
            </div>
            ${a}
        `;
	}
	getDefaultResolution(e, t) {
		return t == "legend" ? "excluded" : "independent";
	}
	handleVerboseCommand(e) {
		let t = e, n = Object.values(this.#e.sampleHierarchy.sampleMetadata.entities);
		for (let e of this.getAttributeNames()) {
			let r = this.getAttributeInfo(e);
			if ((r.type == "ordinal" || r.type == "nominal") && n.find((e) => e[r.attribute.specifier] == t)) {
				let n = this.#e.actions.filterByNominal({
					attribute: {
						type: wv,
						specifier: e
					},
					values: [t]
				}), r = this.#e.provenance.getPresentState().lastAction, i = this.#e.actions.filterByNominal.match(r) && !r.payload.remove && r.payload.attribute.type == wv && r.payload.attribute.specifier == e && r.payload.values.length == 1, a = this.#e.provenance.store;
				return this.#e.runCohortOperation(() => {
					i && a.dispatch(Df.undo()), this.#e.intentExecutor.dispatch(n);
				}), !0;
			}
		}
		return !1;
	}
	isPickingSupported() {
		return !1;
	}
	dispose() {
		this.#i = !0, super.dispose(), this.#e.compositeAttributeInfoSource.removeAttributeInfoSource(wv, this.#c), this._attributeHighlighState.abortController.abort();
	}
};
function Ev(e, t, n, r) {
	if (!t) throw Error("No attribute definition for " + e);
	let i = r?.titleReserve ?? !1, a = Av(e), o = `datum[${JSON.stringify(e)}]`, s = {
		name: kv(e),
		transform: [{
			type: "filter",
			expr: `${o} != null`
		}],
		mark: {
			type: "rect",
			xOffset: -.5,
			yOffset: 0,
			y2Offset: 0
		},
		encoding: {
			y: {
				field: n,
				type: "nominal",
				axis: null
			},
			color: {
				field: a,
				type: t.type,
				scale: t.scale,
				legend: null
			}
		},
		opacity: { expr: "_sampleRowStep > 0 ? 1 : 0" }
	};
	t.barScale && t.type == "quantitative" && (s.encoding.x = {
		field: a,
		type: t.type,
		scale: t.barScale,
		axis: null
	});
	let c = {
		overhang: { bottom: i },
		name: `attribute-${e}`,
		title: {
			text: t.title ?? e,
			orient: "bottom",
			align: "right",
			baseline: "middle",
			offset: 5,
			reserve: i,
			angle: r?.labelAngle ?? -90,
			dy: -.5,
			font: r?.labelFont,
			fontSize: r?.labelFontSize ?? 11,
			fontStyle: r?.labelFontStyle,
			fontWeight: r?.labelFontWeight
		},
		description: t.description,
		visible: t.visible ?? !0,
		width: t.width ?? r?.attributeWidth ?? 10,
		layer: [s]
	}, l = Dv(t, r);
	return l !== null && c.layer.unshift({
		name: Ov(e),
		opacity: { expr: "_sampleRowStep > 0 ? 1 : 0" },
		mark: {
			type: "rect",
			xOffset: -.5,
			yOffset: 0,
			y2Offset: 0
		},
		encoding: {
			y: {
				field: n,
				type: "nominal",
				axis: null
			},
			fill: { value: l },
			fillOpacity: { value: 1 },
			stroke: { value: null }
		}
	}), c;
}
function Dv(e, t) {
	return e.missingValueColor === void 0 ? t?.missingValueColor === void 0 ? e.barScale ? null : "#f0f0f0" : t.missingValueColor : e.missingValueColor;
}
function Ov(e) {
	return `attribute-${e}-missing-background`;
}
function kv(e) {
	return `attribute-${e}-value`;
}
function Av(e) {
	return e.replaceAll("\\", "\\\\").replaceAll(".", "\\.").replaceAll("[", "\\[").replaceAll("]", "\\]");
}
function jv(e) {
	let t = zn(e, "/");
	return M`${t.map((e, t) => M`${t > 0 ? M` <span style="color: gray;">&rsaquo;</span> ` : ""}${e}`)}`;
}
function Mv(e) {
	return e !== "" && !(typeof e == "number" && isNaN(e)) && e !== null;
}
//#endregion
//#region ../../node_modules/@zarrita/storage/dist/src/util.js
function Nv(e, t, n, r = {}) {
	return t !== void 0 && n !== void 0 && (r = {
		...r,
		headers: {
			...r.headers,
			Range: `bytes=${t}-${t + n - 1}`
		}
	}), fetch(e, r);
}
function Pv(e, t) {
	return {
		...e,
		...t,
		headers: {
			...e.headers,
			...t.headers
		}
	};
}
//#endregion
//#region ../../node_modules/@zarrita/storage/dist/src/fetch.js
function Fv(e, t) {
	let n = typeof e == "string" ? new URL(e) : e;
	n.pathname.endsWith("/") || (n.pathname += "/");
	let r = new URL(t.slice(1), n);
	return r.search = n.search, r;
}
async function Iv(e) {
	if (e.status !== 404) {
		if (e.status === 200 || e.status === 206) return new Uint8Array(await e.arrayBuffer());
		throw Error(`Unexpected response status ${e.status} ${e.statusText}`);
	}
}
async function Lv(e, t, n, r) {
	if (r) return fetch(e, {
		...n,
		headers: {
			...n.headers,
			Range: `bytes=-${t}`
		}
	});
	let i = await fetch(e, {
		...n,
		method: "HEAD"
	});
	if (!i.ok) return i;
	let a = i.headers.get("Content-Length"), o = Number(a);
	return Nv(e, o - t, o, n);
}
var Rv = class {
	url;
	#e;
	#t;
	constructor(e, t = {}) {
		this.url = e, this.#e = t.overrides ?? {}, this.#t = t.useSuffixRequest ?? !1;
	}
	#n(e) {
		return Pv(this.#e, e);
	}
	async get(e, t = {}) {
		let n = Fv(this.url, e).href;
		return Iv(await fetch(n, this.#n(t)));
	}
	async getRange(e, t, n = {}) {
		let r = Fv(this.url, e), i = this.#n(n), a;
		return a = "suffixLength" in t ? await Lv(r, t.suffixLength, i, this.#t) : await Nv(r, t.offset, t.length, i), Iv(a);
	}
}, zv = class {
	#e;
	constructor(e, t, n) {
		this.#e = typeof e == "number" ? new Uint8Array(e) : e instanceof ArrayBuffer ? new Uint8Array(e, t, n) : new Uint8Array(Array.from(e, (e) => +!!e));
	}
	get BYTES_PER_ELEMENT() {
		return 1;
	}
	get byteOffset() {
		return this.#e.byteOffset;
	}
	get byteLength() {
		return this.#e.byteLength;
	}
	get buffer() {
		return this.#e.buffer;
	}
	get length() {
		return this.#e.length;
	}
	get(e) {
		let t = this.#e[e];
		return typeof t == "number" ? t !== 0 : t;
	}
	set(e, t) {
		this.#e[e] = +!!t;
	}
	fill(e) {
		this.#e.fill(+!!e);
	}
	*[Symbol.iterator]() {
		for (let e = 0; e < this.length; e++) yield this.get(e);
	}
}, Bv = class {
	_data;
	chars;
	#e;
	constructor(e, t, n, r) {
		if (this.chars = e, this.#e = new TextEncoder(), typeof t == "number") this._data = new Uint8Array(t * e);
		else if (t instanceof ArrayBuffer) r && (r *= e), this._data = new Uint8Array(t, n, r);
		else {
			let n = Array.from(t);
			this._data = new Uint8Array(n.length * e);
			for (let e = 0; e < n.length; e++) this.set(e, n[e]);
		}
	}
	get BYTES_PER_ELEMENT() {
		return this.chars;
	}
	get byteOffset() {
		return this._data.byteOffset;
	}
	get byteLength() {
		return this._data.byteLength;
	}
	get buffer() {
		return this._data.buffer;
	}
	get length() {
		return this.byteLength / this.BYTES_PER_ELEMENT;
	}
	get(e) {
		let t = new Uint8Array(this.buffer, this.byteOffset + this.chars * e, this.chars);
		return new TextDecoder().decode(t).replace(/\x00/g, "");
	}
	set(e, t) {
		let n = new Uint8Array(this.buffer, this.byteOffset + this.chars * e, this.chars);
		n.fill(0), n.set(this.#e.encode(t));
	}
	fill(e) {
		let t = this.#e.encode(e);
		for (let e = 0; e < this.length; e++) this._data.set(t, e * this.chars);
	}
	*[Symbol.iterator]() {
		for (let e = 0; e < this.length; e++) yield this.get(e);
	}
}, Vv = class e {
	#e;
	chars;
	constructor(t, n, r, i) {
		if (this.chars = t, typeof n == "number") this.#e = new Int32Array(n * t);
		else if (n instanceof ArrayBuffer) i && (i *= t), this.#e = new Int32Array(n, r, i);
		else {
			let r = n, i = new e(t, 1);
			this.#e = new Int32Array((function* () {
				for (let e of r) i.set(0, e), yield* i.#e;
			})());
		}
	}
	get BYTES_PER_ELEMENT() {
		return this.#e.BYTES_PER_ELEMENT * this.chars;
	}
	get byteLength() {
		return this.#e.byteLength;
	}
	get byteOffset() {
		return this.#e.byteOffset;
	}
	get buffer() {
		return this.#e.buffer;
	}
	get length() {
		return this.#e.length / this.chars;
	}
	get(e) {
		let t = this.chars * e, n = "";
		for (let e = 0; e < this.chars; e++) n += String.fromCodePoint(this.#e[t + e]);
		return n.replace(/\u0000/g, "");
	}
	set(e, t) {
		let n = this.chars * e, r = this.#e.subarray(n, n + this.chars);
		r.fill(0);
		for (let e = 0; e < this.chars; e++) r[e] = t.codePointAt(e) ?? 0;
	}
	fill(e) {
		this.set(0, e);
		let t = this.#e.subarray(0, this.chars);
		for (let e = 1; e < this.length; e++) this.#e.set(t, e * this.chars);
	}
	*[Symbol.iterator]() {
		for (let e = 0; e < this.length; e++) yield this.get(e);
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/util.js
function Hv(e) {
	let t = new TextDecoder().decode(e);
	return JSON.parse(t);
}
function Uv(e, t) {
	let n = t / 2, r = t - 1, i = 0;
	for (let a = 0; a < e.length; a += t) for (let t = 0; t < n; t += 1) i = e[a + t], e[a + t] = e[a + r - t], e[a + r - t] = i;
}
function Wv(e) {
	if (e === "v2:object") return globalThis.Array;
	let t = e.match(/v2:([US])(\d+)/);
	if (t) {
		let [, e, n] = t;
		return (e === "U" ? Vv : Bv).bind(null, Number(n));
	}
	if (e === "string") return globalThis.Array;
	let n = {
		int8: Int8Array,
		int16: Int16Array,
		int32: Int32Array,
		int64: globalThis.BigInt64Array,
		uint8: Uint8Array,
		uint16: Uint16Array,
		uint32: Uint32Array,
		uint64: globalThis.BigUint64Array,
		float16: globalThis.Float16Array,
		float32: Float32Array,
		float64: Float64Array,
		bool: zv
	}[e];
	return q(n, `Unknown or unsupported data_type: ${e}`), n;
}
function Gv(e, t) {
	let n = e.length;
	typeof t == "string" && (t = t === "C" ? Array.from({ length: n }, (e, t) => t) : Array.from({ length: n }, (e, t) => n - 1 - t)), q(n === t.length, "Order length must match the number of dimensions.");
	let r = 1, i = Array(n);
	for (let n = t.length - 1; n >= 0; n--) i[t[n]] = r, r *= e[t[n]];
	return i;
}
function Kv({ name: e, configuration: t }) {
	if (e === "default") {
		let e = t?.separator ?? "/";
		return (t) => ["c", ...t].join(e);
	}
	if (e === "v2") {
		let e = t?.separator ?? ".";
		return (t) => t.join(e) || "0";
	}
	throw Error(`Unknown chunk key encoding: ${e}`);
}
function qv(e) {
	if (e === "|O") return { data_type: "v2:object" };
	let t = e.match(/^([<|>])(.*)$/);
	q(t, `Invalid dtype: ${e}`);
	let [, n, r] = t, i = {
		b1: "bool",
		i1: "int8",
		u1: "uint8",
		i2: "int16",
		u2: "uint16",
		i4: "int32",
		u4: "uint32",
		i8: "int64",
		u8: "uint64",
		f2: "float16",
		f4: "float32",
		f8: "float64"
	}[r] ?? (r.startsWith("S") || r.startsWith("U") ? `v2:${r}` : void 0);
	return q(i, `Unsupported or unknown dtype: ${e}`), n === "|" ? { data_type: i } : {
		data_type: i,
		endian: n === "<" ? "little" : "big"
	};
}
function Jv(e, t = {}) {
	let n = [], r = qv(e.dtype);
	e.order === "F" && n.push({
		name: "transpose",
		configuration: { order: "F" }
	}), "endian" in r && r.endian === "big" && n.push({
		name: "bytes",
		configuration: { endian: "big" }
	});
	for (let { id: t, ...r } of e.filters ?? []) n.push({
		name: t,
		configuration: r
	});
	if (e.compressor) {
		let { id: t, ...r } = e.compressor;
		n.push({
			name: t,
			configuration: r
		});
	}
	return {
		zarr_format: 3,
		node_type: "array",
		shape: e.shape,
		data_type: r.data_type,
		chunk_grid: {
			name: "regular",
			configuration: { chunk_shape: e.chunks }
		},
		chunk_key_encoding: {
			name: "v2",
			configuration: { separator: e.dimension_separator ?? "." }
		},
		codecs: n,
		fill_value: e.fill_value,
		attributes: t
	};
}
function Yv(e, t = {}) {
	return {
		zarr_format: 3,
		node_type: "group",
		attributes: t
	};
}
function Xv(e, t) {
	if (t !== "number" && t !== "bigint" && t !== "boolean" && t !== "object" && t !== "string") return e === t;
	let n = e === "bool";
	if (t === "boolean") return n;
	let r = e.startsWith("v2:U") || e.startsWith("v2:S") || e === "string";
	if (t === "string") return r;
	let i = e === "int64" || e === "uint64";
	if (t === "bigint") return i;
	let a = e === "v2:object";
	return t === "object" ? a : !r && !i && !n && !a;
}
function Zv(e) {
	return e?.name === "sharding_indexed";
}
function Qv(e) {
	return (e.data_type === "uint64" || e.data_type === "int64") && e.fill_value != null ? BigInt(e.fill_value) : e.fill_value;
}
function $v(e, ...t) {
	if (!t.some((t) => e instanceof t)) throw e;
}
function q(e, t = "") {
	if (!e) throw Error(t);
}
async function ey(e, { format: t, signal: n }) {
	let r = e instanceof Response ? e : new Response(e);
	q(r.body, "Response does not contain body.");
	try {
		return await new Response(r.body.pipeThrough(new DecompressionStream(t), { signal: n })).arrayBuffer();
	} catch {
		throw n?.throwIfAborted(), Error(`Failed to decode ${t}`);
	}
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/codecs/bitround.js
var ty = class e {
	kind = "array_to_array";
	constructor(e, t) {
		q(e.keepbits >= 0, "keepbits must be zero or positive");
	}
	static fromConfig(t, n) {
		return new e(t, n);
	}
	encode(e) {
		throw Error("`BitroundCodec.encode` is not implemented. Please open an issue at https://github.com/manzt/zarrita.js/issues.");
	}
	decode(e) {
		return e;
	}
}, ny = ry();
function ry() {
	let e = new Uint32Array([305419896]);
	return new Uint8Array(e.buffer, e.byteOffset, e.byteLength)[0] !== 18;
}
function iy(e) {
	return "BYTES_PER_ELEMENT" in e ? e.BYTES_PER_ELEMENT : 4;
}
var ay = class e {
	kind = "array_to_bytes";
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e, t) {
		this.#i = e?.endian, this.#t = Wv(t.data_type), this.#r = t.shape, this.#e = Gv(t.shape, "C");
		let n = new this.#t(0);
		this.#n = n.BYTES_PER_ELEMENT;
	}
	static fromConfig(t, n) {
		return new e(t, n);
	}
	encode(e) {
		let t = new Uint8Array(e.data.buffer);
		return ny && this.#i === "big" && Uv(t, iy(this.#t)), t;
	}
	decode(e) {
		return ny && this.#i === "big" && Uv(e, iy(this.#t)), {
			data: new this.#t(e.buffer, e.byteOffset, e.byteLength / this.#n),
			shape: this.#r,
			stride: this.#e
		};
	}
}, oy = class e {
	kind = "bytes_to_bytes";
	static fromConfig() {
		return new e();
	}
	encode(e) {
		throw Error("Not implemented");
	}
	decode(e) {
		return new Uint8Array(e.buffer, e.byteOffset, e.byteLength - 4);
	}
}, sy = class e {
	kind = "bytes_to_bytes";
	static fromConfig(t) {
		return new e();
	}
	encode(e) {
		throw Error("Gzip encoding is not enabled by default. Please register a custom codec with `numcodecs/gzip`.");
	}
	async decode(e) {
		let t = await ey(e, { format: "gzip" });
		return new Uint8Array(t);
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/codecs/json2.js
function cy(e, t) {
	return q(!Number.isNaN(t), "JsonCodec allow_nan is false but NaN was encountered during encoding."), q(t !== Infinity, "JsonCodec allow_nan is false but Infinity was encountered during encoding."), q(t !== -Infinity, "JsonCodec allow_nan is false but -Infinity was encountered during encoding."), t;
}
function ly(e, t) {
	return t instanceof Object && !Array.isArray(t) ? Object.keys(t).sort().reduce((e, n) => (e[n] = t[n], e), {}) : t;
}
var uy = class e {
	configuration;
	kind = "array_to_bytes";
	#e;
	#t;
	constructor(e = {}) {
		this.configuration = e;
		let { encoding: t = "utf-8", skipkeys: n = !1, ensure_ascii: r = !0, check_circular: i = !0, allow_nan: a = !0, sort_keys: o = !0, indent: s, strict: c = !0 } = e, l = e.separators;
		l ||= s ? [", ", ": "] : [",", ":"], this.#e = {
			encoding: t,
			skipkeys: n,
			ensure_ascii: r,
			check_circular: i,
			allow_nan: a,
			indent: s,
			separators: l,
			sort_keys: o
		}, this.#t = { strict: c };
	}
	static fromConfig(t) {
		return new e(t);
	}
	encode(e) {
		let { indent: t, encoding: n, ensure_ascii: r, check_circular: i, allow_nan: a, sort_keys: o } = this.#e;
		q(n === "utf-8", "JsonCodec does not yet support non-utf-8 encoding.");
		let s = [];
		q(i, "JsonCodec does not yet support skipping the check for circular references during encoding."), a || s.push(cy), o && s.push(ly);
		let c = Array.from(e.data);
		c.push("|O"), c.push(e.shape);
		let l;
		s.length && (l = (e, t) => {
			let n = t;
			for (let t of s) n = t(e, n);
			return n;
		});
		let u = JSON.stringify(c, l, t);
		return r && (u = u.replace(/[\u007F-\uFFFF]/g, (e) => {
			let t = `0000${e.charCodeAt(0).toString(16)}`;
			return `\\u${t.substring(t.length - 4)}`;
		})), new TextEncoder().encode(u);
	}
	decode(e) {
		let { strict: t } = this.#t;
		q(t, "JsonCodec does not yet support non-strict decoding.");
		let n = Hv(e), r = n.pop();
		return n.pop(), q(r, "0D not implemented for JsonCodec."), {
			data: n,
			shape: r,
			stride: Gv(r, "C")
		};
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/codecs/transpose.js
function dy(e) {
	return e instanceof zv || e instanceof Bv || e instanceof Vv ? new Proxy(e, {
		get(e, t) {
			return e.get(Number(t));
		},
		set(e, t, n) {
			return e.set(Number(t), n), !0;
		}
	}) : e;
}
function fy(e, t) {
	let n;
	return n = e.data instanceof Bv || e.data instanceof Vv ? new e.constructor(e.data.length, e.data.chars) : new e.constructor(e.data.length), {
		data: n,
		shape: e.shape,
		stride: Gv(e.shape, t)
	};
}
function py(e, t) {
	let n = fy(e, t), r = e.shape.length, i = e.data.length, a = Array(r).fill(0), o = dy(e.data), s = dy(n.data);
	for (let t = 0; t < i; t++) {
		let i = 0;
		for (let e = 0; e < r; e++) i += a[e] * n.stride[e];
		s[i] = o[t], a[0] += 1;
		for (let t = 0; t < r; t++) if (a[t] === e.shape[t]) {
			if (t + 1 === r) break;
			a[t] = 0, a[t + 1] += 1;
		}
	}
	return n;
}
function my(e) {
	let t = e.shape.length;
	return q(t === e.stride.length, "Shape and stride must have the same length."), e.stride.map((e, t) => ({
		stride: e,
		index: t
	})).sort((e, t) => t.stride - e.stride).map((e) => e.index);
}
function hy(e, t) {
	let n = my(e);
	return q(n.length === t.length, "Orders must match"), n.every((e, n) => e === t[n]);
}
var gy = class e {
	kind = "array_to_array";
	#e;
	#t;
	constructor(e, t) {
		let n = e.order ?? "C", r = t.shape.length, i = Array(r), a = Array(r);
		if (n === "C") for (let e = 0; e < r; ++e) i[e] = e, a[e] = e;
		else if (n === "F") for (let e = 0; e < r; ++e) i[e] = r - e - 1, a[e] = r - e - 1;
		else i = n, i.forEach((e, t) => {
			q(a[e] === void 0, `Invalid permutation: ${JSON.stringify(n)}`), a[e] = t;
		});
		this.#e = i, this.#t = a;
	}
	static fromConfig(t, n) {
		return new e(t, n);
	}
	encode(e) {
		return hy(e, this.#t) ? e : py(e, this.#t);
	}
	decode(e) {
		return {
			data: e.data,
			shape: e.shape,
			stride: Gv(e.shape, this.#e)
		};
	}
}, _y = class e {
	kind = "array_to_bytes";
	#e;
	#t;
	constructor(e) {
		this.#e = e, this.#t = Gv(e, "C");
	}
	static fromConfig(t, n) {
		return new e(n.shape);
	}
	encode(e) {
		throw Error("Method not implemented.");
	}
	decode(e) {
		let t = new TextDecoder(), n = new DataView(e.buffer), r = Array(n.getUint32(0, !0)), i = 4;
		for (let a = 0; a < r.length; a++) {
			let o = n.getUint32(i, !0);
			i += 4, r[a] = t.decode(e.buffer.slice(i, i + o)), i += o;
		}
		return {
			data: r,
			shape: this.#e,
			stride: this.#t
		};
	}
}, vy = class e {
	kind = "bytes_to_bytes";
	static fromConfig(t) {
		return new e();
	}
	encode(e) {
		throw Error("Zlib encoding is not enabled by default. Please register a codec with `numcodecs/zlib`.");
	}
	async decode(e) {
		let t = await ey(e, { format: "deflate" });
		return new Uint8Array(t);
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/codecs.js
function yy() {
	return (/* @__PURE__ */ new Map()).set("blosc", () => import("./blosc-C-W97QwH.js").then((e) => e.default)).set("lz4", () => import("./lz4-BLPgBOlE.js").then((e) => e.default)).set("zstd", () => import("./zstd-YMzMcush.js").then((e) => e.default)).set("gzip", () => sy).set("zlib", () => vy).set("transpose", () => gy).set("bytes", () => ay).set("crc32c", () => oy).set("vlen-utf8", () => _y).set("json2", () => uy).set("bitround", () => ty);
}
var by = yy();
function xy(e) {
	let t;
	return {
		async encode(n) {
			t ||= await Sy(e);
			for (let e of t.array_to_array) n = await e.encode(n);
			let r = await t.array_to_bytes.encode(n);
			for (let e of t.bytes_to_bytes) r = await e.encode(r);
			return r;
		},
		async decode(n) {
			t ||= await Sy(e);
			for (let e = t.bytes_to_bytes.length - 1; e >= 0; e--) n = await t.bytes_to_bytes[e].decode(n);
			let r = await t.array_to_bytes.decode(n);
			for (let e = t.array_to_array.length - 1; e >= 0; e--) r = await t.array_to_array[e].decode(r);
			return r;
		}
	};
}
async function Sy(e) {
	let t = e.codecs.map(async (e) => {
		let t = await by.get(e.name)?.();
		return q(t, `Unknown codec: ${e.name}`), {
			Codec: t,
			meta: e
		};
	}), n = [], r, i = [];
	for await (let { Codec: a, meta: o } of t) {
		let t = a.fromConfig(o.configuration, e);
		switch (t.kind) {
			case "array_to_array":
				n.push(t);
				break;
			case "array_to_bytes":
				r = t;
				break;
			default: i.push(t);
		}
	}
	return r ||= (q(Cy(e), `Cannot encode ${e.data_type} to bytes without a codec`), ay.fromConfig({ endian: "little" }, e)), {
		array_to_array: n,
		array_to_bytes: r,
		bytes_to_bytes: i
	};
}
function Cy(e) {
	return e.data_type !== "v2:object" && e.data_type !== "string";
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/errors.js
var wy = class extends Error {
	constructor(e, t = {}) {
		super(`Node not found: ${e}`, t), this.name = "NodeNotFoundError";
	}
}, Ty = class extends Error {
	constructor(e) {
		super(`Missing key: ${e}`), this.name = "KeyError";
	}
}, Ey = 18446744073709551615n;
function Dy(e, t, n, r) {
	q(e.store.getRange, "Store does not support range requests");
	let i = e.store.getRange.bind(e.store), a = t.map((e, t) => e / r.chunk_shape[t]), o = xy({
		data_type: "uint64",
		shape: [...a, 2],
		codecs: r.index_codecs
	}), s = 16 * a.reduce((e, t) => e * t, 1), c = {};
	return async (t, r) => {
		let l = t.map((e, t) => Math.floor(e / a[t])), u = e.resolve(n(l)).path;
		u in c || (c[u] = (async () => {
			let e = await i(u, { suffixLength: s + 4 }, r);
			return e ? await o.decode(e) : null;
		})().catch((e) => {
			throw delete c[u], e;
		}));
		let d = await c[u];
		if (d === null) return;
		let { data: f, shape: p, stride: m } = d, h = t.map((e, t) => e % p[t]).reduce((e, t, n) => e + t * m[n], 0), g = f[h], _ = f[h + 1];
		if (g !== Ey || _ !== Ey) return i(u, {
			offset: Number(g),
			length: Number(_)
		}, r);
	};
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/hierarchy.js
var Oy = class e {
	store;
	path;
	constructor(e, t = "/") {
		this.store = e, this.path = t;
	}
	resolve(t) {
		let n = new URL(`file://${this.path.endsWith("/") ? this.path : `${this.path}/`}`);
		return new e(this.store, decodeURIComponent(new URL(t, n).pathname));
	}
};
function ky(e) {
	return new Oy(e ?? /* @__PURE__ */ new Map());
}
var Ay = class extends Oy {
	kind = "group";
	#e;
	constructor(e, t, n) {
		super(e, t), this.#e = n;
	}
	get attrs() {
		return this.#e.attributes;
	}
};
function jy(e) {
	return e.find((e) => e.name === "transpose")?.configuration?.order ?? "C";
}
var My = Symbol("zarrita.context");
function Ny(e) {
	return e[My];
}
function Py(e, t) {
	let { configuration: n } = t.codecs.find(Zv) ?? {}, r = {
		encode_chunk_key: Kv(t.chunk_key_encoding),
		TypedArray: Wv(t.data_type),
		fill_value: t.fill_value
	};
	if (n) {
		let i = jy(n.codecs);
		return {
			...r,
			kind: "sharded",
			chunk_shape: n.chunk_shape,
			codec: xy({
				data_type: t.data_type,
				shape: n.chunk_shape,
				codecs: n.codecs
			}),
			get_strides(e) {
				return Gv(e, i);
			},
			get_chunk_bytes: Dy(e, t.chunk_grid.configuration.chunk_shape, r.encode_chunk_key, n)
		};
	}
	let i = jy(t.codecs);
	return {
		...r,
		kind: "regular",
		chunk_shape: t.chunk_grid.configuration.chunk_shape,
		codec: xy({
			data_type: t.data_type,
			shape: t.chunk_grid.configuration.chunk_shape,
			codecs: t.codecs
		}),
		get_strides(e) {
			return Gv(e, i);
		},
		async get_chunk_bytes(t, n) {
			let i = r.encode_chunk_key(t), a = e.resolve(i).path;
			return e.store.get(a, n);
		}
	};
}
var Fy = class extends Oy {
	kind = "array";
	#e;
	[My];
	constructor(e, t, n) {
		super(e, t), this.#e = {
			...n,
			fill_value: Qv(n)
		}, this[My] = Py(this, this.#e);
	}
	get attrs() {
		return this.#e.attributes;
	}
	get shape() {
		return this.#e.shape;
	}
	get chunks() {
		return this[My].chunk_shape;
	}
	get dtype() {
		return this.#e.data_type;
	}
	async getChunk(e, t) {
		let n = this[My], r = await n.get_chunk_bytes(e, t);
		if (!r) {
			let e = n.chunk_shape.reduce((e, t) => e * t, 1), t = new n.TypedArray(e);
			return t.fill(n.fill_value), {
				data: t,
				shape: n.chunk_shape,
				stride: n.get_strides(n.chunk_shape)
			};
		}
		return n.codec.decode(r);
	}
	is(e) {
		return Xv(this.dtype, e);
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/indexing/util.js
function* Iy(e, t, n = 1) {
	t === void 0 && (t = e, e = 0);
	for (let r = e; r < t; r += n) yield r;
}
function* Ly(...e) {
	if (e.length === 0) return;
	let t = e.map((e) => e[Symbol.iterator]()), n = t.map((e) => e.next());
	if (n.some((e) => e.done)) throw Error("Input contains an empty iterator.");
	for (let r = 0;;) {
		if (n[r].done) {
			if (t[r] = e[r][Symbol.iterator](), n[r] = t[r].next(), ++r >= t.length) return;
		} else yield n.map(({ value: e }) => e), r = 0;
		n[r] = t[r].next();
	}
}
function Ry({ start: e, stop: t, step: n }, r) {
	if (n === 0) throw Error("slice step cannot be zero");
	n ??= 1;
	let i = n < 0, [a, o] = i ? [-1, r - 1] : [0, r];
	return e === null ? e = i ? o : a : e < 0 ? (e += r, e < a && (e = a)) : e > o && (e = o), t === null ? t = i ? a : o : t < 0 ? (t += r, t < a && (t = a)) : t > o && (t = o), [
		e,
		t,
		n
	];
}
function zy(e, t, n = null) {
	return t === void 0 && (t = e, e = null), {
		start: e,
		stop: t,
		step: n
	};
}
function By() {
	let e = [];
	return {
		add: (t) => e.push(t()),
		onIdle: () => Promise.all(e)
	};
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/indexing/indexer.js
var Vy = class extends Error {
	constructor(e) {
		super(e), this.name = "IndexError";
	}
};
function Hy(e, t) {
	throw new Vy(`too many indicies for array; expected ${t.length}, got ${e.length}`);
}
function Uy(e) {
	throw new Vy(`index out of bounds for dimension with length ${e}`);
}
function Wy() {
	throw new Vy("only slices with step >= 1 are supported");
}
function Gy(e, t) {
	e.length > t.length && Hy(e, t);
}
function Ky(e, t) {
	return e = Math.trunc(e), e < 0 && (e = t + e), (e >= t || e < 0) && Uy(t), e;
}
var qy = class {
	dim_sel;
	dim_len;
	dim_chunk_len;
	nitems;
	constructor({ dim_sel: e, dim_len: t, dim_chunk_len: n }) {
		e = Ky(e, t), this.dim_sel = e, this.dim_len = t, this.dim_chunk_len = n, this.nitems = 1;
	}
	*[Symbol.iterator]() {
		let e = Math.floor(this.dim_sel / this.dim_chunk_len), t = e * this.dim_chunk_len;
		yield {
			dim_chunk_ix: e,
			dim_chunk_sel: this.dim_sel - t
		};
	}
}, Jy = class {
	start;
	stop;
	step;
	dim_len;
	dim_chunk_len;
	nitems;
	nchunks;
	constructor({ dim_sel: e, dim_len: t, dim_chunk_len: n }) {
		let [r, i, a] = Ry(e, t);
		this.start = r, this.stop = i, this.step = a, this.step < 1 && Wy(), this.dim_len = t, this.dim_chunk_len = n, this.nitems = Math.max(0, Math.ceil((this.stop - this.start) / this.step)), this.nchunks = Math.ceil(this.dim_len / this.dim_chunk_len);
	}
	*[Symbol.iterator]() {
		let e = Math.floor(this.start / this.dim_chunk_len), t = Math.ceil(this.stop / this.dim_chunk_len);
		for (let n of Iy(e, t)) {
			let e = n * this.dim_chunk_len, t = Math.min(this.dim_len, (n + 1) * this.dim_chunk_len), r = t - e, i = 0, a = 0;
			if (this.start < e) {
				let t = (e - this.start) % this.step;
				t && (a += this.step - t), i = Math.ceil((e - this.start) / this.step);
			} else a = this.start - e;
			let o = this.stop > t ? r : this.stop - e, s = [
				a,
				o,
				this.step
			], c = Math.ceil((o - a) / this.step);
			yield {
				dim_chunk_ix: n,
				dim_chunk_sel: s,
				dim_out_sel: [
					i,
					i + c,
					1
				]
			};
		}
	}
};
function Yy(e, t) {
	let n = [];
	return e === null ? n = t.map((e) => zy(null)) : Array.isArray(e) && (n = e.map((e) => e ?? zy(null))), Gy(n, t), n;
}
var Xy = class {
	dim_indexers;
	shape;
	constructor({ selection: e, shape: t, chunk_shape: n }) {
		this.dim_indexers = Yy(e, t).map((e, r) => new (typeof e == "number" ? qy : Jy)({
			dim_sel: e,
			dim_len: t[r],
			dim_chunk_len: n[r]
		})), this.shape = this.dim_indexers.filter((e) => e instanceof Jy).map((e) => e.nitems);
	}
	*[Symbol.iterator]() {
		for (let e of Ly(...this.dim_indexers)) yield {
			chunk_coords: e.map((e) => e.dim_chunk_ix),
			mapping: e.map((e) => "dim_out_sel" in e ? {
				from: e.dim_chunk_sel,
				to: e.dim_out_sel
			} : {
				from: e.dim_chunk_sel,
				to: null
			})
		};
	}
};
//#endregion
//#region ../../node_modules/zarrita/dist/src/indexing/get.js
function Zy(e, t) {
	return "get" in e ? e.get(t) : e[t];
}
async function Qy(e, t, n, r) {
	let i = Ny(e), a = new Xy({
		selection: t,
		shape: e.shape,
		chunk_shape: e.chunks
	}), o = r.prepare(new i.TypedArray(a.shape.reduce((e, t) => e * t, 1)), a.shape, i.get_strides(a.shape)), s = n.create_queue?.() ?? By();
	for (let { chunk_coords: t, mapping: i } of a) s.add(async () => {
		let { data: a, shape: s, stride: c } = await e.getChunk(t, n.opts), l = r.prepare(a, s, c);
		r.set_from_chunk(o, l, i);
	});
	return await s.onIdle(), a.shape.length === 0 ? Zy(o.data, 0) : o;
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/indexing/ops.js
function $y(e, t = 0, n) {
	let r = n ?? e.length - t;
	return {
		length: r,
		subarray(n, i = r) {
			return $y(e, t + n, i - n);
		},
		set(n, r = 0) {
			for (let i = 0; i < n.length; i++) e[t + r + i] = n.get(i);
		},
		get(n) {
			return e[t + n];
		}
	};
}
function eb(e) {
	return globalThis.Array.isArray(e.data) ? {
		data: $y(e.data),
		stride: e.stride,
		bytes_per_element: 1
	} : {
		data: new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength),
		stride: e.stride,
		bytes_per_element: e.data.BYTES_PER_ELEMENT
	};
}
function tb(e) {
	return "chars" in e ? e.constructor.bind(null, e.chars) : e.constructor;
}
function nb(e, t) {
	if (globalThis.Array.isArray(e.data)) return $y([t]);
	let n = new (tb(e.data))([t]);
	return new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
}
var rb = {
	prepare(e, t, n) {
		return {
			data: e,
			shape: t,
			stride: n
		};
	},
	set_scalar(e, t, n) {
		let r = eb(e);
		ob(r, t, nb(e, n), r.bytes_per_element);
	},
	set_from_chunk(e, t, n) {
		let r = eb(e);
		sb(r, eb(t), r.bytes_per_element, n);
	}
};
async function ib(e, t = null, n = {}) {
	return Qy(e, t, n, rb);
}
function ab(e, t, n) {
	return n < 0 && t < e ? Math.floor((e - t - 1) / -n) + 1 : e < t ? Math.floor((t - e - 1) / n) + 1 : 0;
}
function ob(e, t, n, r) {
	if (t.length === 0) {
		e.data.set(n, 0);
		return;
	}
	let [i, ...a] = t, [o, ...s] = e.stride;
	if (typeof i == "number") {
		ob({
			data: e.data.subarray(o * i * r),
			stride: s
		}, a, n, r);
		return;
	}
	let [c, l, u] = i, d = ab(c, l, u);
	if (a.length === 0) for (let t = 0; t < d; t++) e.data.set(n, o * (c + u * t) * r);
	else for (let t = 0; t < d; t++) ob({
		data: e.data.subarray(o * (c + u * t) * r),
		stride: s
	}, a, n, r);
}
function sb(e, t, n, r) {
	let [i, ...a] = r, [o, ...s] = e.stride, [c, ...l] = t.stride;
	if (i.from === null) {
		if (a.length === 0) {
			e.data.set(t.data.subarray(0, n), i.to * n);
			return;
		}
		sb({
			data: e.data.subarray(o * i.to * n),
			stride: s
		}, t, n, a);
		return;
	}
	if (i.to === null) {
		if (a.length === 0) {
			let r = i.from * n;
			e.data.set(t.data.subarray(r, r + n), 0);
			return;
		}
		sb(e, {
			data: t.data.subarray(c * i.from * n),
			stride: l
		}, n, a);
		return;
	}
	let [u, d, f] = i.to, [p, m, h] = i.from, g = ab(u, d, f);
	if (a.length === 0) {
		if (f === 1 && h === 1 && o === 1 && c === 1) {
			let r = p * n, i = g * n;
			e.data.set(t.data.subarray(r, r + i), u * n);
			return;
		}
		for (let r = 0; r < g; r++) {
			let i = c * (p + h * r) * n;
			e.data.set(t.data.subarray(i, i + n), o * (u + f * r) * n);
		}
	} else for (let r = 0; r < g; r++) sb({
		data: e.data.subarray(o * (u + r * f) * n),
		stride: s
	}, {
		data: t.data.subarray(c * (p + r * h) * n),
		stride: l
	}, n, a);
}
//#endregion
//#region ../../node_modules/zarrita/dist/src/open.js
var cb = lb();
function lb() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t) {
		let n = e.get(t) ?? {
			v2: 0,
			v3: 0
		};
		return e.set(t, n), n;
	}
	return {
		increment(e, n) {
			t(e)[n] += 1;
		},
		version_max(e) {
			let n = t(e);
			return n.v3 > n.v2 ? "v3" : "v2";
		}
	};
}
async function ub(e) {
	let t = await e.store.get(e.resolve(".zattrs").path);
	return t ? Hv(t) : {};
}
async function db(e, t = {}) {
	let n = "store" in e ? e : new Oy(e), r = {};
	return (t.attrs ?? !0) && (r = await ub(n)), t.kind === "array" ? fb(n, r) : t.kind === "group" ? pb(n, r) : fb(n, r).catch((e) => ($v(e, wy), pb(n, r)));
}
async function fb(e, t) {
	let { path: n } = e.resolve(".zarray"), r = await e.store.get(n);
	if (!r) throw new wy("v2 array", { cause: new Ty(n) });
	return cb.increment(e.store, "v2"), new Fy(e.store, e.path, Jv(Hv(r), t));
}
async function pb(e, t) {
	let { path: n } = e.resolve(".zgroup"), r = await e.store.get(n);
	if (!r) throw new wy("v2 group", { cause: new Ty(n) });
	return cb.increment(e.store, "v2"), new Ay(e.store, e.path, Yv(Hv(r), t));
}
async function mb(e) {
	let { store: t, path: n } = e.resolve("zarr.json"), r = await e.store.get(n);
	if (!r) throw new wy("v3 array or group", { cause: new Ty(n) });
	let i = Hv(r);
	return i.node_type === "array" && (i.fill_value = Qv(i)), i.node_type === "array" ? new Fy(t, e.path, i) : new Ay(t, e.path, i);
}
async function hb(e, t = {}) {
	let n = "store" in e ? e : new Oy(e), r = await mb(n);
	if (cb.increment(n.store, "v3"), t.kind === void 0 || t.kind === "array" && r instanceof Fy || t.kind === "group" && r instanceof Ay) return r;
	let i = r instanceof Fy ? "array" : "group";
	throw Error(`Expected node of kind ${t.kind}, found ${i}.`);
}
async function gb(e, t = {}) {
	let n = "store" in e ? e.store : e, r = cb.version_max(n), i = r === "v2" ? gb.v2 : gb.v3, a = r === "v2" ? gb.v3 : gb.v2;
	return i(e, t).catch((n) => ($v(n, wy), a(e, t)));
}
gb.v2 = db, gb.v3 = hb;
//#endregion
//#region ../app/src/sampleView/metadata/adapters/zarrMetadataSourceAdapter.js
function _b(e) {
	return e.startsWith("/") ? e.slice(1) : e;
}
function vb(e) {
	if (e.shape.length !== 1) throw Error("Expected a one-dimensional Zarr selection result.");
	let t = e.shape[0], n = e.stride[0], r = [];
	for (let i = 0; i < t; i++) {
		let t = i * n;
		typeof e.data?.get == "function" ? r.push(e.data.get(t)) : r.push(e.data[t]);
	}
	return r;
}
function yb(e, t, n, r = {}) {
	let i = String(t ?? "").trim();
	if (i.length === 0) return;
	let a = /* @__PURE__ */ new Set([i, i.toLowerCase()]);
	if (r.stripVersionSuffix) {
		let e = i.replace(/\.\d+$/, "");
		a.add(e), a.add(e.toLowerCase());
	}
	for (let t of a) {
		let r = e.get(t);
		r || (r = /* @__PURE__ */ new Set(), e.set(t, r)), r.add(n);
	}
}
var bb = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	constructor(e, t = {}) {
		this.#e = e, this.#t = e.backend, this.#n = new Rv(fn(t.baseUrl, this.#t.url)), this.#s = new Set(e.excludeColumns ?? []);
	}
	async listColumns(e) {
		return (await this.#l(e)).filter((e) => !this.#g(e)).map((e) => ({ id: e }));
	}
	async listSampleIds(e) {
		return this.#u(e);
	}
	async listSamples(e = {}, t) {
		if (e.displayNameField) throw Error("Zarr metadata sources do not support displayNameField; sample labels use row IDs.");
		return (await this.#u(t)).map((e) => ({
			id: e,
			displayName: e
		}));
	}
	async listIdentifierExamples(e, t) {
		let n = this.#t.identifiers ?? [{
			name: "column",
			path: this.#t.matrix?.columnIdsPath ?? "var_names",
			primary: !0
		}];
		return Promise.all(n.map(async (n) => {
			let r = gr(await this.#h(n.path, t), e);
			return xb({
				name: n.name,
				primary: n.primary,
				caseInsensitive: n.caseInsensitive,
				stripVersionSuffix: n.stripVersionSuffix,
				examples: r
			});
		}));
	}
	async resolveColumns(e, t) {
		let n = await this.#f(t), r = await this.#l(t), i = [], a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
		for (let t of e) {
			let e = String(t).trim(), s = n.get(e) ?? n.get(e.toLowerCase());
			if (!s || s.size === 0) {
				a.add(t);
				continue;
			}
			if (s.size > 1) {
				o.add(t);
				continue;
			}
			let c = r[Array.from(s)[0]];
			i.includes(c) || i.push(c);
		}
		return {
			columnIds: i,
			missing: Array.from(a),
			ambiguous: Array.from(o)
		};
	}
	async fetchColumns(e, t) {
		let n = await this.#c(), r = await this.#u(t), i = await this.#d(t), a = new Map(r.map((e, t) => [e, t])), o = e.sampleIds.filter((e) => a.has(e));
		if (o.length === 0) throw Error("Metadata source rows do not match any sample ids in the current view.");
		for (let t of e.columnIds) if (this.#g(t)) throw Error("Column \"" + t + "\" is excluded by metadata source configuration.");
		let s = o.map((e) => ({ sample: e }));
		for (let r of e.columnIds) {
			let e = i.get(r);
			if (e === void 0) throw Error("Column \"" + r + "\" was not found in Zarr metadata source.");
			let c = vb(await ib(n, [zy(null), e], t ? { opts: { signal: t } } : void 0));
			for (let e = 0; e < o.length; e++) {
				let t = a.get(o[e]);
				s[e][r] = c[t];
			}
		}
		let c = jn(e.sampleIds, s);
		if ("error" in c) {
			let e = c.error[0];
			throw Error("Invalid metadata source payload: " + String(e.message));
		}
		let l = mr(this.#e, e.columnIds), u = e.groupPath ?? this.#e.groupPath, d = Zn(s, l, this.#e.attributeGroupSeparator, u);
		return e.replace !== void 0 && (d.replace = e.replace), d;
	}
	async #c() {
		let e = _b(this.#t.matrix?.valuesPath ?? "X");
		return gb(ky(this.#n).resolve(e), { kind: "array" });
	}
	async #l(e) {
		return this.#r ||= this.#h(this.#t.matrix?.columnIdsPath ?? "var_names", e), this.#r;
	}
	async #u(e) {
		return this.#i ||= this.#m(this.#t.matrix?.rowIdsPath ?? "obs_names", e).then((e) => e.map((e) => String(e ?? ""))), this.#i;
	}
	async #d(e) {
		return this.#a ||= this.#l(e).then((e) => new Map(e.map((e, t) => [e, t]))), this.#a;
	}
	async #f(e) {
		return this.#o ||= this.#p(e), this.#o;
	}
	async #p(e) {
		let t = await this.#l(e), n = /* @__PURE__ */ new Map();
		for (let e = 0; e < t.length; e++) this.#g(t[e]) || yb(n, t[e], e);
		for (let r of this.#t.identifiers ?? []) {
			let i = await this.#m(r.path, e);
			if (i.length !== t.length) throw Error("Identifier array \"" + r.path + "\" does not match the number of matrix columns.");
			for (let e = 0; e < i.length; e++) this.#g(t[e]) || yb(n, i[e], e, { stripVersionSuffix: r.stripVersionSuffix });
		}
		return n;
	}
	async #m(e, t) {
		return vb(await ib(await gb(ky(this.#n).resolve(_b(e)), { kind: "array" }), [zy(null)], t ? { opts: { signal: t } } : void 0));
	}
	async #h(e, t) {
		return (await this.#m(e, t)).map((e) => String(e));
	}
	#g(e) {
		return this.#s.has(e);
	}
};
function xb(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceAdapters.js
async function Sb(e, t) {
	try {
		return await Ae(e, { signal: t });
	} catch (t) {
		if (t instanceof ue && t.kind === "json") throw Error("Invalid JSON in metadata source import " + e + ": " + t.message, { cause: t });
		let n = t instanceof Error ? t.message : String(t);
		throw Error("Could not load metadata source import from " + e + ": " + n, { cause: t });
	}
}
function Cb(e) {
	if ("columnDefs" in e) {
		let t = e.id ?? e.name ?? "(unnamed source)";
		throw Error("Metadata source \"" + t + "\" uses removed property \"columnDefs\". Use \"attributes\" instead.");
	}
	if (e.backend.backend === "zarr" && "synonymIndex" in e.backend) {
		let t = e.id ?? e.name ?? "(unnamed source)";
		throw Error("Metadata source \"" + t + "\" uses removed property \"backend.synonymIndex\". Use \"backend.identifiers\" instead.");
	}
}
function wb(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Metadata source import " + t + " must resolve to a single source object.");
	if ("import" in e) throw Error("Nested metadata source imports are not supported: " + t);
	if ("backend" in e) return e;
	throw Error("Metadata source import \"" + t + "\" is missing required property \"backend\".");
}
function Tb(e, t) {
	if (e.backend.backend === "data") {
		let n = e.backend.data;
		return n && typeof n == "object" && !Array.isArray(n) && "url" in n && typeof n.url == "string" ? {
			...e,
			backend: {
				...e.backend,
				data: {
					...n,
					url: dn(t, n.url)
				}
			}
		} : e;
	}
	return "url" in e.backend && typeof e.backend.url == "string" ? {
		...e,
		backend: {
			...e.backend,
			url: dn(t, e.backend.url)
		}
	} : e;
}
async function Eb(e, t = {}) {
	let n = e?.sources ?? [], r = t.loadJson ?? Sb;
	return Promise.all(n.map(async (e) => {
		if (!("import" in e)) return Cb(e), e;
		let n = dn(t.baseUrl, e.import.url), i = Tb(wb(await r(n, t.signal), n), n);
		return Cb(i), i;
	}));
}
function Db(e, t) {
	if (e.length === 0) throw Error("No metadata sources are configured.");
	if (t !== void 0) {
		let n = e.filter((e) => e.id === t);
		if (n.length === 0) throw Error("Metadata source \"" + t + "\" was not found.");
		if (n.length > 1) throw Error("Metadata source id \"" + t + "\" is not unique.");
		return n[0];
	}
	if (e.length !== 1) throw Error("Metadata source id is required when multiple sources are configured.");
	return e[0];
}
async function Ob(e, t = {}) {
	if (e.backend.backend === "data") return new vr(e, t);
	if (e.backend.backend === "figwig") {
		let { default: n } = await import("./figWigMetadataSourceAdapter-BxzYSKSp.js");
		return new n(e, t);
	}
	if (e.backend.backend === "zarr") return new bb(e, t);
	throw Error("Metadata backend \"" + e.backend.backend + "\" is not implemented yet.");
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceInitialLoad.js
function kb(e) {
	return e.initialLoad === void 0 ? e.backend.backend === "data" && "*" : e.initialLoad;
}
async function Ab(e, t, n) {
	let r = kb(e);
	return r === !1 ? [] : r === "*" ? (await t.listColumns(n)).map((e) => e.id) : (await t.resolveColumns(r, n)).columnIds;
}
function jb(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 100) t.push(e.slice(n, n + 100));
	return t;
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceSummaries.js
var Mb = 3;
async function Nb(e, t = {}) {
	let n = e.filter((e) => kb(e) === !1);
	return (await Promise.allSettled(n.map((e) => Pb(e, t)))).map((e) => {
		if (e.status === "rejected") throw e.reason;
		return e.value;
	});
}
async function Pb(e, t) {
	if (!t.getAdapter) throw Error("Metadata source summary adapter is required.");
	let n = await (await t.getAdapter(e)).listIdentifierExamples(t.maxExamples ?? Mb, t.signal);
	return Ib({
		sourceId: e.id,
		name: e.name,
		description: e.description,
		attributeDefaults: Fb(e),
		identifiers: n
	});
}
function Fb(e) {
	let t = e.attributes?.[""];
	if (t) return Ib({
		dataType: t.type,
		description: t.description
	});
}
function Ib(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceRuntimeState.js
var Lb = /* @__PURE__ */ new WeakMap(), Rb = class {
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	#i;
	constructor(e, t = {}) {
		this.#e = e, this.#t = t;
	}
	getSources() {
		if (!this.#n) {
			let e = { ...this.#t };
			delete e.signal, this.#n = Eb(this.#e.spec.metadata, {
				...e,
				baseUrl: this.#t.baseUrl ?? this.#e.getBaseUrl()
			}).catch((e) => {
				throw this.#n = void 0, e;
			});
		}
		return this.#n;
	}
	async getSource(e) {
		return Db(await this.getSources(), e);
	}
	getAdapter(e) {
		let t = this.#r.get(e);
		return t || (t = Ob(e, { baseUrl: this.#t.baseUrl ?? this.#e.getBaseUrl() }).catch((t) => {
			throw this.#r.delete(e), t;
		}), this.#r.set(e, t)), t;
	}
	getAgentSummaries(e) {
		return this.#i ||= this.getSources().then((t) => Nb(t, {
			getAdapter: (e) => this.getAdapter(e),
			signal: e
		})).catch((e) => {
			throw this.#i = void 0, e;
		}), this.#i;
	}
};
function zb(e, t) {
	return new Rb(e, t);
}
function Bb(e) {
	let t = Lb.get(e);
	return t || (t = zb(e), Lb.set(e, t)), t;
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataIdentitySource.js
var Vb = class extends on {
	#e;
	#t;
	#n = new AbortController();
	constructor(e, t) {
		super(t), this.#e = t, this.#t = e, this.registerDisposer(() => this.#n.abort());
	}
	get label() {
		return "metadataIdentitySource";
	}
	async load() {
		if (this.disposed) return;
		let e = this.#n.signal;
		this.setLoadingStatus("loading");
		try {
			let t = Bb(this.#e), n = await t.getSource(this.#t.metadataSource);
			e.throwIfAborted();
			let r = await t.getAdapter(n);
			e.throwIfAborted();
			let i = await r.listSamples({ displayNameField: this.#t.displayNameField }, e);
			if (e.throwIfAborted(), i.some((e) => e.id === "")) throw Error("Sample identity contains an empty sample id.");
			if (new Set(i.map(({ id: e }) => e)).size !== i.length) throw Error("The sample data contains duplicate sample ids!");
			this.reset(), this.publishFileRows({ type: "file" }, [i]), this.complete(), this.setLoadingStatus("complete");
		} catch (e) {
			throw this.disposed || this.setLoadingStatus("error", String(e)), e;
		}
	}
}, Hb = class extends F {
	static properties = {
		...super.properties,
		sampleView: {},
		level: { type: Number },
		limit: { type: Number },
		order: {}
	};
	constructor() {
		super(), this.sampleView = null, this.level = 1, this.limit = 5, this.order = "descending";
	}
	firstUpdated() {
		super.firstUpdated?.(), this.dialogTitle = this.sampleView.sampleHierarchy.groupMetadata.length > 1 ? "Retain ranked groups by size at this level" : "Retain ranked groups by size";
	}
	renderBody() {
		return M`
            <div class="gs-form-group">
                <p>
                    Keep the selected number of groups separately within each
                    ancestor group.
                </p>
                <label>Rank order:</label>
                <select
                    .value=${this.order}
                    @change=${(e) => {
			let t = e.currentTarget;
			this.order = t.value;
		}}
                >
                    <option value="descending">Largest groups</option>
                    <option value="ascending">Smallest groups</option>
                </select>
            </div>
            <div class="gs-form-group">
                <label>Number of groups to retain:</label>
                <input
                    autofocus
                    type="number"
                    min="1"
                    .valueAsNumber=${this.limit}
                    @change=${(e) => {
			this.limit = e.currentTarget.valueAsNumber;
		}}
                />
            </div>
        `;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => this.finish({ ok: !1 })), this.makeButton("Retain", () => this.#e(), {
			iconDef: P,
			isPrimary: !0,
			disabled: !Number.isFinite(this.limit) || this.limit < 1
		})];
	}
	#e() {
		this.sampleView.provenance.store.dispatch(this.sampleView.actions.retainGroupsByRank({
			level: this.level,
			measure: "size",
			limit: this.limit,
			order: this.order
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-retain-groups-by-rank-dialog", Hb);
function Ub(e, t) {
	return L("gs-retain-groups-by-rank-dialog", (n) => {
		n.sampleView = e, n.level = t, n.limit = 5, n.order = "descending";
	});
}
//#endregion
//#region ../app/src/sampleView/groupDialogs/retainGroupsBySizeDialog.js
var Wb = class extends F {
	static properties = {
		...super.properties,
		sampleView: {},
		level: { type: Number },
		operator: {},
		operand: {}
	};
	constructor() {
		super(), this.sampleView = null, this.level = 1, this.operator = "gte", this.operand = void 0;
	}
	firstUpdated() {
		super.firstUpdated?.(), this.dialogTitle = this.sampleView.sampleHierarchy.groupMetadata.length > 1 ? "Retain groups by size at this level" : "Retain groups by size";
	}
	#e(e) {
		this.operator = e.operator, this.operand = e.operand;
	}
	renderBody() {
		return M`
            <div class="gs-form-group">
                <p>Keep groups where size matches:</p>
                <gs-threshold-comparison-input
                    autofocus
                    .operator=${this.operator}
                    .operand=${this.operand}
                    .placeholder=${"Enter sample-count threshold"}
                    @change=${(e) => this.#e(e)}
                ></gs-threshold-comparison-input>
            </div>
        `;
	}
	renderButtons() {
		return [this.makeButton("Cancel", () => this.finish({ ok: !1 })), this.makeButton("Retain", () => this.#t(), {
			iconDef: P,
			isPrimary: !0,
			disabled: !ha(this.operand)
		})];
	}
	#t() {
		if (!ha(this.operand)) throw Error("Group size threshold is missing.");
		this.sampleView.provenance.store.dispatch(this.sampleView.actions.retainGroupsBySize({
			level: this.level,
			measure: "size",
			operator: this.operator,
			operand: this.operand
		})), this.finish({ ok: !0 });
	}
};
customElements.define("gs-retain-groups-by-size-dialog", Wb);
function Gb(e, t) {
	return L("gs-retain-groups-by-size-dialog", (n) => {
		n.sampleView = e, n.level = t, n.operator = "gte", n.operand = void 0;
	});
}
//#endregion
//#region ../app/src/sampleView/sampleGroupView.js
var Kb = { step: 24 }, qb = class extends Se {
	#e = !0;
	constructor(e, t) {
		super({
			name: "sample-groups",
			title: {
				text: "Groups",
				orient: "none"
			},
			configurableVisibility: !0,
			width: Kb,
			datasets: { groups: [] },
			data: { name: "groups" },
			transform: [
				{
					type: "filter",
					expr: "datum._depth > 0"
				},
				{
					type: "formula",
					as: "_title",
					expr: "datum.title || datum.name"
				},
				{
					type: "formula",
					as: "_NA",
					expr: "datum._title === null"
				},
				{
					type: "formula",
					as: "_title",
					expr: "datum._title !== null ? datum._title: 'NA'"
				}
			],
			encoding: {
				y: { value: { expr: "_sampleRowAnchor" } },
				y2: { value: { expr: "_sampleRowAnchor" } },
				yOffset: {
					expr: "datum.startRank * _sampleRowStep + datum.firstLeaf * _sampleRowGap - _sampleRowSummaryHeight",
					type: "quantitative",
					scale: null
				},
				y2Offset: { expr: "datum.endRank * _sampleRowStep + datum.lastLeaf * _sampleRowGap" },
				x: {
					field: "_depth",
					type: "ordinal",
					scale: {
						align: 0,
						paddingInner: .2272727,
						paddingOuter: 0
					},
					axis: null
				}
			},
			layer: [{
				title: "Group",
				mark: {
					type: "rect",
					clip: !0,
					color: "#e8e8e8",
					cornerRadiusBottomLeft: 14,
					cornerRadiusTopLeft: 14
				}
			}, {
				mark: {
					type: "text",
					clip: !0,
					angle: -90,
					paddingY: 5,
					tooltip: null
				},
				encoding: {
					text: { field: "_title" },
					opacity: {
						field: "_NA",
						type: "nominal",
						scale: {
							type: "ordinal",
							domain: [!1, !0],
							range: [1, .3]
						}
					}
				}
			}]
		}, e.context, t, t, "sample-groups"), this.sampleView = e, this.addInteractionListener("contextmenu", this.#t.bind(this));
	}
	#t(e) {
		let t = this.#n(), n = t?.length ?? this.#r(e.point);
		n ? kg({ items: this.#i(n, t) }, e.mouseEvent) : e.mouseEvent.preventDefault();
	}
	#n() {
		let e = this.context.getCurrentHover();
		if (!e?.datum._rawGroup) return;
		let t = e.datum._rawGroup;
		for (let e of Yp(this.sampleView.sampleHierarchy.rootGroup)) if (e.at(-1) === t) return e.slice(1);
	}
	#r(e) {
		let t = this.sampleView.sampleHierarchy.groupMetadata.length;
		return Jb(e.x - this.coords.x, this.coords.width, t);
	}
	#i(e, t) {
		let n = this.sampleView, r = n.provenance.store, i = n.sampleHierarchy.groupMetadata.length, a = i > 1, o = (e, t) => {
			let i = n.provenance.getActionInfo(e);
			return {
				label: t ?? i.title,
				icon: i.icon,
				callback: () => r.dispatch(e)
			};
		}, s = [{
			label: Yb(this.#o()[e], e, i),
			type: "header"
		}];
		if (t) {
			let e = t.at(-1), r = n.actions.removeGroup({ path: t.map((e) => e.name) });
			s.push(o(r, Xb(e.title ?? e.name)));
		}
		return s.push({
			icon: P,
			label: "Retain groups",
			submenu: [{
				icon: P,
				label: a ? "Ranked groups by size at this level..." : "Ranked groups by size...",
				callback: () => Ub(n, e)
			}, {
				icon: P,
				label: a ? "Groups by size threshold at this level..." : "Groups by size threshold...",
				callback: () => Gb(n, e)
			}]
		}, {
			...o(n.actions.ungroup({ level: e }), Zb(i)),
			icon: ei
		}), s;
	}
	async initializeChildren() {
		await super.initializeChildren(), this.registerSizeInvalidation();
	}
	isConfiguredVisible() {
		return this.#e && super.isConfiguredVisible();
	}
	updateGroups() {
		let e = this.sampleView.locationManager.getLocations()?.groups ?? [], t = e.some((e) => e.key.depth > 0);
		this.#a(t);
		let n = this.#o(), r = e.map((e) => ({
			...this.sampleView.locationManager.getGroupSampleBounds(e.key.group),
			_depth: e.key.depth,
			_rawGroup: e.key.group,
			attribute: n[e.key.depth],
			name: e.key.group.name,
			title: e.key.group.title,
			...e.key.group.generatedTitle ? { interval: e.key.group.generatedTitle } : {},
			n: e.key.n
		}));
		tt(this, "groups", r);
	}
	#a(e) {
		this.#e !== e && (this.#e = e, this.invalidateSizeCache(), this.context.requestVisibilityRefresh?.());
	}
	#o() {
		let e = document.createElement("div");
		return [null, ...this.sampleView.sampleHierarchy.groupMetadata].map((t) => {
			if (!t) return "unknown";
			let n = this.sampleView.compositeAttributeInfoSource.getAttributeInfo(t.attribute).title;
			return n ? Nr(n) ? n : (Ge(n, e), e.textContent.replace(/\s+/g, " ").trim()) : "unknown";
		});
	}
};
function Jb(e, t, n) {
	if (!(n < 1 || t <= 0 || e < 0 || e >= t)) return Math.floor(e / t * n) + 1;
}
function Yb(e, t, n) {
	return n > 1 ? `${e} (level ${t})` : e;
}
function Xb(e) {
	return `Remove group ${e}`;
}
function Zb(e) {
	return e > 1 ? "Ungroup from this level" : "Ungroup";
}
//#endregion
//#region ../app/src/state/provenanceBaseline.js
var Qb = "/__baseline__";
function $b(e) {
	return !!e && e.type.endsWith("/__baseline__");
}
function ex(e, t) {
	e.dispatch(Df.clearHistory()), e.dispatch({ type: t + Qb });
}
//#endregion
//#region ../app/src/sampleView/compositeAttributeInfoSource.js
var tx = class {
	constructor() {
		this.attributeInfoSourcesByType = {};
	}
	addAttributeInfoSource(e, t) {
		this.attributeInfoSourcesByType[e] = t;
	}
	removeAttributeInfoSource(e, t) {
		t && this.attributeInfoSourcesByType[e] !== t || delete this.attributeInfoSourcesByType[e];
	}
	getAttributeInfo(e) {
		let t = this.attributeInfoSourcesByType[e.type];
		if (!t) throw new _v("Cannot find attribute info source for: " + JSON.stringify(e));
		let n = t(e);
		if (n) return n;
		throw new _v("Unknown attribute: " + JSON.stringify(e));
	}
}, nx = class {
	#e = {
		revision: 0,
		facetIds: []
	};
	#t = {
		topology: this.#e,
		geometryRevision: 0,
		rectangles: /* @__PURE__ */ new Float32Array(),
		overlap: "disjoint"
	};
	#n = /* @__PURE__ */ new Set();
	#r = !1;
	getSnapshot() {
		if (this.#r) throw Error("Cannot read a disposed placement source.");
		return this.#t;
	}
	replaceTopology(e, t, n = "disjoint") {
		this.#i(), rx(t, e.length);
		let r = Object.freeze({
			revision: this.#e.revision + 1,
			facetIds: Object.freeze(e.map((e) => e ? Object.freeze(Array.from(e)) : void 0))
		});
		this.#e = r, this.#t = Object.freeze({
			topology: r,
			geometryRevision: this.#t.geometryRevision + 1,
			rectangles: vn("placementSourceSnapshot", () => (yn("placementSourceSnapshotBytes", t.byteLength), new Float32Array(t))),
			overlap: n
		});
	}
	replaceGeometry(e, t = this.#t.overlap) {
		this.#i(), rx(e, this.#e.facetIds.length), this.#t = Object.freeze({
			topology: this.#e,
			geometryRevision: this.#t.geometryRevision + 1,
			rectangles: vn("placementSourceSnapshot", () => (yn("placementSourceSnapshotBytes", e.byteLength), new Float32Array(e))),
			overlap: t
		});
	}
	onDispose(e) {
		return this.#i(), this.#n.add(e), () => this.#n.delete(e);
	}
	dispose() {
		if (!this.#r) {
			this.#r = !0;
			for (let e of this.#n) e();
			this.#n.clear();
		}
	}
	#i() {
		if (this.#r) throw Error("Placement source has been disposed.");
	}
};
function rx(e, t) {
	if (!(e instanceof Float32Array) || e.length !== t * 4) throw Error("Placement rectangles must contain four values per entry.");
	for (let t = 0; t < e.length; t += 4) {
		let n = e[t], r = e[t + 1], i = e[t + 2], a = e[t + 3];
		if (!Number.isFinite(n) || !Number.isFinite(r) || !Number.isFinite(i) || !Number.isFinite(a) || i < 0 || a < 0) throw Error("Placement rectangles must contain finite coordinates and non-negative sizes.");
	}
}
//#endregion
//#region ../app/src/sampleView/locationManager.js
var ix = 35, ax = 5, ox = 15, sx = .2, cx = [], lx = class {
	#e = 0;
	#t = Bt();
	#n;
	#r = 0;
	#i = 0;
	#a = new nx();
	#o = /* @__PURE__ */ new Map();
	#s = cx;
	#c = /* @__PURE__ */ new WeakMap();
	#l = -1;
	#u = /* @__PURE__ */ new Float32Array();
	#d = void 0;
	#f;
	#p = 0;
	#m = 0;
	#h = {
		step: 0,
		inset: 0,
		gap: 0,
		origin: 0,
		summary: 0
	};
	#g = 0;
	#_;
	#v = {
		height: 0,
		summaryHeight: 0,
		sampleHierarchy: void 0
	};
	#y = !0;
	#b = 0;
	#x = {
		peekState: 0,
		scrollOffset: 0,
		baseVersion: -1
	};
	#S = {
		baseVersion: -1,
		height: 0,
		peekState: 0,
		scrollOffset: 0,
		sampleCount: 0
	};
	constructor(e) {
		this.#_ = e;
	}
	dispose() {
		this.#t.canceled = !0, this.#n && (this.#_.viewContext.animator.cancelTransition(this.#n), this.#n(performance.now())), this.#a.dispose();
	}
	isCloseup() {
		return this.#e === 1;
	}
	resetLocations() {
		this.#y = !0, this.#d = void 0, this.#b += 1, this.#x.baseVersion = -1;
	}
	reset() {
		this.#e = 0, this.resetLocations();
	}
	getPeekState() {
		return this.#e;
	}
	getOverviewSampleHeight() {
		if (!this.#w()) return 0;
		let e = this.#_.sampleLayout?.sampleSpacingFactor ?? sx;
		return this.#p - 2 * ux(this.#p, e);
	}
	getScrollOffset() {
		return this.#r;
	}
	setScrollOffset(e) {
		let t = Math.max(0, this.#i - this.#_.getHeight());
		this.#r = i(e, 0, t), this.#T();
	}
	getScrollableHeight() {
		return this.#i;
	}
	getScrollMetrics(e, t = 0) {
		return gx({
			viewportHeight: e,
			summaryHeight: t,
			scrollableHeight: this.#i,
			scrollOffset: this.#r,
			peekState: this.#e
		});
	}
	getScrollbarLayout(e, t = 0) {
		let { effectiveViewportHeight: n, contentHeight: r, effectiveScrollOffset: i } = this.getScrollMetrics(e.height, t), a = t ? e.modify({
			y: () => e.y + t,
			height: () => n
		}) : e.modify({ height: () => n });
		return {
			viewportCoords: a,
			contentCoords: a.modify({ height: () => r }),
			effectiveScrollOffset: i
		};
	}
	canScroll(e) {
		return e < 0 && this.#r > 0 || e > 0 && this.#r < this.#i - this.#_.getHeight();
	}
	togglePeek(e, t, n) {
		if (this.#t.canceled || this.#e > 0 && this.#e < 1 || e !== void 0 && e == !!this.#e || !this.getLocations()) return Promise.resolve();
		let r = this.#_.viewContext, i = this.#_.getHeight(), a = {
			requestAnimationFrame: (e) => {
				this.#n = (t) => {
					this.#n = void 0, e(t);
				}, r.animator.requestTransition(this.#n);
			},
			cancelToken: this.#t,
			onUpdate: (e) => {
				this.#e = e ** 2, this.#T(), r.animator.requestRender();
			},
			from: this.#e
		};
		if (this.#e == 0) {
			let e, r = this.#v.summaryHeight, o = r + (this.#_.sampleLayout?.peekGroupSpacing ?? ox);
			if (n) {
				let t = this.#f.sampleIds.indexOf(n), i = this.#f.sampleLeaves[t];
				e = ft(r, this.#m, o, t + .5, i);
			} else {
				let n = this.getSummaryAt(t);
				if (n) {
					let r = this.#f.leaves[n.index];
					e = ft(0, this.#m, o, r.start, n.index) - (n.location.locSize.location - t);
				}
			}
			if (this.#r = e ? e - t : (this.#i - i) / 2, this.#i > i) return $t({
				...a,
				to: 1,
				duration: 500,
				easingFunction: On
			});
			{
				let e = (e) => (1 - (e * 2 - 1) ** 2) * .5;
				return $t({
					...a,
					from: 0,
					to: 1,
					duration: 300,
					easingFunction: e
				});
			}
		}
		return $t({
			...a,
			to: 0,
			duration: 400,
			easingFunction: Re
		});
	}
	getLocations() {
		if (this.#T()) return this.#d;
	}
	getGroupBackgroundRects(e) {
		let t = this.getLocations();
		if (!t) return [];
		let n = t.groups, r = n.map((e) => e.key.depth).reduce((e, t) => Math.max(e, t), 0), i = n.filter((e) => e.key.depth == r), a = this.#_.getSummaryHeight();
		e = e.flatten();
		let o = this.#_.isStickySummaries() && a > 0 ? e.shrink(new zt(a, 0, 0, 0)) : e;
		return [...i.values()].map((t) => ({
			coords: e.modify({
				y: () => {
					let n = t.locSize.location;
					return e.y + n + a;
				},
				height: () => t.locSize.size - a
			}).intersect(o),
			clipRect: o
		}));
	}
	#C() {
		let e = this.#_.getSampleHierarchy().sampleData?.ids ?? cx, t = e.length, n = t * 4, r = this.#s !== e;
		(this.#u.length !== n || r) && (this.#u = new Float32Array(n), this.#o = new Map(e.map((e, t) => [e, t])), this.#a.replaceTopology(e.map((e) => [e]), this.#u), this.#s = e);
		let i = this.#_.getHeight(), a = this.#T();
		if (a && (this.#l !== this.#b || r)) {
			for (let e of this.#d.samples) {
				let t = this.#o.get(e.key);
				t !== void 0 && this.#c.set(e, t);
			}
			this.#l = this.#b;
		}
		(r || this.#S.baseVersion !== this.#b || this.#S.height !== i || this.#S.peekState !== this.#e || this.#S.scrollOffset !== this.#r || this.#S.sampleCount !== t) && (vn("placementComputation", () => {
			let e = this.#u;
			yn("placementComputationSamples", t), yn("placementComputationBytes", e.byteLength), e.fill(0);
			for (let n = 0; n < t; n++) e[n * 4 + 2] = 1;
			if (a && Number.isFinite(i) && i > 0) {
				let t = this.#d.samples;
				for (let n of t) {
					let t = this.#c.get(n);
					t !== void 0 && (e[t * 4] = 0, e[t * 4 + 1] = n.locSize.location / i, e[t * 4 + 2] = 1, e[t * 4 + 3] = n.locSize.size / i);
				}
			}
			this.#a.replaceGeometry(e);
		}), this.#S.baseVersion = this.#b, this.#S.height = i, this.#S.peekState = this.#e, this.#S.scrollOffset = this.#r, this.#S.sampleCount = t);
	}
	getPlacementSource() {
		return this.#C(), this.#a;
	}
	getPlacementIndex(e) {
		return this.#C(), this.#o.get(e);
	}
	getSummaryAt(e) {
		let t = this.getLocations().summaries, n = t.findIndex((t) => _x(t.locSize, e));
		return n >= 0 ? {
			index: n,
			location: t[n]
		} : void 0;
	}
	clipBySummary(e) {
		if (this.#_.isStickySummaries()) {
			let t = this.#_.getSummaryHeight();
			if (t > 0) return e.modify({
				y: () => e.y + t,
				height: () => e.height - t
			});
		}
		return e;
	}
	getBandLayout() {
		if (!this.#T()) return;
		let { step: e, inset: t, gap: n, origin: r, summary: i } = this.#h;
		return {
			sampleIds: this.#f.sampleIds,
			cuts: this.#f.cuts,
			cutRanks: this.#f.cutRanks,
			gap: n,
			inset: t,
			step: e,
			summaryHeight: i,
			origin: r,
			revision: this.#g
		};
	}
	getGroupSampleBounds(e) {
		this.#T();
		let t = this.#f.groupBounds.get(e);
		return {
			startRank: t.start,
			endRank: t.end,
			firstLeaf: t.firstLeaf,
			lastLeaf: t.lastLeaf
		};
	}
	#w() {
		let e = this.#_.getHeight();
		if (!(e > 0)) return !1;
		let t = this.#_.getSampleHierarchy(), n = this.#_.getSummaryHeight();
		if (!this.#y && this.#v.height === e && this.#v.summaryHeight === n && this.#v.sampleHierarchy === t) return !0;
		(this.#y || this.#v.sampleHierarchy?.rootGroup !== t.rootGroup) && (this.#f = dx(qp(t), this.#h)), this.#d = this.#f.locations;
		let r = this.#_.sampleLayout ?? {}, a = this.#f.sampleIds.length, o = this.#f.leaves.length, s = r.groupSpacing ?? ax, c = r.peekGroupSpacing ?? ox;
		return this.#p = a ? Math.max(0, e - o * n - Math.max(0, o - 1) * s) / a : 0, this.#m = r.sampleHeight ?? ix, this.#i = a * this.#m + o * n + Math.max(0, o - 1) * c, this.#r = i(this.#r, 0, Math.max(0, this.#i - e)), this.#v = {
			height: e,
			summaryHeight: n,
			sampleHierarchy: t
		}, this.#y = !1, this.#b += 1, !0;
	}
	#T() {
		if (!this.#w()) return !1;
		let e = this.#e;
		if (this.#x.baseVersion === this.#b && this.#x.peekState === e && this.#x.scrollOffset === this.#r) return !0;
		let t = this.#_.sampleLayout ?? {}, n = this.#v.summaryHeight, r = t.sampleSpacingFactor ?? sx, i = this.#h;
		return i.step = this.#p * (1 - e) + this.#m * e, i.inset = ux(this.#p, r) * (1 - e) + ux(this.#m, r) * e, i.gap = n + (t.groupSpacing ?? ax) * (1 - e) + (t.peekGroupSpacing ?? ox) * e, i.origin = n - e * this.#r, i.summary = n, this.#x = {
			peekState: e,
			scrollOffset: this.#r,
			baseVersion: this.#b
		}, this.#g += 1, this.#_.onLocationUpdate({ sampleHeight: i.step - 2 * i.inset }), !0;
	}
};
function ux(e, t) {
	return e * i(t) * .5 * a(15, 22, e);
}
function dx(e, t) {
	let n = {
		samples: [],
		summaries: [],
		groups: []
	}, r = [], i = [], a = [], o = [], s = [], c = /* @__PURE__ */ new Map();
	for (let l of e) {
		let e = l.at(-1).samples, u = s.length, d = r.length, f = d + e.length;
		u && (a.push(e[0]), o.push(d));
		let p = fx(d, f, u, t);
		s.push(p), n.summaries.push({
			key: l,
			locSize: p.locSize
		});
		for (let a of e) {
			let e = r.length;
			r.push(a), i.push(u), n.samples.push({
				key: a,
				locSize: {
					get location() {
						return ft(t.origin, t.step, t.gap, e, u) + t.inset;
					},
					get size() {
						return t.step - 2 * t.inset;
					}
				}
			});
		}
		l.forEach((e, n) => {
			let r = c.get(e);
			r || (r = Object.assign(fx(d, f, u, t), {
				group: e,
				depth: n
			}), c.set(e, r)), r.end = f, r.lastLeaf = u;
		});
	}
	return Array.from(c.values()).sort((e, t) => e.depth - t.depth).forEach((e, t) => {
		n.groups.push({
			key: {
				index: t,
				group: e.group,
				depth: e.depth,
				n: e.end - e.start
			},
			locSize: e.locSize
		});
	}), {
		locations: n,
		sampleIds: r,
		sampleLeaves: i,
		cuts: a,
		cutRanks: o,
		leaves: s,
		groupBounds: c
	};
}
function fx(e, t, n, r) {
	let i = {
		start: e,
		end: t,
		firstLeaf: n,
		lastLeaf: n,
		locSize: {
			get location() {
				return ft(r.origin, r.step, r.gap, i.start, i.firstLeaf) - r.summary;
			},
			get size() {
				return ft(0, r.step, r.gap, i.end - i.start, i.lastLeaf - i.firstLeaf) + r.summary;
			}
		}
	};
	return i;
}
function px(e, t) {
	let n = t[hx(e, t)];
	return n && _x(n.locSize, e) ? n : void 0;
}
function mx(e, t, n = 0) {
	if (!t?.length || !Number.isFinite(e)) return;
	let r = hx(e - n, t), i = t[Math.max(0, r)], a = t[Math.min(t.length - 1, r + 1)], o = vx(e, i.locSize) <= vx(e, a.locSize) + n ? i : a;
	return o.locSize.size === 0 ? t[hx(o.locSize.location, t, !0) + 1] : o;
}
function hx(e, t, n = !1) {
	let r = 0, i = t.length;
	for (; r < i;) {
		let a = r + i >>> 1, o = t[a].locSize.location;
		o < e || !n && o === e ? r = a + 1 : i = a;
	}
	return r - 1;
}
function gx({ viewportHeight: e, scrollableHeight: t, scrollOffset: n, peekState: r, summaryHeight: i = 0 }) {
	let a = Math.max(0, e - i), o = t || a;
	return {
		peekState: r,
		summaryHeight: i,
		effectiveViewportHeight: a,
		effectiveScrollableHeight: o,
		contentHeight: a + (o - a) * r,
		effectiveScrollOffset: n * r
	};
}
function _x(e, t) {
	return t >= e.location && t < e.location + e.size;
}
function vx(e, t) {
	return _x(t, e) ? 0 : e < t.location ? t.location - e : e - (t.location + t.size);
}
//#endregion
//#region ../app/src/sampleView/specGuards.js
function yx(e) {
	return "samples" in e && Dr(e.samples) && "spec" in e && Dr(e.spec);
}
function bx(e) {
	return e && (ne(e) || v(e)) && "aggregateSamples" in e;
}
//#endregion
//#region ../app/src/sampleView/datumLookup.js
function xx(e, t = e.getDataReadout()) {
	let n = e.getDataAccessor("x"), r = e.getDataAccessor("x2"), i = e.getScaleResolution("x")?.getScale()?.type, a = !(i && u(i)) && !!r;
	return !t || !n ? () => void 0 : (e, i) => {
		let o = t.getFacetRows(Nt(e));
		if (o) return Iterator.from(o).find(a ? (e) => i >= n(e) && i < r(e) : (e) => i == n(e));
	};
}
//#endregion
//#region ../app/src/sampleView/intervalReferenceResolver.js
function Sx(e, t) {
	if ($f(t)) return t;
	if (!ep(t)) throw Error("Unsupported interval reference.");
	if (!e) throw Error("Cannot resolve selection-backed interval because the root view is unavailable.");
	let n = Gt(e, t.selector);
	if (!n) throw Error(`Cannot resolve interval source selection "${t.selector.param}" in import scope ${JSON.stringify(t.selector.scope)}.`);
	let r = n.view.paramRuntime.getValue(t.selector.param);
	if (!r || !ae(r) || !w(r)) throw Error(`Interval source selection "${t.selector.param}" is empty. Create a brush selection before running this action.`);
	let i = r.intervals.x;
	if (!i || i.length !== 2 || typeof i[0] != "number" || typeof i[1] != "number") throw Error(`Interval source selection "${t.selector.param}" must provide a numeric x interval.`);
	return [i[0], i[1]];
}
//#endregion
//#region ../app/src/utils/predicates/featureFilter.js
function Cx(e) {
	let t = e.field;
	if (e.operator === "eq") return (n) => n[t] === e.value;
	if (e.operator === "in") {
		let n = new Set(e.values);
		return (e) => n.has(e[t]);
	}
	{
		let n = mf(e.operator, e.value);
		return (e) => n(e[t]);
	}
}
//#endregion
//#region ../app/src/sampleView/attributeAggregation/attributeAggregation.js
function wx(e) {
	let t = e[0];
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		r < t && (t = r);
	}
	return t;
}
function Tx(e) {
	let t = e[0];
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		r > t && (t = r);
	}
	return t;
}
function Ex(e, t) {
	let n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = t[i];
		n += e[i] * a, r += a;
	}
	if (r !== 0) return n / r;
}
function Dx(e, t) {
	let n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = t[i];
		n += e[i] * a, r += a;
	}
	if (r === 0) return;
	let i = n / r, a = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n] - i;
		a += t[n] * r * r;
	}
	return a / r;
}
function Ox(e) {
	return e.length;
}
//#endregion
//#region ../app/src/sampleView/attributeAggregation/intervalFeatureTraversal.js
function kx(e, t, n, r, i, a, o, s) {
	let c = n.equals(r) ? void 0 : r;
	e.visitMatchingFacetRows(t, n, c, (e, t) => {
		let n = e;
		if (!c) return n >= a && n <= o ? 1 : void 0;
		let r = Ax(n, t, a, o, i);
		return r > 0 ? r : void 0;
	}, s);
}
function Ax(e, t, n, r, i) {
	return i === "endpoints" ? +(e >= n && e <= r || t >= n && t <= r) : i === "encloses" ? e >= n && t <= r ? t - e : 0 : Math.max(0, Math.min(t, r) - Math.max(e, n));
}
function jx(e, t) {
	if (!rt(t)) return t;
	let n = e.getScale(), r = "genome" in n ? n.genome() : void 0;
	if (!r) throw Error("Encountered a chromosomal locus but no genome is available.");
	return r.toContinuous(t.chrom, t.pos);
}
function Mx(e, t, n) {
	let r = jx(e, t[0]), i = jx(e, t[1]);
	if (typeof r != "number" || typeof i != "number") throw Error(n);
	return r <= i ? [r, i] : [i, r];
}
//#endregion
//#region ../app/src/sampleView/attributeAggregation/attributeAccessors.js
function Nx(e, t, n) {
	if ("interval" in t) {
		let r = Sx(n, t.interval);
		return [jx(e, r[0]), jx(e, r[1])];
	}
	if ("locus" in t) {
		let n = jx(e, t.locus);
		return [n, n];
	}
	throw Error("Unsupported view attribute specifier.");
}
function Px(e, t) {
	let n = e.getEncoding()?.x?.type;
	if ("aggregation" in t && (!n || ![
		"quantitative",
		"index",
		"locus"
	].includes(n))) throw Error("Interval aggregation requires an x encoding of type quantitative, index, or locus!");
	let r = e.getScaleResolution("x"), i = e.getLayoutAncestors().at(-1), a = e.getDataReadout(), o = e.getDataAccessor("x"), s = e.mark?.defaultHitTestMode ?? "intersects", c = e.getDataAccessor("x2");
	if (!a || !o) return () => void 0;
	let l, u = () => (l ||= Nx(r, t, i), l);
	if (!("aggregation" in t)) {
		let n = xx(e, a);
		return (e) => {
			let r = u();
			return n(e, r[0])?.[t.field];
		};
	}
	let d = (e) => e[t.field], f = t.featureFilter ? Cx(t.featureFilter) : () => !0, p, m = () => {
		if (!p) {
			let e = u();
			if (typeof e[0] != "number" || typeof e[1] != "number") throw Error("Interval aggregation requires numeric coordinates!");
			p = e[0] <= e[1] ? e : [e[1], e[0]];
		}
		return p;
	}, h = t.aggregation.op, g = h === "weightedMean" || h === "variance", _ = (e, t, n, r) => {
		let i = d(e);
		i != null && (n.push(i), g && r.push(t));
	};
	return (e) => {
		let [t, n] = m(), r = [], i = [], l = 0;
		switch (kx(a, Nt(e), o, c, s, t, n, (e, t) => {
			f(e) && (l += 1, _(e, t, r, i));
		}), h) {
			case "itemCount": return l;
			case "count": return Ox(r);
			case "min": return wx(r);
			case "max": return Tx(r);
			case "weightedMean": return Ex(r, i);
			case "variance": return Dx(r, i);
			default: throw Error("Unknown aggregation op: " + h);
		}
	};
}
//#endregion
//#region ../app/src/sampleView/attributeAggregation/intervalFormatting.js
function Fx(e, t) {
	let n = e.getScaleResolution("x")?.getScale(), r = "genome" in n ? n.genome() : void 0;
	if (r) {
		let e = t.every(rt) ? r.toContinuousInterval(t) : t;
		return r.formatInterval(e);
	}
	return Xe(t[0]) + " – " + Xe(t[1]);
}
//#endregion
//#region ../app/src/sampleView/viewRef.js
function Ix(e) {
	if (!e.explicitName) throw Error("Cannot create a view reference without an explicit view name.");
	return Ut(e);
}
function Lx(e, t) {
	return typeof t == "string" ? Hx(e, t) : Vx(e, t);
}
function Rx(e) {
	if (!e.explicitName) return;
	let t = Ut(e);
	return JSON.stringify({
		s: t.scope,
		v: t.view
	});
}
function zx(e) {
	let t = /* @__PURE__ */ new Map();
	Kt(e, (e) => {
		let n = Rx(e);
		n && t.set(n, (t.get(n) ?? 0) + 1);
	});
	let n = /* @__PURE__ */ new Set();
	for (let [e, r] of t) r === 1 && n.add(e);
	return n;
}
function Bx(e) {
	return typeof e == "string" ? e : JSON.stringify(e);
}
function Vx(e, t) {
	let n = Qt(e, t);
	if (!n) throw Error("Cannot resolve view selector: " + Bx(t));
	return n;
}
function Hx(e, t) {
	let n = [];
	if (Kt(e, (e) => {
		e.explicitName === t && n.push(e);
	}), n.length === 1) return n[0];
	throw n.length === 0 ? Error("Cannot find view: " + t) : Error("Multiple views named \"" + t + "\" found. Name imports or use a selector object.");
}
//#endregion
//#region ../app/src/viewScopeUtils.js
function Ux(e, t, n) {
	if (!Gx(e, t)) return n;
	let r = qx(t);
	return r.length ? r.join("/") + "/" + n : n;
}
function Wx(e, t) {
	return !Kx(e, t.param) || !Array.isArray(t.scope) || t.scope.length === 0 ? t.param : t.scope.join("/") + "/" + t.param;
}
function Gx(e, t) {
	if (!e || typeof e.visit != "function") return !1;
	let n = t.explicitName;
	if (typeof n != "string" || n.length === 0) return !1;
	let r = 0;
	return Kt(e, (e) => {
		e.explicitName === n && (r += 1);
	}), r > 1;
}
function Kx(e, t) {
	if (!e || typeof e.visit != "function") return !1;
	let n = 0;
	for (let r of nn(e)) r.selector.param === t && (n += 1);
	return n > 1;
}
function qx(e) {
	try {
		return Jt(e);
	} catch {
		return [];
	}
}
//#endregion
//#region ../app/src/sampleView/viewAttributeInfoSource.js
function Jx(e, t) {
	let n = t.specifier, i = Lx(e, n.view), a = Ux(e, i, String(i.getTitleText() ?? i.name)), o = "aggregation" in n ? lp(n.aggregation.op, n.field, n.featureFilter) : n.field, s = "aggregation" in n ? Yx(n.aggregation.op, n.field, n.featureFilter) : M`<em class="attribute">${n.field}</em>`, c = "aggregation" in n ? Yx(n.aggregation.op, n.field, n.featureFilter) : M`<em class="attribute">${n.field}</em>`, l = Px(i, n), u = ya(l), d = (e) => {
		if (!e.interval) return u(e);
		if (!e.aggregation) throw Error("Interval values require an aggregation specification!");
		let t = {
			view: n.view,
			field: n.field,
			interval: e.interval,
			aggregation: e.aggregation
		}, r = Px(i, t);
		return e.sampleIds.map((t) => r(t, e.sampleHierarchy));
	}, f = Object.entries(i.getEncoding()).find(([e, t]) => "field" in t && t.field == n.field), p = f?.[0], m = f?.[1];
	if (!m && !("aggregation" in n)) throw Error(`Cannot resolve field '${n.field}' in view '${i.name}'`);
	if (!m && "aggregation" in n && n.aggregation.op !== "count" && n.aggregation.op !== "itemCount") throw Error(`Aggregation '${n.aggregation.op}' requires a field definition for '${n.field}' in view '${i.name}'`);
	let h = p && r(p) ? i.getScaleResolution(p).getScale() : void 0, g = m && "scale" in m && m.scale && typeof m.scale == "object" ? m.scale : void 0, _ = m && "type" in m ? m.type : void 0, v = "aggregation" in n ? "quantitative" : _, y, b;
	if ("ensureViewAttributeAvailability" in e) {
		let t = e;
		y = (e) => t.ensureViewAttributeAvailability(n, e), b = (e) => t.awaitViewAttributeProcessed(n, e);
	}
	let x = (() => {
		if (Qf(n)) {
			if ($f(n.interval)) return M`in
                    <span class="interval"
                        >${Fx(i, n.interval)}</span
                    >`;
			if (ep(n.interval)) {
				let t = Wx(e, n.interval.selector);
				return M`in
                    <span class="interval"
                        >selection <strong>${t}</strong></span
                    >`;
			}
			throw Error("Unsupported interval reference.");
		}
		if ("locus" in n) return M`at
                <span class="locus"
                    >${Zx(n.locus)}</span
                >`;
		throw Error("Unsupported view attribute specifier.");
	})();
	return {
		name: o,
		attribute: t,
		title: M`${c}
            <span class="viewTitle">(${a})</span>
            ${x}`,
		accessor: l,
		valuesProvider: d,
		type: v,
		ensureAvailability: y,
		awaitProcessed: b,
		scale: h,
		scaleSpec: g,
		emphasizedName: s,
		description: m?.description
	};
}
function Yx(e, t, n) {
	if (e === "itemCount") {
		let t = n ? M`(where ${Xx(n)})` : "";
		return M`${ip(e)}${t}`;
	}
	if (e === "count") {
		let r = n ? M` where ${Xx(n)}` : "";
		return M`${ip(e)}(<em class="attribute"
                >${t}</em
            >${r})`;
	}
	let r = n ? M` where ${Xx(n)}` : "";
	return M`${rp(e)}(<em class="attribute">${t}</em
        >${r})`;
}
function Xx(e) {
	return e.operator === "in" ? M`<em class="attribute">${e.field}</em> in
            {${Tm(e.values, (e, t) => M`${t > 0 ? ", " : ""}<strong
                            >${sp(e)}</strong
                        >`)}}` : M`<em class="attribute">${e.field}</em>
        ${op(e.operator)}
        ${sp(e.value)}`;
}
function Zx(e) {
	return rt(e) || typeof e == "number" ? Xe(e) : String(e);
}
//#endregion
//#region ../app/src/sampleView/sampleLabelTooltip.js
var Qx = "app:sample-label";
function $x(e = me) {
	return (t, n, r, i) => {
		let a = i?.tooltipRows ?? _e(t);
		return e(t, n, r, {
			...i,
			tooltipRows: a.map((e) => {
				let t = e.sourceField ?? e.key;
				return typeof e.value == "string" && (t === "id" || t === "displayName") ? {
					...e,
					formatted: !0
				} : e;
			})
		});
	};
}
//#endregion
//#region ../app/src/sampleView/sampleLabelView.js
var eS = "SAMPLE_NAME", tS = "_labelWidth", nS = "_labelTitle", rS = "_labelTitleWidth", iS = Object.freeze({
	name: "sample",
	title: M`<em class="attribute">Sample</em>`,
	emphasizedName: M`<em class="attribute">Sample</em>`,
	attribute: { type: eS },
	accessor: (e) => e,
	valuesProvider: ya((e) => e),
	type: "identifier",
	scale: void 0
}), aS = class extends Te {
	#e;
	#t;
	#n;
	constructor(e, t) {
		super(oS(e.spec.samples, e.spec.metadata), e.context, t, t, "metadata-sample-label"), this.#e = e, this.#t = e.spec.samples.labelLength == null, this.#n = () => iS, e.compositeAttributeInfoSource.addAttributeInfoSource(eS, this.#n), this.addInteractionListener("contextmenu", this.handleContextMenu.bind(this)), this.registerDisposer(hv(e.provenance.store, (e) => e.provenance.present.sampleView.sampleData, (e) => {
			this.#r(Object.values(e?.entities ?? {}));
		})), this.registerDisposer(this._addBroadcastHandler("subtreeDataReady", () => this.#i()));
	}
	#r(e) {
		let t = cS(this.#e.spec.samples) ?? "";
		tt(this, "samples", e.map((e) => ({
			id: e.id,
			displayName: e.displayName ?? e.id,
			[nS]: t
		}))), this.#i();
	}
	arrange(e, t, n = {}) {
		if (!this.isConfiguredVisible()) return;
		let r = sn(this.#e.locationManager.clipBySummary(t), !0, !0), i = ln(cn(n), r);
		super.arrange(e, t, {
			...n,
			clip: i
		});
	}
	#i() {
		let e = this.getDataReadout();
		if (!this.#t || !e?.isPublicationReady()) return;
		let t = sS(e);
		this.spec.width !== t && (this.spec.width = t, this.invalidateSizeCache(), this.context.requestLayoutReflow());
	}
	handleContextMenu(e) {
		let t = this.#e.findSampleForMouseEvent(e);
		if (!t) {
			e.mouseEvent.preventDefault();
			return;
		}
		let n = [this.#e.makePeekMenuItem(e.point.y - this.#e.childCoords.y, t.id), Tg];
		n.push(...Ig(M`Sample: <strong>${t.displayName}</strong>`, iS, t.id, this.#e)), kg({ items: n }, e.mouseEvent);
	}
	dispose() {
		super.dispose(), this.#e.compositeAttributeInfoSource.removeAttributeInfoSource(eS, this.#n);
	}
};
function oS(e, t) {
	let n = cS(e), { labelLength: r, labelOverflow: i = "squeeze" } = e, a = i === "fade", o = i === "ellipsis" && r != null, s = o ? "_sidebarLabel" : "displayName", c = e.labelAlign ?? "left", l = {
		fontSize: e.labelFontSize ?? 11,
		font: e.labelFont,
		fontStyle: e.labelFontStyle,
		fontWeight: e.labelFontWeight
	}, u = [{
		type: "measureText",
		field: s,
		as: tS,
		...l
	}, {
		type: "measureText",
		field: nS,
		as: rS,
		fontSize: t?.labelFontSize ?? 11,
		font: t?.labelFont,
		fontStyle: t?.labelFontStyle,
		fontWeight: t?.labelFontWeight
	}];
	o && u.unshift({
		type: "truncateText",
		field: "displayName",
		as: s,
		limit: r,
		...l
	});
	let d = {
		name: "sample-labels",
		datasets: { samples: [] },
		data: { name: "samples" },
		width: r ?? 0,
		configurableVisibility: !0,
		transform: u,
		mark: {
			type: "text",
			baseline: "middle",
			font: l.font,
			size: l.fontSize,
			fontStyle: l.fontStyle,
			fontWeight: l.fontWeight,
			align: c,
			fitToBand: !0,
			flushY: !1,
			yOffset: 0,
			y2Offset: 0,
			...a && {
				squeeze: !0,
				viewportEdgeFadeWidthRight: 12,
				viewportEdgeFadeDistanceRight: 0
			},
			...i !== "squeeze" && { tooltip: { handler: "app:sample-label" } }
		},
		opacity: { expr: "_sampleRowStep > 0 ? 1 : 0" },
		encoding: {
			x: { value: a ? {
				left: 0,
				center: .5,
				right: 1
			}[c] : 0 },
			x2: a ? null : { value: 1 },
			y: {
				field: "id",
				type: "nominal",
				axis: null
			},
			text: { field: s }
		}
	};
	return n !== null && (d.title = {
		text: n,
		orient: "bottom",
		anchor: "start",
		offset: 5,
		font: t?.labelFont,
		fontSize: t?.labelFontSize ?? 11,
		fontStyle: t?.labelFontStyle,
		fontWeight: t?.labelFontWeight
	}), d;
}
function sS(e) {
	let t = 0;
	return e.visitData((e) => {
		t = Math.max(t, Number(e[tS]) || 0, Number(e[rS]) || 0);
	}), Math.ceil(t);
}
function cS(e) {
	return e.labelTitle === void 0 ? "Sample" : e.labelTitle;
}
//#endregion
//#region ../app/src/sampleView/sampleViewSpecNormalizer.js
var lS = "samples.data, samples.attributeGroupSeparator, and samples.attributes", uS = "The " + lS + " properties are deprecated. Use metadata.sources instead.", dS = "samples.metadataSources is deprecated. Use metadata.sources instead.", fS = "Metadata layout properties under samples are deprecated. Use metadata layout properties instead.", pS = "samples.labelTitleText is deprecated. Use samples.labelTitle instead.";
function mS(e) {
	return typeof e == "object" && !!e && ("url" in e || "values" in e);
}
function hS(e) {
	return e.data !== void 0 || e.attributeGroupSeparator !== void 0 || e.attributes !== void 0;
}
function gS(e) {
	let t = {};
	return e.attributeSize !== void 0 && (t.attributeWidth = e.attributeSize), e.attributeSpacing !== void 0 && (t.spacing = e.attributeSpacing), e.attributeLabelFont !== void 0 && (t.labelFont = e.attributeLabelFont), e.attributeLabelFontSize !== void 0 && (t.labelFontSize = e.attributeLabelFontSize), e.attributeLabelFontStyle !== void 0 && (t.labelFontStyle = e.attributeLabelFontStyle), e.attributeLabelFontWeight !== void 0 && (t.labelFontWeight = e.attributeLabelFontWeight), e.attributeLabelAngle !== void 0 && (t.labelAngle = -90 + e.attributeLabelAngle), t;
}
function _S(e) {
	let t = e.data;
	if (!mS(t)) throw Error("Legacy samples.data must be UrlData or InlineData when mapping to metadata.sources.");
	let n = {
		initialLoad: "*",
		excludeColumns: ["displayName"],
		backend: {
			backend: "data",
			data: t,
			sampleIdField: "sample"
		}
	};
	return e.attributeGroupSeparator !== void 0 && (n.attributeGroupSeparator = e.attributeGroupSeparator), e.attributes !== void 0 && (n.attributes = e.attributes), n;
}
function vS(e) {
	for (let t of ["viewportWidth", "viewportHeight"]) {
		let n = e[t];
		if (n && typeof n == "object" && "anchor" in n) throw Error(t + " anchors are not supported on sample views.");
	}
	let t = e.samples ?? {}, n = e.metadata ?? {}, r = [], i = n.sources !== void 0, a = t.metadataSources !== void 0, o = hS(t);
	if (i && a) throw Error("Cannot combine metadata.sources with samples.metadataSources. Use metadata.sources only.");
	if (i && o) throw Error("Cannot combine metadata.sources with legacy sample metadata fields (" + lS + "). Use metadata.sources only.");
	if (a && o) throw Error("Cannot combine samples.metadataSources with legacy sample metadata fields (" + lS + "). Use metadata.sources only.");
	let s = gS(t), c = Object.keys(s).length > 0, l = { ...t }, u = { ...n }, d = !1;
	return t.labelTitleText !== void 0 && t.labelTitle === void 0 && (l.labelTitle = t.labelTitleText, d = !0, r.push(pS)), o ? (l.identity = t.identity ?? {
		data: t.data,
		idField: "sample",
		displayNameField: "displayName"
	}, u.sources = [_S(t)], d = !0, r.push(uS)) : a && (u.sources = t.metadataSources, d = !0, r.push(dS)), c && (Object.assign(u, s, n), d = !0, r.push(fS)), d ? {
		spec: {
			...e,
			samples: l,
			metadata: u
		},
		warnings: r
	} : {
		spec: e,
		warnings: r
	};
}
//#endregion
//#region ../app/src/viewSettingsSlice.js
var yS = { visibilities: {} }, bS = ef({
	name: "viewSettings",
	initialState: yS,
	reducers: {
		setVisibility: (e, t) => {
			e.visibilities[t.payload.key] = t.payload.visibility;
		},
		setViewSettings: (e, t) => ({
			...yS,
			...t.payload ? t.payload : {}
		})
	}
});
//#endregion
//#region ../app/src/configurableVisibilityUtils.js
function xS(e) {
	return e.spec.configurableVisibility;
}
function SS(e) {
	let t = xS(e);
	if (t && typeof t == "object" && typeof t.group == "string" && t.group.length) return t.group;
}
function CS(e) {
	if (e.visibilityIsExpression) return !1;
	let t = xS(e);
	return t === void 0 ? !(e.layoutParent && e.layoutParent.spec && "layer" in e.layoutParent.spec) : t !== !1;
}
function wS(e) {
	return xS(e) !== void 0;
}
function TS(e) {
	return "v:" + JSON.stringify({
		scope: e.scope,
		view: e.view
	});
}
function ES(e) {
	if (typeof e != "string" || !e.startsWith("v:")) return;
	let t = e.slice(2), n;
	try {
		n = JSON.parse(t);
	} catch {
		return;
	}
	if (n && Array.isArray(n.scope) && typeof n.view == "string") return {
		scope: n.scope,
		view: n.view
	};
}
function DS(e) {
	if (e.explicitName) return TS(Ut(e));
}
function OS(e, t) {
	let { visibilities: n } = e ?? {}, r = Object.fromEntries(Array.isArray(n) ? n.filter((e) => e && Array.isArray(e.scope) && typeof e.view == "string" && typeof e.visible == "boolean").map((e) => [TS(e), e.visible]) : Object.entries(n ?? {}).filter(([, e]) => typeof e == "boolean"));
	return { visibilities: t ? kS(t, r) : r };
}
function kS(e, t) {
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let [e, i] of Object.entries(t)) {
		let t = ES(e);
		t || r.add(e), n[t ? TS(t) : e] = i;
	}
	if (e && Object.keys(t).length) {
		let i = /* @__PURE__ */ new Set();
		Kt(e, (e) => {
			let a = e.explicitName, o = DS(e);
			if (!o) return;
			let s = r.has(a);
			s && delete n[a], e.visibilityIsExpression ? delete n[o] : s && (i.has(a) && console.warn(`Legacy visibility key "${a}" matches multiple views. Applying to all matches.`), i.add(a), n[o] ??= t[a]);
		});
	}
	return n;
}
function AS(e, t) {
	let n = Object.entries(kS(e, t.visibilities)).flatMap(([e, t]) => {
		let n = ES(e);
		return n ? [{
			...n,
			visible: t
		}] : [];
	});
	return n.length ? { visibilities: n } : void 0;
}
function jS(e) {
	let t = /* @__PURE__ */ new Map();
	return Kt(e, (n) => {
		if (!n.explicitName || n.visibilityIsExpression) return;
		let r = Ut(n);
		!r.scope.includes("") && Qt(e, r, !0) === n && t.set(n, TS(r));
	}), t;
}
function MS(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let [r, i] of e) {
		if (!CS(r)) continue;
		let e = SS(r);
		if (!e) continue;
		let a = Ut(r), o = Zt(r)?.name && a.scope.length ? a.scope.slice(0, a.scope.length - 1) : a.scope, s = JSON.stringify({
			scope: o,
			group: e
		}), c = t.get(s) ?? {
			groupKey: s,
			members: []
		};
		c.members.push({
			view: r,
			selectorKey: i
		}), t.set(s, c), n.set(i, c);
	}
	return n;
}
function NS(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let { members: r } of new Set(e.values())) {
		let e = !1;
		for (let { view: i, selectorKey: a } of r) (t[a] ?? i.isVisibleInSpec()) && (e && n.add(i), e = !0);
	}
	return n;
}
//#endregion
//#region ../app/src/components/generic/componentStyles.js
var PS = Ie(zl.css()), FS = /* @__PURE__ */ "blues.greens.greys.oranges.purples.reds.blueGreen.bluePurple.greenBlue.orangeRed.purpleBlue.purpleBlueGreen.purpleRed.redPurple.yellowGreen.yellowOrangeBrown.yellowOrangeRed.blueOrange.brownBlueGreen.purpleGreen.purpleOrange.redBlue.redGrey.yellowGreenBlue.redYellowBlue.redYellowGreen.pinkYellowGreen.spectral.viridis.magma.inferno.plasma.cividis.rainbow.sinebow.turbo.browns.tealBlues.teals.warmGreys.goldGreen.goldOrange.goldRed.lightGreyRed.lightGreyTeal.lightMulti.lightOrange.lightTealBlue.darkBlue.darkGold.darkGreen.darkMulti.darkRed.accent.category10.category20.category20b.category20c.dark2.observable10.paired.pastel1.pastel2.set1.set2.set3.tableau10.tableau20".split(".");
function IS(e) {
	let t = document.createElement("canvas");
	t.width = 120, t.height = 14;
	let n = t.getContext("2d"), r = d(e);
	if (!r) throw Error(`Unknown scheme name: ${e}`);
	if (typeof r == "function") {
		let e = r, i = t.width / 20;
		for (let r = 0; r < 20; r++) n.fillStyle = e(r / 19), n.fillRect(Math.floor(r * i), 0, Math.ceil(i), t.height);
	} else if (Array.isArray(r)) {
		let e = r, i = e.length, a = t.width / i;
		for (let r = 0; r < i; r++) n.fillStyle = e[r], n.fillRect(Math.floor(r * a), 0, Math.ceil(a), t.height);
	} else throw Error(`Unknown scheme format for scheme: ${e}`);
	return t.toDataURL();
}
//#endregion
//#region ../app/src/sampleView/metadata/scaleUtils.js
function LS(e, t) {
	if (e === "quantitative") {
		let e = Infinity, n = -Infinity;
		for (let r of t) {
			let t = Number(r);
			Number.isFinite(t) && (t < e && (e = t), t > n && (n = t));
		}
		return e === Infinity ? [] : [e, n];
	}
	let n = /* @__PURE__ */ new Set();
	for (let e of t) e != null && n.add(String(e));
	return Array.from(n);
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/customSelect.js
var RS = class extends N {
	static properties = {
		options: { type: Array },
		value: {},
		label: {
			type: String,
			attribute: "aria-label"
		},
		disabled: { type: Boolean },
		renderOption: { attribute: !1 },
		getValue: { attribute: !1 },
		getLabel: { attribute: !1 },
		_activeIndex: { state: !0 },
		_open: { state: !0 }
	};
	_popoverId;
	_cleanupAutoUpdate;
	constructor() {
		super(), this.options = [], this.value = null, this.label = "Choose an option", this.disabled = !1, this.renderOption = null, this.getValue = (e) => e && typeof e == "object" && "value" in e ? e.value : e, this.getLabel = (e) => e && typeof e == "object" && "label" in e ? String(e.label) : String(e), this._activeIndex = -1, this._open = !1, this._popoverId = `gs-select-${Math.random().toString(36).slice(2)}`, this._cleanupAutoUpdate = null, this.addEventListener("keydown", (e) => {
			e.stopPropagation();
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.#d(), this.#u();
	}
	static styles = [Li, j`
            :host {
                display: inline-block;
                font-size: inherit;
                font-family: inherit;
            }

            .container {
                position: relative;
                display: block;
                min-width: 12em;
            }

            .trigger.btn {
                width: 100%;
                justify-content: flex-start;
                gap: 0.5em;
            }

            .selected-content {
                display: inline-flex;
                align-items: center;
                gap: 0.5em;
                line-height: 1.4;
            }

            .trigger:focus-visible,
            .panel:focus-visible {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            .panel {
                background: var(--gs-control-background, #fff);
                border: 1px solid var(--form-control-border-color);
                border-radius: var(--form-control-border-radius);
                box-shadow: 0px 8px 18px rgba(0, 0, 0, 0.12);
                padding: 0.35em 0.35em;
                max-height: 300px;
                overflow: auto;
                min-width: 100%;
                /* Avoid default focus ring on the container when keyboard-opening */
                outline: none;
            }

            .panel:focus,
            .panel:focus-visible {
                outline: none;
            }

            /* Popover positioned with floating-ui */
            .panel[popover] {
                position: absolute;
                margin: 0;
                inset: unset;
                border: 1px solid var(--form-control-border-color);
            }

            .option {
                display: flex;
                align-items: center;
                gap: 0.5em;
                padding: 0.35em 0.5em;
                border-radius: 0.3em;
                cursor: pointer;
                user-select: none;
            }

            .option:hover {
                background-color: var(--gs-hover-background, #f3f4f6);
            }

            .option[aria-selected="true"] {
                background-color: var(--gs-selected-background, #e9ecef);
            }

            .option.active {
                background-color: var(--gs-selected-background, #eef3ff);
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: -2px;
            }
        `];
	#e() {
		return this.renderRoot.querySelector(`#${this._popoverId}`);
	}
	#t() {
		return this.renderRoot.querySelector(".trigger");
	}
	#n() {
		let e = this.value;
		return this.options.findIndex((t) => this.getValue(t) === e);
	}
	#r() {
		let e = this.#n();
		return e >= 0 ? this.options[e] : null;
	}
	#i(e) {
		let t = this.getValue(e);
		this.dispatchEvent(new zS(t, e));
	}
	#a() {
		this._open = !0;
		let e = this.#n();
		this._activeIndex = e >= 0 ? e : 0, this.updateComplete.then(() => {
			let e = this.#e();
			e && (e.showPopover(), this.#l(), this.#s(), e.focus());
		});
	}
	#o() {
		this._open = !1, this.#u();
		let e = this.#e();
		e && e.hidePopover();
	}
	#s() {
		(this.#e()?.querySelector(`[data-index="${this._activeIndex}"]`))?.scrollIntoView({ block: "nearest" });
	}
	#c() {
		let e = this.#t(), t = this.#e();
		if (!e || !t) return;
		let n = e.getBoundingClientRect();
		t.style.minWidth = `${n.width}px`, wg(e, t, {
			placement: "bottom-start",
			middleware: [xg(4), Cg()]
		}).then(({ x: e, y: n }) => {
			this._open && (t.style.left = `${e}px`, t.style.top = `${n}px`);
		});
	}
	#l() {
		let e = this.#t(), t = this.#e();
		e && t && (this.#u(), this.#c(), this._cleanupAutoUpdate = bg(e, t, () => this.#c()));
	}
	#u() {
		this._cleanupAutoUpdate &&= (this._cleanupAutoUpdate(), null);
	}
	#d() {}
	#f(e) {
		e.preventDefault(), !this.disabled && (this._open ? this.#o() : this.#a());
	}
	#p(e) {
		this.disabled || (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") && (e.preventDefault(), this.#a());
	}
	#m(e) {
		if (e.key === "Escape") e.preventDefault(), this.#o(), this.renderRoot.querySelector(".trigger")?.focus();
		else if (e.key === "Enter") {
			e.preventDefault();
			let t = this._activeIndex;
			if (t >= 0 && t < this.options.length) {
				let e = this.options[t];
				this.value = this.getValue(e), this.#i(e), this.#o(), this.renderRoot.querySelector(".trigger")?.focus();
			}
		} else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
			e.preventDefault();
			let t = e.key === "ArrowDown" ? 1 : -1, n = Math.max(0, Math.min(this.options.length - 1, this._activeIndex + t));
			this._activeIndex = n, this.#s();
		}
	}
	#h(e) {
		if (this.renderOption && e) return M`<span class="selected-content"
                >${this.renderOption(e)}</span
            >`;
		let t = e ? this.getLabel(e) : "";
		return M`<span class="selected-content">${t}</span>`;
	}
	#g(e, t) {
		let n = this.getValue(e) === this.value, r = t === this._activeIndex, i = `${this._popoverId}-opt-${t}`;
		return M`
            <div
                id=${i}
                class=${r ? "option active" : "option"}
                part="option"
                role="option"
                aria-selected=${n ? "true" : "false"}
                tabindex="-1"
                data-index=${t}
                @click=${() => {
			this.value = this.getValue(e), this.#i(e), this.#o(), this.renderRoot.querySelector(".trigger")?.focus();
		}}
                @mousemove=${() => {
			this._activeIndex = t;
		}}
            >
                ${this.renderOption ? this.renderOption(e) : M`${this.getLabel(e)}`}
            </div>
        `;
	}
	render() {
		let e = this.#r(), t = this.label || "Choose an option", n = e == null ? t : `${t}: ${this.getLabel(e)}`, r = this._activeIndex >= 0 ? `${this._popoverId}-opt-${this._activeIndex}` : void 0;
		return M`
            <div class="container">
                <button
                    class="trigger btn"
                    part="trigger"
                    type="button"
                    popovertarget=${this._popoverId}
                    aria-haspopup="listbox"
                    aria-label=${n}
                    aria-expanded=${this._open}
                    ?disabled=${this.disabled}
                    @click=${(e) => this.#f(e)}
                    @keydown=${(e) => this.#p(e)}
                >
                    ${this.#h(e)}
                </button>

                <div
                    id=${this._popoverId}
                    class="panel"
                    part="panel"
                    popover="auto"
                    role="listbox"
                    aria-label=${t}
                    tabindex="0"
                    aria-activedescendant=${r}
                    @keydown=${(e) => this.#m(e)}
                    @toggle=${(e) => {
			e.newState === "closed" && this._open && this.#o();
		}}
                >
                    ${this.options.map((e, t) => this.#g(e, t))}
                </div>
            </div>
        `;
	}
}, zS = class extends Event {
	value;
	option;
	constructor(e, t) {
		super("change", {
			bubbles: !0,
			composed: !0
		}), this.value = e, this.option = t;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/customSelect.js
customElements.define("gs-custom-select", RS);
//#endregion
//#region ../app/src/sampleView/metadata/configureScaleDialog.js
var BS = "#808080";
function VS(e) {
	return e == null ? 2 : 3;
}
function HS(e) {
	return e === "nominal" || e === "ordinal";
}
function US(e, t, n, r) {
	let i = HS(t), a = {
		dataType: t,
		colorMode: "scheme",
		domainMode: "observed",
		scaleType: r.scaleType,
		scheme: r.scheme,
		quantDomain: [],
		quantRange: [],
		domainMid: null,
		domainPairs: [],
		thresholds: [],
		thresholdRange: [],
		unsupportedPiecewise: !1
	};
	if (!e) return i && n.length > 0 ? a.domainPairs = n.map((e) => ({
		domain: String(e),
		range: BS
	})) : !i && n.length === 2 && (a.quantDomain = n), a;
	if (!i && e.type && (a.scaleType = e.type), e.scheme && (a.scheme = e.scheme), e.domainMid != null && (a.domainMid = e.domainMid), e.range && (a.colorMode = "manual"), e.domain && (a.domainMode = "explicit"), !i && e.type === "threshold") return a.colorMode = "manual", a.domainMode = "explicit", a.thresholds = e.domain ?? [], a.thresholdRange = e.range ?? [], a;
	if (!i && Array.isArray(e.domain) && e.domain.length > 2) {
		let t = e.domain, n = Array.isArray(e.range) ? e.range : null, r = e.range == null || n?.length === t.length;
		return t.length === 3 && r ? (a.domainMid = t[1], a.quantDomain = [t[0], t[2]], n && (a.quantRange = n)) : (a.unsupportedPiecewise = !0, a.quantDomain = t, n && (a.quantRange = n)), a;
	}
	if (i) {
		let t = Array.isArray(e.domain) ? e.domain.map((e) => String(e)) : [];
		if (a.colorMode === "manual") {
			let n = e.range ?? [];
			a.domainPairs = t.length > 0 ? t.map((e, t) => ({
				domain: e,
				range: n[t] ?? "#808080"
			})) : n.map((e) => ({
				domain: "",
				range: e
			}));
		} else a.domainPairs = t.map((e) => ({
			domain: e,
			range: BS
		}));
		return a;
	}
	return Array.isArray(e.domain) ? a.quantDomain = e.domain : n.length === 2 && (a.quantDomain = n), e.range && (a.quantRange = e.range), a;
}
function WS(e, t, n, r) {
	let i = n.length === 2, a = i ? Number(n[0]) : 0, o = i ? Number(n[1]) : 1, s = Array.isArray(e) ? [...e] : [];
	s.length === 0 ? s.push(a, o) : s.length === 1 && s.push(o);
	let c = [s[0] ?? a, s[s.length - 1] ?? o], l = VS(r), u = Array.isArray(t) ? [...t] : [];
	if (u.length < l) {
		let e = u[u.length - 1] ?? "#808080";
		for (; u.length < l;) u.push(e);
	} else u.length > l && (u = u.slice(0, l));
	return {
		quantDomain: c,
		quantRange: u
	};
}
function GS(e, t) {
	let n = Math.max(0, e.length + 1), r = [...t];
	if (r.length < n) {
		let e = r[r.length - 1] ?? "#808080";
		for (; r.length < n;) r.push(e);
	} else r.length > n && (r = r.slice(0, n));
	return {
		thresholds: [...e],
		thresholdRange: r
	};
}
function KS(e) {
	if (e.dataType === "quantitative") {
		if (e.scaleType === "threshold") return e.colorMode === "manual" ? e.domainMode === "explicit" ? e.thresholds.length === 0 ? "Add at least one threshold." : e.thresholdRange.length === e.thresholds.length + 1 ? null : "Threshold scales require one more color than thresholds." : "Threshold scales require an explicit domain." : "Threshold scales require manual colors.";
		if (e.unsupportedPiecewise) return "Piecewise quantitative scales support up to three domain stops.";
		if (e.domainMode === "explicit" && e.quantDomain.length !== 2) return "Explicit quantitative domains require min and max values.";
		if (e.colorMode === "manual") {
			let t = VS(e.domainMid);
			if (e.quantRange.length !== t) return "Manual quantitative ranges must match the domain stops.";
		}
		return null;
	}
	if (e.colorMode === "manual" && e.domainMode !== "explicit") return "Manual colors require an explicit domain.";
	if (e.domainMode === "explicit") {
		if (e.domainPairs.length === 0) return "Add at least one domain value.";
		if (e.domainPairs.some((e) => e.domain.trim() === "")) return "All domain values must be filled.";
	}
	return null;
}
function qS(e) {
	let t = {};
	if (e.unsupportedPiecewise) return null;
	if (e.scaleType === "threshold") return t.type = "threshold", e.colorMode !== "manual" || e.domainMode !== "explicit" || e.thresholds.length === 0 || e.thresholdRange.length !== e.thresholds.length + 1 ? null : (t.domain = e.thresholds, t.range = e.thresholdRange, t);
	if (e.scaleType && (t.type = e.scaleType), e.domainMid != null && (t.domainMid = e.domainMid), e.colorMode === "scheme") return e.scheme && (t.scheme = e.scheme), e.domainMode === "explicit" && (t.domain = e.quantDomain), YS(t);
	let n = VS(e.domainMid);
	if (e.quantRange.length !== n) return null;
	if (e.domainMode === "explicit") {
		if (e.quantDomain.length !== 2) return null;
		t.domain = e.quantDomain;
	}
	return t.range = e.quantRange, YS(t);
}
function JS(e) {
	let t = {};
	return e.colorMode === "scheme" ? (e.scheme && (t.scheme = e.scheme), e.domainMode === "explicit" && (t.domain = e.domainPairs.map((e) => e.domain)), YS(t)) : e.domainMode === "explicit" ? (t.domain = e.domainPairs.map((e) => e.domain), t.range = e.domainPairs.map((e) => e.range), YS(t)) : null;
}
function YS(e) {
	return Object.keys(e).length > 0 ? e : void 0;
}
var XS = class extends F {
	static properties = {
		...super.properties,
		dataType: { type: String },
		observedDomain: { type: Array },
		scale: { type: Object },
		colorMode: {
			type: String,
			state: !0
		},
		domainMode: {
			type: String,
			state: !0
		},
		scheme: {
			type: String,
			state: !0
		},
		scaleType: {
			type: String,
			state: !0
		},
		domainPairs: {
			type: Array,
			state: !0
		},
		quantDomain: {
			type: Array,
			state: !0
		},
		quantRange: {
			type: Array,
			state: !0
		},
		domainMid: {
			type: Number,
			state: !0
		},
		thresholds: {
			type: Array,
			state: !0
		},
		thresholdRange: {
			type: Array,
			state: !0
		},
		unsupportedPiecewise: {
			type: Boolean,
			state: !0
		}
	};
	constructor() {
		super(), this.dataType = "quantitative", this.observedDomain = [], this.scale = null, this.dialogTitle = "Configure Scale", this.colorMode = "scheme", this.domainMode = "observed", this.scheme = "", this.scaleType = "", this.domainPairs = [], this.quantDomain = [], this.quantRange = [], this.domainMid = null, this.thresholds = [], this.thresholdRange = [], this.unsupportedPiecewise = !1;
	}
	connectedCallback() {
		super.connectedCallback(), this.#e();
	}
	#e() {
		let e = US(this.scale, this.dataType, this.observedDomain, {
			scheme: this.scheme,
			scaleType: this.scaleType
		});
		this.colorMode = e.colorMode, this.domainMode = e.domainMode, this.scheme = e.scheme, this.scaleType = e.scaleType, this.quantDomain = e.quantDomain, this.quantRange = e.quantRange, this.domainMid = e.domainMid, this.domainPairs = e.domainPairs, this.thresholds = e.thresholds, this.thresholdRange = e.thresholdRange, this.unsupportedPiecewise = e.unsupportedPiecewise, this.scaleType === "threshold" && this.#u();
	}
	static styles = [...super.styles, j`
            .gs-form-section {
                margin-bottom: var(--gs-basic-spacing, 10px);
            }

            .gs-form-section-title {
                font-weight: bold;
                margin-bottom: 0.5em;
            }

            .radio-group {
                display: flex;
                flex-direction: column;
            }

            .radio-group label {
                display: flex;
                align-items: center;
                gap: 0.3em;
            }

            .domain-range-list {
                display: flex;
                flex-direction: column;
                gap: 0.5em;
            }

            .domain-range-row {
                display: flex;
                align-items: center;
                gap: 0.5em;
            }

            .domain-range-row input[type="text"] {
                flex: 1;
            }

            .domain-range-row input[type="color"] {
                width: 50px;
                height: 30px;
            }

            .range-color-pickers {
                display: flex;
                gap: 0.75em;
                flex-wrap: wrap;
                align-items: center;
            }

            .range-color-btn {
                display: inline-flex;
                flex-direction: row;
                align-items: center;
                gap: 0.35em;
                padding: 0.35em 0.9em;
                border-radius: var(--form-control-border-radius);
                background: #f0f0f0;
                white-space: nowrap;
            }

            .range-color-label {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.15em;
            }

            .range-color-label code {
                font-size: 0.8em;
                color: var(--text-muted, #666);
            }

            .icon-btn {
                background: none;
                border: 1px solid var(--form-control-border-color);
                border-radius: var(--form-control-border-radius);
                padding: 0.3em 0.5em;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }

            .icon-btn:hover {
                background-color: var(--button-hover-bg, #f0f0f0);
            }

            .icon-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }

            .domain-inputs {
                display: flex;
                gap: 0.5em;
                align-items: center;
            }

            .domain-inputs input {
                width: 100px;
            }

            .error-msg {
                color: var(--danger-color, #dc3545);
                font-size: 0.85em;
                margin-top: 0.25em;
            }

            .form-input {
                display: block;
                width: 100%;
            }
        `];
	#t() {
		this.domainPairs = [...this.domainPairs, {
			domain: "",
			range: BS
		}];
	}
	#n(e) {
		this.domainPairs = this.domainPairs.filter((t, n) => n !== e);
	}
	#r(e, t, n) {
		this.domainPairs = this.domainPairs.map((r, i) => i === e ? {
			...r,
			[t]: n
		} : r);
	}
	#i(e, t) {
		this.quantRange = this.quantRange.map((n, r) => r === e ? t : n);
	}
	#a(e, t) {
		this.thresholds = this.thresholds.map((n, r) => r === e ? t : n);
	}
	#o(e, t) {
		this.thresholdRange = this.thresholdRange.map((n, r) => r === e ? t : n);
	}
	#s() {
		let e = this.thresholds[this.thresholds.length - 1] ?? 0;
		this.thresholds = [...this.thresholds, e], this.#u();
	}
	#c(e) {
		this.thresholds = this.thresholds.filter((t, n) => n !== e), this.#u();
	}
	#l() {
		if (this.unsupportedPiecewise) return;
		let e = WS(this.quantDomain, this.quantRange, this.observedDomain, this.domainMid);
		(this.quantDomain.length !== e.quantDomain.length || e.quantDomain.some((e, t) => e !== this.quantDomain[t])) && (this.quantDomain = e.quantDomain), (this.quantRange.length !== e.quantRange.length || e.quantRange.some((e, t) => e !== this.quantRange[t])) && (this.quantRange = e.quantRange);
	}
	#u() {
		let e = GS(this.thresholds, this.thresholdRange);
		(this.thresholds.length !== e.thresholds.length || e.thresholds.some((e, t) => e !== this.thresholds[t])) && (this.thresholds = e.thresholds), (this.thresholdRange.length !== e.thresholdRange.length || e.thresholdRange.some((e, t) => e !== this.thresholdRange[t])) && (this.thresholdRange = e.thresholdRange);
	}
	async #d() {
		let e = KS(this.#p());
		if (e) {
			await I(e, {
				title: "Warning",
				type: "warning"
			});
			return;
		}
		let t = this.#f();
		t === null ? await I("Unable to build scale from the current settings.", {
			title: "Warning",
			type: "warning"
		}) : (this.finish({
			ok: !0,
			data: t
		}), this.triggerClose());
	}
	#f() {
		return this.dataType === "quantitative" ? this.#m() : this.#h();
	}
	#p() {
		return {
			dataType: this.dataType,
			colorMode: this.colorMode,
			domainMode: this.domainMode,
			scaleType: this.scaleType,
			scheme: this.scheme,
			quantDomain: this.quantDomain,
			quantRange: this.quantRange,
			domainMid: this.domainMid,
			domainPairs: this.domainPairs,
			thresholds: this.thresholds,
			thresholdRange: this.thresholdRange,
			unsupportedPiecewise: this.unsupportedPiecewise
		};
	}
	#m() {
		return qS(this.#p());
	}
	#h() {
		return JS(this.#p());
	}
	#g() {
		return this.scaleType === "threshold" ? M`` : M`
            <div class="gs-form-group">
                <label for="schemeColorModeRadio">Color Mapping</label>
                <div class="radio-group">
                    ${this.#_("scheme", "Use Color Scheme", "schemeColorModeRadio")}
                    ${this.#_("manual", "Manual Colors", "manualColorModeRadio")}
                </div>
            </div>
        `;
	}
	#_(e, t, n) {
		return M`
            <label>
                <input
                    type="radio"
                    id=${n}
                    name="colorMode"
                    value=${e}
                    ?checked=${this.colorMode === e}
                    @change=${() => this.colorMode = e}
                />
                ${t}
            </label>
        `;
	}
	#v() {
		return M`
            <div class="gs-form-group">
                <label>Color Scheme</label>
                <gs-custom-select
                    class="form-input"
                    .options=${["", ...FS]}
                    .value=${this.scheme}
                    .getLabel=${(e) => e || "Auto"}
                    .renderOption=${(e) => e ? M`<img src=${IS(e)} />
                                  <span>${e}</span>` : M`<span>Auto</span>`}
                    @change=${(e) => {
			this.scheme = e.target.value;
		}}
                >
                </gs-custom-select>
            </div>
        `;
	}
	#y() {
		this.domainMode = "observed", this.dataType === "quantitative" && this.observedDomain.length === 2 && (this.quantDomain = this.observedDomain);
	}
	#b() {
		if (this.domainMode = "explicit", this.dataType === "quantitative" && this.quantDomain.length < 2) {
			let e = this.observedDomain.length === 2 ? this.observedDomain : [0, 1];
			this.quantDomain = [...e];
		}
	}
	#x() {
		let e = this.observedDomain.slice(0, 5), t = this.observedDomain.length > 5;
		return M`<span>
            Observed (${this.observedDomain.length}):
            ${e.map((e) => M`<code>${String(e)}</code> `)}
            ${t ? M`...` : ""}
        </span>`;
	}
	#S() {
		let e = this.scaleType === "threshold";
		return M`
            <div class="gs-form-group">
                <label for="observedDomainRadio">Domain Source</label>
                <div class="radio-group">
                    <label class="checkbox">
                        <input
                            id="observedDomainRadio"
                            type="radio"
                            name="domainMode"
                            value="observed"
                            ?checked=${this.domainMode === "observed"}
                            ?disabled=${e}
                            @change=${() => this.#y()}
                        />
                        Use observed values (updates with data)
                    </label>
                    <label class="checkbox">
                        <input
                            type="radio"
                            name="domainMode"
                            value="explicit"
                            ?checked=${this.domainMode === "explicit"}
                            ?disabled=${e}
                            @change=${() => this.#b()}
                        />
                        Explicit domain (fixed)
                    </label>
                </div>
                ${this.domainMode === "observed" && this.dataType !== "quantitative" ? M`<div
                          style="margin-top: 0.35em; font-size: 0.9em; color: #555;"
                      >
                          ${this.#x()}
                      </div>` : ""}
            </div>
        `;
	}
	#C(e) {
		return M`
            <div class="gs-form-group">
                <label>Domain and Range</label>
                <div class="domain-range-list">
                    ${this.domainPairs.map((t, n) => M`
                            <div class="domain-range-row">
                                <input
                                    type="text"
                                    placeholder="Domain value"
                                    .value=${t.domain}
                                    @input=${(e) => this.#r(n, "domain", e.target.value)}
                                />
                                ${e ? M`
                                          <input
                                              class="btn"
                                              type="color"
                                              .value=${t.range}
                                              @input=${(e) => this.#r(n, "range", e.target.value)}
                                          />
                                      ` : ""}
                                <button
                                    class="icon-btn"
                                    @click=${() => this.#n(n)}
                                    ?disabled=${this.domainPairs.length <= 1}
                                >
                                    ${H(ci).node[0]}
                                </button>
                            </div>
                        `)}
                    <button
                        class="icon-btn"
                        @click=${() => this.#t()}
                    >
                        ${H(Ci).node[0]} Add Value
                    </button>
                </div>
            </div>
        `;
	}
	#w() {
		return M` ${this.#v()} `;
	}
	#T(e = !1) {
		return M`
            <div class="domain-inputs">
                <label style="display:flex;align-items:center;gap:0.4em;">
                    <span>Min</span>
                    <input
                        type="number"
                        .value=${String(this.quantDomain[0] ?? this.observedDomain[0] ?? 0)}
                        ?disabled=${e}
                        @input=${(e) => {
			let t = Number(e.target.value), n = [...this.quantDomain];
			n[0] = t, n.length < 2 && (n[1] = t), this.quantDomain = n;
		}}
                    />
                </label>
                <label style="display:flex;align-items:center;gap:0.4em;">
                    <span>Max</span>
                    <input
                        type="number"
                        .value=${String(this.quantDomain[1] ?? this.observedDomain[1] ?? this.quantDomain[0] ?? this.observedDomain[0] ?? 1)}
                        ?disabled=${e}
                        @input=${(e) => {
			let t = Number(e.target.value), n = [...this.quantDomain];
			n[1] = t, n.length < 2 && (n[0] = t), this.quantDomain = n;
		}}
                    />
                </label>
            </div>
        `;
	}
	#E() {
		return M`
            <div class="gs-form-group">
                <label>Domain Midpoint</label>
                <input
                    type="number"
                    placeholder="Optional: midpoint for diverging scales"
                    .value=${this.domainMid == null ? "" : String(this.domainMid)}
                    @input=${(e) => {
			let t = e.target.value;
			this.domainMid = t === "" ? null : Number(t);
		}}
                />
            </div>
        `;
	}
	#D() {
		return M`
            <div class="gs-form-group">
                <label for="scaleTypeSelect">Scale Type</label>
                <select
                    id="scaleTypeSelect"
                    .value=${this.scaleType}
                    @change=${(e) => {
			let t = e.target.value;
			this.scaleType = t, this.scaleType === "threshold" && (this.colorMode = "manual", this.domainMode = "explicit", this.thresholds.length === 0 && (this.thresholds = [0]), this.#u());
		}}
                >
                    ${[
			["", "Auto"],
			"linear",
			"log",
			"sqrt",
			"pow",
			"symlog",
			"threshold"
		].map((e) => {
			let t = Array.isArray(e) ? e[0] : e, n = Array.isArray(e) ? e[1] : e;
			return M` <option value=${t}>${n}</option> `;
		})}
                </select>
            </div>
        `;
	}
	#O() {
		return this.scaleType === "threshold" ? this.#k() : this.colorMode === "scheme" ? this.#w() : (this.#l(), this.#A());
	}
	#k() {
		return M`
            <div class="gs-form-group">
                <label>Thresholds</label>
                <div class="domain-range-list">
                    ${this.thresholds.map((e, t) => M`
                            <div class="domain-range-row">
                                <input
                                    type="number"
                                    .value=${String(e)}
                                    @input=${(e) => {
			let n = Number(e.target.value);
			this.#a(t, n);
		}}
                                />
                                <button
                                    class="icon-btn"
                                    @click=${() => this.#c(t)}
                                    ?disabled=${this.thresholds.length <= 1}
                                >
                                    ${H(ci).node[0]}
                                </button>
                            </div>
                        `)}
                    <button
                        class="icon-btn"
                        @click=${() => this.#s()}
                    >
                        ${H(Ci).node[0]} Add Threshold
                    </button>
                </div>
            </div>
            <div class="gs-form-group">
                <label>Range colors</label>
                <div class="range-color-pickers">
                    ${this.thresholdRange.map((e, t) => M`
                            <label class="range-color-btn">
                                <span class="range-color-label">
                                    <strong>
                                        ${t === 0 ? "Below" : t === this.thresholdRange.length - 1 ? "Above" : "Between"}
                                    </strong>
                                </span>
                                <input
                                    class="btn"
                                    type="color"
                                    .value=${e}
                                    @input=${(e) => this.#o(t, e.target.value)}
                                />
                            </label>
                        `)}
                </div>
            </div>
        `;
	}
	#A() {
		let e = this.quantDomain[0] ?? this.observedDomain[0] ?? 0, t = this.quantDomain[1] ?? this.observedDomain[1] ?? this.quantDomain[0] ?? 1, n = this.domainMid != null, r = n ? [
			e,
			this.domainMid,
			t
		] : [e, t], i = n ? [
			"Min",
			"Mid",
			"Max"
		] : ["Min", "Max"];
		return M`
            <div class="gs-form-group">
                <label>Range colors</label>
                <div class="range-color-pickers">
                    ${r.map((e, t) => {
			let n = i[t] ?? "", r = e == null ? "" : String(e);
			return M`
                            <label class="range-color-btn">
                                <span class="range-color-label">
                                    <strong>${n}</strong>
                                    ${r ? M`<code>${r}</code>` : ""}
                                </span>
                                <input
                                    class="btn"
                                    type="color"
                                    .value=${this.quantRange[t] ?? "#808080"}
                                    @input=${(e) => this.#i(t, e.target.value)}
                                />
                            </label>
                        `;
		})}
                </div>
            </div>
        `;
	}
	#j() {
		return HS(this.dataType);
	}
	#M() {
		let e = this.domainMode === "explicit";
		return this.colorMode === "scheme" ? M`
                ${this.#v()}
                ${e ? this.#C(!1) : ""}
            ` : e ? this.#C(!0) : M`<div class="gs-alert info">
                Manual colors require an explicit domain.
            </div>`;
	}
	renderBody() {
		if (this.#j()) return M`
                ${this.#S()} ${this.#g()}
                ${this.#M()}
            `;
		{
			let e = this.scaleType === "threshold";
			return M`
                ${this.#D()} ${this.#S()}
                ${this.unsupportedPiecewise ? M`
                          <div class="gs-alert info">
                              This dialog supports up to three domain stops for
                              quantitative piecewise scales. Edit the spec
                              manually to use more.
                          </div>
                      ` : ""}
                ${e ? "" : this.#T(this.domainMode === "observed")}
                ${e ? "" : this.#E()}
                ${this.#g()}
                ${this.#O()}
            `;
		}
	}
	renderFooter() {
		return M`<div>
            ${this.makeButton("Cancel", () => this.triggerClose())}
            ${this.makeButton("Apply", () => this.#d(), {
			disabled: this.unsupportedPiecewise,
			isPrimary: !0
		})}
        </div>`;
	}
};
customElements.define("gs-configure-scale-dialog", XS);
//#endregion
//#region ../app/src/sampleView/metadata/derivedMetadataConfigurator.js
var ZS = class extends N {
	static properties = {
		attributeInfo: { attribute: !1 },
		values: { attribute: !1 },
		existingAttributeNames: { attribute: !1 },
		attributeName: { state: !0 },
		groupPath: { state: !0 },
		_scale: { state: !0 },
		_scaleConfigured: { state: !0 }
	};
	static styles = [
		PS,
		Li,
		j`
            :host {
                display: block;
            }

            .scale-summary {
                display: flex;
                gap: var(--gs-basic-spacing);
                color: var(--gs-muted-color, #666);

                img {
                    display: block;
                }
            }
        `
	];
	constructor() {
		super(), this.attributeInfo = null, this.values = null, this.existingAttributeNames = [], this.attributeName = "", this.groupPath = "", this._scale = null, this._scaleConfigured = !1, this._form = new Zg(this), this._form.defineField("name", {
			valueKey: "attributeName",
			validate: () => this.#n()
		}), this._form.defineField("group", {
			valueKey: "groupPath",
			validate: () => null,
			affects: ["name"]
		}), this._observedDomain = null;
	}
	willUpdate(e) {
		e.has("attributeInfo") && this.attributeInfo && (this._scale = wp(this.attributeInfo) ?? null, this._scaleConfigured = !1, this._observedDomain = null, this._form.reset());
	}
	updated(e) {
		(e.has("attributeInfo") || e.has("attributeName") || e.has("groupPath") || e.has("_scale") || e.has("_scaleConfigured")) && this.dispatchEvent(new CustomEvent("metadata-config-validity-change", {
			detail: { hasErrors: this.hasErrors() },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (!this.attributeInfo || !this.values) throw Error("Derived metadata configurator is missing data.");
		let e = yp(this.attributeInfo), t = this._scaleConfigured && this._scale ? QS(this._scale) : "Auto";
		return M`
            <div class="gs-alert info">
                ${H(Gr).node[0]}
                <div>
                    <p>
                        You are creating a new metadata attribute derived
                        from:<br />
                        ${this.attributeInfo.title}.
                    </p>
                    <p>Data type: ${e}</p>
                </div>
            </div>

            <div class="gs-form-group">
                <label for="derivedAttributeName">Derived attribute name</label>
                <input
                    id="derivedAttributeName"
                    type="text"
                    ${Qg(this._form, "name")}
                />
                ${this._form.feedback("name")}
                <small>Keep names concise (around 20 characters).</small>
            </div>

            <div class="gs-form-group">
                <label for="derivedAttributeGroup">Group (optional)</label>
                <input
                    id="derivedAttributeGroup"
                    type="text"
                    placeholder="A new or existing metadata group path"
                    ${Qg(this._form, "group")}
                />
                <small
                    >Use ${"/"} to create hierarchy
                    levels.</small
                >
            </div>

            <div class="gs-form-group">
                <label>Scale</label>
                <div class="input-group">
                    <div class="fake-input">${t}</div>
                    <button
                        class="btn"
                        type="button"
                        title="Configure scale"
                        @click=${() => this.#e()}
                    >
                        ${H(Kr).node[0]} Configure
                    </button>
                </div>
            </div>
        `;
	}
	hasErrors() {
		return this._form.hasErrors();
	}
	getConfig() {
		return this._form.validateAll() ? null : {
			name: this.attributeName.trim(),
			groupPath: this.groupPath.trim(),
			...this._scaleConfigured ? this._scale && $S(this._scale) ? { scale: this._scale } : { scale: null } : {}
		};
	}
	async #e() {
		if (!this.attributeInfo || !this.values) throw Error("Scale configuration requires attribute data.");
		let e = yp(this.attributeInfo), t = this.#t(), n = await L("gs-configure-scale-dialog", (n) => {
			n.dataType = e, n.observedDomain = t, this._scale && (n.scale = this._scale);
		});
		if (n.ok) {
			let e = Tp(n.data);
			this._scale = e ?? null, this._scaleConfigured = !0;
		}
	}
	#t() {
		if (!this.attributeInfo || !this.values) throw Error("Observed domain requires attribute values.");
		return this._observedDomain ||= LS(yp(this.attributeInfo), this.values), this._observedDomain;
	}
	#n() {
		return bp(this.attributeName, this.groupPath, this.existingAttributeNames, this.attributeInfo);
	}
};
customElements.define("gs-derived-metadata-configurator", ZS);
function QS(e) {
	if (!e) return M`Auto`;
	let t = [], n = e.scheme, r = typeof n == "string" ? n : n && "name" in n && n.name;
	return typeof r == "string" && t.push(M`<img
                src=${IS(r)}
                alt=${r}
                title=${r}
            />`), e.type && t.push(M`<div class="badge">${e.type}</div>`), t.length === 0 && t.push(M`Auto`), M`<div class="scale-summary">${t}</div>`;
}
function $S(e) {
	return Object.keys(e).length > 0;
}
//#endregion
//#region ../app/src/sampleView/metadata/derivedMetadataDialog.js
var eC = class extends F {
	static properties = {
		...super.properties,
		attributeInfo: {},
		values: {},
		existingAttributeNames: {},
		attributeName: { state: !0 },
		_configHasErrors: { state: !0 }
	};
	static styles = [...super.styles, j`
            dialog {
                width: 520px;
            }
        `];
	constructor() {
		super(), this.attributeInfo = null, this.values = null, this.existingAttributeNames = [], this.attributeName = "", this._configHasErrors = !1, this.dialogTitle = "Add to metadata";
	}
	renderBody() {
		if (!this.attributeInfo || !this.values) throw Error("Derived metadata dialog is missing required data.");
		return M`
            <gs-derived-metadata-configurator
                .attributeInfo=${this.attributeInfo}
                .values=${this.values}
                .existingAttributeNames=${this.existingAttributeNames}
                .attributeName=${this.attributeName}
                @metadata-config-validity-change=${(e) => {
			this._configHasErrors = e.detail.hasErrors;
		}}
            ></gs-derived-metadata-configurator>
        `;
	}
	renderButtons() {
		return [this.makeCloseButton(), this.makeButton("Add", () => this.#e(), {
			iconDef: Ci,
			disabled: this._configHasErrors,
			isPrimary: !0
		})];
	}
	#e() {
		let e = this.#t()?.getConfig();
		return !e || (this.finish({
			ok: !0,
			data: e
		}), !1);
	}
	#t() {
		return this.renderRoot.querySelector("gs-derived-metadata-configurator");
	}
};
customElements.define("gs-derived-metadata-dialog", eC);
function tC({ attributeInfo: e, values: t, existingAttributeNames: n, defaultName: r }) {
	return L("gs-derived-metadata-dialog", (i) => {
		i.attributeInfo = e, i.values = t, i.existingAttributeNames = n, i.attributeName = r, i._configHasErrors = !1;
	});
}
//#endregion
//#region ../app/src/sampleView/metadata/deriveMetadataFlow.js
async function nC(e, t, n) {
	if (!t.sampleData) throw Error("Sample data has not been initialized.");
	let r = Dp(e, t.sampleMetadata.attributeNames), i = t.sampleData.ids, a = e.valuesProvider({
		sampleIds: i,
		sampleHierarchy: t
	});
	if (a.length !== i.length) throw Error("Derived metadata values length does not match sample ids.");
	let o = await tC({
		attributeInfo: e,
		values: a,
		existingAttributeNames: t.sampleMetadata.attributeNames,
		defaultName: r
	});
	if (o.ok) {
		let t = o.data;
		n.intentExecutor.dispatch(n.actions.deriveMetadata(Sp(e.attribute, t)));
	}
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/dialogWizardController.js
var rC = class {
	constructor(e, t) {
		this.host = e, this.pages = t, e.addController(this);
	}
	hostConnected() {}
	hostDisconnected() {}
	get currentPage() {
		let e = this.pages[this.host._page];
		if (!e) throw Error("Invalid wizard page.");
		return e;
	}
	get isFirstPage() {
		return this.host._page === 0;
	}
	get isLastPage() {
		return this.host._page === this.pages.length - 1;
	}
	reset() {
		this.host._page = 0;
	}
	canAdvance() {
		return this.currentPage.canAdvance?.() ?? !0;
	}
	advance(e) {
		if (e > 0 && !(this.currentPage.onAdvance?.() ?? !0)) return !1;
		let t = this.host._page + e;
		return t < 0 || t >= this.pages.length || (this.host._page = t), !0;
	}
};
//#endregion
//#region ../app/src/sampleView/selectionFeatureFieldValues.js
function iC(e, t, n) {
	return aC(e, {
		type: "selection",
		selector: t
	}, n);
}
function aC(e, t, n) {
	let r = e.getDataReadout(), i = e.getDataAccessor("x");
	if (!r || !i) return;
	let a = Sx(e.getLayoutAncestors().at(-1), t), [o, s] = Mx(e.getScaleResolution("x"), a, "Selection feature summaries require numeric intervals."), c = e.getDataAccessor("x2"), l = e.mark?.defaultHitTestMode ?? "intersects", u = [];
	for (let e of r.getFacetIds()) kx(r, e, i, c, l, o, s, (e) => {
		u.push(e[n]);
	});
	return u;
}
//#endregion
//#region ../app/src/sampleView/metadata/featureFilteredAggregationDialog.js
var oC = class extends F {
	static properties = {
		...super.properties,
		fieldInfo: {},
		aggregationFieldInfos: {},
		selectionIntervalComplex: {},
		selectionIntervalSource: {},
		aggregation: { state: !0 },
		aggregationField: { state: !0 },
		filterField: { state: !0 },
		operator: { state: !0 },
		operand: { state: !0 },
		selectedValues: { state: !0 },
		_filterFieldValues: { state: !0 },
		_page: { state: !0 },
		_attributeInfo: { state: !0 },
		_values: { state: !0 },
		_attributeName: { state: !0 },
		_metadataConfigHasErrors: { state: !0 }
	};
	static styles = [...super.styles, j`
            dialog {
                width: 560px;
            }

            .expression-summary {
                margin-top: var(--gs-basic-spacing, 10px);
                padding: 0.5em 0.75em;
                background-color: #f6f6f6;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
            }

            .expression-summary code {
                white-space: normal;
                overflow-wrap: anywhere;
            }
        `];
	#e;
	constructor() {
		super(), this.fieldInfo = null, this.aggregationFieldInfos = [], this.selectionIntervalComplex = null, this.selectionIntervalSource = null, this.aggregation = "count", this.aggregationField = "", this.filterField = "", this.operator = "in", this.operand = void 0, this.selectedValues = [], this._filterFieldValues = [], this.sampleHierarchy = null, this.attributeInfoSource = null, this.attributeType = null, this.sampleView = null, this._page = 0, this._attributeInfo = null, this._values = null, this._attributeName = "", this._metadataConfigHasErrors = !1, this.dialogTitle = "Create sample metadata from features", this.#e = new rC(this, [{
			render: () => this.#t(),
			canAdvance: () => this.#v(),
			onAdvance: () => this.#b()
		}, {
			render: () => this.#n(),
			canAdvance: () => !this._metadataConfigHasErrors,
			onAdvance: () => this.#x()
		}]);
	}
	willUpdate(e) {
		e.has("fieldInfo") && this.fieldInfo && (this.dialogTitle = "Create sample metadata from features", this.aggregationField = this.fieldInfo.field, this.#_(), this.filterField = this.fieldInfo.filterableFields[0]?.field ?? "", this.operator = this.#f() ? "gt" : "in", this.operand = void 0, this.selectedValues = []), (e.has("fieldInfo") || e.has("filterField") || e.has("selectionIntervalComplex") || e.has("selectionIntervalSource")) && (this._filterFieldValues = this.#w());
	}
	renderBody() {
		return this.#e.currentPage.render();
	}
	#t() {
		if (!this.fieldInfo) throw Error("Feature-filtered aggregation dialog is missing field info.");
		return M`
            ${this.#c()}

            <div class="gs-form-group">
                <label for="featureFilterField">Filter field</label>
                <select
                    id="featureFilterField"
                    .value=${this.filterField}
                    @change=${(e) => this.#i(e)}
                >
                    ${this.fieldInfo.filterableFields.map((e) => M`
                            <option value=${e.field}>
                                ${e.field} (${e.type})
                            </option>
                        `)}
                </select>
            </div>

            <div class="gs-form-group">
                <label>Filter condition</label>
                ${this.#f() ? this.#o() : this.#s()}
            </div>

            <div class="gs-form-group">
                <label for="featureAggregationField">Aggregation field</label>
                <select
                    id="featureAggregationField"
                    .value=${this.aggregationField}
                    @change=${(e) => {
			this.#r(e);
		}}
                >
                    ${this.#m().map((e) => M`
                            <option value=${e.field}>
                                ${e.field} (${e.type})
                            </option>
                        `)}
                </select>
            </div>

            <div class="gs-form-group">
                <label for="featureAggregation">Aggregation operation</label>
                <select
                    id="featureAggregation"
                    .value=${this.aggregation}
                    @change=${(e) => {
			this.aggregation = e.target.value;
		}}
                >
                    ${this.#g().map((e) => M`
                            <option value=${e}>
                                ${np(e).label}
                            </option>
                        `)}
                </select>
                ${this.aggregation === "itemCount" ? "" : M`<small>Only non-null values are considered.</small>`}
            </div>

            ${this.#l()}
        `;
	}
	#n() {
		if (!this._attributeInfo || !this._values || !this.sampleHierarchy) throw Error("Feature-filtered metadata page is missing data.");
		return M`
            <gs-derived-metadata-configurator
                .attributeInfo=${this._attributeInfo}
                .values=${this._values}
                .existingAttributeNames=${this.sampleHierarchy.sampleMetadata.attributeNames}
                .attributeName=${this._attributeName}
                @metadata-config-validity-change=${(e) => {
			this._metadataConfigHasErrors = e.detail.hasErrors;
		}}
            ></gs-derived-metadata-configurator>
        `;
	}
	renderButtons() {
		let e = this.#e.isLastPage;
		return [
			this.makeCloseButton("Cancel"),
			this.makeButton("Previous", () => this.#e.advance(-1), {
				iconDef: Wr,
				disabled: this.#e.isFirstPage
			}),
			this.makeButton(e ? "Finish" : "Next", () => this.#e.advance(1), {
				iconDef: e ? Ci : Vr,
				isPrimary: !0,
				disabled: !this.#e.canAdvance()
			})
		];
	}
	#r(e) {
		this.aggregationField = e.target.value, this.#_();
	}
	#i(e) {
		this.filterField = e.target.value, this.operator = this.#f() ? "gt" : "in", this.operand = void 0, this.selectedValues = [], this._filterFieldValues = this.#w();
	}
	#a(e) {
		this.operator = e.operator, this.operand = e.operand;
	}
	#o() {
		return M`<gs-threshold-comparison-input
            autofocus
            placeholder="value"
            .values=${this._filterFieldValues}
            .operator=${this.operator}
            .operand=${this.operand}
            @change=${(e) => this.#a(e)}
        ></gs-threshold-comparison-input>`;
	}
	#s() {
		return M`
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.#C()}
                .selectedValues=${this.selectedValues}
                .selectedItemName=${"values"}
                @change=${(e) => {
			this.selectedValues = e.values;
		}}
            ></gs-searchable-checkbox-list>
            <small>
                A feature matches when ${this.filterField} is any selected
                value.
            </small>
        `;
	}
	#c() {
		return M`
            <div class="gs-alert info">
                ${H(li).node[0]}
                <div>
                    <p>
                        Create a new sample metadata attribute by filtering
                        features in the selected interval and aggregating the
                        result separately for each sample.
                    </p>
                </div>
            </div>
        `;
	}
	#l() {
		return M`
            <div class="expression-summary">
                Result:
                <code>${this.#u()}</code>
                per sample
            </div>
        `;
	}
	#u() {
		if (!this.fieldInfo) return "";
		let e = this.#d(), t = this.aggregationField;
		return this.aggregation === "itemCount" ? `${ip(this.aggregation)}(where ${e})` : this.aggregation === "count" ? `${ip(this.aggregation)}(${t} where ${e})` : `${rp(this.aggregation)}(${t} where ${e})`;
	}
	#d() {
		return this.#f() ? this.filterField + " " + op(this.operator) + " " + (ha(this.operand) ? String(this.operand) : "...") : this.selectedValues.length === 0 ? this.filterField + " in {...}" : this.filterField + " in {" + this.selectedValues.map(String).join(", ") + "}";
	}
	#f() {
		return this.#p()?.type === "quantitative";
	}
	#p() {
		return this.fieldInfo?.filterableFields.find((e) => e.field === this.filterField);
	}
	#m() {
		return this.aggregationFieldInfos.length > 0 ? this.aggregationFieldInfos : this.fieldInfo ? [this.fieldInfo] : [];
	}
	#h() {
		return this.#m().find((e) => e.field === this.aggregationField);
	}
	#g() {
		return this.#h()?.supportedAggregations ?? [];
	}
	#_() {
		let e = this.#g();
		e.includes(this.aggregation) || (this.aggregation = e.includes("count") ? "count" : e[0]);
	}
	#v() {
		return !this.filterField || !this.aggregationField ? !1 : this.#f() ? ha(this.operand) : this.selectedValues.length > 0;
	}
	#y() {
		if (!this.#f()) return {
			field: this.filterField,
			operator: "in",
			values: this.selectedValues
		};
		if (!ha(this.operand)) throw Error("Quantitative feature filter is missing a value.");
		return {
			field: this.filterField,
			operator: this.operator,
			value: this.operand
		};
	}
	#b() {
		if (!this.fieldInfo || !this.sampleHierarchy || !this.attributeInfoSource || !this.attributeType) throw Error("Feature-filtered aggregation wizard is missing required data.");
		if (!this.sampleHierarchy.sampleData) throw Error("Sample data has not been initialized.");
		let e = {
			view: this.fieldInfo.viewSelector,
			field: this.aggregationField,
			interval: this.selectionIntervalSource ?? this.selectionIntervalComplex,
			aggregation: { op: this.aggregation },
			featureFilter: this.#y()
		}, t = this.attributeInfoSource.getAttributeInfo({
			type: this.attributeType,
			specifier: e
		}), n = this.sampleHierarchy.sampleData.ids, r = t.valuesProvider({
			sampleIds: n,
			sampleHierarchy: this.sampleHierarchy
		});
		if (r.length !== n.length) throw Error("Derived metadata values length does not match sample ids.");
		return this._attributeInfo = t, this._values = r, this._attributeName = Dp(t, this.sampleHierarchy.sampleMetadata.attributeNames), this._metadataConfigHasErrors = !1, !0;
	}
	#x() {
		if (!this._attributeInfo || !this.sampleView) throw Error("Feature-filtered aggregation wizard is missing derived data.");
		let e = this.#S()?.getConfig();
		return !e || (this.sampleView.intentExecutor.dispatch(this.sampleView.actions.deriveMetadata(Sp(this._attributeInfo.attribute, e))), this.finish({ ok: !0 }), !1);
	}
	#S() {
		return this.renderRoot.querySelector("gs-derived-metadata-configurator");
	}
	#C() {
		if (!this.fieldInfo || !this.selectionIntervalComplex) return [];
		let e = this._filterFieldValues;
		return Array.from(new Set(e.filter(cC))).map((e) => ({
			value: e,
			label: `${e}`,
			searchText: `${e}`.toLowerCase()
		}));
	}
	resetWizard() {
		this.#e.reset(), this._attributeInfo = null, this._values = null, this._attributeName = "", this._metadataConfigHasErrors = !1;
	}
	#w() {
		return !this.fieldInfo || !this.selectionIntervalComplex ? [] : aC(this.fieldInfo.view, this.selectionIntervalSource ?? this.selectionIntervalComplex, this.filterField) ?? [];
	}
};
customElements.define("gs-feature-filtered-aggregation-dialog", oC);
async function sC({ fieldInfo: e, aggregationFieldInfos: t, selectionIntervalComplex: n, selectionIntervalSource: r, sampleHierarchy: i, attributeInfoSource: a, attributeType: o, sampleView: s }) {
	await L("gs-feature-filtered-aggregation-dialog", (c) => {
		c.fieldInfo = e, c.aggregationFieldInfos = t, c.selectionIntervalComplex = n, c.selectionIntervalSource = r ?? null, c.sampleHierarchy = i, c.attributeInfoSource = a, c.attributeType = o, c.sampleView = s, c.operand = void 0, c.selectedValues = [], c.resetWizard();
	});
}
function cC(e) {
	return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
//#endregion
//#region ../app/src/sampleView/selectionAggregationCandidates.js
var lC = ["count"], uC = ["itemCount"], dC = [
	"count",
	"min",
	"max",
	"weightedMean",
	"variance"
];
function fC(e, t, n) {
	let r = zx(t), i = gC(e).filter((e) => yC(e.view, r));
	if (n) try {
		let t = [];
		e.visit((e) => {
			e instanceof Te && e.isVisible() && yC(e, r) && t.push(e);
		});
		for (let e of t) {
			let t = e.getEncoding(), n = t?.x && "field" in t.x, r = Object.entries(t).some(([e, t]) => ![
				"sample",
				"x",
				"x2"
			].includes(e) && t && "field" in t);
			n && !r && i.push({
				view: e,
				viewSelector: Ix(e),
				viewTitle: String(e.getTitleText?.() ?? e.name),
				channel: "x",
				field: "Items",
				type: "nominal",
				description: void 0,
				supportedAggregations: uC,
				candidateId: wC(Ix(e), "Items")
			});
		}
	} catch {}
	return n || (i = i.filter(bC)), SC(i.map((e) => {
		let t = e.viewSelector ?? Ix(e.view);
		return {
			view: e.view,
			viewSelector: t,
			viewTitle: e.viewTitle ?? String(e.view.getTitleText?.() ?? e.view.name),
			channel: e.channel,
			field: e.field,
			type: e.type,
			description: e.description,
			supportedAggregations: e.supportedAggregations ?? xC(e.type),
			candidateId: e.candidateId ?? wC(t, e.field),
			filterableFields: e.filterableFields ?? mC(e.view)
		};
	}));
}
var pC = fC;
function mC(e) {
	return CC(gC(e).map((e) => ({
		channel: e.channel,
		field: e.field,
		type: e.type,
		description: e.description
	})));
}
function hC(e, t) {
	let n = zx(t);
	return Array.from(new Set(gC(e).filter((e) => !yC(e.view, n)).filter(bC).map((e) => e.view)));
}
function gC(e) {
	try {
		return bt(e).filter((e) => ![
			"sample",
			"x",
			"x2"
		].includes(e.channel)).filter((e) => e.view.isVisible()).map((e) => ({
			...e,
			description: vC(e.view, e.channel, e.field)
		}));
	} catch {
		return _C(e);
	}
}
function _C(e) {
	let t = e.getEncoding?.();
	if (!t || typeof t != "object") return [];
	let n = [];
	for (let [r, i] of Object.entries(t)) ![
		"sample",
		"x",
		"x2"
	].includes(r) && i && typeof i == "object" && "field" in i && typeof i.field == "string" && n.push({
		view: e,
		channel: r,
		field: i.field,
		type: "type" in i && typeof i.type == "string" ? i.type : "nominal",
		description: vC(e, r, i.field)
	});
	return n;
}
function vC(e, t, n) {
	let r = e.getEncoding();
	if (!r || typeof r != "object") return;
	let i = r[t];
	if (i && typeof i == "object" && "description" in i) return i.description;
	for (let e of Object.values(r)) if (e && typeof e == "object" && "field" in e && e.field === n) return e.description;
}
function yC(e, t) {
	let n = Rx(e);
	return !!n && t.has(n);
}
function bC(e) {
	if (e.view.getEncoding()?.x2) return !0;
	let t = e.view.getScaleResolution("x")?.getScale()?.type;
	return t ? u(t) : !1;
}
function xC(e) {
	return e === "quantitative" ? dC : lC;
}
function SC(e) {
	return Array.from(new Map(e.map((e) => [JSON.stringify([e.viewSelector, e.field]), e])).values());
}
function CC(e) {
	return Array.from(new Map(e.map((e) => [e.field, e])).values());
}
function wC(e, t) {
	return (e.scope.length > 0 ? e.scope.join("/") + "/" : "") + e.view + ":" + t;
}
//#endregion
//#region ../app/src/sampleView/contextMenuBuilder.js
var TC = "SAMPLE_ATTRIBUTE";
function EC(e, t, n) {
	let r = e.getAxisResolution("x")?.getTitle();
	return t.type === "locus" ? "Locus: " + (rt(n) || typeof n == "number" ? Xe(n) : String(n)) : (r ? r + ": " : "") + n;
}
function DC(e, t) {
	if (!e || !t || e.selection.intervals.x?.length !== 2 || !C(e.selection, t)) return {};
	let n = e.selection.intervals.x, r = e.view.getScaleResolution("x")?.type === "locus" ? [e.view.getScaleResolution("x").toComplex(n[0]), e.view.getScaleResolution("x").toComplex(n[1])] : n;
	return {
		selectionInterval: n,
		selectionIntervalComplex: r,
		selectionIntervalLabel: Fx(e.view, r)
	};
}
function OC({ fieldInfo: e, aggregationFieldInfos: t, selectionIntervalComplex: n, selectionIntervalSource: r, sample: i, sampleHierarchy: a, attributeInfoSource: o, attributeType: s, sampleView: c }) {
	let l = e.filterableFields.length > 0 ? [
		{ type: "divider" },
		{
			type: "header",
			label: "Advanced interval aggregation"
		},
		{
			label: "Filter features and aggregate...",
			callback: () => {
				sC({
					fieldInfo: e,
					aggregationFieldInfos: t,
					selectionIntervalComplex: n,
					selectionIntervalSource: r,
					sampleHierarchy: a,
					attributeInfoSource: o,
					attributeType: s,
					sampleView: c
				});
			}
		}
	] : [];
	return [
		{
			label: "Interval aggregation",
			type: "header"
		},
		...e.supportedAggregations.map((t) => {
			let l = np(t), u = t === "itemCount" ? M`Using ${l.label.toLowerCase()} over interval...` : M`Using ${l.label.toLowerCase()}(<em
                              class="attribute"
                              >${e.field}</em
                          >) over interval...`, d = r ? {
				view: e.viewSelector,
				field: e.field,
				interval: r,
				aggregation: { op: t }
			} : {
				view: e.viewSelector,
				field: e.field,
				interval: n,
				aggregation: { op: t }
			}, f = o.getAttributeInfo({
				type: s,
				specifier: d
			}), p = Ig(u, f, i ? f.accessor(i.id, a) : void 0, c);
			return jC(p, f, a, c), {
				label: l.label,
				submenu: p
			};
		}),
		...l
	];
}
function kC({ fieldInfo: e, complexX: t, sample: n, sampleHierarchy: r, attributeInfoSource: i, attributeType: a, sampleView: o }) {
	let s = {
		view: e.viewSelector,
		field: e.field,
		locus: t
	}, c = i.getAttributeInfo({
		type: a,
		specifier: s
	}), l = Ig(null, c, n ? c.accessor(n.id, r) : void 0, o);
	return jC(l, c, r, o), l;
}
function AC(e, t, n, r) {
	if (!n.sampleData) throw Error("Sample data has not been initialized.");
	t.attribute.type !== TC && e.push({
		label: "Add to sample metadata...",
		callback: () => {
			nC(t, n, r);
		}
	});
}
function jC(e, t, n, r) {
	let i = t.attribute.type !== TC, a = t.type === "quantitative" || t.type === "nominal" || t.type === "ordinal";
	(i || a) && (e.push(Tg), AC(e, t, n, r), mv(e, t, r, { includeDivider: !1 }));
}
//#endregion
//#region ../app/src/state/selectionExpansionContext.js
var MC = "multiplePointSelectionParams";
function NC(e, t) {
	if (!t || !t.datum || !t.mark?.unitView) return { status: "unavailable" };
	let n = t.mark.unitView, r = t.datum, i = [];
	for (let [e, t] of n.paramRuntime.paramConfigs) {
		if (!("select" in t) || t.persist === !1) continue;
		let n = f(t.select);
		k(n) && !n.encodings && n.toggle && i.push(e);
	}
	if (i.length === 0) return { status: "unavailable" };
	if (i.length > 1) return {
		status: "disabled",
		reason: MC
	};
	let a;
	try {
		a = hn(n.getEncoding());
	} catch {
		return { status: "unavailable" };
	}
	if (!a || a.length === 0) return { status: "unavailable" };
	let o = a.map((e) => D(e)(r));
	if (o.some((e) => e == null)) return { status: "unavailable" };
	let s = i[0], c = en(n, s);
	try {
		Gt(e, c);
	} catch {
		return { status: "unavailable" };
	}
	let l;
	try {
		l = Ut(n);
	} catch {
		return { status: "unavailable" };
	}
	let u, d = "this scope", p = n.getEncoding().sample;
	return p && !Array.isArray(p) && typeof p.field == "string" && (u = [p.field], d = "this sample"), {
		status: "available",
		context: {
			hoveredView: n,
			hoveredDatum: r,
			selector: c,
			originViewSelector: l,
			originKeyFields: a,
			originKeyTuple: o,
			defaultPartitionBy: u,
			defaultScopeLabel: d
		}
	};
}
function PC(e) {
	let { hoveredView: t, hoveredDatum: n, selector: r, originViewSelector: i, originKeyFields: a, originKeyTuple: o, defaultPartitionBy: s, defaultScopeLabel: c } = e, l = /* @__PURE__ */ new Set([...a, ...s ?? []]), u = FC(t), d = IC(t, n, l), f = LC(n, l).filter((e) => !u.has(e)), p = [...d];
	for (let e of f) p.includes(e) || p.push(e);
	let m = [];
	for (let e of p) {
		let t = n[e], a = zC(t), l = BC(c), u = VC(c), d = [];
		d.push({
			label: "In " + l,
			payload: {
				selector: r,
				operation: "replace",
				rule: {
					kind: "sameFieldValue",
					field: e
				},
				partitionBy: s,
				origin: {
					view: i,
					keyTuple: o
				}
			}
		}), s?.length && d.push({
			label: u.charAt(0).toUpperCase() + u.slice(1),
			payload: {
				selector: r,
				operation: "replace",
				rule: {
					kind: "sameFieldValue",
					field: e
				},
				origin: {
					view: i,
					keyTuple: o
				}
			}
		}), m.push({
			fieldName: e,
			valueLabel: a,
			operations: d
		});
	}
	return m;
}
function FC(e) {
	let t = e.getEncoding(), n = /* @__PURE__ */ new Set(), r = (e) => {
		if (!e || typeof e != "object" || Array.isArray(e)) return;
		let t = e;
		if (typeof t.field == "string" && n.add(t.field), typeof t.chrom == "string" && n.add(t.chrom), typeof t.pos == "string" && n.add(t.pos), "condition" in t) {
			let { condition: e } = t;
			if (Array.isArray(e)) for (let t of e) r(t);
			else r(e);
		}
	};
	for (let e of Object.values(t)) r(e);
	return n;
}
function IC(e, t, n) {
	let r = e.getEncoding(), i = [], a = /* @__PURE__ */ new Set(), o = (e) => {
		if (!e || typeof e != "object" || Array.isArray(e)) return;
		let r = e;
		if (typeof r.field == "string" && (r.type === "nominal" || r.type === "ordinal") && !a.has(r.field) && RC(r.field, t, n) && (a.add(r.field), i.push(r.field)), "condition" in r) {
			let { condition: e } = r;
			if (Array.isArray(e)) for (let t of e) o(t);
			else o(e);
		}
	};
	for (let e of Object.values(r)) o(e);
	return i;
}
function LC(e, t) {
	return Object.keys(e).filter((n) => RC(n, e, t));
}
function RC(e, t, n) {
	if (n.has(e) || e.startsWith("_")) return !1;
	let r = t[e];
	return typeof r == "boolean" || typeof r == "string" && r.trim().length > 0;
}
function zC(e) {
	let t = String(e);
	return t.length > 20 ? t.slice(0, 17) + "..." : t;
}
function BC(e) {
	return e.startsWith("this ") ? "current " + e.slice(5) : e;
}
function VC(e) {
	return e === "this sample" ? "across all samples" : e === "this patient" ? "across all patients" : e === "this scope" ? "across all scopes" : "across all";
}
var HC = ef({
	name: "paramProvenance",
	initialState: { entries: {} },
	reducers: {
		paramChange: (e, t) => {
			let n = tn(t.payload.selector);
			e.entries[n] = t.payload;
		},
		expandPointSelection: (e, t) => {
			let n = t.payload, r = tn(n.selector), i;
			if ("rule" in n && n.rule) i = { rule: n.rule };
			else if ("predicate" in n && n.predicate) i = { predicate: n.predicate };
			else throw Error("expandPointSelection requires either 'rule' or 'predicate'.");
			e.entries[r] = {
				selector: n.selector,
				value: {
					type: "pointExpand",
					operation: n.operation,
					partitionBy: n.partitionBy,
					origin: n.origin,
					...i
				}
			};
		}
	}
});
function UC(e) {
	if (HC.actions.expandPointSelection.match(e) || !HC.actions.paramChange.match(e)) return null;
	let t = e.payload, n = t?.selector;
	return !n || !Array.isArray(n.scope) || !n.param || t?.value?.type === "pointExpand" ? null : tn(n);
}
//#endregion
//#region ../app/src/state/selectionExpansionMenu.js
function WC(e, t) {
	return {
		label: "Select related items",
		submenu: () => GC(e, t)
	};
}
function GC(e, t) {
	let n = PC(e);
	if (n.length === 0) return [{ label: "No suitable fields available." }];
	let r = [{
		type: "header",
		label: "Match values from clicked item"
	}, Tg];
	for (let e of n) {
		let n = KC(e.fieldName, e.valueLabel);
		if (e.operations.length === 1) {
			let i = e.operations[0];
			r.push({
				label: n,
				callback: () => t(HC.actions.expandPointSelection(i.payload))
			});
		} else r.push({
			label: n,
			submenu: () => {
				let r = [{
					type: "header",
					label: n
				}, Tg];
				for (let n of e.operations) r.push({
					label: n.label,
					callback: () => t(HC.actions.expandPointSelection(n.payload))
				});
				return r;
			}
		});
	}
	return r;
}
function KC(e, t) {
	return M`<em>${e}</em>
        <span class="operator">=</span>
        <strong>${t}</strong>`;
}
//#endregion
//#region ../app/src/sampleView/sampleChromeLayout.js
var qC = 60, JC = "all", YC = 1e-6, XC = class {
	#e;
	#t;
	#n;
	#r;
	constructor(e = {}) {
		this.#e = e.sampleYAxis, this.#t = e.getActiveAxisCandidate ?? (() => void 0), this.#n = e.getPeekState ?? (() => 0), this.#r = e.getOverviewSampleHeight;
	}
	getLeftReserve(e) {
		return this.#i("left", e);
	}
	getRightReserve(e) {
		return this.#i("right", e);
	}
	getHorizontalReserve(e) {
		return new zt(0, this.getRightReserve(e), 0, this.getLeftReserve(e));
	}
	getPlotCoords(e, t) {
		let n = this.getLeftReserve(t), r = this.getRightReserve(t);
		return !n && !r ? e : e.modify({
			x: () => e.x + n,
			width: () => e.width - n - r
		});
	}
	arrangeVerticalAxes(e, t, n, r = {}) {
		if (!this.#o(n) || this.#n() !== 0) return;
		let i = cn(r), a = i ? {
			...r,
			clip: sn(i.rect, !1, !0)
		} : r;
		for (let r of ["left", "right"]) {
			let i = this.#a(r);
			if (i) for (let o of this.#s(n)) {
				let n = t.modify({
					y: () => t.y + o.locSize.location,
					height: o.locSize.size
				});
				i.arrange(e, yt(n, r, i), a);
			}
		}
	}
	#i(e, t) {
		if (!this.#o(t)) return 0;
		let n = this.#a(e);
		return !n || n.axisProps.placement === "inside" ? 0 : n.getPerpendicularSize() + (n.axisProps.offset ?? 0);
	}
	#a(e) {
		return this.#t(e)?.axisView;
	}
	#o(e) {
		if (this.#e === null) return !1;
		let t = this.#e?.minSampleHeight ?? qC, n = e?.samples[0];
		return n !== void 0 && (this.#r?.() ?? n.locSize.size) >= t;
	}
	#s(e) {
		let t = e.samples;
		switch (this.#e?.mode ?? JC) {
			case "all": return t;
			case "top": return t.slice(0, 1);
			case "middle": {
				let e = t[0], n = t.at(-1);
				return [mx((e.locSize.location + n.locSize.location + n.locSize.size) / 2, t, YC)];
			}
			case "bottom": return t.slice(-1);
			default: throw Error(`Invalid sampleYAxis mode: ${this.#e?.mode}`);
		}
	}
}, ZC = "VALUE_AT_LOCUS", QC = class extends gn {
	disposed = !1;
	runCohortOperation = (e) => e();
	onMetadataViewsChanged;
	childCoords;
	sidebarCoords;
	locationManager;
	#e = 0;
	#t;
	#n = [];
	#r;
	#i;
	#a;
	#o;
	#s;
	#c = -1;
	#l = -1;
	#u = !1;
	#d = new Cv("Subtree data readiness was aborted.");
	#f;
	#p;
	#m = [];
	#h;
	#g;
	#_ = [];
	#v;
	#y = 0;
	#b = -1;
	#x = !1;
	#S = {};
	constructor(e, t, n, r, i, a, o, s = void 0) {
		let c = vS(e);
		super(e, t, n, r, i), this.provenance = a, this.plotBookmarkContext = s;
		for (let e of c.warnings) console.warn(e);
		this.spec = c.spec, this.#u = e.stickySummaries ?? !0;
		try {
			this.#M(), this.#w(), this.#A(), this.#C(), this.#N(o), this.#P(), this.#p = this.paramRuntime.allocateSetter("visibleSamples", []), this.#h = this.paramRuntime.allocateSetter("visibleSampleMetadata", tw(this.sampleHierarchy, [])), this.getSamples = () => Xp(this.sampleHierarchy), this.spec.samples.identity && this.#R();
		} catch (e) {
			throw this.disposed = !0, super.dispose(), e;
		}
	}
	#C() {
		let e = Vp;
		this.compositeAttributeInfoSource.addAttributeInfoSource(ZC, (e) => Jx(this, e));
		let t = (e) => this.compositeAttributeInfoSource.getAttributeInfo(e);
		this.registerDisposer(this.provenance.addActionInfoSource((e) => Pm(e, t))), this.actions = e.actions;
	}
	#w() {
		this._addBroadcastHandler("subtreeDataReady", (e) => {
			if (!e.payload || !("subtreeRoot" in e.payload)) return;
			let t = e.payload.subtreeRoot;
			this.#t?.view && (this.#T(t), (t === this.#t.view || this.#t.view.getDataAncestors().includes(t)) && this.#L());
		}), this._addBroadcastHandler("layout", () => {
			this.locationManager.resetLocations();
		});
	}
	#T(e) {
		this.#d.resolveMatching(e);
	}
	#E(e, t, n) {
		if (n) return Ue(this.context, e, n, t);
		let r = e.getDataAncestors();
		return this.#d.wait((t) => t === e || r.includes(t), t);
	}
	#D(e) {
		return Lx(this, e.view);
	}
	#O(e) {
		let t = e.getLayoutAncestors(), n = t.find((e) => e.visibilityIsExpression && !e.isVisibleInSpec());
		if (n) throw Error(`Cannot reveal "${e.name}" because "${n.name}" is hidden by its visibility expression.`);
		for (let e of t) {
			if (e.visibilityIsExpression) continue;
			let t = DS(e);
			t && this.provenance.store.dispatch(bS.actions.setVisibility({
				key: t,
				visibility: !0
			}));
		}
	}
	#k(e) {
		let t, n = "domainAtActionTime" in e ? e.domainAtActionTime : void 0;
		if (n) t = n;
		else if ("interval" in e) t = Sx(this, e.interval);
		else if ("locus" in e) t = [e.locus, e.locus];
		else throw Error("Unsupported view attribute specifier.");
		if (typeof t[0] == "string" || typeof t[1] == "string" || typeof t[0] == "boolean" || typeof t[1] == "boolean") throw Error("Cannot zoom x scale using a non-numeric or non-locus domain.");
		return t;
	}
	async awaitViewAttributeProcessed(e, t = {}) {
		let n = this.#D(e);
		await this.#E(n, t.signal, mt(n, ["x"]));
	}
	awaitMetadataReady(e) {
		return this.metadataView?.awaitMetadataReady(e) ?? Promise.resolve();
	}
	async ensureViewAttributeAvailability(e, t = {}) {
		let n = this.#D(e), r = n.getScaleResolution("x");
		if (!r) throw Error(`No x scale resolution found for view: ${n.name}`);
		let { type: i } = r.getScale();
		if (l(i) && !u(i)) {
			let t = this.#k(e);
			await r.zoomTo(t);
		}
		this.#O(n), await Promise.resolve(), await this.#E(n, t.signal, mt(n, ["x"]));
	}
	#A() {
		let e = this.context;
		this.addInteractionListener("mousemove", (e) => {
			this.#l = e.point.y - this.childCoords.y;
		}), this.addInteractionListener("mouseleave", () => {
			this.#l = -1;
		}), this.addInteractionListener("wheel", (e) => {
			let t = e.wheelEvent;
			this.locationManager.isCloseup() && !t.ctrlKey && (this.#j(Qe(t, this.childCoords.height)), e.setWheelDeltas(Math.abs(t.deltaX) > Math.abs(t.deltaY) ? t.deltaX : 0, 0));
		}, !0), this.registerDisposer(e.addKeyboardListener("keydown", (e) => {
			e.code == "KeyE" && !e.repeat && this.#K();
		})), this.registerDisposer(e.addKeyboardListener("keyup", (e) => {
			e.code == "KeyE" && this.#q(!1);
		}));
	}
	#j(e) {
		Ce(this.context.animator), this.locationManager.setScrollOffset(this.locationManager.getScrollOffset() + e), this.#t.scrollbars.vertical?.setViewportOffset(this.locationManager.getScrollOffset(), {
			notify: !1,
			syncSmoother: !0
		}), this.context.animator.requestRender();
	}
	#M() {
		this.compositeAttributeInfoSource = new tx(), this.childCoords = Ft.ZERO, this.sidebarCoords = Ft.ZERO, this.locationManager = new lx({
			getSampleHierarchy: () => this.sampleHierarchy,
			getHeight: () => this.#e || this.childCoords.height,
			getSummaryHeight: () => this.#t?.summaryViews.getSize().height.px,
			onLocationUpdate: ({ sampleHeight: e }) => {
				this.#f?.(e), this.#H();
			},
			viewContext: this.context,
			isStickySummaries: () => this.#u,
			sampleLayout: this.spec.sampleLayout
		}), this.registerDisposer(() => this.locationManager.dispose());
	}
	#N(e) {
		this.intentExecutor = e;
		let t = (e) => {
			let t = this.compositeAttributeInfoSource.getAttributeInfo.bind(this.compositeAttributeInfoSource);
			return Zp(e, this.sampleHierarchy, t);
		};
		e.addActionAugmenter(t), this.registerDisposer(() => e.removeActionAugmenter(t));
	}
	#P() {
		this.registerDisposer(hv(this.provenance.store, () => this.sampleHierarchy.rootGroup, gv(() => {
			this.disposed || (this.locationManager.reset(), this.#a?.set(this.#ee()), this.invalidateSizeCache(), this.sampleGroupView?.updateGroups(), this.#B(), this.#V(), this.context.requestLayoutReflow());
		}))), this.registerDisposer(hv(this.provenance.store, () => this.sampleHierarchy.sampleMetadata, gv(() => {
			this.disposed || this.#V();
		})));
	}
	async initializeChildren() {
		let e = structuredClone(this.spec.spec);
		e.params ??= [], e.params.push({
			name: "height",
			value: 0
		});
		let t = await this.context.createOrImportView({
			configurableVisibility: !1,
			resolve: {
				axis: { x: "shared" },
				scale: { x: "shared" }
			},
			spacing: 0,
			vconcat: []
		}, this, this, "sampleSummaries");
		this.#n.push(t), t.setLegendFilter((e) => De(e));
		let n = await this.context.createOrImportView(e, this, this, "sample-facets", void 0, { inheritEncoding: !0 });
		this.#n.push(n), this.#t = new $C(n, this, 0, t, this.spec.view), this.#n.length = 0, this.#f = (e) => {
			this.#t.view.paramRuntime.setValue("height", e);
		}, this.#B(), this.#o = await this.context.createOrImportView({
			name: "sample-sidebar",
			title: "Sidebar",
			configurableVisibility: !0,
			params: [
				{
					name: "_sampleRowIds",
					value: []
				},
				{
					name: "_sampleRowCuts",
					value: []
				},
				{
					name: "_sampleRowGap",
					value: 0
				},
				{
					name: "_sampleRowPadding",
					value: 0
				},
				{
					name: "_sampleRowStep",
					value: 0
				},
				{
					name: "_sampleRowSummaryHeight",
					value: 0
				},
				{
					name: "_sampleRowAnchor",
					value: 1
				}
			],
			scales: { y: {
				type: "band",
				domain: { expr: "_sampleRowIds" },
				gapPositions: { expr: "_sampleRowCuts" },
				gapWidth: { expr: "_sampleRowGap" },
				paddingInner: { expr: "_sampleRowPadding" },
				paddingOuter: { expr: "_sampleRowPadding / 2" },
				reverse: !0
			} },
			resolve: {
				scale: {
					default: "independent",
					y: "shared"
				},
				axis: { default: "independent" }
			},
			encoding: { y: null },
			hconcat: [],
			spacing: 8,
			padding: { right: 8 }
		}, this, this, "sample-sidebar"), Wt(this.#o, { skipSubtree: !0 }), this.sampleGroupView = new qb(this, this.#o), this.#o.appendChild(this.sampleGroupView), this.sampleLabelView = new aS(this, this.#o), this.#o.appendChild(this.sampleLabelView), this.metadataView = new Tv(this, this.#o), this.#o.appendChild(this.metadataView);
		let r = (e) => {
			(e.type !== "mousedown" || e.mouseEvent.button === 0) && e.stopPropagation();
		};
		this.#o.addInteractionListener("wheel", r, !0), this.#o.addInteractionListener("mousedown", r, !0), this.#o.addInteractionListener("touchgesture", r, !0), this.#t.scrollbars.vertical = new pe(this.#t, "vertical", { onViewportOffsetChange: (e) => {
			this.locationManager.setScrollOffset(e), this.context.animator.requestRender();
		} }), this.#g = (e) => {
			this.#t.scrollbars.vertical.paramRuntime.setValue("scrollbarOpacity", e);
		}, await this.#ne(), await this.sampleGroupView.initializeChildren(), await this.metadataView.initializeChildren(), this.#t.view.addInteractionListener("contextmenu", this.#Z.bind(this));
	}
	syncGuideViews() {
		return this.#t.syncGuideViews();
	}
	getOverhang() {
		let e = this.#F().px ?? 0, t = this.locationManager.getLocations(), n = this.#t.sampleChromeLayout.getHorizontalReserve(t).add(new zt(0, 0, 0, e)), r = this.#I();
		return n.add(r.sampleOverhang.getHorizontal()).add(r.sharedVerticalOverhang);
	}
	prepareLayoutSize(e, t) {
		let n = this.locationManager.getLocations(), r = this.#t.sampleChromeLayout, i = r.getLeftReserve(n), a = r.getRightReserve(n);
		this.#e = t;
		let o = this.locationManager.getLocations(), s = i !== r.getLeftReserve(o) || a !== r.getRightReserve(o), c = this.#t.prepareLegendLayoutSize(e, t);
		return s || c;
	}
	#F() {
		return this.#o.isConfiguredVisible() ? this.#o.getSize().addPadding(this.#o.getPadding()).width : { px: 0 };
	}
	#I() {
		let e = this.#t.getOverhangWithoutYAxes(), t = this.#o.isConfiguredVisible() ? this.#o.getOverhang().getVertical() : zt.zero();
		return {
			sampleOverhang: e,
			sidebarVerticalOverhang: t,
			sharedVerticalOverhang: e.getVertical().union(t)
		};
	}
	getSize() {
		return this._cache("size/size2", () => {
			let e = super.getSize(), t = ((e) => e.getSize().addPadding(e.getOverhang()).addPadding(e.getPadding()))(this.#t.view).width;
			return new Yt(t, e.height);
		});
	}
	*[Symbol.iterator]() {
		this.#o && (yield this.#o), this.#t ? yield* this.#t.getChildren() : yield* this.#n;
	}
	#L() {
		if (this.spec.samples.identity || this.getSamples()) return;
		let e = /* @__PURE__ */ new Set(), t = !1;
		if (Ht(this.#t.view, (n) => {
			if (!(n instanceof Te) || !n.mark.encoding.sample || (t = !0, !n.isVisible() || !n.isDataInitialized() || n.isDomainInert())) return;
			let r = n.getDataAccessor("sample");
			if (r) for (let t of n.getDataReadout().getDomain("nominal", r)) e.add(t);
		}), !t) throw Error("No explicit sample data nor sample channels found!");
		let n = Array.from(e, (e, t) => ({
			id: e,
			displayName: e,
			indexNumber: t
		}));
		this.provenance.store.dispatch(this.actions.setSamples({ samples: n })), ex(this.provenance.store, Pp);
	}
	#R() {
		let e = this.spec.samples.identity, t = typeof e == "object" && "data" in e ? Me(e.data, this) : new Vb(e === "metadata" ? {} : e, this);
		this.#r = t, this.registerDisposer(() => t.dispose());
	}
	prepareData() {
		if (this.#r) return this.ensureSampleIdentity();
	}
	async ensureSampleIdentity() {
		this.#r && !this.sampleHierarchy.sampleData && await (this.#i ??= this.#z());
	}
	async #z() {
		let e = this.spec.samples.identity, t = typeof e == "object" && "data" in e, n = t ? e.idField ?? "sample" : "id", r = t ? e.displayNameField : "displayName", i = await Pe(this.#r);
		if (this.disposed) throw new DOMException("The sample view was disposed.", "AbortError");
		let a = i.map((e, t) => {
			let i = String(e[n]);
			return {
				id: i,
				displayName: String((r ? e[r] : void 0) ?? i),
				indexNumber: t
			};
		});
		this.provenance.store.dispatch(this.actions.setSamples({ samples: a })), ex(this.provenance.store, Pp);
	}
	get sampleHierarchy() {
		return this.provenance.getPresentState()[Pp];
	}
	get leafSamples() {
		return Kp(this.sampleHierarchy).map((e) => e.at(-1)).map((e) => e.samples).flat();
	}
	#B() {
		let e = this.sampleHierarchy.sampleData;
		if (!this.#p || !e) return;
		let t = new Set(this.leafSamples), n = e.ids.filter((e) => t.has(e));
		ew(n, this.#m) || (this.#m = n, this.#p(n));
	}
	#V() {
		this.#h && this.#h(tw(this.sampleHierarchy, this.leafSamples));
	}
	getSampleAt(e) {
		let t = px(e, this.locationManager.getLocations().samples);
		if (t) return this.sampleHierarchy.sampleData.entities[t.key];
	}
	#H() {
		if (!this.#s) return;
		let e = this.locationManager.getBandLayout();
		if (!e || e.revision === this.#c) return;
		this.#c = e.revision;
		let t = this.#e || this.childCoords.height, n = e.step > 0 ? 2 * e.inset / e.step : 0, r = this.#o.paramRuntime;
		if (r.runInTransaction(() => {
			r.setValue("_sampleRowIds", e.sampleIds), r.setValue("_sampleRowCuts", e.cuts), r.setValue("_sampleRowGap", e.gap), r.setValue("_sampleRowPadding", n), r.setValue("_sampleRowStep", e.step), r.setValue("_sampleRowSummaryHeight", e.summaryHeight), r.setValue("_sampleRowAnchor", 1 - e.origin / t);
		}), r.flushNow({ afterTransaction: !0 }), e.step > 0) {
			let n = this.#s.getScale(), r = at(e.cutRanks, -e.origin, e.step, e.gap), i = at(e.cutRanks, t - e.origin, e.step, e.gap);
			n.viewport({
				interval: [r.value, i.value],
				gapRanks: [r.rank, i.rank]
			});
		}
	}
	#U(e, t) {
		let n = this.locationManager.getPlacementSource(), r = n.getSnapshot().topology.revision;
		if (this.#v === e && this.#y === t && this.#b === r) return this.#_;
		let i = 1 / t;
		return this.#_ = e.map((e) => ({
			sampleFacetRenderingOptions: {
				locSize: e.locSize,
				pixelToUnit: i
			},
			placement: {
				source: n,
				index: this.locationManager.getPlacementIndex(e.key),
				topologyRevision: r
			},
			facetId: [e.key]
		})), this.#v = e, this.#y = t, this.#b = r, this.#_;
	}
	#W(e, t, n = {}) {
		let r = this.#t, a = n, o = () => {
			de(r.legends, r.axes, t, e, a, (e, t, n) => n(), 0), r.arrangeTitle(e, t, a);
		}, s = r.groupBackground || Object.values(r.axes).length ? this.locationManager.getGroupBackgroundRects(this.childCoords) : [];
		for (let { coords: t, clipRect: i } of s) {
			r.groupBackground?.arrange(e, t, n);
			for (let a of Object.values(r.gridLines)) a.arrange(e, t, {
				...n,
				clipRect: i
			});
		}
		let c = this.locationManager.clipBySummary(t), l = sn(c, !0, !0), u = this.locationManager.getLocations();
		if (!u) {
			o();
			return;
		}
		let d = this.#U(u.samples, t.height);
		d.length || (r.view.visit((e) => {
			e.facetCoords.clear();
		}), r.background?.facetCoords.clear(), r.backgroundStroke?.facetCoords.clear()), yn("sampleArrangementRows", d.length);
		let f = { ...n };
		delete f.facetId, delete f.firstFacet, delete f.sampleFacetRenderingOptions, delete f.clipRect, delete f.clip;
		let p = Object.keys(f).length > 0;
		e.beginSampleFacetBatch();
		try {
			for (let [n, i] of d.entries()) i.firstFacet = n === 0, p && Object.assign(i, f), i.clip = l, r.background?.arrange(e, t, i), r.view.arrange(e, t, i), r.backgroundStroke?.arrange(e, t, i);
		} finally {
			e.endSampleFacetBatch();
		}
		for (let { coords: t } of s) r.groupBackgroundStroke?.arrange(e, t, n);
		for (let [n, i] of Object.entries(r.axes)) n !== "left" && n !== "right" && i.arrange(e, yt(t, n, i));
		r.sampleChromeLayout.arrangeVerticalAxes(e, t, u, {
			...n,
			clip: l
		});
		let m = r.summaryViews, h = m.getOverhang().getHorizontal();
		n = {
			...n,
			clip: sn(t.expand(h), !0, !0)
		};
		let g = m.getSize().height.px;
		for (let [r, a] of u.summaries.entries()) {
			let o = t.modify({
				y: () => {
					let e = a.locSize.location, n = t.y + e;
					return this.#u ? n + i(-e, 0, a.locSize.size - g) : n;
				},
				height: g
			}).expand(h);
			m.arrange(e, o, {
				...n,
				facetId: [r],
				firstFacet: r == 0
			});
		}
		o(), r.selectionRect?.view.arrange(e, t, n);
	}
	arrange(e, t, n = {}) {
		if (!this.isConfiguredVisible()) return;
		super.arrange(e, t, n), this.layoutParent || (t = t.shrink(this.getPadding()));
		let r = this.#I();
		t = t.shrink(r.sampleOverhang.getHorizontal().add(r.sharedVerticalOverhang)), e.pushView(this, t);
		let i = Vt([this.#F(), { grow: 1 }], t.width), a = (e) => t.modify({
			x: e.location + t.x,
			width: e.size
		});
		this.sidebarCoords = a(i[0]);
		let o = a(i[1]);
		this.childCoords = o;
		let s = this.locationManager.getLocations();
		this.childCoords = this.#t.sampleChromeLayout.getPlotCoords(o, s), this.#s = this.#o.getScaleResolution("y"), this.#H(), this.#o.arrange(e, this.sidebarCoords.expand(r.sidebarVerticalOverhang), n), this.#W(e, this.childCoords, n);
		let c = this.#t.scrollbars.vertical;
		c && c.arrange(e, t, n), e.popView(this);
	}
	onBeforeRender() {
		this.locationManager.getPlacementSource();
		let e = this.#t?.scrollbars.vertical;
		if (!e || !this.childCoords.isDefined()) return;
		let t = this.#u ? this.#t.summaryViews.getSize().height.px : 0, { viewportCoords: n, contentCoords: r, effectiveScrollOffset: i } = this.locationManager.getScrollbarLayout(this.childCoords, t);
		e.updateScrollbar(n, r), e.setViewportOffset(i, {
			notify: !1,
			syncSmoother: !0
		}), this.#g(this.locationManager.getPeekState());
	}
	usesSampleFacetRendering() {
		return !0;
	}
	makePeekMenuItem(e = this.#l, t = this.#G(e)?.id) {
		return {
			...this.locationManager.isCloseup() ? {
				label: "Close closeup",
				callback: () => this.#q(!1),
				icon: Ti
			} : {
				label: "Open closeup",
				callback: () => this.#K(e, t),
				icon: Di
			},
			shortcut: "E"
		};
	}
	findSampleForMouseEvent(e) {
		return this.getSampleAt(e.point.y - this.childCoords.y);
	}
	#G(e) {
		if (!Number.isFinite(e) || e < 0 || e > this.childCoords.height) return;
		let t = this.locationManager.getLocations().samples, n = mx(e, t);
		return n ? this.sampleHierarchy.sampleData.entities[n.key] : void 0;
	}
	#K(e = this.#l, t = this.#G(e)?.id) {
		this.#q(void 0, e, t);
	}
	#q(e, t, n) {
		this.#S = {};
		let r = this.#J();
		Promise.resolve(this.locationManager.togglePeek(e, t, n)).finally(r);
	}
	#J() {
		if (!this.#t) return () => void 0;
		let e = Object.values(this.#t.legends).flatMap((e) => Array.from(e, (e) => e.suspendLayoutDataUpdates()));
		return () => {
			for (let t of e) t();
		};
	}
	#Y() {
		let e = this.#t.view.getLayoutAncestors();
		for (let t of e) for (let [e, n] of t.paramRuntime.paramConfigs) {
			if (!("select" in n)) continue;
			let r = f(n.select);
			if (!_(r) || !r.encodings?.includes("x")) continue;
			let i = t.paramRuntime.getValue(e);
			if (i && w(i)) return {
				selection: i,
				view: t,
				paramName: e,
				bookmarkable: n.persist !== !1
			};
		}
	}
	#X(e, t) {
		let n = this.childCoords.normalizePoint(t.point.x, t.point.y), r = {};
		for (let t of ["x", "y"]) {
			let i = e.getScaleResolution(t)?.getScale();
			if (!i || !("invert" in i)) continue;
			let a = t === "x" ? n.x : n.y;
			r[t] = Pt(i, a, t === "x" ? this.childCoords.width : this.childCoords.height);
		}
		return r;
	}
	#Z(e) {
		let t = e.uiEvent, n = this.getLayoutAncestors().at(-1), r = this.childCoords.normalizePoint(e.point.x, e.point.y).x, i = this.findSampleForMouseEvent(e), a = this.#t.view, o = a.getScaleResolution("x"), s = o.invertToComplex(r), c = this.#Y(), { selectionInterval: l, selectionIntervalComplex: u, selectionIntervalLabel: d } = DC(c, c ? this.#X(c.view, e) : void 0), f;
		if (c && c.bookmarkable) try {
			let e = en(c.view, c.paramName);
			Gt(this, e), f = {
				type: "selection",
				selector: e
			};
		} catch {
			f = void 0;
		}
		let p = pC(a, n, !!l), m = l ? [] : hC(a, n), h = [
			this.makePeekMenuItem(e.point.y - this.childCoords.y, i?.id),
			Tg,
			{
				label: d ? `Interval: ${d}` : EC(a, o, s),
				type: "header"
			},
			Tg
		], g = NC(this, this.context.getCurrentHover()), _;
		g.status === "disabled" && g.reason === "multiplePointSelectionParams" ? this.#x ||= (console.warn("Selection expansion is disabled because multiple multi-point selection parameters are configured in the same UnitView."), !0) : g.status === "available" && (_ = g.context);
		let v = ZC, y = {
			sample: i,
			sampleHierarchy: this.sampleHierarchy,
			attributeInfoSource: this.compositeAttributeInfoSource,
			attributeType: v,
			sampleView: this
		}, b = "", x = !1, S = (e) => e.getTitleText() ?? e.spec.name ?? e.explicitName ?? e.name ?? "View";
		for (let [e, t] of p.entries()) {
			let n = S(t.view);
			if (n != b && (e > 0 && h.push({ type: "divider" }), h.push({
				label: n,
				type: "header"
			}), b = n), l) {
				h.push({
					label: t.field,
					submenu: OC({
						fieldInfo: t,
						aggregationFieldInfos: p.filter((e) => e.view === t.view),
						selectionIntervalComplex: u,
						selectionIntervalSource: f,
						...y
					})
				});
				continue;
			}
			h.push({
				label: t.field,
				submenu: kC({
					fieldInfo: t,
					complexX: s,
					...y
				})
			});
			let r = p[e + 1];
			_ && !x && t.view === _.hoveredView && (!r || r.view !== t.view) && (h.push(WC(_, (e) => this.runCohortOperation(() => this.intentExecutor.dispatch(e)))), x = !0);
		}
		_ && !x && (h.at(-1)?.type !== "divider" && h.push(Tg), h.push({
			label: S(_.hoveredView),
			type: "header"
		}), h.push(WC(_, (e) => this.runCohortOperation(() => this.intentExecutor.dispatch(e)))));
		for (let e of m) h.at(-1)?.type !== "divider" && h.push(Tg), h.push({
			label: S(e),
			type: "header"
		}), h.push({ label: M`Actions unavailable.<br />
                    Add a unique explicit "name" to this view.` });
		kg({ items: h }, t);
	}
	getKeyboardZoomAnchorX(e) {
		if (this.childCoords.containsPoint(e.x, e.y)) return this.childCoords.normalizePoint(e.x, e.y).x;
	}
	#Q() {
		let e = this.childCoords.y, t = this.childCoords.y2;
		for (let n of Object.values(this.#t.axes)) {
			let r = n.coords;
			r && (n.axisProps.orient === "top" || n.axisProps.orient === "bottom") && (e = Math.min(e, r.y), t = Math.max(t, r.y2));
		}
		return this.childCoords.modify({
			y: e,
			height: t - e
		});
	}
	propagateInteraction(e) {
		le(this, e, () => {
			for (let t of Object.values(this.#t.legends)) if (t.isActive() && t.coords.containsPoint(e.point.x, e.point.y)) {
				t.propagateInteraction(e);
				return;
			}
			let t = this.#Q(), n = this.#t.view.isConfiguredVisible(), r = n && this.childCoords.containsPoint(e.point.x, e.point.y), i = n && t.containsPoint(e.point.x, e.point.y), a = this.sidebarCoords.containsPoint(e.point.x, e.point.y);
			if ("activeEvent" in e.uiEvent && i && this.#t.view.getScaleResolution("x")?.isZoomable() && (e.uiEvent.panAvailable = !0), e.type === "wheelclaimprobe") {
				let t = e.wheelEvent, n = this.#t.view.getScaleResolution("x"), o = i && n?.isZoomable(), s = Math.abs(t.deltaY) >= Math.abs(t.deltaX);
				if (e.wheelIntent === "scroll" && r && (this.#t.view.propagateInteraction(e), e.wheelClaimed)) return;
				if (e.wheelIntent !== "chart" && !t.ctrlKey && this.locationManager.isCloseup() && (i || a) && (s || !o)) {
					let n = Qe(t, this.childCoords.height);
					n !== 0 && e.wheelIntent === "default" ? e.claimWheel(this, { smooth: !1 }) : this.locationManager.canScroll(n) && e.claimWheel(this, { scroll: () => this.#j(n) });
					return;
				}
				if (e.wheelIntent === "scroll") return;
				if (r && (this.#t.view.propagateInteraction(e), e.wheelClaimed)) {
					e.claimWheel(this.#S, { smooth: e.wheelSmooth });
					return;
				}
				o && e.claimWheel(this.#S);
			} else {
				for (let t of Object.values(this.#t.scrollbars)) if (Ze(e, () => t.coords.containsPoint(e.point.x, e.point.y), () => t.propagateInteraction(e)), e.stopped) return;
				r ? Ze(e, () => !0, () => this.#t.view.propagateInteraction(e), () => fe(e, t, (e) => this.#$(t, this.#t.view, e), this.context.getCurrentHover(), this.context.animator)) : i && fe(e, t, (e) => this.#$(t, this.#t.view, e), this.context.getCurrentHover(), this.context.animator), !e.stopped && Ze(e, () => a, () => this.#o.propagateInteraction(e));
			}
		});
	}
	#$(e, t, n) {
		let r = this.#t.view.getScaleResolution("x");
		if (!r || !r.isZoomable()) return !1;
		let i = e.normalizePoint(n.x, n.y), a = e.normalizePoint(n.x + n.xDelta, n.y + n.yDelta);
		return r.zoom(2 ** n.zDelta, i.x, a.x - i.x, e.width) && this.context.animator.requestRender(), !0;
	}
	#ee() {
		return qp(this.sampleHierarchy).map((e, t) => ({
			key: [t],
			members: e.at(-1).samples.map((e) => [e])
		}));
	}
	#te() {
		return this.#a ??= this.paramRuntime.signal("sample group membership", this.#ee());
	}
	async #ne() {
		let e = [];
		for (let t of this.#t.view.getDescendants()) {
			let n = t.spec;
			if (bx(n)) for (let r of n.aggregateSamples) {
				r.transform = [{ type: "mergeFacets" }, ...r.transform ?? []], r.encoding = {
					...r.encoding ?? {},
					sample: null
				};
				let n = await this.context.createOrImportView(r, this.#t.summaryViews, t, "summaryView", void 0, {
					axisLabelClipPolicy: { y: "anchor" },
					inheritEncoding: !0,
					facetMerge: {
						groupby: t.getFacetFields(),
						membership: () => this.#te()
					}
				});
				n.getFacetFields = (e) => void 0, e.push(n);
			}
		}
		this.#t.summaryViews.setChildren(e);
	}
	getDefaultResolution(e, t) {
		if (t == "axis") return "independent";
		switch (e) {
			case "x": return "shared";
			default: return "independent";
		}
	}
	getParentGridChromePolicy() {
		return {
			axes: !1,
			background: !1
		};
	}
	dispatchAttributeAction(e) {
		if (this.disposed) throw Error("SampleView has been disposed.");
		this.runCohortOperation(() => this.intentExecutor.dispatch(e));
	}
	dispose() {
		this.disposed || (this.disposed = !0, super.dispose());
	}
}, $C = class extends ze {
	constructor(e, t, n, r, i) {
		super(e, t, n), this.groupBackground = void 0, this.groupBackgroundStroke = void 0, this.sampleChromeLayout = new XC({
			sampleYAxis: t.spec.sampleYAxis,
			getActiveAxisCandidate: (e) => this.getActiveAxisCandidate(e),
			getPeekState: () => t.locationManager.getPeekState(),
			getOverviewSampleHeight: () => t.locationManager.getOverviewSampleHeight()
		});
		let a = _t(i);
		a && (this.groupBackground = new Te(a, t.context, t, e, "sample-group-background-" + n, { chrome: !0 }));
		let o = Oe(i);
		o && (this.groupBackgroundStroke = new Te(o, t.context, t, e, "sample-group-background-stroke-" + n, { chrome: !0 })), this.summaryViews = r;
	}
	allowDuplicateAxes() {
		return !0;
	}
	async syncGuideViews() {
		let e = vt(this.summaryViews), t = new Set(e);
		if (await super.syncGuideViews({
			legendOwners: [...vt(this.view), ...e],
			legendFilter: (e, n) => !t.has(n) || !De(e)
		}), this.legends.left) throw Error("SampleView child legends do not support left orientation because the sidebar owns the left side.");
	}
	getAxisLabelClipPolicy(e, t) {
		return e === "y" ? "anchor" : super.getAxisLabelClipPolicy(e, t);
	}
	getOverhangWithoutYAxes() {
		let e = (e) => xe(this.axes[e]), t = new zt(0, e("right"), 0, e("left"));
		return this.getOverhang().subtract(t);
	}
	*getChildren() {
		this.groupBackground && (yield this.groupBackground), this.groupBackgroundStroke && (yield this.groupBackgroundStroke), yield this.summaryViews, yield* super.getChildren();
	}
};
function ew(e, t) {
	return e.length == t.length && e.every((e, n) => e == t[n]);
}
function tw(e, t, n = "", r = /* @__PURE__ */ new Map()) {
	let i = e.sampleMetadata.attributeNames, a = e.sampleMetadata.entities, o = (e) => i.some((t) => t.startsWith(e + "/")), s = (e) => {
		if (r.has(e)) return r.get(e);
		let n = [];
		for (let r of t) {
			let t = a[r]?.[e];
			t != null && t !== "" && n.push(t);
		}
		return r.set(e, n), n;
	};
	return new Proxy({}, { get(a, c) {
		if (typeof c != "string") return;
		let l = n ? n + "/" + c : c;
		return i.includes(l) ? s(l) : o(l) ? tw(e, t, l, r) : nw;
	} });
}
var nw = new Proxy([], { get(e, t, n) {
	return t in e || typeof t != "string" ? Reflect.get(e, t, n) : nw;
} }), rw = (e, t) => t.some((t) => e instanceof t), iw, aw;
function ow() {
	return iw ||= [
		IDBDatabase,
		IDBObjectStore,
		IDBIndex,
		IDBCursor,
		IDBTransaction
	];
}
function sw() {
	return aw ||= [
		IDBCursor.prototype.advance,
		IDBCursor.prototype.continue,
		IDBCursor.prototype.continuePrimaryKey
	];
}
var cw = /* @__PURE__ */ new WeakMap(), lw = /* @__PURE__ */ new WeakMap(), uw = /* @__PURE__ */ new WeakMap(), dw = /* @__PURE__ */ new WeakMap(), fw = /* @__PURE__ */ new WeakMap();
function pw(e) {
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("success", i), e.removeEventListener("error", a);
		}, i = () => {
			t(yw(e.result)), r();
		}, a = () => {
			n(e.error), r();
		};
		e.addEventListener("success", i), e.addEventListener("error", a);
	});
	return t.then((t) => {
		t instanceof IDBCursor && cw.set(t, e);
	}).catch(() => {}), fw.set(t, e), t;
}
function mw(e) {
	if (lw.has(e)) return;
	let t = new Promise((t, n) => {
		let r = () => {
			e.removeEventListener("complete", i), e.removeEventListener("error", a), e.removeEventListener("abort", a);
		}, i = () => {
			t(), r();
		}, a = () => {
			n(e.error || new DOMException("AbortError", "AbortError")), r();
		};
		e.addEventListener("complete", i), e.addEventListener("error", a), e.addEventListener("abort", a);
	});
	lw.set(e, t);
}
var hw = {
	get(e, t, n) {
		if (e instanceof IDBTransaction) {
			if (t === "done") return lw.get(e);
			if (t === "objectStoreNames") return e.objectStoreNames || uw.get(e);
			if (t === "store") return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
		}
		return yw(e[t]);
	},
	set(e, t, n) {
		return e[t] = n, !0;
	},
	has(e, t) {
		return e instanceof IDBTransaction && (t === "done" || t === "store") || t in e;
	}
};
function gw(e) {
	hw = e(hw);
}
function _w(e) {
	return e === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function(t, ...n) {
		let r = e.call(bw(this), t, ...n);
		return uw.set(r, t.sort ? t.sort() : [t]), yw(r);
	} : sw().includes(e) ? function(...t) {
		return e.apply(bw(this), t), yw(cw.get(this));
	} : function(...t) {
		return yw(e.apply(bw(this), t));
	};
}
function vw(e) {
	return typeof e == "function" ? _w(e) : (e instanceof IDBTransaction && mw(e), rw(e, ow()) ? new Proxy(e, hw) : e);
}
function yw(e) {
	if (e instanceof IDBRequest) return pw(e);
	if (dw.has(e)) return dw.get(e);
	let t = vw(e);
	return t !== e && (dw.set(e, t), fw.set(t, e)), t;
}
var bw = (e) => fw.get(e);
//#endregion
//#region ../../node_modules/idb/build/index.js
function xw(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
	let o = indexedDB.open(e, t), s = yw(o);
	return r && o.addEventListener("upgradeneeded", (e) => {
		r(yw(o.result), e.oldVersion, e.newVersion, yw(o.transaction), e);
	}), n && o.addEventListener("blocked", (e) => n(e.oldVersion, e.newVersion, e)), s.then((e) => {
		a && e.addEventListener("close", () => a()), i && e.addEventListener("versionchange", (e) => i(e.oldVersion, e.newVersion, e));
	}).catch(() => {}), s;
}
var Sw = [
	"get",
	"getKey",
	"getAll",
	"getAllKeys",
	"count"
], Cw = [
	"put",
	"add",
	"delete",
	"clear"
], ww = /* @__PURE__ */ new Map();
function Tw(e, t) {
	if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
	if (ww.get(t)) return ww.get(t);
	let n = t.replace(/FromIndex$/, ""), r = t !== n, i = Cw.includes(n);
	if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || Sw.includes(n))) return;
	let a = async function(e, ...t) {
		let a = this.transaction(e, i ? "readwrite" : "readonly"), o = a.store;
		return r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0];
	};
	return ww.set(t, a), a;
}
gw((e) => ({
	...e,
	get: (t, n, r) => Tw(t, n) || e.get(t, n, r),
	has: (t, n) => !!Tw(t, n) || e.has(t, n)
}));
//#endregion
//#region ../app/src/bookmark/bookmarkDatabase.js
var Ew = class {
	constructor() {
		this.baseUrl = void 0;
	}
	isReadonly() {
		return !0;
	}
	async put(e, t) {
		this._checkReadonly();
	}
	async delete(e) {
		this._checkReadonly();
	}
	async getNames() {
		return [];
	}
	async get(e) {}
	_checkReadonly() {
		if (this.isReadonly()) throw Error("This bookmark");
	}
}, Dw = "bookmarks", Ow = class extends Ew {
	constructor(e) {
		super(), this.specId = e, this._db = void 0;
	}
	async _getDB() {
		if (!this._db) {
			let e = `GenomeSpy: ${this.specId}`;
			this._db = xw(e, 1, {
				upgrade(e, t, n, r) {
					e.createObjectStore(Dw, { keyPath: "name" });
				},
				blocked() {},
				blocking() {},
				terminated() {}
			});
		}
		return this._db;
	}
	async close() {
		this._db && (await this._db).close();
	}
	isReadonly() {
		return !1;
	}
	async put(e, t) {
		let n = (await this._getDB()).transaction(Dw, "readwrite");
		try {
			t && await n.store.delete(t), await n.store.put(e), await n.done;
		} catch (e) {
			throw n.abort(), e;
		}
	}
	async delete(e) {
		(await this._getDB()).delete(Dw, e);
	}
	async getNames() {
		return (await this._getDB()).getAllKeys(Dw);
	}
	async get(e) {
		return (await this._getDB()).get(Dw, e);
	}
}, kw = je(class extends he {
	constructor() {
		super(...arguments), this.key = A;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (Le(e), this.key = t), n;
	}
});
//#endregion
//#region ../core/src/coordinates.js
function Aw(e, t) {
	let n = e.trim(), r = t ? _n(t.contigs) : void 0, i = r?.get(n);
	if (i) return Pw(i.name, 0, i.name, i.size);
	if (!n.includes(":")) return { kind: "not-coordinate" };
	let a = r ? Mw(n, r) : [];
	if (a.length > 1) return Fw("ambiguous-contig", "Ambiguous contig delimiters in: " + n);
	let o = a[0] ?? jw(n);
	if (!o) return Fw("syntax", "Invalid coordinate syntax: " + n);
	if (r && !a.length) return Fw("unknown-contig", "Unknown contig in: " + n);
	let [s, c, l, u] = o, d = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/, f = Number(c.replaceAll(",", "")), p = Number(u.replaceAll(",", ""));
	if (![c, u].every((e) => d.test(e)) || ![f, p].every((e) => Number.isSafeInteger(e) && e > 0)) return Fw("syntax", "Positions must be positive safe integers with correctly grouped commas.");
	let m = r?.get(s), h = r?.get(l);
	if (r && (f > m.size || p > h.size)) return Fw("bounds", "Coordinate exceeds the contig bounds.");
	let g = m?.name ?? s, _ = h?.name ?? l;
	return g === _ && f > p || t && t.contigs.indexOf(m) > t.contigs.indexOf(h) ? Fw("order", "Coordinate interval is reversed.") : Pw(g, f - 1, _, p);
}
function jw(e) {
	let t = e.match(/^(.+):([\d,]+)-(.+):([\d,]+)$/);
	if (t) return t.slice(1);
	let n = e.match(/^(.+):([\d,]+)(?:-([\d,]+))?$/);
	if (n) return [
		n[1],
		n[2],
		n[1],
		n[3] ?? n[2]
	];
}
function Mw(e, t) {
	let n = [];
	for (let r = e.indexOf(":"); r !== -1; r = e.indexOf(":", r + 1)) {
		let i = e.slice(0, r);
		if (!t.has(i)) continue;
		let a = e.slice(r + 1), o = a.match(/^([\d,]+)$/), s = a.match(/^([\d,]+)-([\d,]+)$/), c = a.match(/^([\d,]+)-(.+):([\d,]+)$/);
		o && n.push([
			i,
			o[1],
			i,
			o[1]
		]), s && n.push([
			i,
			s[1],
			i,
			s[2]
		]), c && t.has(c[2]) && n.push([
			i,
			c[1],
			c[2],
			c[3]
		]);
	}
	return n;
}
function Nw([e, t]) {
	if (!e.chrom || !t.chrom || !Number.isFinite(e.pos) || !Number.isFinite(t.pos) || e.pos < 0 || t.pos <= 0 || !Number.isSafeInteger(Math.floor(e.pos)) || !Number.isSafeInteger(Math.ceil(t.pos)) || e.chrom === t.chrom && e.pos >= t.pos) throw Error("Expected a nonempty chromosome-relative half-open interval.");
	return ut(e, t);
}
function Pw(e, t, n, r) {
	return {
		kind: "coordinate",
		interval: [{
			chrom: e,
			pos: t
		}, {
			chrom: n,
			pos: r
		}]
	};
}
function Fw(e, t) {
	return {
		kind: "invalid-coordinate",
		code: e,
		message: t
	};
}
//#endregion
//#region ../../node_modules/lit-html/directives/guard.js
var Iw = {}, Lw = je(class extends he {
	constructor() {
		super(...arguments), this.ot = Iw;
	}
	render(e, t) {
		return t();
	}
	update(e, [t, n]) {
		if (Array.isArray(t)) {
			if (Array.isArray(this.ot) && this.ot.length === t.length && t.every((e, t) => e === this.ot[t])) return st;
		} else if (this.ot === t) return st;
		return this.ot = Array.isArray(t) ? Array.from(t) : t, this.render(t, n);
	}
}), Rw = class {
	#e;
	#t = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#e = e, this.#e.addController(this);
	}
	addUnsubscribeCallback(e) {
		this.#t.add(e);
	}
	hostConnected() {}
	hostDisconnected() {
		this.#t.forEach((e) => e()), this.#t.clear();
	}
	hostUpdate() {}
	hostUpdated() {}
}, zw = class extends N {
	constructor() {
		super(), this.inputRef = pt(), this.app = void 0, this._focused = !1, this._subscriptions = new Rw(this), this.hierarchyRevision = 0;
	}
	_genomeResolution;
	get _inputField() {
		return this.inputRef.value;
	}
	static get properties() {
		return {
			app: { type: Object },
			_focused: { state: !0 },
			hierarchyRevision: { type: Number }
		};
	}
	connectedCallback() {
		super.connectedCallback(), this._initializeGenome();
		let e = (e) => {
			e.target !== this._inputField && this._inputField?.blur();
		};
		document.addEventListener("click", e), this._subscriptions.addUnsubscribeCallback(() => document.removeEventListener("click", e));
	}
	createRenderRoot() {
		return this;
	}
	shouldUpdate() {
		return this.isConnected;
	}
	focusInput() {
		this._inputField?.focus();
	}
	_initializeGenome() {
		let e = Vw(this.app.genomeSpy.viewRoot);
		if (!e) throw Error("The search field requires a zoomable locus scale.");
		this._genomeResolution = e;
		let t, n = () => {
			clearTimeout(t), t = setTimeout(() => this.requestUpdate(), 60);
		};
		e.addEventListener("domain", n), this._subscriptions.addUnsubscribeCallback(() => {
			e.removeEventListener("domain", n), clearTimeout(t);
		});
	}
	getDefaultValue() {
		let [e, t] = this._genomeResolution.getComplexDomain();
		return t.pos++, Nw([e, t]);
	}
	async search(e) {
		let t = Aw(e, this._genomeResolution.getAssembly());
		if (t.kind === "invalid-coordinate") throw Error(t.message);
		if (t.kind === "coordinate") {
			let [e, n] = t.interval;
			n.pos--, await this._genomeResolution.zoomTo([e, n]);
		} else {
			let { matches: t } = this.app.datumSearch.findDatums(e, {
				limit: 1,
				target: "zoomable"
			}), n = t[0]?.targets.find((e) => e.zoomable);
			if (n) {
				let e = jr(n.interval, null, 1.2);
				if (n.kind === "locus") {
					let t = n.scale.getAssembly().contigs.reduce((e, t) => e + t.size, 0);
					e[0] = Math.max(0, e[0]), e[1] = Math.min(t, e[1]) - 1;
				}
				await n.scale.zoomTo(e);
			} else this.app.genomeSpy.viewRoot.visit((t) => {
				t instanceof Tv && t.handleVerboseCommand(e);
			});
		}
		this._inputField.value = this.getDefaultValue(), this.requestUpdate();
	}
	_onSearchHelpClicked(e) {
		let t = e.target;
		t.tagName == "LI" && this._doExampleSearch(t.innerText);
	}
	_onSearchFocused(e) {
		let t = e.target;
		switch (e.type) {
			case "focus":
				this._focused = !0, t.select();
				break;
			case "blur": this._focused = !1;
		}
	}
	_onSearchKeyDown(e) {
		let t = e.target;
		e.code == "Enter" ? (e.preventDefault(), this.search(t.value).then(() => {
			t.focus(), t.select();
		}).catch((e) => {
			console.log(e), alert(e);
		})) : e.code == "Escape" ? t.blur() : e.stopPropagation();
	}
	_doExampleSearch(e) {
		let t = this.hierarchyRevision;
		Bw(e, this._inputField).then(() => {
			this.isConnected && t === this.hierarchyRevision && (this._inputField.blur(), this.search(e));
		});
	}
	_getSearchHelp() {
		let e = [M`
                <p>Focus to a specific range. Examples:</p>
                <ul>
                    <li>chr8</li>
                    <li>chr8:21,445,873</li>
                    <li>chr8:21,445,873-24,623,697</li>
                    <li>chr4:166,014,727-chr15:23,731,397</li>
                </ul>
            `];
		for (let { title: t, fields: n } of this.app.datumSearch.listSearchableViews({ exampleLimit: 3 })) for (let { field: r, examples: i } of n) e.push(M`
                    <p>Search <em>${t}</em> (${r}). Examples:</p>
                    <ul>
                        ${i.map((e) => M`<li>${e}</li>`)}
                    </ul>
                `);
		let t = this.app.getSampleView()?.metadataView;
		if (t) {
			let n = t.getAttributeNames().map((e) => t.getAttributeInfo(e)).filter((e) => e.type == "nominal" || e.type == "ordinal").sort(() => .5 - Math.random()).map((e) => [...e.scale?.domain() ?? []].sort(() => .5 - Math.random())[0]).filter((e) => e !== void 0).slice(0, 3);
			n.length && e.push(M` <p>
                            Filter samples by categorical attributes. Examples:
                        </p>
                        <ul>
                            ${n.map((e) => M`<li>${e}</li>`)}
                        </ul>`);
		}
		return M`
            <div class="search-help" @click=${this._onSearchHelpClicked}>
                ${e}
            </div>
        `;
	}
	updated(e) {
		this._focused && this._inputField.select();
	}
	render() {
		return M`
            <div class="search">
                <input
                    type="text"
                    class="search-input"
                    .value=${this.getDefaultValue()}
                    @mousedown=${(e) => {
			this._focused || (this._inputField.focus(), e.preventDefault(), e.stopPropagation());
		}}
                    @keydown=${this._onSearchKeyDown.bind(this)}
                    @focus=${this._onSearchFocused}
                    @blur=${this._onSearchFocused}
                    ${nt(this.inputRef)}
                />
                ${Lw([this.hierarchyRevision, ...this.app.datumSearch.listSearchableViews({ exampleLimit: 0 }).flatMap(({ view: e, source: t }) => [
			e.id,
			t.dataRevision,
			t.readiness
		])], () => this._getSearchHelp())}
            </div>
        `;
	}
};
customElements.define("genome-spy-search-field", zw);
function Bw(e, t) {
	return new Promise((n) => {
		let r = 0, i = 700 / e.length + 30;
		function a() {
			t.value = e.substring(0, r), r >= e.length ? setTimeout(n, 500) : (r++, setTimeout(a, Math.random() * i * 2));
		}
		a();
	});
}
function Vw(e) {
	let t;
	return e.visit((e) => {
		for (let n of ["x", "y"]) {
			let r = e.resolutions.scale[n];
			if (r && r.type == "locus" && r.isZoomable()) return t = r, an;
		}
	}), t;
}
var Hw = {
	name: "@genome-spy/app",
	description: "GenomeSpy-based visualization tool for analyzing multiple biological samples.",
	author: {
		name: "Kari Lavikka",
		email: "kari.lavikka@helsinki.fi"
	},
	contributors: [],
	license: "MIT",
	homepage: "https://genomespy.app/",
	version: "1.4.0",
	main: "dist/index.js",
	module: "dist/app.es.js",
	type: "module",
	types: "src/index.d.ts",
	exports: {
		".": {
			types: "./src/index.d.ts",
			development: "./src/index.js",
			import: "./dist/app.es.js",
			default: "./dist/index.js"
		},
		"./agentApi": {
			types: "./src/agentApi/index.d.ts",
			development: "./src/agentApi/index.js",
			import: "./dist/agentApi.es.js",
			default: "./dist/agentApi.es.js"
		},
		"./agentShared": {
			types: "./src/agentShared/index.d.ts",
			development: "./src/agentShared/index.js",
			import: "./dist/agentShared.es.js",
			default: "./dist/agentShared.es.js"
		},
		"./browser": {
			import: "./dist/index.es.js",
			default: "./dist/index.js"
		},
		"./dialog": {
			types: "./src/dialog/index.d.ts",
			development: "./src/dialog/index.js",
			import: "./dist/dialog.es.js",
			default: "./dist/dialog.es.js"
		},
		"./schema.json": "./dist/schema.json",
		"./style.css": "./dist/style.css"
	},
	files: ["dist/", "src/**/*.d.ts"],
	repository: {
		type: "git",
		url: "git+https://github.com/genome-spy/genome-spy.git",
		directory: "packages/app"
	},
	scripts: {
		dev: "node dev-server.mjs",
		build: "rm -rf dist && mkdir -p dist && vite build && vite build --config vite.agent-subpaths.config.js && npm run build:schema && node scripts/verifyProductionBundle.mjs",
		"build:schema": "mkdir -p dist && node ../../scripts/generateSpecSchema.mjs app > dist/schema.json",
		"test:tsc": "npm run test:tsc:src && npm run test:tsc:tests && npm run test:tsc:public",
		"test:tsc:src": "tsc -p tsconfig.json --noEmit",
		"test:tsc:tests": "tsc -p tsconfig.tests.json --noEmit",
		"test:tsc:public": "tsc -p tsconfig.public.json --noEmit",
		"smoke:examples:webgpu": "node ../core/scripts/runWebGpuExamples.mjs --scope app --all --compare-webgl",
		storybook: "storybook dev -p 6006",
		"build-storybook": "storybook build"
	},
	dependencies: {
		"@fortawesome/fontawesome-free": "^6.4.2",
		"@fortawesome/fontawesome-svg-core": "^6.4.2",
		"@fortawesome/free-solid-svg-icons": "^6.4.2",
		"@genome-spy/core": "^1.4.0",
		"@genome-spy/figwig": "^0.4.0",
		"@genome-spy/ui-components": "^0.2.0",
		"@reduxjs/toolkit": "^2.11.0",
		"d3-color": "^3.1.0",
		idb: "^7.1.1",
		lit: "^3.3.0",
		"lz-string": "^1.4.4",
		mapsort: "^1.0.5",
		micromark: "^4.0.0",
		"redux-undo": "^1.0.1",
		"vega-util": "2.1.0",
		zarrita: "^0.6.1"
	},
	devDependencies: {
		"@genome-spy/app-agent": "^1.4.0",
		"@genome-spy/inspector": "^1.4.0"
	}
};
//#endregion
//#region ../app/src/utils/version.js
function Uw(e) {
	return M`<a
        href="https://github.com/genome-spy/genome-spy/releases/tag/v${e}"
        target="_blank"
        >v${e}</a
    >`;
}
//#endregion
//#region ../app/src/utils/dependency.js
function Ww(e, t) {
	return new CustomEvent("query-dependency", {
		detail: {
			name: e,
			setter: t
		},
		bubbles: !0
	});
}
//#endregion
//#region ../app/src/utils/nestPaths.js
function Gw(e) {
	if (!e?.length) throw Error("Can't nest an empty array!");
	let t = Kw(null);
	for (let n of e) {
		if (!n?.length) throw Error("Cannot nest, element has no path!");
		let e = t;
		for (let t of n) {
			let n = e.children.find((e) => e.item === t);
			n || (n = Kw(t), e.children.push(n)), e = n;
		}
	}
	return t.children[0];
}
var Kw = (e) => ({
	item: e,
	children: []
}), qw = class extends N {
	static properties = {
		items: { type: Array },
		label: {
			type: String,
			attribute: "aria-label"
		},
		rowHeight: { type: Number },
		buffer: { type: Number },
		blockMultiplier: { type: Number }
	};
	#e = 0;
	#t = 0;
	#n = null;
	#r = null;
	#i = null;
	#a = new ResizeObserver(() => this.#c());
	constructor() {
		super(), this.items = [], this.label = "Data preview", this.rowHeight = 32, this.buffer = 5, this.blockMultiplier = 3;
	}
	static styles = j`
        :host {
            display: block;
            position: relative;

            font-size: inherit;
            font-family: inherit;

            --dg-border: var(
                --gs-control-border,
                var(--form-control-border-color, #ccc)
            );
        }

        .grid-root {
            background-color: var(--gs-control-background, transparent);
            color: var(--gs-control-text, inherit);
            border: 1px solid var(--dg-border);
            border-radius: var(
                --gs-control-radius,
                var(--form-control-border-radius, 4px)
            );
            display: flex;
            overflow: hidden;
            position: absolute;
            inset: 0;
        }

        .grid-body {
            flex: 1;
            min-width: 0;
            overflow: auto;
        }

        .grid-body:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: -2px;
        }

        table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            table-layout: fixed;
        }

        th {
            position: sticky;
            top: 0;
            z-index: 1;
            background-color: var(--gs-control-background, Canvas);
            text-align: left;
            height: var(--_row-height);
            border-bottom: 1px solid var(--gs-divider-color, var(--dg-border));
            font-weight: 600;
        }

        tbody tr:not(.spacer) {
            height: var(--_row-height);
        }

        td.cell {
            border-bottom: 1px solid
                var(--gs-divider-color, rgba(0, 0, 0, 0.03));
        }

        .spacer td {
            padding: 0;
            border: 0;
        }

        .cell.numeric {
            text-align: right;
            font-variant-numeric: tabular-nums;
        }

        .cell {
            padding: 0 0.5rem;
            box-sizing: border-box;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    `;
	connectedCallback() {
		super.connectedCallback(), this.#a.observe(this);
	}
	disconnectedCallback() {
		this.#a.disconnect(), super.disconnectedCallback();
	}
	firstUpdated() {
		this.#r = this.renderRoot.querySelector(".grid-body"), this.#c();
	}
	#o(e) {
		if (e == null) return 0;
		if (!this.#i) {
			let e = document.createElement("canvas");
			this.#i = e.getContext("2d");
		}
		let t = getComputedStyle(this), n = t.fontSize ?? "14px", r = t.fontFamily ?? "sans-serif", i = t.fontWeight ?? "400";
		this.#i.font = `${i} ${n} ${r}`;
		try {
			return this.#i.measureText(String(e)).width ?? 0;
		} catch {
			return String(e).length * (parseFloat(n) ?? 14) * .6;
		}
	}
	#s() {
		let e = this.items ?? [], t = e.length ? Object.keys(e[0]) : [], n = getComputedStyle(this), r = parseFloat(n.fontSize) || 14, i = 3 * r, a = 20 * r, o = Math.min(100, e.length), s = t.map((t) => {
			let n = this.#o(t ?? "");
			for (let r = 0; r < o; r++) {
				let i = e[r] ? e[r][t] : "", a = this.#o(i == null ? "" : String(i));
				a > n && (n = a);
			}
			return Math.ceil(Math.min(a, Math.max(i, n + 24)));
		}), c = t.map((t) => {
			let n = 0, r = 0;
			for (let i = 0; i < o; i++) {
				let a = e[i] ? e[i][t] : null;
				if (a != null && a !== "") {
					if (r++, typeof a == "number") n++;
					else if (typeof a == "string") {
						let e = a.trim();
						if (e === "") continue;
						let t = Number(e.replace(/[, ]+/g, ""));
						isFinite(t) && n++;
					}
				}
			}
			return r !== 0 && n / r >= .8;
		}), l = t.map((e, t) => ({
			key: e,
			label: e,
			width: s[t],
			isNumeric: c[t]
		}));
		this.#n = l;
	}
	#c() {
		if (!this.#r) return;
		let e = this.rowHeight, t = this.items?.length ?? 0, n = Math.max(1, Math.ceil((this.#r.clientHeight - e) / e)), r = Math.min(Math.floor(this.#r.scrollTop / e), Math.max(0, t - n)), i = this.blockMultiplier ?? 1, a = Math.max(1, Math.ceil(n * i)), o = Math.floor(r / a) * a, s = this.buffer ?? 0, c = Math.max(0, o - s), l = Math.max(o + a, r + n) + s, u = Math.max(0, Math.min(t, l) - c), d = this.#e !== c || this.#t !== u;
		this.#e = c, this.#t = u, d && this.requestUpdate();
	}
	willUpdate(e) {
		e.has("items") && this.#s(), (e.has("items") || e.has("rowHeight") || e.has("buffer") || e.has("blockMultiplier")) && this.#c();
	}
	#l(e) {
		return M`${e.map((e) => M`<th
                    scope="col"
                    class="cell ${e.isNumeric ? "numeric" : ""}"
                >
                    ${e.label}
                </th>`)}`;
	}
	#u(e, t) {
		return M`${t.map((t) => M`<td class="cell ${t.isNumeric ? "numeric" : ""}">
                    ${this.#d(e[t.key])}
                </td>`)}`;
	}
	#d(e) {
		return e == null ? M`` : typeof e == "object" ? M`${JSON.stringify(e)}` : M`${String(e)}`;
	}
	render() {
		let e = this.items ?? [], t = e.length ? Object.keys(e[0]) : [], n = e.length * this.rowHeight, r = this.#e ?? 0, i = e.slice(r, r + this.#t), a = this.#n || t.map((e) => ({
			key: e,
			label: e,
			width: null,
			isNumeric: !1
		})), o = M`<colgroup>
            ${a.map((e) => e.width ? M`<col style="width:${e.width}px" />` : M`<col />`)}
        </colgroup>`, s = r * this.rowHeight, c = i.length * this.rowHeight, l = Math.max(0, n - s - c), u = this.#n && this.#n.reduce((e, t) => e + (t.width ?? 0), 0) || null;
		return M`
            <div class="grid-root" part="grid">
                <div
                    class="grid-body"
                    part="body"
                    role="region"
                    aria-label=${this.label || "Data preview"}
                    tabindex="0"
                    @scroll=${this.#c}
                >
                    <table
                        aria-rowcount=${e.length + 1}
                        style="--_row-height:${this.rowHeight}px;min-width:${u ? u + "px" : "100%"}"
                    >
                        ${o}
                        <thead>
                            <tr aria-rowindex="1">
                                ${this.#l(a)}
                            </tr>
                        </thead>
                        <tbody>
                            ${this.#f(s, a.length)}
                            ${i.map((e, t) => M`<tr aria-rowindex=${r + t + 2}>
                                        ${this.#u(e, a)}
                                    </tr>`)}
                            ${this.#f(l, a.length)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
	}
	#f(e, t) {
		return e > 0 ? M`<tr
                  class="spacer"
                  aria-hidden="true"
                  style="height:${e}px"
              >
                  <td colspan=${t}></td>
              </tr>` : A;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/dataGrid.js
customElements.define("gs-data-grid", qw);
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/filePicker.js
var Jw = class extends N {
	static properties = {
		accept: { type: String },
		multiple: { type: Boolean }
	};
	static styles = j`
        button {
            font: inherit;
            color: var(--gs-control-text, inherit);
            padding: var(--gs-file-picker-padding, 4px 12px);
            border: 1px solid var(--gs-control-border, #b3b3b3);
            border-radius: var(--gs-control-radius, 4px);
            background: var(
                --gs-file-picker-background,
                var(--gs-button-background, #fff)
            );
            box-shadow: var(--gs-button-shadow, none);
            cursor: pointer;
        }

        button:hover {
            background: var(
                --gs-file-picker-hover,
                var(
                    --gs-button-hover-background,
                    var(
                        --gs-hover-background,
                        var(
                            --gs-file-picker-background,
                            var(--gs-button-background, #f0f2f4)
                        )
                    )
                )
            );
        }

        button:active {
            background: var(
                --gs-button-selected-background,
                var(--gs-selected-background, #dfe5eb)
            );
            box-shadow: var(--gs-button-selected-shadow, none);
        }

        button:focus-visible {
            outline: 2px solid var(--gs-focus-color, currentColor);
            outline-offset: 2px;
        }
    `;
	constructor() {
		super(), this.accept = "", this.multiple = !1;
	}
	openPicker() {
		this.renderRoot.querySelector("input").click();
	}
	focus(e) {
		this.renderRoot.querySelector("button").focus(e);
	}
	#e(e) {
		let t = e.currentTarget;
		t.files.length && this.dispatchEvent(new CustomEvent("gs-files-chosen", {
			detail: { files: t.files },
			bubbles: !0,
			composed: !0
		})), t.value = "";
	}
	render() {
		return M`
            <button type="button" part="button" @click=${this.openPicker}>
                <slot>Choose files</slot>
            </button>
            <input
                id="file-input"
                type="file"
                hidden
                accept=${this.accept}
                ?multiple=${this.multiple}
                @change=${this.#e}
            />
        `;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/filePicker.js
customElements.define("gs-file-picker", Jw);
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/dropZone.js
var Yw = class extends N {
	static properties = {
		accept: { type: String },
		multiple: { type: Boolean },
		dropText: { type: String },
		_dragOver: { state: !0 }
	};
	constructor() {
		super(), this.accept = "", this.multiple = !1, this.dropText = "Drop a file here or", this._dragOver = !1;
	}
	static styles = [Pi, j`
            :host {
                display: block;
                font-size: inherit;
                font-family: inherit;
            }

            .drop-zone {
                border: 2px dashed var(--gs-control-border, #ced4da);
                border-radius: var(--gs-drop-zone-radius, 8px);
                padding: 1.25rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition:
                    box-shadow 0.15s ease,
                    transform 0.12s ease,
                    background-color 0.12s ease;
            }

            .drop-zone.drop-over {
                background-color: var(
                    --gs-drop-zone-active-background,
                    rgba(106, 160, 255, 0.06)
                );
                border-color: var(
                    --gs-accent-color,
                    var(--gs-theme-primary, #6aa0ff)
                );
                box-shadow: 0 8px 24px rgba(106, 160, 255, 0.08);
            }

            .drop-inner {
                display: flex;
                gap: 1rem;
                align-items: center;
            }

            .drop-icon {
                font-size: 2rem;
            }
        `];
	render() {
		return M`
            <div
                part="drop-zone"
                class=${this._dragOver ? "drop-zone drop-over" : "drop-zone"}
                @dragover=${(e) => this.#e(e)}
                @dragleave=${(e) => this.#t(e)}
                @drop=${(e) => this.#n(e)}
            >
                <slot name="picker">
                    <div class="drop-inner">
                        <div class="drop-icon">${Fi(_i)}</div>
                        <div class="drop-text">${this.dropText}</div>
                        <gs-file-picker
                            .accept=${this.accept}
                            .multiple=${this.multiple}
                            exportparts="button: picker-button"
                            >Choose file</gs-file-picker
                        >
                    </div>
                </slot>
            </div>
        `;
	}
	#e(e) {
		e.preventDefault(), e.dataTransfer.dropEffect = "copy", this._dragOver = !0;
	}
	#t(e) {
		e.preventDefault(), this._dragOver = !1;
	}
	#n(e) {
		e.preventDefault(), this._dragOver = !1;
		let t = e.dataTransfer;
		if (t.files.length) {
			let e = t.files;
			this.#r(e);
		}
	}
	#r(e) {
		let t = new CustomEvent("gs-files-chosen", {
			detail: { files: e },
			bubbles: !0,
			composed: !0
		});
		this.dispatchEvent(t);
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/dropZone.js
customElements.define("gs-upload-drop-zone", Yw);
//#endregion
//#region ../app/src/sampleView/metadata/metadataHierarchyConfigurator.js
var Xw = "sample", Zw = class extends N {
	static properties = {
		_pathRoot: { state: !0 },
		metadataRecords: {},
		addUnderGroup: { state: !0 },
		separator: { type: String }
	};
	constructor() {
		super(), this.metadataRecords = [], this.addUnderGroup = "", this.separator = "", this._pathRoot = null, this._separatorManuallySet = !1, this._columns = [], this._scales = /* @__PURE__ */ new Map(), this._metadataNodeTypes = /* @__PURE__ */ new Map();
	}
	static styles = [Li, j`
            :host {
                display: block;
            }

            .gs-form-group {
                margin-bottom: 12px;
            }

            .table-wrapper {
                border: 1px solid var(--form-control-border-color, #ccc);
                border-radius: var(--form-control-border-radius, 4px);
                overflow: hidden;
                margin-top: 0.5em;
            }

            table {
                width: 100%;
                border-collapse: collapse;

                .btn {
                    padding: 4px 8px;
                    margin-top: -2px;
                    margin-bottom: -2px;
                }
            }

            th,
            td {
                text-align: left;
                padding: 0.4em 0.6em;
                box-sizing: border-box;
                border-bottom: 1px solid rgba(0, 0, 0, 0.03);
            }

            th {
                font-weight: 600;
                border-bottom-color: var(--form-control-border-color, #ccc);
            }

            td {
                font-size: 90%;
            }

            .scheme-preview img {
                height: 16px;
                vertical-align: middle;
                margin-right: 6px;
            }

            .btn svg {
                width: 1em;
            }

            span.unset {
                text-decoration: line-through;
            }

            select.invalid {
                color: var(--danger-color, #dc3545);
                border-color: var(--danger-color, #dc3545);
            }
        `];
	#e() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.metadataRecords || []) for (let n of Object.keys(t)) e.add(n);
		this._columns = Array.from(e).filter((e) => e !== Xw);
	}
	#t() {
		this._rawTypes = /* @__PURE__ */ new Map();
		for (let e of Gn(this._pathRoot)) if (e.path) {
			let t = or(this.metadataRecords.map((t) => t[e.attribute]).filter((e) => e != null));
			this._rawTypes.set(e.attribute, t);
		}
	}
	#n() {
		let e = sr(this._rawTypes, this._pathRoot);
		for (let [t, n] of e.entries()) this._metadataNodeTypes.has(t) || this._metadataNodeTypes.set(t, n);
	}
	firstUpdated() {
		this.#e();
		let e = this._columns;
		if (e.length > 0 && !this._separatorManuallySet) {
			let t = qn(e);
			t && t !== this.separator && (this.separator = t);
		}
		this._pathRoot = Wn(e, this.separator), this.#t(), this.#n(), this.#c();
	}
	updated(e) {
		super.updated(e), e.has("metadataRecords") && (this.#e(), this.#t()), e.has("separator") && (this._pathRoot = Wn(this._columns, this.separator), this.#n(), this.#c());
	}
	#r(e) {
		this.addUnderGroup = e.target.value.trim(), this.#c();
	}
	#i(e) {
		this.separator = e.target.value, this._separatorManuallySet = !0, this.#c();
	}
	async #a(e) {
		let t = ((e) => {
			for (let t of [e, ...Kn(e)]) {
				let e = this._metadataNodeTypes.get(t.path);
				if (e && e !== "unset" && e !== "inherit") return e;
			}
			return "nominal";
		})(e), n = [];
		for (let t of Gn(e)) if (t.attribute) for (let e of this.metadataRecords) {
			let r = e[t.attribute];
			r != null && n.push(r);
		}
		let r = n.length > 0 ? LS(t, n) : [], i = this._scales.get(e.path), a = await L("gs-configure-scale-dialog", (e) => {
			e.observedDomain = r, e.dataType = t, i && (e.scale = i);
		});
		if (a.ok) {
			let t = a.data;
			t && Object.keys(t).length > 0 ? this._scales.set(e.path, t) : this._scales.delete(e.path), this.requestUpdate(), this.#c();
		}
	}
	#o() {
		let e = (e) => {
			let t = e.target, n = t.dataset.path, r = t.value;
			this._metadataNodeTypes.set(n, r), this.requestUpdate(), this.#c();
		}, t = this.#s();
		return Tm(Gn(this._pathRoot), (n) => {
			let r = (e) => {
				let t = 0, n = e.parent;
				for (; n;) t++, n = n.parent;
				return t;
			}, i = n.path, a = n.children.size === 0, o = this._scales.get(i), s = o?.type ?? "", c = o?.domain ? JSON.stringify(o.domain) : "", l = o?.range ? JSON.stringify(o.range) : "", u = o?.scheme ?? null, d = this._metadataNodeTypes.get(n.path) ?? "unset", f = n.parent === null, p = f && this.addUnderGroup ? this.addUnderGroup : n.part, m = { marginLeft: `${r(n) * 20}px` };
			f && !this.addUnderGroup && (m.color = "gray");
			let h = { unset: a && d === "unset" }, g = { invalid: t.has(n.path) };
			return M`<tr>
                <td>
                    <span
                        style=${ke(m)}
                        class=${Rr(h)}
                        >${p}</span
                    >
                </td>
                <td>
                    <select
                        data-path="${n.path}"
                        class=${Rr(g)}
                        @change=${e}
                    >
                        ${[
				"nominal",
				"ordinal",
				"quantitative",
				"unset",
				"inherit"
			].map((e) => M`<option
                                    value="${e}"
                                    ?selected=${d === e}
                                >
                                    ${e}
                                </option>`)}
                    </select>
                </td>
                <td>${s}</td>
                <td>${c}</td>
                <td>
                    ${l || (u ? M`<span class="scheme-preview"
                                ><img
                                    src="${IS(u)}"
                                    alt="${u}"
                                    title="${u}"
                                />${u}</span
                            >` : "")}
                </td>
                <td style="text-align: right;">
                    <button
                        class="btn"
                        @click=${() => this.#a(n)}
                        title="Configure scale"
                        ?disabled=${d === "unset" || d === "inherit"}
                    >
                        ${H(Kr).node[0]}
                    </button>
                </td>
            </tr>`;
		});
	}
	#s() {
		let e = /* @__PURE__ */ new Set(), t = (e) => e === "nominal" || e === "ordinal" || e === "quantitative", n = this._metadataNodeTypes.get(""), r = t(n) ? n : null, i = (n, r) => {
			let a = this._metadataNodeTypes.get(n.path), o = r;
			t(a) ? o = a : a === "inherit" && !o && n.children.size === 0 && e.add(n.path);
			for (let e of n.children.values()) i(e, o);
		};
		return this._pathRoot && i(this._pathRoot, r), e;
	}
	render() {
		return M`
            <div class="gs-form-group">
                <label for="group-name">Root group name</label>
                <input
                    id="group-name"
                    type="text"
                    .value=${this.addUnderGroup ?? ""}
                    placeholder="(optional) Group name under which to add new metadata"
                    @input=${this.#r}
                />
            </div>

            <div class="gs-form-group">
                <label for="separator">Hierarchy-level separator</label>
                <input
                    id="separator"
                    type="text"
                    .value=${this.separator ?? ""}
                    placeholder="(optional) Separator character for possible hierarchical groups (e.g. .)"
                    @input=${this.#i}
                />
            </div>

            <div>
                <label>Attributes</label>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Data type</th>
                                <th>Scale</th>
                                <th>Domain</th>
                                <th>Range</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.#o()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
	}
	getConfig() {
		let e = [...this.#s()];
		return {
			separator: this.separator ? this.separator : null,
			addUnderGroup: this.addUnderGroup ? this.addUnderGroup : null,
			scales: new Map(this._scales.entries().map(([e, t]) => [e, structuredClone(t)])),
			metadataNodeTypes: new Map(this._metadataNodeTypes),
			invalidInheritLeafNodes: e
		};
	}
	#c() {
		this.dispatchEvent(new CustomEvent("metadata-config-change", {
			detail: this.getConfig(),
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("gs-metadata-hierarchy-configurator", Zw);
//#endregion
//#region ../app/src/sampleView/metadata/metadataFileUtils.js
function Qw(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => t(r.result), r.onerror = () => n(r.error ?? /* @__PURE__ */ Error("Could not read file.")), r.readAsText(e);
	});
}
function $w(e, t) {
	return /\.json$/i.test(t) ? "json" : e.indexOf("	") >= 0 ? "tsv" : "csv";
}
//#endregion
//#region ../app/src/sampleView/metadata/uploadMetadataDialog.js
var eT = class extends F {
	static properties = {
		...super.properties,
		existingSampleIds: {},
		_fileName: { state: !0 },
		_parsedItems: { state: !0 },
		_page: { state: !0 }
	};
	#e;
	#t;
	#n;
	constructor() {
		super(), this.existingSampleIds = /* @__PURE__ */ new Set(), this.dialogTitle = "Load Custom Metadata", this._parsedItems = null, this._fileName = null, this._page = 0, this.#n = new rC(this, [
			{
				render: () => this.#o(),
				canAdvance: () => this._parsedItems != null
			},
			{
				render: () => this.#c(),
				canAdvance: () => this.#e?.statistics?.samplesInBoth?.size > 0
			},
			{
				render: () => this.#l(),
				onAdvance: () => this.#r()
			}
		]);
	}
	static styles = [...super.styles, j`
            dialog {
                width: 600px;
            }

            .upload-stats {
                margin-top: var(--gs-basic-spacing, 10px);
                font-size: 90%;
            }
        `];
	#r() {
		let e = this.#t;
		if (!e) throw Error("Metadata configuration is missing");
		if (e.invalidInheritLeafNodes.length > 0) return I("Some leaf attributes are set to inherit a type, but no ancestor defines one. Select a concrete type for those leaves or define a type higher in the hierarchy.", {
			title: "Warning",
			type: "warning",
			mount: this.parentElement
		}), !1;
		let t = $n(this._parsedItems, this.existingSampleIds, e);
		return this.finish({
			ok: !0,
			data: t
		}), this.triggerClose(), !1;
	}
	async #i(e) {
		let t = await Qw(e), n = $w(t, e.name);
		this._parsedItems = Et(t, {
			type: n,
			parse: "auto"
		}), this._fileName = e.name, this.#e = jn(this.existingSampleIds, this._parsedItems), this.#n.advance(1);
	}
	async #a(e) {
		let t = e.detail.files[0];
		await this.#i(t);
	}
	#o() {
		return M`${tT}

            <gs-upload-drop-zone
                accept=".csv,.tsv,.json"
                @gs-files-chosen=${(e) => this.#a(e)}
            ></gs-upload-drop-zone>`;
	}
	#s() {
		if (this.#e.error) return M`<div class="gs-alert danger">
                ${H(Mi).node[0]}
                <div>
                    <p>Errors found in metadata:</p>
                    <ul>
                        ${this.#e.error.map((e) => M`<li>${iT(e)}</li>`)}
                    </ul>
                    <p>Please fix the errors and try again.</p>
                </div>
            </div>`;
		if (this.#e.statistics) {
			let e = this.#e.statistics, t = e.unknownSamples.size > 0 || e.notCoveredSamples.size > 0;
			return M`<div
                class="${t ? "gs-alert warning" : "gs-alert info"}"
            >
                ${H(t ? Gr : li).node[0]}
                <div>
                    <p>
                        ${t ? "Metadata loaded (with caveats)!" : "Metadata loaded successfully!"}
                    </p>
                    <ul>
                        <li>
                            Unknown samples to be ignored:
                            <span>${e.unknownSamples.size}</span
                            >${rT(e.unknownSamples)}
                        </li>
                        <li>
                            Existing samples not covered by loaded metadata:
                            <span>${e.notCoveredSamples.size}</span
                            >${rT(e.notCoveredSamples)}
                        </li>
                        <li>
                            Matching samples:
                            <span>${e.samplesInBoth.size}</span>
                        </li>
                    </ul>
                </div>
            </div>`;
		}
	}
	#c() {
		return M`
            ${this.#s()}

            <p>Data preview (<code>${this._fileName}</code>):</p>

            <div style="margin-top: var(--gs-basic-spacing, 10px)">
                <gs-data-grid
                    .items=${this._parsedItems}
                    style="height: 240px"
                ></gs-data-grid>
            </div>
        `;
	}
	#l() {
		return M`<gs-metadata-hierarchy-configurator
            .metadataRecords=${this._parsedItems}
            @metadata-config-change=${(e) => {
			this.#t = e.detail;
		}}
        ></gs-metadata-hierarchy-configurator>`;
	}
	renderBody() {
		return this.#n.currentPage.render();
	}
	renderButtons() {
		let e = this.#n.isLastPage ? {
			label: "Finish",
			icon: null
		} : {
			label: "Next",
			icon: Vr
		};
		return [
			this.makeCloseButton("Cancel"),
			this.makeButton("Previous", () => this.#n.advance(-1), {
				iconDef: Wr,
				disabled: this.#n.isFirstPage
			}),
			this.makeButton(e.label, () => this.#n.advance(1), {
				iconDef: e.icon ?? void 0,
				disabled: !this.#n.canAdvance(),
				isPrimary: !0
			})
		];
	}
	resetWizard() {
		this.#n.reset(), this._parsedItems = null, this._fileName = null;
	}
};
customElements.define("gs-upload-metadata-dialog", eT);
var tT = M`<p>
        This wizard helps you load custom metadata for samples in the current
        visualization.
    </p>

    <p>
        Select a metadata file (CSV, TSV, or JSON). The file must include a
        header row and a <em>sample</em> column that uniquely identifies each
        sample. Additional columns will be added as new metadata fields.
    </p>

    <p>
        After upload, you can preview the rows, configure attribute types and
        scales, and only samples that match existing IDs will be kept.
    </p>`;
function nT(e, t) {
	return e.disposed ? Promise.resolve(!1) : ga("gs-upload-metadata-dialog", (t) => {
		t.existingSampleIds = new Set(e.sampleHierarchy.sampleData.ids), t.resetWizard();
	}, (t) => {
		if (!t.ok || e.disposed) return !1;
		let n = t.data;
		return e.runCohortOperation(() => (e.intentExecutor.dispatch(e.actions.addMetadata(n)), !0));
	}, { mount: t });
}
function rT(e, t = 3) {
	let n = Array.from(e), r = (e, t = ", ") => e.map((e, n) => M`${n > 0 ? t : ""}<code>${e}</code>`);
	if (n.length === 0) return "";
	if (n.length <= t) return M` (e.g., ${r(n)})`;
	{
		let e = n.slice(0, t);
		return M` (e.g., ${r(e)} and
        ${n.length - t} more)`;
	}
}
function iT(e) {
	return e.cases.length > 0 ? M`${e.message}${rT(e.cases)}` : e.count > 1 ? M`${e.message} (occurred ${e.count} times)` : e.message;
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/multiSelect.js
var aT = 0, oT = new Intl.NumberFormat().format, sT = globalThis.CSS?.supports("(anchor-name: --gs-multi-select-control) and (position-anchor: --gs-multi-select-control) and (inset-block-start: calc(anchor(end) + 4px)) and (min-inline-size: anchor-size(inline)) and (position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline)") ?? !1;
function cT(e) {
	return Array.isArray(e) ? { options: e } : e;
}
function lT(e) {
	return typeof e == "string" ? {
		id: e,
		label: e
	} : {
		id: e.id,
		label: e.label ?? e.id,
		detail: e.detail
	};
}
function uT(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = String(r).trim();
		e.length === 0 || t.has(e) || (t.add(e), n.push(e));
	}
	return n;
}
function dT(e) {
	return uT(e.split(/\r?\n/g));
}
var fT = class extends N {
	static properties = {
		selectedValues: { attribute: !1 },
		selectedLabels: { attribute: !1 },
		search: { attribute: !1 },
		commitDelimiters: { attribute: !1 },
		label: {
			type: String,
			attribute: "aria-label"
		},
		placeholder: { type: String },
		disabled: { type: Boolean },
		allowUnknown: {
			type: Boolean,
			attribute: "allow-unknown"
		},
		keepQueryOnSelect: {
			type: Boolean,
			attribute: "keep-query-on-select"
		},
		debounceMs: {
			type: Number,
			attribute: "debounce-ms"
		},
		maxSuggestions: {
			type: Number,
			attribute: "max-suggestions"
		},
		_query: { state: !0 },
		_loading: { state: !0 },
		_searchFailed: { state: !0 },
		_open: { state: !0 },
		_activeIndex: { state: !0 },
		_suggestions: { state: !0 },
		_inputHasFocus: { state: !0 }
	};
	static styles = [Li, j`
            :host {
                display: block;
            }

            .control {
                anchor-name: --gs-multi-select-control;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.2em;
                width: 100%;
                box-sizing: border-box;
                padding: 0.3em 0.5em;
                font-size: 1em;
                line-height: 1.5;
                color: var(--form-control-color);
                background-color: var(--gs-control-background, #fff);
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                transition:
                    border-color 0.15s ease-in-out,
                    box-shadow 0.15s ease-in-out;
                cursor: text;
            }

            .control:focus-within {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            :host(.is-invalid) .control {
                border-color: var(--danger-color, #dc3545);
                box-shadow: 0 0 0 0.2rem rgb(220 53 69 / 25%);
            }

            .pill {
                display: inline-flex;
                align-items: center;
                gap: 0.35em;
                max-width: 100%;
                background: var(--gs-selected-background, #edf2f7);
                border: 1px solid var(--gs-control-border, #d4dce4);
                border-radius: 999px;
                padding: 0.1em 0.55em;
                font-size: 0.93em;
                line-height: 1.4;
            }

            .pill-label {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 18em;
            }

            .pill-remove {
                border: 0;
                background: transparent;
                color: var(--gs-muted-text, #495057);
                font-size: 1.1em;
                line-height: 1;
                padding: 0;
                margin: 0;
                cursor: pointer;
            }

            .query {
                flex: 1;
                min-width: 8em;
                border: 0;
                outline: 0;
                padding: 0.1em 0.25em;
                margin: 0;
                background: transparent;
                font: inherit;
                color: inherit;
            }

            .query::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            .dropdown {
                position: fixed;
                margin: 0;
                inset: auto;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                background: var(--gs-control-background, #fff);
                box-shadow: 0 6px 16px rgb(0 0 0 / 12%);
                padding: 0.2em 0;
            }

            .dropdown:not([data-positioned]) {
                visibility: hidden;
            }

            .dropdown.anchored {
                position-anchor: --gs-multi-select-control;
                inset-block-start: calc(anchor(end) + 4px);
                inset-inline-start: anchor(start);
                box-sizing: border-box;
                min-inline-size: anchor-size(inline);
                position-try-fallbacks:
                    flip-block,
                    flip-inline,
                    flip-block flip-inline;
            }

            .listbox {
                max-height: 16rem;
                overflow: auto;
            }

            .option {
                display: flex;
                align-items: baseline;
                justify-content: space-between;
                gap: 0.75em;
                overflow-wrap: anywhere;
                padding: 0.35em 0.75em;
                cursor: pointer;
                background: transparent;
            }

            .option-detail {
                color: var(--gs-muted-text, #606060);
            }

            .option.active {
                background: var(--gs-selected-background, #eef3ff);
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: -2px;
            }

            .status {
                padding: 0.35em 0.75em;
                color: var(--gs-muted-text, #6c757d);
                font-size: 0.92em;
            }

            .summary {
                border-top: var(--form-control-border);
            }

            .control.disabled {
                background-color: var(--gs-disabled-background, #f4f4f4);
                color: var(--gs-disabled-text, var(--form-control-color));
                cursor: default;
            }

            .control.disabled .pill-remove,
            .control.disabled .query {
                cursor: default;
            }
        `];
	#e;
	#t;
	#n;
	#r = [];
	#i = {};
	#a = /* @__PURE__ */ new Map();
	#o;
	#s = 0;
	constructor() {
		super(), this.selectedValues = [], this.selectedLabels = {}, this.search = null, this.commitDelimiters = [], this.label = "Choose options", this.placeholder = "Type to search", this.disabled = !1, this.allowUnknown = !1, this.keepQueryOnSelect = !1, this.debounceMs = 180, this.maxSuggestions = 50, this._query = "", this._loading = !1, this._searchFailed = !1, this._open = !1, this._activeIndex = -1, this._suggestions = [], this._inputHasFocus = !1, this.#e = "gs-multiselect-listbox-" + String(aT++), this.#t = null, this.#n = 0, this.#o = null;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._inputHasFocus = !1, this.#d(), this.#b();
	}
	willUpdate(e) {
		e.has("selectedValues") && (this.selectedValues = uT(Array.from(this.selectedValues, (e) => String(e)))), (e.has("selectedValues") || e.has("maxSuggestions")) && this.#S(), e.has("disabled") && this.disabled && (this._inputHasFocus = !1, this.#d());
	}
	updated(e) {
		e.has("_open") && this.#x(), e.has("_activeIndex") && this.#_(), !sT && this._open && (e.has("_suggestions") || e.has("_loading")) && this.#v();
	}
	get value() {
		return this.selectedValues;
	}
	set value(e) {
		this.selectedValues = uT(e);
	}
	focus() {
		this.#p();
	}
	refreshSuggestions() {
		this.search && !this.disabled && this.#c();
	}
	#c() {
		if (this.#l(), this.#r = [], this.#i = {}, this._suggestions = [], this._activeIndex = -1, this._searchFailed = !1, !this.search || this.disabled || !this.isConnected) return;
		let e = this._query, t = this.#n;
		this._loading = !0, this.#t = window.setTimeout(() => {
			this.#t = null, this.#f(e, t);
		}, this.debounceMs);
	}
	#l() {
		this.#n++, this._loading = !1, this.#t !== null && (window.clearTimeout(this.#t), this.#t = null);
	}
	#u() {
		this._inputHasFocus && !this.disabled && this.search && this.#c();
	}
	#d() {
		this._open = !1, this._activeIndex = -1, this.#l();
	}
	async #f(e, t) {
		if (!this.search) this._loading = !1, this._open = !1;
		else try {
			let n = await this.search(e);
			if (t !== this.#n || this.disabled || !this.isConnected) return;
			let { options: r, totalMatches: i, totalItems: a } = cT(n);
			this.#r = r.map(lT), this.#i = {
				totalMatches: i,
				totalItems: a
			}, this.#S(), this._open = this._inputHasFocus && (this._suggestions.length > 0 || e.trim().length > 0), this._activeIndex = this._open && this._suggestions.length > 0 ? 0 : -1;
		} catch {
			t === this.#n && (this._searchFailed = !0, this._open = this._inputHasFocus);
		} finally {
			t === this.#n && (this._loading = !1);
		}
	}
	#p() {
		this.renderRoot.querySelector("input.query")?.focus();
	}
	#m() {
		return this.renderRoot.querySelector(".control");
	}
	#h() {
		return this.renderRoot.querySelector(".dropdown");
	}
	#g(e) {
		return this.#e + "-opt-" + e;
	}
	#_() {
		this._activeIndex < 0 || !this.#h()?.hasAttribute("data-positioned") || this.renderRoot.querySelector("#" + this.#g(String(this._activeIndex)))?.scrollIntoView({ block: "nearest" });
	}
	#v() {
		let e = this.#m(), t = this.#h();
		if (!e || !t || !this._open) return;
		let n = e.getBoundingClientRect().width;
		t.style.minWidth = String(n) + "px";
		let r = ++this.#s;
		wg(e, t, {
			placement: "bottom-start",
			strategy: "fixed",
			middleware: [xg(4), Cg()]
		}).then(({ x: e, y: n }) => {
			this._open && r === this.#s && (t.style.left = String(e) + "px", t.style.top = String(n) + "px", t.hasAttribute("data-positioned") || (t.setAttribute("data-positioned", ""), this.#_()));
		});
	}
	#y() {
		let e = this.#m(), t = this.#h();
		e && t && (this.#b(), this.#o = bg(e, t, () => this.#v()));
	}
	#b() {
		this.#s++, this.#h()?.removeAttribute("data-positioned"), this.#o &&= (this.#o(), null);
	}
	#x() {
		let e = this.#h();
		if (!e) return;
		let t = typeof e.showPopover == "function" && typeof e.hidePopover == "function";
		this._open ? (t && !e.matches(":popover-open") && e.showPopover(), sT ? e.setAttribute("data-positioned", "") : this.#y()) : (this.#b(), t && e.matches(":popover-open") && e.hidePopover());
	}
	#S() {
		let e = new Set(this.selectedValues);
		for (let t of this.#a.keys()) e.has(t) || this.#a.delete(t);
		this._suggestions = this.#r.filter((t) => !e.has(t.id)).slice(0, Math.max(0, this.maxSuggestions)), this._suggestions.length === 0 ? this._activeIndex = -1 : this._activeIndex >= this._suggestions.length && (this._activeIndex = this._suggestions.length - 1);
	}
	#C() {
		this.dispatchEvent(new pT(Array.from(this.selectedValues)));
	}
	#w(e) {
		let t = new Set(this.selectedValues), n = [];
		for (let r of e) {
			let { id: e, label: i } = lT(r), a = e.trim();
			a.length === 0 || t.has(a) || (t.add(a), n.push(a), i && i !== e && this.#a.set(a, i));
		}
		return n.length !== 0 && (this.selectedValues = [...this.selectedValues, ...n], this.#C(), !0);
	}
	#T(e) {
		this.#w([e]), this.keepQueryOnSelect || (this._query = "", this.#u()), this.#p();
	}
	#E(e) {
		let t = this.selectedValues.filter((t) => t !== e);
		t.length !== this.selectedValues.length && (this.selectedValues = t, this.#C());
	}
	#D() {
		this.selectedValues.length !== 0 && (this.selectedValues = this.selectedValues.slice(0, this.selectedValues.length - 1), this.#C());
	}
	#O(e) {
		let t = e.toLowerCase();
		return this._suggestions.find((e) => e.id.toLowerCase() === t) ?? null;
	}
	#k(e, t) {
		let n = (e + t).toLowerCase();
		return this._suggestions.some((e) => e.id.toLowerCase().startsWith(n));
	}
	#A(e) {
		let t = this._query.trim();
		if (!this._open || t.length === 0) return !1;
		let n = this.#O(t);
		return !n || this.#k(t, e) ? !1 : (this.#T(n), !0);
	}
	#j() {
		if (this._loading && !this.allowUnknown) return;
		let e = this._query.trim(), t = this._open ? this._suggestions[this._activeIndex] ?? this.#O(e) : null;
		t ? this.#T(t) : this.allowUnknown && e && (this.#w([e]), this._query = "", this.#u());
	}
	#M(e) {
		this.disabled || e.target instanceof HTMLElement && e.target.closest("input, button") || (e.preventDefault(), this.#p());
	}
	#N(e) {
		let t = e.currentTarget;
		t && (this._query = t.value, e.isComposing ? this.#d() : this.#u());
	}
	#P() {
		this._inputHasFocus = !0, this.#u();
	}
	#F() {
		let e = (this._open || this._loading) && !this.disabled;
		this._inputHasFocus = !1, this.#d(), e && this.#I();
	}
	async #I() {
		let e = this._query.trim();
		if (e.length === 0) return;
		let t = this.#n, n = this.#O(e);
		if (!n && this.search) try {
			let { options: t } = cT(await this.search(e)), r = e.toLowerCase();
			n = t.map((e) => lT(e)).find((e) => e.id.toLowerCase() === r) ?? null;
		} catch {
			return;
		}
		n && t === this.#n && !this.disabled && this.isConnected && !this._inputHasFocus && (this.#w([n]), this._query = "");
	}
	#L(e) {
		if (!this.allowUnknown || this.disabled) return;
		let t = e.clipboardData?.getData("text/plain") ?? "";
		if (!t.includes("\n")) return;
		let n = dT(t);
		n.length !== 0 && (e.preventDefault(), this.#w(n), this._query = "", this.#d());
	}
	#R(e) {
		if (!(this.disabled || e.isComposing)) {
			if (this.commitDelimiters.includes(e.key)) this.#A(e.key) && (e.preventDefault(), e.stopPropagation());
			else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				if (!this.search) return;
				if (e.preventDefault(), e.stopPropagation(), !this._open) {
					this._loading || this.#u();
					return;
				}
				if (this._suggestions.length === 0) return;
				if (this._activeIndex < 0) {
					this._activeIndex = 0;
					return;
				}
				let t = e.key === "ArrowDown" ? 1 : -1, n = Math.max(0, Math.min(this._suggestions.length - 1, this._activeIndex + t));
				this._activeIndex = n;
			} else if (e.key === "Enter") {
				if (!this._open && !this._loading && !(this.allowUnknown && this._query.trim())) return;
				e.preventDefault(), e.stopPropagation(), this.#j();
			} else e.key === "Backspace" && this._query.length === 0 ? (e.stopPropagation(), this.#D()) : e.key === "Escape" && (this._open || this._loading) && (e.preventDefault(), e.stopPropagation(), this._query = "", this.#d());
		}
	}
	#z(e) {
		let t = this._suggestions[e];
		t && this._open && !this.disabled && this.#T(t);
	}
	#B() {
		if (this._loading) return "Loading...";
		if (this._searchFailed) return "Search failed. Edit the query to retry.";
		let e = this._suggestions.length, { totalMatches: t, totalItems: n } = this.#i, r = "";
		return e === 0 ? r = (t ?? 0) > 0 ? "No additional matches" : "No matches" : this._query.trim() && t !== void 0 ? r = t > e ? `Showing ${oT(e)} of ${oT(t)} matches` : `${oT(e)} ${e === 1 ? "match" : "matches"}` : (t !== void 0 || n !== void 0) && (r = `${oT(e)} ${e === 1 ? "suggestion" : "suggestions"}`), n === void 0 ? r : `${r} · ${oT(n)} in catalogue`;
	}
	render() {
		let e = this.label || "Choose options", t = this.selectedLabels ?? {}, n = this.#B(), r = this._open && this._activeIndex >= 0 ? this.#g(String(this._activeIndex)) : A;
		return M`
            <div
                class="control ${this.disabled ? "disabled" : ""}"
                part="control"
                @mousedown=${(e) => this.#M(e)}
            >
                ${this.selectedValues.map((e) => {
			let n = Object.hasOwn(t, e) ? t[e] : this.#a.get(e) ?? e, r = n === e ? n : `${n} (${e})`;
			return M`<span
                        class="pill"
                        part="chip"
                        title=${r}
                    >
                        <span class="pill-label">${n}</span>
                        <button
                            class="pill-remove"
                            part="remove-button"
                            type="button"
                            aria-label=${"Remove " + r}
                            ?disabled=${this.disabled}
                            @click=${() => {
				this.#E(e), this.#p();
			}}
                        >
                            ×
                        </button>
                    </span>`;
		})}

                <input
                    class="query"
                    part="input"
                    type="text"
                    role="combobox"
                    aria-label=${e}
                    aria-controls=${this.#e}
                    aria-expanded=${this._open ? "true" : "false"}
                    aria-busy=${this._loading ? "true" : A}
                    aria-autocomplete="list"
                    aria-activedescendant=${r}
                    placeholder=${this.placeholder}
                    .value=${this._query}
                    ?disabled=${this.disabled}
                    @focus=${() => this.#P()}
                    @blur=${() => this.#F()}
                    @paste=${(e) => this.#L(e)}
                    @input=${(e) => this.#N(e)}
                    @compositionend=${() => this.#u()}
                    @keydown=${(e) => this.#R(e)}
                />
            </div>

            <div
                class=${sT ? "dropdown anchored" : "dropdown"}
                part="panel"
                popover="auto"
                ?hidden=${!this._open}
                @toggle=${(e) => {
			e.newState === "closed" && this._open && !e.currentTarget.matches(":popover-open") && this.#d();
		}}
            >
                <div
                    id=${this.#e}
                    class="listbox"
                    role="listbox"
                    aria-label=${e}
                >
                    ${this._suggestions.map((e, t) => M`<div
                                id=${this.#g(String(t))}
                                class="option ${t === this._activeIndex ? "active" : ""}"
                                role="option"
                                part="option"
                                aria-selected=${t === this._activeIndex ? "true" : "false"}
                                @mousedown=${(e) => e.preventDefault()}
                                @mouseenter=${() => {
			this._activeIndex = t;
		}}
                                @click=${() => this.#z(t)}
                            >
                                <span
                                    >${e.label ?? e.id}</span
                                >
                                ${e.detail ? M`<small class="option-detail"
                                              >${e.detail}</small
                                          >` : A}
                            </div>`)}
                </div>
                ${n ? M`<div
                              class="status ${this._suggestions.length ? "summary" : ""}"
                              role="status"
                          >
                              ${n}
                          </div>` : A}
            </div>
        `;
	}
}, pT = class extends Event {
	values;
	constructor(e) {
		super("change", {
			bubbles: !0,
			composed: !0
		}), this.values = e;
	}
};
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/define/multiSelect.js
customElements.define("gs-multi-select", fT);
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceImportUtils.js
function mT(e) {
	let t = [];
	for (let n of e.split(/\r?\n/g)) {
		let e = n.trim();
		e && (t.includes(e) || t.push(e));
	}
	return t;
}
function hT({ queries: e, resolved: t }) {
	let n = t.ambiguous ?? [], r = t.columnIds.length > 100, i = t.columnIds.length > 0;
	return {
		queries: e,
		resolved: t,
		warnings: {
			missing: t.missing,
			ambiguous: n
		},
		blocking: {
			emptyInput: e.length === 0,
			noResolvableColumns: !i,
			overLimit: r
		}
	};
}
//#endregion
//#region ../app/src/utils/objectSearchIndex.js
var gT = class {
	#e;
	#t;
	constructor(e, t) {
		this.#e = t, this.#t = [], this.replace(e);
	}
	replace(e) {
		this.#t = e.map((e, t) => {
			let n = String(this.#e(e));
			return {
				item: e,
				key: n,
				normalizedKey: n.toLowerCase(),
				insertionOrder: t
			};
		}).sort((e, t) => {
			let n = e.normalizedKey.localeCompare(t.normalizedKey);
			if (n !== 0) return n;
			let r = e.key.localeCompare(t.key);
			return r === 0 ? e.insertionOrder - t.insertionOrder : r;
		});
	}
	*searchByPrefix(e) {
		let t = this.#t;
		if (t.length === 0) return;
		let n = String(e).toLowerCase(), r = n.length === 0 ? 0 : this.#n(t, n);
		for (let e = r; e < t.length; e++) {
			let r = t[e];
			if (n.length > 0 && !r.normalizedKey.startsWith(n)) break;
			yield r.item;
		}
	}
	#n(e, t) {
		let n = 0, r = e.length;
		for (; n < r;) {
			let i = n + (r - n >> 1);
			e[i].normalizedKey.localeCompare(t) < 0 ? n = i + 1 : r = i;
		}
		return n;
	}
}, _T = "Type to search or paste one id per line", vT = 100, yT = [",", " "];
function bT(e, t) {
	if ("error" in e) {
		let t = e.error[0], n = typeof t?.message == "string" ? t.message : "Invalid sample ids in metadata source.";
		return {
			severity: "error",
			summary: "Sample-id alignment check failed: " + String(n)
		};
	}
	let n = e.statistics, r = n.unknownSamples.size, i = n.notCoveredSamples.size;
	if (n.samplesInBoth.size === 0) return {
		severity: "error",
		summary: "No matching sample IDs. Import cannot continue.",
		details: (r > 0 ? " source-only IDs: " + String(r) + t(n.unknownSamples) : "").trim()
	};
	if (r > 0 || i > 0) {
		let e = [];
		return r > 0 && e.push(String(r) + " source sample IDs are not in the loaded sample set" + t(n.unknownSamples)), i > 0 && e.push(String(i) + " loaded sample-set IDs are not in the source" + t(n.notCoveredSamples)), {
			severity: "warning",
			summary: "Some sample IDs do not match. Import can continue: values will be added only to matched samples.",
			details: e.join("; ")
		};
	}
	return null;
}
var xT = class extends F {
	static properties = {
		...super.properties,
		sampleView: {},
		intentPipeline: {},
		source: {},
		columnInput: { state: !0 },
		groupPath: { state: !0 },
		_loading: { state: !0 },
		_error: { state: !0 },
		_preview: { state: !0 },
		_columnPlaceholder: { state: !0 },
		_availableColumnCount: { state: !0 },
		_alignmentIssue: { state: !0 },
		_showAlignmentDetails: { state: !0 }
	};
	static styles = [...super.styles, j`
            dialog {
                width: min(680px, calc(100vw - 2rem));
            }

            .stack {
                display: block;
            }

            .stack > .gs-form-group {
                margin-top: 0;
                margin-bottom: 0;
            }

            .stack > .gs-form-group + .gs-form-group {
                margin-top: var(--gs-basic-spacing, 10px);
            }

            .inline-link {
                appearance: none;
                background: none;
                border: 0;
                color: inherit;
                cursor: pointer;
                font: inherit;
                padding: 0;
                text-decoration: underline;
            }
        `];
	constructor() {
		super(), this.sampleView = null, this.intentPipeline = null, this.source = null, this.columnInput = "", this.groupPath = "", this._loading = !1, this._error = "", this._preview = null, this._columnPlaceholder = _T, this._availableColumnCount = void 0, this._columnSearchIndex = new gT([], (e) => e.id), this._previewVersion = 0, this._sourceContextVersion = 0, this._previewQueryKey = "", this._alignmentIssue = null, this._showAlignmentDetails = !1, this._columnValidationEnabled = !1, this._form = new Zg(this), this._form.defineField("columns", {
			valueKey: "columnInput",
			validate: () => this.#m()
		}), this._form.defineField("group", {
			valueKey: "groupPath",
			validate: () => null
		}), this.dialogTitle = "Import metadata from source";
	}
	willUpdate(e) {
		this.sampleView && this.source && (e.has("sampleView") || e.has("source")) && this.#e();
	}
	renderBody() {
		if (!this.sampleView || !this.source) throw Error("Import metadata dialog requires SampleView and a metadata source.");
		let e = this._preview?.readiness?.blocking, t = this._alignmentIssue, n = typeof this._availableColumnCount == "number" ? "Columns to import (" + String(this._availableColumnCount) + " available)" : "Columns to import";
		return M`
            <div class="stack">
                <div class="gs-alert info">
                    ${H(li).node[0]}
                    <div>
                        Import one or more metadata columns by searching,
                        selecting, or pasting column ids.
                    </div>
                </div>

                ${t ? M`<div
                              class="gs-alert ${t.severity === "error" ? "danger" : t.severity}"
                          >
                              ${H(t.severity === "info" ? li : t.severity === "warning" ? Gr : Mi).node[0]}
                              <span>
                                  ${t.summary}${t.details ? this._showAlignmentDetails ? M` ${t.details}` : M` <button
                                                    class="inline-link"
                                                    type="button"
                                                    @click=${(e) => this.#d(e)}
                                                >
                                                    Show the problems
                                                </button>` : A}
                              </span>
                          </div>` : A}
                ${this._error ? M`<div class="gs-alert danger">
                              ${H(Mi).node[0]}
                              <span>${this._error}</span>
                          </div>` : A}

                <div class="gs-form-group">
                    <div class="label">${n}</div>
                    <gs-multi-select
                        id="columnInput"
                        autofocus
                        class=${this._form.error("columns") ? "is-invalid" : ""}
                        .debounceMs=${50}
                        .selectedValues=${mT(this.columnInput)}
                        .placeholder=${this._columnPlaceholder}
                        .search=${(e) => this.#o(e)}
                        .allowUnknown=${!0}
                        .commitDelimiters=${yT}
                        .maxSuggestions=${vT}
                        aria-invalid=${this._form.error("columns") ? "true" : "false"}
                        @focusin=${() => this.#n()}
                        @change=${(e) => this.#r(e)}
                    ></gs-multi-select>
                    ${this._form.feedback("columns")}
                </div>

                <div class="gs-form-group">
                    <label for="groupPath">Group path (optional)</label>
                    <input
                        id="groupPath"
                        type="text"
                        ${Qg(this._form, "group")}
                    />
                </div>

                ${e?.overLimit ? M`<div class="gs-alert danger">
                              Import exceeds the hard limit of 100 columns.
                          </div>` : A}
            </div>
        `;
	}
	renderButtons() {
		let e = this.#f();
		return [this.makeCloseButton("Cancel"), this.makeButton("Import", () => this.#p(), {
			iconDef: Zr,
			isPrimary: !0,
			disabled: !e
		})];
	}
	async #e() {
		if (!this.sampleView || !this.source) throw Error("Import metadata dialog requires SampleView and a metadata source.");
		this._previewVersion++, this._error = "", this._preview = null, this._alignmentIssue = null, this._showAlignmentDetails = !1, this._columnValidationEnabled = !1, this._columnSearchIndex.replace([]);
		let e = this.source.name ?? this.source.id ?? "source";
		this.dialogTitle = M`Import metadata from
            <em>${e}</em> source`, this.groupPath = this.source.groupPath ?? "";
		try {
			await this.sampleView.runCohortOperation(() => Promise.all([this.#c(), this.#s()]));
		} catch (e) {
			this._error = String(e);
		}
	}
	#t() {
		if (!this.sampleView || !this.source) throw Error("Import metadata dialog requires SampleView and a metadata source.");
		return Bb(this.sampleView).getAdapter(this.source);
	}
	#n() {
		this._columnValidationEnabled = !0;
	}
	#r(e) {
		let t = e;
		this.#i(t.values);
	}
	async #i(e) {
		let t = mT(e.join("\n"));
		this.columnInput = t.join("\n");
		try {
			await this.sampleView.runCohortOperation(() => this.#s());
		} catch (e) {
			this._error = String(e);
		}
	}
	#a() {
		(this._columnValidationEnabled || this._form.error("columns")) && this._form.revalidate("columns");
	}
	async #o(e) {
		let t = e.trim();
		return Array.from(this._columnSearchIndex.searchByPrefix(t), (e) => e.id);
	}
	async #s() {
		if (!this.sampleView || !this.source) return;
		let e = ++this._previewVersion, t = mT(this.columnInput), n = this.#g(t);
		if (t.length === 0) {
			let e = hT({
				queries: t,
				resolved: {
					columnIds: [],
					missing: [],
					ambiguous: []
				}
			});
			this._preview = { readiness: e }, this._previewQueryKey = n, this._error = "", this.#a();
		} else try {
			let r = await (await this.#t()).resolveColumns(t);
			if (e !== this._previewVersion) return;
			let i = hT({
				queries: t,
				resolved: r
			});
			this._preview = { readiness: i }, this._previewQueryKey = n, this._error = "", this.#a();
		} catch (t) {
			if (e !== this._previewVersion) return;
			this._error = String(t), this._preview = null, this._previewQueryKey = "", this.#a();
		}
	}
	#c() {
		if (!this.sampleView || !this.source) return;
		let e = ++this._sourceContextVersion, t = this.#t(), n = t.then((e) => e.listColumns()).then((t) => {
			e === this._sourceContextVersion && this.#l(t);
		}).catch(() => {
			e === this._sourceContextVersion && (this._columnPlaceholder = _T, this._availableColumnCount = void 0, this._columnSearchIndex.replace([]));
		}), r = t.then((e) => e.listSampleIds()).then((t) => {
			e === this._sourceContextVersion && (this.#u(t), this._showAlignmentDetails = !1);
		}).catch((t) => {
			e === this._sourceContextVersion && (this._alignmentIssue = {
				severity: "error",
				summary: "Could not validate sample-id alignment: " + String(t)
			}, this._showAlignmentDetails = !1);
		});
		return Promise.all([n, r]);
	}
	#l(e) {
		this._columnSearchIndex.replace(e), this._availableColumnCount = e.length, this._columnPlaceholder = _T, this.updateComplete.then(() => {
			this.renderRoot.querySelector("#columnInput")?.refreshSuggestions();
		});
	}
	#u(e) {
		if (!this.sampleView) return;
		let t = this.sampleView.sampleHierarchy.sampleData?.ids;
		if (!t) {
			this._alignmentIssue = {
				severity: "error",
				summary: "Could not validate sample-id alignment: Sample data has not been initialized."
			};
			return;
		}
		let n = jn(t, e.map((e) => ({ sample: e })));
		this._alignmentIssue = bT(n, (e) => this.#v(e));
	}
	#d(e) {
		e.preventDefault(), this._showAlignmentDetails = !0;
	}
	#f() {
		if (this._loading || this._form.hasErrors() || this._alignmentIssue?.severity === "error") return !1;
		let e = mT(this.columnInput);
		if (e.length === 0 || !this.source) return !1;
		if (this.#h(e) && this._preview) {
			let e = this._preview.readiness.blocking;
			if (e.noResolvableColumns || e.overLimit) return !1;
		}
		return !0;
	}
	async #p() {
		if (!this.sampleView || !this.intentPipeline) throw Error("Import metadata dialog requires SampleView and IntentPipeline.");
		try {
			return await this.sampleView.runCohortOperation(async () => {
				if (this._columnValidationEnabled = !0, await this.#s(), this._form.validateAll() || !this.#f() || !this.source) return !0;
				this._loading = !0, this._error = "";
				let e = { columnIds: this._preview.readiness.resolved.columnIds };
				return this.source.id && (e.sourceId = this.source.id), e.groupPath = this.groupPath.trim(), await this.intentPipeline.submit(this.sampleView.actions.addMetadataFromSource(e)), this.finish({ ok: !0 }), !1;
			});
		} catch (e) {
			return this._error = String(e), this._loading = !1, !0;
		}
	}
	#m() {
		let e = mT(this.columnInput);
		if (e.length === 0) return this._columnValidationEnabled ? "Enter at least one column id." : null;
		let t = this._preview?.readiness;
		if (!t || !this.#h(e)) return null;
		let n = t.blocking;
		if (n.overLimit) return "Import exceeds the hard limit of 100 columns.";
		if (n.noResolvableColumns) return "No matching columns were found.";
		let r = [...t.warnings.missing, ...t.warnings.ambiguous];
		return r.length > 0 ? "Columns not found: " + this.#_(r) + ". Fix the list before importing." : null;
	}
	#h(e) {
		return this._previewQueryKey === this.#g(e);
	}
	#g(e) {
		return e.join("\n");
	}
	#_(e) {
		let t = Array.from(new Set(e));
		return t.length <= 8 ? t.join(", ") : t.slice(0, 8).join(", ") + " and " + String(t.length - 8) + " more";
	}
	#v(e, t = 3) {
		let n = Array.from(e);
		return n.length === 0 ? "" : n.length <= t ? " (e.g. " + n.join(", ") + ")" : " (e.g. " + n.slice(0, t).join(", ") + " and " + String(n.length - t) + " more)";
	}
};
customElements.define("gs-import-metadata-source-dialog", xT);
function ST(e, t, n) {
	if (e.disposed) return Promise.resolve({ ok: !1 });
	if (!n) throw Error("Import metadata dialog requires a metadata source.");
	return L("gs-import-metadata-source-dialog", (r) => {
		r.sampleView = e, r.intentPipeline = t, r.source = n, r._columnValidationEnabled = !1, r._form.reset();
	});
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceMenu.js
var CT = class {
	async createImportMenuItem(e, t) {
		if (!e || !t) return;
		let n;
		try {
			n = await this.#e(e);
		} catch (t) {
			if (e.disposed) return;
			I("Could not load metadata sources: " + String(t), {
				title: "Warning",
				type: "warning"
			});
			return;
		}
		if (!(e.disposed || n.length === 0)) {
			if (n.length === 1) {
				let r = n[0];
				return {
					label: M`Import metadata from
                    <em>${r.label}</em> source`,
					icon: Ai,
					callback: () => ST(e, t, r.source)
				};
			}
			return {
				label: "Import metadata from source",
				icon: Ai,
				submenu: n.map((n) => ({
					label: n.label,
					callback: () => {
						n.source.id ? ST(e, t, n.source) : I("Metadata source \"" + n.label + "\" is missing \"id\". Source ids are required when multiple metadata sources are configured.", {
							title: "Warning",
							type: "warning"
						});
					}
				}))
			};
		}
	}
	async #e(e) {
		return (await Bb(e).getSources()).filter((e) => e.backend.backend !== "data" || kb(e) !== "*").map((e, t) => ({
			source: e,
			label: e.name ?? e.id ?? "Source " + String(t + 1)
		}));
	}
}, wT = class extends N {
	#e;
	#t;
	#n = null;
	#r = pt();
	#i = new CT();
	constructor() {
		super(), this.subscriptionController = new Rw(this), this.style.display = "none";
	}
	connectedCallback() {
		super.connectedCallback(), this.dispatchEvent(Ww("app", (e) => {
			this.#e = e;
		})), this.subscriptionController.addUnsubscribeCallback(hv(this.#e.store, (e) => e.lifecycle, () => this.#a())), this.subscriptionController.addUnsubscribeCallback(hv(this.#e.store, (e) => e.viewSettings, () => this.requestUpdate())), this.#a();
	}
	disconnectedCallback() {
		this.#o(), super.disconnectedCallback();
	}
	createRenderRoot() {
		return this;
	}
	#a() {
		let { appInitialized: e } = this.#e.store.getState().lifecycle;
		this.#o(), e && (this.#u(), this.requestUpdate(), this.style.display = this.#t ? "block" : "none");
	}
	#o() {
		Mg(this.#r.value) && Ng(), this.#n && this.#c();
	}
	#s(e, t, n) {
		let r = e.target.checked;
		e.stopPropagation(), (!n || r) && (this.#e.viewVisibility.setOverride(t, n || r !== t.isVisibleInSpec() ? r : void 0), this.#c(), this.requestUpdate(), this.#f());
	}
	#c() {
		this.#n = null, this.#e.genomeSpy.viewRoot.context.highlightView(null);
	}
	#l() {
		this.#e.viewVisibility.restoreChoices(void 0), this.#f();
	}
	#u() {
		let e = this.#e.genomeSpy.viewRoot;
		if (!e) return;
		let t = [];
		Kt(e, (e) => {
			t.push(e);
		});
		let n = t.filter(DT).map((t) => [...t.getDataAncestors()].filter((t) => t === e || DT(t)).reverse());
		this.#t = n.length ? Gw(n) : void 0;
	}
	#d() {
		let e = this.#e.genomeSpy.viewRoot;
		if (!e || !this.#t) return [];
		let { keys: t, radioGroups: n } = this.#e.viewVisibility, r = [], i = (a, o = -1) => {
			let s = a.item, c = s.visibilityIsExpression || s.isLocallyVisible(), l = t.get(s), u = n.get(l), d = !!(u && u.members.length > 1), f = [];
			s !== e && TT(s) && f.push(...ET(s, !0)), s instanceof Tv && (f.length && f.push({ type: "divider" }), f.push({
				label: "Sample metadata",
				type: "header"
			}, { type: "divider" }, {
				label: "Upload custom metadata",
				icon: Xr,
				callback: () => this.#h()
			}));
			let p;
			if (s instanceof Tv) {
				let e = f.slice();
				p = async () => {
					let t = await this.#i.createImportMenuItem(this.#e.getSampleView(), this.#e.intentPipeline);
					return t ? [...e, t] : e;
				};
			} else f.length && (p = () => f);
			if (o >= 0) {
				let e = s.getTitleText() ?? s.name ?? "", t = !c && a.children.length > 0 ? e + "..." : e, n = s.visibilityIsExpression ? void 0 : M` <label
                          class="checkbox"
                          @mouseover=${(e) => this.#m(e, s)}
                          @mouseout=${(e) => this.#m(e, s)}
                      >
                          <input
                              data-control-key=${`${l ?? e}:visibility`}
                              style=${`margin-left: ${o * 1.5}em;`}
                              type=${d ? "radio" : "checkbox"}
                              name=${d ? u.groupKey : A}
                              ?disabled=${!l || !CS(s)}
                              .checked=${$i(c)}
                              @change=${(e) => this.#s(e, s, d)}
                          />${t}
                      </label>`;
				r.push({
					label: e,
					key: l ?? e,
					customContent: n,
					submenu: p
				});
			}
			if (c) {
				o++;
				for (let e of a.children) i(e, o);
			}
		}, a = this.#t.children.length || !this.#t.item.explicitName ? -1 : 0;
		return i(this.#t, a), r;
	}
	#f() {
		this.#u();
		let e = this.#e.genomeSpy.viewRoot, t = this.#d(), n = [];
		e && TT(e) && n.push({
			label: "Parameters",
			submenu: () => ET(e, !1)
		}), t.length && (n.length && n.push({ type: "divider" }), n.push({
			label: "View visibility",
			type: "header"
		}, {
			label: "Restore defaults",
			callback: this.#e.viewVisibility.hasChoices ? () => this.#l() : void 0
		}, { type: "divider" }, ...t)), Ag({
			items: n,
			mode: "controls",
			label: "View settings"
		}, this.#r.value, "bottom-start");
	}
	#p() {
		Mg(this.#r.value) ? Ng() : this.#f();
	}
	render() {
		return M`
            <div class="dropdown bookmark-dropdown">
                <button
                    ${nt(this.#r)}
                    class="tool-btn"
                    title="View settings"
                    aria-haspopup="dialog"
                    aria-expanded="false"
                    @click=${this.#p.bind(this)}
                >
                    ${H(fi).node[0]}
                </button>
            </div>
        `;
	}
	#m(e, t) {
		e.type == "mouseover" ? (this.#n = t, this.#e.genomeSpy.viewRoot.context.highlightView(t)) : (this.#n === t && (this.#n = null), this.#e.genomeSpy.viewRoot.context.highlightView(null));
	}
	#h() {
		let e = this.#e.getSampleView();
		if (e) nT(e, this.closest(".genome-spy-app"));
		else throw Error("Cannot upload metadata without SampleView");
	}
}, TT = (e) => [...e.paramRuntime.paramConfigs.values()].some((e) => c(e) && e.bind), ET = (e, t) => {
	let n = [];
	return t && n.push({
		label: "Parameters",
		type: "header"
	}, { type: "divider" }), n.push({ customContent: M`<div class="gs-input-binding">
            ${ge(e.paramRuntime)}
        </div>` }), n;
}, DT = (e) => CS(e) && !!e.explicitName || TT(e) || e instanceof Tv;
customElements.define("genome-spy-view-visibility", wT);
//#endregion
//#region ../app/src/components/toolbar/provenanceToolbar.js
var OT = class extends N {
	constructor() {
		super(), this.provenance = void 0, this._subscriptions = new Rw(this);
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.provenance.store.subscribe(() => {
			let e = document.activeElement;
			this.requestUpdate();
			let t = this.querySelector("button[title='Provenance']");
			t instanceof HTMLElement && Mg(t) && (this.#t(t), e instanceof HTMLButtonElement && this.contains(e) && this.updateComplete.then(() => {
				e.disabled && (document.activeElement === e || document.activeElement === document.body) && Mg(t) && t.focus();
			}));
		});
		this._subscriptions.addUnsubscribeCallback(e);
	}
	createRenderRoot() {
		return this;
	}
	#e() {
		let e = [];
		return this.provenance.getFullActionHistory().forEach((t, n) => {
			if (!t) return;
			let r = $b(t), i = r ? void 0 : this.provenance.getActionInfo(t);
			(r || i) && e.push({
				label: r ? "Initial state" : i.provenanceTitle ?? i.title,
				icon: r ? Oi : i.icon ?? ti,
				current: n === this.provenance.getCurrentIndex(),
				callback: () => this.provenance.activateState(t.provenanceId)
			});
		}), e;
	}
	#t(e) {
		Ag({
			items: this.#e(),
			mode: "command",
			label: "Provenance",
			interactionBoundary: this
		}, e);
	}
	render() {
		return M`
            <div
                class="btn-group"
                @click=${(e) => e.stopPropagation()}
            >
                <button
                    class="tool-btn"
                    title="Undo (Z)"
                    ?disabled=${!this.provenance.isUndoable()}
                    @click=${() => this.provenance.undo()}
                >
                    ${H(ui).node[0]}
                </button>
                ${M`
            <div class="provenance-dropdown">
                <button
                    class="tool-btn"
                    title="Provenance"
                    ?disabled=${this.provenance.isEmpty()}
                    aria-haspopup="menu"
                    aria-expanded="false"
                    @click=${(e) => {
			let t = e.currentTarget;
			Mg(t) ? Ng() : this.#t(t);
		}}
                >
                    ${H(vi).node[0]}
                </button>
            </div>
        `}
                <button
                    class="tool-btn"
                    title="Redo"
                    ?disabled=${!this.provenance.isRedoable()}
                    @click=${() => this.provenance.redo()}
                >
                    ${H(si).node[0]}
                </button>
            </div>
        `;
	}
};
customElements.define("genome-spy-provenance-buttons", OT);
//#endregion
//#region ../../node_modules/decode-named-character-reference/index.dom.js
var kT = document.createElement("i");
function AT(e) {
	let t = "&" + e + ";";
	kT.innerHTML = t;
	let n = kT.textContent;
	return n.charCodeAt(n.length - 1) === 59 && e !== "semi" ? !1 : n !== t && n;
}
//#endregion
//#region ../../node_modules/micromark-util-chunked/index.js
function jT(e, t, n, r) {
	let i = e.length, a = 0, o;
	if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) o = Array.from(r), o.unshift(t, n), e.splice(...o);
	else for (n && e.splice(t, n); a < r.length;) o = r.slice(a, a + 1e4), o.unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4;
}
function J(e, t) {
	return e.length > 0 ? (jT(e, e.length, 0, t), e) : t;
}
//#endregion
//#region ../../node_modules/micromark-util-combine-extensions/index.js
var MT = {}.hasOwnProperty;
function NT(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) PT(t, e[n]);
	return t;
}
function PT(e, t) {
	let n;
	for (n in t) {
		let r = (MT.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) {
			MT.call(r, a) || (r[a] = []);
			let e = i[a];
			FT(r[a], Array.isArray(e) ? e : e ? [e] : []);
		}
	}
}
function FT(e, t) {
	let n = -1, r = [];
	for (; ++n < t.length;) (t[n].add === "after" ? e : r).push(t[n]);
	jT(e, 0, 0, r);
}
function IT(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) LT(t, e[n]);
	return t;
}
function LT(e, t) {
	let n;
	for (n in t) {
		let r = (MT.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) r[a] = i[a];
	}
}
//#endregion
//#region ../../node_modules/micromark-util-decode-numeric-character-reference/index.js
function RT(e, t) {
	let n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 || (n & 65535) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n);
}
//#endregion
//#region ../../node_modules/micromark-util-encode/index.js
var zT = {
	"\"": "quot",
	"&": "amp",
	"<": "lt",
	">": "gt"
};
function BT(e) {
	return e.replace(/["&<>]/g, t);
	function t(e) {
		return "&" + zT[e] + ";";
	}
}
//#endregion
//#region ../../node_modules/micromark-util-normalize-identifier/index.js
function VT(e) {
	return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
//#endregion
//#region ../../node_modules/micromark-util-character/index.js
var HT = ZT(/[A-Za-z]/), UT = ZT(/[\dA-Za-z]/), WT = ZT(/[#-'*+\--9=?A-Z^-~]/);
function GT(e) {
	return e !== null && (e < 32 || e === 127);
}
var KT = ZT(/\d/), qT = ZT(/[\dA-Fa-f]/), JT = ZT(/[!-/:-@[-`{-~]/);
function Y(e) {
	return e !== null && e < -2;
}
function X(e) {
	return e !== null && (e < 0 || e === 32);
}
function Z(e) {
	return e === -2 || e === -1 || e === 32;
}
var YT = ZT(/\p{P}|\p{S}/u), XT = ZT(/\s/);
function ZT(e) {
	return t;
	function t(t) {
		return t !== null && t > -1 && e.test(String.fromCharCode(t));
	}
}
//#endregion
//#region ../../node_modules/micromark-util-sanitize-uri/index.js
function QT(e, t) {
	let n = BT($T(e || ""));
	if (!t) return n;
	let r = n.indexOf(":"), i = n.indexOf("?"), a = n.indexOf("#"), o = n.indexOf("/");
	return r < 0 || o > -1 && r > o || i > -1 && r > i || a > -1 && r > a || t.test(n.slice(0, r)) ? n : "";
}
function $T(e) {
	let t = [], n = -1, r = 0, i = 0;
	for (; ++n < e.length;) {
		let a = e.charCodeAt(n), o = "";
		if (a === 37 && UT(e.charCodeAt(n + 1)) && UT(e.charCodeAt(n + 2))) i = 2;
		else if (a < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a)) || (o = String.fromCharCode(a));
		else if (a > 55295 && a < 57344) {
			let t = e.charCodeAt(n + 1);
			a < 56320 && t > 56319 && t < 57344 ? (o = String.fromCharCode(a, t), i = 1) : o = "�";
		} else o = String.fromCharCode(a);
		o &&= (t.push(e.slice(r, n), encodeURIComponent(o)), r = n + i + 1, ""), i &&= (n += i, 0);
	}
	return t.join("") + e.slice(r);
}
//#endregion
//#region ../../node_modules/micromark/lib/compile.js
var eE = {}.hasOwnProperty, tE = /^(https?|ircs?|mailto|xmpp)$/i, nE = /^https?$/i;
function rE(e) {
	let t = e || {}, n = !0, r = {}, i = [[]], a = [], o = [], s = IT([{
		enter: {
			blockQuote: re,
			codeFenced: ae,
			codeFencedFenceInfo: h,
			codeFencedFenceMeta: h,
			codeIndented: se,
			codeText: Ve,
			content: Te,
			definition: ye,
			definitionDestinationString: xe,
			definitionLabelString: h,
			definitionTitleString: h,
			emphasis: ze,
			htmlFlow: Ie,
			htmlText: Re,
			image: le,
			label: h,
			link: ue,
			listItemMarker: te,
			listItemValue: w,
			listOrdered: C,
			listUnordered: ee,
			paragraph: D,
			reference: h,
			resource: me,
			resourceDestinationString: he,
			resourceTitleString: h,
			setextHeading: De,
			strong: Be
		},
		exit: {
			atxHeading: ke,
			atxHeadingSequence: Ee,
			autolinkEmail: qe,
			autolinkProtocol: j,
			blockQuote: ie,
			characterEscapeValue: Me,
			characterReferenceMarkerHexadecimal: Ge,
			characterReferenceMarkerNumeric: Ge,
			characterReferenceValue: Ke,
			codeFenced: ce,
			codeFencedFence: k,
			codeFencedFenceInfo: oe,
			codeFencedFenceMeta: S,
			codeFlowValue: Pe,
			codeIndented: ce,
			codeText: He,
			codeTextData: Me,
			data: Me,
			definition: we,
			definitionDestinationString: Se,
			definitionLabelString: be,
			definitionTitleString: Ce,
			emphasis: A,
			hardBreakEscape: Fe,
			hardBreakTrailing: Fe,
			htmlFlow: Le,
			htmlFlowData: Me,
			htmlText: Le,
			htmlTextData: Me,
			image: ve,
			label: fe,
			labelText: de,
			lineEnding: Ne,
			link: ve,
			listOrdered: ne,
			listUnordered: T,
			paragraph: O,
			reference: S,
			referenceString: pe,
			resource: S,
			resourceDestinationString: ge,
			resourceTitleString: _e,
			setextHeading: je,
			setextHeadingLineSequence: Ae,
			setextHeadingText: Oe,
			strong: Ue,
			thematicBreak: We
		}
	}, ...t.htmlExtensions || []]), c = {
		definitions: r,
		tightStack: o
	}, l = {
		buffer: h,
		encode: x,
		getData: m,
		lineEndingIfNeeded: b,
		options: t,
		raw: v,
		resume: g,
		setData: p,
		tag: _
	}, u = t.defaultLineEnding;
	return d;
	function d(e) {
		let t = -1, n = 0, r = [], a = [], o = [];
		for (; ++t < e.length;) !u && (e[t][1].type === "lineEnding" || e[t][1].type === "lineEndingBlank") && (u = e[t][2].sliceSerialize(e[t][1])), (e[t][1].type === "listOrdered" || e[t][1].type === "listUnordered") && (e[t][0] === "enter" ? r.push(t) : f(e.slice(r.pop(), t))), e[t][1].type === "definition" && (e[t][0] === "enter" ? (o = J(o, e.slice(n, t)), n = t) : (a = J(a, e.slice(n, t + 1)), n = t + 1));
		a = J(a, o), a = J(a, e.slice(n)), t = -1;
		let c = a;
		for (s.enter.null && s.enter.null.call(l); ++t < e.length;) {
			let e = s[c[t][0]], n = c[t][1].type, r = e[n];
			eE.call(e, n) && r && r.call({
				sliceSerialize: c[t][2].sliceSerialize,
				...l
			}, c[t][1]);
		}
		return s.exit.null && s.exit.null.call(l), i[0].join("");
	}
	function f(e) {
		let t = e.length, n = 0, r = 0, i = !1, a;
		for (; ++n < t;) {
			let t = e[n];
			if (t[1]._container) a = void 0, t[0] === "enter" ? r++ : r--;
			else switch (t[1].type) {
				case "listItemPrefix":
					t[0] === "exit" && (a = !0);
					break;
				case "linePrefix": break;
				case "lineEndingBlank":
					t[0] === "enter" && !r && (a ? a = void 0 : i = !0);
					break;
				default: a = void 0;
			}
		}
		e[0][1]._loose = i;
	}
	function p(e, t) {
		c[e] = t;
	}
	function m(e) {
		return c[e];
	}
	function h() {
		i.push([]);
	}
	function g() {
		return i.pop().join("");
	}
	function _(e) {
		n && (p("lastWasTag", !0), i[i.length - 1].push(e));
	}
	function v(e) {
		p("lastWasTag"), i[i.length - 1].push(e);
	}
	function y() {
		v(u || "\n");
	}
	function b() {
		let e = i[i.length - 1], t = e[e.length - 1], n = t ? t.charCodeAt(t.length - 1) : null;
		n !== 10 && n !== 13 && n !== null && y();
	}
	function x(e) {
		return m("ignoreEncode") ? e : BT(e);
	}
	function S() {
		g();
	}
	function C(e) {
		o.push(!e._loose), b(), _("<ol"), p("expectFirstItem", !0);
	}
	function ee(e) {
		o.push(!e._loose), b(), _("<ul"), p("expectFirstItem", !0);
	}
	function w(e) {
		if (m("expectFirstItem")) {
			let t = Number.parseInt(this.sliceSerialize(e), 10);
			t !== 1 && _(" start=\"" + x(String(t)) + "\"");
		}
	}
	function te() {
		m("expectFirstItem") ? _(">") : E(), b(), _("<li>"), p("expectFirstItem"), p("lastWasTag");
	}
	function ne() {
		E(), o.pop(), y(), _("</ol>");
	}
	function T() {
		E(), o.pop(), y(), _("</ul>");
	}
	function E() {
		m("lastWasTag") && !m("slurpAllLineEndings") && b(), _("</li>"), p("slurpAllLineEndings");
	}
	function re() {
		o.push(!1), b(), _("<blockquote>");
	}
	function ie() {
		o.pop(), b(), _("</blockquote>"), p("slurpAllLineEndings");
	}
	function D() {
		o[o.length - 1] || (b(), _("<p>")), p("slurpAllLineEndings");
	}
	function O() {
		o[o.length - 1] ? p("slurpAllLineEndings", !0) : _("</p>");
	}
	function ae() {
		b(), _("<pre><code"), p("fencesCount", 0);
	}
	function oe() {
		_(" class=\"language-" + g() + "\"");
	}
	function k() {
		let e = m("fencesCount") || 0;
		e || (_(">"), p("slurpOneLineEnding", !0)), p("fencesCount", e + 1);
	}
	function se() {
		b(), _("<pre><code>");
	}
	function ce() {
		let e = m("fencesCount");
		e !== void 0 && e < 2 && c.tightStack.length > 0 && !m("lastWasTag") && y(), m("flowCodeSeenData") && b(), _("</code></pre>"), e !== void 0 && e < 2 && b(), p("flowCodeSeenData"), p("fencesCount"), p("slurpOneLineEnding");
	}
	function le() {
		a.push({ image: !0 }), n = void 0;
	}
	function ue() {
		a.push({});
	}
	function de(e) {
		a[a.length - 1].labelId = this.sliceSerialize(e);
	}
	function fe() {
		a[a.length - 1].label = g();
	}
	function pe(e) {
		a[a.length - 1].referenceId = this.sliceSerialize(e);
	}
	function me() {
		h(), a[a.length - 1].destination = "";
	}
	function he() {
		h(), p("ignoreEncode", !0);
	}
	function ge() {
		a[a.length - 1].destination = g(), p("ignoreEncode");
	}
	function _e() {
		a[a.length - 1].title = g();
	}
	function ve() {
		let e = a.length - 1, i = a[e], o = i.referenceId || i.labelId, s = i.destination === void 0 ? r[VT(o)] : i;
		for (n = !0; e--;) if (a[e].image) {
			n = void 0;
			break;
		}
		i.image ? (_("<img src=\"" + QT(s.destination, t.allowDangerousProtocol ? void 0 : nE) + "\" alt=\""), v(i.label), _("\"")) : _("<a href=\"" + QT(s.destination, t.allowDangerousProtocol ? void 0 : tE) + "\""), _(s.title ? " title=\"" + s.title + "\"" : ""), i.image ? _(" />") : (_(">"), v(i.label), _("</a>")), a.pop();
	}
	function ye() {
		h(), a.push({});
	}
	function be(e) {
		g(), a[a.length - 1].labelId = this.sliceSerialize(e);
	}
	function xe() {
		h(), p("ignoreEncode", !0);
	}
	function Se() {
		a[a.length - 1].destination = g(), p("ignoreEncode");
	}
	function Ce() {
		a[a.length - 1].title = g();
	}
	function we() {
		let e = a[a.length - 1], t = VT(e.labelId);
		g(), eE.call(r, t) || (r[t] = a[a.length - 1]), a.pop();
	}
	function Te() {
		p("slurpAllLineEndings", !0);
	}
	function Ee(e) {
		m("headingRank") || (p("headingRank", this.sliceSerialize(e).length), b(), _("<h" + m("headingRank") + ">"));
	}
	function De() {
		h(), p("slurpAllLineEndings");
	}
	function Oe() {
		p("slurpAllLineEndings", !0);
	}
	function ke() {
		_("</h" + m("headingRank") + ">"), p("headingRank");
	}
	function Ae(e) {
		p("headingRank", this.sliceSerialize(e).charCodeAt(0) === 61 ? 1 : 2);
	}
	function je() {
		let e = g();
		b(), _("<h" + m("headingRank") + ">"), v(e), _("</h" + m("headingRank") + ">"), p("slurpAllLineEndings"), p("headingRank");
	}
	function Me(e) {
		v(x(this.sliceSerialize(e)));
	}
	function Ne(e) {
		m("slurpAllLineEndings") || (m("slurpOneLineEnding") ? p("slurpOneLineEnding") : m("inCodeText") ? v(" ") : v(x(this.sliceSerialize(e))));
	}
	function Pe(e) {
		v(x(this.sliceSerialize(e))), p("flowCodeSeenData", !0);
	}
	function Fe() {
		_("<br />");
	}
	function Ie() {
		b(), Re();
	}
	function Le() {
		p("ignoreEncode");
	}
	function Re() {
		t.allowDangerousHtml && p("ignoreEncode", !0);
	}
	function ze() {
		_("<em>");
	}
	function Be() {
		_("<strong>");
	}
	function Ve() {
		p("inCodeText", !0), _("<code>");
	}
	function He() {
		p("inCodeText"), _("</code>");
	}
	function A() {
		_("</em>");
	}
	function Ue() {
		_("</strong>");
	}
	function We() {
		b(), _("<hr />");
	}
	function Ge(e) {
		p("characterReferenceType", e.type);
	}
	function Ke(e) {
		let t = this.sliceSerialize(e);
		v(x(m("characterReferenceType") ? RT(t, m("characterReferenceType") === "characterReferenceMarkerNumeric" ? 10 : 16) : AT(t))), p("characterReferenceType");
	}
	function j(e) {
		let n = this.sliceSerialize(e);
		_("<a href=\"" + QT(n, t.allowDangerousProtocol ? void 0 : tE) + "\">"), v(x(n)), _("</a>");
	}
	function qe(e) {
		let t = this.sliceSerialize(e);
		_("<a href=\"" + QT("mailto:" + t) + "\">"), v(x(t)), _("</a>");
	}
}
//#endregion
//#region ../../node_modules/micromark-factory-space/index.js
function Q(e, t, n, r) {
	let i = r ? r - 1 : Infinity, a = 0;
	return o;
	function o(r) {
		return Z(r) ? (e.enter(n), s(r)) : t(r);
	}
	function s(r) {
		return Z(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r));
	}
}
function iE(e, t, n, r, i, a) {
	let o = 0;
	return s;
	function s(t) {
		return a > 0 && Z(t) ? (e.enter(r), c(t)) : l(t);
	}
	function c(t) {
		return Z(t) && o < a ? (e.consume(t), o++, c) : (e.exit(r), l(t));
	}
	function l(e) {
		return o >= i ? t(e) : n(e);
	}
}
//#endregion
//#region ../../node_modules/micromark/lib/initialize/content.js
var aE = { tokenize: oE };
function oE(e) {
	let t = e.attempt(this.parser.constructs.contentInitial, r, i), n;
	return t;
	function r(n) {
		if (n === null) e.consume(n);
		else return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), Q(e, t, "linePrefix");
	}
	function i(t) {
		return e.enter("paragraph"), a(t);
	}
	function a(t) {
		let r = e.enter("chunkText", {
			contentType: "text",
			previous: n
		});
		return n && (n.next = r), n = r, o(t);
	}
	function o(t) {
		if (t === null) e.exit("chunkText"), e.exit("paragraph"), e.consume(t);
		else return Y(t) ? (e.consume(t), e.exit("chunkText"), a) : (e.consume(t), o);
	}
}
//#endregion
//#region ../../node_modules/micromark-util-edit-map/index.js
var sE = class {
	constructor() {
		this.index = /* @__PURE__ */ new Map(), this.map = [];
	}
	add(e, t, n) {
		cE(this, e, t, n, !1);
	}
	addBefore(e, t, n) {
		cE(this, e, t, n, !0);
	}
	consume(e) {
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function cE(e, t, n, r, i) {
	if (n === 0 && r.length === 0) return;
	let a = e.index.get(t);
	if (a) {
		a[1] += n, i ? (r.push(...a[2]), a[2] = r) : a[2].push(...r);
		return;
	}
	let o = [
		t,
		n,
		r
	];
	e.map.push(o), e.index.set(t, o);
}
//#endregion
//#region ../../node_modules/micromark/lib/initialize/document.js
var lE = { tokenize: dE }, uE = { tokenize: fE };
function dE(e) {
	let t = this, n = [], r = 0, i, a, o;
	return s;
	function s(i) {
		if (r < n.length) {
			let a = n[r];
			return t.containerState = a[1], e.attempt(a[0].continuation, c, l)(i);
		}
		return l(i);
	}
	function c(e) {
		if (r++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, i && v();
			let n = t.events.length, a = n, o;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				o = t.events[a][1].end;
				break;
			}
			_(r);
			let s = n;
			for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++;
			let c = new sE();
			return c.add(a + 1, 0, t.events.slice(n)), c.add(n, s - n, []), c.consume(t.events), l(e);
		}
		return s(e);
	}
	function l(a) {
		if (r === n.length) {
			if (!i) return f(a);
			if (i.currentConstruct && i.currentConstruct.concrete) return m(a);
			t.interrupt = !(!i.currentConstruct || i._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(uE, u, d)(a);
	}
	function u(e) {
		return i && v(), _(r), f(e);
	}
	function d(e) {
		return t.parser.lazy[t.now().line] = r !== n.length, o = t.now().offset, m(e);
	}
	function f(n) {
		return t.containerState = {}, e.attempt(uE, p, m)(n);
	}
	function p(e) {
		return r++, n.push([t.currentConstruct, t.containerState]), f(e);
	}
	function m(n) {
		if (n === null) i && v(), _(0), e.consume(n);
		else return i ||= t.parser.flow(t.now()), e.enter("chunkFlow", {
			_tokenizer: i,
			contentType: "flow",
			previous: a
		}), h(n);
	}
	function h(n) {
		if (n === null) g(e.exit("chunkFlow"), !0), _(0), e.consume(n);
		else return Y(n) ? (e.consume(n), g(e.exit("chunkFlow")), r = 0, t.interrupt = void 0, s) : (e.consume(n), h);
	}
	function g(e, n) {
		let s = t.sliceStream(e);
		if (n && s.push(null), e.previous = a, a && (a.next = e), a = e, i.defineSkip(e.start), i.write(s), t.parser.lazy[e.start.line]) {
			let e = i.events.length;
			for (; e--;) if (i.events[e][1].start.offset < o && (!i.events[e][1].end || i.events[e][1].end.offset > o)) return;
			let n = t.events.length, a = n, s, c;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				if (s) {
					c = t.events[a][1].end;
					break;
				}
				s = !0;
			}
			for (_(r), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++;
			let l = new sE();
			l.add(a + 1, 0, t.events.slice(n)), l.add(n, e - n, []), l.consume(t.events);
		}
	}
	function _(r) {
		let i = n.length;
		for (; i-- > r;) {
			let r = n[i];
			t.containerState = r[1], r[0].exit.call(t, e);
		}
		n.length = r;
	}
	function v() {
		i.write([null]), a = void 0, i = void 0, t.containerState._closeFlow = void 0;
	}
}
function fE(e, t, n) {
	return Q(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
//#endregion
//#region ../../node_modules/micromark-util-classify-character/index.js
function pE(e) {
	if (e === null || X(e) || XT(e)) return 1;
	if (YT(e)) return 2;
}
//#endregion
//#region ../../node_modules/micromark-util-resolve-all/index.js
function mE(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) {
		let a = e[i].resolveAll;
		a && !r.includes(a) && (t = a(t, n), r.push(a));
	}
	return t;
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/attention.js
var hE = {
	name: "attention",
	resolveAll: gE,
	tokenize: _E
};
function gE(e, t) {
	let n = -1, r;
	for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
		let i = n;
		for (; i--;) if (e[i][0] === "exit" && e[i][1].type === "attentionSequence" && e[i][1]._open && t.sliceSerialize(e[i][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
			if ((e[i][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[i][1].end.offset - e[i][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
			let a = e[i][1].end.offset - e[i][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1, o = { ...e[i][1].end }, s = { ...e[n][1].start };
			vE(o, -a), vE(s, a);
			let c = {
				type: a > 1 ? "strongSequence" : "emphasisSequence",
				start: o,
				end: { ...e[i][1].end }
			}, l = {
				type: a > 1 ? "strongSequence" : "emphasisSequence",
				start: { ...e[n][1].start },
				end: s
			}, u = {
				type: a > 1 ? "strongText" : "emphasisText",
				start: { ...e[i][1].end },
				end: { ...e[n][1].start }
			}, d = {
				type: a > 1 ? "strong" : "emphasis",
				start: { ...c.start },
				end: { ...l.end }
			};
			e[i][1].end = { ...c.start }, e[n][1].start = { ...l.end }, r = [], e[i][1].end.offset - e[i][1].start.offset && (r = J(r, [[
				"enter",
				e[i][1],
				t
			], [
				"exit",
				e[i][1],
				t
			]])), r = J(r, [
				[
					"enter",
					d,
					t
				],
				[
					"enter",
					c,
					t
				],
				[
					"exit",
					c,
					t
				],
				[
					"enter",
					u,
					t
				]
			]), r = J(r, mE(t.parser.constructs.insideSpan.null, e.slice(i + 1, n), t)), r = J(r, [
				[
					"exit",
					u,
					t
				],
				[
					"enter",
					l,
					t
				],
				[
					"exit",
					l,
					t
				],
				[
					"exit",
					d,
					t
				]
			]);
			let f = 0;
			e[n][1].end.offset - e[n][1].start.offset && (f = 2, r = J(r, [[
				"enter",
				e[n][1],
				t
			], [
				"exit",
				e[n][1],
				t
			]])), jT(e, i - 1, n - i + 3, r), n = i + r.length - f - 2;
			break;
		}
	}
	for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
	return e;
}
function _E(e, t) {
	let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = pE(r), a;
	return o;
	function o(t) {
		return a = t, e.enter("attentionSequence"), s(t);
	}
	function s(o) {
		if (o === a) return e.consume(o), s;
		let c = e.exit("attentionSequence"), l = pE(o), u = !l || l === 2 && i || n.includes(o) && o !== 42 && o !== 95, d = !i || i === 2 && l || n.includes(r) && r !== 42 && r !== 95;
		return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(o);
	}
}
function vE(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/autolink.js
var yE = {
	name: "autolink",
	tokenize: bE
};
function bE(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), a;
	}
	function a(t) {
		return HT(t) ? (e.consume(t), o) : t === 64 ? n(t) : l(t);
	}
	function o(e) {
		return e === 43 || e === 45 || e === 46 || UT(e) ? (r = 1, s(e)) : l(e);
	}
	function s(t) {
		return t === 58 ? (e.consume(t), r = 0, c) : (t === 43 || t === 45 || t === 46 || UT(t)) && r++ < 32 ? (e.consume(t), s) : (r = 0, l(t));
	}
	function c(r) {
		return r === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(r), e.exit("autolinkMarker"), e.exit("autolink"), t) : r === null || r === 32 || r === 60 || GT(r) ? n(r) : (e.consume(r), c);
	}
	function l(t) {
		return t === 64 ? (e.consume(t), u) : WT(t) ? (e.consume(t), l) : n(t);
	}
	function u(e) {
		return UT(e) ? d(e) : n(e);
	}
	function d(n) {
		return n === 46 ? (e.consume(n), r = 0, u) : n === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(n), e.exit("autolinkMarker"), e.exit("autolink"), t) : f(n);
	}
	function f(t) {
		if ((t === 45 || UT(t)) && r++ < 63) {
			let n = t === 45 ? f : d;
			return e.consume(t), n;
		}
		return n(t);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/blank-line.js
var xE = {
	partial: !0,
	tokenize: SE
};
function SE(e, t, n) {
	return r;
	function r(t) {
		return Z(t) ? Q(e, i, "linePrefix")(t) : i(t);
	}
	function i(e) {
		return e === null || Y(e) ? t(e) : n(e);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/block-quote.js
var CE = {
	continuation: { tokenize: TE },
	exit: EE,
	name: "blockQuote",
	tokenize: wE
};
function wE(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		if (t === 62) {
			let n = r.containerState;
			return n.open ||= (e.enter("blockQuote", { _container: !0 }), !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), a;
		}
		return n(t);
	}
	function a(n) {
		return Z(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n));
	}
}
function TE(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return Z(t) ? Q(e, a, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : a(t);
	}
	function a(r) {
		return e.attempt(CE, t, n)(r);
	}
}
function EE(e) {
	e.exit("blockQuote");
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/character-escape.js
var DE = {
	name: "characterEscape",
	tokenize: OE
};
function OE(e, t, n) {
	return r;
	function r(t) {
		return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), i;
	}
	function i(r) {
		return JT(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/character-reference.js
var kE = {
	name: "characterReference",
	tokenize: AE
};
function AE(e, t, n) {
	let r = this, i = 0, a, o;
	return s;
	function s(t) {
		return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), c;
	}
	function c(t) {
		return t === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), l) : (e.enter("characterReferenceValue"), a = 31, o = UT, u(t));
	}
	function l(t) {
		return t === 88 || t === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), a = 6, o = qT, u) : (e.enter("characterReferenceValue"), a = 7, o = KT, u(t));
	}
	function u(s) {
		if (s === 59 && i) {
			let i = e.exit("characterReferenceValue");
			return o === UT && !AT(r.sliceSerialize(i)) ? n(s) : (e.enter("characterReferenceMarker"), e.consume(s), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
		}
		return o(s) && i++ < a ? (e.consume(s), u) : n(s);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/partial-non-lazy-continuation.js
var jE = {
	partial: !0,
	tokenize: ME
};
function ME(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t === null ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a);
	}
	function a(e) {
		return r.parser.lazy[r.now().line] ? n(e) : t(e);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/code-fenced.js
var NE = {
	concrete: !0,
	name: "codeFenced",
	tokenize: PE
};
function PE(e, t, n) {
	let r = this, i = {
		partial: !0,
		tokenize: x
	}, a = 0, o = 0, s;
	return c;
	function c(e) {
		return l(e);
	}
	function l(t) {
		let n = r.events[r.events.length - 1];
		return a = n && n[1].type === "linePrefix" ? n[2].sliceSerialize(n[1], !0).length : 0, s = t, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), u(t);
	}
	function u(t) {
		return t === s ? (o++, e.consume(t), u) : o < 3 ? n(t) : (e.exit("codeFencedFenceSequence"), Z(t) ? Q(e, d, "whitespace")(t) : d(t));
	}
	function d(n) {
		return n === null || Y(n) ? (e.exit("codeFencedFence"), r.interrupt ? t(n) : e.check(jE, h, b)(n)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), f(n));
	}
	function f(t) {
		return t === null || Y(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), d(t)) : Z(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), Q(e, p, "whitespace")(t)) : t === 96 && t === s ? n(t) : (e.consume(t), f);
	}
	function p(t) {
		return t === null || Y(t) ? d(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), m(t));
	}
	function m(t) {
		return t === null || Y(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), d(t)) : t === 96 && t === s ? n(t) : (e.consume(t), m);
	}
	function h(t) {
		return e.attempt(i, b, g)(t);
	}
	function g(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), _;
	}
	function _(t) {
		return a > 0 && Z(t) ? Q(e, v, "linePrefix", a + 1)(t) : v(t);
	}
	function v(t) {
		return t === null || Y(t) ? e.check(jE, h, b)(t) : (e.enter("codeFlowValue"), y(t));
	}
	function y(t) {
		return t === null || Y(t) ? (e.exit("codeFlowValue"), v(t)) : (e.consume(t), y);
	}
	function b(n) {
		return e.exit("codeFenced"), t(n);
	}
	function x(e, t, n) {
		let i = 0;
		return a;
		function a(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c;
		}
		function c(t) {
			return e.enter("codeFencedFence"), Z(t) ? Q(e, l, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : l(t);
		}
		function l(t) {
			return t === s ? (e.enter("codeFencedFenceSequence"), u(t)) : n(t);
		}
		function u(t) {
			return t === s ? (i++, e.consume(t), u) : i >= o ? (e.exit("codeFencedFenceSequence"), Z(t) ? Q(e, d, "whitespace")(t) : d(t)) : n(t);
		}
		function d(r) {
			return r === null || Y(r) ? (e.exit("codeFencedFence"), t(r)) : n(r);
		}
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/code-indented.js
var FE = {
	name: "codeIndented",
	tokenize: LE
}, IE = {
	partial: !0,
	tokenize: RE
};
function LE(e, t, n) {
	return r;
	function r(t) {
		return e.enter("codeIndented"), iE(e, i, n, "linePrefix", 4, 4)(t);
	}
	function i(t) {
		return t === null ? o(t) : Y(t) ? e.attempt(IE, i, o)(t) : (e.enter("codeFlowValue"), a(t));
	}
	function a(t) {
		return t === null || Y(t) ? (e.exit("codeFlowValue"), i(t)) : (e.consume(t), a);
	}
	function o(n) {
		return e.exit("codeIndented"), t(n);
	}
}
function RE(e, t, n) {
	let r = this;
	return i;
	function i(o) {
		return r.parser.lazy[r.now().line] ? n(o) : Y(o) ? (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), i) : iE(e, t, a, "linePrefix", 4, 4)(o);
	}
	function a(e) {
		return Y(e) ? i(e) : n(e);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/code-text.js
var zE = {
	name: "codeText",
	previous: VE,
	resolve: BE,
	tokenize: HE
};
function BE(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "codeTextData") {
			e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function VE(e) {
	return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function HE(e, t, n) {
	let r = 0, i, a;
	return o;
	function o(t) {
		return e.enter("codeText"), e.enter("codeTextSequence"), s(t);
	}
	function s(t) {
		return t === 96 ? (e.consume(t), r++, s) : (e.exit("codeTextSequence"), c(t));
	}
	function c(t) {
		return t === null ? n(t) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), c) : t === 96 ? (a = e.enter("codeTextSequence"), i = 0, u(t)) : Y(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c) : (e.enter("codeTextData"), l(t));
	}
	function l(t) {
		return t === null || t === 32 || t === 96 || Y(t) ? (e.exit("codeTextData"), c(t)) : (e.consume(t), l);
	}
	function u(n) {
		return n === 96 ? (e.consume(n), i++, u) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n)) : (a.type = "codeTextData", l(n));
	}
}
//#endregion
//#region ../../node_modules/micromark-util-subtokenize/lib/splice-buffer.js
var UE = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		let n = t ?? Infinity;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		let r = t || 0;
		this.setCursor(Math.trunc(e));
		let i = this.right.splice(this.right.length - r, Infinity);
		return n && WE(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(Infinity), this.left.pop();
	}
	push(e) {
		this.setCursor(Infinity), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(Infinity), WE(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), WE(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
			if (e < this.left.length) {
				let t = this.left.splice(e, Infinity);
				WE(this.right, t.reverse());
			} else {
				let t = this.right.splice(this.left.length + this.right.length - e, Infinity);
				WE(this.left, t.reverse());
			}
		}
	}
};
function WE(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
//#endregion
//#region ../../node_modules/micromark-util-subtokenize/index.js
function GE(e) {
	let t = {}, n = -1, r, i, a, o, s, c, l, u = new UE(e);
	for (; ++n < u.length;) {
		for (; n in t;) n = t[n];
		if (r = u.get(n), n && r[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (c = r[1]._tokenizer.events, a = 0, a < c.length && c[a][1].type === "lineEndingBlank" && (a += 2), a < c.length && c[a][1].type === "content")) for (; ++a < c.length && c[a][1].type !== "content";) c[a][1].type === "chunkText" && (c[a][1]._isInFirstContentOfListItem = !0, a++);
		if (r[0] === "enter") r[1].contentType && (Object.assign(t, KE(u, n)), n = t[n], l = !0);
		else if (r[1]._container) {
			for (a = n, i = void 0; a--;) if (o = u.get(a), o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (i && (u.get(i)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", i = a);
			else if (o[1].type !== "linePrefix" && o[1].type !== "listItemIndent") break;
			i && (r[1].end = { ...u.get(i)[1].start }, s = u.slice(i, n), s.unshift(r), u.splice(i, n - i + 1, s));
		}
	}
	return jT(e, 0, Infinity, u.slice(0)), !l;
}
function KE(e, t) {
	let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer;
	o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
	let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h];
	for (; p;) {
		for (; e.get(++i)[1] !== p;);
		a.push(i), p._tokenizer || (u = r.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
	}
	for (p = n; ++f < s.length;) s[f][0] === "exit" && s[f - 1][0] === "enter" && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line && (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next);
	for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
		let t = s.slice(g[f], g[f + 1]), n = a.pop();
		c.push([n, n + t.length - 1]), e.splice(n, 2, t);
	}
	for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1;
	return l;
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/content.js
var qE = {
	resolve: YE,
	tokenize: XE
}, JE = {
	partial: !0,
	tokenize: ZE
};
function YE(e) {
	return GE(e), e;
}
function XE(e, t) {
	let n;
	return r;
	function r(t) {
		return e.enter("content"), n = e.enter("chunkContent", { contentType: "content" }), i(t);
	}
	function i(t) {
		return t === null ? a(t) : Y(t) ? e.check(JE, o, a)(t) : (e.consume(t), i);
	}
	function a(n) {
		return e.exit("chunkContent"), e.exit("content"), t(n);
	}
	function o(t) {
		return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
			contentType: "content",
			previous: n
		}), n = n.next, i;
	}
}
function ZE(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), Q(e, a, "linePrefix");
	}
	function a(i) {
		if (i === null || Y(i)) return n(i);
		let a = r.events[r.events.length - 1];
		return !r.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(i) : e.interrupt(r.parser.constructs.flow, n, t)(i);
	}
}
//#endregion
//#region ../../node_modules/micromark-factory-destination/index.js
function QE(e, t, n, r, i, a, o, s, c) {
	let l = c || Infinity, u = 0;
	return d;
	function d(t) {
		return t === 60 ? (e.enter(r), e.enter(i), e.enter(a), e.consume(t), e.exit(a), f) : t === null || t === 32 || t === 41 || GT(t) ? n(t) : (e.enter(r), e.enter(o), e.enter(s), e.enter("chunkString", { contentType: "string" }), h(t));
	}
	function f(n) {
		return n === 62 ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), e.exit(r), t) : (e.enter(s), e.enter("chunkString", { contentType: "string" }), p(n));
	}
	function p(t) {
		return t === 62 ? (e.exit("chunkString"), e.exit(s), f(t)) : t === null || t === 60 || Y(t) ? n(t) : (e.consume(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 60 || t === 62 || t === 92 ? (e.consume(t), p) : p(t);
	}
	function h(i) {
		return !u && (i === null || i === 41 || X(i)) ? (e.exit("chunkString"), e.exit(s), e.exit(o), e.exit(r), t(i)) : u < l && i === 40 ? (e.consume(i), u++, h) : i === 41 ? (e.consume(i), u--, h) : i === null || i === 32 || i === 40 || GT(i) ? n(i) : (e.consume(i), i === 92 ? g : h);
	}
	function g(t) {
		return t === 40 || t === 41 || t === 92 ? (e.consume(t), h) : h(t);
	}
}
//#endregion
//#region ../../node_modules/micromark-factory-label/index.js
function $E(e, t, n, r, i, a) {
	let o = this, s = 0, c;
	return l;
	function l(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(a), u;
	}
	function u(l) {
		return s > 999 || l === null || l === 91 || l === 93 && !c || 
		/* c8 ignore next 3 */
		l === 94 && !s && "_hiddenFootnoteSupport" in o.parser.constructs ? n(l) : l === 93 ? (e.exit(a), e.enter(i), e.consume(l), e.exit(i), e.exit(r), t) : Y(l) ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), u) : (e.enter("chunkString", { contentType: "string" }), d(l));
	}
	function d(t) {
		return t === null || t === 91 || t === 93 || Y(t) || s++ > 999 ? (e.exit("chunkString"), u(t)) : (e.consume(t), c ||= !Z(t), t === 92 ? f : d);
	}
	function f(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, d) : d(t);
	}
}
//#endregion
//#region ../../node_modules/micromark-factory-title/index.js
function eD(e, t, n, r, i, a) {
	let o;
	return s;
	function s(t) {
		return t === 34 || t === 39 || t === 40 ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), o = t === 40 ? 41 : t, c) : n(t);
	}
	function c(n) {
		return n === o ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), l(n));
	}
	function l(t) {
		return t === o ? (e.exit(a), c(o)) : t === null ? n(t) : Y(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), Q(e, l, "linePrefix")) : (e.enter("chunkString", { contentType: "string" }), u(t));
	}
	function u(t) {
		return t === o || t === null || Y(t) ? (e.exit("chunkString"), l(t)) : (e.consume(t), t === 92 ? d : u);
	}
	function d(t) {
		return t === o || t === 92 ? (e.consume(t), u) : u(t);
	}
}
//#endregion
//#region ../../node_modules/micromark-factory-whitespace/index.js
function tD(e, t) {
	let n;
	return r;
	function r(i) {
		return Y(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : Z(i) ? Q(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/definition.js
var nD = {
	name: "definition",
	tokenize: iD
}, rD = {
	partial: !0,
	tokenize: aD
};
function iD(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("definition"), o(t);
	}
	function o(t) {
		return $E.call(r, e, s, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(t);
	}
	function s(t) {
		return i = VT(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), c) : n(t);
	}
	function c(t) {
		return X(t) ? tD(e, l)(t) : l(t);
	}
	function l(t) {
		return QE(e, u, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t);
	}
	function u(t) {
		return e.attempt(rD, d, d)(t);
	}
	function d(t) {
		return Z(t) ? Q(e, f, "whitespace")(t) : f(t);
	}
	function f(a) {
		return a === null || Y(a) ? (e.exit("definition"), r.parser.defined.push(i), t(a)) : n(a);
	}
}
function aD(e, t, n) {
	return r;
	function r(t) {
		return X(t) ? tD(e, i)(t) : n(t);
	}
	function i(t) {
		return eD(e, a, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t);
	}
	function a(t) {
		return Z(t) ? Q(e, o, "whitespace")(t) : o(t);
	}
	function o(e) {
		return e === null || Y(e) ? t(e) : n(e);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/hard-break-escape.js
var oD = {
	name: "hardBreakEscape",
	tokenize: sD
};
function sD(e, t, n) {
	return r;
	function r(t) {
		return e.enter("hardBreakEscape"), e.consume(t), i;
	}
	function i(r) {
		return Y(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/heading-atx.js
var cD = {
	name: "headingAtx",
	resolve: lD,
	tokenize: uD
};
function lD(e, t) {
	let n = e.length - 2, r = 3;
	if (e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r) {
		let i = {
			type: "atxHeadingText",
			start: e[r][1].start,
			end: e[n][1].end
		}, a = {
			type: "chunkText",
			start: e[r][1].start,
			end: e[n][1].end,
			contentType: "text"
		};
		jT(e, r, n - r + 1, [
			[
				"enter",
				i,
				t
			],
			[
				"enter",
				a,
				t
			],
			[
				"exit",
				a,
				t
			],
			[
				"exit",
				i,
				t
			]
		]);
	}
	return e;
}
function uD(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return e.enter("atxHeading"), a(t);
	}
	function a(t) {
		return e.enter("atxHeadingSequence"), o(t);
	}
	function o(t) {
		return t === 35 && r++ < 6 ? (e.consume(t), o) : t === null || X(t) ? (e.exit("atxHeadingSequence"), s(t)) : n(t);
	}
	function s(n) {
		return n === 35 ? (e.enter("atxHeadingSequence"), c(n)) : n === null || Y(n) ? (e.exit("atxHeading"), t(n)) : Z(n) ? Q(e, s, "whitespace")(n) : (e.enter("atxHeadingText"), l(n));
	}
	function c(t) {
		return t === 35 ? (e.consume(t), c) : (e.exit("atxHeadingSequence"), s(t));
	}
	function l(t) {
		return t === null || t === 35 || X(t) ? (e.exit("atxHeadingText"), s(t)) : (e.consume(t), l);
	}
}
//#endregion
//#region ../../node_modules/micromark-util-html-tag-name/index.js
var dD = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), fD = [
	"pre",
	"script",
	"style",
	"textarea"
], pD = {
	concrete: !0,
	name: "htmlFlow",
	resolveTo: hD,
	tokenize: gD
}, mD = {
	partial: !0,
	tokenize: _D
};
function hD(e) {
	let t = e.length;
	for (; t-- && (e[t][0] !== "enter" || e[t][1].type !== "htmlFlow"););
	return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function gD(e, t, n) {
	let r = this, i, a, o, s, c;
	return l;
	function l(e) {
		return u(e);
	}
	function u(t) {
		return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), d;
	}
	function d(s) {
		return s === 33 ? (e.consume(s), f) : s === 47 ? (e.consume(s), a = !0, h) : s === 63 ? (e.consume(s), i = 3, r.interrupt ? t : k) : HT(s) ? (e.consume(s), o = String.fromCharCode(s), g) : n(s);
	}
	function f(a) {
		return a === 45 ? (e.consume(a), i = 2, p) : a === 91 ? (e.consume(a), i = 5, s = 0, m) : HT(a) ? (e.consume(a), i = 4, r.interrupt ? t : k) : n(a);
	}
	function p(i) {
		return i === 45 ? (e.consume(i), r.interrupt ? t : k) : n(i);
	}
	function m(i) {
		return i === "CDATA[".charCodeAt(s++) ? (e.consume(i), s === 6 ? r.interrupt ? t : T : m) : n(i);
	}
	function h(t) {
		return HT(t) ? (e.consume(t), o = String.fromCharCode(t), g) : n(t);
	}
	function g(s) {
		if (s === null || s === 47 || s === 62 || X(s)) {
			let c = s === 47, l = o.toLowerCase();
			return !c && !a && fD.includes(l) ? (i = 1, r.interrupt ? t(s) : T(s)) : dD.includes(o.toLowerCase()) ? (i = 6, c ? (e.consume(s), _) : r.interrupt ? t(s) : T(s)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(s) : a ? v(s) : y(s));
		}
		return s === 45 || UT(s) ? (e.consume(s), o += String.fromCharCode(s), g) : n(s);
	}
	function _(i) {
		return i === 62 ? (e.consume(i), r.interrupt ? t : T) : n(i);
	}
	function v(t) {
		return Z(t) ? (e.consume(t), v) : te(t);
	}
	function y(t) {
		return t === 47 ? (e.consume(t), te) : t === 58 || t === 95 || HT(t) ? (e.consume(t), b) : Z(t) ? (e.consume(t), y) : te(t);
	}
	function b(t) {
		return t === 45 || t === 46 || t === 58 || t === 95 || UT(t) ? (e.consume(t), b) : x(t);
	}
	function x(t) {
		return t === 61 ? (e.consume(t), S) : Z(t) ? (e.consume(t), x) : y(t);
	}
	function S(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), c = t, C) : Z(t) ? (e.consume(t), S) : ee(t);
	}
	function C(t) {
		return t === c ? (e.consume(t), c = null, w) : t === null || Y(t) ? n(t) : (e.consume(t), C);
	}
	function ee(t) {
		return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || X(t) ? x(t) : (e.consume(t), ee);
	}
	function w(e) {
		return e === 47 || e === 62 || Z(e) ? y(e) : n(e);
	}
	function te(t) {
		return t === 62 ? (e.consume(t), ne) : n(t);
	}
	function ne(t) {
		return t === null || Y(t) ? T(t) : Z(t) ? (e.consume(t), ne) : n(t);
	}
	function T(t) {
		return t === 45 && i === 2 ? (e.consume(t), D) : t === 60 && i === 1 ? (e.consume(t), O) : t === 62 && i === 4 ? (e.consume(t), se) : t === 63 && i === 3 ? (e.consume(t), k) : t === 93 && i === 5 ? (e.consume(t), oe) : Y(t) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(mD, ce, E)(t)) : t === null || Y(t) ? (e.exit("htmlFlowData"), E(t)) : (e.consume(t), T);
	}
	function E(t) {
		return e.check(jE, re, ce)(t);
	}
	function re(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), ie;
	}
	function ie(t) {
		return t === null || Y(t) ? E(t) : (e.enter("htmlFlowData"), T(t));
	}
	function D(t) {
		return t === 45 ? (e.consume(t), k) : T(t);
	}
	function O(t) {
		return t === 47 ? (e.consume(t), o = "", ae) : T(t);
	}
	function ae(t) {
		if (t === 62) {
			let n = o.toLowerCase();
			return fD.includes(n) ? (e.consume(t), se) : T(t);
		}
		return HT(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), ae) : T(t);
	}
	function oe(t) {
		return t === 93 ? (e.consume(t), k) : T(t);
	}
	function k(t) {
		return t === 62 ? (e.consume(t), se) : t === 45 && i === 2 ? (e.consume(t), k) : T(t);
	}
	function se(t) {
		return t === null || Y(t) ? (e.exit("htmlFlowData"), ce(t)) : (e.consume(t), se);
	}
	function ce(n) {
		return e.exit("htmlFlow"), t(n);
	}
}
function _D(e, t, n) {
	return r;
	function r(r) {
		return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(xE, t, n);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/html-text.js
var vD = {
	name: "htmlText",
	tokenize: yD
};
function yD(e, t, n) {
	let r = this, i, a, o;
	return s;
	function s(t) {
		return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), c;
	}
	function c(t) {
		return t === 33 ? (e.consume(t), l) : t === 47 ? (e.consume(t), x) : t === 63 ? (e.consume(t), y) : HT(t) ? (e.consume(t), ee) : n(t);
	}
	function l(t) {
		return t === 45 ? (e.consume(t), u) : t === 91 ? (e.consume(t), a = 0, m) : HT(t) ? (e.consume(t), v) : n(t);
	}
	function u(t) {
		return t === 45 ? (e.consume(t), p) : n(t);
	}
	function d(t) {
		return t === null ? n(t) : t === 45 ? (e.consume(t), f) : Y(t) ? (o = d, O(t)) : (e.consume(t), d);
	}
	function f(t) {
		return t === 45 ? (e.consume(t), p) : d(t);
	}
	function p(e) {
		return e === 62 ? D(e) : e === 45 ? f(e) : d(e);
	}
	function m(t) {
		return t === "CDATA[".charCodeAt(a++) ? (e.consume(t), a === 6 ? h : m) : n(t);
	}
	function h(t) {
		return t === null ? n(t) : t === 93 ? (e.consume(t), g) : Y(t) ? (o = h, O(t)) : (e.consume(t), h);
	}
	function g(t) {
		return t === 93 ? (e.consume(t), _) : h(t);
	}
	function _(t) {
		return t === 62 ? D(t) : t === 93 ? (e.consume(t), _) : h(t);
	}
	function v(t) {
		return t === null || t === 62 ? D(t) : Y(t) ? (o = v, O(t)) : (e.consume(t), v);
	}
	function y(t) {
		return t === null ? n(t) : t === 63 ? (e.consume(t), b) : Y(t) ? (o = y, O(t)) : (e.consume(t), y);
	}
	function b(e) {
		return e === 62 ? D(e) : y(e);
	}
	function x(t) {
		return HT(t) ? (e.consume(t), S) : n(t);
	}
	function S(t) {
		return t === 45 || UT(t) ? (e.consume(t), S) : C(t);
	}
	function C(t) {
		return Y(t) ? (o = C, O(t)) : Z(t) ? (e.consume(t), C) : D(t);
	}
	function ee(t) {
		return t === 45 || UT(t) ? (e.consume(t), ee) : t === 47 || t === 62 || X(t) ? w(t) : n(t);
	}
	function w(t) {
		return t === 47 ? (e.consume(t), D) : t === 58 || t === 95 || HT(t) ? (e.consume(t), te) : Y(t) ? (o = w, O(t)) : Z(t) ? (e.consume(t), w) : D(t);
	}
	function te(t) {
		return t === 45 || t === 46 || t === 58 || t === 95 || UT(t) ? (e.consume(t), te) : ne(t);
	}
	function ne(t) {
		return t === 61 ? (e.consume(t), T) : Y(t) ? (o = ne, O(t)) : Z(t) ? (e.consume(t), ne) : w(t);
	}
	function T(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), i = t, E) : Y(t) ? (o = T, O(t)) : Z(t) ? (e.consume(t), T) : (e.consume(t), re);
	}
	function E(t) {
		return t === i ? (e.consume(t), i = void 0, ie) : t === null ? n(t) : Y(t) ? (o = E, O(t)) : (e.consume(t), E);
	}
	function re(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? n(t) : t === 47 || t === 62 || X(t) ? w(t) : (e.consume(t), re);
	}
	function ie(e) {
		return e === 47 || e === 62 || X(e) ? w(e) : n(e);
	}
	function D(r) {
		return r === 62 ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r);
	}
	function O(t) {
		return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), ae;
	}
	function ae(t) {
		return Z(t) ? Q(e, oe, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : oe(t);
	}
	function oe(t) {
		return e.enter("htmlTextData"), o(t);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/label-end.js
var bD = {
	name: "labelEnd",
	resolveAll: wD,
	resolveTo: TD,
	tokenize: ED
}, xD = { tokenize: DD }, SD = { tokenize: OD }, CD = { tokenize: kD };
function wD(e) {
	let t = -1, n = [];
	for (; ++t < e.length;) {
		let r = e[t][1];
		if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
			let e = r.type === "labelImage" ? 4 : 2;
			r.type = "data", t += e;
		}
	}
	return e.length !== n.length && jT(e, 0, e.length, n), e;
}
function TD(e, t) {
	let n = e.length, r = 0, i, a, o;
	for (; n--;) {
		let t = e[n][1];
		if (i) {
			if (t.type === "link" || t.type === "labelLink" && t._inactive) break;
			e[n][0] === "enter" && t.type === "labelLink" && (t._inactive = !0);
		} else if (a) {
			if (e[n][0] === "enter" && (t.type === "labelImage" || t.type === "labelLink") && !t._balanced && (i = n, t.type !== "labelLink")) {
				r = 2;
				break;
			}
		} else t.type === "labelEnd" && (a = n);
	}
	let s = {
		type: e[i][1].type === "labelLink" ? "link" : "image",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	}, c = {
		type: "label",
		start: { ...e[i][1].start },
		end: { ...e[a][1].end }
	}, l = {
		type: "labelText",
		start: { ...e[i + r + 2][1].end },
		end: { ...e[a - 2][1].start }
	};
	return o = [[
		"enter",
		s,
		t
	], [
		"enter",
		c,
		t
	]], o = J(o, e.slice(i + 1, i + r + 3)), o = J(o, [[
		"enter",
		l,
		t
	]]), o = J(o, mE(t.parser.constructs.insideSpan.null, e.slice(i + r + 4, a - 3), t)), o = J(o, [
		[
			"exit",
			l,
			t
		],
		e[a - 2],
		e[a - 1],
		[
			"exit",
			c,
			t
		]
	]), o = J(o, e.slice(a + 1)), o = J(o, [[
		"exit",
		s,
		t
	]]), jT(e, i, e.length, o), e;
}
function ED(e, t, n) {
	let r = this, i = r._labelStarts, a, o;
	if (i) {
		for (; i.length > 0 && i[i.length - 1]._balanced;) i.pop();
		a = i[i.length - 1];
	}
	return s;
	function s(t) {
		return a ? a._inactive ? d(t) : (o = r.parser.defined.includes(VT(r.sliceSerialize({
			start: a.end,
			end: r.now()
		}))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), c) : n(t);
	}
	function c(t) {
		return t === 40 ? e.attempt(xD, u, o ? u : d)(t) : t === 91 ? e.attempt(SD, u, o ? l : d)(t) : o ? u(t) : d(t);
	}
	function l(t) {
		return e.attempt(CD, u, d)(t);
	}
	function u(e) {
		return i.pop(), t(e);
	}
	function d(e) {
		return a._balanced = !0, n(e);
	}
}
function DD(e, t, n) {
	return r;
	function r(t) {
		return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), i;
	}
	function i(t) {
		return X(t) ? tD(e, a)(t) : a(t);
	}
	function a(t) {
		return t === 41 ? u(t) : QE(e, o, s, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t);
	}
	function o(t) {
		return X(t) ? tD(e, c)(t) : u(t);
	}
	function s(e) {
		return n(e);
	}
	function c(t) {
		return t === 34 || t === 39 || t === 40 ? eD(e, l, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : u(t);
	}
	function l(t) {
		return X(t) ? tD(e, u)(t) : u(t);
	}
	function u(r) {
		return r === 41 ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r);
	}
}
function OD(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return $E.call(r, e, a, o, "reference", "referenceMarker", "referenceString")(t);
	}
	function a(e) {
		return r.parser.defined.includes(VT(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e);
	}
	function o(e) {
		return n(e);
	}
}
function kD(e, t, n) {
	return r;
	function r(t) {
		return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), i;
	}
	function i(r) {
		return r === 93 ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/label-start-image.js
var AD = {
	name: "labelStartImage",
	resolveAll: bD.resolveAll,
	tokenize: jD
};
function jD(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), o;
	}
	function o(t) {
		return t === 91 ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), i = e.exit("labelImage"), s) : n(t);
	}
	function s(e) {
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/label-start-link.js
var MD = {
	name: "labelStartLink",
	resolveAll: bD.resolveAll,
	tokenize: ND
};
function ND(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), i = e.exit("labelLink"), o;
	}
	function o(e) {
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/line-ending.js
var PD = {
	name: "lineEnding",
	tokenize: FD
};
function FD(e, t) {
	return n;
	function n(n) {
		return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), Q(e, t, "linePrefix");
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/thematic-break.js
var ID = {
	name: "thematicBreak",
	tokenize: LD
};
function LD(e, t, n) {
	let r = 0, i;
	return a;
	function a(t) {
		return e.enter("thematicBreak"), o(t);
	}
	function o(e) {
		return i = e, s(e);
	}
	function s(a) {
		return a === i ? (e.enter("thematicBreakSequence"), c(a)) : r >= 3 && (a === null || Y(a)) ? (e.exit("thematicBreak"), t(a)) : n(a);
	}
	function c(t) {
		return t === i ? (e.consume(t), r++, c) : (e.exit("thematicBreakSequence"), Z(t) ? Q(e, s, "whitespace")(t) : s(t));
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/list.js
var $ = {
	continuation: { tokenize: VD },
	exit: UD,
	name: "list",
	tokenize: BD
}, RD = {
	partial: !0,
	tokenize: WD
}, zD = {
	partial: !0,
	tokenize: HD
};
function BD(e, t, n) {
	let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
	return s;
	function s(t) {
		let i = r.containerState.type || (t === 42 || t === 43 || t === 45 ? "listUnordered" : "listOrdered");
		if (i === "listUnordered" ? !r.containerState.marker || t === r.containerState.marker : KT(t)) {
			if (r.containerState.type || (r.containerState.type = i, e.enter(i, { _container: !0 })), i === "listUnordered") return e.enter("listItemPrefix"), t === 42 || t === 45 ? e.check(ID, n, l)(t) : l(t);
			if (!r.interrupt || t === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), c(t);
		}
		return n(t);
	}
	function c(t) {
		return KT(t) && ++o < 10 ? (e.consume(t), c) : (!r.interrupt || o < 2) && (r.containerState.marker ? t === r.containerState.marker : t === 41 || t === 46) ? (e.exit("listItemValue"), l(t)) : n(t);
	}
	function l(t) {
		return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || t, e.check(xE, r.interrupt ? n : u, e.attempt(RD, f, d));
	}
	function u(e) {
		return r.containerState.initialBlankLine = !0, a++, f(e);
	}
	function d(t) {
		return Z(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), f) : n(t);
	}
	function f(n) {
		return r.containerState.size = a + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n);
	}
}
function VD(e, t, n) {
	let r = this;
	return r.containerState._closeFlow = void 0, e.check(xE, i, a);
	function i(n) {
		return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, Q(e, t, "listItemIndent", r.containerState.size + 1)(n);
	}
	function a(n) {
		return r.containerState.furtherBlankLines || !Z(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, o(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(zD, t, o)(n));
	}
	function o(i) {
		return r.containerState._closeFlow = !0, r.interrupt = void 0, Q(e, e.attempt($, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i);
	}
}
function HD(e, t, n) {
	let r = this;
	return Q(e, i, "listItemIndent", r.containerState.size + 1);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "listItemIndent" && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e);
	}
}
function UD(e) {
	e.exit(this.containerState.type);
}
function WD(e, t, n) {
	let r = this;
	return Q(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return !Z(e) && i && i[1].type === "listItemPrefixWhitespace" ? t(e) : n(e);
	}
}
//#endregion
//#region ../../node_modules/micromark-core-commonmark/lib/setext-underline.js
var GD = {
	name: "setextUnderline",
	resolveTo: KD,
	tokenize: qD
};
function KD(e, t) {
	let n = new sE(), r = e.length, i, a, o;
	for (; r--;) if (e[r][0] === "enter") {
		if (e[r][1].type === "content") {
			i = r;
			break;
		}
		e[r][1].type === "paragraph" && (a = r);
	} else e[r][1].type === "content" && n.add(r, 1, []), !o && e[r][1].type === "definition" && (o = r);
	let s = {
		type: "setextHeading",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	};
	return e[a][1].type = "setextHeadingText", o ? (n.add(a, 0, [[
		"enter",
		s,
		t
	]]), n.add(o + 1, 0, [[
		"exit",
		e[i][1],
		t
	]]), e[i][1].end = { ...e[o][1].end }) : e[i][1] = s, n.add(e.length, 0, [[
		"exit",
		s,
		t
	]]), n.consume(e), e;
}
function qD(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		let a = r.events.length, s;
		for (; a--;) if (r.events[a][1].type !== "lineEnding" && r.events[a][1].type !== "linePrefix" && r.events[a][1].type !== "content") {
			s = r.events[a][1].type === "paragraph";
			break;
		}
		return !r.parser.lazy[r.now().line] && (r.interrupt || s) ? (e.enter("setextHeadingLine"), i = t, o(t)) : n(t);
	}
	function o(t) {
		return e.enter("setextHeadingLineSequence"), s(t);
	}
	function s(t) {
		return t === i ? (e.consume(t), s) : (e.exit("setextHeadingLineSequence"), Z(t) ? Q(e, c, "lineSuffix")(t) : c(t));
	}
	function c(r) {
		return r === null || Y(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r);
	}
}
//#endregion
//#region ../../node_modules/micromark/lib/initialize/flow.js
var JD = { tokenize: YD };
function YD(e) {
	let t = this, n = e.attempt(xE, r, e.attempt(this.parser.constructs.flowInitial, i, Q(e, e.attempt(this.parser.constructs.flow, i, e.attempt(qE, i)), "linePrefix")));
	return n;
	function r(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEndingBlank"), e.consume(r), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
	}
	function i(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), t.currentConstruct = void 0, n;
	}
}
//#endregion
//#region ../../node_modules/micromark/lib/initialize/text.js
var XD = { resolveAll: eO() }, ZD = $D("string"), QD = $D("text");
function $D(e) {
	return {
		resolveAll: eO(e === "text" ? tO : void 0),
		tokenize: t
	};
	function t(t) {
		let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o);
		return a;
		function a(e) {
			return c(e) ? i(e) : o(e);
		}
		function o(e) {
			if (e === null) t.consume(e);
			else return t.enter("data"), t.consume(e), s;
		}
		function s(e) {
			return c(e) ? (t.exit("data"), i(e)) : (t.consume(e), s);
		}
		function c(e) {
			if (e === null) return !0;
			let t = r[e], i = -1;
			if (t) for (; ++i < t.length;) {
				let e = t[i];
				if (!e.previous || e.previous.call(n, n.previous)) return !0;
			}
			return !1;
		}
	}
}
function eO(e) {
	return t;
	function t(t, n) {
		let r = -1, i;
		for (; ++r <= t.length;) i === void 0 ? t[r] && t[r][1].type === "data" && (i = r, r++) : (!t[r] || t[r][1].type !== "data") && (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0);
		return e ? e(t, n) : t;
	}
}
function tO(e, t) {
	let n = new sE(), r = 0;
	for (; ++r <= e.length;) if ((r === e.length || e[r][1].type === "lineEnding") && e[r - 1][1].type === "data") {
		let i = e[r - 1][1], a = t.sliceStream(i), o = a.length, s = -1, c = 0, l;
		for (; o--;) {
			let e = a[o];
			if (typeof e == "string") {
				for (s = e.length; e.charCodeAt(s - 1) === 32;) c++, s--;
				if (s) break;
				s = -1;
			} else if (e === -2) l = !0, c++;
			else if (e !== -1) {
				o++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && r === e.length && (c = 0), c) {
			let a = {
				type: r === e.length || l || c < 2 ? "lineSuffix" : "hardBreakTrailing",
				start: {
					_bufferIndex: o ? s : i.start._bufferIndex + s,
					_index: i.start._index + o,
					line: i.end.line,
					column: i.end.column - c,
					offset: i.end.offset - c
				},
				end: { ...i.end }
			};
			i.end = { ...a.start }, i.start.offset === i.end.offset ? Object.assign(i, a) : n.add(r, 0, [[
				"enter",
				a,
				t
			], [
				"exit",
				a,
				t
			]]);
		}
		r++;
	}
	return n.consume(e), e;
}
//#endregion
//#region ../../node_modules/micromark/lib/constructs.js
var nO = /* @__PURE__ */ p({
	attentionMarkers: () => uO,
	contentInitial: () => iO,
	disable: () => dO,
	document: () => rO,
	flow: () => oO,
	flowInitial: () => aO,
	insideSpan: () => lO,
	string: () => sO,
	text: () => cO
}), rO = {
	42: $,
	43: $,
	45: $,
	48: $,
	49: $,
	50: $,
	51: $,
	52: $,
	53: $,
	54: $,
	55: $,
	56: $,
	57: $,
	62: CE
}, iO = { 91: nD }, aO = {
	[-2]: FE,
	[-1]: FE,
	32: FE
}, oO = {
	35: cD,
	42: ID,
	45: [GD, ID],
	60: pD,
	61: GD,
	95: ID,
	96: NE,
	126: NE
}, sO = {
	38: kE,
	92: DE
}, cO = {
	[-5]: PD,
	[-4]: PD,
	[-3]: PD,
	33: AD,
	38: kE,
	42: hE,
	60: [yE, vD],
	91: MD,
	92: [oD, DE],
	93: bD,
	95: hE,
	96: zE
}, lO = { null: [hE, XD] }, uO = { null: [42, 95] }, dO = { null: [] };
//#endregion
//#region ../../node_modules/micromark/lib/create-tokenizer.js
function fO(e, t, n) {
	let r = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	}, i = {}, a = [], o = [], s = [], c = {
		attempt: C(x),
		check: C(S),
		consume: v,
		enter: y,
		exit: b,
		interrupt: C(S, { interrupt: !0 })
	}, l = {
		code: null,
		containerState: {},
		defineSkip: h,
		events: [],
		now: m,
		parser: e,
		previous: null,
		sliceSerialize: f,
		sliceStream: p,
		write: d
	}, u = t.tokenize.call(l, c);
	return t.resolveAll && a.push(t), l;
	function d(e) {
		return o = J(o, e), g(), o[o.length - 1] === null ? (ee(t, 0), l.events = mE(a, l.events, l), l.events) : [];
	}
	function f(e, t) {
		return mO(p(e), t);
	}
	function p(e) {
		return pO(o, e);
	}
	function m() {
		let { _bufferIndex: e, _index: t, line: n, column: i, offset: a } = r;
		return {
			_bufferIndex: e,
			_index: t,
			line: n,
			column: i,
			offset: a
		};
	}
	function h(e) {
		i[e.line] = e.column, te();
	}
	function g() {
		for (; r._index < o.length;) {
			let e = o[r._index];
			if (typeof e == "string") {
				let t = r._index;
				for (r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === t && r._bufferIndex < e.length;) _(e.charCodeAt(r._bufferIndex));
			} else _(e);
		}
	}
	function _(e) {
		u = u(e);
	}
	function v(e) {
		Y(e) ? (r.line++, r.column = 1, r.offset += e === -3 ? 2 : 1, te()) : e !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === o[r._index].length && (r._bufferIndex = -1, r._index++)), l.previous = e;
	}
	function y(e, t) {
		let n = t || {};
		return n.type = e, n.start = m(), l.events.push([
			"enter",
			n,
			l
		]), s.push(n), n;
	}
	function b(e) {
		let t = s.pop();
		return t.end = m(), l.events.push([
			"exit",
			t,
			l
		]), t;
	}
	function x(e, t) {
		ee(e, t.from);
	}
	function S(e, t) {
		t.restore();
	}
	function C(e, t) {
		return n;
		function n(n, r, i) {
			let a, o, s, u;
			return Array.isArray(n) ? f(n) : "tokenize" in n ? f([n]) : d(n);
			function d(e) {
				return t;
				function t(t) {
					let n = t !== null && e[t], r = t !== null && e.null;
					return f([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t);
				}
			}
			function f(e) {
				return a = e, o = 0, e.length === 0 ? i : p(e[o]);
			}
			function p(e) {
				return n;
				function n(n) {
					return u = w(), s = e, e.partial || (l.currentConstruct = e), e.name && l.parser.constructs.disable.null.includes(e.name) ? h(n) : e.tokenize.call(t ? Object.assign(Object.create(l), t) : l, c, m, h)(n);
				}
			}
			function m(t) {
				return e(s, u), r;
			}
			function h(e) {
				return u.restore(), ++o < a.length ? p(a[o]) : i;
			}
		}
	}
	function ee(e, t) {
		e.resolveAll && !a.includes(e) && a.push(e), e.resolve && jT(l.events, t, l.events.length - t, e.resolve(l.events.slice(t), l)), e.resolveTo && (l.events = e.resolveTo(l.events, l));
	}
	function w() {
		let e = m(), t = l.previous, n = l.currentConstruct, i = l.events.length, a = Array.from(s);
		return {
			from: i,
			restore: o
		};
		function o() {
			r = e, l.previous = t, l.currentConstruct = n, l.events.length = i, s = a, te();
		}
	}
	function te() {
		r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
	}
}
function pO(e, t) {
	let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o;
	if (n === i) o = [e[n].slice(r, a)];
	else {
		if (o = e.slice(n, i), r > -1) {
			let e = o[0];
			typeof e == "string" ? o[0] = e.slice(r) : o.shift();
		}
		a > 0 && o.push(e[i].slice(0, a));
	}
	return o;
}
function mO(e, t) {
	let n = -1, r = [], i;
	for (; ++n < e.length;) {
		let a = e[n], o;
		if (typeof a == "string") o = a;
		else switch (a) {
			case -5:
				o = "\r";
				break;
			case -4:
				o = "\n";
				break;
			case -3:
				o = "\r\n";
				break;
			case -2:
				o = t ? " " : "	";
				break;
			case -1:
				if (!t && i) continue;
				o = " ";
				break;
			default: o = String.fromCharCode(a);
		}
		i = a === -2, r.push(o);
	}
	return r.join("");
}
//#endregion
//#region ../../node_modules/micromark/lib/parse.js
function hO(e) {
	let t = {
		constructs: NT([nO, ...(e || {}).extensions || []]),
		content: n(aE),
		defined: [],
		document: n(lE),
		flow: n(JD),
		lazy: {},
		string: n(ZD),
		text: n(QD)
	};
	return t;
	function n(e) {
		return n;
		function n(n) {
			return fO(t, e, n);
		}
	}
}
//#endregion
//#region ../../node_modules/micromark/lib/postprocess.js
function gO(e) {
	for (; !GE(e););
	return e;
}
//#endregion
//#region ../../node_modules/micromark/lib/preprocess.js
var _O = /[\0\t\n\r]/g;
function vO() {
	let e = 1, t = "", n = !0, r;
	return i;
	function i(i, a, o) {
		i = t + (typeof i == "string" ? i.toString() : new TextDecoder(a || void 0).decode(i));
		let s = [], c = 0;
		for (t = "", n &&= (i.charCodeAt(0) === 65279 && c++, void 0); c < i.length;) {
			_O.lastIndex = c;
			let n = _O.exec(i), a = n && n.index !== void 0 ? n.index : i.length, o = i.charCodeAt(a);
			if (!n) {
				t = i.slice(c);
				break;
			}
			if (o === 10 && c === a && r) s.push(-3), r = void 0;
			else switch (r &&= (s.push(-5), void 0), c < a && (s.push(i.slice(c, a)), e += a - c), o) {
				case 0:
					s.push(65533), e++;
					break;
				case 9: {
					let t = Math.ceil(e / 4) * 4;
					for (s.push(-2); e++ < t;) s.push(-1);
					break;
				}
				case 10:
					s.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			c = a + 1;
		}
		return o && (r && s.push(-5), t && s.push(t), s.push(null)), s;
	}
}
//#endregion
//#region ../../node_modules/micromark/index.js
function yO(e, t, n) {
	return typeof t != "string" && (n = t, t = void 0), rE(n)(gO(hO(n).document().write(vO()(e, t, !0))));
}
//#endregion
//#region ../app/src/utils/safeMarkdown.js
function bO(e, t = {}) {
	let n = yO(e), r = new DOMParser().parseFromString(`<!DOCTYPE html><html><body><div>${n}</div></body></html>`, "text/html");
	r.normalize(), xO(r.body);
	for (let e of r.querySelectorAll("a[href]")) e.setAttribute("target", "blank"), e.setAttribute("rel", "noopener noreferrer"), e.setAttribute("href", rn(e.getAttribute("href"), t.baseUrl));
	for (let e of r.querySelectorAll("img[src]")) e.setAttribute("src", rn(e.getAttribute("src"), t.baseUrl));
	let i = r.body.removeChild(r.querySelector("body > div"));
	return i.className = "markdown", i;
}
function xO(e) {
	if (e.nodeType !== 3) {
		if (e.nodeType !== 1 || /^(script|iframe|object|embed|svg)$/i.test(e.tagName)) return e.remove();
		for (let t = e.attributes.length; t--;) {
			let n = e.attributes[t].name;
			/^(class|id|name|href|src|alt|align|valign|(on[a-z]+))$/i.test(n) || e.attributes.removeNamedItem(n);
		}
		for (let t = e.childNodes.length; t--;) xO(e.childNodes[t]);
	}
}
//#endregion
//#region ../app/src/components/dialogs/bookmarkInfoBox.js
var SO = j`
    dialog {
        position: fixed;
        bottom: var(--gs-basic-spacing);
        margin-right: var(--gs-basic-spacing);
        max-width: 600px;
    }

    .markdown {
        img {
            max-width: 350px;
            display: block;
            margin: 1em auto;
        }

        p:first-child {
            margin-top: 0;
        }

        p:last-child {
            margin-bottom: 0;
        }
    }

    .collapse {
        all: unset;
        position: absolute;
        right: var(--gs-basic-spacing);
        top: var(--gs-basic-spacing);
        background: none;
        border: none;
        font-size: 1.1em;

        border-radius: 2px;
        padding: 0 0.2em;
        cursor: pointer;

        &:focus {
            outline: revert;
        }

        svg {
            transition: transform 0.5s;
        }

        &:hover {
            background-color: #e8e8e8;
        }
    }

    dialog:not(.collapsed) .content:not(:hover) .collapse {
        animation: move 0.25s 0.5s 3 linear;

        @keyframes move {
            0% {
                transform: translateY(0);
            }
            25% {
                transform: translateY(-2px);
            }
            75% {
                transform: translateY(2px);
            }
            100% {
                transform: translateY(0);
            }
        }
    }

    dialog.collapsed {
        section,
        footer {
            display: none;
        }

        header {
            padding-bottom: var(--gs-basic-spacing);
            padding-right: 3em;
        }

        .collapse {
            svg {
                transform: rotate(180deg);
            }
        }
    }

    .non-modal-backdrop {
        pointer-events: none;

        position: fixed;
        inset: 0;

        opacity: 1;
        transition: opacity 0.2s ease-in-out;

        @media (prefers-reduced-motion: reduce) {
            transition-duration: 0.1s;
        }

        @starting-style {
            opacity: 0;
        }

        background: linear-gradient(
            160deg,
            transparent 70%,
            rgba(0, 0, 0, 0.2)
        );

        &.closing {
            opacity: 0;
        }
    }

    .bookmark-plot {
        margin-top: var(--gs-basic-spacing);
    }

    .bookmark-plot-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--gs-basic-spacing);
        margin-bottom: calc(var(--gs-basic-spacing) * 0.5);

        span {
            font-weight: bold;
            font-size: 90%;
        }
    }

    .bookmark-plot-preview {
        inline-size: min(520px, 70vw);
        block-size: 220px;
        border: 1px solid var(--gs-dialog-stroke-color, #d0d0d0);
    }

    .bookmark-plot-error {
        color: #8a1f11;
    }
`, CO = class extends F {
	static properties = {
		...super.properties,
		entry: {},
		mode: { type: String },
		allowImport: { type: Boolean },
		baseUrl: { type: String },
		plotResults: { state: !0 },
		plotBookmarkContext: {},
		entryIndex: { state: !0 }
	};
	static styles = [...super.styles, SO];
	constructor() {
		super(), this.entry = null, this.mode = "default", this.allowImport = !1, this.baseUrl = "", this.plotResults = [], this.plotBookmarkContext = void 0, this.modal = !1, this.names = [], this.entryIndex = -1, this.#e = [], this.#t = 0;
	}
	#e;
	#t;
	disconnectedCallback() {
		this.#i(), super.disconnectedCallback();
	}
	updated(e) {
		super.updated?.(e), e.has("plotResults") && this.#a();
	}
	willUpdate(e) {
		super.willUpdate(e);
		let t = this.names?.length ?? 0;
		t && (this.entryIndex = this.names.indexOf(this.entry?.name));
		let n = this.mode == "tour" && t ? ` ${this.entryIndex + 1} of ${this.names.length}` : "";
		this.dialogTitle = `${this.mode == "shared" ? "Shared bookmark" : "Bookmark"}${n}: ${this.entry.name ?? "Unnamed"}`;
	}
	async #n(e) {
		e < 0 || e >= this.names.length || this.dispatchEvent(new CustomEvent("gs-jump-to-bookmark", {
			bubbles: !0,
			composed: !0,
			detail: { name: this.names[e] }
		}));
	}
	renderHeader() {
		return M`${super.renderHeader()}
            <button
                title="Collapse"
                class="btn collapse"
                @click=${(e) => e.target.closest("dialog").classList.toggle("collapsed")}
            >
                ${H(xi).node[0]}
            </button> `;
	}
	renderBody() {
		let e = this.entry, t = e.notes ? bO(e.notes, { baseUrl: this.baseUrl }) : M`<span class="no-notes">No notes provided</span>`;
		return M`<div class="notes">${t}</div>
            ${this.#r()}`;
	}
	#r() {
		return this.plotResults.length ? M`<div class="bookmark-plots">
            ${this.plotResults.map((e, t) => e.error || !e.plot ? M`<div class="bookmark-plot bookmark-plot-error">
                        ${e.error ?? "Plot could not be rebuilt."}
                    </div>` : M`<div class="bookmark-plot">
                    <div class="bookmark-plot-title">
                        <span>${e.plot.title}</span>
                        <button
                            class="btn"
                            type="button"
                            @click=${() => x_(e.plot, { bookmarkContext: this.plotBookmarkContext })}
                        >
                            ${H(wi).node[0]} Open larger
                        </button>
                    </div>
                    <div
                        class="bookmark-plot-preview"
                        data-plot-index=${t}
                    ></div>
                </div>`)}
        </div>` : "";
	}
	#i() {
		this.#t++;
		for (let e of this.#e) e.finalize();
		this.#e = [];
	}
	async #a() {
		this.#i();
		let e = this.#t;
		for (let [t, n] of this.plotResults.entries()) {
			if (!n.plot) continue;
			let r = this.renderRoot.querySelector(`.bookmark-plot-preview[data-plot-index="${t}"]`);
			if (r) {
				let t = await Xg(r, n.plot);
				e === this.#t && this.isConnected ? this.#e.push(t) : t.finalize();
			}
		}
	}
	renderButtons() {
		return [
			this.mode == "shared" && this.allowImport ? this.makeButton("Import bookmark", () => (this.dispatchEvent(new CustomEvent("gs-import-bookmark", {
				bubbles: !0,
				composed: !0,
				detail: { entry: this.entry }
			})), !0), { iconDef: qr }) : M``,
			this.makeCloseButton(this.mode == "tour" ? "End tour" : "Close"),
			this.names.length && this.mode == "tour" ? M`<button
                      class="btn"
                      @click=${async () => {
				await this.#n(this.entryIndex - 1);
			}}
                      ?disabled=${this.entryIndex <= 0}
                  >
                      ${H(di).node[0]} Previous
                  </button>` : M``,
			this.names.length && this.mode == "tour" ? M`<button
                      class="btn"
                      @click=${async () => {
				await this.#n(this.entryIndex + 1);
			}}
                      autofocus
                      ?disabled=${this.entryIndex >= this.names.length - 1}
                  >
                      Next ${H(Br).node[0]}
                  </button>` : M``
		];
	}
	closeDialog() {
		this.triggerClose();
	}
};
customElements.define("gs-bookmark-info-box", CO);
//#endregion
//#region ../app/src/bookmark/scaleDomainUtils.js
function wO(e) {
	let t = e.getResolvedScaleType();
	return t === "band" || t === "point" ? !1 : !e.getLinkedSelectionDomainInfo?.()?.persist;
}
function TO(e, t) {
	let n = {};
	for (let [r, i] of e.getNamedScaleResolutions().entries()) t(i) && wO(i) && (n[r] = i.getComplexDomain());
	return n;
}
//#endregion
//#region ../app/src/bookmark/bookmarkState.js
function EO(e, t = {}) {
	let n = {
		name: void 0,
		actions: e.provenance.getBookmarkableActionHistory(),
		scaleDomains: {}
	}, r = e.store.getState().viewSettings, i = e.genomeSpy.viewRoot;
	if (i) {
		let e = AS(i, r);
		e && (n.viewSettings = e);
	}
	return n.scaleDomains = TO(e.genomeSpy, (e) => e.isZoomable()), t.plots?.length && (n.plots = t.plots.slice()), n;
}
function DO(e) {
	return {
		getLocalBookmarkDatabase: () => e.localBookmarkDatabase,
		createBookmark: (t) => EO(e, { plots: t }),
		saveLocalBookmark: (t) => e.localBookmarkDatabase.put(t)
	};
}
//#endregion
//#region ../app/src/bookmark/bookmark.js
function OO(e) {
	for (let t of e.genomeSpy.getNamedScaleResolutions().values()) t.isZoomable() && t.resetZoom();
	e.provenance.isUndoable() && e.provenance.activateInitialState(), e.viewVisibility.restoreChoices(void 0);
}
async function kO(e, t) {
	try {
		if (e.actions) {
			if (t.provenance.isUndoable() && (t.provenance.activateInitialState(), await t.getSampleView?.()?.awaitMetadataReady()), !t.intentPipeline) throw Error("Intent pipeline is required to restore bookmarks.");
			await t.intentPipeline.submit(e.actions, { submissionKind: "bookmark" }), await t.paramProvenanceBridge?.whenApplied();
		}
		t.viewVisibility.restoreChoices(e.viewSettings);
		let n = [];
		for (let [r, i] of Object.entries(e.scaleDomains ?? {})) {
			let e = t.genomeSpy.getNamedScaleResolutions().get(r);
			e ? n.push(e.zoomTo(i)) : console.warn(`Cannot restore scale domain. Unknown name: ${r}`);
		}
		return await Promise.all(n), { plots: await AO(e, t) };
	} catch (e) {
		return console.error(e), t.store.getState().intentStatus?.status === "error" || (I(M`<p>Cannot restore the state:</p>
                <p>${e}</p>`, { type: "error" }), t.provenance.activateInitialState()), { plots: [] };
	}
}
async function AO(e, t) {
	let n = e.plots ?? [];
	if (!n.length) return [];
	let r = await t.getAgentApi(), i = [];
	for (let e of n) try {
		let t = await r.buildSampleAttributePlot(e.definition);
		if (!t) throw Error("Plot could not be rebuilt.");
		i.push({ plot: t });
	} catch (e) {
		i.push({ error: e instanceof Error ? e.message : String(e) });
	}
	return i;
}
async function jO(e, t) {
	if (await t_(t.localBookmarkDatabase, e, "add")) try {
		await t.localBookmarkDatabase.put(e);
	} catch (e) {
		console.warn(e), I(`Cannot import bookmark: ${e}`, { type: "error" });
	}
}
async function MO(e, t, n = {}) {
	let r = await kO(e, t);
	if (r.plots.length || e.notes || n.mode == "shared" && (e.name || e.notes)) {
		await NO(e, t, {
			...n,
			plotResults: r.plots
		});
		return;
	}
	let i = document.body.querySelector("gs-bookmark-info-box");
	i && i.closeDialog();
}
async function NO(e, t, n = {}) {
	let r = t.getSampleView(), i = document.body.querySelector("gs-bookmark-info-box");
	if (i) i.baseUrl = PO(t, n), i.entry = e, i.mode = n.mode ?? "default", i.plotResults = n.plotResults ?? [], i.plotBookmarkContext = DO(t);
	else {
		L("gs-bookmark-info-box", async (r) => {
			r.baseUrl = PO(t, n), r.entry = e, r.mode = n.mode ?? "default", r.plotResults = n.plotResults ?? [], r.plotBookmarkContext = DO(t), r.allowImport = !!n.database, n.database && (r.names = await n.database.getNames());
		}).then(async () => {
			!r?.disposed && n.mode == "tour" && await t.runCohortOperation(async () => {
				let e = n.afterTourBookmark;
				if (typeof e == "string") {
					let r = await n.database.get(e);
					if (!r) throw Error(`No such bookmark: ${e}`);
					await kO(r, t);
				} else e === null || OO(t);
			});
		});
		let i = document.body.querySelector("gs-bookmark-info-box");
		n.database && (i.addEventListener("gs-jump-to-bookmark", async (e) => {
			r?.disposed || await t.runCohortOperation(async () => {
				let r = e.detail.name;
				await MO(await n.database.get(r), t, n);
			});
		}), i.addEventListener("gs-import-bookmark", async (e) => {
			r?.disposed || await jO(e.detail.entry, t);
		}));
	}
}
function PO(e, t) {
	return t.database?.baseUrl ?? t.baseUrl ?? e.bookmarkBaseUrl;
}
//#endregion
//#region ../app/src/components/toolbar/bookmarkButton.js
var FO = class extends N {
	#e = 0;
	constructor() {
		super(), this.app = void 0;
	}
	connectedCallback() {
		super.connectedCallback(), this.dispatchEvent(Ww("app", (e) => {
			this.app = e;
		}));
	}
	createRenderRoot() {
		return this;
	}
	#t() {
		return EO(this.app);
	}
	async #n() {
		let e = this.#t();
		await t_(void 0, e, "share") && g_(e, !1);
	}
	async #r(e, t) {
		let n = t ? await e.get(t) : void 0, r = !!n, i = this.#t();
		if (i.name ??= n?.name, i.notes ??= n?.notes, i.plots ??= n?.plots, await t_(e, i, r ? "edit" : "add")) try {
			await e.put(i, n?.name), this.requestUpdate();
		} catch (e) {
			I(`${e}`, { title: "Cannot save the bookmark!" });
		}
	}
	async #i(e, t) {
		return this.app.runCohortOperation(async () => {
			let n = await e.get(t);
			n && await MO(n, this.app, { database: e });
		});
	}
	#a(e, t) {
		let n = () => I(M`The bookmark <em>${t}</em> will be deleted.`, {
			title: "Are you sure?",
			confirm: !0
		}).then(async (n) => {
			n && (await e.delete(t), this.requestUpdate());
		}), r = [], i = e == this.app.globalBookmarkDatabase;
		return i || (r.push({
			label: "Edit and replace...",
			icon: ai,
			callback: () => this.#r(e, t)
		}), r.push({
			label: "Delete",
			icon: ci,
			callback: n
		})), r.push({
			label: "Share...",
			icon: ji,
			callback: async () => g_(await e.get(t), i)
		}), r;
	}
	async #o(e, t) {
		let n = (await e.getNames()).map((t) => ({
			label: t,
			callback: () => this.#i(e, t),
			ellipsisSubmenu: this.#a(e, t)
		}));
		return n.length ? [
			{ type: "divider" },
			{
				label: t,
				type: "header"
			},
			...n
		] : [];
	}
	#s(e) {
		let t = [[this.app.globalBookmarkDatabase, "Bookmarks on the server"], [this.app.localBookmarkDatabase, "Bookmarks in the web browser"]], n = t.map(([e, t]) => e ? [
			{ type: "divider" },
			{
				label: t,
				type: "header"
			},
			{ label: "Loading..." }
		] : []);
		return t.forEach(([t, r], i) => {
			t && this.#o(t, r).then((t) => {
				n[i] = t, e(n.flat());
			}).catch(() => {
				n[i] = [
					{ type: "divider" },
					{
						label: r,
						type: "header"
					},
					{ label: "Could not load bookmarks." }
				], e(n.flat());
			});
		}), n.flat();
	}
	#c(e) {
		let t = e.currentTarget, n = ++this.#e;
		if (Mg(t)) {
			Ng();
			return;
		}
		let r = this.app.localBookmarkDatabase ? [{
			label: "Add bookmark...",
			callback: () => this.#r(this.app.localBookmarkDatabase)
		}] : [], i = this.#s((e) => {
			n === this.#e && Mg(t) && Ag({
				items: [...r, ...e],
				mode: "command",
				label: "Bookmarks"
			}, t);
		});
		Ag({
			items: [...r, ...i],
			mode: "command",
			label: "Bookmarks"
		}, t);
	}
	render() {
		let e = this.app.localBookmarkDatabase || this.app.globalBookmarkDatabase ? M`
                      <div class="bookmark-dropdown">
                          <button
                              class="tool-btn"
                              title="Bookmarks"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              @click=${this.#c}
                          >
                              ${H(qr).node[0]}
                          </button>
                      </div>
                  ` : A;
		return M`
            <div class="btn-group">
                ${e}
                <button
                    class="tool-btn"
                    title="Share"
                    @click=${() => this.#n()}
                >
                    ${H(ji).node[0]}
                </button>
            </div>
        `;
	}
};
customElements.define("genome-spy-bookmark-button", FO);
//#endregion
//#region ../app/src/components/dialogs/aboutDialog.js
var IO = class extends F {
	constructor() {
		super(), this.dialogTitle = "About GenomeSpy App";
	}
	renderBody() {
		return M` <div style="display: flex; gap: 1em">
            <div style="width: 8em">
                <img title="GenomeSpy" alt="GenomeSpy" src="${kn}" />
            </div>

            <div style="max-width: 28em">
                <p>
                    ${Hw.description}<br />
                    Read more about it on
                    <a href="${Hw.homepage}" target="_blank"
                        >${Hw.homepage}</a
                    >.
                </p>
                <p>
                    Copyright 2026 ${Hw.author?.name ?? "The author"}
                    and contributors.<br />
                    ${Hw.license} license.
                </p>
                <p>
                    Version: ${Uw(Hw.version)}
                    ${"commitHash" in Hw ? `(${Hw.commitHash})` : A}
                </p>

                <p style="font-size: 85%">
                    GenomeSpy is developed in
                    <a
                        href="https://www.helsinki.fi/en/researchgroups/systems-biology-of-drug-resistance-in-cancer"
                        target="_blank"
                        >The Systems Biology of Drug Resistance in Cancer</a
                    >
                    group at the
                    <a href="https://www.helsinki.fi/en" target="_blank"
                        >University of Helsinki</a
                    >.
                </p>

                <p style="font-size: 85%">
                    This project has received funding from the European Union's
                    Horizon 2020 research and innovation programme under grant
                    agreement No. 965193
                    <a href="https://www.deciderproject.eu/" target="_blank"
                        >DECIDER</a
                    >
                    and No. 847912
                    <a href="https://www.rescuer.uio.no/" target="_blank"
                        >RESCUER</a
                    >, as well as from the Biomedicum Helsinki Foundation, the
                    Sigrid Jusélius Foundation, and the Cancer Foundation
                    Finland.
                </p>
            </div>
        </div>`;
	}
};
customElements.define("gs-about-dialog", IO);
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/internal/imageExportSupport.js
var LO = class extends F {
	static properties = {
		...super.properties,
		source: { attribute: !1 },
		filename: { type: String },
		_saving: { state: !0 },
		_exportError: { state: !0 }
	};
	static styles = [...super.styles, j`
            dialog {
                box-sizing: border-box;
                width: min(500px, calc(100vw - 24px));
                min-width: 0;
                max-height: calc(100dvh - 24px);
            }
        `];
	constructor() {
		super(), this.source = void 0, this.filename = "", this._saving = !1, this._exportError = "", this.addEventListener("gs-dialog-closed", (e) => {
			e.composedPath()[0] === this && !this.renderRoot.querySelector("dialog")?.open && this.resetSession();
		});
	}
	session;
	async show() {
		await this.updateComplete, this.isConnected && this.openDialog();
	}
	openDialog() {
		this.source && !this.renderRoot.querySelector("dialog")?.open && (this.session = { source: this.source }, this._exportError = "", super.openDialog(), this.onExportOpen(this.source));
	}
	updated(e) {
		super.updated(e), e.has("source") && this.session && this.source !== this.session.source && (this.finish({
			ok: !1,
			reason: "source-changed"
		}), this.triggerClose());
	}
	triggerClose() {
		this.resetSession(), super.triggerClose();
	}
	disconnectedCallback() {
		this.resetSession(), super.disconnectedCallback();
	}
	resetSession() {
		this.session = void 0, this._saving = !1;
	}
	onExportOpen(e) {}
	isCurrentSession(e) {
		return this.isConnected && !!e && this.session === e && this.source === e.source && this.renderRoot.querySelector("dialog")?.open === !0;
	}
	renderExportError() {
		return this._exportError ? M`<div class="gs-alert danger" role="alert">
                  ${this._exportError}
              </div>` : A;
	}
	async download(e) {
		let t = this.session;
		if (!this.isCurrentSession(t) || this._saving) return !0;
		this._saving = !0, this._exportError = "";
		try {
			let { blob: n, data: r } = await e(t.source);
			if (!this.isCurrentSession(t)) return !0;
			let i = await RO(n);
			if (!this.isCurrentSession(t)) return !0;
			let a = this.ownerDocument.createElement("a");
			a.href = i, a.download = this.filename, this.ownerDocument.body.appendChild(a);
			try {
				a.click();
			} finally {
				a.remove();
			}
			return this.finish({
				ok: !0,
				data: r
			}), !1;
		} catch (e) {
			return this.isCurrentSession(t) && (this._exportError = e instanceof Error ? e.message : String(e)), !0;
		} finally {
			this.isCurrentSession(t) && (this._saving = !1);
		}
	}
};
function RO(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.addEventListener("load", () => t(String(r.result))), r.addEventListener("error", () => n(r.error)), r.readAsDataURL(e);
	});
}
function zO(e) {
	return (t) => e(t.currentTarget);
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/internal/pngExportDialog.js
var BO = class extends LO {
	static properties = {
		...super.properties,
		_dimensions: { state: !0 },
		devicePixelRatio: {
			type: Number,
			attribute: "scale-factor"
		},
		backgroundMode: {
			type: String,
			attribute: "background-mode"
		},
		roundDimensions: {
			type: Boolean,
			attribute: "round-dimensions"
		},
		_showTips: { state: !0 },
		backgroundColor: {
			type: String,
			attribute: "background-color"
		}
	};
	static styles = [...super.styles, j`
            .dismiss-tips {
                float: right;
                margin-inline-start: 0.5em;
                padding: 0.25em;
            }

            .background-controls {
                display: flex;
                align-items: center;
                gap: 0.75em;
            }
        `];
	constructor() {
		super(), this.dialogTitle = "Save Visualization as PNG Image", this.devicePixelRatio = 2, this._dimensions = {
			logicalWidth: 0,
			logicalHeight: 0
		}, this.backgroundMode = "color", this.backgroundColor = "#ffffff", this.roundDimensions = !0, this.filename = "genomespy-visualization.png", this._showTips = !0;
	}
	onExportOpen(e) {
		let { width: t, height: n } = e.getLogicalCanvasSize();
		this._dimensions = {
			logicalWidth: this.roundDimensions ? VO(t) : t,
			logicalHeight: this.roundDimensions ? VO(n) : n
		}, this._showTips = !0;
	}
	renderBody() {
		let { logicalWidth: e, logicalHeight: t } = this._dimensions, n = Math.round(e * this.devicePixelRatio), r = Math.round(t * this.devicePixelRatio);
		return M`
            ${this._showTips ? this.#e() : A}
            ${this.renderExportError()}

            <div class="gs-form-group">
                <label for="canvasDimensions">Visualization dimensions</label>
                <input
                    type="text"
                    id="canvasDimensions"
                    .value=${`${Math.round(e)} x ${Math.round(t)}`}
                    disabled
                />
            </div>

            <div class="gs-form-group">
                <label for="pngDevicePixelRatio">Scale factor</label>
                <div style="display: flex">
                    <input
                        type="range"
                        id="pngDevicePixelRatio"
                        min="0.5"
                        max="4"
                        step="0.5"
                        .value=${"" + this.devicePixelRatio}
                        ?disabled=${this._saving}
                        @input=${zO((e) => {
			this.devicePixelRatio = e.valueAsNumber;
		})}
                    />
                    <span style="width: 2em; margin-left: 0.5em"
                        >${this.devicePixelRatio}</span
                    >
                </div>
            </div>

            <div class="gs-form-group">
                <label for="pngDimensions">Image dimensions</label>
                <input
                    type="text"
                    id="pngDimensions"
                    .value=${`${n} x ${r}`}
                    disabled
                />
            </div>

            <div class="gs-form-group">
                <label for="pngBackgroundMode">Background</label>
                <div class="background-controls">
                    <select
                        id="pngBackgroundMode"
                        .value=${this.backgroundMode}
                        ?disabled=${this._saving}
                        @change=${(e) => {
			let t = e.currentTarget;
			this.backgroundMode = t.value;
		}}
                    >
                        <option value="visualization">
                            Use visualization background
                        </option>
                        <option value="color">Custom color</option>
                        <option value="transparent">Transparent</option>
                    </select>
                    ${this.backgroundMode === "color" ? M`<input
                                  type="color"
                                  aria-label="Custom background color"
                                  .value=${this.backgroundColor}
                                  ?disabled=${this._saving}
                                  @change=${zO((e) => {
			this.backgroundColor = e.value;
		})}
                              />` : A}
                </div>
            </div>
        `;
	}
	#e() {
		return M`
            <div class="gs-alert info">
                ${Fi(li)}
                <div>
                    <button
                        class="btn dismiss-tips"
                        type="button"
                        aria-label="Dismiss export tips"
                        @click=${() => {
			this._showTips = !1;
		}}
                    >
                        ${Fi(Ti)}
                    </button>
                    To create publication-quality images:
                    <ol>
                        <li>
                            Adjust the visualization area so the visualization
                            and labels appear as you want them.
                        </li>
                        <li>
                            Use the scale factor slider below to increase
                            resolution.
                        </li>
                        <li>
                            Smaller image dimensions with a higher scale factor
                            will produce relatively larger and clearer labels
                            and elements.
                        </li>
                    </ol>
                </div>
            </div>
        `;
	}
	renderButtons() {
		return [this.makeCloseButton("Cancel"), this.makeButton("Save PNG", () => this.#t(), {
			iconDef: hi,
			isPrimary: !0,
			disabled: this._saving
		})];
	}
	#t() {
		return this.download((e) => e.imageExport.raster({
			...this._dimensions,
			pixelRatio: this.devicePixelRatio,
			...this.backgroundMode === "visualization" ? {} : { background: this.backgroundMode === "transparent" ? null : this.backgroundColor },
			mimeType: "image/png"
		}));
	}
};
function VO(e) {
	return Math.round(e / 2) * 2;
}
//#endregion
//#region ../../node_modules/@genome-spy/ui-components/src/internal/svgExportDialog.js
var HO = class extends LO {
	static properties = {
		...super.properties,
		resizeTarget: { attribute: !1 },
		_dimensions: { state: !0 },
		rasterizeDenseMarks: {
			type: Boolean,
			attribute: "rasterize-dense-marks"
		},
		maxVectorInstances: {
			type: Number,
			attribute: "max-vector-instances"
		},
		_previewMaxVectorInstances: { state: !0 },
		rasterPixelRatio: {
			type: Number,
			attribute: "raster-scale-factor"
		},
		_analyzing: { state: !0 },
		_analysisError: { state: !0 },
		_layers: { state: !0 }
	};
	static styles = [...super.styles, j`
            .checkbox-row {
                display: flex;
                align-items: center;
                gap: 0.4em;
            }

            .raster-preview {
                max-height: 12em;
                overflow-y: auto;
                padding: 0.6em 0.75em;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                background: var(--gs-control-background, #f8f8f8);
            }

            .raster-preview ul {
                margin: 0.5em 0 0;
                padding: 0;
                list-style: none;
            }

            .raster-preview li {
                display: flex;
                justify-content: space-between;
                gap: 1em;
            }

            .raster-preview li + li {
                margin-top: 0.25em;
            }

            .layer-name {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .layer-details {
                flex: none;
                color: var(--gs-muted-text, #606060);
                font-variant-numeric: tabular-nums;
            }
        `];
	constructor() {
		super(), this.resizeTarget = void 0, this.dialogTitle = "Save Visualization as SVG", this._dimensions = {
			logicalWidth: 0,
			logicalHeight: 0
		}, this.rasterizeDenseMarks = !0, this.maxVectorInstances = 5e3, this._previewMaxVectorInstances = this.maxVectorInstances, this.rasterPixelRatio = 2, this.filename = "genomespy-visualization.svg", this._analyzing = !1, this._analysisError = "", this._layers = [];
	}
	#e;
	#t;
	#n;
	#r = 0;
	onExportOpen() {
		this._previewMaxVectorInstances = this.maxVectorInstances, this._layers = [], this.#i(), this.#c(), this.resizeTarget && typeof ResizeObserver == "function" && (this.#n = new ResizeObserver(() => {
			this.isCurrentSession(this.session) && this.#i() && this.#a();
		}), this.#n.observe(this.resizeTarget));
	}
	resetSession() {
		super.resetSession(), this.#r++, this.#n?.disconnect(), this.#n = void 0, window.clearTimeout(this.#e), window.clearTimeout(this.#t), this.#e = void 0, this.#t = void 0, this._analyzing = !1;
	}
	#i() {
		let { width: e, height: t } = this.session.source.getLogicalCanvasSize(), n = Math.round(e), r = Math.round(t), i = n !== this._dimensions.logicalWidth || r !== this._dimensions.logicalHeight;
		return i && (this._dimensions = {
			logicalWidth: n,
			logicalHeight: r
		}), i;
	}
	#a() {
		this.#r++, this._analyzing = !0, this.#t !== void 0 && window.clearTimeout(this.#t), this.#t = window.setTimeout(() => {
			this.#t = void 0, this.#c();
		}, 500);
	}
	getExportOptions() {
		return {
			...this._dimensions,
			...this.rasterizeDenseMarks && { rasterization: {
				maxVectorInstances: this.maxVectorInstances,
				pixelRatio: this.rasterPixelRatio
			} }
		};
	}
	getRasterizedLayers() {
		return this.rasterizeDenseMarks && Number.isFinite(this._previewMaxVectorInstances) ? this._layers.filter((e) => e.instanceCount > this._previewMaxVectorInstances) : [];
	}
	renderBody() {
		let { logicalWidth: e, logicalHeight: t } = this._dimensions;
		return M`
            <div class="gs-alert info">
                ${Fi(li)}
                <span>
                    SVG export keeps the image as editable vector graphics.
                    Dense layers can be embedded as raster images to keep the
                    file smaller and faster to load.
                </span>
            </div>

            ${this.renderExportError()}

            <div class="gs-form-group">
                <label for="svgDimensions">Visualization dimensions</label>
                <input
                    type="text"
                    id="svgDimensions"
                    .value=${`${e} x ${t}`}
                    disabled
                />
                <small
                    >Dimensions are based on the current canvas size. Resize the
                    visualization area to change them.</small
                >
            </div>

            <div class="gs-form-group">
                <label class="checkbox-row">
                    <input
                        type="checkbox"
                        id="svgRasterizeDenseMarks"
                        ?checked=${this.rasterizeDenseMarks}
                        ?disabled=${this._saving}
                        @change=${zO((e) => {
			this.rasterizeDenseMarks = e.checked;
		})}
                    />
                    Rasterize dense marks
                </label>
                <small>
                    Adjacent dense layers are combined into the same embedded
                    image when possible.
                </small>
            </div>

            <div class="gs-form-group">
                <label for="svgMaxVectorInstances"
                    >Maximum vector instances per mark</label
                >
                <input
                    type="number"
                    id="svgMaxVectorInstances"
                    min="1"
                    step="1000"
                    .value=${"" + this.maxVectorInstances}
                    ?disabled=${!this.rasterizeDenseMarks || this._saving}
                    @input=${zO((e) => {
			this.#o(e.valueAsNumber);
		})}
                />
                <small>
                    A mark is rasterized when its visible instance count exceeds
                    this threshold.
                </small>
            </div>

            <div class="gs-form-group">
                <label for="svgRasterPixelRatio">Raster scale factor</label>
                <div style="display: flex">
                    <input
                        type="range"
                        id="svgRasterPixelRatio"
                        min="0.5"
                        max="4"
                        step="0.5"
                        .value=${"" + this.rasterPixelRatio}
                        ?disabled=${!this.rasterizeDenseMarks || this._saving}
                        @input=${zO((e) => {
			this.rasterPixelRatio = e.valueAsNumber;
		})}
                    />
                    <span style="width: 2em; margin-left: 0.5em"
                        >${this.rasterPixelRatio}</span
                    >
                </div>
                <small>
                    Controls the resolution of embedded raster layers. Higher
                    values produce sharper images but increase file size. Vector
                    elements are unaffected.
                </small>
            </div>

            <div class="gs-form-group">
                <div class="label">Rasterization preview</div>
                <div role="status">${this.#s()}</div>
            </div>
        `;
	}
	#o(e) {
		this.maxVectorInstances = e, this.#e !== void 0 && window.clearTimeout(this.#e), this.#e = window.setTimeout(() => {
			this._previewMaxVectorInstances = e, this.#e = void 0;
		}, 500);
	}
	#s() {
		if (!this.rasterizeDenseMarks) return M`<div class="raster-preview">
                All layers will remain vector.
            </div>`;
		if (this._analyzing) return M`<div class="raster-preview">
                Analyzing visible layers…
            </div>`;
		if (this._analysisError) return M`<div class="raster-preview">
                Layer analysis failed: ${this._analysisError}
            </div>`;
		let e = this.getRasterizedLayers();
		return e.length ? M`
            <div class="raster-preview">
                <div>
                    ${e.length} ${e.length == 1 ? "layer" : "layers"}
                    will be rasterized:
                </div>
                <ul>
                    ${e.map((e) => M`
                            <li title=${e.viewPath}>
                                <span class="layer-name"
                                    >${UO(e)}</span
                                >
                                <span class="layer-details"
                                    >${e.markType} ·
                                    ${e.instanceCount.toLocaleString()}
                                    instances</span
                                >
                            </li>
                        `)}
                </ul>
            </div>
        ` : M`<div class="raster-preview">
                No visible layers exceed the threshold.
            </div>`;
	}
	async #c() {
		let e = this.session;
		if (!this.isCurrentSession(e)) return;
		let t = ++this.#r, n = () => t === this.#r && this.isCurrentSession(e);
		this._analyzing = !0, this._analysisError = "";
		try {
			let t = await e.source.imageExport.analyzeSvg(this._dimensions);
			n() && (this._layers = t.layers);
		} catch (e) {
			n() && (this._analysisError = e instanceof Error ? e.message : String(e));
		} finally {
			n() && (this._analyzing = !1);
		}
	}
	renderButtons() {
		let e = !Number.isInteger(this.maxVectorInstances) || this.maxVectorInstances < 1;
		return [this.makeCloseButton("Cancel"), this.makeButton("Save SVG", () => this.#l(), {
			iconDef: hi,
			isPrimary: !0,
			disabled: this._saving || this.rasterizeDenseMarks && e
		})];
	}
	#l() {
		return this.download(async (e) => {
			this.#i() && this.#a();
			let { blob: t, warnings: n, rasterized: r } = await e.imageExport.svg(this.getExportOptions());
			return n.forEach((e) => console.warn(e)), {
				blob: t,
				data: {
					warnings: n,
					rasterized: r
				}
			};
		});
	}
};
function UO(e) {
	return e.viewTitle || e.viewPath.replace(/^viewRoot\//, "");
}
customElements.define("gs-save-image-dialog", BO), customElements.define("gs-save-svg-dialog", HO);
//#endregion
//#region ../app/src/components/toolbar/toolbar.js
var WO = class extends N {
	constructor() {
		super(), this.app = void 0;
	}
	static get properties() {
		return { app: { type: Object } };
	}
	createRenderRoot() {
		return this;
	}
	connectedCallback() {
		super.connectedCallback(), this.#e = hv(this.app.store, (e) => e.lifecycle, (e, t) => {
			(e.cohortTransitioning || e.hierarchyRevision !== t.hierarchyRevision) && Ng(), this.requestUpdate();
		}), this.app.ui.addEventListener("change", this.#t);
	}
	disconnectedCallback() {
		this.#e?.(), this.app.ui.removeEventListener("change", this.#t), super.disconnectedCallback();
	}
	#e = void 0;
	#t = () => {
		this.requestUpdate();
	};
	_getToolButtons() {
		let e = this.app.provenance, t = [];
		e.isEnabled() && t.push(M`
                <genome-spy-provenance-buttons
                    class="btn-group"
                    .provenance=${e}
                ></genome-spy-provenance-buttons>
            `), t.push(M`<genome-spy-view-visibility></genome-spy-view-visibility>`), this.app.isEmbedded() || t.push(M`
                <genome-spy-bookmark-button></genome-spy-bookmark-button>
            `);
		let n = this.app.rootSpec.description ? Nt(this.app.rootSpec.description) : [];
		return n.length > 1 && t.push(M`
                <button
                    class="tool-btn"
                    title="Show a description of the visualization"
                    @click=${() => I(M`${n.slice(1).map((e) => M`<p>${e}</p>`)}`, {
			title: n[0],
			type: "info"
		})}
                >
                    ${H(li).node[0]}
                </button>
            `), n.length > 0 && t.push(M`
                <span class="vis-title">${n[0]}</span>
            `), t.push(M`
            <span class="spacer"></span>

            <span class="version"
                >${Uw(Hw.version)}</span
            >

            ${this.app.ui.toolbarButtons.size ? Array.from(this.app.ui.toolbarButtons).map((e) => this.#n(e)) : A}

            <div class="bookmark-dropdown">
                <button
                    class="tool-btn"
                    title="Additional functions"
                    aria-haspopup="menu"
                    aria-expanded="false"
                    @click=${(e) => {
			let t = e.currentTarget;
			Mg(t) ? Ng() : Ag({
				items: this.#r(),
				mode: "command",
				label: "Additional functions"
			}, t, "bottom-end");
		}}
                >
                    ${H(pi).node[0]}
                </button>
            </div>
        `), t;
	}
	#n(e) {
		return M`
            <button
                class="tool-btn"
                title=${e.title}
                aria-label=${e.title}
                @click=${() => {
			e.onClick();
		}}
            >
                ${H(e.icon).node[0]}
            </button>
        `;
	}
	#r() {
		let e = this.app.genomeSpy, t = {
			getLogicalCanvasSize: () => e.getLogicalCanvasSize(),
			imageExport: {
				raster: e.exportRaster.bind(e),
				svg: e.exportSvg.bind(e),
				analyzeSvg: e.analyzeSvgExport.bind(e)
			}
		}, n = [];
		return n.push({
			label: "Save PNG",
			icon: ri,
			callback: () => L("gs-save-image-dialog", (e) => {
				e.source = t;
			})
		}), n.push({
			label: "Save SVG",
			icon: oi,
			callback: () => L("gs-save-svg-dialog", (n) => {
				n.source = t, n.resizeTarget = e.container;
			})
		}), n.push(...this.app.ui.toolbarMenuItems), this.app.appContainer.requestFullscreen && n.push({
			label: "Fullscreen",
			icon: Yr,
			callback: () => this.app.toggleFullScreen()
		}), n.push({
			label: "About GenomeSpy",
			icon: li,
			callback: () => this.#i()
		}), n.push({
			label: "Help",
			icon: ii,
			callback: () => window.open("https://genomespy.app/docs/sample-collections/analyzing/", "_blank")
		}), n;
	}
	#i() {
		L("gs-about-dialog");
	}
	render() {
		let { appInitialized: e, cohortTransitioning: t, hierarchyRevision: n } = this.app.store.getState().lifecycle, r = e && Vw(this.app.genomeSpy.viewRoot);
		return M`
            <nav
                class="gs-toolbar"
                ?inert=${t}
                aria-busy=${String(t)}
            >
                <a href="https://genomespy.app" target="_blank" class="logo">
                    <img title="GenomeSpy" alt="GenomeSpy" src="${kn}" />
                </a>

                ${r ? kw(r, M`
                                  <genome-spy-search-field
                                      .app=${this.app}
                                      .hierarchyRevision=${n}
                                  ></genome-spy-search-field>
                              `) : A}
                ${this._getToolButtons()}
            </nav>
        `;
	}
};
customElements.define("genome-spy-toolbar", WO);
//#endregion
//#region ../app/src/state/provenance.js
function GO() {
	let e = 0;
	return () => (t) => (n) => (n && typeof n == "object" && "type" in n && (n = {
		...n,
		provenanceId: `provenance-${e++}`
	}), t(n));
}
var KO = class {
	#e;
	constructor(e) {
		this.#e = e, this.actionInfoSources = /* @__PURE__ */ new Set();
	}
	get store() {
		return this.#e;
	}
	get _provenanceState() {
		return this.#e.getState().provenance;
	}
	isEnabled() {
		return !!this.getPresentState();
	}
	getPresentState() {
		return this._provenanceState.present;
	}
	addActionInfoSource(e) {
		return this.actionInfoSources.add(e), () => this.actionInfoSources.delete(e);
	}
	getActionInfo(e) {
		for (let t of this.actionInfoSources) {
			let n = t(e);
			if (n) return n;
		}
	}
	isRedoable() {
		return this.isEnabled() && this._provenanceState.future.length > 0;
	}
	redo() {
		this.#e.dispatch(Df.redo());
	}
	isUndoable() {
		return this.isEnabled() && this._provenanceState.past.length > 0;
	}
	undo() {
		this.#e.dispatch(Df.undo());
	}
	isAtInitialState() {
		return !this.isUndoable();
	}
	isEmpty() {
		let e = this._provenanceState, t = e.present?.lastAction, n = !!t && !$b(t);
		return !this.isEnabled() || e.past.length + e.future.length <= 0 && !n;
	}
	activateState(e) {
		let t = this.getFullActionHistory().findIndex((t) => t.provenanceId === e);
		if (t < 0) return;
		let n = this.getCurrentIndex();
		t < n ? this.#e.dispatch(Df.jumpToPast(t)) : t > n && this.#e.dispatch(Df.jumpToFuture(t - n - 1));
	}
	activateInitialState() {
		this.#e.dispatch(Df.jumpToPast(0));
	}
	getCurrentIndex() {
		return this._provenanceState.past?.length;
	}
	getActionHistory() {
		let e = this._provenanceState;
		return e.present ? [...e.past, e.present].map((e) => e.lastAction) : [...e.past].map((e) => e.lastAction);
	}
	getFullActionHistory() {
		let e = this._provenanceState;
		return [
			...e.past,
			e.present,
			...e.future
		].map((e) => e.lastAction);
	}
	getBookmarkableActionHistory() {
		let e = this._provenanceState, t = e.past[0] ?? e.present, n = $b(t?.lastAction) ? t.paramProvenance?.entries ?? {} : {};
		return Object.values(n).map((e) => HC.actions.paramChange(e)).concat(this.getActionHistory().filter((e) => !$b(e)).map((e) => {
			let { provenanceId: t, ...n } = e;
			return n;
		}));
	}
}, qO = class {
	keys = /* @__PURE__ */ new Map();
	radioGroups = /* @__PURE__ */ new Map();
	#e;
	#t;
	#n = /* @__PURE__ */ new Map();
	constructor(e) {
		this.store = e;
	}
	get choices() {
		return this.store.getState().viewSettings.visibilities;
	}
	get hasChoices() {
		return Object.keys(this.choices).length > 0 || this.#e.getDescendants().some((e) => e.visibilityOverride !== void 0);
	}
	updateHierarchy(e, t) {
		let n = jS(e), r = this.#r(), i = this.choices, a = OS({ visibilities: i }, e).visibilities, o = new Set(e.getDescendants());
		for (let [e, r] of this.keys) if (n.get(e) !== r) {
			if (o.has(e)) e.visibilityOverride = i[r];
			else if (t && Object.hasOwn(a, r) && e.getLayoutAncestors().includes(t)) {
				this.#n.set(r, t);
				continue;
			}
			delete a[r];
		}
		for (let [e, t] of n) {
			let n = this.#n.get(t);
			n && (e.getLayoutAncestors().includes(n) || delete a[t], this.#n.delete(t)), e.visibilityOverride !== void 0 && (a[t] = e.visibilityOverride, e.visibilityOverride = void 0);
		}
		for (let [e, t] of this.#n) o.has(t) || (delete a[e], this.#n.delete(e));
		if (this.#e = e, this.keys = n, this.radioGroups = MS(n), this.#t = void 0, Object.keys(i).length !== Object.keys(a).length || Object.keys(a).some((e) => i[e] !== a[e])) this.#i(a);
		else {
			let t = this.#r();
			(t.size !== r.size || !t.isSubsetOf(r)) && e.context.requestVisibilityRefresh?.();
		}
	}
	getEffectiveOverride(e) {
		return !this.#r().has(e) && this.getOverride(e);
	}
	#r() {
		let e = this.choices;
		return this.#t?.raw !== e && (this.#t = {
			raw: e,
			hidden: NS(this.radioGroups, e)
		}), this.#t.hidden;
	}
	getOverride(e) {
		let t = this.keys.get(e);
		return t === void 0 ? e.visibilityOverride : this.choices[t];
	}
	setOverride(e, t) {
		let n = this.keys.get(e);
		if (n === void 0) {
			e.visibilityOverride = t;
			return;
		}
		let r = { ...this.choices }, i = t === !0 && this.radioGroups.get(n);
		if (i) for (let { selectorKey: e } of i.members) r[e] = e === n;
		else t === void 0 ? delete r[n] : r[n] = t;
		this.#i(r);
	}
	seedChoices(e) {
		let t = { ...this.choices };
		for (let [n, r] of Xt(this.#e, e)) {
			let e = this.keys.get(n);
			e !== void 0 && (t[e] = r);
		}
		this.#i(t);
	}
	restoreChoices(e) {
		this.#n.clear(), this.#e.visit((e) => {
			e.visibilityOverride = void 0;
		}), this.#i(OS(e, this.#e).visibilities);
	}
	#i(e) {
		this.store.dispatch(bS.actions.setViewSettings({ visibilities: e }));
	}
}, JO = class extends Ew {
	constructor(e, t = {}) {
		super(), this.baseUrl = t.baseUrl, this.bookmarks = e, this.names = e.map((e) => e.name);
	}
	async getNames() {
		return this.names;
	}
	async get(e) {
		return this.bookmarks.find((t) => t.name == e);
	}
}, YO = class {
	#e;
	#t = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#e = e;
	}
	dispatch(e) {
		if ("payload" in e) {
			let t = e;
			for (let e of this.#t) t = e(t);
			e = t;
		}
		return this.#e.dispatch(e);
	}
	dispatchBatch(e) {
		for (let t of e) this.dispatch(t);
	}
	addActionAugmenter(e) {
		this.#t.add(e);
	}
	removeActionAugmenter(e) {
		this.#t.delete(e);
	}
}, XO = ef({
	name: "lifecycle",
	initialState: {
		appInitialized: !1,
		cohortTransitioning: !1,
		hierarchyRevision: 0
	},
	reducers: {
		setCohortTransitioning: (e, t) => {
			e.cohortTransitioning = t.payload;
		},
		hierarchyChanged: (e) => {
			e.hierarchyRevision++;
		},
		setInitialized: (e) => {
			if (e.appInitialized) throw Error("App is already initialized");
			e.appInitialized = !0;
		}
	}
}), ZO = { status: "idle" }, QO = ef({
	name: "intentStatus",
	initialState: ZO,
	reducers: {
		setRunning: (e, t) => ({
			...e,
			status: "running",
			submissionKind: t.payload.submissionKind ?? "user",
			startIndex: t.payload.startIndex,
			lastSuccessfulIndex: t.payload.startIndex,
			totalActions: t.payload.totalActions,
			currentIndex: 0,
			currentAction: void 0,
			failedAction: void 0,
			error: void 0
		}),
		setProgress: (e, t) => ({
			...e,
			status: "running",
			currentIndex: t.payload.currentIndex ?? e.currentIndex ?? 0,
			totalActions: t.payload.totalActions ?? e.totalActions,
			currentAction: t.payload.currentAction ?? e.currentAction
		}),
		setError: (e, t) => ({
			...e,
			status: "error",
			startIndex: t.payload.startIndex ?? e.startIndex,
			lastSuccessfulIndex: t.payload.lastSuccessfulIndex ?? e.lastSuccessfulIndex,
			failedAction: t.payload.failedAction ?? e.failedAction,
			submissionKind: t.payload.submissionKind ?? e.submissionKind,
			error: t.payload.error
		}),
		setCanceled: (e) => ({
			...e,
			status: "canceled"
		}),
		resolveError: (e, t) => ZO,
		clearStatus: () => ZO
	}
}), $O = Fd("app/resetCohort", (e = {}) => ({ payload: e }));
function ek() {
	let e = Zf({
		[Vp.name]: Vp.reducer,
		[HC.name]: HC.reducer
	}, { groupBy: UC }), t = Kl({
		lifecycle: XO.reducer,
		viewSettings: bS.reducer,
		intentStatus: QO.reducer,
		provenance: e
	});
	return Kd({
		middleware: (e) => e({
			serializableCheck: !1,
			immutableCheck: !1
		}).concat(GO()),
		reducer: (n, r) => {
			let i = t(n, r);
			if ($O.match(r)) {
				let t = e(void 0, { type: "@@INIT" });
				return {
					...i,
					intentStatus: QO.reducer(void 0, r),
					provenance: e({
						...t,
						present: {
							...t.present,
							paramProvenance: { entries: r.payload }
						}
					}, {
						type: HC.name + Qb,
						provenanceId: r.provenanceId
					})
				};
			}
			if (r.type === QO.actions.setError.type) {
				let t = r.payload?.submissionKind === "agent" ? r.payload?.startIndex ?? n?.intentStatus?.startIndex : r.payload?.lastSuccessfulIndex ?? n?.intentStatus?.lastSuccessfulIndex;
				if (typeof t == "number") return {
					...i,
					provenance: e(i.provenance, Df.jumpToPast(t))
				};
			}
			if (r.type === QO.actions.resolveError.type && r.payload.decision === "rollbackBatch") {
				let t = n?.intentStatus?.startIndex;
				if (typeof t == "number") return {
					...i,
					provenance: e(i.provenance, Df.jumpToPast(t))
				};
			}
			return i;
		}
	});
}
//#endregion
//#region ../app/src/state/intentPipeline.js
var tk = class {
	#e;
	#t;
	#n;
	#r = [];
	#i = !1;
	#a = !1;
	#o;
	#s = /* @__PURE__ */ new Set();
	#c;
	constructor({ store: e, provenance: t, intentExecutor: n }) {
		this.#e = e, this.#t = t, this.#n = n;
	}
	createContext(e) {
		return {
			store: this.#e,
			provenance: this.#t,
			intentExecutor: this.#n,
			getAttributeInfo: e?.getAttributeInfo ?? this.#o,
			signal: e?.signal
		};
	}
	setResolvers({ getAttributeInfo: e }) {
		this.#o = e;
	}
	registerActionHook(e) {
		return this.#s.add(e), () => {
			this.#s.delete(e);
		};
	}
	async submit(e, t) {
		let n = Array.isArray(e) ? e : [e], r = n.length > 1;
		if (this.#a) throw Error("Cannot submit actions while a batch is running.");
		if (r && this.#i) throw Error("Cannot submit a batch while actions are running.");
		return new Promise((e, r) => {
			let i = t?.signal ? void 0 : new AbortController(), a = i ? {
				...t,
				signal: i.signal
			} : t;
			this.#r.push({
				actions: n,
				options: a,
				resolve: e,
				reject: r,
				abortController: i
			}), this.#i || this.#l().catch(() => {});
		});
	}
	abortCurrent() {
		this.#c && this.#c.abort();
	}
	async #l() {
		if (this.#i) return;
		this.#i = !0;
		let e = !1;
		try {
			for (; this.#r.length;) {
				let t = this.#r.shift(), n = t.actions.length > 1;
				n && (this.#a = !0);
				let r = this.#e.getState().provenance.past.length, i = r;
				this.#e.dispatch(QO.actions.setRunning({
					startIndex: r,
					totalActions: t.actions.length,
					submissionKind: t.options?.submissionKind
				})), this.#c = t.abortController;
				let a;
				try {
					for (let [e, n] of t.actions.entries()) a = n, this.#e.dispatch(QO.actions.setProgress({
						currentIndex: e,
						currentAction: n
					})), await this.#u(n, t.options), i = this.#e.getState().provenance.past.length;
					t.resolve();
				} catch (n) {
					e = !0;
					let o = n instanceof Error ? n : Error(String(n)), s = t.options?.submissionKind;
					this.#e.dispatch(QO.actions.setError({
						startIndex: r,
						lastSuccessfulIndex: i,
						failedAction: a,
						submissionKind: s,
						error: o.message
					})), s === "agent" && this.#e.dispatch(QO.actions.clearStatus()), t.reject(o);
					let c = this.#r;
					this.#r = [];
					for (let e of c) e.reject(o);
					throw o;
				}
				n && (this.#a = !1);
			}
		} finally {
			this.#i = !1, this.#a = !1, this.#c = void 0, e || this.#e.dispatch(QO.actions.clearStatus());
		}
	}
	async #u(e, t) {
		let n = this.createContext(t);
		if (n.signal?.aborted) throw Error("Action processing was aborted.");
		let r = nk(e), i = r && n.getAttributeInfo ? n.getAttributeInfo(r) : void 0;
		i?.ensureAvailability && await i.ensureAvailability({ signal: n.signal });
		let a = e;
		for (let e of this.#s) {
			if (!e.predicate(a) || !e.augment) continue;
			let t = await e.augment(n, a);
			t && (a = t);
		}
		n.intentExecutor.dispatch(a), i?.awaitProcessed && await i.awaitProcessed({ signal: n.signal });
		for (let e of this.#s) e.predicate(a) && (e.ensure && await e.ensure(n, a), e.awaitProcessed && await e.awaitProcessed(n, a));
	}
};
function nk(e) {
	if (!("payload" in e)) return;
	let t = e.payload;
	if (!t || typeof t != "object" || !("attribute" in t)) return;
	let n = t.attribute;
	if (n && typeof n == "object" && "type" in n) return n;
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourcePayloadAugmentation.js
async function rk(e) {
	let { source: t, payload: n, sampleIds: r, baseUrl: i, signal: a, adapter: o, resolveColumns: s = !0 } = e;
	if (n._augmented?.metadata) return n;
	if (n.columnIds.length === 0) throw Error("No metadata columns requested from source.");
	if (n.columnIds.length > 100) throw Error("Metadata import exceeds the column limit (100).");
	let c = o ?? await Ob(t, { baseUrl: i }), l = n.columnIds;
	if (s) {
		let e = await c.resolveColumns(l, a);
		if (e.columnIds.length === 0) throw Error(ik(t, e));
		l = e.columnIds;
	}
	let u = await c.fetchColumns({
		columnIds: l,
		sampleIds: r,
		groupPath: n.groupPath,
		replace: n.replace
	}, a);
	return {
		...n,
		[qf]: { metadata: u }
	};
}
function ik(e, t) {
	let n = e.id ?? e.name ?? "(unnamed source)", r = [...t.missing ?? [], ...t.ambiguous ?? []], i = r.length > 0 ? ": " + r.join(", ") + "." : ".";
	return "None of the requested metadata columns could be resolved from source \"" + n + "\"" + i;
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceFlow.js
async function ak(e, t, n) {
	if (e.type !== t.actions.addMetadataFromSource.type) return e;
	if (!("payload" in e)) throw Error("Metadata source action payload is missing.");
	let r = e.payload, i = t.sampleHierarchy.sampleData?.ids;
	if (!i) throw Error("Sample data has not been initialized.");
	let a = Bb(t), o = await a.getSource(r.sourceId), s = await rk({
		source: o,
		payload: r,
		sampleIds: i,
		adapter: await a.getAdapter(o),
		signal: n
	});
	return {
		...e,
		payload: s
	};
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceBootstrap.js
async function ok(e, t) {
	let n = Bb(e), r = await n.getSources();
	if (e.disposed || r.length === 0) return;
	let i = e.sampleHierarchy.sampleData?.ids;
	if (!i) throw Error("Sample identities must be loaded before metadata bootstrap.");
	if (i.length === 0) return;
	let a = [], o = !0;
	for (let t of r) {
		if (kb(t) === !1) continue;
		let r = await n.getAdapter(t);
		if (e.disposed) return;
		let s = await Ab(t, r);
		if (e.disposed) return;
		if (s.length === 0) continue;
		let c = jb(s);
		for (let n of c) {
			let s = {
				columnIds: n,
				replace: o
			};
			t.id && (s.sourceId = t.id);
			let c = await rk({
				source: t,
				payload: s,
				sampleIds: i,
				adapter: r,
				resolveColumns: !1
			});
			if (e.disposed) return;
			a.push(Vp.actions.addMetadataFromSource(c)), o = !1;
		}
	}
	a.length !== 0 && (await t.submit(a), e.disposed || ex(e.provenance.store, Vp.name));
}
//#endregion
//#region ../app/src/sampleView/metadata/metadataSourceRuntime.js
async function sk(e, t) {
	t.setResolvers({ getAttributeInfo: e.compositeAttributeInfoSource.getAttributeInfo.bind(e.compositeAttributeInfoSource) });
	let n = t.registerActionHook({
		predicate: (e) => e.type === Vp.actions.addMetadata.type || e.type === Vp.actions.deriveMetadata.type || e.type === Vp.actions.addMetadataFromSource.type,
		awaitProcessed: (t) => e.awaitMetadataReady(t.signal)
	}), r = t.registerActionHook({
		predicate: (e) => e.type === Vp.actions.addMetadataFromSource.type,
		augment: (t, n) => ak(n, e, t.signal)
	});
	e.registerDisposer(n), e.registerDisposer(r), e.registerDisposer(() => t.setResolvers({})), await ok(e, t);
}
//#endregion
//#region ../app/src/components/dialogs/intentStatusDialog.js
var ck = class extends F {
	static properties = {
		...super.properties,
		message: {},
		cancelLabel: { type: String }
	};
	static styles = [...super.styles, j`
            dialog {
                width: 450px;
            }
        `];
	constructor() {
		super(), this.message = "", this.cancelLabel = "Cancel", this.dialogTitle = "Processing";
	}
	renderBody() {
		return M`${this.message}`;
	}
	renderButtons() {
		return [this.makeButton(this.cancelLabel, () => {
			this.finish({ ok: !0 });
		})];
	}
	closeDialog() {
		this.triggerClose();
	}
};
customElements.define("gs-intent-status-dialog", ck);
function lk(e) {
	return va("gs-intent-status-dialog", (t) => {
		t.message = e.message, t.dialogTitle = e.title ?? t.dialogTitle, e.cancelLabel && (t.cancelLabel = e.cancelLabel);
	});
}
//#endregion
//#region ../app/src/components/dialogs/intentErrorDialog.js
var uk = class extends F {
	static properties = {
		...super.properties,
		message: {},
		rollbackLabel: { type: String },
		keepLabel: { type: String }
	};
	static styles = [...super.styles, j`
            dialog {
                max-width: 600px;
            }
        `];
	constructor() {
		super(), this.message = "", this.rollbackLabel = "Rollback entire batch", this.keepLabel = "Keep current state", this.dialogTitle = "Action interrupted";
	}
	renderBody() {
		return M`${this.message}`;
	}
	renderButtons() {
		return [this.makeButton(this.keepLabel, () => {
			this.finish({
				ok: !1,
				data: { decision: "accept" }
			});
		}), this.makeButton(this.rollbackLabel, () => {
			this.finish({
				ok: !0,
				data: { decision: "rollbackBatch" }
			});
		})];
	}
};
customElements.define("gs-intent-error-dialog", uk);
function dk(e) {
	return ga("gs-intent-error-dialog", (t) => {
		t.message = e.message, t.dialogTitle = e.title ?? t.dialogTitle, e.rollbackLabel && (t.rollbackLabel = e.rollbackLabel), e.keepLabel && (t.keepLabel = e.keepLabel);
	}, (e) => e?.data?.decision ?? "accept");
}
//#endregion
//#region ../app/src/state/intentStatusUi.js
function fk({ store: e, intentPipeline: t, provenance: n, delayMs: r = 800, minVisibleMs: i = 400 }) {
	let a, o, s, c, l = (e = !1) => {
		if (!o) return;
		if (c &&= (clearTimeout(c), void 0), e || !s) {
			o.closeDialog(), o = void 0, s = void 0;
			return;
		}
		let t = Date.now() - s;
		t >= i ? (o.closeDialog(), o = void 0, s = void 0) : c = setTimeout(() => {
			o && (o.closeDialog(), o = void 0, s = void 0, c = void 0);
		}, i - t);
	}, u = (e) => {
		let t = e?.currentAction ? mk(n, e.currentAction) : A, r = typeof e?.currentIndex == "number" && typeof e?.totalActions == "number" ? M` (${e.currentIndex + 1} of ${e.totalActions})` : A, i = t ? M`<div>Performing${r}:</div>
                  <div class="action-title">${t}</div>` : M`<div>Processing actions${r}.</div>`;
		return M` ${i}
            <p>Cancel if it takes too long.</p>`;
	}, d = () => {
		if (o) return;
		let n = e.getState().intentStatus, { element: r, promise: i } = lk({
			title: "Working…",
			message: u(n),
			cancelLabel: "Cancel"
		});
		o = r, s = Date.now(), i.then((n) => {
			n.ok && e.getState().intentStatus?.status === "running" && t.abortCurrent();
		});
	}, f = async (t, r) => {
		let i = t ? mk(n, t) : "action", a = pk(r), o = M`
            <p>
                ${a ? "Canceled while performing:" : "Failed to perform:"}
                ${i}
            </p>
            <p>
                ${r ? M`<p>Details:<br />${r}</p>` : A}
            </p>
            <p>
                The failed action was rolled back.<br />
                Roll back the entire batch, or keep the current state?
            </p>
        `, s = await dk({
			title: a ? "Action canceled" : "Action interrupted",
			message: o,
			rollbackLabel: "Rollback entire batch",
			keepLabel: "Keep current state"
		});
		e.dispatch(QO.actions.resolveError({ decision: s }));
	}, p = hv(e, (e) => e.intentStatus, (t, n) => {
		t?.status === "running" ? (a ||= setTimeout(() => {
			a = void 0, e.getState().intentStatus?.status === "running" && d();
		}, r), c &&= (clearTimeout(c), void 0), o && (o.message = u(t))) : (a &&= (clearTimeout(a), void 0), t?.status === "error" ? l(!0) : l(), t?.status === "error" && n?.status !== "error" && t.submissionKind !== "agent" && f(t.failedAction, t.error));
	});
	return () => {
		a &&= (clearTimeout(a), void 0), c &&= (clearTimeout(c), void 0), l(), p();
	};
}
function pk(e) {
	return typeof e == "string" && /abort|cancel/i.test(e);
}
function mk(e, t) {
	let n = e.getActionInfo(t);
	return n?.provenanceTitle ?? n?.title ?? t.type ?? "action";
}
//#endregion
//#region ../core/src/utils/throttle.js
function hk(e, t) {
	let n = null, r = null, i = null, a = null, o = function() {
		a = this, i = arguments;
		let o = Date.now();
		if (r === null) {
			e.apply(a, i), r = o;
			return;
		}
		let s = t - (o - r);
		s <= 0 ? (n &&= (clearTimeout(n), null), e.apply(a, i), r = o) : (n && clearTimeout(n), n = setTimeout(() => {
			n = null, r !== null && Date.now() - r >= t && (e.apply(a, i), r = Date.now());
		}, s));
	};
	return o.flush = () => {
		n !== null && (clearTimeout(n), n = null, e.apply(a, i), r = Date.now());
	}, o.cancel = () => {
		n &&= (clearTimeout(n), null), i = null, a = null, r = null;
	}, o;
}
//#endregion
//#region ../app/src/state/selectionExpansion.js
function gk(e) {
	return "or" in e;
}
function _k(e) {
	return "and" in e;
}
function vk(e) {
	return "not" in e;
}
function yk(e, t) {
	return vk(e) ? { not: yk(e.not, t) } : _k(e) ? { and: e.and.map((e) => yk(e, t)) } : gk(e) ? { or: e.or.map((e) => yk(e, t)) } : Tk(e, t);
}
function bk(e, t) {
	return yk(xk(e), t);
}
function xk(e) {
	if (Dk(e)) {
		if (e.kind === "sameFieldValue") return {
			field: e.field,
			op: "eq",
			valueFromField: e.field
		};
		throw Error("Unknown selection expansion rule: " + JSON.stringify(e));
	}
	return e;
}
function Sk(e, t, n) {
	return t?.length ? { and: [e, ...t.map((e) => ({
		field: e,
		op: "eq",
		value: wk(e)(n)
	}))] } : e;
}
function Ck(e) {
	if (vk(e)) {
		let t = Ck(e.not);
		return (e) => !t(e);
	}
	if (_k(e)) {
		let t = e.and.map(Ck);
		return (e) => t.every((t) => t(e));
	}
	if (gk(e)) {
		let t = e.or.map(Ck);
		return (e) => t.some((t) => t(e));
	}
	return Ek(e);
}
function wk(e) {
	return (t) => t[e];
}
function Tk(e, t) {
	if (e.op === "eq") {
		let n = "value" in e;
		if (n === "valueFromField" in e) throw Error("Selection expansion eq predicate must have exactly one of 'value' or 'valueFromField'.");
		if (n) return {
			field: e.field,
			op: "eq",
			value: e.value
		};
		if (!("valueFromField" in e)) throw Error("Selection expansion eq predicate is missing valueFromField.");
		let r = wk(e.valueFromField);
		return {
			field: e.field,
			op: "eq",
			value: r(t)
		};
	}
	if (e.op === "in") {
		if (!Array.isArray(e.values)) throw Error("Selection expansion in predicate requires an array of values.");
		return {
			field: e.field,
			op: "in",
			values: [...e.values]
		};
	}
	throw Error("Unknown selection expansion predicate operator: " + JSON.stringify(e));
}
function Ek(e) {
	let t = wk(e.field);
	if (e.op === "eq") {
		let n = e.value;
		return (e) => t(e) === n;
	}
	if (e.op === "in") {
		let n = new Set(e.values);
		return (e) => n.has(t(e));
	}
	throw Error("Unknown resolved selection expansion predicate operator: " + JSON.stringify(e));
}
function Dk(e) {
	return "kind" in e;
}
//#endregion
//#region ../app/src/state/selectionExpansionOrigin.js
function Ok(e, t) {
	let n = e.getDataReadout();
	if (!n) return { reason: "missingReadout" };
	if (!n.completed) return {
		reason: "readoutNotCompleted",
		readout: n
	};
	if (!Array.isArray(t.keyTuple) || t.keyTuple.length === 0) return { reason: "invalidOriginKeyTuple" };
	let r;
	try {
		r = hn(e.getEncoding());
	} catch {
		return { reason: "missingEncodingKey" };
	}
	if (!r.length || r.length !== t.keyTuple.length) return { reason: "incompatibleOriginKeyTuple" };
	if (Array.isArray(t.keyFields) && (t.keyFields.length !== r.length || t.keyFields.some((e, t) => e !== r[t]))) return {
		reason: "legacyKeyFieldsMismatch",
		keyFields: r,
		legacyKeyFields: t.keyFields
	};
	try {
		return {
			reason: "ok",
			keyFields: r,
			datum: n.findDatumByKey(r, t.keyTuple)
		};
	} catch (e) {
		return {
			reason: "lookupError",
			error: e
		};
	}
}
//#endregion
//#region ../app/src/state/paramValueSerialization.js
function kk(e, t) {
	return !t || typeof t != "object" || t.type !== "interval" ? t : {
		type: "interval",
		intervals: Ak(e, "intervals" in t && t.intervals ? t.intervals : "value" in t && Array.isArray(t.value) ? { x: t.value } : {})
	};
}
function Ak(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(t)) {
		if (!i) continue;
		if (ie(r)) {
			n[r] = [i[0], i[1] === Infinity ? "Infinity" : i[1]];
			continue;
		}
		let t = r, a = e.getScaleResolution(t);
		n[r] = [a && a.type === "locus" ? a.toComplex(i[0]) : i[0], a && a.type === "locus" ? a.toComplex(i[1]) : i[1]];
	}
	return n;
}
//#endregion
//#region ../app/src/state/paramProvenanceBridge.js
var jk = 150, Mk = class {
	#e = !1;
	#t;
	#n;
	#r;
	#i = [];
	#a = /* @__PURE__ */ new Map();
	#o = !1;
	#s = [];
	#c = /* @__PURE__ */ new Set();
	#l = /* @__PURE__ */ new Set();
	#u = /* @__PURE__ */ new Set();
	#d = /* @__PURE__ */ new Set();
	#f = !1;
	#p = !1;
	#m = /* @__PURE__ */ new WeakSet();
	#h = /* @__PURE__ */ new Map();
	#g = Promise.resolve();
	constructor({ root: e, store: t, intentExecutor: n }) {
		this.#t = e, this.#n = t, this.#r = n, this.#_(), this.#v(), this.#y();
		let r = this.#b();
		Object.keys(r).length > 0 && this.#F(r);
	}
	dispose() {
		this.#e = !0;
		for (let e of this.#s) e();
		this.#s.length = 0, this.#k();
	}
	flushPendingChanges() {
		this.#t.paramRuntime.flushNow();
		for (let e of this.#h.values()) e.flush();
	}
	#_() {
		this.#i = nn(this.#t), this.#a.clear(), this.#d.clear();
		for (let e of this.#i) {
			let t = tn(e.selector);
			this.#a.set(t, e), this.#X(e, t);
		}
	}
	#v() {
		for (let e of this.#i) {
			let t = e.selector.param, r = e.view.paramRuntime, i = () => this.#x(e), a = n(e.param) && _(f(e.param.select)) ? r.getIntervalSelectionState(t).subscribeCommit(i) : r.subscribe(t, i);
			this.#s.push(a);
		}
	}
	#y() {
		let e = hv(this.#n, (e) => e.provenance.present.paramProvenance.entries, gv((e) => {
			this.#F(e);
		}));
		this.#s.push(e);
	}
	#b() {
		return this.#n.getState().provenance.present.paramProvenance.entries;
	}
	#x(e) {
		if (this.#e || this.#o) return;
		let t = tn(e.selector);
		if (this.#d.has(t)) return;
		let r = this.#L(e);
		if (r === void 0 || n(e.param) && this.#Z(e.param, r) && this.#w(e, this.#b()[t])) return;
		let i = this.#P(e, r);
		i && (this.#S(e, r, t) ? (this.#O(t), this.#n.dispatch(Df.undo())) : this.#T(e.param) ? this.#D(t)(e, i) : this.#E(e, i));
	}
	#S(e, t, r) {
		if (!n(e.param) || !this.#Z(e.param, t)) return !1;
		let { past: i, present: a } = this.#n.getState().provenance;
		if (i.length === 0) return !1;
		let o = a.lastAction;
		if (!o || !HC.actions.paramChange.match(o)) return !1;
		let s = o.payload.selector;
		if (tn(s) !== r) return !1;
		let c = i[i.length - 1];
		return this.#w(e, c.paramProvenance.entries[r]);
	}
	#C(e, t) {
		if (!t || !n(e)) return !0;
		if (t.type === "point") return (t.membership === "categories" ? t.values : t.keys).length === 0;
		if (t.type === "pointExpand") return !1;
		if (t.type === "interval") {
			let e = t.intervals ?? {};
			for (let t of Object.values(e)) if (t && t[0] != null && t[1] != null) return !1;
			return !0;
		}
		return !1;
	}
	#w(e, t) {
		return t ? this.#C(e.param, t.value) : n(e.param) && this.#Z(e.param, this.#A(e));
	}
	#T(e) {
		return n(e) ? !_(f(e.select)) : c(e) && !!e.bind;
	}
	#E(e, t) {
		let n = HC.actions.paramChange({
			selector: e.selector,
			value: t
		});
		this.#r.dispatch(n);
	}
	#D(e) {
		let t = this.#h.get(e);
		return t || (t = hk((e, t) => {
			this.#o || this.#E(e, t);
		}, jk), this.#h.set(e, t)), t;
	}
	#O(e) {
		let t = this.#h.get(e);
		t && t.cancel();
	}
	#k() {
		for (let e of this.#h.values()) e.cancel();
		this.#h.clear();
	}
	#A(e) {
		return s(e.param, e.view.paramRuntime);
	}
	#j(e, t) {
		return this.#K(e.param, t), this.#A(e);
	}
	#M(e, t) {
		return this.#G(e.param, t), this.#A(e);
	}
	#N(e, t) {
		let n;
		try {
			n = hn(e.view.getEncoding());
		} catch (n) {
			t === "persist" ? this.#q(e.param, `will not be saved because encoding.key is invalid: ${n}`) : this.#K(e.param, `cannot be restored because encoding.key is invalid: ${n}`);
			return;
		}
		if (!n) t === "persist" ? this.#q(e.param, "will not be saved to bookmarks because encoding.key is missing on the owning view.") : this.#K(e.param, "cannot be restored because encoding.key is missing on the owning view.");
		else return n;
	}
	#P(e, t) {
		let r = e.param;
		if (n(r)) {
			let n = f(r.select);
			if (k(n)) {
				if (n.encodings) return {
					type: "point",
					membership: "categories",
					encodings: [t.component],
					values: Array.from(t.values, (e) => [e])
				};
				let i = this.#N(e, "persist");
				if (!i) return;
				let a = E(t, i);
				if (!a) return;
				let o = e.view.getDataReadout();
				if (o && o.completed) try {
					for (let e of a) o.findDatumByKey(i, e);
				} catch (e) {
					this.#q(r, `will not be saved because encoding.key fields [${i.join(", ")}] are not unique in the current data: ${e}`);
					return;
				}
				return {
					type: "point",
					keyFields: i,
					keys: a
				};
			}
			if (_(n)) {
				if (!ae(t)) {
					this.#q(r, "has no value yet and will not be saved.");
					return;
				}
				return kk(e.view, t);
			}
			throw Error(`Unsupported selection config for parameter "${r.name}".`);
		}
		if (c(r)) return {
			type: "value",
			value: t
		};
	}
	#F(e) {
		if (!this.#e) {
			this.#o = !0;
			try {
				this.#t.paramRuntime.runInTransaction(() => {
					let t = new Set(this.#a.keys()), n = new Set(Object.keys(e));
					for (let t of this.#i) {
						let r = tn(t.selector);
						if (n.delete(r), this.#d.has(r)) continue;
						let i = e[r], a = i ? this.#R(t, i) : this.#A(t);
						this.#I(t, a) || t.view.paramRuntime.setValue(t.selector.param, a, { animate: !1 });
					}
					for (let r of n) if (!t.has(r)) {
						let t = e[r].selector;
						this.#Y(t.param, t.scope);
					}
				}), this.#t.paramRuntime.flushNow(), this.#g = this.#t.paramRuntime.whenPropagated();
			} finally {
				this.#o = !1;
			}
		}
	}
	#I(e, t) {
		return c(e.param) && Object.is(e.view.paramRuntime.getTargetValue(e.selector.param), t);
	}
	#L(e) {
		let t = e.selector.param;
		return c(e.param) ? e.view.paramRuntime.getTargetValue(t) : e.view.paramRuntime.getValue(t);
	}
	async whenApplied(e) {
		return await Promise.resolve(), await this.#g, this.#t.paramRuntime.whenPropagated(e);
	}
	#R(e, t) {
		let r = e.param, i = t.value;
		if (n(r)) {
			let n = f(r.select);
			if (k(n)) {
				if (n.encodings) {
					if (i.type !== "point" || i.membership !== "categories" || !Array.isArray(i.encodings) || i.encodings.length !== 1 || i.encodings[0] !== n.encodings[0]) return this.#j(e, "cannot be restored because the bookmark stored different categorical membership.");
					try {
						return h(n, i.values);
					} catch (t) {
						return this.#j(e, "cannot be restored: " + t);
					}
				}
				if (i.type === "pointExpand") return this.#z(e, i, n);
				if (i.type !== "point" || i.membership === "categories") return this.#j(e, "cannot be restored because the bookmark stored a different selection type.");
				let t = this.#N(e, "restore");
				if (!t) return this.#A(e);
				if (!Array.isArray(i.keyFields) || !Array.isArray(i.keys) || i.keys.some((e) => !Array.isArray(e))) return this.#j(e, "cannot be restored because the bookmark stores an invalid key tuple structure.");
				if (i.keyFields.length !== t.length || i.keyFields.some((e, n) => e !== t[n])) return this.#j(e, `cannot be restored because the bookmark uses key fields [${i.keyFields.join(", ")}] but the view now uses [${t.join(", ")}]. Update encoding.key or recreate the bookmark.`);
				let a = i.keys, o = e.view.getDataReadout();
				if (!o) return this.#j(e, "cannot be restored because the view does not expose data for key lookup.");
				if (!o.completed) return this.#V(o), this.#A(e);
				let s = n.toggle ? "multi" : "single", c;
				try {
					c = ee(s, t, a, (e, t) => o.findDatumByKey(e, t));
				} catch (n) {
					return String(n).includes("Duplicate key detected") ? this.#K(r, `cannot be restored because encoding.key fields [${t.join(", ")}] are not unique in the current data.`) : this.#K(r, `cannot be restored due to an error: ${n}`), this.#A(e);
				}
				return c.unresolved.length && this.#K(r, "has some points that could not be resolved. Ensure encoding.key is unique and present in the data."), c.selection;
			}
			if (_(n)) {
				if (i.type !== "interval") return this.#j(e, "cannot be restored because the bookmark stored a different selection type.");
				let r = o(n.encodings);
				try {
					let a = n.encodings?.find(ie), o = oe(i.intervals);
					a && se({
						...r.intervals,
						...o
					}, a), this.#H(e.view, r, o);
					let s = this.#U(t.origin);
					s && this.#H(e.view, r, s), a && se(r.intervals, a);
				} catch (t) {
					return this.#j(e, `cannot be restored: ${t.message}`);
				}
				return r;
			}
			return this.#A(e);
		}
		return c(r) ? i.type === "value" ? i.value : this.#M(e, "cannot be restored because the bookmark stored a different value type.") : this.#A(e);
	}
	#z(t, n, r) {
		if (!r.toggle || r.encodings) return this.#K(t.param, "cannot apply expansion because the target selection is not multi-point."), this.#A(t);
		if (n.operation !== "replace") return this.#K(t.param, `uses unsupported operation "${n.operation}". Only "replace" is supported in this version.`), this.#A(t);
		if (!this.#N(t, "restore")) return this.#A(t);
		let i = t.view.getDataReadout();
		if (!i) return this.#j(t, "cannot apply expansion because the view does not expose data.");
		if (!i.completed) return this.#V(i), this.#A(t);
		let a = this.#B(n);
		if (!a) return this.#A(t);
		try {
			let t = bk(Nk(n), a);
			t = Sk(t, n.partitionBy, a);
			let r = Ck(t), o = [];
			return i.visitData((e) => {
				r(e) && o.push(e);
			}), e(o);
		} catch (e) {
			return this.#K(t.param, `cannot apply expansion due to an error: ${e}`), this.#A(t);
		}
	}
	#B(e) {
		let t = e.origin, n = Qt(this.#t, t.view);
		if (!n) {
			this.#J("the expansion origin view is missing in the current import scope.");
			return;
		}
		let r = Ok(n, t);
		switch (r.reason) {
			case "ok":
				if (!r.datum) {
					this.#J("the expansion origin datum is missing in current data.");
					return;
				}
				return r.datum;
			case "missingReadout":
				this.#J("the expansion origin view does not expose data.");
				return;
			case "readoutNotCompleted":
				this.#V(r.readout);
				return;
			case "invalidOriginKeyTuple":
				this.#J("the expansion origin key tuple is invalid.");
				return;
			case "missingEncodingKey":
				this.#J("the expansion origin view does not define encoding.key.");
				return;
			case "incompatibleOriginKeyTuple":
				this.#J("the expansion origin key tuple is incompatible with current encoding.key.");
				return;
			case "legacyKeyFieldsMismatch":
				this.#J(`the expansion origin key fields [${r.legacyKeyFields.join(", ")}] differ from current encoding.key [${r.keyFields.join(", ")}].`);
				return;
			case "lookupError":
				this.#J("failed to resolve expansion origin datum: " + String(r.error));
				return;
			default: throw Error("Unknown origin resolution status: " + JSON.stringify(r));
		}
	}
	#V(e) {
		if (this.#m.has(e)) return;
		this.#m.add(e);
		let t = e.observe(() => {
			this.#m.delete(e), t(), this.#F(this.#b());
		});
		this.#s.push(t);
	}
	#H(e, t, n) {
		for (let [r, i] of Object.entries(n)) if (i) {
			let n = r, a = ie(r) ? void 0 : e.getScaleResolution(n);
			t.intervals[r] = [a?.fromComplex ? a.fromComplex(i[0]) : i[0], a?.fromComplex ? a.fromComplex(i[1]) : i[1]];
		}
	}
	#U(e) {
		if (!e || e.type !== "datum" || !e.intervalSources) return;
		let t = Qt(this.#t, e.view);
		if (!t) {
			this.#J("the source view is missing. Using stored coordinates instead.");
			return;
		}
		let n = t.getDataReadout();
		if (!n) {
			this.#J("the source view does not expose data. Using stored coordinates instead.");
			return;
		}
		let r;
		try {
			r = n.findDatumByKey([e.keyField], [e.key]);
		} catch (e) {
			this.#J(`an error occurred: ${e}`);
			return;
		}
		if (!r) {
			this.#J("the origin datum is missing. Using stored coordinates instead.");
			return;
		}
		let i = {};
		for (let [t, n] of Object.entries(e.intervalSources)) {
			let e = n.start, a = n.end ?? n.start;
			if (!e || !a) continue;
			let o = D(e), s = D(a);
			i[t] = [o(r), s(r)];
		}
		return i;
	}
	#W(e) {
		return JSON.stringify(e ?? []);
	}
	#G(e, t) {
		this.#$(`Parameter "${e.name}" ${t}`);
	}
	#K(e, t) {
		this.#$(`Selection "${e.name}" ${t}`);
	}
	#q(e, t) {
		this.#Q(`Selection "${e.name}" ${t}`);
	}
	#J(e) {
		this.#$(`Cannot resolve selection origin: ${e}`);
	}
	#Y(e, t) {
		this.#$(`Cannot restore parameter "${e}" in import scope ${this.#W(t)}. The parameter is missing or no longer unique in that scope. Check import names and parameter names.`);
	}
	#X(e, t) {
		let r = e.param;
		if (!n(r)) return;
		let i = f(r.select);
		k(i) && !i.encodings && (this.#N(e, "persist") || this.#d.add(t));
	}
	#Z(e, t) {
		let n = f(e.select);
		return k(n) ? m(t) ? t.values.size === 0 : x(t) ? !t.datum : !te(t) || t.data.size === 0 : _(n) ? !w(t) : !1;
	}
	#Q(e) {
		this.#u.has(e) || (this.#u.add(e), this.#c.add(e), !this.#f && (this.#f = !0, queueMicrotask(() => {
			this.#f = !1;
			let e = Array.from(this.#c);
			if (this.#c.clear(), !e.length) return;
			let t = e.map((e) => M`<li>${e}</li>`);
			I(M`<p>
                        Some interactive parameters cannot be saved to bookmarks
                        or provenance. The visualization is still usable, but
                        those selections will not be preserved.
                    </p>
                    <p>
                        To fix this, add <code>encoding.key</code> or set
                        <code>persist: false</code> on ephemeral params.
                    </p>
                    <ul>
                        ${t}
                    </ul>`, {
				title: "Bookmark persistence warnings",
				type: "warning"
			});
		})));
	}
	#$(e) {
		this.#l.add(e), !this.#p && (this.#p = !0, queueMicrotask(() => {
			this.#p = !1;
			let e = Array.from(this.#l);
			if (this.#l.clear(), !e.length) return;
			let t = e.map((e) => M`<li>${e}</li>`);
			I(M`<p>
                        The visualization loaded, but some parameter state from
                        the bookmark could not be restored. Selections and bound
                        inputs may differ from the saved state.
                    </p>
                    <ul>
                        ${t}
                    </ul>`, {
				title: "Parameter restore warnings",
				type: "warning"
			});
		}));
	}
};
function Nk(e) {
	if ("rule" in e && e.rule) return e.rule;
	if ("predicate" in e && e.predicate) return e.predicate;
	throw Error("Point expansion payload must contain either 'rule' or 'predicate'.");
}
//#endregion
//#region ../app/src/state/paramActionInfo.js
var Pk = /* @__PURE__ */ new WeakMap();
function Fk(e, t) {
	let n = HC.actions.paramChange.match(e), r = HC.actions.expandPointSelection.match(e);
	if (!n && !r) return;
	let i = e.payload, a = i.selector, o = r && "rule" in i ? { rule: i.rule } : r ? { predicate: i.predicate } : {}, s = r ? {
		type: "pointExpand",
		operation: i.operation,
		partitionBy: i.partitionBy,
		origin: i.origin,
		...o
	} : i.value, c = i.origin, l = Gk(Gt, t, a), u = l ? l.view : void 0, d = u ? Rk(u, t) : null, f = Ik(e, u, a, s, c, t);
	return {
		title: d ? M`${f} in ${d}` : f,
		icon: Wk(s)
	};
}
function Ik(e, t, n, r, i, a) {
	let o = Wx(a, n);
	if (r.type === "value") return M`Set <strong>${o}</strong> =
            <strong>${zk(r.value)}</strong>${Lk(i, a)}`;
	if (r.type === "point") {
		let e = r.membership === "categories" ? r.values : r.keys;
		return e.length === 0 ? M`Clear selection
                <strong>${o}</strong> ${Lk(i, a)}` : e.length === 1 ? M`Select <strong>${o}</strong> =
                ${Bk(Vk(e[0]))}${Lk(i, a)}` : M`Select <strong>${o}</strong> (${Bk(e.length)}
            ${r.membership === "categories" ? "categories" : "points"})${Lk(i, a)}`;
	}
	if (r.type === "pointExpand") {
		let t = Kk(r.operation), n = qk(eA(r), {
			action: e,
			root: a,
			origin: r.origin
		}), i = $k(r.partitionBy);
		return M`${t}
            <strong>${o}</strong>
            ${i} by ${n}`;
	}
	if (r.type === "interval") {
		let e = r.intervals ?? {}, n = e.x, s = e.y, c = n && t ? Fx(t, n) : Hk(n), l = s ? Hk(s) : null, u = Object.entries(e).find(([e]) => ie(e))?.[1], d = u ? u[1] === "Infinity" ? "(≥ " + u[0] + ")" : "(" + u[0] + " – <" + u[1] + ")" : Uk(c, l);
		return d ? M`Brush
            <strong>${o}</strong>
            ${d}${Lk(i, a)}` : M`Clear selection
                <strong>${o}</strong> ${Lk(i, a)}`;
	}
	return M`Update <strong>${o}</strong>`;
}
function Lk(e, t) {
	if (!e || e.type !== "datum") return M``;
	let n = t ? Gk(Qt, t, e.view) : null;
	return n ? M` from ${Rk(n, t)}` : M``;
}
function Rk(e, t) {
	let n = (e.getTitleText ? e.getTitleText() : void 0) || e.explicitName || e.spec && e.spec.name || e.name || "view", r = Ux(t, e, String(n));
	return M`<strong>${r}</strong>`;
}
function zk(e) {
	return Nr(e) || typeof e == "number" || typeof e == "boolean" ? String(e) : JSON.stringify(e);
}
function Bk(e) {
	return M`<strong>${e}</strong>`;
}
function Vk(e) {
	return e.length === 1 ? zk(e[0]) : "(" + e.map((e) => zk(e)).join(", ") + ")";
}
function Hk(e) {
	return e ? `${e[0]} \u2013 ${e[1]}` : null;
}
function Uk(e, t) {
	return e && t ? "(x: " + e + ", y: " + t + ")" : e ? "(" + e + ")" : t ? "(y: " + t + ")" : null;
}
function Wk(e) {
	switch (e.type) {
		case "point":
		case "pointExpand": return Jr;
		case "interval": return Ni;
		case "value": return ni;
		default: return;
	}
}
function Gk(e, ...t) {
	try {
		return e(...t);
	} catch {
		return;
	}
}
function Kk(e) {
	switch (e) {
		case "replace": return "Replace";
		case "add": return "Add expanded";
		case "remove": return "Remove expanded";
		case "toggle": return "Toggle expanded";
		default: return "Replace";
	}
}
function qk(e, t) {
	return Jk(xk(e), t);
}
function Jk(e, t) {
	if (vk(e)) return M`not (${Jk(e.not, t)})`;
	if (_k(e)) return Zk(e.and.map((e) => Jk(e, t)), " and ");
	if (gk(e)) return Zk(e.or.map((e) => Jk(e, t)), " or ");
	if (e.op === "eq") {
		if ("value" in e) return M`${Yk(e.field)}
                <span class="operator">=</span>
                <strong>${zk(e.value)}</strong>`;
		if ("valueFromField" in e) {
			let n = Qk(t.action, t.root, t.origin, e.valueFromField);
			if (n !== void 0) return M`${Yk(e.field)}
                    <span class="operator">=</span>
                    <strong>${zk(n)}</strong>
                    (from clicked item)`;
			{
				let t = e.valueFromField === e.field ? "same as clicked item" : "same as clicked " + e.valueFromField;
				return M`${Yk(e.field)}
                    <span class="operator">=</span>
                    <strong>${t}</strong>`;
			}
		}
	} else if (e.op === "in") return M`${Yk(e.field)}
            <span class="operator">in</span>
            ${Xk(e.values)}`;
	return M`predicate`;
}
function Yk(e) {
	return M`<em>${e}</em>`;
}
function Xk(e) {
	return M`{${e.map((e, t) => M`${t > 0 ? ", " : ""}<strong>${zk(e)}</strong>`)}}`;
}
function Zk(e, t) {
	return M`${e.map((e, n) => M`${n > 0 ? t : ""}${e}`)}`;
}
function Qk(e, t, n, r) {
	let i = Pk.get(e);
	if (i?.has(r)) return i.get(r);
	if (!t) return;
	let a = Gk(Qt, t, n.view);
	if (!a) return;
	let o = Ok(a, n);
	if (o.reason !== "ok") return;
	let s = o.datum;
	if (!s) return;
	let c = wk(r)(s);
	if (c !== void 0) return i || (i = /* @__PURE__ */ new Map(), Pk.set(e, i)), i.set(r, c), c;
}
function $k(e) {
	if (!e?.length) return M` across all`;
	let t = e.map((e) => e.toLowerCase());
	return t.some((e) => e.includes("sample")) ? M` in current sample` : t.some((e) => e.includes("patient")) ? M` in current patient` : M` in current scope`;
}
function eA(e) {
	if ("rule" in e && e.rule) return e.rule;
	if ("predicate" in e && e.predicate) return e.predicate;
	throw Error("Point expansion payload must contain either 'rule' or 'predicate'.");
}
//#endregion
//#region ../app/src/viewSelectorConstraints.js
function tA(e) {
	let t = [...qt(e)];
	return nA(e, t), rA(e, t), iA(e, t), t;
}
function nA(e, t) {
	Kt(e, (e) => {
		let n = xS(e);
		if (n && typeof n == "object" && (typeof n.group != "string" || n.group.length === 0)) {
			let n = Jt(e);
			t.push({
				message: "Configurable visibility group must be a non-empty string in " + sA(n) + " for " + e.getPathString() + ".",
				scope: n
			});
		}
	});
}
function rA(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	Kt(e, (e) => {
		let i = Jt(e), a = oA(i);
		if (n.has(a) || (n.set(a, i), r.set(a, /* @__PURE__ */ new Map())), !CS(e)) return;
		let o = e.explicitName;
		if (!o) {
			if (!wS(e)) return;
			t.push({
				message: "Configurable view must have an explicit name in " + sA(i) + ".",
				scope: i
			});
			return;
		}
		let s = r.get(a), c = s.get(o);
		c ? c.push(e) : s.set(o, [e]);
	});
	for (let [e, i] of r) {
		let r = n.get(e);
		for (let [e, n] of i) {
			if (n.length <= 1) continue;
			let i = n.map((e) => e.getPathString()).join(", ");
			t.push({
				message: "Configurable view name \"" + e + "\" is not unique within " + sA(r) + ". Found in: " + i + ".",
				scope: r
			});
		}
	}
}
function iA(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	Kt(e, (e) => {
		let t = Zt(e), i = t ? t.name : void 0;
		if (typeof i != "string" || !i.length || !aA(e)) return;
		let a = Jt(e);
		if (!a.length) return;
		let o = a.slice(0, a.length - 1), s = oA(o);
		n.has(s) || (n.set(s, o), r.set(s, /* @__PURE__ */ new Map()));
		let c = r.get(s);
		c.set(i, (c.get(i) ?? 0) + 1);
	});
	for (let [e, i] of r) {
		let r = n.get(e);
		for (let [e, n] of i) n <= 1 || t.push({
			message: "Import instance name \"" + e + "\" is used multiple times for addressable instances in " + sA(r) + ".",
			scope: r
		});
	}
}
function aA(e) {
	let t = !1;
	return Kt(e, (e) => {
		if (CS(e) && (e.explicitName || wS(e))) return t = !0, an;
	}), t;
}
function oA(e) {
	return JSON.stringify(e);
}
function sA(e) {
	return e.length ? "import scope [" + e.join(" / ") + "]" : "import scope (root)";
}
//#endregion
//#region ../app/src/state/selectionExpansionContextMenu.js
function cA({ viewRoot: e, intentExecutor: t }) {
	let n = !1, r = (r) => {
		if (r.stopped || lA(r.target)) return;
		let i = NC(e, e.context.getCurrentHover());
		i.status === "disabled" && i.reason === "multiplePointSelectionParams" ? n ||= (console.warn("Selection expansion is disabled because multiple multi-point selection parameters are configured in the same UnitView."), !0) : i.status === "available" && (kg({ items: [WC(i.context, (e) => t.dispatch(e))] }, r.mouseEvent), r.stopPropagation());
	};
	return e.addInteractionListener("contextmenu", r), () => e.removeInteractionListener("contextmenu", r);
}
function lA(e) {
	return e ? e.getLayoutAncestors().some((e) => e instanceof QC) : !1;
}
//#endregion
//#region ../app/src/appKeyboardShortcuts.js
function uA({ viewRoot: e, shortcuts: t }) {
	e.registerDisposer(e.context.addKeyboardListener("keydown", (e) => fA(e, t)));
}
function dA({ provenance: e, focusSearchField: t }) {
	return [{
		code: "KeyZ",
		isEnabled: () => e.isUndoable(),
		run: () => (e.undo(), !0)
	}, {
		code: "KeyF",
		run: () => t()
	}];
}
function fA(e, t) {
	if (e.defaultPrevented) return !1;
	for (let n of t) if (pA(e, n.code) && !(n.allowEditableTarget !== !0 && mA(e.target)) && (!n.isEnabled || n.isEnabled()) && n.run(e) !== !1) return e.preventDefault(), !0;
	return !1;
}
function pA(e, t) {
	return e.code == t && !e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;
}
function mA(e) {
	let t = e;
	if (!e || typeof e != "object" || typeof t.tagName != "string") return !1;
	if (t.isContentEditable === !0) return !0;
	let n = t.tagName.toUpperCase();
	return n == "INPUT" || n == "TEXTAREA" || n == "SELECT" || typeof t.closest == "function" && !!t.closest.call(e, "input, textarea, select, [contenteditable=true], [contenteditable='true']");
}
//#endregion
//#region ../app/src/appUiRegistry.js
var hA = class extends EventTarget {
	constructor() {
		super(), this.toolbarButtons = /* @__PURE__ */ new Set(), this.toolbarMenuItems = /* @__PURE__ */ new Set(), this.#n = void 0, this.#r = void 0;
	}
	toolbarButtons;
	toolbarMenuItems;
	#e = /* @__PURE__ */ new Map();
	#t = void 0;
	#n;
	#r;
	attachAppShell(e) {
		this.#n = e.querySelector(".genome-spy-side-panel-host") ?? this.#i(e), typeof ResizeObserver == "function" && (this.#r?.disconnect(), this.#r = new ResizeObserver(() => {
			this.#t && this.#a();
		}), this.#r.observe(e)), this.#a();
	}
	dispose() {
		this.#r?.disconnect(), this.#r = void 0;
		for (let e of this.#e.values()) e.element.remove();
		this.#e.clear(), this.#t = void 0, this.#n = void 0;
	}
	registerToolbarButton(e) {
		return this.toolbarButtons.add(e), this.#s(), () => {
			this.toolbarButtons.delete(e) && this.#s();
		};
	}
	registerToolbarMenuItem(e) {
		return this.toolbarMenuItems.add(e), this.#s(), () => {
			this.toolbarMenuItems.delete(e) && this.#s();
		};
	}
	registerSidePanel(e) {
		return this.#e.set(e.id, e), this.#a(), {
			show: () => {
				this.#t = e.id, this.#a();
			},
			hide: () => {
				this.#t === e.id && (this.#t = void 0, this.#a());
			},
			toggle: () => this.#t === e.id ? (this.#t = void 0, this.#a(), !1) : (this.#t = e.id, this.#a(), !0),
			isVisible: () => this.#t === e.id,
			dispose: () => {
				this.#e.delete(e.id) && (this.#t === e.id && (this.#t = void 0), e.element.remove(), this.#a());
			}
		};
	}
	#i(e) {
		let t = document.createElement("div");
		return t.className = "genome-spy-side-panel-host", e.append(t), t;
	}
	#a() {
		if (!this.#n) return;
		let e = this.#t ? this.#e.get(this.#t) : void 0;
		for (let t of this.#e.values()) t !== e && this.#c(t.element), t.element.parentElement !== this.#n && this.#n.append(t.element), t.element.hidden = t !== e;
		e ? (this.#n.classList.add("is-open"), this.#n.style.width = e.preferredWidth ?? "min(36vw, 600px)", this.#o(), this.#s()) : (this.#n.classList.remove("is-open"), this.#n.style.removeProperty("width"), this.#s());
	}
	#o() {
		if (!this.#n) return;
		let e = Math.round(this.#n.getBoundingClientRect().width);
		this.#n.style.width = e + "px";
	}
	#s() {
		this.dispatchEvent(new Event("change"));
	}
	#c(e) {
		let t = document.activeElement;
		if (!t || t === document.body || !e.contains(t)) return;
		let n = t;
		for (; n.shadowRoot?.activeElement;) n = n.shadowRoot.activeElement;
		e.contains(n) && n instanceof HTMLElement && n.blur();
	}
};
//#endregion
//#region ../app/src/agentApi/index.js
function gA(e) {
	return {
		getSampleHierarchy() {
			return e.getSampleView()?.sampleHierarchy;
		},
		async getMetadataSourceSummaries(t) {
			return e.runCohortOperation(() => {
				let n = e.getSampleView();
				return n ? Bb(n).getAgentSummaries(t) : Promise.resolve([]);
			});
		},
		getAttributeInfo(t) {
			let n = e.getSampleView();
			if (n) try {
				return n.compositeAttributeInfoSource.getAttributeInfo(t);
			} catch (e) {
				if (e instanceof _v) return;
				throw e;
			}
		},
		materializeAttributeIdentifier(t) {
			let n = e.getSampleView();
			if (!n || !vA(t)) return t;
			let r = t.specifier;
			return {
				...t,
				specifier: {
					...r,
					interval: Sx(n, r.interval)
				}
			};
		},
		getSampleViewScopedParamConfig(t) {
			let n = e.getSampleView();
			if (n?.paramRuntime?.paramConfigs) return n.paramRuntime.paramConfigs.get(t);
		},
		getDatumSearch() {
			return e.datumSearch;
		},
		getViewApi() {
			return e.views;
		},
		getSearchableViews() {
			return e.genomeSpy.getSearchableViews();
		},
		getViewRoot() {
			return e.genomeSpy.viewRoot;
		},
		getFocusedView() {
			return e.getSampleView();
		},
		getRootSpec() {
			return e.rootSpec;
		},
		getNamedScaleResolutions() {
			return e.genomeSpy.getNamedScaleResolutions();
		},
		resolveViewSelector(t) {
			let n = e.genomeSpy.viewRoot;
			if (n) return Qt(n, t);
		},
		getSelectionFeatureFieldValues(t, n, r) {
			let i = e.genomeSpy.viewRoot;
			if (!i) return;
			let a = Qt(i, t);
			if (a) return iC(a, n, r);
		},
		getActionHistory() {
			return e.provenance.getActionHistory();
		},
		getActionInfo(t) {
			return e.provenance.getActionInfo(t);
		},
		async submitIntentActions(t, n) {
			return e.runCohortOperation(() => {
				if (!e.getSampleView() && t.some((e) => e.type.startsWith("sampleView/"))) throw Error("Sample actions require an active SampleView.");
				return e.intentPipeline.submit(t, n);
			});
		},
		getPresentProvenanceState() {
			return e.provenance.getPresentState();
		},
		async buildSampleAttributePlot(t) {
			let n = e.getSampleView();
			if (!n) throw Error("No sample view is available.");
			let r = n.compositeAttributeInfoSource, i = t.plotType;
			if (i === "bar" || i === "barplot") {
				let e = await _A(r, t.attribute, t.attributeLabel);
				if (!e) throw Error("Could not resolve the requested sample attribute.");
				if (e.type !== "nominal" && e.type !== "ordinal") throw Error("Bar plots require a categorical sample attribute.");
				return ev({
					attributeInfo: e,
					sampleHierarchy: n.sampleHierarchy,
					attributeInfoSource: r
				});
			}
			if (i === "boxplot") {
				let e = await _A(r, t.attribute, t.attributeLabel);
				if (!e) throw Error("Could not resolve the requested sample attribute.");
				if (e.type !== "quantitative") throw Error("Box plots require a quantitative sample attribute.");
				return tv({
					attributeInfo: e,
					sampleHierarchy: n.sampleHierarchy,
					attributeInfoSource: r
				});
			}
			if (i === "scatterplot") {
				let e = await _A(r, t.xAttribute, t.xAttributeLabel), i = await _A(r, t.yAttribute, t.yAttributeLabel);
				if (!e || !i) throw Error("Could not resolve one of the requested sample attributes.");
				if (e.type !== "quantitative" || i.type !== "quantitative") throw Error("Scatter plots require two quantitative sample attributes.");
				let a = fv(n);
				return nv({
					xAttributeInfo: e,
					yAttributeInfo: i,
					sampleHierarchy: n.sampleHierarchy,
					attributeInfoSource: r,
					colorScaleDomain: a?.domain,
					colorScaleRange: a?.range
				});
			}
			throw Error("Unsupported sample attribute plot type: " + i);
		},
		setViewVisibility(t, n) {
			let r = Qt(e.genomeSpy.viewRoot, t);
			if (r?.visibilityIsExpression) throw Error(`Visibility of "${r.name}" is controlled by an expression.`);
			e.runCohortOperation(() => e.store.dispatch(bS.actions.setVisibility({
				key: TS(t),
				visibility: n
			})));
		},
		jumpToProvenanceState(t) {
			return e.runCohortOperation(() => {
				let n = e.provenance.getCurrentIndex();
				return e.provenance.activateState(t), e.provenance.getCurrentIndex() !== n;
			});
		},
		jumpToInitialProvenanceState() {
			return e.runCohortOperation(() => {
				let t = e.provenance.getCurrentIndex();
				return e.provenance.activateInitialState(), e.provenance.getCurrentIndex() !== t;
			});
		}
	};
}
async function _A(e, t, n) {
	let r;
	try {
		r = e.getAttributeInfo(t);
	} catch (e) {
		if (e instanceof _v) return;
		throw e;
	}
	if (r) return r.ensureAvailability && await r.ensureAvailability({}), n ? {
		...r,
		title: n,
		emphasizedName: n
	} : r;
}
function vA(e) {
	let t = e.specifier;
	return e.type === "VALUE_AT_LOCUS" && typeof t == "object" && !!t && "interval" in t && ep(t.interval);
}
//#endregion
//#region ../app/src/app.js
var yA = class {
	#e;
	#t = /* @__PURE__ */ new Set();
	#n = !1;
	#r;
	#i;
	#a = /* @__PURE__ */ new Set();
	#o;
	#s = pn(() => {
		!this.#n && !this.store.getState().lifecycle.cohortTransitioning && this._updateStateToUrl();
	}, 500, !1);
	#c = [];
	views;
	datumSearch;
	constructor(e, t, n = {}) {
		this.rootSpec = t, this.#o = t, this.options = {
			embedMode: "standalone",
			...n,
			inputBindingContainer: "none"
		}, this.ui = new hA(), this.#m(), this.#y(e), this.#h();
		let r = document.createComment("GenomeSpy App");
		this.appContainer.appendChild(r);
		let i = Ge(M`<div class="genome-spy-app">
                <genome-spy-toolbar .app=${this}></genome-spy-toolbar>
                <div class="genome-spy-workspace">
                    <div class="genome-spy-container"></div>
                    ${this.isEmbedded() ? A : M`<div
                                  class="genome-spy-side-panel-host"
                              ></div>`}
                </div>
            </div>`, this.appContainer, { renderBefore: r });
		this.#x(() => i.setConnected(!1)), this.isEmbedded() || this.ui.attachAppShell(this.appContainer.querySelector(".genome-spy-app")), this.appContainer.querySelector(".genome-spy-app").addEventListener("query-dependency", (e) => {
			e.detail.name == "app" && (e.detail.setter(this), e.stopPropagation());
		}), this.genomeSpy = new Fe(this.appContainer.getElementsByClassName("genome-spy-container")[0], this.rootSpec, {
			...this.options,
			tooltipHandlers: {
				...this.options.tooltipHandlers,
				[Qx]: $x(this.options.tooltipHandlers?.default)
			}
		}), this.debug = {
			getViewRoot: () => this.genomeSpy?.viewRoot,
			getModules: () => this.getDebugModules()
		}, this.genomeSpy.viewFactory.addViewType(yx, ((e, t, n, r, i) => this.#l(e, t, n, r, i))), this.viewVisibility = new qO(this.store);
		let a = this.genomeSpy.viewVisibilityPredicate;
		this.genomeSpy.viewVisibilityPredicate = (e) => this.viewVisibility.getEffectiveOverride(e) ?? a(e);
	}
	runCohortOperation(e) {
		if (this.#n) throw Error("App has been finalized.");
		if (this.store.getState().lifecycle.cohortTransitioning) throw Error("The cohort is changing. Wait for the view mutation to finish.");
		let t = e(), n = Promise.resolve(t);
		return this.#a.add(n), n.then(() => this.#a.delete(n), () => this.#a.delete(n)), t;
	}
	#l(e, t, n, r, i) {
		if (this.#n) throw Error("App has been finalized.");
		if (this.#r || this.#i) throw Error("GenomeSpy App supports only one SampleView. Remove the current cohort first.");
		let a = new QC(e, t, n, r, i, this.provenance, this.intentExecutor, DO(this));
		return this.#i = a, a.runCohortOperation = (e) => {
			if (a.disposed) throw Error("SampleView has been disposed.");
			return this.runCohortOperation(e);
		}, a.onMetadataViewsChanged = (e) => {
			this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot, e);
		}, a.registerDisposer(() => {
			this.#i === a && (this.#i = void 0), this.#r === a && (this.#r = void 0);
		}), a;
	}
	async #u(e, t) {
		if (this.store.getState().lifecycle.cohortTransitioning) return this.#d(e, t);
		if (this.#n) throw Error("App has been finalized.");
		this.store.dispatch(XO.actions.setCohortTransitioning(!0));
		try {
			if (await Promise.allSettled(this.#a), await this.getSampleView()?.metadataView?.whenMetadataSettled(), this.#n) throw Error("App has been finalized.");
			return this.paramProvenanceBridge?.flushPendingChanges(), this.paramProvenanceBridge?.dispose(), await this.#d(e, t);
		} finally {
			try {
				if (!this.#n) try {
					await this.#f();
				} finally {
					this.#p(), this.#v(), this.store.dispatch(XO.actions.hierarchyChanged());
				}
			} finally {
				this.#n || this.store.dispatch(XO.actions.setCohortTransitioning(!1)), !this.#n && !this.isEmbedded() && this._updateStateToUrl();
			}
		}
	}
	async #d(e, t) {
		let n = this.#r ?? this.#i, r = t?.getDescendants() ?? [], i = n && r.includes(n), a = new Set(i ? r : []), o = this.store.getState().provenance.present.paramProvenance.entries, c = [], l = Object.fromEntries(Object.entries(o).filter(([, e]) => {
			let t = Gt(this.genomeSpy.viewRoot, e.selector), n = e.origin ?? ("origin" in e.value ? e.value.origin : void 0), r = n && a.has(Qt(this.genomeSpy.viewRoot, n.view));
			return t && !a.has(t.view) && r && c.push(t), !a.has(t?.view) && !r;
		}));
		try {
			return await e();
		} finally {
			if (this.#n || this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot), !this.getSampleView() && (i || this.store.getState().provenance.present[Vp.name].sampleData)) {
				for (let { view: e, param: t } of c) e.paramRuntime.setValue(t.name, s(t, e.paramRuntime), { animate: !1 });
				this.store.dispatch($O(l)), i && await this.#g(null);
			}
		}
	}
	async #f() {
		let e = this.getSampleView();
		if (e && e !== this.#r) {
			this.#r = e, this.#i = void 0;
			try {
				await e.ensureSampleIdentity();
			} catch (t) {
				let n = e.layoutParent;
				throw n instanceof gt && (await n.removeChildAt(n.children.indexOf(e)), this.store.dispatch($O(this.store.getState().provenance.present.paramProvenance.entries))), t;
			}
			try {
				await sk(e, this.intentPipeline);
			} catch (e) {
				if (this.#n) return;
				console.error(e), I("Could not load initial metadata sources: " + String(e), {
					title: "Metadata source warning",
					type: "warning"
				});
			}
			!this.#n && !e.disposed && await e.metadataView?.whenMetadataSettled();
		}
	}
	#p() {
		this.paramProvenanceBridge?.dispose(), this.paramProvenanceBridge = new Mk({
			root: this.genomeSpy.viewRoot,
			store: this.store,
			intentExecutor: this.intentExecutor
		});
	}
	getAgentApi() {
		return this.#e ||= Promise.resolve().then(() => gA(this)), this.#e;
	}
	async getDebugModules() {
		return import("./debug-BXyYdJBB.js");
	}
	#m() {
		this.store = ek(), this.intentExecutor = new YO(this.store), this.provenance = new KO(this.store), this.intentPipeline = new tk({
			store: this.store,
			provenance: this.provenance,
			intentExecutor: this.intentExecutor
		}), ex(this.store, HC.name);
	}
	#h() {
		this.localBookmarkDatabase = this.isEmbedded() ? void 0 : typeof this.#o.specId == "string" ? new Ow(this.#o.specId) : void 0, this.globalBookmarkDatabase = void 0;
	}
	get bookmarkBaseUrl() {
		return this.#o.baseUrl ?? "";
	}
	async setPersistenceContext(e) {
		let t = e?.remoteBookmarks?.url;
		if (t && !e.baseUrl && !URL.canParse(t)) throw Error("Relative remote bookmark URLs require a persistence baseUrl.");
		await this.views.transaction(async () => {
			await this.#g(e), await this.#E(this.#_());
		});
	}
	async #g(e) {
		this.#s.cancel(), await this.localBookmarkDatabase?.close(), this.#o = {
			specId: e?.specId,
			baseUrl: e?.baseUrl ?? "",
			bookmarks: e?.remoteBookmarks ? { remote: e.remoteBookmarks } : void 0
		}, this.#h();
	}
	#_() {
		let e = this.#o.bookmarks?.remote;
		return this.isEmbedded() || !e ? Promise.resolve([]) : kt({ baseURL: this.bookmarkBaseUrl }).load(e.url).then((e) => JSON.parse(e));
	}
	#v() {
		for (let e of this.#c) e();
		if (this.#c.length = 0, !this.isEmbedded()) for (let e of this.genomeSpy.getNamedScaleResolutions().values()) e.isZoomable() && wO(e) && (e.addEventListener("domain", this.#s), this.#c.push(() => e.removeEventListener("domain", this.#s)));
	}
	#y(e) {
		this.appContainer = e, this.isFullPage() ? (this.appContainer.style.margin = "0", this.appContainer.style.padding = "0", this.appContainer.style.overflow = "hidden", xA(An)) : this.appContainer.style.position = "relative";
	}
	#b() {
		let e = this.genomeSpy.viewRoot;
		if (!e) return;
		let t = tA(e);
		if (!t.length) return;
		let n = t.map((e) => M`<li>${e.message}</li>`);
		I(M`<p>
                    The visualization loaded, but the view specification has
                    addressing problems. View visibility toggles, bookmarks, and
                    parameter bindings may be disabled or behave incorrectly
                    until these issues are fixed.
                </p>
                <ul>
                    ${n}
                </ul>`, {
			title: "View specification warnings",
			type: "warning"
		});
	}
	toggleFullScreen() {
		document.fullscreenElement ? document.exitFullscreen && document.exitFullscreen() : this.appContainer.requestFullscreen();
	}
	isFullPage() {
		return this.appContainer == document.body;
	}
	isEmbedded() {
		return this.options.embedMode === "embedded";
	}
	finalize() {
		if (!this.#n) {
			this.#n = !0, this.paramProvenanceBridge?.dispose(), this.#s.cancel();
			for (let e of this.#c) e();
			this.#c.length = 0, this.localBookmarkDatabase?.close().catch((e) => console.error(e));
			for (let e of Array.from(this.#t).reverse()) e();
			this.#t.clear(), this.ui.dispose();
		}
	}
	#x(e) {
		this.#t.add(e);
	}
	async launch() {
		let e = this.#_(), t = this.isEmbedded() ? void 0 : await this.#S(e);
		if (this.genomeSpy.initializeViewVisibility = () => {
			this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot), t ? this.viewVisibility.restoreChoices(t.viewSettings) : this.options.initialVisibilityOverrides?.length && this.viewVisibility.seedChoices(this.options.initialVisibilityOverrides);
		}, !await this.genomeSpy.launch()) return !1;
		this.views = ot(this.genomeSpy, () => !this.#n, this.#u.bind(this), this.viewVisibility), this.datumSearch = Pr(this.views), this.#b();
		let n = this.genomeSpy.viewRoot;
		if (!n) throw Error("No view root after launch");
		if (this.#p(), n.registerDisposer(() => {
			this.paramProvenanceBridge.dispose();
		}), this.provenance.addActionInfoSource((e) => Fk(e, n)), uA({
			viewRoot: n,
			shortcuts: dA({
				provenance: this.provenance,
				focusSearchField: () => {
					let e = this.appContainer.querySelector("genome-spy-search-field");
					return e ? "focusInput" in e && typeof e.focusInput == "function" && (e.focusInput(), !0) : !1;
				}
			})
		}), n.registerDisposer(cA({
			viewRoot: n,
			intentExecutor: { dispatch: (e) => this.runCohortOperation(() => this.intentExecutor.dispatch(e)) }
		})), this.options.renderer === "webgpu" && this.#x(this.genomeSpy.subscribeNativeEvent("contextmenu", ({ sourceEvent: e }) => e.preventDefault())), await this.#f(), this.appContainer.querySelector("canvas").setAttribute("tabindex", "-1"), this.#x(hv(this.store, (e) => e.viewSettings?.visibilities, () => n.context.requestVisibilityRefresh())), this.#x(fk({
			store: this.store,
			intentPipeline: this.intentPipeline,
			provenance: this.provenance
		})), !this.isEmbedded()) {
			try {
				await this.#E(e);
			} catch (e) {
				throw Error(`Cannot load remote bookmarks: ${e}`, { cause: e });
			}
			try {
				await this._restoreStateFromUrlOrBookmark();
			} catch (e) {
				I(e.toString());
			}
			let t = () => this._restoreStateFromUrl().catch((e) => I(e.toString()));
			window.addEventListener("hashchange", t, !1), this.#x(() => window.removeEventListener("hashchange", t, !1)), this.#x(this.store.subscribe(this.#s)), this.#v();
		}
		let r = Nt(this.genomeSpy.spec.description ?? []);
		return this.isFullPage() && r.length > 0 && (document.title = "GenomeSpy - " + r), this.store.dispatch(XO.actions.setInitialized()), !0;
	}
	async #S(e) {
		let t = window.location.hash;
		if (t) try {
			return await this.#w(t, e);
		} catch {}
	}
	async _restoreStateFromUrlOrBookmark() {
		let e = this.#o.bookmarks?.remote, t = this.globalBookmarkDatabase;
		if (!await this._restoreStateFromUrl() && e && t) {
			let n = e.initialBookmark ?? (e.tour && (await t.getNames())[0]);
			if (n) {
				let r = await t.get(n);
				if (!r) throw Error(`No such bookmark: ${n}`);
				e.tour ? await MO(r, this, {
					mode: "tour",
					database: t,
					afterTourBookmark: e.afterTourBookmark
				}) : await kO(r, this);
			}
		}
	}
	_updateStateToUrl() {
		let e = {
			actions: [],
			scaleDomains: {}
		}, t = this.provenance.getBookmarkableActionHistory();
		t?.length && (e.actions = t), e.scaleDomains = TO(this.genomeSpy, (e) => e.isZoomed());
		let n = this.store.getState().viewSettings, r = this.genomeSpy.viewRoot;
		if (r) {
			let t = AS(r, n);
			t && (e.viewSettings = t);
		}
		let i = e.actions.length || Object.keys(e.scaleDomains).length || e.viewSettings ? f_(e) : "";
		window.history.replaceState(void 0, document.title, window.location.pathname + window.location.search + i);
	}
	async _restoreStateFromUrl() {
		return this.runCohortOperation(() => this.#C());
	}
	async #C() {
		let e = window.location.hash;
		if (e && e.length > 0) try {
			let t = await this.#T(e);
			if (!t) return !1;
			let { entry: n, mode: r, database: i, afterTourBookmark: a } = t;
			return await MO(n, this, {
				mode: r,
				database: i,
				afterTourBookmark: a
			}), !0;
		} catch (e) {
			console.error(e), I(M`<p>Cannot restore the state:</p>
                        <p>${e}</p>`);
		}
		return !1;
	}
	async #w(e, t) {
		if (e.startsWith("#bookmark:")) {
			if (!this.#o.bookmarks?.remote) return;
			let n = this.globalBookmarkDatabase ?? (t ? await this.#E(t) : void 0);
			if (!n) return;
			let r = e.match(/^#bookmark:(.+)$/)?.[1];
			if (!r) return;
			let i = (await n.getNames()).find((e) => e.replaceAll(" ", "-") == r);
			if (!i) throw Error(`No such bookmark: ${r}`);
			let a = await n.get(i);
			if (!a) throw Error(`No such bookmark: ${i}`);
			return a;
		}
		let n = p_(e);
		return n && typeof n == "object" && !Array.isArray(n) ? n : void 0;
	}
	async #T(e) {
		let t = await this.#w(e);
		if (t) {
			if (e.startsWith("#bookmark:")) {
				let e = this.#o.bookmarks?.remote;
				return {
					entry: t,
					mode: "tour",
					database: this.globalBookmarkDatabase,
					afterTourBookmark: e?.afterTourBookmark
				};
			}
			return {
				entry: t,
				mode: "shared",
				database: this.localBookmarkDatabase
			};
		}
	}
	async #E(e) {
		let t = await e;
		if (t.length) return this.globalBookmarkDatabase ||= new JO(t, { baseUrl: bA(this.#o) }), this.globalBookmarkDatabase;
	}
	getSampleView() {
		if (!this.genomeSpy?.viewRoot) return;
		let e;
		return this.genomeSpy.viewRoot.visit((t) => {
			if (t instanceof QC) return e = t, an;
		}), e;
	}
};
function bA(e) {
	let t = e.bookmarks?.remote;
	if (t) return un(fn(e.baseUrl, t.url));
}
function xA(e) {
	let t = document.querySelector("head"), n = document.createElement("link");
	n.setAttribute("rel", "shortcut icon"), n.setAttribute("href", e), t.appendChild(n);
}
//#endregion
//#region ../app/src/index.js
async function SA(e, t, n = {}) {
	let r = !0, i = () => r, a;
	if (Nr(e)) {
		if (a = document.querySelector(e), !a) throw Error(`No such element: ${e}`);
	} else if (e instanceof HTMLElement) a = e;
	else throw Error(`Invalid element: ${e}`);
	let o, s, c = [], l = He(a, n);
	try {
		let e = Dr(t) ? t : await ht(t);
		e.baseUrl ??= "", e.padding ??= 10;
		let { plugins: r = [], ...i } = {
			powerPreference: "high-performance",
			...n,
			onError: l.onError
		};
		s = new yA(a, e, i), o = s.genomeSpy;
		for (let e of r) {
			let t = await e.install(s);
			typeof t == "function" && c.push(t);
		}
		CA(o, i), l.complete(await s.launch());
	} catch (e) {
		l.fail(e, a, [
			...c.toReversed(),
			() => s?.finalize(),
			() => o?.destroy(),
			() => a.replaceChildren()
		]);
	}
	return {
		...We({
			genomeSpy: o,
			isActive: i,
			debug: s.debug,
			views: s.views,
			finalize() {
				r = !1;
				let e = c;
				c = [];
				for (let t = e.length - 1; t >= 0; --t) e[t]();
				s?.finalize(), o?.destroy(), o = void 0, a.replaceChildren();
			}
		}),
		setPersistenceContext: (e) => s.setPersistenceContext(e)
	};
}
function CA(e, t) {
	t.namedDataProvider && e.registerNamedDataProvider(t.namedDataProvider);
}
//#endregion
//#region ../app/dist/style.css?inline
var wA = ":root,:host{--fa-font-solid:normal 900 1em/1 \"Font Awesome 6 Free\";--fa-font-regular:normal 400 1em/1 \"Font Awesome 6 Free\";--fa-font-light:normal 300 1em/1 \"Font Awesome 6 Pro\";--fa-font-thin:normal 100 1em/1 \"Font Awesome 6 Pro\";--fa-font-duotone:normal 900 1em/1 \"Font Awesome 6 Duotone\";--fa-font-duotone-regular:normal 400 1em/1 \"Font Awesome 6 Duotone\";--fa-font-duotone-light:normal 300 1em/1 \"Font Awesome 6 Duotone\";--fa-font-duotone-thin:normal 100 1em/1 \"Font Awesome 6 Duotone\";--fa-font-brands:normal 400 1em/1 \"Font Awesome 6 Brands\";--fa-font-sharp-solid:normal 900 1em/1 \"Font Awesome 6 Sharp\";--fa-font-sharp-regular:normal 400 1em/1 \"Font Awesome 6 Sharp\";--fa-font-sharp-light:normal 300 1em/1 \"Font Awesome 6 Sharp\";--fa-font-sharp-thin:normal 100 1em/1 \"Font Awesome 6 Sharp\";--fa-font-sharp-duotone-solid:normal 900 1em/1 \"Font Awesome 6 Sharp Duotone\";--fa-font-sharp-duotone-regular:normal 400 1em/1 \"Font Awesome 6 Sharp Duotone\";--fa-font-sharp-duotone-light:normal 300 1em/1 \"Font Awesome 6 Sharp Duotone\";--fa-font-sharp-duotone-thin:normal 100 1em/1 \"Font Awesome 6 Sharp Duotone\"}svg.svg-inline--fa:not(:root),svg.svg-inline--fa:not(:host){box-sizing:content-box;overflow:visible}.svg-inline--fa{display:var(--fa-display,inline-block);vertical-align:-.125em;height:1em;overflow:visible}.svg-inline--fa.fa-2xs{vertical-align:.1em}.svg-inline--fa.fa-xs{vertical-align:0}.svg-inline--fa.fa-sm{vertical-align:-.07143em}.svg-inline--fa.fa-lg{vertical-align:-.2em}.svg-inline--fa.fa-xl{vertical-align:-.25em}.svg-inline--fa.fa-2xl{vertical-align:-.3125em}.svg-inline--fa.fa-pull-left{margin-right:var(--fa-pull-margin,.3em);width:auto}.svg-inline--fa.fa-pull-right{margin-left:var(--fa-pull-margin,.3em);width:auto}.svg-inline--fa.fa-li{width:var(--fa-li-width,2em);top:.25em}.svg-inline--fa.fa-fw{width:var(--fa-fw-width,1.25em)}.fa-layers svg.svg-inline--fa{margin:auto;position:absolute;inset:0}.fa-layers-counter,.fa-layers-text{text-align:center;display:inline-block;position:absolute}.fa-layers{text-align:center;vertical-align:-.125em;width:1em;height:1em;display:inline-block;position:relative}.fa-layers svg.svg-inline--fa{transform-origin:50%}.fa-layers-text{transform-origin:50%;top:50%;left:50%;transform:translate(-50%,-50%)}.fa-layers-counter{background-color:var(--fa-counter-background-color,#ff253a);border-radius:var(--fa-counter-border-radius,1em);box-sizing:border-box;color:var(--fa-inverse,#fff);line-height:var(--fa-counter-line-height,1);max-width:var(--fa-counter-max-width,5em);min-width:var(--fa-counter-min-width,1.5em);padding:var(--fa-counter-padding,.25em .5em);right:var(--fa-right,0);text-overflow:ellipsis;top:var(--fa-top,0);transform:scale(var(--fa-counter-scale,.25));transform-origin:100% 0;overflow:hidden}.fa-layers-bottom-right{bottom:var(--fa-bottom,0);right:var(--fa-right,0);transform:scale(var(--fa-layers-scale,.25));transform-origin:100% 100%;top:auto}.fa-layers-bottom-left{bottom:var(--fa-bottom,0);left:var(--fa-left,0);transform:scale(var(--fa-layers-scale,.25));transform-origin:0 100%;top:auto;right:auto}.fa-layers-top-right{top:var(--fa-top,0);right:var(--fa-right,0);transform:scale(var(--fa-layers-scale,.25));transform-origin:100% 0}.fa-layers-top-left{left:var(--fa-left,0);right:auto;top:var(--fa-top,0);transform:scale(var(--fa-layers-scale,.25));transform-origin:0 0}.fa-1x{font-size:1em}.fa-2x{font-size:2em}.fa-3x{font-size:3em}.fa-4x{font-size:4em}.fa-5x{font-size:5em}.fa-6x{font-size:6em}.fa-7x{font-size:7em}.fa-8x{font-size:8em}.fa-9x{font-size:9em}.fa-10x{font-size:10em}.fa-2xs{vertical-align:.225em;font-size:.625em;line-height:.1em}.fa-xs{vertical-align:.125em;font-size:.75em;line-height:.08333em}.fa-sm{vertical-align:.05357em;font-size:.875em;line-height:.07143em}.fa-lg{vertical-align:-.075em;font-size:1.25em;line-height:.05em}.fa-xl{vertical-align:-.125em;font-size:1.5em;line-height:.04167em}.fa-2xl{vertical-align:-.1875em;font-size:2em;line-height:.03125em}.fa-fw{text-align:center;width:1.25em}.fa-ul{margin-left:var(--fa-li-margin,2.5em);padding-left:0;list-style-type:none}.fa-ul>li{position:relative}.fa-li{left:calc(-1 * var(--fa-li-width,2em));text-align:center;width:var(--fa-li-width,2em);line-height:inherit;position:absolute}.fa-border{border-color:var(--fa-border-color,#eee);border-radius:var(--fa-border-radius,.1em);border-style:var(--fa-border-style,solid);border-width:var(--fa-border-width,.08em);padding:var(--fa-border-padding,.2em .25em .15em)}.fa-pull-left{float:left;margin-right:var(--fa-pull-margin,.3em)}.fa-pull-right{float:right;margin-left:var(--fa-pull-margin,.3em)}.fa-beat{animation-name:fa-beat;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,ease-in-out)}.fa-bounce{animation-name:fa-bounce;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,cubic-bezier(.28, .84, .42, 1))}.fa-fade{animation-name:fa-fade;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,cubic-bezier(.4, 0, .6, 1))}.fa-beat-fade{animation-name:fa-beat-fade;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,cubic-bezier(.4, 0, .6, 1))}.fa-flip{animation-name:fa-flip;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,ease-in-out)}.fa-shake{animation-name:fa-shake;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,linear)}.fa-spin{animation-name:fa-spin;animation-delay:var(--fa-animation-delay,0s);animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,2s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,linear)}.fa-spin-reverse{--fa-animation-direction:reverse}.fa-pulse,.fa-spin-pulse{animation-name:fa-spin;animation-direction:var(--fa-animation-direction,normal);animation-duration:var(--fa-animation-duration,1s);animation-iteration-count:var(--fa-animation-iteration-count,infinite);animation-timing-function:var(--fa-animation-timing,steps(8))}@media (prefers-reduced-motion:reduce){.fa-beat,.fa-bounce,.fa-fade,.fa-beat-fade,.fa-flip,.fa-pulse,.fa-shake,.fa-spin,.fa-spin-pulse{transition-duration:0s;transition-delay:0s;animation-duration:1ms;animation-iteration-count:1;animation-delay:-1ms}}@keyframes fa-beat{0%,90%{transform:scale(1)}45%{transform:scale(var(--fa-beat-scale,1.25))}}@keyframes fa-bounce{0%{transform:scale(1)translateY(0)}10%{transform:scale(var(--fa-bounce-start-scale-x,1.1), var(--fa-bounce-start-scale-y,.9)) translateY(0)}30%{transform:scale(var(--fa-bounce-jump-scale-x,.9), var(--fa-bounce-jump-scale-y,1.1)) translateY(var(--fa-bounce-height,-.5em))}50%{transform:scale(var(--fa-bounce-land-scale-x,1.05), var(--fa-bounce-land-scale-y,.95)) translateY(0)}57%{transform:scale(1, 1) translateY(var(--fa-bounce-rebound,-.125em))}64%{transform:scale(1)translateY(0)}to{transform:scale(1)translateY(0)}}@keyframes fa-fade{50%{opacity:var(--fa-fade-opacity,.4)}}@keyframes fa-beat-fade{0%,to{opacity:var(--fa-beat-fade-opacity,.4);transform:scale(1)}50%{opacity:1;transform:scale(var(--fa-beat-fade-scale,1.125))}}@keyframes fa-flip{50%{transform:rotate3d(var(--fa-flip-x,0), var(--fa-flip-y,1), var(--fa-flip-z,0), var(--fa-flip-angle,-180deg))}}@keyframes fa-shake{0%{transform:rotate(-15deg)}4%{transform:rotate(15deg)}8%,24%{transform:rotate(-18deg)}12%,28%{transform:rotate(18deg)}16%{transform:rotate(-22deg)}20%{transform:rotate(22deg)}32%{transform:rotate(-12deg)}36%{transform:rotate(12deg)}40%,to{transform:rotate(0)}}@keyframes fa-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.fa-rotate-90{transform:rotate(90deg)}.fa-rotate-180{transform:rotate(180deg)}.fa-rotate-270{transform:rotate(270deg)}.fa-flip-horizontal{transform:scaleX(-1)}.fa-flip-vertical{transform:scaleY(-1)}.fa-flip-both,.fa-flip-horizontal.fa-flip-vertical{transform:scale(-1)}.fa-rotate-by{transform:rotate(var(--fa-rotate-angle,0))}.fa-stack{vertical-align:middle;width:2.5em;height:2em;display:inline-block;position:relative}.fa-stack-1x,.fa-stack-2x{z-index:var(--fa-stack-z-index,auto);margin:auto;position:absolute;inset:0}.svg-inline--fa.fa-stack-1x{width:1.25em;height:1em}.svg-inline--fa.fa-stack-2x{width:2.5em;height:2em}.fa-inverse{color:var(--fa-inverse,#fff)}.sr-only,.fa-sr-only,.sr-only-focusable:not(:focus),.fa-sr-only-focusable:not(:focus){clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.svg-inline--fa .fa-primary{fill:var(--fa-primary-color,currentColor);opacity:var(--fa-primary-opacity,1)}.svg-inline--fa .fa-secondary{fill:var(--fa-secondary-color,currentColor);opacity:var(--fa-secondary-opacity,.4)}.svg-inline--fa.fa-swap-opacity .fa-primary{opacity:var(--fa-secondary-opacity,.4)}.svg-inline--fa.fa-swap-opacity .fa-secondary{opacity:var(--fa-primary-opacity,1)}.svg-inline--fa mask .fa-primary,.svg-inline--fa mask .fa-secondary{fill:#000}:root{--gs-font-family:system-ui, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\";--gs-font-size:14px;--gs-basic-spacing:10px}.gs-input-binding{grid-template-columns:max-content max-content;justify-items:start;gap:.3em 1em;display:grid}.gs-input-binding>select,.gs-input-binding>input:not([type=checkbox]){width:100%}.gs-input-binding input[type=range]+span{font-variant-numeric:tabular-nums;min-width:2.2em;margin-left:.3em;display:inline-block}.gs-input-binding input[type=range],.gs-input-binding input[type=radio]{vertical-align:text-bottom}.gs-input-binding .radio-group{align-items:center;display:flex}.gs-input-binding .description{color:#777;grid-column:1/-1;max-width:26em;margin-top:-.5em;font-size:90%}.gs-input-bindings{flex-basis:content;padding:10px;font-size:14px}.gs-context-menu .gs-input-binding{margin:0 15px;line-height:normal}.gs-context-menu .gs-input-binding .description{margin-bottom:.2em}label.checkbox{align-items:center;display:flex}label.checkbox input[type=checkbox]{flex:none;margin-right:.5em}.genome-spy-app,.gs-app-theme{--gs-button-background:linear-gradient(to bottom, #fff, #e6e6e6);--gs-button-hover-background:linear-gradient(to bottom, #f8f8f8, #d8d8d8);--gs-button-selected-background:linear-gradient(to bottom, #f0f0f0, #d8d8d8);--gs-button-shadow:inset 0 1px 0 #fff3, 0 1px 2px #0000000d;--gs-button-selected-shadow:inset 0 2px 3px #0000004d;--gs-app-accent:var(--gs-theme-primary,#6c82ab);--gs-primary-button-background:linear-gradient(to bottom, oklch(from var(--gs-app-accent) calc(l + .07) c h), oklch(from var(--gs-app-accent) calc(l - .07) c h));--gs-primary-button-hover-background:linear-gradient(to bottom, oklch(from var(--gs-app-accent) calc(l + .1) c h), oklch(from var(--gs-app-accent) calc(l - .04) c h))}.gs-app-dialogs{display:contents}:root{--gs-theme-primary:#6c82ab;--gs-theme-on-primary:#fff}.genome-spy-app{--lightningcss-light:initial;--lightningcss-dark: ;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;flex-direction:column;display:flex;position:absolute;inset:0}body>.genome-spy-app{background-color:#fff}.genome-spy-app{font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol;font-size:14px}.genome-spy-app .genome-spy-workspace{flex:auto;grid-template-columns:minmax(0,1fr) auto;min-width:0;min-height:0;display:grid}.genome-spy-app .genome-spy-container{min-width:0;min-height:0;position:relative;overflow:hidden}.genome-spy-app .genome-spy-side-panel-host{border-left:1px solid var(--gs-dialog-stroke-color,#d0d0d0);min-height:0;display:none;overflow:hidden}.genome-spy-app .genome-spy-side-panel-host.is-open{opacity:1;transition:opacity .26s,transform .28s;display:block;transform:translate(0)}@starting-style{.genome-spy-app .genome-spy-side-panel-host.is-open{opacity:0;transform:translate(20px)}}@media (prefers-reduced-motion:reduce){.genome-spy-app .genome-spy-side-panel-host.is-open{transition:none}}.gs-toolbar,.gs-toolbar .btn-group{flex-direction:row;align-items:center;display:flex}.gs-toolbar{--gs-toolbar-bg:var(--gs-theme-primary);--gs-toolbar-fg:var(--gs-theme-on-primary);--gs-toolbar-bg-hi:oklch(from var(--gs-toolbar-bg) calc(l + .06) c h);--gs-toolbar-bg-lo:oklch(from var(--gs-toolbar-bg) calc(l - .06) c h);--gs-toolbar-bg-dim:oklch(from var(--gs-toolbar-bg) calc(l - .05) c h);z-index:1}.gs-toolbar:has(.provenance-dropdown>button[aria-expanded=true]){pointer-events:none}.gs-toolbar:has(.provenance-dropdown>button[aria-expanded=true]) genome-spy-provenance-buttons{z-index:101;pointer-events:auto;position:relative}.gs-toolbar{background-color:var(--gs-toolbar-bg);border-top:1px solid var(--gs-toolbar-bg-hi);border-bottom:1px solid var(--gs-toolbar-bg-lo);height:38px;box-shadow:0 0 3px #00000080}.gs-toolbar .spacer{flex-grow:1}.gs-toolbar .logo{display:block}.gs-toolbar .logo img{vertical-align:middle;width:34px}.gs-toolbar .vis-title,.gs-toolbar .version a{color:var(--gs-toolbar-fg);text-shadow:0 1px 2px #0003;font-weight:400}.gs-toolbar .version a{opacity:.5;font-size:80%;text-decoration:none}.gs-toolbar .version a:visited{color:var(--gs-toolbar-fg)}.gs-toolbar .search-input{background-color:var(--gs-toolbar-bg-dim);color:var(--gs-toolbar-fg);border:1px solid oklch(from var(--gs-toolbar-bg) calc(l - .1) c h);width:260px;box-shadow:0px 1px 3px #0000001a inset, 1px 1px 0px oklch(from var(--gs-toolbar-bg) calc(l + .04) c h);text-shadow:0 1px 2px #0000004d;outline:none;padding:3px 6px;font-size:1em;position:relative}.gs-toolbar .search-help{box-sizing:border-box;z-index:1000;visibility:hidden;background:#f6f6f6;border:none;padding:10px;font-size:90%;position:absolute;box-shadow:0 3px 14px #00000026}.gs-toolbar .search-help>:first-child{margin-top:0}.gs-toolbar .search-help>:last-child{margin-bottom:0}.gs-toolbar .search-help{opacity:0;transition:opacity .2s,transform .2s ease-in-out,visibility .2s;transform:translateY(13px)}.gs-toolbar .search-help p{margin-bottom:.5em}.gs-toolbar .search-help ul{margin-top:.5em;padding-left:2.5em}.gs-toolbar .search-help li{cursor:pointer}.gs-toolbar .search:focus-within .search-help{opacity:1;visibility:visible;transform:translateY(3px)}.gs-toolbar>*{padding-left:10px}.gs-toolbar>:last-child{margin-right:10px}.gs-toolbar .tool-btn{--gs-toolbar-btn-bg:oklch(from var(--gs-toolbar-bg) calc(l + .03) c h);background-color:var(--gs-toolbar-btn-bg);background-image:linear-gradient(to bottom, oklch(from var(--gs-toolbar-btn-bg) calc(l + .05) calc(c - .005) h), oklch(from var(--gs-toolbar-btn-bg) calc(l - .02) c h));color:var(--gs-toolbar-fg);border:1px solid;border-top-color:oklch(from var(--gs-toolbar-btn-bg) calc(l + .08) c h);border-left-color:oklch(from var(--gs-toolbar-btn-bg) calc(l + .03) c h);border-right-color:oklch(from var(--gs-toolbar-btn-bg) calc(l - .08) c h);border-bottom-color:oklch(from var(--gs-toolbar-btn-bg) calc(l - .12) c h);border-radius:2px;justify-content:center;align-items:center;width:30px;height:26px;margin-left:10px;padding:0;font-size:1.15em;transition:color .15s;display:flex;box-shadow:0 1px 1px #00000026}.gs-toolbar .tool-btn>svg{filter:drop-shadow(0 0 1px #0000004d)}.gs-toolbar .tool-btn:active>*{position:relative;top:1px}.gs-toolbar .tool-btn:disabled{color:oklch(from var(--gs-toolbar-fg) l c h/.5)}.gs-toolbar .tool-btn:hover:not(:disabled){background-image:linear-gradient(to bottom, oklch(from var(--gs-toolbar-btn-bg) calc(l + .07) c h), oklch(from var(--gs-toolbar-btn-bg) calc(l + .01) c h))}.gs-toolbar .tool-btn:hover:not(:disabled)>svg{filter:drop-shadow(0 0 3px #96c8ff)}.gs-toolbar .tool-btn:focus-visible{outline-offset:2px;outline:2px solid #fff}.gs-toolbar .btn-group .tool-btn,.gs-toolbar .bookmark-dropdown .tool-btn,.gs-toolbar .provenance-dropdown .tool-btn{margin-left:0}.gs-toolbar :is(.bookmark-dropdown,.provenance-dropdown)>button[aria-expanded=true]{background-image:linear-gradient(to bottom, oklch(from var(--gs-toolbar-bg) calc(l + .09) c h), oklch(from var(--gs-toolbar-bg) calc(l + .06) c h))}.gs-suppress-tooltip .genome-spy .gs-tooltip{display:none}.gs-menu,.gs-context-menu{padding:var(--gs-menu-padding,7px 0);background:var(--gs-menu-background,#f6f6f6);color:var(--gs-control-text,inherit);border:var(--gs-menu-border,0);border-radius:var(--gs-menu-radius,2px);z-index:100;max-height:calc(100vh - 60px);box-shadow:var(--gs-menu-shadow,0 3px 15px #00000036);cursor:default;line-height:22px;font-size:var(--gs-menu-font-size,13px);font-family:var(--gs-font-family,system-ui, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\");margin:0;overflow-y:auto}:is(.gs-menu,.gs-context-menu) svg.svg-inline--fa{vertical-align:-.125em;height:1em;display:inline-block}:is(.gs-menu,.gs-context-menu)>li+li,:is(.gs-menu,.gs-context-menu) .menu-group>ul>li+li,:is(.gs-menu,.gs-context-menu)>ul>li+li{margin-block-start:var(--gs-menu-item-gap,0)}:is(.gs-menu,.gs-context-menu) li{padding:0;list-style:none;display:block;position:relative}:is(.gs-menu,.gs-context-menu) li.active>:is(a:first-child,.submenu-item){background-color:var(--gs-selected-background,#e8e8e8)}:is(.gs-menu,.gs-context-menu) li>:is(a:first-child,label,.choice-item,.submenu-item):hover:not([aria-disabled=true]){background-color:var(--gs-hover-background,#e0e0e0)}:is(.gs-menu,.gs-context-menu) li>:is(.choice-item,.submenu-item):hover:not([aria-disabled=true]){color:var(--gs-menu-hover-text,inherit)}:is(.gs-menu,.gs-context-menu) li>:is(button,a)[role^=menuitem]{box-sizing:border-box;border-radius:var(--gs-menu-item-radius,0);width:100%;padding-block:var(--gs-menu-item-padding-block,0);color:inherit;font:inherit;line-height:inherit;text-align:left;cursor:default;background:0 0;border:0;text-decoration:none}:is(.gs-menu,.gs-context-menu) li>:is(button,a)[role^=menuitem][aria-disabled=true]{color:var(--gs-disabled-text,inherit)}:is(.gs-menu,.gs-context-menu) li>:is(button,a)[role^=menuitem]:focus-visible{outline:2px solid var(--gs-focus-color,#2459a6);outline-offset:-2px;background-color:var(--gs-selected-background,#e8e8e8)}:is(.gs-menu,.gs-context-menu) li .menu-item-icon svg{width:1em;margin-right:.2em}:is(.gs-menu,.gs-context-menu) li>span.disabled-item,:is(.gs-menu,.gs-context-menu) li>a:first-child:not([role=menuitem]),:is(.gs-menu,.gs-context-menu) li>a.disabled-item{display:block}:is(:is(.gs-menu,.gs-context-menu) li>span.disabled-item,:is(.gs-menu,.gs-context-menu) li>a:first-child:not([role=menuitem]),:is(.gs-menu,.gs-context-menu) li>a.disabled-item) svg:first-child,:is(.gs-menu,.gs-context-menu) li>.submenu-item svg:first-child{width:1em;margin-right:.2em}:is(.gs-menu,.gs-context-menu) .menu-item-row{padding-inline:var(--gs-menu-item-inset,0)}:is(.gs-menu,.gs-context-menu) .context{color:#666;font-size:.9em}:is(.gs-menu,.gs-context-menu) .context:before{content:\"(\"}:is(.gs-menu,.gs-context-menu) .context:after{content:\")\"}:is(.gs-menu,.gs-context-menu) .menu-divider{border-top:1px solid var(--gs-divider-color,#e0e0e0);margin:5px 0}:is(.gs-menu,.gs-context-menu) .menu-header,:is(.gs-menu,.gs-context-menu) li>:is(span.disabled-item,a:first-child,.submenu-item,label),:is(.gs-menu,.gs-context-menu) li>button[role^=menuitem]{padding-inline:var(--gs-menu-item-padding-inline,15px)}:is(.gs-menu,.gs-context-menu) .menu-header{color:var(--gs-muted-text,#666);font-size:12px}:is(.gs-menu,.gs-context-menu) .menu-group{border-block:1px solid var(--gs-divider-color,#e0e0e0);margin-block:5px;padding-block:4px}:is(.gs-menu,.gs-context-menu) .menu-group>.menu-header{margin-inline:var(--gs-menu-item-inset,0)}:is(.gs-menu,.gs-context-menu) .menu-group>ul{margin:0;padding:0}:is(.gs-menu,.gs-context-menu) .menu-item-leading{width:1em;margin-inline-end:.2em;display:inline-block}:is(.gs-menu,.gs-context-menu) .menu-item-leading>svg{width:1em}:is(.gs-menu,.gs-context-menu) .menu-check{color:var(--gs-focus-color,#2459a6)}:is(.gs-menu,.gs-context-menu) li>:is(div.submenu-item,.choice-item,button.submenu-item){justify-content:space-between;align-items:center;display:flex}:is(.gs-menu,.gs-context-menu) li>:is(div.submenu-item,.choice-item,button.submenu-item)>:first-child{flex-grow:1}:is(.gs-menu,.gs-context-menu) li>.submenu-item:after{content:\"\";border-top:.4em solid #0000;border-bottom:.4em solid #0000;border-left:.4em solid #000;width:0;height:0;margin-left:1em}:is(.gs-menu,.gs-context-menu) li .kbd-shortcut{color:#666;background-color:#ffffff80;border:1px solid #aaa;border-bottom-width:2px;border-radius:3px;margin-left:.5em;padding:3px;font-size:.9em;line-height:.7em}:is(.gs-menu,.gs-context-menu) li>span.disabled-item{color:var(--gs-disabled-text,#999)}:is(.gs-menu,.gs-context-menu) li>button.menu-ellipsis{top:var(--gs-menu-item-padding-block,0);background-color:var(--gs-hover-background,#e0e0e0);color:#707070;width:22px;height:22px;border-radius:3em;align-items:center;padding:0;display:flex;position:absolute;inset-inline-end:calc(7.5px + var(--gs-menu-item-inset,0px))}:is(.gs-menu,.gs-context-menu) li>button.menu-ellipsis svg{width:22px;margin:0}:is(.gs-menu,.gs-context-menu) li>button.menu-ellipsis:hover{background-color:color-mix(in srgb, var(--gs-hover-background,#e0e0e0) 70%, white)}:is(.gs-menu,.gs-context-menu) li:not(:hover,:focus-within) button.menu-ellipsis{opacity:0;pointer-events:none}:is(.gs-menu,.gs-context-menu) li>button[role=menuitem][aria-current=step]{background-color:var(--gs-selected-background,#e0e0e0);border-left:5px solid var(--gs-menu-current-border,silver);padding-left:max(0px, calc(var(--gs-menu-item-padding-inline,15px) - 5px))}.gs-context-menu-backdrop{z-index:var(--gs-menu-backdrop-z-index,100);position:fixed;inset:0}.gs-context-menu-popup-layer{z-index:var(--gs-menu-layer-z-index,102);pointer-events:none;position:fixed;inset:0}.gs-context-menu-popup-layer>.gs-context-menu{pointer-events:auto}.gs-context-menu{box-sizing:border-box;z-index:100;max-width:calc(100vw - 8px);position:fixed}.gs-controls-popup{min-width:14em}.gs-controls-popup>ul{margin:0;padding:0}.gs-controls-popup button{color:inherit;font:inherit;line-height:inherit;cursor:pointer;background:0 0;border:0}.gs-controls-popup button:disabled{color:var(--gs-disabled-text,#999);cursor:default}.gs-controls-popup button:focus-visible{outline:2px solid var(--gs-focus-color,#2459a6);outline-offset:-2px;background:var(--gs-selected-background,#e8e8e8)}.gs-controls-popup .control-submenu-row{align-items:center;display:flex}.gs-controls-popup .control-submenu-row:hover{background:var(--gs-hover-background,#e0e0e0)}.gs-controls-popup .control-submenu-row.active{background:var(--gs-selected-background,#e8e8e8)}.gs-controls-popup .control-submenu-row>label{flex:1}.gs-controls-popup .control-submenu-row>label:hover{background:0 0}.gs-controls-popup .control-submenu-row>.settings-submenu-button{justify-content:center;align-items:center;min-width:2.2em;min-height:22px;padding:0 .5em;display:flex}.gs-controls-popup .control-submenu-row>.settings-submenu-button:after{content:\"\";border-top:.4em solid #0000;border-bottom:.4em solid #0000;border-left:.4em solid}.gs-controls-popup .control-submenu-row>.settings-submenu-button:hover{background:0 0}.gs-controls-popup .choice-item,.gs-controls-popup .submenu-item{border-radius:var(--gs-menu-item-radius,0);width:100%;min-height:22px;padding-block:var(--gs-menu-item-padding-block,0);padding-inline:var(--gs-menu-item-padding-inline,15px);text-align:left}.gs-controls-popup li>button.choice-item{display:block}";
//#endregion
export { wA as appStyles, SA as embed, vr as t };
