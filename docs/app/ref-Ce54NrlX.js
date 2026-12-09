import { $ as e, $n as t, $t as n, At as r, B as i, Bn as a, Bt as o, C as s, D as c, Dt as l, E as u, En as d, F as f, Ft as p, G as m, Gt as h, H as g, Hn as _, Ht as v, I as y, J as b, Jn as x, Jt as S, Kn as C, Kt as w, L as T, Mt as E, On as D, Ot as O, P as k, Pn as A, Pt as ee, Q as te, Qn as j, Qt as ne, Rt as M, S as re, Sn as ie, St as ae, Tn as oe, Tt as se, U as ce, Un as N, Ut as le, V as ue, Vn as de, W as fe, Wn as P, Wt as pe, X as me, Xn as he, Xt as ge, Y as _e, Yn as ve, Yt as ye, _ as be, _n as xe, _t as Se, a as Ce, an as we, ar as Te, at as Ee, b as De, bn as Oe, bt as ke, c as Ae, cr as je, ct as Me, d as Ne, dn as Pe, dt as Fe, en as Ie, er as Le, et as Re, f as ze, fr as Be, ft as Ve, g as He, h as Ue, hr as We, ht as Ge, i as Ke, in as qe, ir as Je, it as Ye, jn as Xe, k as Ze, kn as Qe, kt as $e, l as et, ln as tt, lr as nt, lt as rt, m as it, mn as at, mr as ot, n as st, nn as ct, nr as lt, on as ut, or as dt, p as ft, pr as pt, pt as mt, q as F, qn as ht, qt as gt, r as _t, rn as vt, rr as yt, s as bt, sn as xt, sr as St, st as Ct, tn as wt, u as Tt, un as Et, ur as Dt, ut as Ot, v as kt, wn as At, xt as jt, y as Mt, yn as Nt, yt as Pt, z as Ft, zn as It, zt as Lt } from "./triangleProjection-DRTzMRoM.js";
import { H as Rt, K as zt, W as Bt, q as Vt } from "./defaultLocale-XlQSw-4m.js";
import { a as Ht, c as Ut, d as Wt, g as Gt, h as Kt, i as qt, l as Jt, m as Yt, n as Xt, o as Zt, r as Qt, s as $t, t as en, u as tn } from "./dataUtils-D---ZQJQ.js";
import { c as nn, n as rn, o as an, r as on, s as sn, t as cn } from "./scaleNull-C5_QU96o.js";
import { A as ln, B as I, D as un, E as dn, F as fn, I as pn, L as mn, M as hn, O as gn, P as _n, R as vn, T as yn, _ as bn, b as xn, c as Sn, g as Cn, h as wn, i as Tn, j as En, k as Dn, m as On, n as kn, s as L, u as An, v as jn, w as Mn, x as Nn, y as Pn, z as Fn } from "./rasterization-Bv7WFLhb.js";
import { C as In, D as Ln, E as Rn, O as zn, S as Bn, T as Vn, _ as Hn, b as Un, c as Wn, d as Gn, f as Kn, g as qn, i as Jn, m as Yn, n as Xn, o as Zn, p as Qn, r as $n, s as er, t as tr, u as nr, v as rr, w as ir, x as ar, y as or } from "./specError-7ouePmo_.js";
import { n as sr, t as cr } from "./deepEqual-BuNZZyLK.js";
import { A as lr, B as ur, C as dr, D as R, E as fr, F as pr, G as mr, H as hr, I as gr, J as _r, K as vr, L as yr, M as br, N as xr, O as Sr, P as Cr, R as wr, S as Tr, T as Er, U as Dr, V as Or, W as kr, Y as Ar, _ as jr, a as Mr, b as Nr, c as Pr, d as Fr, g as Ir, h as Lr, i as Rr, j as zr, k as Br, l as Vr, m as Hr, n as Ur, o as Wr, p as Gr, u as Kr, v as qr, x as Jr, y as Yr, z as Xr } from "./viewSelectors-D07A8CBT.js";
import { t as Zr } from "./dataSource-Dr6VyZh4.js";
import { a as Qr, c as z, d as $r, f as ei, i as ti, l as ni, o as ri, r as ii, t as ai } from "./clipOptions-w0Jcfkh9.js";
import { n as oi, r as si, t as ci } from "./url-DCO3vP2S.js";
import { t as li } from "./warning-CpIIpk8e.js";
import { t as ui } from "./debounce-FGbymg9y.js";
import { A as di, D as fi, E as pi, O as mi, S as hi, T as gi, _ as _i, a as B, b as vi, c as yi, d as bi, f as xi, g as Si, h as Ci, j as wi, k as Ti, l as Ei, m as Di, n as V, o as H, p as Oi, r as ki, s as Ai, u as ji, v as Mi, w as Ni, x as Pi, y as Fi } from "./block-rFpMRu5Y.js";
import { a as Ii, c as Li, d as Ri, f as zi, i as Bi, l as Vi, n as Hi, o as U, r as W, s as Ui, t as G, u as K } from "./fields-CZWOcu4E.js";
import { t as Wi } from "./fromRows-qBx2Yl68.js";
import { i as Gi, n as Ki, r as qi, t as Ji } from "./containerView-D9JH5JJv.js";
import { t as Yi } from "./contigNames-BdICKFi0.js";
//#region ../../node_modules/@lit/reactive-element/css-tag.js
var Xi = globalThis, Zi = Xi.ShadowRoot && (Xi.ShadyCSS === void 0 || Xi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Qi = Symbol(), $i = /* @__PURE__ */ new WeakMap(), ea = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== Qi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (Zi && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = $i.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && $i.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, ta = (e) => new ea(typeof e == "string" ? e : e + "", void 0, Qi), na = (e, ...t) => new ea(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, Qi), ra = (e, t) => {
	if (Zi) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = Xi.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, ia = Zi ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return ta(t);
})(e) : e, { is: aa, defineProperty: oa, getOwnPropertyDescriptor: sa, getOwnPropertyNames: ca, getOwnPropertySymbols: la, getPrototypeOf: ua } = Object, da = globalThis, fa = da.trustedTypes, pa = fa ? fa.emptyScript : "", ma = da.reactiveElementPolyfillSupport, ha = (e, t) => e, ga = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? pa : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, _a = (e, t) => !aa(e, t), va = {
	attribute: !0,
	type: String,
	converter: ga,
	reflect: !1,
	useDefault: !1,
	hasChanged: _a
};
Symbol.metadata ??= Symbol("metadata"), da.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var ya = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = va) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && oa(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = sa(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? va;
	}
	static _$Ei() {
		if (this.hasOwnProperty(ha("elementProperties"))) return;
		let e = ua(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(ha("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ha("properties"))) {
			let e = this.properties, t = [...ca(e), ...la(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(ia(e));
		} else e !== void 0 && t.push(ia(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return ra(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? ga : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ga : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? _a)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
ya.elementStyles = [], ya.shadowRootOptions = { mode: "open" }, ya[ha("elementProperties")] = /* @__PURE__ */ new Map(), ya[ha("finalized")] = /* @__PURE__ */ new Map(), ma?.({ ReactiveElement: ya }), (da.reactiveElementVersions ??= []).push("2.1.2");
//#endregion
//#region ../../node_modules/lit-html/lit-html.js
var ba = globalThis, xa = (e) => e, Sa = ba.trustedTypes, Ca = Sa ? Sa.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, wa = "$lit$", Ta = `lit$${Math.random().toFixed(9).slice(2)}$`, Ea = "?" + Ta, Da = `<${Ea}>`, Oa = document, ka = () => Oa.createComment(""), Aa = (e) => e === null || typeof e != "object" && typeof e != "function", ja = Array.isArray, Ma = (e) => ja(e) || typeof e?.[Symbol.iterator] == "function", Na = "[ 	\n\f\r]", Pa = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fa = /-->/g, Ia = />/g, La = RegExp(`>|${Na}(?:([^\\s"'>=/]+)(${Na}*=${Na}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), Ra = /'/g, za = /"/g, Ba = /^(?:script|style|textarea|title)$/i, Va = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), q = Va(1), Ha = Va(2), Ua = Symbol.for("lit-noChange"), J = Symbol.for("lit-nothing"), Wa = /* @__PURE__ */ new WeakMap(), Ga = Oa.createTreeWalker(Oa, 129);
function Ka(e, t) {
	if (!ja(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return Ca === void 0 ? t : Ca.createHTML(t);
}
var qa = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = Pa;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === Pa ? c[1] === "!--" ? o = Fa : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = La) : (Ba.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = La) : o = Ia : o === La ? c[0] === ">" ? (o = i ?? Pa, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? La : c[3] === "\"" ? za : Ra) : o === za || o === Ra ? o = La : o === Fa || o === Ia ? o = Pa : (o = La, i = void 0);
		let d = o === La && e[t + 1].startsWith("/>") ? " " : "";
		a += o === Pa ? n + Da : l >= 0 ? (r.push(s), n.slice(0, l) + wa + n.slice(l) + Ta + d) : n + Ta + (l === -2 ? t : d);
	}
	return [Ka(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Ja = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = qa(t, n);
		if (this.el = e.createElement(l, r), Ga.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = Ga.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(wa)) {
					let t = u[o++], n = i.getAttribute(e).split(Ta), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? $a : r[1] === "?" ? eo : r[1] === "@" ? to : Qa
					}), i.removeAttribute(e);
				} else e.startsWith(Ta) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Ba.test(i.tagName)) {
					let e = i.textContent.split(Ta), t = e.length - 1;
					if (t > 0) {
						i.textContent = Sa ? Sa.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ka()), Ga.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ka());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === Ea) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(Ta, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += Ta.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = Oa.createElement("template");
		return n.innerHTML = e, n;
	}
};
function Ya(e, t, n = e, r) {
	if (t === Ua) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = Aa(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Ya(e, i._$AS(e, t.values), i, r)), t;
}
var Xa = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? Oa).importNode(t, !0);
		Ga.currentNode = r;
		let i = Ga.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Za(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new no(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = Ga.nextNode(), a++);
		}
		return Ga.currentNode = Oa, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Za = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = J, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = Ya(this, e, t), Aa(e) ? e === J || e == null || e === "" ? (this._$AH !== J && this._$AR(), this._$AH = J) : e !== this._$AH && e !== Ua && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? Ma(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== J && Aa(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Oa.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ja.createElement(Ka(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Xa(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = Wa.get(e.strings);
		return t === void 0 && Wa.set(e.strings, t = new Ja(e)), t;
	}
	k(t) {
		ja(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(ka()), this.O(ka()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = xa(e).nextSibling;
			xa(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, Qa = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = J, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = J;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Ya(this, e, t, 0), a = !Aa(e) || e !== this._$AH && e !== Ua, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Ya(this, r[n + o], t, o), s === Ua && (s = this._$AH[o]), a ||= !Aa(s) || s !== this._$AH[o], s === J ? e = J : e !== J && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === J ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, $a = class extends Qa {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === J ? void 0 : e;
	}
}, eo = class extends Qa {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== J);
	}
}, to = class extends Qa {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Ya(this, e, t, 0) ?? J) === Ua) return;
		let n = this._$AH, r = e === J && n !== J || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== J && (n === J || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, no = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Ya(this, e);
	}
}, ro = {
	M: wa,
	P: Ta,
	A: Ea,
	C: 1,
	L: qa,
	R: Xa,
	D: Ma,
	V: Ya,
	I: Za,
	H: Qa,
	N: eo,
	U: to,
	B: $a,
	F: no
}, io = ba.litHtmlPolyfillSupport;
io?.(Ja, Za), (ba.litHtmlVersions ??= []).push("3.3.3");
var ao = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Za(t.insertBefore(ka(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, oo = globalThis, so = class extends ya {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ao(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return Ua;
	}
};
so._$litElement$ = !0, so.finalized = !0, oo.litElementHydrateSupport?.({ LitElement: so });
var co = oo.litElementPolyfillSupport;
co?.({ LitElement: so }), (oo.litElementVersions ??= []).push("4.2.2");
//#endregion
//#region ../../node_modules/d3-dsv/src/tsv.js
var lo = Gt("	");
lo.parse;
var uo = lo.parseRows;
lo.format, lo.formatBody, lo.formatRows, lo.formatRow, lo.formatValue;
//#endregion
//#region ../../node_modules/d3-array/src/count.js
function fo(e, t) {
	let n = 0;
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && ++n;
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (i = +i) >= i && ++n;
	}
	return n;
}
//#endregion
//#region ../../node_modules/d3-array/src/variance.js
function po(e, t) {
	let n = 0, r, i = 0, a = 0;
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (r = t - i, i += r / ++n, a += r * (t - i));
	else {
		let o = -1;
		for (let s of e) (s = t(s, ++o, e)) != null && (s = +s) >= s && (r = s - i, i += r / ++n, a += r * (s - i));
	}
	if (n > 1) return a / (n - 1);
}
//#endregion
//#region ../../node_modules/d3-array/src/extent.js
function mo(e, t) {
	let n, r;
	if (t === void 0) for (let t of e) t != null && (n === void 0 ? t >= t && (n = r = t) : (n > t && (n = t), r < t && (r = t)));
	else {
		let i = -1;
		for (let a of e) (a = t(a, ++i, e)) != null && (n === void 0 ? a >= a && (n = r = a) : (n > a && (n = a), r < a && (r = a)));
	}
	return [n, r];
}
//#endregion
//#region ../../node_modules/d3-array/src/mean.js
function ho(e, t) {
	let n = 0, r = 0;
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (++n, r += t);
	else {
		let i = -1;
		for (let a of e) (a = t(a, ++i, e)) != null && (a = +a) >= a && (++n, r += a);
	}
	if (n) return r / n;
}
//#endregion
//#region ../../node_modules/d3-array/src/median.js
function go(e, t) {
	return St(e, .5, t);
}
//#endregion
//#region ../../node_modules/d3-array/src/sum.js
function _o(e, t) {
	let n = 0;
	if (t === void 0) for (let t of e) (t = +t) && (n += t);
	else {
		let r = -1;
		for (let i of e) (i = +t(i, ++r, e)) && (n += i);
	}
	return n;
}
//#endregion
//#region ../core/src/data/formats/parquet.js
async function vo(e) {
	let { parquetReadObjects: t } = await import("./parquetRead-wN2J8TA3.js");
	return t(e instanceof Uint8Array ? yo(e) : e);
}
function yo(e) {
	if (e.buffer instanceof ArrayBuffer && e.byteOffset === 0 && e.byteLength === e.buffer.byteLength) return e.buffer;
	{
		let t = new Uint8Array(e.byteLength);
		return t.set(e), t.buffer;
	}
}
vo.responseType = "arrayBuffer", vo.readColumns = async (e, t, n) => {
	let { readParquetColumns: r } = await import("./parquetColumns-CtxUuwJ1.js");
	return r(e, t, n);
}, vo.readProjectedUrl = async (e) => {
	let { readProjectedParquetUrl: t } = await import("./parquetColumns-CtxUuwJ1.js");
	return t(e);
}, Wt("parquet", vo);
//#endregion
//#region ../core/src/data/formats/arrow.js
async function bo(e) {
	let { readArrow: t } = await import("./arrowRead-CD9-I3Aj.js");
	return t(e);
}
bo.responseType = "arrayBuffer", bo.readColumns = async (e) => {
	let { readArrowColumns: t } = await import("./arrowRead-CD9-I3Aj.js");
	return t(e);
}, Wt("arrow", bo);
//#endregion
//#region ../core/src/data/formats/bed.js
var xo = /^\s*$/, So = /^\s*(?:browser\b|track\b|#)/, Co;
async function wo() {
	return Co ??= import("./esm-CvpR1OcU.js").then((e) => e.default), Co;
}
async function To(e) {
	let t = new (await (wo()))(), n = !1, r = [], i = e.split(/\r?\n/);
	for (let e = 0; e < i.length; e++) {
		let a = i[e];
		if (a.length != 0) {
			if (!n) {
				if (xo.test(a) || So.test(a)) continue;
				n = !0;
			}
			try {
				let e = t.parseLine(a), n = e.itemRgb ?? e.field8;
				e.itemRgb = n === "." ? null : n ?? null, r.push(e);
			} catch (t) {
				throw Error(`Cannot parse BED line ${e + 1}: ${t.message}`, { cause: t });
			}
		}
	}
	return r;
}
Wt("bed", To);
//#endregion
//#region ../core/src/data/formats/bedpe.js
var Eo = /^\s*$/, Do = /^\s*(?:browser\b|track\b|#)/, Oo = [
	"chrom1",
	"start1",
	"end1",
	"chrom2",
	"start2",
	"end2",
	"name",
	"score",
	"strand1",
	"strand2"
], ko = Oo.slice(0, 6), Ao = (e) => e, jo = (e) => e == "." ? null : e, Mo = (e) => e == "+" ? 1 : e == "-" ? -1 : 0, No = (e) => {
	if (e == "." || e == "-1" || e == "") return null;
	let t = Number(e);
	return Number.isInteger(t) ? t : null;
}, Po = {
	chrom1: jo,
	chrom2: jo,
	name: jo,
	strand1: Mo,
	strand2: Mo,
	start1: No,
	end1: No,
	start2: No,
	end2: No,
	score: (e) => {
		if (e == "." || e == "") return null;
		let t = Number(e);
		return Number.isNaN(t) ? e : t;
	}
};
function Fo(e) {
	if (e.length < ko.length) return !1;
	for (let t = 0; t < ko.length; t++) if (e[t] != ko[t]) return !1;
	return !0;
}
function Io(e, t = {}) {
	let n = e.split(/\r?\n/), r = t.columns, i = !1, a = !1, o = 0, s = [], c = [], l = [];
	for (let e of n) {
		if (o++, e.length == 0) continue;
		if (!i) {
			if (Eo.test(e) || Do.test(e)) continue;
			i = !0;
		}
		if (Eo.test(e)) continue;
		let t = e.split("	");
		if (!a) {
			let e = r || (Fo(t) ? t : Oo);
			for (let t of e) s.push(t), c.push(Po[t] ?? Ao);
			if (a = !0, !r && e == t) continue;
		}
		for (; s.length < t.length;) s.push("field" + (s.length + 1)), c.push(Ao);
		if (t.length < ko.length) throw Error(`BEDPE line ${o} has ${t.length} columns, expected at least ${ko.length}.`);
		let n = {};
		for (let e = 0; e < t.length; e++) {
			let r = s[e];
			n[r] = c[e](t[e]);
		}
		l.push(n);
	}
	return l;
}
Wt("bedpe", Io);
//#endregion
//#region ../core/src/data/formats/fasta.js
function Lo(e, t) {
	let n = [], r, i = e.split(/\r?\n/);
	for (let e = 0; e < i.length; e++) {
		let t = i[e], a = e + 1;
		if (t.trim() != "") {
			if (t.startsWith(">")) {
				let [e] = t.slice(1).trim().split(/\s+/);
				if (!e) throw Error(`Invalid FASTA header on line ${a}: missing identifier`);
				r = {
					identifier: e,
					sequence: ""
				}, n.push(r);
			} else if (r) r.sequence += t.replace(/\s/g, "");
			else throw Error(`Invalid FASTA file on line ${a}: sequence data before the first header`);
		}
	}
	return n;
}
Wt("fasta", Lo);
//#endregion
//#region ../core/src/data/formats/wig.js
var Ro = /^(?:variableStep|fixedStep)(?:\s|$)/, zo = /^(?:browser\b|track\b|#)/;
function Bo(e) {
	let t, n = [], r = e.split(/\r?\n/);
	for (let e = 0; e < r.length; e++) {
		let i = e + 1, a = r[e].trim();
		if (!a || zo.test(a)) continue;
		if (Ro.test(a)) {
			t = Vo(a, i);
			continue;
		}
		if (!t) throw Go(i, "data appears before a declaration");
		let o = a.split(/\s+/);
		if (t.type == "fixedStep") {
			if (o.length != 1) throw Go(i, "fixedStep data must contain one value");
			let e = Wo(o[0], i), r = t.nextPosition - 1;
			n.push({
				chrom: t.chrom,
				start: r,
				end: r + t.span,
				score: e
			}), t.nextPosition += t.step;
		} else {
			if (o.length != 2) throw Go(i, "variableStep data must contain a position and value");
			let e = Uo(o[0], "position", i) - 1;
			n.push({
				chrom: t.chrom,
				start: e,
				end: e + t.span,
				score: Wo(o[1], i)
			});
		}
	}
	return n;
}
function Vo(e, t) {
	let [n, ...r] = e.split(/\s+/), i = {};
	for (let e of r) {
		let n = e.indexOf("=");
		if (n <= 0 || n == e.length - 1) throw Go(t, `invalid declaration attribute "${e}"`);
		let r = e.slice(0, n);
		if (r in i) throw Go(t, `duplicate attribute "${r}"`);
		i[r] = e.slice(n + 1);
	}
	return n == "variableStep" ? (Ho(i, "chrom", n, t), {
		type: "variableStep",
		chrom: i.chrom,
		span: i.span ? Uo(i.span, "span", t) : 1
	}) : (Ho(i, "chrom", n, t), Ho(i, "start", n, t), {
		type: "fixedStep",
		chrom: i.chrom,
		nextPosition: Uo(i.start, "start", t),
		step: i.step ? Uo(i.step, "step", t) : 1,
		span: i.span ? Uo(i.span, "span", t) : 1
	});
}
function Ho(e, t, n, r) {
	if (!(t in e)) throw Go(r, `${n} declaration is missing "${t}"`);
}
function Uo(e, t, n) {
	let r = Number(e);
	if (!Number.isInteger(r) || r <= 0) throw Go(n, `${t} must be a positive integer`);
	return r;
}
function Wo(e, t) {
	let n = Number(e);
	if (!Number.isFinite(n)) throw Go(t, "score must be a finite number");
	return n;
}
function Go(e, t) {
	return /* @__PURE__ */ Error(`Cannot parse WIG line ${e}: ${t}`);
}
Wt("wig", Bo);
//#endregion
//#region ../core/src/data/formats/vcfParser.js
async function Ko(e) {
	let t = (await import("./esm-DzQDfrsZ.js")).default;
	return new t({ header: e });
}
function qo(e) {
	return {
		...e.toJSON(),
		SAMPLES: e.SAMPLES()
	};
}
function Jo(e, t) {
	return e.map((e) => qo(t.parseLine(e)));
}
//#endregion
//#region ../core/src/data/formats/vcf.js
function* Yo(e) {
	let t = 1, n = 0;
	for (; n <= e.length;) {
		let r = e.indexOf("\n", n), i = r == -1 ? e.length : r, a = i > n && e.charCodeAt(i - 1) == 13;
		if (yield {
			line: e.slice(n, a ? i - 1 : i),
			lineNumber: t
		}, r == -1) break;
		n = r + 1, t++;
	}
}
async function Xo(e) {
	let t = [], n = [], r;
	for (let { line: i, lineNumber: a } of Yo(e)) if (i) {
		if (!r && i.startsWith("#")) t.push(i);
		else {
			r ??= await Ko(t.join("\n"));
			try {
				n.push(qo(r.parseLine(i)));
			} catch (e) {
				throw Error(`Cannot parse VCF line ${a}`, { cause: e });
			}
		}
	}
	return r || await Ko(t.join("\n")), n;
}
Wt("vcf", Xo);
//#endregion
//#region ../core/src/scale/ticks.js
function Zo(e, t, n) {
	return Qn(t) && n != null && (t = Math.min(t, ~~(Bn(e.domain()) / n) || 1)), Yn(t) && (t.step, t = t.interval), t;
}
function Qo(e, t, n) {
	let r = e.type === "index" || e.type === "locus", i = r ? ln(e) : 0;
	var a = e.range(), o = r ? a[0] : Math.floor(a[0]), s = r ? ar(a) : Math.ceil(ar(a));
	if (o > s && (a = s, s = o, o = a), t = t.filter(function(t) {
		return t = e(t) + i, o <= t && t <= s;
	}), n > 0 && t.length > 1) {
		for (var c = [t[0], ar(t)]; t.length > n && t.length >= 3;) t = t.filter(function(e, t) {
			return !(t % 2);
		});
		t.length < 3 && (t = c);
	}
	return t;
}
function $o(e, t) {
	return e.bins ? Qo(e, es(e.bins, t)) : e.ticks ? e.ticks(t) : e.domain();
}
function es(e, t) {
	var n = e.length, r = ~~(n / (t || n));
	return r < 2 ? e.slice() : e.filter(function(e, t) {
		return !(t % r);
	});
}
function ts(e, t, n, r = !0) {
	let i = typeof t == "number" && (!Number.isFinite(t) || t <= 0) ? void 0 : t;
	var a = e.tickFormat ? e.tickFormat(i, n) : n ? Rt(n) : String;
	if (ht(e.type)) {
		var o = rs(n);
		a = e.bins || !r ? o : ns(a, o);
	}
	return a;
}
function ns(e, t) {
	return function(n) {
		return e(n) ? t(n) : "";
	};
}
function rs(e) {
	var t = Bt(e || ",");
	if (t.precision == null) {
		switch (t.precision = 12, t.type) {
			case "%":
				t.precision -= 2;
				break;
			case "e": --t.precision;
		}
		return is(Rt(t), Rt(".1f")(1)[1]);
	}
	return Rt(t);
}
function is(e, t) {
	return function(n) {
		var r = e(n), i = r.indexOf(t), a, o;
		if (i < 0) return r;
		for (a = as(r, i), o = a < r.length ? r.slice(a) : ""; --a > i;) if (r[a] !== "0") {
			++a;
			break;
		}
		return r.slice(0, a) + o;
	};
}
function as(e, t) {
	var n = e.lastIndexOf("e"), r;
	if (n > 0) return n;
	for (n = e.length; --n > t;) if (r = e.charCodeAt(n), r >= 48 && r <= 57) return n + 1;
}
//#endregion
//#region ../core/src/data/sources/lazy/lazyDataSourceRegistry.js
var os = [], ss = [], cs = /* @__PURE__ */ new Map();
function ls(e, t) {
	cs.set(e, { load: t });
}
function us(e) {
	let t = cs.get(e.type);
	if (t && !t.Source && !os.some(({ guard: t }) => t(e))) return t.load().then(({ default: e }) => {
		t.Source = e;
	});
}
function ds(e, t) {
	ss.push({
		guard: e,
		Source: t
	});
}
function fs(e, t) {
	for (let n of os) if (n.guard(e)) return new n.Source(e, t);
	for (let n of ss) if (n.guard(e)) return new n.Source(e, t);
	let n = cs.get(e.type)?.Source;
	if (n) return new n(e, t);
	throw Error("Cannot figure out the data source type: " + JSON.stringify(e));
}
//#endregion
//#region ../core/src/data/sources/lazy/singleAxisLazySource.js
var ps = class extends Zr {
	#e = !1;
	#t;
	_lastLoadedDomain;
	constructor(e, t) {
		if (super(e), !t) throw Error("No channel has been specified for the lazy data source. Must be either \"x\" or \"y\".");
		if (t !== "x" && t !== "y") throw Error(`Invalid channel specified for the lazy data source: ${t}. Must be either "x" or "y"`);
		if (this.channel = t, this.scaleResolution = this.view.getScaleResolution(t), !this.scaleResolution) {
			let e = [`The lazy data source cannot find a resolved scale for channel "${t}".`];
			throw ms(this.view) || e.push("Make sure the view has a \"shared\" scale resolution as it is not a unit view."), Error(e.join(" "));
		}
		this.#t = () => {
			!this.disposed && this.view.isVisible() && this.#r(this.scaleResolution.getDomain());
		};
	}
	activate() {
		this.#e || (this.#e = !0, this.scaleResolution.addEventListener("domain", this.#t), this.registerDisposer(() => this.scaleResolution.removeEventListener("domain", this.#t)), this.view.context.addBroadcastListener("layoutComputed", this.#t), this.registerDisposer(() => this.view.context.removeBroadcastListener("layoutComputed", this.#t)));
	}
	get genome() {
		let e = this.scaleResolution.getScale();
		if ("genome" in e) {
			let t = e.genome();
			if (t) return t;
		}
		throw Error("No genome has been defined!");
	}
	onDomainChanged(e, t) {}
	requestRender() {
		this.view.context.animator.requestRender();
	}
	async load() {
		this.reset(), this.complete(!1);
	}
	invalidateData() {
		this._lastLoadedDomain = void 0, this.reset(), this.complete(!1);
	}
	get declaredFieldNames() {}
	publishData(e, t = this.scaleResolution.getDomain()) {
		this._lastLoadedDomain = Array.from(t), this.reset();
		let n = this.declaredFieldNames, r = {
			type: "file",
			...n && { fieldNames: n }
		};
		Array.isArray(e) ? this.publishFileRows(r, e) : this.acceptColumnBlock(r, e), this.complete();
	}
	ensureDataForDomain(e) {
		this.isDataReadyForDomain({ [this.channel]: e }) || this.requestDataForDomain(e);
	}
	ensureViewportData(e) {
		let t = this.#n(e);
		t && this.ensureDataForDomain(t);
	}
	isViewportReady(e) {
		let t = this.#n(e);
		return !!t && this.isDataReadyForDomain({ [this.channel]: t });
	}
	#n(e) {
		return e ? e[this.channel] : this.scaleResolution.getDomain();
	}
	get publicationCoverage() {
		return this._lastLoadedDomain ?? null;
	}
	getLoadedDomain() {
		return this._lastLoadedDomain;
	}
	isDataReady() {
		return super.isDataReady() && this._lastLoadedDomain !== void 0 && this.isDataReadyForDomain({ [this.channel]: this._lastLoadedDomain });
	}
	requestDataForDomain(e) {
		this.#r(e);
	}
	#r(e) {
		let t = "getComplexDomain" in this.scaleResolution ? this.scaleResolution.getComplexDomain() : void 0;
		this.onDomainChanged(e, t);
	}
	isDataReadyForDomain(e) {
		let t = e[this.channel];
		if (!t || !this._lastLoadedDomain) return !1;
		let [n, r] = t[0] <= t[1] ? t : [t[1], t[0]], [i, a] = this._lastLoadedDomain[0] <= this._lastLoadedDomain[1] ? this._lastLoadedDomain : [this._lastLoadedDomain[1], this._lastLoadedDomain[0]];
		return n >= i && r <= a;
	}
};
function ms(e) {
	return typeof e.getMarkType == "function";
}
//#endregion
//#region ../core/src/data/sources/lazy/axisTickSource.js
var hs = class extends ps {
	ticks = [];
	tickLabels = [];
	zoomExtentTicks = [];
	#e;
	#t;
	constructor(e, t) {
		let n = {
			axis: {},
			...e
		};
		super(t, n.channel), this.params = n;
		let r = this.scaleResolution.getResolvedScaleType();
		r !== "band" && r !== "point" && this.registerDisposer(this.scaleResolution.subscribeZoomExtent(() => {
			this.completed && this.onDomainChanged();
		}));
		let a = n.axis.tickCount;
		if (i(a)) {
			let e = new Dr(() => t.paramRuntime, (e) => t.getScaleResolution(e), void 0, { getSpecOrigin: t.context.getSpecOrigin });
			this.#t = e.allocateSetter("axisLength", 0, !0), this.#e = e.watchExpression(a, () => {
				this.onDomainChanged();
			}, {
				scopeOwned: !1,
				registerDisposer: (e) => this.registerDisposer(e)
			}), this.registerDisposer(() => e.dispose());
		}
	}
	get label() {
		return "axisTickSource";
	}
	async load() {
		this.ticks = null, await this.onDomainChanged();
	}
	async onDomainChanged() {
		let e = this.scaleResolution.getScale(), t = this.scaleResolution.getAxisLength(), n = this.params.axis;
		this.#t?.(t);
		let r = this.#e ? this.#e() : n.tickCount, i = Zo(e, r, n.tickMinStep), a = N(e.type) ? n.tickEndpoints : !1, o = n.values ? Qo(e, n.values, i) : a === "only" ? [] : $o(e, i), s = a === "only" ? [] : n.extraValues ?? [];
		if (a) {
			let t = e.domain();
			s = s.concat(_n(e.type, [t[0], t.at(-1)]).filter(Number.isFinite));
		}
		let c = !n.values && s.length && N(e.type) ? Qo(e, s) : [], l = c.length ? gs(o, c) : o, u = this.scaleResolution.hasConfiguredZoomExtent() ? _n(e.type, this.scaleResolution.zoomExtent) : [], d = this.ticks == null || !I(l, this.ticks), f = ts(e, r, n.format), p = d;
		if (!p) {
			for (let e = 0; e < l.length; e++) if (f(l[e]) !== this.tickLabels[e]) {
				p = !0;
				break;
			}
		}
		if (d || p || !I(u, this.zoomExtentTicks)) {
			let t = p ? l.map(f) : this.tickLabels;
			this.ticks = l, this.tickLabels = t, this.zoomExtentTicks = u;
			let r = new Set(n.values ? l : c), i = new Set(u), a = e.type == "locus" ? e.genome() : void 0;
			this.publishData([l.map((e, n) => {
				let o = {
					value: e,
					label: t[n],
					explicit: r.has(e),
					...i.has(e) ? { zoomExtent: !0 } : {}
				};
				if (a) {
					let t = a.toChromosome(e);
					return {
						...o,
						chromLabel: t.name
					};
				}
				return o;
			})]);
		}
	}
};
function gs(e, t) {
	let n = new Set(e);
	return t.forEach((e) => n.add(e)), Array.from(n).sort((e, t) => e - t);
}
function _s(e) {
	return e?.type == "axisTicks";
}
ds(_s, hs);
//#endregion
//#region ../core/src/data/sources/lazy/axisGenomeSource.js
var vs = class extends ps {
	#e = !1;
	constructor(e, t) {
		super(t, e.channel);
	}
	get label() {
		return "axisGenomeSource";
	}
	async load() {
		this.#e = !0, this.publishData([this.genome.chromosomes]);
	}
	requestDataForDomain(e) {
		this.load();
	}
	isViewportReady() {
		return this.#e;
	}
	isDataReadyForDomain(e) {
		return this.isViewportReady();
	}
};
function ys(e) {
	return e?.type == "axisGenome";
}
ds(ys, vs);
//#endregion
//#region ../core/src/view/legend/legendEntries.js
function bs(e, t = String) {
	return e.getDomain().map((e, n) => ({
		value: e,
		label: t(e),
		_legendIndex: n
	}));
}
//#endregion
//#region ../core/src/utils/suspension.js
var xs = class {
	#e = 0;
	#t;
	constructor(e = () => void 0) {
		this.#t = e;
	}
	get active() {
		return this.#e > 0;
	}
	suspend() {
		this.#e += 1;
		let e = !1;
		return () => {
			e || (e = !0, --this.#e, this.#e == 0 && this.#t());
		};
	}
}, Ss = 5, Cs = "_legendSymbolSize", ws = "_legendStrokeWidth", Ts = class extends Zr {
	#e = void 0;
	#t = !1;
	#n = new xs(() => this.#i());
	constructor(e, t) {
		if (super(t), this.params = e, this.scaleResolution = Es(t, e.channel), !this.scaleResolution) throw Error(`The legend entries data source cannot find a resolved scale for channel "${e.channel}".`);
		let n = () => this.#a();
		if (this.scaleResolution.addEventListener("domain", n), e.channel == "size") {
			let e = () => {
				this.#r() || (this.#e = void 0, this.#a());
			};
			this.scaleResolution.addEventListener("range", e), this.registerDisposer(() => this.scaleResolution.removeEventListener("range", e));
		}
		this.registerDisposer(() => this.scaleResolution.removeEventListener("domain", n));
	}
	get label() {
		return "legendEntriesSource";
	}
	async load() {
		this.#r() || (this.#e = void 0, this.#a());
	}
	suspendRangeUpdates() {
		return this.params.channel == "size" ? this.#n.suspend() : () => void 0;
	}
	#r() {
		return this.params.channel != "size" || !this.#n.active || !this.#e ? !1 : (this.#t = !0, !0);
	}
	#i() {
		this.#t && (this.#t = !1, this.#e = void 0, this.#a());
	}
	#a() {
		let e = this.scaleResolution.getDomain();
		if (!this.#e || !I(e, this.#e)) {
			this.#e = e.slice(), this.reset(), this.beginBatch({ type: "file" });
			for (let e of this.#o()) this.appendRow(e);
			this.complete();
		}
	}
	#o() {
		let e = this.params.dataType == "quantitative" ? this.#c() : this.#s();
		if (this.params.channel == "size") {
			let t = this.scaleResolution.getScale();
			for (let n of e) this.params.sizeMode == "strokeWidth" ? n[ws] = t(n.value) : n[Cs] = t(n.value);
		}
		return e;
	}
	#s() {
		let e = this.params.format, t = e ? (t) => Rt(e)(Number(t)) : void 0, n = bs(this.scaleResolution, t);
		if (!this.params.values) return n;
		let r = new Map(n.map((e) => [e.value, e]));
		return this.params.values.flatMap((e) => r.has(e) ? [r.get(e)] : []);
	}
	#c() {
		let e = this.scaleResolution.getScale(), t = this.params.count ?? Ss, n = ts(e, t, this.params.format);
		return (this.params.values ? Qo(e, this.params.values, t) : $o(e, t)).flatMap((e) => {
			let t = n(e);
			return t ? [{
				value: e,
				label: t
			}] : [];
		}).map((e, t) => ({
			...e,
			_legendIndex: t
		}));
	}
};
function Es(e, t) {
	let n = e.dataParent;
	for (; n && u(n);) n = n.dataParent;
	return n?.getScaleResolution(t) ?? e.getScaleResolution(t);
}
function Ds(e) {
	return e?.type == "legendEntries";
}
ds(Ds, Ts);
var Os = {
	disable: !1,
	orient: "right",
	direction: "vertical",
	offset: 18,
	padding: 0,
	spacing: 10,
	columnPadding: 10,
	rowPadding: 2,
	labelAlign: "left",
	labelBaseline: "middle",
	labelLimit: 160,
	labelOffset: 4,
	gradientThickness: 12,
	gradientOpacity: 1,
	gradientStrokeWidth: 0,
	selectionLabel: !0,
	symbolSize: 100,
	symbolOffset: 0,
	symbolBaseFillColor: "transparent",
	symbolBaseStrokeColor: "#888",
	titleLimit: 180,
	titleOrient: "top",
	titlePadding: 5
}, ks = {
	orient: "bottom",
	direction: "horizontal",
	titleOrient: "left",
	spacing: 15,
	offset: 3
}, As = {
	"gradient-selection-brush": {
		clip: !1,
		strokeOpacity: 1,
		shadowColor: "white",
		shadowOpacity: 1,
		shadowBlur: 6,
		shadowOffsetX: 0,
		shadowOffsetY: 0
	},
	"track-bottom-legend": ks,
	"track-bottom": ks
}, js = { style: "track-bottom-legend" }, Ms = [
	"paddingInner",
	"paddingOuter",
	"align"
];
function Ns(e, t, n) {
	return e === "band" || t === "align" ? E(n) : t === "paddingInner" ? Math.min(1, n) : n;
}
function Ps(e, t, n) {
	let r = {
		paddingInner: 0,
		paddingOuter: 0,
		align: .5
	}, i = e, a = (e, n) => {
		r[e] = Ns(t, e, n);
	};
	for (let t of Ms) i[t] = function(i) {
		return arguments.length ? (a(t, i), n(), e) : r[t];
	};
	return i.padding = function(t) {
		return arguments.length ? (a("paddingInner", t), a("paddingOuter", t), n(), e) : r.paddingInner;
	}, r;
}
//#endregion
//#region ../core/src/scales/bandMapping.js
function Fs(e, t, n, r, i) {
	return e + r * t + i * n;
}
function Is(e, t, n, r, i = 0, a = 0) {
	if (n === 0) return {
		value: i,
		rank: a
	};
	let o = 0, s = e.length;
	for (; o < s;) {
		let c = o + s >>> 1;
		(e[c] - i) * n + r * (c + 1 - a) < t ? o = c + 1 : s = c;
	}
	if (o < e.length && r > 0) {
		let s = (e[o] - i) * n + r * (o - a);
		if (t >= s) return {
			value: e[o],
			rank: o + (t - s) / r
		};
	}
	return {
		value: i + (t - r * (o - a)) / n,
		rank: o
	};
}
function Ls({ domain: e, range: t, cuts: n, width: r, ranks: i, paddingInner: a, paddingOuter: o, align: s, minimumSpan: c = 1, round: l = !1 }) {
	let u = e[1] - e[0], d = t[1] - t[0], f = Math.sign(d), p = i?.[0] ?? se(n, e[0]), m = i?.[1] ?? se(n, e[1], !0), h = r === 0 || Math.abs(d) > r * (m - p), g = h ? r : 0, _ = g * f, v = d - _ * (m - p), y = v / (Math.max(i ? 2 ** -52 : c, u - a + 2 * o) || 1);
	l && (y = f * Math.floor(Math.abs(y)));
	let b = t[0] + (v - y * (u - a)) * s, x = Math.abs(y) * (1 - a);
	l && (b = Math.round(b), x = Math.round(x));
	function S(t, r = 0, i = !1) {
		if (!h) return NaN;
		let a = Math.floor(t);
		return Fs(b, y, _, a - e[0], se(n, a, i) - p) + f * x * r;
	}
	function C(t, r = y, i = b) {
		return Is(n, (t - i) * f, r * f, g, e[0], p);
	}
	function w(i, l, m) {
		if (!r || !n.length) {
			let n = Math.max(1, u * i), r = 2 * o - a, f = Math.max(c, u + r) || 1, p = Math.max(c, n + r) || 1, h = (l - t[0]) / d, g = e[0] + (h - s) * (f - p) + s * (u - n) - m * n;
			return {
				domain: [g, g + n],
				ranks: void 0
			};
		}
		let h = C(l), g = Math.abs(d) / (Math.max(c, 1 - a + 2 * o) || 1), v = f * Math.min(g, Math.abs(y) / i);
		return T(v, l - v * (h.value - e[0]) - _ * (h.rank - p) + m * d);
	}
	function T(e, n) {
		let r = C(t[0] + e * 2 * o * s, e, n), i = C(t[1] + e * (a - 2 * o * (1 - s)), e, n);
		return {
			domain: [r.value, i.value],
			ranks: [r.rank, i.rank]
		};
	}
	function E(t, n) {
		let r = Math.log(t.step / y), i = y * Math.exp(n * r), a = r === 0 ? n : Math.expm1(n * r) / Math.expm1(r), o = t.start + (e[0] - t.domainStart) * t.step + _ * (p - t.firstRank);
		return T(i, b + a * (o - b));
	}
	return {
		fits: h,
		position: S,
		invertPoint: C,
		navigate: w,
		interpolate: E,
		domainStart: e[0],
		step: y,
		bandwidth: x,
		start: b,
		firstRank: p,
		lastRank: m,
		gap: _
	};
}
function Rs(e) {
	if (e[1] - e[0] < 1 - 2 ** -52 && (e[0] !== 0 || e[1] !== 0)) {
		let t = (e[0] + e[1]) / 2;
		return [t - .5, t + .5];
	}
	return e;
}
//#endregion
//#region ../core/src/scales/scaleBand.js
function zs() {
	let e = [], t = /* @__PURE__ */ new Map(), n = [0, 1], r = !1, i = null, a = /* @__PURE__ */ new Map(), o = ((e) => u().position(e)), s = $e(o, l), c = Ps(o, "band", l);
	function l() {
		return a.clear(), o;
	}
	o.domain = function(n) {
		if (!arguments.length) return e.slice();
		t = /* @__PURE__ */ new Map();
		for (let e of n) t.has(e) || t.set(e, t.size);
		return e = Array.from(t.keys()), l();
	}, o.viewport = function(e) {
		if (!arguments.length) return Bs(i);
		if (e !== null && r) throw Error("Categorical scale viewports do not support round: true.");
		return i = Bs(e), l();
	}, o.range = function(e) {
		if (!arguments.length) return n.slice();
		let [t, r] = e;
		return n = [+t, +r], l();
	}, o.rangeRound = (e) => o.range(e).round(!0), o.round = function(e) {
		if (!arguments.length) return r;
		if (e && i) throw Error("Categorical scale viewports do not support round: true.");
		return r = !!e, l();
	};
	function u(e) {
		let t = s.enabled(), n = t ? e ?? s.axisLength() : 0, r = a.get(n);
		return r || (r = d(n, t), a.set(n, r)), r;
	}
	function d(a, o) {
		let l = e, u = t, d = l.length, f = n[1] < n[0], p = Ls({
			domain: i?.interval ?? [0, d],
			range: n,
			cuts: o ? s.positions : [],
			width: a > 0 ? s.width / a : 0,
			ranks: i?.gapRanks,
			...c,
			align: f ? 1 - c.align : c.align,
			minimumSpan: 0,
			round: r
		}), m = !o || a > 0 && p.fits, h = m ? p.bandwidth : 0, g = (e, t = 0) => m ? p.position(e, f ? 1 - t : t) : NaN, _ = (e, t = 0) => {
			let n = u.get(e);
			return n === void 0 ? void 0 : g(n, t);
		}, v = (e) => {
			let t = 0, n = d;
			for (; t < n;) {
				let r = t + n >>> 1;
				g(f ? d - 1 - r : r) <= e ? t = r + 1 : n = r;
			}
			return t - 1;
		};
		return {
			position: _,
			invertRange: (e) => {
				if (!m || e[0] == null || e[1] == null) return;
				if (!d) return o ? void 0 : [];
				let t = Math.min(e[0], e[1]), n = Math.max(e[0], e[1]);
				if (Number.isNaN(t) || Number.isNaN(n)) return;
				let r = Math.max(0, v(t));
				t - g(f ? d - 1 - r : r) > h + 1e-10 && ++r;
				let i = Math.min(d - 1, v(n));
				return f && ([r, i] = [d - 1 - i, d - 1 - r]), r > i ? void 0 : l.slice(r, i + 1);
			},
			fits: m,
			step: m ? Math.abs(p.step) : 0,
			bandwidth: h,
			numeric: p
		};
	}
	return o.navigationMapping = (e) => u(e).numeric, o.gapMapping = (e) => s.enabled() ? u(e) : void 0, o.sizeForStep = (t) => e.length ? t * It(e.length, c.paddingInner, c.paddingOuter) + (s.enabled() ? s.width * s.positions.length : 0) : 0, o.step = () => u().step, o.bandwidth = () => u().bandwidth, o.invertRange = (e) => u().invertRange(e), o.invert = (e) => o.invertRange([e, e])?.[0], o.copy = () => {
		let t = zs().domain(e).range(n).round(r).viewport(i).paddingInner(c.paddingInner).paddingOuter(c.paddingOuter).align(c.align).gapPositions(s.positions).gapWidth(s.width).axisLength(s.axisLength);
		return t.type = o.type, o.props && (t.props = o.props), t;
	}, o;
}
function Bs(e) {
	if (e === null) return null;
	let { interval: t, gapRanks: n } = e;
	if (!Array.isArray(t) || t.length !== 2 || !t.every(Number.isFinite) || t[1] < t[0] || !n && t[0] === t[1] || n && (n.length !== 2 || !n.every(Number.isFinite) || n[1] < n[0])) throw Error("A categorical viewport requires an increasing finite rank interval and optional finite gap ranks.");
	let r = n ? t : Rs(t);
	return {
		interval: [r[0], r[1]],
		...n ? { gapRanks: [n[0], n[1]] } : {}
	};
}
function Vs(e, t) {
	if (!e) return e;
	let n = e.gapRanks ? e.interval : Rs(e.interval), r = t ? Zn(n, 0, t) : n;
	return e.gapRanks && !I(r, e.interval) ? Vs({ interval: r }, t) : {
		...e,
		interval: r
	};
}
function Hs(e) {
	let t = e.copy;
	return e.padding = e.paddingOuter, delete e.paddingInner, e.copy = () => Hs(t()), e;
}
function Us() {
	return Hs(zs().paddingInner(1));
}
ve(d, zs, ["discrete"]), ve(Xe, Us, ["discrete"]), he("higlassfall", de([
	"#ffffff",
	"#f5a623",
	"#d0021b",
	"#000000"
])), he("juiceboxred", de(["#ffffff", "#ff0000"]));
var Ws = "locus", Gs = "index", Ks = 5;
function qs(e) {
	let t = e.type;
	return !e.bins && (t === "linear" || t === "pow" || t === "sqrt");
}
function Js(e) {
	return N(e) && ![
		"sequential",
		Gs,
		Ws
	].includes(e);
}
function Ys(e) {
	return e || { warn: (e, ...t) => console.warn(e, ...t) };
}
var Xs = ir(/* @__PURE__ */ "set.modified.clear.type.scheme.schemeExtent.schemeCount.domain.domainMin.domainMid.domainMax.domainRaw.domainImplicit.domainTransition.nice.zero.bins.range.round.reverse.interpolate.interpolateGamma.zoom.viewport.fp64.name".split("."));
function Zs(e, t, n, r = !1) {
	n = Ys(n), Qs(t, e, n);
	let i = ac(t, e, n, r);
	i.domain && t.domain(i.domain), i.applyOrdinalUnknown && t.unknown(i.ordinalUnknown);
	let a = lc(t, e, i.count);
	dc(e.scheme) || uc(t, e, a);
}
function Qs(e, t, n) {
	n = Ys(n);
	for (let r in t) if (!Xs[r]) {
		if (r === "padding" && Js(e.type)) continue;
		Kn(e[r]) ? e[r](t[r]) : n.warn("Unsupported scale property: " + r);
	}
}
function $s(e, t, n) {
	let r, i = {};
	for (let a in t) a in n || Xs[a] || a === "padding" && Js(e) || (r ??= ve(e)(), Kn(r[a]) && (i[a] = r[a]()));
	return i;
}
function ec(e, t) {
	uc(e, t, lc(e, t, e.domain().length));
}
function tc(e, t) {
	let n = !e.domain && !e.domainRaw && N(e.type), r = n ? {
		...e,
		domain: ht(e.type) ? [1, 1] : [0, 0]
	} : e, i = nc(r), a = ve(i);
	if (!a) throw Error("Unknown scale type: " + i);
	let o = a();
	return Zs(r, o, t, n), o;
}
function nc(e) {
	var t = e.type, n = "", r;
	return t === "sequential" ? A + "-" + Qe : (rc(e) && (r = e.rawDomain ? e.rawDomain.length : e.domain ? e.domain.length + +(e.domainMid != null) : 0, n = r === 2 ? A + "-" : r === 3 ? D + "-" : ""), (n + t || "linear").toLowerCase());
}
function rc(e) {
	let t = e.type;
	return N(t) && t !== "time" && t !== "utc" && (e.scheme || e.range && e.range.length && e.range.every(qn));
}
function ic(e) {
	if (!e.copy) return e;
	let t = e.copy();
	return t.type == null && e.type != null && (t.type = e.type), t;
}
function ac(e, t, n, r = !1) {
	return oc(e.domain ? ic(e) : e, t, n, r);
}
function oc(e, t, n, r = !1) {
	let i = t.domainRaw, a = i || t.domain;
	if (!e.domain || !a) return {
		domain: null,
		count: 0,
		ordinalUnknown: void 0,
		applyOrdinalUnknown: !1
	};
	n = Ys(n);
	let o = e.type;
	if (!i) {
		Js(o) && t.padding && a[0] !== ar(a) && (a = sc(o, a, t.range, t.padding, t.exponent, t.constant));
		let r = t.zero || t.zero === void 0 && qs(e);
		if (r || t.domainMin != null || t.domainMax != null || t.domainMid != null) {
			a = a.slice();
			let e = a.length - 1 || 1;
			if (r && (a[0] > 0 && (a[0] = 0), a[e] < 0 && (a[e] = 0)), t.domainMin != null && (a[0] = t.domainMin), t.domainMax != null && (a[e] = t.domainMax), t.domainMid != null) {
				let r = t.domainMid;
				(r < a[0] || r > a[e]) && n.warn("Scale domainMid exceeds domain min or max.", r), a.splice(e, 0, r);
			}
		}
	}
	return e.domain(cc(o, a, n, !i && r)), !i && t.nice && e.nice && e.nice(t.nice !== !0 && Zo(e, t.nice) || null), {
		domain: e.domain(),
		count: a.length,
		ordinalUnknown: o === "ordinal" && t.domainImplicit ? lt : void 0,
		applyOrdinalUnknown: o === "ordinal" && !i
	};
}
function sc(e, t, n, r, i, a) {
	n ??= [0, 1];
	var o = Math.abs(ar(n) - n[0]), s = o / (o - 2 * r), c = e === "log" ? Rn(t, null, s) : e === "sqrt" ? Ln(t, null, s, .5) : e === "pow" ? Ln(t, null, s, i || 1) : e === "symlog" ? zn(t, null, s, a || 1) : Vn(t, null, s);
	return t = t.slice(), t[0] = c[0], t[t.length - 1] = c[1], t;
}
function cc(e, t, n, r = !1) {
	return ht(e) && !r && Math.abs(t.reduce(function(e, t) {
		return e + (t < 0 ? -1 : +(t > 0));
	}, 0)) !== t.length && n.warn("Log scale domain includes zero: " + $n(t)), t;
}
function lc(e, t, n) {
	let r = t.bins;
	if (r && !nr(r)) {
		let t = (r.start == null || r.stop == null) && e.domain(), n = r.start == null ? t[0] : r.start, i = r.stop == null ? ar(t) : r.stop, a = r.step;
		a || Wn("Scale bins parameter missing step property."), r = dt(n, i + a, a);
	}
	return r ? e.bins = r : e.bins && delete e.bins, e.type === "bin-ordinal" && (r ? !t.domain && !t.domainRaw && (e.domain(r), n = r.length) : e.bins = e.domain()), n;
}
function uc(e, n, r) {
	var i = e.type, o = n.round || !1, s = n.range;
	if (n.scheme && (s = mc(i, n, r), Kn(s))) {
		if (e.interpolator) return e.interpolator(s);
		Wn(`Scale type ${i} does not support interpolating color schemes.`);
	}
	if (s && C(i)) return e.interpolator(de(gc(s, n.reverse), n.interpolate, n.interpolateGamma));
	s && n.interpolate && e.interpolate ? e.interpolate(a(n.interpolate, n.interpolateGamma)) : Kn(e.round) ? e.round(o) : Kn(e.rangeRound) && e.interpolate(o ? j : t), s && e.range(gc(s, n.reverse));
}
function dc(e) {
	return i(e) ? e : i(e?.name) ? e.name : void 0;
}
function fc(e) {
	if (typeof e != "string") throw Error("A scale scheme expression must return a scheme name.");
	return pc(e), e.toLowerCase();
}
function pc(e) {
	let t = e.toLowerCase(), n = he(t);
	return (!n || n === Object.prototype[t]) && Wn(`Unrecognized scheme name: ${e}`), n;
}
function mc(e, t, n) {
	var r = t.schemeExtent, i = t.schemeCount, a, o;
	return nr(t.scheme) ? o = de(t.scheme, t.interpolate, t.interpolateGamma) : (qn(t.scheme) ? a = t.scheme : (a = t.scheme.name, r = t.scheme.extent ?? r, i = t.scheme.count ?? i), o = pc(a)), n = e === "threshold" ? n + 1 : e === "bin-ordinal" ? n - 1 : e === "quantile" || e === "quantize" ? +i || Ks : n, C(e) ? hc(o, r, t.reverse) : Kn(o) ? x(hc(o, r), n) : e === "ordinal" ? o : o.slice(0, n);
}
function hc(e, t, n) {
	return Kn(e) && (t || n) ? _(e, gc(t || [0, 1], n)) : e;
}
function gc(e, t) {
	return t ? e.slice().reverse() : e;
}
//#endregion
//#region ../core/src/scales/legendGradientMapping.js
function _c(e, t, n, r = !1) {
	let i = vc(e, t, n), a = yc(i.length);
	if ("copy" in e && typeof e.copy == "function" && "invert" in e && typeof e.invert == "function") {
		let t = e.copy();
		return t.domain(i), t.range(a), t;
	}
	let o = e.props, s = o?.type;
	if (s) {
		let e = { ...o }, t = e;
		delete e.range, delete e.scheme, delete t.domainMin, delete t.domainMid, delete t.domainMax, delete t.schemeExtent, delete t.schemeCount;
		let n = tc({
			...e,
			type: s,
			domain: i,
			range: a,
			zero: !1,
			nice: !1
		});
		if ("invert" in n && typeof n.invert == "function") return n;
	}
	if (r) throw Error("Gradient brushing requires an exact invertible position mapping.");
	return xc(t, n);
}
function vc(e, t, n) {
	if ("domain" in e && typeof e.domain == "function") {
		let r = e.domain().map(Sc);
		if (r.length >= 2) return [
			t,
			...r.slice(1, -1),
			n
		];
	}
	return [t, n];
}
function yc(e) {
	let t = e - 1;
	return Array.from({ length: e }, (e, n) => n / t);
}
function bc(e, t) {
	return (n) => e + (t - e) * n;
}
function xc(e, t) {
	let n = ((n) => (n - e) / (t - e));
	return n.invert = bc(e, t), n;
}
function Sc(e) {
	let t = Number(e);
	if (!Number.isFinite(t)) throw Error("Gradient legend boundaries must be finite numbers.");
	return t;
}
//#endregion
//#region ../core/src/data/sources/lazy/legendGradientSource.js
var Cc = 64;
function wc(e) {
	let t = e[0], n = e.at(-1), r = n - t, i = e.length - 1, a = i ? r / i : .1;
	return [t - a, n + a];
}
function Tc(e) {
	return e.type == "quantize" && "range" in e && typeof e.range == "function" && "invertExtent" in e && typeof e.invertExtent == "function" && "thresholds" in e && typeof e.thresholds == "function";
}
function Ec(e) {
	let t = Number(e);
	if (!Number.isFinite(t)) throw Error("Gradient legend boundaries must be finite numbers.");
	return t;
}
var Dc = class extends Zr {
	#e = void 0;
	#t;
	constructor(e, t) {
		if (super(t), this.params = e, this.scaleResolution = Es(t, e.channel), !this.scaleResolution) throw Error(`The gradient legend data source cannot find a resolved scale for channel "${e.channel}".`);
		let n = () => this.#n(), r = e.count;
		this.readCount = i(r) ? t.paramRuntime.watchExpression(r, n) : () => r, this.scaleResolution.addEventListener("domain", n), this.registerDisposer(() => this.scaleResolution.removeEventListener("domain", n));
	}
	async load() {
		this.#e = void 0, this.#n();
	}
	#n() {
		let e = this.scaleResolution.getDomain(), t = this.readCount();
		if (!this.#e || t !== this.#t || !I(e, this.#e)) {
			let n = Number(e[0]), r = Number(e.at(-1));
			if (!Number.isFinite(n) || !Number.isFinite(r)) throw Error("Gradient legends require a finite numeric scale domain.");
			this.#e = e.slice(), this.#t = t, this.reset(), this.beginBatch({ type: "file" }), this.publishData(n, r, t), this.complete();
		}
	}
	publishData(e, t, n) {
		throw Error("Gradient legend data source must implement publishData.");
	}
}, Oc = class extends Dc {
	get label() {
		return "legendGradientSource";
	}
	publishData(e, t, n = Cc) {
		let r = this.scaleResolution.getScale();
		if (r.type == "threshold") {
			this.#t();
			return;
		}
		if (Tc(r)) {
			this.#e(e, t, r);
			return;
		}
		let i = _c(r, e, t), a = (e) => i.invert(e);
		for (let e = 0; e < n; e++) {
			let t = e / n, r = (e + 1) / n, i = (e + .5) / n;
			this.appendRow({
				position0: t,
				position1: r,
				position: i,
				value: a(i),
				_legendGradientIndex: e
			});
		}
	}
	#e(e, t, n) {
		let r = xc(e, t);
		for (let [e, t] of n.range().entries()) {
			let [i, a] = n.invertExtent(t).map(Ec), o = (i + a) / 2;
			this.appendRow({
				position0: r(i),
				position1: r(a),
				position: r(o),
				value: o,
				_legendGradientIndex: e
			});
		}
	}
	#t() {
		let e = this.scaleResolution.getDomain().map(Number), [t, n] = wc(e), r = xc(t, n), i = [
			t,
			...e,
			n
		];
		for (let e = 0; e < i.length - 1; e++) {
			let t = i[e], n = i[e + 1], a = (t + n) / 2;
			this.appendRow({
				position0: r(t),
				position1: r(n),
				position: r(a),
				value: a,
				_legendGradientIndex: e
			});
		}
	}
}, kc = class extends Dc {
	get label() {
		return "legendGradientTicksSource";
	}
	publishData(e, t, n = 5) {
		let r = this.scaleResolution.getScale(), i = r.type == "threshold" ? wc(this.scaleResolution.getDomain().map(Number)) : [e, t], a = _c(r, i[0], i[1]), o = Zo(r, n, void 0), s = this.params.values, c = ts(r, n, this.params.format, !s), l = s ? s.map(Ec).filter((e) => {
			let t = a(e);
			return Number.isFinite(t) && t >= 0 && t <= 1;
		}) : Tc(r) ? r.thresholds().map(Ec) : $o(r, o).map(Ec);
		for (let e of l) this.appendRow({
			value: e,
			position: a(e),
			label: c(e)
		});
	}
};
function Ac(e) {
	return e?.type == "legendGradient";
}
function jc(e) {
	return e?.type == "legendGradientTicks";
}
ds(Ac, Oc), ds(jc, kc);
//#endregion
//#region ../core/src/data/sources/lazy/scaleGroupsSource.js
function Mc(e, t) {
	if (!e.length) return [];
	if (e.length !== 2 || !e.every(Number.isFinite)) throw Error("scaleGroups requires a finite full extent.");
	if (e[0] > e[1]) throw Error("scaleGroups requires normalized ascending bounds.");
	let n = Math.max(0, e[0]), r = Math.max(0, e[1]);
	if (n === r) return [];
	let i = [
		n,
		...t.filter((e) => e > n && e < r),
		r
	];
	return i.slice(1).map((e, t) => [i[t], e]);
}
var Nc = class extends Zr {
	#e = !1;
	#t = !1;
	#n = !1;
	#r;
	constructor(e, t) {
		super(t), this.params = e;
		let n = e.channels;
		if (!n.length || new Set(n).size !== n.length || n.some((e) => e !== "x" && e !== "y")) throw Error("scaleGroups channels must be a nonempty, unique list of x and/or y.");
		this.axes = n.map((e) => {
			let n = t.getScaleResolution(e);
			if (!n || ![
				"index",
				"locus",
				"band",
				"point"
			].includes(n.getResolvedScaleType())) throw Error(`scaleGroups requires a resolved index, locus, band, or point scale for ${e}.`);
			return {
				channel: e,
				extent: n.getFullExtentRef(),
				mapping: n.getMappingRef()
			};
		});
	}
	get label() {
		return "scaleGroupsSource";
	}
	get domainSensitiveScaleChannels() {
		return this.params.channels;
	}
	activate() {
		this.#e || (this.#e = !0, this.registerDisposer(this.paramRuntime.effect(this.axes.flatMap((e) => [e.extent, e.mapping]), () => {
			this.#t && this.#i(!1);
		})));
	}
	async load() {
		this.loadSynchronously();
	}
	loadSynchronously() {
		this.#t = !0, this.#i(!0);
	}
	isDataReady() {
		return this.#n && super.isDataReady();
	}
	#i(e) {
		let t = this.axes.map((e) => {
			let t = e.mapping.get(), n = l(t) ? t.gapPositions : [];
			if (t.scale.type === "band" || t.scale.type === "point") {
				let e = t.domain, r = t.scale.range()[1] < t.scale.range()[0];
				return {
					ready: !0,
					groups: Mc([0, e.length], n).map(([t, n]) => r ? [e[n - 1], e[t]] : [e[t], e[n - 1]])
				};
			}
			{
				let { extent: t, ready: r } = e.extent.get();
				return {
					ready: r,
					groups: r ? Mc(t, n) : []
				};
			}
		});
		if (!e && cr(t, this.#r)) return;
		this.#r = t, this.#n = t.every((e) => e.ready);
		let n = [{}];
		if (this.#n) for (let e = 0; e < this.axes.length; e++) {
			let r = this.axes[e].channel, i = t[e].groups;
			n = n.flatMap((e) => i.map(([t, n], i) => ({
				...e,
				[r + "Group"]: i,
				[r + "Start"]: t,
				[r + "End"]: n
			})));
		}
		else n = [];
		this.reset(), this.publishFileRows({ type: "file" }, [n]), this.complete(), this.view.context.animator.requestRender();
	}
};
function Pc(e) {
	return e.type === "scaleGroups";
}
ds(Pc, Nc);
//#endregion
//#region ../core/src/utils/errorPresentation.js
function Fc(e) {
	return e ? `Specification: ${JSON.stringify(e.origin)}${e.path?.length ? `, property: ${JSON.stringify(e.path)}` : ""}` : "";
}
function Ic(e) {
	return [e instanceof Ze ? `At "${e.view.getPathString()}": ${e}` : String(e), Fc(Xn(e))].filter(Boolean).join("\n");
}
function Lc(e) {
	let t = Fc(Xn(e));
	t ? console.error(t, e) : console.error(e);
}
//#endregion
//#region ../core/src/data/sources/urlDescriptor.js
var Rc = class extends Error {
	count;
	maxValues;
	constructor(e, t) {
		super(`URL expansion resolved ${e} distinct values, exceeding maxValues ${t}.`), this.name = "UrlLimitExceededError", this.count = e, this.maxValues = t;
	}
};
async function zc(e) {
	return Zc(Kc(e.url, e).map((t) => ({
		...t,
		url: ci(e.baseUrl, t.url),
		indexUrl: t.indexUrl ? ci(e.baseUrl, t.indexUrl) : void 0
	})), tl(e.url));
}
function Bc(e) {
	return $c(e) && i(e.values) ? [{
		key: "url",
		expr: e.values
	}] : [];
}
function Vc(e) {
	if (!e) return (e) => e;
	let t = Object.entries(e);
	if (t.length == 1) {
		let [e, n] = t[0];
		return (t) => {
			if (e in t && t[e] !== n) throw Error(`Descriptor field "${e}" conflicts with loaded datum.`);
			return t[e] = n, t;
		};
	}
	return (e) => {
		for (let [n, r] of t) if (n in e && e[n] !== r) throw Error(`Descriptor field "${n}" conflicts with loaded datum.`);
		for (let [n, r] of t) e[n] = r;
		return e;
	};
}
function Hc(e, t) {
	if (!t) return e;
	let n = Vc(t);
	for (let t = 0; t < e.length; t++) e[t] = n(e[t]);
	return e;
}
function Uc(e, t) {
	return e.onLoadError == "skip" && (console.warn(`Skipping failed URL: ${e.url}`, t), !0);
}
async function Wc(e, t, n) {
	try {
		return await t();
	} catch (t) {
		if (!n?.aborted && Uc(e, t)) return;
		throw t;
	}
}
function Gc(e) {
	return JSON.stringify({
		url: e.url,
		indexUrl: e.indexUrl,
		fields: e.fields ? Object.fromEntries(Object.entries(e.fields).sort()) : void 0
	});
}
function Kc(e, t) {
	if ($c(e)) return qc(e, t.indexUrl, t);
	let n = Jc(e, t), r = Jc(t.indexUrl, t);
	return (Array.isArray(n) ? n : [n]).map((e) => {
		let t = Yc(e);
		return typeof r == "string" && !t.indexUrl ? {
			...t,
			indexUrl: r
		} : t;
	});
}
function qc(e, t, n) {
	let r = Jc(e.values, n);
	if (!Array.isArray(r)) throw Error("URL template values must resolve to an array.");
	return r.map((n) => {
		let r = Qc(n), i = e.attach === !1 ? void 0 : { [e.field]: r };
		return {
			url: Xc(e.template, e.field, r),
			indexUrl: el(t) ? Xc(t.template, e.field, r) : F(t),
			fields: i,
			onLoadError: e.onLoadError
		};
	});
}
function Jc(e, t) {
	return i(e) ? nl(t).createExpression(e)() : e;
}
function Yc(e) {
	if (typeof e == "string") return { url: e };
	if (e && typeof e == "object" && "url" in e && typeof e.url == "string") return e;
	throw Error("URL descriptor must be a string or an object with url.");
}
function Xc(e, t, n) {
	let r = "{" + t + "}";
	if (!e.includes(r)) throw Error(`URL template must contain ${r}.`);
	return e.replaceAll(r, encodeURIComponent(String(n)));
}
function Zc(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.url + "\n" + (t.indexUrl ?? "");
		n.has(e) || n.set(e, t);
	}
	let r = Array.from(n.values());
	if (t !== void 0 && r.length > t) throw new Rc(r.length, t);
	return r;
}
function Qc(e) {
	if (e == null || typeof e == "object" || typeof e == "function") throw Error("URL template values must be scalar in this version.");
	return e;
}
function $c(e) {
	return !!(e && typeof e == "object" && "template" in e);
}
function el(e) {
	return !!(e && typeof e == "object" && "template" in e);
}
function tl(e) {
	return $c(e) ? e.maxValues : void 0;
}
function nl(e) {
	if (!e.paramRuntime) throw Error("URL ExprRef evaluation requires a parameter runtime.");
	return e.paramRuntime;
}
var rl = 100;
function il(e, t, n) {
	let r = 0, i = 0, a = e + 500, o = -1, s = !1, c;
	function l() {
		if (c = void 0, t.aborted || r <= 0 || r >= i) return;
		let e = Math.floor(r / i * 100);
		e !== o && (o = e, a = performance.now() + rl, n({
			phase: "download",
			bytes: {
				received: r,
				total: i
			}
		}));
	}
	return {
		update(e, u) {
			if (!(s || t.aborted || u === void 0 || !Number.isSafeInteger(u) || u <= 0 || !Number.isSafeInteger(e) || e < 0)) {
				if (r = e, i = u, r > i && o >= 0) o = -1, n({ phase: "download" });
				else if (r > 0 && r < i && c === void 0) {
					let e = a - performance.now();
					e > 0 ? c = setTimeout(l, Math.ceil(e)) : l();
				}
			}
		},
		finish() {
			return !s && (s = !0, clearTimeout(c), o >= 0);
		}
	};
}
async function al(e, t, n, r, i) {
	let a = e.headers.get("content-length"), o = Number(a);
	if (!(e.type === "basic" || e.type === "cors" && e.headers.get("access-control-expose-headers")?.split(",").some((e) => e.trim().toLowerCase() === "content-encoding")) || e.headers.has("content-encoding") || !e.body || !a || !/^\d+$/.test(a) || !Number.isSafeInteger(o) || o <= 0) return i(e);
	let s = 0, c = il(t, n, r), l = e.body.pipeThrough(new TransformStream({ transform(e, t) {
		s += e.byteLength, c.update(s, o), t.enqueue(e);
	} }));
	try {
		return await i(new Response(l, { headers: e.headers }));
	} finally {
		c.finish();
	}
}
//#endregion
//#region ../core/src/data/sources/lazy/intervalUrlSource.js
function ol(e, t, n) {
	return !Object.is(n, n >>> 0) && e instanceof Uint32Array && (e = new Float64Array(e)), e[t] = n, e;
}
var sl = class extends ps {
	get isRemoteLazy() {
		return !0;
	}
	#e = new AbortController();
	#t = /* @__PURE__ */ new Map();
	#n = Promise.resolve();
	#r = [0, 0];
	#i = 0;
	#a;
	#o;
	#s = !1;
	#c = (e, t) => this.requestInterval(e, t);
	params;
	#l;
	constructor(e, t) {
		super(e, t), this.registerDisposer(() => {
			this.#e.abort(), this.#n = this.#u(), this.#n.catch(() => {});
		});
	}
	shouldLoadField(e) {
		return this.requestedFields?.includes(e) ?? !0;
	}
	whenDisposed() {
		return this.#n;
	}
	async #u() {
		let e = Array.from(this.#t.values());
		this.#t.clear();
		let t = (await Promise.allSettled(e.map(async (e) => {
			let t;
			try {
				t = await e;
			} catch {
				return;
			}
			await this.#l.disposeHandle?.(t);
		}))).find((e) => e.status === "rejected");
		if (t) throw t.reason;
	}
	activateUrlParams(e, t = {}) {
		let { descriptorKeys: n, windowKeys: r, invalidateWindow: i } = t;
		return T(this.paramRuntime, e, (e) => {
			e.has("url") || n?.some((t) => e.has(t)) ? this.reloadUrlDescriptors() : (r ? r.some((t) => e.has(t)) : e.has("windowSize")) && (i && this.invalidateData(), this.reloadLastDomain());
		}, (e) => this.registerDisposer(e), Bc(e.url));
	}
	setupUrlLoading(e) {
		this.#l = e;
		let t = this.onDomainChanged.bind(this), n = () => F(this.params.debounce), r = this.params.debounceMode;
		if (r == "domain") {
			let e = ui(t, n, !1);
			t = e, this.registerDisposer(() => e.cancel());
		} else if (r == "window") {
			let e = ui(this.#c, n, !1);
			this.#c = e, this.registerDisposer(() => e.cancel());
		} else throw Error("Invalid debounceMode: " + r);
		this.onDomainChanged = (e) => {
			this.#a = e, this.#o && !this.#m(this.#o) && (this.#f(), this.setLoadingStatus("complete")), t(e);
		};
	}
	reloadUrlDescriptors() {
		this.#f(), this.#r = [0, 0], this.#i = 0, this.invalidateData(), this.#s = !0, this.setLoadingStatus("loading"), this.onDomainChanged(this.scaleResolution.getDomain());
	}
	reloadLastDomain(e) {
		this.#s ||= this.#o !== void 0, this.#f(), this.#r = [0, 0], this.#i = 0, this._lastLoadedDomain = void 0, this.onDomainChanged(e ?? this.#a ?? this.scaleResolution.getDomain());
	}
	requestDataForDomain(e) {
		this.reloadLastDomain(e);
	}
	onDomainChanged(e) {
		let t = this.#d(e);
		if (t !== void 0 && !this.#o) {
			let n = this.getChangedWindow(e, t);
			if (n) {
				this.#c(n, t);
				return;
			}
		}
		this.#p();
	}
	#d(e) {
		let t = F(this.params.windowSize);
		return t != null && e[1] - e[0] <= t ? t : void 0;
	}
	#f() {
		this.#o = void 0, this.#e.abort();
	}
	#p() {
		this.#s && (this.#s = !1, this.setLoadingStatus("complete"));
	}
	#m(e) {
		let t = this.#a;
		if (!t) return !0;
		if (this.#d(t) === void 0) return !1;
		let n = Math.max(0, t[0]), r = Math.min(this.genome.totalSize, t[1]);
		return n < r && n >= e[0] && r <= e[1];
	}
	queueDomain(e) {
		this.#c(e);
	}
	async requestInterval(e, t) {
		if (this.disposed) return;
		if (t !== void 0 && !this.#m(e)) {
			this.#p();
			return;
		}
		this.#s = !1, this.#f(), this.#o = t === void 0 ? void 0 : e, this.#e = new AbortController();
		let n = this.#e.signal;
		this.setLoadingStatus("loading");
		let { loadingStatusRegistry: r } = this.view.context.dataFlow, i = (e) => r.setSourceActivity(this, e), a = il(performance.now(), n, i), o = {
			onProgress: a.update,
			beginProcessing: async () => {
				a.finish() && !n.aborted && (i({ phase: "processing" }), await this.view.context.waitForDataProcessingPaint?.(n), n.throwIfAborted());
			}
		}, s;
		try {
			let r = await this.#h(n, i);
			if (n.throwIfAborted(), r.length) {
				let i = await this.loadWindow(e, r, n, o);
				if (n.throwIfAborted(), i) {
					let e = i.windowSize ?? t;
					s = "processing", this.#v(i.data, i.interval, r, e);
				}
			} else s = "processing", this.#v([], e, r, t);
			n.aborted || this.setLoadingStatus("complete");
		} catch (e) {
			if (n.aborted) return;
			this._lastLoadedDomain = void 0, Lc(e), this.setLoadingStatus("error", e.message, s, Xn(e));
		} finally {
			a.finish(), n === this.#e.signal && (this.#o = void 0);
		}
	}
	async loadWindow(e, t, n, r) {}
	publishInterval(e, t, n) {
		this.publishData(e, t);
	}
	async discretizeAndLoad(e, t, n, r) {
		let i = this.genome.continuousToDiscreteChromosomeIntervals(e), a = typeof t == "function" ? { load: t } : t, o = i.length === 1 ? r : void 0, s = a.loadBatch ? await a.loadBatch(i, n) : await Promise.all(i.map((e) => a.load(e, n, o)));
		if (s.length !== i.length) throw Error("Batched lazy loader must return one chunk per interval.");
		return s;
	}
	getChangedWindow(e, t, n = !1) {
		let r = [Math.max(Math.floor(e[0] / t) * t, 0), Math.min(Math.ceil(e[1] / t) * t, this.genome.totalSize)], i = this.#r;
		return n || t !== this.#i || r[0] < i[0] || r[1] > i[1] ? r : void 0;
	}
	async #h(e, t) {
		let n = await this.#_();
		if (e.throwIfAborted(), !n.length) return [];
		let r = await this.#l.loadModules();
		e.throwIfAborted();
		let i = !1, a = this.#l.loadsIndex ? setTimeout(() => {
			e.aborted || (i = !0, t({ phase: "index" }));
		}, 500) : void 0;
		try {
			let a = await Promise.all(n.map((e) => Wc(e, () => this.#g(e, r))));
			return e.throwIfAborted(), i && t({ phase: "download" }), a.filter((e) => e !== void 0);
		} finally {
			clearTimeout(a);
		}
	}
	#g(e, t) {
		let n = this.#l.cacheKey?.(e) ?? Gc(e), r = this.#t.get(n);
		return r || (r = this.#l.createHandle(e, t).catch((e) => {
			throw this.#t.delete(n), e;
		}), this.#t.set(n, r)), r;
	}
	async #_() {
		let e = {
			url: this.params.url,
			indexUrl: this.params.indexUrl,
			baseUrl: this.view.getBaseUrl(),
			paramRuntime: this.paramRuntime
		};
		try {
			let t = await zc(e);
			if (this.#l.singleUrl && t.length !== 1) throw Error(`Data source "${this.label}" supports exactly one resolved URL.`);
			return t;
		} catch (e) {
			if (e instanceof Rc) return [];
			throw e;
		}
	}
	#v(e, t, n, r) {
		this._lastLoadedDomain = Array.from(t), this.#r = Array.from(t), r !== void 0 && (this.#i = r);
		try {
			this.publishInterval(e, t, n);
		} catch (e) {
			throw this._lastLoadedDomain = void 0, e;
		}
	}
}, cl = class extends sl {
	constructor(e, t) {
		let n = {
			channel: "x",
			windowSize: 7e3,
			debounce: 200,
			debounceMode: "window",
			...e
		};
		if (super(t, F(n.channel)), this.params = this.activateUrlParams(n, { descriptorKeys: ["indexUrl"] }), !this.params.url) throw Error("No URL provided for IndexedFastaSource");
		this.setupUrlLoading({
			singleUrl: !0,
			loadModules: ll,
			createHandle: async (e, { IndexedFasta: t, RemoteFile: n }) => new t({
				fasta: new n(e.url),
				fai: new n(e.indexUrl ?? e.url + ".fai")
			})
		});
	}
	get label() {
		return "indexedFastaSource";
	}
	async loadWindow(e, t, n) {
		let r = t[0];
		return {
			interval: e,
			data: [(await this.discretizeAndLoad(e, async (e, t) => r.getSequence(e.chrom, e.startPos, e.endPos, { signal: t }).then((t) => {
				if (t != null) return {
					chrom: e.chrom,
					start: e.startPos,
					sequence: t
				};
				console.log(`No sequence found for interval ${e.chrom}:${e.startPos}-${e.endPos}`);
			}), n)).filter((e) => e !== void 0)]
		};
	}
};
async function ll() {
	let [{ IndexedFasta: e }, { RemoteFile: t }] = await Promise.all([import("./esm-BqqCJkqV.js"), import("./browser-D4enCQCJ.js").then((e) => e.n)]);
	return {
		IndexedFasta: e,
		RemoteFile: t
	};
}
function ul(e) {
	return e?.type == "indexedFasta";
}
ds(ul, cl);
//#endregion
//#region ../core/src/data/sources/lazy/bigWigSource.js
var dl = class extends sl {
	constructor(e, t) {
		let n = {
			pixelsPerBin: 2,
			channel: "x",
			debounce: 200,
			debounceMode: "window",
			...e
		}, r = F(n.channel);
		if (super(t, r), this.params = this.activateUrlParams(n, { windowKeys: ["pixelsPerBin"] }), !this.params.url) throw Error("No URL provided for BigWigSource");
		this.setupUrlLoading({
			loadModules: pl,
			createHandle: (e, { BigWig: t, RemoteFile: n }) => this.#e(e, t, n)
		});
	}
	get label() {
		return "bigWigSource";
	}
	async #e(e, t, n) {
		let r = new t({ filehandle: new n(e.url) }), i = (await r.getHeader()).zoomLevels.map((e) => e.reductionLevel).reverse();
		return i.push(1), {
			bbi: r,
			fields: Object.entries(e.fields ?? {}),
			reductionLevels: i,
			url: e.url
		};
	}
	onDomainChanged(e) {
		this.queueDomain(e);
	}
	async loadWindow(e, t, n, r) {
		let i = this.scaleResolution.getAxisLength() || 700, a = t.map((t) => gl(e, i, t.reductionLevels)), o = Math.max(...a.map((e) => e * i), 5e3), s = this.getChangedWindow(e, o);
		if (!s) return;
		let c = this.genome.continuousToDiscreteChromosomeIntervals(s).map((e) => ({
			refName: e.chrom,
			start: e.startPos,
			end: e.endPos
		})), l = F(this.params.pixelsPerBin), u = await Promise.all(t.map((e, i) => e.bbi.getFeaturesMulti(c, {
			scale: _l(a[i], l),
			signal: n,
			onProgress: t.length === 1 ? r.onProgress : void 0
		})));
		return await r.beginProcessing(), n.throwIfAborted(), {
			interval: s,
			windowSize: o,
			data: ml(t, c, u)
		};
	}
};
function fl(e) {
	return e?.type == "bigwig";
}
ds(fl, dl);
async function pl() {
	let [{ BigWig: e }, { RemoteFile: t }] = await Promise.all([import("./esm-BqyLe4Wr.js"), import("./browser-D4enCQCJ.js").then((e) => e.n)]);
	return {
		BigWig: e,
		RemoteFile: t
	};
}
function ml(e, t, n) {
	let r = 0;
	for (let e of n) for (let t of e) r += t.length;
	if (!r) return {
		length: r,
		columns: {}
	};
	let i = Array(r), a = new Uint32Array(r), o = new Uint32Array(r), s = Array(r), c = {
		chrom: i,
		start: a,
		end: o,
		score: s
	}, l = /* @__PURE__ */ new Map(), u = 0;
	for (let [d, f] of t.entries()) for (let [t, p] of e.entries()) {
		let e = n[t][d];
		if (!e.length) continue;
		let m = u;
		i.fill(f.refName, m, m + e.length);
		for (let t of e) a = ol(a, u, t.start), o = ol(o, u, t.end), s[u] = t.score, u++;
		c.start = a, c.end = o;
		for (let [t, n] of p.fields) if (t in c) {
			if (!Object.hasOwn(c, t)) throw hl(t);
			let e = c[t];
			for (let r = m; r < u; r++) if (e[r] !== n) throw hl(t);
		} else {
			let i = l.get(t);
			i || (i = {
				values: Array(r),
				present: 0
			}, l.set(t, i)), i.values.fill(n, m, u), i.present += e.length;
		}
	}
	for (let e of Object.values(c)) K(e);
	for (let [e, { values: t, present: n }] of l) c[e] = t, n === r && K(t);
	return {
		length: r,
		columns: c
	};
}
function hl(e) {
	return /* @__PURE__ */ Error("Descriptor field \"" + e + "\" conflicts with loaded datum.");
}
function gl(e, t, n) {
	let r = (e[1] - e[0]) / t;
	return n.find((e) => e < r) ?? n.at(-1);
}
function _l(e, t) {
	return 1 / 2 / e / t;
}
//#endregion
//#region ../core/src/data/sources/lazy/figWigSource.js
var vl = class extends sl {
	#e = 0;
	#t = 0;
	constructor(e, t) {
		let n = {
			pixelsPerBin: 2,
			maxSummaryPixels: 4,
			mode: "fast",
			channel: "x",
			debounce: 200,
			debounceMode: "window",
			...e
		};
		if (super(t, n.channel), this.params = this.activateUrlParams(n, {
			windowKeys: [
				"tracks",
				"pixelsPerBin",
				"maxSummaryPixels",
				"mode"
			],
			invalidateWindow: !0
		}), !this.params.url) throw Error("No URL provided for FigWigSource");
		this.setupUrlLoading({
			singleUrl: !0,
			loadModules: bl,
			createHandle: async (e, { FigWig: t, RemoteFile: n }) => {
				let r = new t({ filehandle: new n(e.url) });
				try {
					let t = await r.getHeader();
					return {
						reader: r,
						tileSize: t.tileSize,
						chromosomeLengths: new Map(t.chromosomes.map((e) => [e.name, e.length])),
						fields: e.fields
					};
				} catch (e) {
					throw await r.close(), e;
				}
			},
			disposeHandle: (e) => e.reader.close()
		});
	}
	get label() {
		return "figWigSource";
	}
	onDomainChanged(e) {
		this.queueDomain(e);
	}
	async loadWindow(e, [t], n, r) {
		let i = F(this.params.pixelsPerBin);
		if (!Number.isFinite(i) || i <= 0) throw Error("Figwig pixelsPerBin must be a positive number.");
		let a = F(this.params.maxSummaryPixels);
		if (!Number.isFinite(a) || a < 0) throw Error("Figwig maxSummaryPixels must be a nonnegative number.");
		let o = F(this.params.tracks);
		if (o !== void 0 && (!Array.isArray(o) || o.some((e) => typeof e != "string"))) throw Error("Figwig tracks must be an array of track names.");
		let s = F(this.params.mode);
		if (s !== "exact" && s !== "fast") throw Error("Figwig mode must be \"exact\" or \"fast\".");
		let c = this.scaleResolution.getAxisLength() || 700, l = (e[1] - e[0]) / c, u = Math.max(1, Math.ceil(l * i)), d = s === "fast" && (u >= t.tileSize || t.tileSize / l <= a), f = d ? t.tileSize * 2 ** Math.ceil(Math.log2(Math.max(1, u / t.tileSize))) : u, p = Math.max(1, Math.min(f * 32, Math.floor((e[1] - e[0]) / 8)));
		this.#e = f;
		let m = this.getChangedWindow(e, p, f !== this.#t);
		if (!m) return;
		let h = this.genome.continuousToDiscreteChromosomeIntervals(m);
		return {
			interval: m,
			windowSize: p,
			data: o?.length === 0 ? {
				length: 0,
				columns: {}
			} : await this.#n(h, t, o, f, d, n, r)
		};
	}
	publishInterval(e, t, n) {
		let r = this.#e;
		super.publishInterval(e, t, n), this.#t = r;
	}
	async #n(e, t, n, r, i, a, o) {
		let { reader: s, chromosomeLengths: c } = t, l = e.map((e) => {
			let t = c.get(e.chrom) ?? 0, n = Math.min(e.endPos, t), a = i && n > e.startPos;
			return {
				chromosome: e.chrom,
				start: a ? Math.floor(e.startPos / r) * r : e.startPos,
				end: a ? Math.min(Math.ceil(n / r) * r, t) : n
			};
		}), u = l.filter((e) => e.end > e.start), d = await s.getBinsMulti(u, {
			tracks: n,
			binSize: r,
			aggregation: "mean",
			missing: i ? "zero" : "omit",
			requireSummaries: i,
			signal: a,
			onProgress: o.onProgress
		});
		await o.beginProcessing(), a.throwIfAborted();
		let f = 0;
		for (let { tracks: e } of d) for (let { values: t } of e) for (let e = 0; e < t.length; e++) Number.isFinite(t[e]) && f++;
		if (!f) return {
			length: f,
			columns: {}
		};
		let p = Array(f), m = new Uint32Array(f), h = new Uint32Array(f), g = Array(f), _ = Array(f), v = 0, y = 0;
		for (let [t, n] of l.entries()) {
			if (n.end <= n.start) continue;
			let r = e[t], i = d[v++];
			for (let { track: e, values: t } of i.tracks) for (let a = 0; a < t.length; a++) {
				let o = t[a];
				Number.isFinite(o) && (p[y] = n.chromosome, m[y] = Math.max(i.starts[a], r.startPos), h[y] = Math.min(i.ends[a], r.endPos), g[y] = o, _[y] = e.name, y++);
			}
		}
		let b = {
			chrom: p,
			start: m,
			end: h,
			score: g,
			sampleId: _
		};
		for (let [e, n] of Object.entries(t.fields ?? {})) if (e in b) {
			if (!Object.hasOwn(b, e) || b[e].some((e) => e !== n)) throw Error("Descriptor field \"" + e + "\" conflicts with loaded datum.");
		} else b[e] = Array(f).fill(n);
		for (let e of Object.values(b)) K(e);
		return {
			length: f,
			columns: b
		};
	}
};
function yl(e) {
	return e?.type === "figwig";
}
ds(yl, vl);
async function bl() {
	let [{ FigWig: e }, { RemoteFile: t }] = await Promise.all([import("./dist-DsaKo7zo.js"), import("./browser-D4enCQCJ.js").then((e) => e.n)]);
	return {
		FigWig: e,
		RemoteFile: t
	};
}
//#endregion
//#region ../core/src/data/sources/lazy/bigBedSource.js
var xl = class extends sl {
	constructor(e, t) {
		let n = {
			channel: "x",
			windowSize: 1e6,
			debounce: 200,
			debounceMode: "window",
			...e
		}, r = F(n.channel);
		if (super(t, r), this.params = this.activateUrlParams(n), !this.params.url) throw Error("No URL provided for BigBedSource");
		this.setupUrlLoading({
			loadModules: Tl,
			createHandle: (e, { BigBed: t, RemoteFile: n, BED: r }) => this.#e(e, t, n, r)
		});
	}
	get label() {
		return "bigBedSource";
	}
	get supportsDictionaryEncoding() {
		return !0;
	}
	async #e(e, t, n, r) {
		let i = new t({ filehandle: new n(e.url) }), a = new r({ autoSql: (await i.getHeader()).autoSql }), o, s;
		try {
			let t = Cl(a, e.fields);
			o = t.parseLine, s = t.parseBlock;
		} catch {
			o = (e, t) => a.parseLine(`${e}\t${t.start}\t${t.end}\t${t.rest}`);
		}
		return {
			attachFields: Vc(e.fields),
			bbi: i,
			parseLine: o,
			parseBlock: s,
			url: e.url
		};
	}
	async loadWindow(e, t, n, r) {
		let [i] = t;
		if (t.length === 1 && this.acceptColumnBlock && i.parseBlock) {
			let t = await this.discretizeAndLoad(e, async (e, t, n) => ({
				chrom: e.chrom,
				features: await Sl(i, e, t, n)
			}), n, r);
			return n.throwIfAborted(), {
				interval: e,
				data: i.parseBlock(t)
			};
		}
		return {
			interval: e,
			data: await this.discretizeAndLoad(e, async (e, n, r) => (await Promise.all(t.map((t) => Sl(t, e, n, r).then((n) => n.map((n) => t.attachFields(t.parseLine(e.chrom, n))))))).flat(), n, t.length === 1 ? r : void 0)
		};
	}
};
async function Sl(e, { chrom: t, startPos: n, endPos: r }, i, a) {
	let o = await e.bbi.getFeatures(t, n, r, {
		signal: i,
		onProgress: a?.onProgress
	});
	return a && await a.beginProcessing(), o;
}
function Cl(e, t) {
	let n = e.autoSql.fields.filter((e) => e.type).slice(3), r = 0, i = "", a = 0;
	function o() {
		let e = i.indexOf("	", r);
		e < 0 && (e = a);
		let t = i.substring(r, e);
		return r = e + 1, t;
	}
	function s() {
		let e = 0, t = i.charCodeAt(r), n = 1;
		t === 45 && (n = -1, r++, t = i.charCodeAt(r));
		do {
			if (t === 9) {
				r++;
				break;
			}
			e = e * 10 + t - 48, t = i.charCodeAt(++r);
		} while (r < a);
		return e * n;
	}
	let c = n.map((e) => `${JSON.stringify(e.name)}: ${e.isNumeric ? "0" : "emptyString"}`), l = Function(`
        const emptyString = "";
        return function makeTemplate(chrom, chromStart, chromEnd) {
            return {
                chrom,
                chromStart,
                chromEnd,
                ${c.join(",\n")}
            }
        };`)(), u = n.map(({ type: e, isNumeric: t }) => {
		if ([
			"ubyte",
			"int",
			"uint"
		].includes(e)) return "parseInt()";
		if (t) return "Number(parseString())";
		if ([
			"char",
			"string",
			"lstring"
		].includes(e)) return "parseString()";
		throw Error("Unsupported type: " + e);
	});
	function d(e, t) {
		return El(t, 50).map((t, n) => Function("parseInt", "parseString", `return function parseFieldChunk${n}(${e}) {
                    ${t.join("\n")}
                }`)(s, o));
	}
	let f = d("row", n.map(({ name: e }, t) => `row[${JSON.stringify(e)}] = ${u[t]};`));
	function p(e) {
		i = e, a = e.length, r = 0;
	}
	function m(e, { start: t, end: n, rest: r }) {
		p(r);
		let i = l(e, t, n);
		for (let e of f) e(i);
		return i;
	}
	let h = Object.entries(t ?? {}), g = [
		"chrom",
		"chromStart",
		"chromEnd",
		...n.map(({ name: e }) => e),
		...h.map(([e]) => e)
	];
	if (n.some(({ isArray: e }) => e) || new Set(g).size !== g.length || g.some((e) => e in Object.prototype)) return { parseLine: m };
	let _ = d("buffers, index", n.map((e, t) => `buffers[${t}][index] = ${u[t]};`));
	function v(e) {
		let t = e.reduce((e, { features: t }) => e + t.length, 0), r = Object.create(null);
		if (!t) return {
			length: t,
			columns: r
		};
		let i = Array(t), a = new Uint32Array(t), o = new Uint32Array(t), s = n.map(({ isNumeric: e }) => e ? new Float64Array(t) : Array(t)), c = 0;
		for (let { chrom: t, features: n } of e) {
			i.fill(t, c, c + n.length);
			for (let { start: e, end: t, rest: r } of n) {
				a = ol(a, c, e), o = ol(o, c, t), p(r);
				for (let e of _) e(s, c);
				c++;
			}
		}
		r.chrom = i, r.chromStart = a, r.chromEnd = o;
		for (let [e, { name: t }] of n.entries()) r[t] = s[e];
		for (let [e, n] of h) r[e] = Array(t).fill(n);
		for (let e of Object.values(r)) K(e);
		return {
			length: t,
			columns: r
		};
	}
	return {
		parseLine: m,
		parseBlock: v
	};
}
function wl(e) {
	return e?.type == "bigbed";
}
ds(wl, xl);
async function Tl() {
	let [e, { BigBed: t }, { RemoteFile: n }] = await Promise.all([
		import("./esm-CvpR1OcU.js"),
		import("./esm-BqyLe4Wr.js"),
		import("./browser-D4enCQCJ.js").then((e) => e.n)
	]);
	return {
		BigBed: t,
		RemoteFile: n,
		BED: e.default
	};
}
function El(e, t) {
	return Array.from({ length: Math.ceil(e.length / t) }, (n, r) => e.slice(r * t, r * t + t));
}
//#endregion
//#region ../core/src/data/sources/lazy/bamSource.js
var Dl = [
	"chrom",
	"start",
	"end",
	"name",
	"cigar",
	"mapq",
	"strand",
	"seq",
	"qual",
	"md",
	"flags",
	"isPaired",
	"isProperPair",
	"isDuplicate",
	"isQcFail",
	"isSecondary",
	"isSupplementary"
], Ol = /* @__PURE__ */ new Set([
	"name",
	"cigar",
	"seq",
	"qual",
	"md"
]), kl = class extends sl {
	constructor(e, t) {
		let n = {
			channel: "x",
			windowSize: 2e4,
			debounce: 200,
			debounceMode: "domain",
			...e
		}, r = F(n.channel);
		if (super(t, r), this.params = this.activateUrlParams(n, { descriptorKeys: ["indexUrl"] }), this.tagFields = Ml(n.tags), !this.params.url) throw Error("No URL provided for BamSource");
		this.setupUrlLoading({
			singleUrl: !0,
			loadsIndex: !0,
			loadModules: Al,
			createHandle: (e, { BamFile: t, RemoteFile: n }) => this.#e(e, t, n)
		});
	}
	get label() {
		return "bamSource";
	}
	get declaredFieldNames() {
		return [...Dl, ...this.tagFields.map(([e]) => e)];
	}
	async #e(e, t, n) {
		let r = new t({
			bamFilehandle: new n(e.url),
			baiFilehandle: new n(e.indexUrl ?? e.url + ".bai")
		});
		await r.getHeader();
		let i = this.genome.hasChrPrefix(), a = r.indexToChr?.[0]?.refName.startsWith("chr");
		return {
			bam: r,
			fixChrPrefix: i && !a ? (e) => e.replace("chr", "") : !i && a ? (e) => "chr" + e : (e) => e
		};
	}
	async loadWindow(e, t, n, r) {
		let i = t[0], a = await this.discretizeAndLoad(e, async (e, t, n) => ({
			chrom: e.chrom,
			records: await i.bam.getRecordsForRange(i.fixChrPrefix(e.chrom), e.startPos, e.endPos, {
				signal: t,
				onProgress: n?.onProgress
			})
		}), n, r);
		await r.beginProcessing(), n.throwIfAborted();
		let o = !!this.acceptColumnBlock, s = Fl(a, this.tagFields, o, (e) => this.shouldLoadField(e));
		if (o) return {
			interval: e,
			data: s
		};
		let c = 0;
		return {
			interval: e,
			data: a.map(({ records: e }) => e.map(() => ki(s, c++)))
		};
	}
};
async function Al() {
	let [{ BamFile: e }, { RemoteFile: t }] = await Promise.all([import("./esm-Do_wmZgV.js"), import("./browser-D4enCQCJ.js").then((e) => e.n)]);
	return {
		BamFile: e,
		RemoteFile: t
	};
}
function jl(e) {
	return e?.type == "bam";
}
ds(jl, kl);
function Ml(e) {
	if (!e) return [];
	if (!Array.isArray(e)) throw Error("BAM tags must be an array of SAM tag names");
	return [...new Set(e)].map((e) => {
		if (!/^[A-Za-z][A-Za-z0-9]$/.test(e)) throw Error(`Invalid SAM tag name "${e}". Tags have two characters, e.g. "HP".`);
		return ["tag_" + e, e];
	});
}
function Nl(e) {
	if (!e) return;
	let t = Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e[n];
	return t;
}
function Pl(e) {
	let t = e.reduce((e, t) => e + (t?.length ?? 0), 0);
	if (t > 4294967295) return e.map(Nl);
	let n = new Uint8Array(t), r = new Uint32Array(e.length + 1), i, a = 0;
	for (let t = 0; t < e.length; t++) {
		let o = e[t];
		o ? (n.set(o, a), a += o.length) : (i ??= Array(e.length).fill(!0))[t] = void 0, r[t + 1] = a;
	}
	return Di(r, n, { presence: i });
}
function Fl(e, t, n = !1, r = () => !0) {
	let i = e.reduce((e, { records: t }) => e + t.length, 0);
	if (!i) return {
		length: i,
		columns: {}
	};
	let a = t.filter(([e]) => r(e)), o = Object.fromEntries([...Dl.filter((e) => !Ol.has(e) || r(e)), ...a.map(([e]) => e)].map((e) => [e, Array(i)])), s = a.map(([e, t]) => [o[e], t]), { name: c, cigar: l, seq: u, qual: d, md: f } = o, p = 0;
	for (let { chrom: t, records: r } of e) {
		o.chrom.fill(t, p, p + r.length);
		for (let e of r) {
			if (o.start[p] = e.start, o.end[p] = e.end, c && (c[p] = e.name), l && (l[p] = e.CIGAR || "*"), o.mapq[p] = e.mq, o.strand[p] = e.strand === 1 ? "+" : "-", u && (u[p] = e.seq), d) {
				let t = e.qual ?? void 0;
				d[p] = n ? t : Nl(t);
			}
			f && (f[p] = e.getTag("MD")), o.flags[p] = e.flags, o.isPaired[p] = e.isPaired(), o.isProperPair[p] = e.isProperlyPaired(), o.isDuplicate[p] = e.isDuplicate(), o.isQcFail[p] = e.isFailedQc(), o.isSecondary[p] = e.isSecondary(), o.isSupplementary[p] = e.isSupplementary();
			for (let [t, n] of s) t[p] = e.getTag(n);
			p++;
		}
	}
	let m = n && d ? {
		...o,
		qual: Pl(d)
	} : o;
	for (let e of Object.values(m)) K(e);
	return {
		length: i,
		columns: m
	};
}
//#endregion
//#region ../core/src/data/sources/lazy/tabixSource.js
var Il = class extends sl {
	constructor(e, t) {
		let n = {
			channel: "x",
			windowSize: 3e6,
			debounce: 200,
			debounceMode: "domain",
			addChrPrefix: !1,
			...e
		}, r = F(n.channel);
		if (super(t, r), this.params = this.activateUrlParams(n, { descriptorKeys: ["indexUrl", "addChrPrefix"] }), !F(this.params.url)) throw Error("No URL provided for TabixSource");
		this.setupUrlLoading({
			loadsIndex: !0,
			cacheKey: (e) => Gc(e) + "\n" + JSON.stringify(F(this.params.addChrPrefix)),
			loadModules: Ll,
			createHandle: (e, { TabixIndexedFile: t, RemoteFile: n }) => this.#e(e, t, n)
		});
	}
	get supportsDictionaryEncoding() {
		return !0;
	}
	async #e(e, t, n) {
		let r = F(this.params.addChrPrefix), i = r === !0 ? "chr" : r || "", a = new t({
			filehandle: new n(e.url),
			tbiFilehandle: new n(e.indexUrl ?? e.url + ".tbi")
		}), o = await a.getHeader();
		return {
			tbiIndex: a,
			referenceNames: new Map((await a.getReferenceSequenceNames()).map((e) => [i + e, e])),
			fields: e.fields,
			parserContext: await this._createParser(o, a),
			url: e.url
		};
	}
	async loadWindow(e, t, n, r) {
		return {
			interval: e,
			data: await this.discretizeAndLoad(e, async (e, n, r) => await Promise.all(t.map(async (t) => {
				let i = [], a = t.referenceNames.get(e.chrom);
				return a !== void 0 && (await t.tbiIndex.getLines(a, e.startPos, e.endPos, {
					lineCallback: (e) => {
						i.push(e);
					},
					signal: n,
					onProgress: r?.onProgress
				}), r && await r.beginProcessing()), [t, Hc(this._parseFeatures(i, t.parserContext, t.fields), t.fields)];
			})), n, t.length === 1 ? r : void 0)
		};
	}
	publishInterval(e, t, n) {
		this.reset();
		let r = this.declaredFieldNames;
		for (let [t, i] of n.entries()) {
			let n = e.map((e) => {
				let [n, r] = e[t];
				if (n !== i) throw Error("Tabix feature chunks are out of order.");
				return r;
			});
			this.publishFileRows({
				type: "file",
				url: i.url,
				...r && { fieldNames: [...r, ...Object.keys(i.fields ?? {})] }
			}, n);
		}
		this.complete();
	}
	async _createParser(e, t) {}
	async _readFilePrefix(e) {
		let { maxBlockSize: t } = await e.getMetadata(), n = await e.filehandle.read(t, 0), { unzip: r } = await import("./tabixRead-DxhBWe7Z.js"), i = await r(n);
		return new TextDecoder("utf-8").decode(i);
	}
	_parseFeatures(e, t, n) {
		return [];
	}
};
async function Ll() {
	let [{ TabixIndexedFile: e }, { RemoteFile: t }] = await Promise.all([import("./tabixRead-DxhBWe7Z.js"), import("./browser-D4enCQCJ.js").then((e) => e.n)]);
	return {
		TabixIndexedFile: e,
		RemoteFile: t
	};
}
//#endregion
//#region ../core/src/data/sources/lazy/tabixTsvSource.js
function Rl(e) {
	let t = e.split(/\r?\n/);
	for (let e = t.length - 1; e >= 0; e--) {
		let n = t[e].trimEnd().replace(/\r$/, "");
		if (!n || n.startsWith("##") || !n.startsWith("#")) continue;
		let r = n.slice(1).split("	");
		if (r.length > 1) return r;
	}
}
function zl(e) {
	let t = e.split(/\r?\n/).find((e) => {
		let t = e.trimStart();
		return t !== "" && !t.startsWith("#");
	});
	if (!t) return;
	let n = t.trimEnd().replace(/\r$/, "").split("	");
	if (n.length > 1) return n;
}
function Bl(e, t, n) {
	if (e.length == 0) return [];
	let r = {
		type: "tsv",
		columns: t,
		parse: n ?? "auto"
	}, i = Yt(e.join("\n"), Ut(r)), a = t[0], o = null, s = "";
	for (let e of i) {
		let t = e[a];
		t != o && (o = t, s = String(t)), e[a] = s;
	}
	return i;
}
var Vl = class extends Il {
	get label() {
		return "tabixSource";
	}
	async _createParser(e, t) {
		let n = this.params, r = F(n.columns) ?? Rl(e);
		if (r?.length || (r = zl(await this._readFilePrefix(t))), !r?.length) throw Error("No columns available for Tabix TSV source. Provide data.lazy.columns or a tabix header line such as #chrom\\tstart\\tend, or a plain first row such as chrom\\tstart\\tend.");
		return r;
	}
	_parseFeatures(e, t) {
		let n = this.params;
		return Bl(e, t ?? [], F(n.parse));
	}
};
function Hl(e) {
	return e?.type == "tabix";
}
ds(Hl, Vl);
//#endregion
//#region ../core/src/data/sources/lazy/gff3Source.js
var Ul = class extends Il {
	get label() {
		return "gff3Source";
	}
	async _createParser(e) {
		return await import("./esm-_xCtpDwm.js");
	}
	_parseFeatures(e, t) {
		let n = [];
		for (let t of e) {
			if (t.startsWith("##FASTA") || t.startsWith(">")) break;
			t && !t.startsWith("#") && n.push({
				line: t,
				hasEscapes: t.includes("%")
			});
		}
		return t.parseRecords(n);
	}
};
function Wl(e) {
	return e?.type == "gff3";
}
ds(Wl, Ul);
//#endregion
//#region ../core/src/data/sources/lazy/vcfSource.js
var Gl = [
	"CHROM",
	"POS",
	"ID",
	"REF",
	"ALT",
	"QUAL",
	"FILTER",
	"INFO",
	"FORMAT",
	"SAMPLES"
], Kl = class extends Il {
	get label() {
		return "vcfSource";
	}
	get declaredFieldNames() {
		return Gl;
	}
	async _createParser(e) {
		return await Ko(e);
	}
	_parseFeatures(e, t, n) {
		return this.shouldLoadField("SAMPLES") || n && Object.hasOwn(n, "SAMPLES") ? Jo(e, t) : e.map((e) => t.parseLine(e).toJSON());
	}
};
function ql(e) {
	return e?.type == "vcf";
}
//#endregion
//#region ../core/src/rendering/registerWebGL.js
ds(ql, Kl), ls("higlass", () => import("./hiGlassTileSource-CW3gmuqh.js")), ls("hic", () => import("./hicTileSource-CS9_lrZZ.js")), Dn.canvasBackend = async (e) => {
	let { createCanvas2DRenderingBackend: t } = await import("./canvas2d-Dza-v5i5.js");
	return t(e);
}, Dn.canvasRasterExport = () => import("./rasterExport-CNJrqZGY.js"), Dn.canvasSvgRasterizer = () => import("./svgRasterizer-GJvScTf6.js"), Dn.svgRenderer = () => import("./svg-BH02YIIA.js"), Dn.webglBackend = async (e) => {
	let { createWebGLRenderingBackend: t } = await import("./webgl-C5nKfaWY.js");
	return t(e);
};
//#endregion
//#region ../core/src/data/dataReadiness.js
function* Jl(e) {
	e.context.columnarBinding && (yield* e.context.columnarBinding.sourceDependencies(e));
}
//#endregion
//#region ../core/src/data/columnar/collector.js
function Yl(e, t) {
	let n = e.flatMap(({ blocks: e }) => e), r = 0, i = n.map((e) => r += H(e));
	return Object.freeze({
		revision: t,
		facets: e,
		rowCount: r,
		readRow(e) {
			if (!Number.isInteger(e) || e < 0 || e >= r) throw RangeError(`Row index out of range: ${e}`);
			let t = 0, a = i.length;
			for (; t < a;) {
				let n = t + Math.floor((a - t) / 2);
				e < i[n] ? a = n : t = n + 1;
			}
			return ki(n[t], B(n[t], e - (t ? i[t - 1] : 0)));
		}
	});
}
//#endregion
//#region ../core/src/data/columnar/graph.js
var Xl = Object.freeze({ status: "pending" });
function Zl(e, t, n) {
	return Object.freeze({
		status: "failed",
		origin: e,
		error: t,
		revision: n
	});
}
var Ql = class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = 0;
	source(e) {
		let t = Symbol(e);
		return this.#e.set(t, {
			kind: "source",
			result: Xl
		}), t;
	}
	parameter(e, t) {
		let n = Symbol(e);
		return this.#t.set(n, { value: t }), n;
	}
	transform(e, t, { parameters: n = {}, sides: r = {}, deferReplay: i = !1 } = {}) {
		this.#a(e);
		let a = (t.parameters ?? []).map((e) => {
			let r = n[e];
			if (!this.#t.has(r) && !this.#n.has(r)) throw Error(`Missing parameter binding "${e}" for ${t.name}.`);
			return [e, r];
		}), o = Object.entries(r);
		for (let [, e] of o) this.#a(e);
		let s = Symbol(t.name);
		return this.#e.set(s, {
			kind: "transform",
			primary: e,
			operator: t,
			parameters: a,
			sides: o,
			...i && a.length ? { deferred: {} } : {}
		}), t.output && this.#n.set(s, {
			result: Xl,
			state: Object.freeze({
				status: "pending",
				publication: Object.freeze({
					value: t.output.initial,
					revision: 0
				})
			})
		}), s;
	}
	collect(e, t) {
		this.#a(e);
		let n = Symbol(t);
		return this.#r.set(n, {
			input: e,
			result: Xl,
			state: Xl
		}), n;
	}
	read(e) {
		let t = this.#r.get(e);
		if (!t) throw Error(`Unknown collector ${String(e)}.`);
		return t.state;
	}
	readValue(e) {
		let t = this.#n.get(e);
		if (!t) throw Error(`Unknown value output ${String(e)}.`);
		return t.state;
	}
	*primaryPath(e) {
		for (;;) {
			yield e;
			let t = this.#a(e);
			if (t.kind === "source") return;
			e = t.primary;
		}
	}
	getOperator(e) {
		let t = this.#a(e);
		return t.kind === "transform" ? t.operator : void 0;
	}
	*debugNodes() {
		for (let [e, t] of this.#e) {
			let n = t.kind === "source" ? t.result : t.cache?.result;
			yield {
				handle: e,
				identity: t,
				kind: t.kind,
				parent: t.kind === "transform" ? t.primary : void 0,
				outputFields: t.kind === "transform" ? t.operator.outputFields : void 0,
				table: n?.status === "ready" ? n.table : void 0
			};
		}
		for (let [e, t] of this.#r) yield {
			handle: e,
			identity: t,
			kind: "collector",
			parent: t.input,
			outputFields: void 0,
			table: t.state.status === "ready" ? t.state.snapshot.facets : void 0
		};
	}
	*sourceDependencies(e) {
		let t = [this.#r.get(e)?.input ?? e], n = /* @__PURE__ */ new Set();
		for (; t.length;) {
			let e = t.pop();
			if (n.has(e) || (n.add(e), this.#t.has(e))) continue;
			let r = this.#a(e);
			if (r.kind === "source") yield e;
			else {
				for (let [, e] of r.sides) t.push(e);
				for (let [, e] of r.parameters) t.push(e);
				t.push(r.primary);
			}
		}
	}
	settle({ sources: e = /* @__PURE__ */ new Map(), parameters: t = /* @__PURE__ */ new Map(), replayRequests: n, suspendedEndpoints: r } = {}) {
		let i = this.#i + 1, a = Array.from(e, ([e, t]) => {
			let n = this.#o(e), r;
			switch (t.status) {
				case "ready":
					r = {
						status: "ready",
						table: t.table,
						revision: i
					};
					break;
				case "failed":
					r = Zl(e, t.error, i);
					break;
				case "pending":
					r = Xl;
					break;
				default: throw Error(`Unknown source status for ${String(e)}.`);
			}
			return {
				source: n,
				result: r
			};
		});
		for (let e of t.keys()) if (!this.#t.has(e)) throw Error(`Unknown parameter ${String(e)}.`);
		this.#i = i;
		for (let { source: e, result: t } of a) e.result = t;
		for (let [e, n] of t) {
			let t = this.#t.get(e);
			Object.is(t.value, n) || this.#t.set(e, { value: n });
		}
		let o = /* @__PURE__ */ new Map(), s = {
			results: o,
			revision: i,
			replayRequests: n,
			suspendedEndpoints: r,
			replays: /* @__PURE__ */ new Map()
		}, c = /* @__PURE__ */ new Map();
		for (let [e, t] of this.#r) {
			if (r?.has(e)) continue;
			let n = this.#s(t.input, s);
			n !== t.result && c.set(e, n.status === "ready" ? Object.freeze({
				status: "ready",
				snapshot: Yl(n.table, n.revision)
			}) : n);
		}
		let l = /* @__PURE__ */ new Map();
		for (let [e, t] of this.#n) {
			if (r?.has(e)) continue;
			let n = this.#s(e, s);
			if (n === t.result) continue;
			let i = t.state, a = n.status === "ready" ? {
				status: "ready",
				publication: n.value
			} : {
				...n,
				publication: i.publication
			};
			(a.status !== "ready" || i.status !== "ready" || a.publication !== i.publication) && l.set(e, Object.freeze(a));
		}
		for (let [e, t] of c) {
			let n = this.#r.get(e);
			n.result = o.get(n.input), n.state = t;
		}
		for (let [e, t] of this.#n) r?.has(e) || (t.result = o.get(e), l.has(e) && (t.state = l.get(e)));
		return {
			collectors: c,
			values: l,
			replays: s.replays
		};
	}
	dispose(e) {
		let t = new Set(e);
		this.assertCanDispose(t);
		for (let e of t) this.#r.delete(e), this.#e.delete(e), this.#t.delete(e), this.#n.delete(e);
	}
	assertCanDispose(e) {
		function t(t, n) {
			if (e.has(n)) throw Error(`Cannot dispose ${String(n)} while ${String(t)} uses it.`);
		}
		for (let [n, r] of this.#e) if (!(r.kind === "source" || e.has(n))) {
			t(n, r.primary);
			for (let [, e] of r.sides) t(n, e);
			for (let [, e] of r.parameters) t(n, e);
		}
		for (let [n, r] of this.#r) e.has(n) || t(n, r.input);
	}
	#a(e) {
		let t = this.#e.get(e);
		if (!t) throw Error(`Unknown relation ${String(e)}.`);
		return t;
	}
	#o(e) {
		let t = this.#a(e);
		if (t.kind !== "source") throw Error(`${String(e)} is not a source.`);
		return t;
	}
	#s(e, t) {
		let { results: n, suspendedEndpoints: r } = t;
		if (r?.has(e)) return Xl;
		if (n.has(e)) return n.get(e);
		let i = this.#a(e), a = i.kind === "source" ? i.result : this.#c(e, i, t);
		return n.set(e, a), a;
	}
	#c(e, t, n) {
		let { revision: r, replayRequests: i, replays: a } = n, o = [this.#s(t.primary, n), ...t.sides.map(([, e]) => this.#s(e, n))], s = t.deferred;
		if (!o.every((e) => e.status === "ready")) return s?.pending && (s.pending = void 0, a.set(e, null)), t.cache = void 0, o.find((e) => e.status === "failed") ?? Xl;
		let c = t.parameters.map(([, e]) => {
			let t = this.#t.get(e);
			if (t) return t;
			let r = this.#s(e, n);
			return r.status === "ready" ? r.value : this.#n.get(e).state.publication;
		}), l = [...o, ...c], u = t.cache;
		if (u && l.every((e, t) => e === u.dependencies[t])) return u.result;
		if (s) {
			if (u?.result.status === "ready" && o.every((e, t) => e === u.dependencies[t])) {
				let t = s.pending;
				if ((!t || !c.every((e, n) => e === t.parameters[n])) && (t = s.pending = {
					revision: r,
					parameters: c
				}, a.set(e, r)), i?.get(e) !== t.revision) return u.result;
			}
			s.pending && (s.pending = void 0, a.set(e, null));
		}
		let d = Object.fromEntries(t.parameters.map(([e], t) => [e, c[t].value])), f = Object.fromEntries(t.sides.map(([e], t) => [e, o[t + 1].table])), p, { readinessParameters: m, output: h } = t.operator;
		try {
			if (t.operator.ready && !t.operator.ready(d, f)) p = Xl;
			else if (m && u?.result.status === "ready" && l.every((e, n) => e === u.dependencies[n] || n >= o.length && m.includes(t.parameters[n - o.length][0]))) p = u.result;
			else {
				let n = t.operator.run(o[0].table, d, f);
				if (p = {
					status: "ready",
					table: n,
					revision: r
				}, h) {
					let t = this.#n.get(e).state.publication, i = h.read(n);
					p.value = h.equals(t.value, i) ? t : Object.freeze({
						value: i,
						revision: r
					});
				}
			}
		} catch (t) {
			p = Zl(e, t, r);
		}
		return t.cache = {
			dependencies: l,
			result: p
		}, p;
	}
};
//#endregion
//#region ../core/src/data/columnar/expressions/compile.js
function $l(e) {
	return {
		type: "Identifier",
		name: e
	};
}
function eu(e) {
	let t = e.property, n;
	if (!e.computed && t.type === "Identifier") n = t.name;
	else if (t.type === "Literal" && (typeof t.value == "string" || typeof t.value == "number")) n = String(t.value);
	else return;
	let r = e.object;
	if (r.type === "Identifier" && r.name === "datum") return [n];
	if (r.type === "MemberExpression") {
		let e = eu(r);
		if (e) return [...e, n];
	}
}
function tu(e, t, n) {
	let r = {}, i = [], a = -1, o = 0;
	for (let s of t) {
		let t = G(e, [s], n), c = U(e, s);
		(!c || Ii(e, c) !== void 0) && i.push((e) => {
			(!c || !bi(c, e)) && t(e);
		});
		let l = -1, u;
		Object.defineProperty(r, s, {
			enumerable: !0,
			get() {
				return l !== o && (u = t(a), l = o), u;
			}
		});
	}
	return (e) => {
		for (let t of i) t(e);
		return a = e, o++, r;
	};
}
function nu(e, t, n = {}, r) {
	let i;
	try {
		i = p(e);
	} catch (t) {
		throw Error(`Invalid expression: ${e}, ${t.message}`, { cause: t });
	}
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = [], c = /* @__PURE__ */ new WeakSet(), l = /* @__PURE__ */ new WeakSet(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
	i.visit((e) => {
		if (e.type === "Identifier") u.add(e.name), e.name === "datum" && s.push(e);
		else if (e.type === "MemberExpression") {
			let t = eu(e);
			t ? (e.object.type === "MemberExpression" ? l.add(e.object) : c.add(e.object), a.set(e, { path: t })) : e.computed && e.object.type === "Identifier" && e.object.name === "datum" && e.property.type === "Identifier" && o.set(e, e.property.name), e.computed || c.add(e.property);
		} else e.type === "Property" ? c.add(e.key) : e.type === "CallExpression" && e.callee.type === "Identifier" && (d.add(e.callee.name), c.add(e.callee));
	});
	let f = 0;
	function m() {
		let e;
		do
			e = `__column${f++}`;
		while (u.has(e));
		return e;
	}
	let h = o.size ? b(e) : void 0;
	for (let [e, t] of o) h.globals.includes(t) && (a.set(e, { parameter: t }), c.add(e.object));
	let g = s.some((e) => !c.has(e)), _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
	for (let [e, t] of a) {
		if (g || l.has(e)) continue;
		"path" in t && _.add(t.path[0]);
		let n = JSON.stringify(t);
		v.has(n) || v.set(n, {
			...t,
			slot: m()
		}), e.object = $l(v.get(n).slot), e.property = $l("datum"), e.computed = !0;
	}
	let y = ee({
		constants: {},
		globalvar: (e) => e,
		functions: () => Object.fromEntries(Array.from(d, (e) => [e, e]))
	});
	function b(n) {
		let r;
		try {
			r = t(n, void 0, { diagnosticSource: e });
		} catch (t) {
			let n = `Invalid expression: ${e}, `;
			throw t.message.startsWith(n) ? t : Error(n + t.message, { cause: t });
		}
		if (!r.createEvaluator) throw Error("The expression compiler must supply an evaluator factory.");
		return r;
	}
	g && (h ??= b(e));
	let x = g ? h : b(y(i).code), S = new Set(v.values().map(({ slot: e }) => e)), C = h ?? x, w = C.globals.filter((e) => !S.has(e)), T = w.filter((e) => Object.hasOwn(n, e)), E = Array.from(/* @__PURE__ */ new Set([...w.filter((e) => !Object.hasOwn(n, e)), ...C.dependencies ?? []])), D = r && !g ? x.createBlockEvaluator?.(r) : void 0, O = r === "filter" && i.type === "BinaryExpression" && (i.operator === "===" || i.operator === "!==") && [i.left, i.right].every((e) => e.type === "Literal" || e.type === "Identifier" || e.type === "MemberExpression" && a.has(e)), k = r === "formula" && i.type === "CallExpression" && i.callee.type === "Identifier" && (i.callee.name === "lower" || i.callee.name === "upper") && i.arguments.length === 1 && i.arguments[0].type === "MemberExpression" && a.has(i.arguments[0]), A = (O || k) && v.size === 1 && v.values().next().value, te = A && "path" in A && A.path.length === 1 ? A : void 0;
	function j(t) {
		let n = `Error evaluating expression: ${e}, `;
		return t.message.startsWith(n) ? t : Error(n + t.message, { cause: t });
	}
	function ne(t, r, i, a, s) {
		let c = { ...r };
		for (let t of T) {
			let r = n[t];
			if (!Object.hasOwn(i, r)) throw Error(`Facet value "${t}" is unavailable for expression: ${e}`);
			c[t] = i[r];
		}
		let l = a && te && Li(t, te.path[0]);
		if (l && l.dictionary.length <= Math.min(256, H(t))) {
			let { codes: e, dictionary: n, validity: r } = l, i = r ? [...n, null] : n;
			c[te.slot] = i;
			let a = x.createEvaluator(c), o = O ? Uint8Array.from(i, (e, t) => Number(!!a(t))) : i.map((e, t) => a(t));
			if (O && !r) {
				let { selection: n } = t, r = H(t);
				return { run() {
					let t = new Uint32Array(r), i = 0;
					if (n) for (let a = 0; a < r; a++) {
						let r = n[a];
						o[e[r]] && (t[i++] = r);
					}
					else for (let n = 0; n < r; n++) o[e[n]] && (t[i++] = n);
					return t.subarray(0, i);
				} };
			}
			if (k && !t.selection && !r && o.every((e) => typeof e == "string")) {
				let t = fi(e, Object.freeze(o));
				return { run: () => t };
			}
			return { evaluate: r ? (t) => o[wi(r, t) ? e[t] : n.length] : (t) => o[e[t]] };
		}
		let u = (e) => {
			if (typeof e != "string") return;
			let n = U(t, e);
			if (n && Ii(t, n) === void 0) return n;
		}, d = !g && _.values().every(u);
		if (d && v.values().every((e) => {
			let n = "path" in e ? Bi(t, e.path) : u(c[e.parameter]), r = Pi(n) ?? n;
			return !Array.isArray(r) && !ArrayBuffer.isView(r) ? !1 : (c[e.slot] = r, !0);
		})) {
			if (a && D) return { run() {
				try {
					return D(c, t.length, t.selection);
				} catch (e) {
					throw j(e);
				}
			} };
			let e = x.createEvaluator(c);
			return { evaluate(t) {
				try {
					return e(t);
				} catch (e) {
					throw j(e);
				}
			} };
		}
		h ??= b(e);
		let f = h.createEvaluator(c), p = _;
		if (o.size) {
			p = d ? new Set(_) : void 0;
			for (let e of o.values()) {
				let t = c[e];
				if (!p || typeof t != "string" || !u(t)) {
					p = void 0;
					break;
				}
				p.add(t);
			}
		}
		let m = g || !p ? (e) => ki(t, e) : tu(t, p, s);
		return { evaluate: (e) => f(m(e)) };
	}
	return {
		parameters: E,
		indexedFields: D && !te ? v.values().flatMap((e) => "path" in e && e.path.length === 1 ? [e.path[0]] : []).toArray() : void 0,
		readsDatum: g || v.size > 0,
		bind(e, t, n = {}, r) {
			return ne(e, t, n, !1, r).evaluate;
		},
		prepareBlock(e, t, n = {}) {
			return ne(e, t, n, !0);
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/ordering.js
var ru = /* @__PURE__ */ new WeakMap();
function iu(e, t) {
	return ru.set(e, t), e;
}
function au(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function ou(e, t) {
	let n = ru.get(e)?.numericOrder;
	return n && n.descending === t.descending && au(n.path, t.path);
}
function su(e, t) {
	let n = ru.get(e)?.contiguous;
	if (n && t.length >= (n.uniquePrefixLength ?? n.keys.length) && t.length <= n.keys.length && t.every((e, t) => au(e, n.keys[t]))) return n;
}
function cu(e, t, { writtenFields: n = [], filtered: r = !1 } = {}) {
	for (let i = 0; i < e.length; i++) {
		let a = ru.get(e[i]);
		if (!a) continue;
		let { numericOrder: o, contiguous: s } = a;
		o && n.includes(o.path[0]) && (o = void 0), s?.keys.some(([e]) => n.includes(e)) && (s = void 0), s?.ends && r && (t[i].blocks.length !== e[i].blocks.length || t[i].blocks.some((t, n) => t !== e[i].blocks[n])) && (s = {
			...s,
			ends: void 0
		}), o === a.numericOrder && s === a.contiguous ? iu(t[i], a) : (o || s) && iu(t[i], {
			numericOrder: o,
			contiguous: s
		});
	}
	return t;
}
//#endregion
//#region ../core/src/data/columnar/transforms/filter.js
var lu = /* @__PURE__ */ new Uint32Array();
function uu(e, t) {
	let n = Ui(e, t);
	return ArrayBuffer.isView(n) && typeof n[0] == "number" ? n : void 0;
}
function du(e, t, { fields: { x: n, y: r }, empty: i }, a) {
	let o = uu(e, n ?? r), s = n != null && r != null, c = s ? uu(e, r) : void 0;
	if (!o || s && !c) return;
	let l = n == null ? a.y : a.x, u = s ? a.y : void 0, d = l?.[0], f = l?.[1], p = u?.[0], m = u?.[1];
	if (l && (typeof d != "number" || typeof f != "number") || u && (typeof p != "number" || typeof m != "number") || (!l || s && !u) && (i ?? !0)) return;
	if (!(d < f) || s && !(p < m)) return {
		...e,
		selection: lu
	};
	let { selection: h } = e, g = new Uint32Array(t), _ = 0;
	if (c && !h) for (let e = 0; e < t; e++) {
		let t = o[e], n = c[e];
		g[_] = e, _ += d <= t & +(t <= f) & p <= n & n <= m;
	}
	else for (let e = 0; e < t; e++) {
		let t = h ? h[e] : e, n = o[t];
		d <= n && n <= f && (!c || p <= c[t] && c[t] <= m) && (g[_++] = t);
	}
	return _ === t ? e : {
		...e,
		selection: g.subarray(0, _)
	};
}
function fu({ expr: e, interval: t, acceptsAllRows: n }, r, i) {
	let a = nu(e, r, i, "filter");
	return {
		name: "filter",
		parameters: a.parameters,
		indexedExpressionFields: a.indexedFields,
		run(e, r) {
			if (n?.(r)) return e;
			let i = t && r[t.param]?.intervals;
			return cu(e, V(e, (e, n) => {
				let o = H(e);
				if (!o) return e;
				let s = i && du(e, o, t, i);
				if (s) return s;
				let c = a.prepareBlock(e, r, n.metadata), l;
				if (c.run) l = c.run();
				else {
					let t = new Uint32Array(o), n = 0;
					for (let r = 0; r < o; r++) {
						let i = B(e, r);
						c.evaluate(i) && (t[n++] = i);
					}
					l = n === o ? t : t.subarray(0, n);
				}
				return l.length === o ? e : {
					...e,
					selection: l
				};
			}), { filtered: !0 });
		}
	};
}
function pu(e, t, n) {
	let r = t.length === 1 ? t[0] : void 0;
	return {
		name: "filter",
		parameters: [e],
		dictionaryKey: r,
		run(i, a) {
			let { values: o } = a[e];
			if (!o.size && n) return i;
			let s = /* @__PURE__ */ new Map();
			return cu(i, V(i, (e) => {
				let n = H(e);
				if (!n) return e;
				if (!o.size) return {
					...e,
					selection: lu
				};
				let { selection: i } = e, a = new Uint32Array(n), c = 0, l = r !== void 0 && Li(e, r);
				if (l && l.dictionary.length <= n) {
					let { codes: e, dictionary: t, validity: r } = l, u = s.get(t);
					u || (u = Uint8Array.from(t, (e) => +o.has(e)), s.set(t, u));
					for (let t = 0; t < n; t++) {
						let n = i ? i[t] : t;
						u[e[n]] && (!r || wi(r, n)) && (a[c++] = n);
					}
				} else {
					let r = G(e, t);
					for (let e = 0; e < n; e++) {
						let t = i ? i[e] : e;
						o.has(r(t)) && (a[c++] = t);
					}
				}
				return c === n ? e : {
					...e,
					selection: a.subarray(0, c)
				};
			}), { filtered: !0 });
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/formula.js
function mu({ expr: e, as: t }, n, r) {
	let i = nu(e, n, r, "formula"), a = { writtenFields: [t] };
	return {
		name: "formula",
		parameters: i.parameters,
		indexedExpressionFields: i.indexedFields,
		traceDictionaryInput: (e) => e === t ? void 0 : e,
		run(e, n) {
			return cu(e, V(e, (e, r) => {
				let a = Ai(e), o = H(a), s = o ? i.prepareBlock(a, n, r.metadata) : void 0, c;
				if (s?.run) c = s.run();
				else if (c = Array(a.length), s) {
					let { evaluate: e } = s, t = a.selection;
					if (t) for (let n of t) c[n] = e(n);
					else for (let t = 0; t < o; t++) c[t] = e(t);
				}
				return !a.selection && !di(c) && K(c), {
					...a,
					columns: {
						...a.columns,
						[t]: c
					}
				};
			}), a);
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/project.js
function hu({ fields: e, as: t, exclude: n }, r = W) {
	if (n !== void 0) {
		if (e !== void 0 || t !== void 0) throw Error("Project \"exclude\" cannot be used with \"fields\" or \"as\".");
		if (!Array.isArray(n) || n.some((e) => typeof e != "string")) throw Error("\"exclude\" requires an array of column names.");
		let r = new Set(n);
		return {
			name: "project",
			traceDictionaryInput: (e) => r.has(e) ? void 0 : e,
			run: (e) => V(e, (e) => {
				let t = { ...e.columns };
				for (let e of r) delete t[e];
				return {
					...e,
					columns: t
				};
			})
		};
	}
	if (!Array.isArray(e)) throw Error("Project requires either \"fields\" or \"exclude\".");
	if (t && t.length !== e.length) throw Error("\"fields\" and \"as\" have unequal lengths.");
	let i = e.map((e, t) => r(e, "fields", t)), a = t ?? i.map((t, n) => t.length === 1 ? t[0] : e[n]);
	return {
		name: "project",
		outputFields: a,
		traceDictionaryInput(e) {
			let t = i[a.lastIndexOf(e)];
			return t?.length === 1 ? t[0] : void 0;
		},
		run(e) {
			return V(e, (e) => {
				let t = Object.fromEntries(i.map((t, n) => {
					if (t.length === 1) return [a[n], zi(e, t[0], t.location)];
					let r = Bi(e, t);
					if (r && Ii(e, r) === void 0) return [a[n], r];
					let i = G(e, t), o = Array(e.length);
					for (let t = 0, n = H(e); t < n; t++) {
						let n = B(e, t);
						o[n] = i(n);
					}
					return [a[n], o];
				}));
				return {
					...e,
					columns: t
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/compactCounts.js
var gu = 65536;
function _u(e, t) {
	let n = U(e, t);
	if (n?.length === e.length) {
		if (n instanceof Uint8Array) return { codes: n };
		if (di(n) && !n.validity) return n;
	}
}
function vu({ codes: e, dictionary: t }, n) {
	let r = t?.length ?? 256;
	if (r > gu) return;
	let i = new Uint32Array(r), a = [];
	for (let t = 0, r = n?.length ?? e.length; t < r; t++) {
		let r = e[n ? n[t] : t], o = i[r]++;
		if (!o) {
			if (o !== 0) return;
			a.push(r);
		}
	}
	if (!t) return [a, a.map((e) => i[e])];
	let o = /* @__PURE__ */ new Map();
	for (let e of a) {
		let n = t[e];
		o.set(n, (o.get(n) ?? 0) + i[e]);
	}
	return [Array.from(o.keys()), Array.from(o.values())];
}
function yu(e, t, n, r) {
	let i = e.dictionary?.length ?? 256, a = t.dictionary?.length ?? 256, o = i * a;
	if (!o || o > Math.min(gu, r) || e.dictionary && new Set(e.dictionary).size !== i || t.dictionary && new Set(t.dictionary).size !== a) return;
	let s = new Uint32Array(o), c = /* @__PURE__ */ new Map();
	for (let o = 0; o < r; o++) {
		let r = n ? n[o] : o, l = e.codes[r], u = t.codes[r];
		if (!(l >= 0 && l < i && u >= 0 && u < a)) return;
		if (s[l * a + u]++) continue;
		let d = c.get(l);
		d || c.set(l, d = []), d.push(u);
	}
	let l = [
		[],
		[],
		[]
	];
	for (let [n, r] of c) for (let i of r) l[0].push(e.dictionary ? e.dictionary[n] : n), l[1].push(t.dictionary ? t.dictionary[i] : i), l[2].push(s[n * a + i]);
	return l;
}
function bu(e, t, n) {
	let r = H(e);
	if (r > 4294967295) return;
	let i = _u(e, t);
	if (!i) return;
	if (n === void 0) return vu(i, e.selection);
	let a = _u(e, n);
	if (a) return yu(i, a, e.selection, r);
}
//#endregion
//#region ../core/src/data/columnar/kernels/partitionRows.js
function xu(e, t, n, r) {
	let i = t === -1 ? null : e[t], a = n.get(i);
	return a === void 0 && n.set(i, a = r()), a;
}
function Su(e, t) {
	if (t.length === 0) return [e];
	let n = Array.from(Map.groupBy(e, t[0]).values());
	if (t.length === 1) return n;
	let r = !1, i = /* @__PURE__ */ new Map();
	for (let e = 1; e < t.length; e++) {
		let a = t[e], o = [];
		for (let e of n) {
			let t = a(e[0]), n = 1, r;
			for (; n < e.length && (r = a(e[n]), r === t || Number.isNaN(r) && Number.isNaN(t));) n++;
			if (n === e.length) o.push(e);
			else {
				i.set(t, e.slice(0, n)), i.set(r, [e[n]]);
				for (let t = n + 1; t < e.length; t++) {
					let n = e[t], r = a(n), o = i.get(r);
					o || i.set(r, o = []), o.push(n);
				}
				for (let e of i.values()) o.push(e);
				i.clear();
			}
		}
		r ||= n.length > 1 && o.length > n.length, n = o;
	}
	if (!r) return n;
	let a = /* @__PURE__ */ new Map();
	for (let e of n) a.set(e[0], e);
	n.length = 0;
	for (let t of e) {
		let e = a.get(t);
		e && (n.push(e), a.delete(t));
	}
	return n;
}
function Cu(e, t, n) {
	return n ? wu(e, n) : Tu(e, t);
}
function* wu(e, t) {
	let n = 0, r = 0, i = [];
	for (let a of e) i.push(a), ++n === t[r] && (yield i, i = [], r++);
	if (i.length || r !== t.length) throw Error("Group ends do not cover the facet's logical rows.");
}
function* Tu(e, t) {
	let n = Array(t.length), r = [];
	for (let i of e) {
		let e = !1;
		for (let r = 0; r < t.length; r++) {
			let a = t[r](i), o = n[r];
			a !== o && !(Number.isNaN(a) && Number.isNaN(o)) && (n[r] = a, e = !0);
		}
		e && r.length && (yield r, r = []), r.push(i);
	}
	r.length && (yield r);
}
//#endregion
//#region ../core/src/data/columnar/transforms/aggregate.js
var Eu = {
	valid: fo,
	sum: _o,
	min: nt,
	max: Dt,
	mean: ho,
	q1: (e) => St(e, .25),
	median: go,
	q3: (e) => St(e, .75),
	variance: po
}, Du = [];
function Ou(e, t) {
	for (let n of e) {
		let e = +n;
		e && (t += e);
	}
	return t;
}
function ku(e, t) {
	let n = Array(t.length), r = 0;
	for (let i = 0; i < t.length; i++) {
		let a = t[i], o = 0;
		for (let t = r; t < a; t++) {
			let n = e[t];
			n && (o += n);
		}
		n[i] = o, r = a;
	}
	return n;
}
function Au(e, t, n) {
	let r = t.map((t) => t.length === 1 ? Ui(e, t[0]) : void 0);
	if (!r.some((e) => e === void 0)) return {
		ends: n,
		columns: r.map((e) => {
			let t = Array(n.length);
			for (let r = 0; r < n.length; r++) {
				let i = e[r ? n[r - 1] : 0];
				t[r] = i === 0 ? 0 : i;
			}
			return t;
		})
	};
}
function ju(e, t, n) {
	let r = [], i = [], a = -Infinity, o = -Infinity;
	for (let s = 0; s < e.length; s += n) {
		let n = e[s], c = t[s];
		if (!Number.isFinite(n) || !Number.isFinite(c) || n < a || n === a && c <= o) return;
		a = n, o = c, r.push(n === 0 ? 0 : n), i.push(c === 0 ? 0 : c);
	}
	return {
		ends: Uint32Array.from(r, (e, t) => (t + 1) * n),
		columns: [r, i]
	};
}
function Mu() {
	return {
		children: /* @__PURE__ */ new Map(),
		count: 0,
		values: void 0,
		totals: void 0
	};
}
function Nu(e, { codes: t, dictionary: n, validity: r }, i, a, o) {
	let s = o.get(n);
	s || o.set(n, s = []);
	let { selection: c } = e;
	for (let o = 0, l = H(e); o < l; o += i) {
		let e = c ? c[o] : o, l = r && !wi(r, e) ? -1 : t[e], u = s[l] ??= xu(n, l, a, Mu);
		u.count += i;
	}
}
function Pu({ groupby: e = [], fields: t, ops: n, as: r }, i) {
	if (t && t.length !== n?.length) throw Error("Fields and ops must have the same length.");
	if (t && r && r.length !== t.length) throw Error("Fields and as must have the same length.");
	let a = e.map((e, t) => Vi(e, i?.("groupby", t))), o = t ? n : ["count"], s = o.length > 0 && o.every((e) => e === "sum"), c = t ? r ?? t.map((e, t) => `${n[t]}_${e}`) : ["count"], l = /* @__PURE__ */ new Map(), u = [], d = o.map((e, n) => {
		if (e === "count") return (e) => e.count;
		if (!Object.hasOwn(Eu, e)) throw Error(`Unknown aggregate operation "${e}".`);
		let r = t[n], a = l.get(r);
		return a === void 0 && (a = u.length, l.set(r, a), u.push(Vi(r, i?.("fields", n)))), (t) => {
			let n = t.values?.[a] ?? Du;
			return t.totals ? Ou(n, t.totals[a]) : Eu[e](n);
		};
	}), f = u.length === 0 && a.every((e) => e.length === 1) ? a.map(([e]) => e) : [], p = f.length === 1 ? f[0] : void 0, m = c.length === 1 && f.length > 0 && f.length <= 2, h = [...e, ...c], g;
	function _(e, t) {
		let n = U(e, a[0][0]), r = U(e, a[1][0]);
		g ??= /* @__PURE__ */ new WeakMap();
		let i = g.get(n);
		i || g.set(n, i = /* @__PURE__ */ new WeakMap());
		let o = i.get(r);
		return o?.width !== t && (o = {
			width: t,
			runs: ju(n, r, t)
		}, i.set(r, o)), o.runs;
	}
	function v(e) {
		if (!s) return;
		let t = u.map((t) => t.length === 1 ? U(e, t[0]) : void 0);
		if (t.every((t) => (t instanceof Float64Array || t instanceof Int32Array || t instanceof Uint32Array) && ArrayBuffer.isView(t) && t.length === e.length)) return t;
	}
	function y(e, n) {
		let r = su(e, a), i = Hi(n, a);
		if (m && i === 1 && !r?.ends) {
			let e = bu(n, f[0], f[1]);
			if (e) return e;
		}
		if (n.selection) return;
		let s = a.length === 1 || r?.prefixContiguous ? r?.ends : void 0, c = i > 1 && a.length === 2 && n.length <= 4294967295;
		if (!s && !c) return;
		let l = v(n);
		if (t && l?.length !== o.length) return;
		let u = (s && Au(n, a, s)) ?? (c && _(n, i));
		if (!u) return;
		let { columns: d, ends: p } = u, h = l ? l.map((e) => ku(e, p)) : [Array.from(p, (e, t) => e - (p[t - 1] ?? 0))];
		return [...d, ...h];
	}
	function b(e, t, n) {
		let r = Object.fromEntries(h.map((e, n) => [e, t[n]]));
		return {
			...e,
			blocks: [{
				length: n,
				columns: r
			}]
		};
	}
	function x(e) {
		if (a.length && e.blocks.length === 1) {
			let t = y(e, e.blocks[0]);
			if (t) return b(e, t, t[0].length);
		}
		let t = Mu(), n;
		for (let r of e.blocks) {
			let e = Hi(r, a), i = p !== void 0 && Li(r, p);
			if (i) {
				n ??= /* @__PURE__ */ new Map(), Nu(r, i, e, t.children, n);
				continue;
			}
			let o = a.map((e) => G(r, e)), s = u.map((e) => G(r, e)), c = v(r);
			for (let n = 0, i = H(r); n < i; n += e) {
				let i = B(r, n), a = t;
				for (let e of o) {
					let t = e(i);
					typeof t == "object" && t && !(a.children instanceof Be) && (a.children = new Be(a.children));
					let n = a.children.get(t);
					n || a.children.set(t, n = Mu()), a = n;
				}
				if (a.count += e, !s.length) continue;
				let l = i + e;
				if (c && !a.values && l <= r.length) {
					let e = a.totals ??= Array(c.length).fill(0);
					for (let t = 0; t < c.length; t++) {
						let n = c[t], r = e[t];
						for (let e = i; e < l; e++) {
							let t = n[e];
							t && (r += t);
						}
						e[t] = r;
					}
				} else {
					let e = a.values ??= u.map(() => []);
					for (let t = i; t < l; t++) for (let n = 0; n < s.length; n++) e[n].push(s[n](t));
				}
			}
		}
		let r = h.map(() => []), i = 0;
		function o(e, t, n = 0) {
			if (n < a.length) for (let [r, i] of e.children) t[n] = r, o(i, t, n + 1);
			else {
				for (let e = 0; e < n; e++) r[e].push(t[e]);
				for (let t = 0; t < d.length; t++) r[n + t].push(d[t](e));
				i++;
			}
		}
		return o(t, []), b(e, r, i);
	}
	return {
		name: "aggregate",
		dictionaryKey: p,
		run: (e) => e.map(x)
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/publish.js
function Fu({ dataset: e }) {
	return {
		name: `publish ${e}`,
		run(t) {
			if (t.some(({ key: e }) => e !== null)) throw Error(`Published dataset "${e}" must be an unpartitioned table.`);
			return t;
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/values.js
function Iu({ field: e }, t = W) {
	let n = t(e, "field");
	return {
		name: "values",
		run: (e) => e,
		output: {
			initial: Object.freeze([]),
			read(t) {
				let r = [];
				for (let { blocks: i } of t) for (let t of i) {
					let i = G(t, n);
					for (let n = 0, a = H(t); n < a; n++) {
						let a = i(B(t, n));
						if (typeof a != "string" && typeof a != "boolean" && !(typeof a == "number" && Number.isFinite(a))) throw Error(`The values transform requires a scalar field: "${e}".`);
						r.push(a);
					}
				}
				return Object.freeze(r);
			},
			equals(e, t) {
				return e.length === t.length && e.every((e, n) => e === t[n]);
			}
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/blockRows.js
function* Lu(e) {
	for (let t of e) for (let e = 0, n = H(t); e < n; e++) yield {
		block: t,
		index: B(t, e)
	};
}
function* Ru({ key: e, blocks: t }) {
	let n = 0, r = e === null ? t[0]?.file : void 0;
	if (e === null) for (let e = 1; e < t.length; e++) {
		let i = t[e].file;
		i !== r && (yield {
			file: r,
			blocks: t.slice(n, e)
		}, n = e, r = i);
	}
	yield {
		file: r,
		blocks: n ? t.slice(n) : t
	};
}
function zu(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n) => {
		let r = t.get(n.columns);
		return r === void 0 && (r = e(n), t.set(n.columns, r)), r;
	};
}
function Bu(e) {
	return zu((t) => G(t, e));
}
function Vu(e) {
	return zu((t) => e.map((e) => e && G(t, e)));
}
function Y(e) {
	let t = Bu(e);
	return ({ block: e, index: n }) => t(e)(n);
}
function Hu(e) {
	return Object.values(e.columns).some(di);
}
function Uu(e, t, n, r) {
	let { length: i } = e;
	if (i < 32) return;
	let a = t(e[0]);
	if (a.file === void 0 || !(r ?? Hu(a))) return;
	let o = /* @__PURE__ */ new Set([a]), s = a, c = 1;
	for (let n = 1; n < i; n++) {
		let r = t(e[n]);
		if (r !== s) {
			if (r.file !== a.file) return;
			o.add(r), s = r, c++;
		}
	}
	if (c < 32 || c * 32 < i) return;
	let l = Object.keys(a.columns), u = !1;
	for (let e of o) {
		let t = Object.entries(e.columns);
		if (e.root || t.length !== l.length) return;
		for (let [e, [n, r]] of t.entries()) {
			if (n !== l[e] || xi(r) || Oi(r)) return;
			u ||= di(r);
		}
	}
	if (!u) return;
	let d = [], f = Object.fromEntries(l.map((r) => {
		let s = Li(a, r)?.dictionary;
		if (s && o.values().every((e) => Li(e, r)?.dictionary === s)) {
			let a = gi(i, s.length), o;
			for (let s = 0; s < i; s++) {
				let c = n(e[s]), l = t(e[s]).columns[r];
				l.validity && !wi(l.validity, c) ? o = Ti(o, i, s) : a[s] = l.codes[c];
			}
			return [r, fi(a, s, o)];
		}
		let c = Array(i);
		return d.push({
			name: r,
			values: c,
			dense: !0
		}), [r, c];
	}));
	for (let r = 0; r < i; r++) {
		let { columns: i } = t(e[r]), a = n(e[r]);
		for (let e of d) {
			let t = i[e.name];
			bi(t, a) ? e.values[r] = _i(t, a) : e.dense = !1;
		}
	}
	for (let { dense: e, values: t } of d) e && K(t);
	return {
		length: i,
		file: a.file,
		columns: f
	};
}
function Wu(e, t, n) {
	return Gu(e, (e) => e.block, (e) => e.index, n, t);
}
function Gu(e, t, n, r, i) {
	let a = Uu(e, i ? (e) => i(t(e)) : t, n, r);
	if (a) return [a];
	let o = new Uint32Array(e.length), s = [], c = 0;
	for (; c < e.length;) {
		let r = t(e[c]), a = c;
		do
			o[a] = n(e[a]), a++;
		while (a < e.length && t(e[a]) === r);
		s.push({
			...i ? i(r) : r,
			selection: o.subarray(c, a)
		}), c = a;
	}
	return s;
}
//#endregion
//#region ../core/src/data/columnar/transforms/collect.js
function Ku(e, t = !0) {
	let n = e.reduce((e, t) => e + H(t), 0), r = t ? Array(n) : [];
	if (e.length === 1) {
		let [t] = e, n = t.selection;
		for (let e = 0; e < r.length; e++) r[e] = e;
		return {
			rows: r,
			bind(e) {
				let r = e(t);
				return n ? (e) => r(n[e]) : r;
			},
			select(e) {
				if (!e.length) return [];
				let r = new Uint32Array(e.length);
				if (n) for (let t = 0; t < r.length; t++) r[t] = n[e[t]];
				else r.set(e);
				return [{
					...t,
					selection: r
				}];
			}
		};
	}
	let i = new Uint32Array(n), a = new Uint32Array(n), o = e.some(Hu), s = 0;
	for (let n = 0; n < e.length; n++) {
		let o = e[n], c = H(o);
		i.fill(n, s, s + c);
		for (let e = 0; e < c; e++, s++) t && (r[s] = s), a[s] = B(o, e);
	}
	return {
		rows: r,
		bind(t) {
			let n = e.map(t);
			return (e) => n[i[e]](a[e]);
		},
		select(t) {
			return Gu(t, (t) => e[i[t]], (e) => a[e], o);
		}
	};
}
function qu(e, { codes: t, dictionary: n, validity: r }, i) {
	let a = Array(n.length), o = /* @__PURE__ */ new Map(), s = e.selection;
	for (let i = 0, c = H(e); i < c; i++) {
		let e = s ? s[i] : i, c = !r || wi(r, e) ? t[e] : -1, l = a[c];
		l || (a[c] = l = xu(n, c, o, () => [])), l.push(e);
	}
	return Array.from(o, ([t, n]) => (i?.(n), {
		key: [t],
		blocks: [{
			...e,
			selection: Uint32Array.from(n)
		}]
	}));
}
function Ju(e, t) {
	let n = e.map((e) => Ui(e, t));
	if (!n.every((e) => e instanceof Uint32Array)) return;
	if (e.length === 1 && !e[0].selection) return n[0];
	let r = new Uint32Array(e.reduce((e, t) => e + H(t), 0)), i = 0;
	for (let t = 0; t < e.length; t++) {
		let { selection: a } = e[t], o = n[t];
		if (a) for (let e of a) r[i++] = o[e];
		else r.set(o, i), i += o.length;
	}
	return r;
}
function Yu(e, t) {
	for (let n = 1; n < e.length; n++) if (t ? e[n - 1] < e[n] : e[n - 1] > e[n]) return !1;
	return !0;
}
function Xu(e, t, n) {
	let r = n ? Infinity : -Infinity;
	for (let i of e) {
		let e = t(i);
		if (!Number.isFinite(e) || (n ? e > r : e < r)) return !1;
		r = e;
	}
	return !0;
}
function Zu(e, t) {
	let n = Bu(e);
	return (r) => {
		let i = U(r, e[0]);
		if (!hi(i)) return n(r);
		if (t && !i.selection && H(r) === r.length) {
			let e = Ni(i);
			return (t) => e[t];
		}
		let a = n(r);
		if (Pi(i)) return a;
		let o = /* @__PURE__ */ new Map();
		return (e) => (o.has(e) || o.set(e, a(e)), o.get(e));
	};
}
function Qu(e, t, n) {
	let r = Array.isArray(e.field) ? e.field : [e.field], i = r.map((n, r) => t(n, "field", r, e)), a = i.map((e, t) => Zu(e, n && t === 0 && e.length === 1)), o = Array.isArray(e.order) ? e.order[0] : e.order, s = e.numeric !== !1 && i.length === 1 && i[0].length === 1 && !r[0].includes(".") ? {
		path: i[0],
		descending: o === "descending"
	} : void 0;
	return {
		numericOrder: s,
		numericReader: s && a[0],
		compare(t) {
			let n = a.map(t);
			if (s) {
				let e = n[0], t = s.descending ? -1 : 1;
				return (n, r) => t * (e(n) - e(r));
			}
			return er(n.map((e) => Jn(e, [])), e.order);
		}
	};
}
function $u(e, t) {
	let n = e.compare(t), r = e.numericReader && t(e.numericReader), i = e.numericOrder?.descending ?? !1;
	return (e) => {
		(!r || !Xu(e, r, i)) && e.sort(n);
	};
}
function ed({ groupby: e = [], sort: t } = {}, n = W) {
	let r = t && Qu(t, n, !e.length), i = e.map((e, t) => n(e, "groupby", t)), a = i.map(Bu), o = i.length === 1 && i[0].length === 1 ? i[0][0] : void 0;
	return {
		name: "collect",
		run(e) {
			if (a.length) {
				let t = e.flatMap(({ blocks: e }) => e);
				if (o !== void 0 && t.length === 1) {
					let e = t[0], n = Li(e, o);
					if (n && n.dictionary.length <= 256) return qu(e, n, r && $u(r, (t) => t(e)));
				}
				let n = Ku(t), i = a.map(n.bind), s = r && $u(r, n.bind), c = /* @__PURE__ */ new Map();
				for (let e of Su(n.rows, i)) {
					let t = i.map((t) => t(e[0])), n = JSON.stringify(t), r = c.get(n);
					c.set(n, {
						key: r?.key ?? t,
						rows: e
					});
				}
				return Array.from(c.values(), ({ key: e, rows: t }) => (s?.(t), {
					key: e,
					blocks: n.select(t)
				}));
			}
			return r ? e.map((e) => {
				if (r.numericOrder && ou(e, r.numericOrder)) return e;
				let t = r.numericOrder, n = t && Ju(e.blocks, t.path[0]);
				if (n && n.length >= 2) {
					if (Yu(n, t.descending)) return e;
					let r = Ku(e.blocks, !1);
					return {
						...e,
						blocks: r.select(sn(n, t.descending))
					};
				}
				let i = Ku(e.blocks);
				return i.rows.length < 2 ? e : {
					...e,
					blocks: i.select(i.rows.sort(r.compare(i.bind)))
				};
			}) : e;
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/lookup.js
function td(e, t, n) {
	let r = e;
	for (let e of t) {
		let t = r.children.get(e);
		if (!t) {
			if (!n) return;
			t = { children: /* @__PURE__ */ new Map() }, r.children.set(e, t);
		}
		r = t;
	}
	if (n) {
		if (r.match) throw Error(`Duplicate lookup key ${JSON.stringify(t)}.`);
		r.match = n;
	}
	return r.match;
}
function nd({ key: e, fields: t, values: n, as: r, default: i = null }, { side: a = "lookup", self: o = !1 } = {}, s = W) {
	let c = [e].flat(), l = [t ?? e].flat();
	if (!c.length || c.length !== l.length) throw Error("The \"fields\" and \"key\" properties must have the same nonzero number of fields.");
	if (n?.length === 0 || r && r.length !== n?.length) throw Error("Lookup \"as\" must name each explicit, nonempty \"values\" field.");
	let u = c.map((e, t) => Y(s(e, "key", t))), d = l.map((e, n) => s(e, t ? "fields" : "key", n)), f = c.length === 1, p = i ?? null, m = p && typeof p == "object" ? () => structuredClone(p) : () => p;
	function h(e) {
		let t = f && e.length === 1 ? e[0] : void 0, i = f ? /* @__PURE__ */ new Map() : void 0, a = f ? void 0 : { children: /* @__PURE__ */ new Map() }, o;
		for (let n of Lu(e)) if (o ??= n, i) {
			let e = u[0](n);
			if (i.has(e)) throw Error(`Duplicate lookup key ${JSON.stringify([e])}.`);
			i.set(e, t ? n.index : n);
		} else td(a, u.map((e) => e(n)), n);
		let l = n;
		if (!l && o) {
			let e = Object.keys(o.block.columns).filter((e) => bi(o.block.columns[e], o.index));
			if (c.some((t) => !e.includes(t))) throw Error("Omitting \"values\" requires top-level lookup key fields.");
			l = e.filter((e) => !c.includes(e));
		}
		return {
			singleIndex: i,
			tupleIndex: a,
			positionalBlock: t,
			names: r ?? l ?? [],
			bindValues: Vu((l ?? []).map((e, t) => n ? s(e, "values", t) : [e]))
		};
	}
	function g(e, { singleIndex: t, tupleIndex: r, positionalBlock: i, names: a, bindValues: s }) {
		let c = H(e);
		if (!c || !a.length) return e;
		if (!o || n) for (let t of a) {
			let n = U(e, t);
			for (let r = 0; n && r < c; r++) if (bi(n, B(e, r))) throw Error(`Lookup output field "${t}" already exists in primary data.`);
		}
		let l = a.map(() => Array(e.length));
		if (i) {
			let n = G(e, d[0]), r;
			for (let a = 0; a < c; a++) {
				let o = B(e, a), c = t.get(n(o));
				c !== void 0 && (r ??= s(i));
				for (let e = 0; e < l.length; e++) l[e][o] = c === void 0 ? m() : r[e](c);
			}
		} else {
			let n = d.map((t) => G(e, t)), i = t ? (e) => t.get(n[0](e)) : (e) => td(r, n.map((t) => t(e))), a, o;
			for (let t = 0; t < c; t++) {
				let n = B(e, t), r = i(n);
				r && a !== r.block && (a = r.block, o = s(a));
				for (let e = 0; e < l.length; e++) l[e][n] = r ? o[e](r.index) : m();
			}
		}
		if (!e.selection) for (let e of l) K(e);
		return {
			...e,
			columns: {
				...e.columns,
				...Object.fromEntries(a.map((e, t) => [e, l[t]]))
			}
		};
	}
	let _ = /* @__PURE__ */ new WeakMap();
	return {
		name: "lookup",
		run(e, t, n) {
			if (o) return e.map((e) => ({
				...e,
				blocks: Ru(e).flatMap(({ blocks: e }) => {
					let t = h(e);
					return e.map((e) => g(e, t));
				}).toArray()
			}));
			let r = n[a];
			if (!r) throw Error(`Lookup needs the "${a}" side relation.`);
			let i = _.get(r);
			return i || (i = h(r.flatMap(({ blocks: e }) => e)), _.set(r, i)), cu(e, V(e, (e) => g(e, i)), { writtenFields: i.names });
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/flatten.js
function rd(e, t) {
	let { root: n } = e;
	if (!n && !e.length) return e;
	if (!n) throw Error("Root Flatten requires list rows.");
	let r = [], i = [];
	for (let t = 0, a = H(e); t < a; t++) {
		let a = B(e, t);
		for (let e = 0, t = Si(n, a); e < t; e++) r.push(Ci(n, a, e)), i.push(e);
	}
	let a = Oi(n.values) && !n.values.presence ? n.values : vi(r.length, Wi(r.map((e) => _i(n.values, e))).columns), o = a === n.values ? ji(a.fields, r) : a.fields;
	return {
		length: r.length,
		file: e.file,
		columns: t ? {
			...o,
			[t]: i
		} : o
	};
}
function id({ fields: e, as: t = e, index: n }, r = W) {
	if (!e) return {
		name: "flatten",
		run: (e) => V(e, (e) => rd(e, n))
	};
	let i = [e].flat().map((e, t) => r(e, "fields", t)), a = [t].flat();
	if (!i.length || a.length !== i.length) throw Error("Flatten \"fields\" and \"as\" must have the same nonzero length.");
	return {
		name: "flatten",
		run(e) {
			return V(e, (e) => {
				let t = i.map((t) => {
					let n = Bi(e, t);
					return xi(n) ? { column: n } : { read: G(e, t) };
				}), r = t.map(() => []), o = [], s = n ? [] : void 0, c = Array(t.length), l = Array(t.length);
				for (let n = 0, i = H(e); n < i; n++) {
					let i = B(e, n);
					for (let e = 0; e < t.length; e++) {
						let { column: n, read: r } = t[e];
						if (n) l[e] = Si(n, i);
						else {
							let t = r(i);
							c[e] = t, l[e] = t?.length ?? 0;
						}
					}
					for (let e = 0; e < l[0]; e++) {
						o.push(i), s?.push(e);
						for (let n = 0; n < t.length; n++) {
							let { column: a } = t[n], o = e < l[n];
							r[n].push(a ? o ? Ci(a, i, e) : -1 : o ? c[n][e] : null);
						}
					}
				}
				let u = Object.fromEntries(a.map((e, n) => {
					let { column: i } = t[n];
					return i || K(r[n]), [e, i ? Ei(i.values, r[n]) : r[n]];
				})), d = ji(e.columns, o);
				return {
					length: o.length,
					file: e.file,
					columns: {
						...d,
						...u,
						...n ? { [n]: s } : {}
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/expandBlock.js
function ad(e, t, n, { copyFields: r, fixedFileShape: i = !1 } = {}) {
	return {
		name: e,
		run(e) {
			let a = /* @__PURE__ */ new WeakMap();
			return V(e, (e, o) => {
				let s = n(e), c = [], l = t.map(() => []), u = -1, d = (...e) => {
					for (let t = 0; t < e.length; t++) l[t][c.length] = e[t];
					c.push(u);
				};
				for (let t = 0, n = H(e); t < n; t++) u = B(e, t), s(u, d);
				let f = r ?? Object.keys(e.columns), p;
				if (i && c.length) {
					let t = a.get(o);
					t || a.set(o, t = /* @__PURE__ */ new Map());
					let n = t.get(e.file);
					n || (n = f.filter((t) => Object.hasOwn(e.columns, t) && bi(e.columns[t], c[0])), t.set(e.file, n)), p = Object.fromEntries(n.map((t) => {
						let n = e.columns[t];
						return [t, n ? Ei(n, c, !0) : Array(c.length).fill(void 0)];
					}));
				} else {
					let t = r ? Object.fromEntries(f.filter((t) => Object.hasOwn(e.columns, t)).map((t) => [t, e.columns[t]])) : e.columns;
					p = { ...ji(t, c) };
				}
				for (let e = 0; e < t.length; e++) if (t[e] !== void 0 && (l[e].length || !Object.hasOwn(p, t[e]))) {
					let n = p[t[e]], r = l[e];
					r.length = c.length;
					for (let e = 0; n && e < r.length; e++) !Object.hasOwn(r, e) && bi(n, e) && (r[e] = _i(n, e));
					p[t[e]] = r;
				}
				return {
					length: c.length,
					columns: p,
					file: e.file
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/flattenDelimited.js
function od({ field: e, separator: t, as: n = e }, r = W) {
	let i = [e].flat().map((e, t) => r(e, "field", t)), a = [t].flat(), o = [n].flat();
	if (!i.length || i.length !== o.length || i.length !== a.length) throw Error("FlattenDelimited \"field\", \"separator\", and \"as\" must have matching lengths.");
	return ad("flattenDelimited", o, (e) => {
		let t = i.map((t) => G(e, t));
		return (e, n) => {
			let r = t.map((t) => t(e));
			if (r.some((e) => !e)) return;
			let i = r.map((e, t) => e.split(a[t])), o = i[0].length;
			if (i.some((e) => e.length !== o)) throw Error("Mismatching number of elements in the fields to be split.");
			for (let e = 0; e < o; e++) n(...i.map((t) => t[e]));
		};
	});
}
//#endregion
//#region ../core/src/data/columnar/transforms/flattenSequence.js
function sd({ field: e = "sequence", as: t = ["pos", "sequence"] } = {}, n = W) {
	let r = n(e, "field");
	return ad("flattenSequence", t, (e) => {
		let t = G(e, r);
		return (e, n) => {
			let r = t(e);
			for (let e = 0; e < r.length; e++) n(e, r.charAt(e));
		};
	});
}
//#endregion
//#region ../core/src/data/columnar/kernels/numberExtractor.js
var cd = 48;
function* ld(e, t = ",") {
	let n = t.charCodeAt(0), r = 0;
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i == n ? (yield r, r = 0) : r = r * 10 + i - cd;
	}
	yield r;
}
//#endregion
//#region ../core/src/data/columnar/transforms/flattenCompressedExons.js
function ud({ exons: e = "exons", start: t = "start", as: n = ["exonStart", "exonEnd"] } = {}, r = W) {
	let i = r(e, "exons"), a = r(t, "start");
	return ad("flattenCompressedExons", n, (e) => {
		let t = G(e, i), n = G(e, a);
		return (e, r) => {
			let i = n(e), a = !1;
			for (let n of ld(t(e))) {
				let e = i + n;
				a && r(i, e), i = e, a = !a;
			}
		};
	});
}
//#endregion
//#region ../core/src/data/columnar/kernels/cigarUtils.js
var dd = {
	M: {
		consumesQuery: !0,
		consumesReference: !0,
		cigarType: "aligned"
	},
	I: {
		consumesQuery: !0,
		consumesReference: !1,
		cigarType: "insertion"
	},
	D: {
		consumesQuery: !1,
		consumesReference: !0,
		cigarType: "deletion"
	},
	N: {
		consumesQuery: !1,
		consumesReference: !0,
		cigarType: "skip"
	},
	S: {
		consumesQuery: !0,
		consumesReference: !1,
		cigarType: "softClip"
	},
	H: {
		consumesQuery: !1,
		consumesReference: !1,
		cigarType: "hardClip"
	},
	P: {
		consumesQuery: !1,
		consumesReference: !1,
		cigarType: "padding"
	},
	"=": {
		consumesQuery: !0,
		consumesReference: !0,
		cigarType: "aligned"
	},
	X: {
		consumesQuery: !0,
		consumesReference: !0,
		cigarType: "aligned"
	}
}, fd = /([0-9]+)([MIDNSHP=X])/g;
function pd(e) {
	if (typeof e != "string" || e.length == 0) throw Error(`Malformed CIGAR string: ${JSON.stringify(e)}`);
	if (e === "*") return [];
	let t = [], n = 0, r;
	for (fd.lastIndex = 0; (r = fd.exec(e)) !== null;) {
		if (r.index !== n) throw Error(`Malformed CIGAR string: ${e}`);
		let i = Number(r[1]);
		if (i <= 0) throw Error(`Malformed CIGAR string: ${e}`);
		t.push({
			op: r[2],
			length: i
		}), n = fd.lastIndex;
	}
	if (n !== e.length) throw Error(`Malformed CIGAR string: ${e}`);
	return t;
}
function* md(e, t) {
	if (!Number.isFinite(t)) throw Error(`Invalid CIGAR start coordinate: ${t}`);
	let n = t, r = 0;
	for (let { op: t, length: i } of pd(e)) {
		let e = dd[t], a = n, o = r;
		e.consumesReference && (n += i), e.consumesQuery && (r += i), yield {
			cigarOp: t,
			cigarLength: i,
			cigarStart: a,
			cigarEnd: n,
			readStart: o,
			readEnd: r,
			cigarType: e.cigarType
		};
	}
}
//#endregion
//#region ../core/src/data/columnar/transforms/flattenCigar.js
function hd({ start: e = "start", cigar: t = "cigar", copyFields: n } = {}, r = W) {
	let i = [
		"cigarOp",
		"cigarStart",
		"cigarEnd",
		"cigarLength",
		"readStart",
		"readEnd",
		"cigarType"
	], a = r(e, "start"), o = r(t, "cigar");
	return ad("flattenCigar", i, (e) => {
		let t = G(e, a), n = G(e, o);
		return (e, r) => {
			let i = t(e);
			if (!Number.isFinite(i)) throw Error(`Invalid CIGAR start coordinate: ${i}`);
			let a = n(e);
			if (typeof a != "string" || !a.length) throw Error(`Malformed CIGAR string: ${JSON.stringify(a)}`);
			for (let e of md(a, i)) r(e.cigarOp, e.cigarStart, e.cigarEnd, e.cigarLength, e.readStart, e.readEnd, e.cigarType);
		};
	}, {
		copyFields: n,
		fixedFileShape: !0
	});
}
//#endregion
//#region ../core/src/data/columnar/kernels/mdUtils.js
var gd = /[0-9]/, _d = /[A-Z]/;
function vd(e) {
	if (typeof e != "string" || e.length == 0) throw Error(`Malformed MD tag: ${JSON.stringify(e)}`);
	let t = [], n = 0, r = 0;
	for (; n < e.length;) {
		if (!gd.test(e[n])) throw Error(`Malformed MD tag: ${e}`);
		let i = n;
		for (; n < e.length && gd.test(e[n]);) n++;
		if (r += Number(e.slice(i, n)), n < e.length) {
			if (e[n] == "^") {
				n++;
				let i = n;
				for (; n < e.length && _d.test(e[n]);) n++;
				if (n == i) throw Error(`Malformed MD tag: ${e}`);
				let a = e.slice(i, n);
				t.push({
					type: "deletion",
					refOffset: r,
					refBases: a
				}), r += a.length;
			} else if (_d.test(e[n])) t.push({
				type: "mismatch",
				refOffset: r,
				refBase: e[n]
			}), n++, r++;
			else throw Error(`Malformed MD tag: ${e}`);
			if (n == e.length) throw Error(`Malformed MD tag: ${e}`);
		}
	}
	return t;
}
//#endregion
//#region ../core/src/data/columnar/transforms/alignmentMismatches.js
function yd({ start: e = "start", cigar: t = "cigar", sequence: n = "seq", quality: r = "qual", md: i = "md", copyFields: a } = {}, o = W) {
	let s = [
		"mismatchStart",
		"mismatchEnd",
		"readOffset",
		"base",
		"refBase",
		"baseQuality"
	], c = [
		o(e, "start"),
		o(t, "cigar"),
		o(n, "sequence"),
		o(i, "md")
	], l = o(r, "quality");
	return ad("alignmentMismatches", s, (e) => {
		let [t, n, r, i] = c.map((t) => G(e, t)), a = U(e, l[0]), o = l.length === 1 && xi(a) ? a : void 0, s = G(e, l);
		return (e, c) => {
			let u = n(e);
			if (typeof u != "string" || !u.length) throw Error(`Malformed CIGAR string: ${JSON.stringify(u)}`);
			if (u === "*") return;
			let d = t(e);
			if (!Number.isFinite(d)) throw Error(`Invalid CIGAR start coordinate: ${d}`);
			let f = i(e);
			if (typeof f != "string" || !f.length) throw Error("alignmentMismatches requires the MD tag");
			let p = new Map(vd(f).flatMap((e) => e.type === "mismatch" ? [[e.refOffset, e.refBase]] : [])), m = !o && a && bi(a, e) ? l.length === 1 ? _i(a, e) : s(e) : void 0, h = (t, n, i) => {
				let a = r(e);
				if (typeof a != "string") throw Error("alignmentMismatches requires read sequence");
				let s = a[n];
				if (typeof s != "string") throw Error(`Read sequence is too short for mismatch offset: ${n}`);
				let l = [
					t,
					t + 1,
					n,
					s,
					i
				], u;
				o ? u = Mi(o, e, n) : Array.isArray(m) && (u = m[n]), u != null && l.push(u), c(...l);
			};
			for (let e of md(u, d)) if (e.cigarOp === "M") for (let [t, n] of p) {
				let r = d + t;
				r >= e.cigarStart && r < e.cigarEnd && h(r, e.readStart + r - e.cigarStart, n);
			}
			else if (e.cigarOp === "X") for (let t = 0; t < e.cigarLength; t++) {
				let n = e.cigarStart + t, r = p.get(n - d);
				if (r === void 0) throw Error("MD tag does not provide a reference base for X operation");
				h(n, e.readStart + t, r);
			}
		};
	}, {
		copyFields: a,
		fixedFileShape: !0
	});
}
//#endregion
//#region ../core/src/data/columnar/transforms/regexExtract.js
function bd({ field: e, regex: t, as: n, skipInvalidInput: r }, i = W) {
	let a = i(e, "field"), o = [n].flat(), s = new RegExp(t);
	return {
		name: "regexExtract",
		run(e) {
			return V(e, (e) => {
				let t = G(e, a), n = /* @__PURE__ */ new Map();
				for (let i = 0, a = H(e); i < a; i++) {
					let a = B(e, i), c = t(a);
					if (typeof c != "string") {
						if (r) continue;
						throw Error("Regex extract requires a string field.");
					}
					let l = s.exec(c);
					if (!l && !r) throw Error(`"${c}" does not match ${s}.`);
					if (l && l.length !== o.length + 1) throw Error("The number of RegEx groups and the length of \"as\" do not match.");
					for (let [t, r] of o.entries()) {
						let i = n.get(r);
						if (!i) {
							i = Array(e.length);
							let t = U(e, r);
							for (let n = 0; t && n < e.length; n++) bi(t, n) && (i[n] = _i(t, n));
							n.set(r, i);
						}
						i[a] = l?.[t + 1];
					}
				}
				return {
					...e,
					columns: {
						...e.columns,
						...Object.fromEntries(n)
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/regexFold.js
function xd({ columnRegex: e, asValue: t, skipRegex: n, asKey: r = "sample" }, i) {
	let a = [e].flat().map((e) => new RegExp(e)), o = [t].flat(), s = o.includes(r) ? void 0 : r;
	if (a.length !== o.length) throw Error("Lengths of \"columnRegex\" and \"asValue\" must match.");
	for (let e of a) if (RegExp("|" + e.source).exec("").length !== 2) throw Error(`Regex ${e} must have one capturing group.`);
	let c = n && new RegExp(n);
	function l(e) {
		let t = /* @__PURE__ */ new Map();
		for (let [n, r] of a.entries()) {
			let i = !1;
			for (let a of e) {
				let e = r.exec(a)?.[1];
				e !== void 0 && (i = !0, t.has(e) || t.set(e, []), t.get(e)[n] = a);
			}
			if (!i) throw Error(`No columns matching ${r} were found.`);
		}
		return {
			samples: t,
			dictionary: void 0,
			retained: e.filter((e) => !a.some((t) => t.test(e)) && !c?.test(e))
		};
	}
	return {
		name: "regexFold",
		dictionaryOutput: s,
		run(e) {
			let t = /* @__PURE__ */ new Map();
			return V(e, (e) => {
				let n = H(e);
				if (!n) return {
					length: 0,
					columns: {},
					file: e.file
				};
				let a = e.file ?? e, c = t.get(a);
				if (!c) {
					let n = B(e, 0);
					c = l(Object.keys(e.columns).filter((t) => bi(e.columns[t], n))), t.set(a, c);
				}
				let u = n * c.samples.size, d = [
					...c.retained,
					r,
					...o
				], f = c.retained.length, p = s !== void 0 && u >= 128 && n >= 8 && i?.(r) !== 0 ? gi(u, c.samples.size) : void 0, m = d.map((e, t) => t === f && p ? void 0 : Array(u));
				p && (c.dictionary ??= Object.freeze(Array.from(c.samples.keys())));
				let h = p ?? m[f], g = [], _ = [];
				for (let [t, n] of c.retained.entries()) {
					let r = U(e, n);
					(xi(r) || Oi(r) ? _ : g).push({
						values: m[t],
						read: yi(r)
					});
				}
				let v = Array.from(c.samples, ([t, n], r) => ({
					key: p ? r : t,
					reads: o.map((t, r) => yi(U(e, n[r])))
				})), y = 0;
				for (let t = 0; t < n; t++) {
					let n = B(e, t), r = y + v.length;
					for (let { values: e, read: t } of g) {
						let i = t(n);
						for (let t = y; t < r; t++) e[t] = i;
					}
					for (let { values: e, read: t } of _) for (let i = y; i < r; i++) e[i] = t(n);
					for (let { key: e, reads: t } of v) {
						h[y] = e;
						for (let e = 0; e < t.length; e++) m[f + 1 + e][y] = t[e](n);
						y++;
					}
				}
				for (let e of m) e && K(e);
				return {
					length: u,
					columns: Object.fromEntries(d.map((e, t) => [e, t === f && p ? fi(p, c.dictionary) : m[t]])),
					file: e.file
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/linearizeGenomicCoordinate.js
function Sd({ chrom: e, pos: t, as: n, offset: r = 0 }, i = "assembly", a = W) {
	let o = [n].flat(), s = [t].flat().map((e, t) => a(e, "pos", t)), c = [r].flat(), l = a(e, "chrom");
	if (s.length !== o.length || c.length !== 1 && c.length !== o.length) throw Error("Invalid coordinate input, output, or offset arity.");
	return {
		name: "linearizeGenomicCoordinate",
		parameters: [i],
		traceDictionaryInput: (e) => o.includes(e) ? void 0 : e,
		run(e, t) {
			let { totalSize: n, chromosomeOffsets: r } = t[i], a = n <= 4294967295, u = a ? Uint32Array : Float64Array;
			return V(e, (e) => {
				let t = G(e, l), n = s.map((t) => G(e, t)), i = o.map(() => new u(e.length));
				for (let o = 0, s = H(e); o < s; o++) {
					let s = B(e, o), l = t(s), u = r.get(l);
					if (u === void 0) throw Error(`Unknown chromosome/contig "${l}".`);
					for (let e = 0; e < n.length; e++) {
						let t = u + +n[e](s) - c[c.length === 1 ? 0 : e], r = i[e];
						a && t !== t >>> 0 && r instanceof Uint32Array && (r = i[e] = new Float64Array(r)), r[s] = t;
					}
				}
				return {
					...e,
					columns: {
						...e.columns,
						...Object.fromEntries(o.map((e, t) => [e, i[t]]))
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/identifier.js
function Cd(e = !1) {
	let t = new Je();
	return {
		name: "identifier",
		run(n) {
			return t.reset(), V(n, (n) => {
				if (e && U(n, "__uniqueId")) return n;
				let r = Ai(n), i = new Float64Array(r.length);
				for (let e = 0, n = H(r); e < n; e++) i[B(r, e)] = t.next();
				return {
					...r,
					columns: {
						...r.columns,
						[Te]: i
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/sample.js
function wd({ size: e = 500 } = {}, t = Math.random) {
	let n = e || 500;
	if (!Number.isInteger(n) || n < 1) throw Error("Sample size must be a positive integer.");
	return {
		name: "sample",
		run(e) {
			return e.map((e) => {
				if (e.blocks.reduce((e, t) => e + H(t), 0) <= n) return e;
				let r = new an(n, t), i = [];
				for (let t of Lu(e.blocks)) {
					let e = r.take();
					e >= 0 && (i[e] = t);
				}
				return {
					...e,
					blocks: Wu(i)
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/mergeFacets.js
var Td = 4096;
function Ed(e) {
	let t = Object.keys(e.columns), n = t.map((t) => e.columns[t]), r = !e.root && n.every((t) => !xi(t) && !Oi(t) && Ii(e, t) === void 0);
	return {
		block: e,
		names: t,
		columns: n,
		readers: n.some((e) => di(e) || hi(e)) ? n.map(yi) : void 0,
		shape: r ? JSON.stringify(t) : void 0
	};
}
function Dd(e, t) {
	for (; ++e.blockIndex < e.blocks.length;) {
		let n = e.blocks[e.blockIndex], r = H(n);
		if (r) return e.block = n, e.layout = Ed(n), e.offset = 0, e.count = r, e.read = t(n), !0;
	}
	return !1;
}
function Od(e, t) {
	return e.columns === t.columns && e.length === t.length && e.root === t.root;
}
function kd(e, t) {
	let n = new sr(), r = e.map((e) => ({
		blocks: e,
		blockIndex: -1,
		offset: 0,
		count: 0
	})), i = 0;
	for (let [e, a] of r.entries()) if (Dd(a, t)) {
		n.push(e, a.read(B(a.block, 0)));
		for (let e of a.blocks) i += H(e);
	}
	let a = new Uint32Array(i), o = [], s, c, l = 0, u = 0;
	function d() {
		let { block: e, names: t } = s;
		if (c) {
			let n = u - l, r = Object.fromEntries(t.map((e, t) => {
				let n = c[t];
				return K(n), [e, n];
			}));
			o.push({
				length: n,
				columns: r,
				file: e.file
			});
		} else o.push({
			...e,
			selection: a.subarray(l, u)
		});
	}
	let f;
	for (; (f = n.pop()) !== void 0;) {
		let e = r[f], i = e.block, o = e.layout;
		(!s || s.shape !== void 0 && u - l === Td || i !== s.block && (s.shape === void 0 || s.shape !== o.shape || s.block.file !== i.file)) && (s && d(), s = o, c = void 0, l = u);
		let p = B(i, e.offset++);
		if (!c && i !== s.block && !Od(i, s.block) && (c = s.columns.map((e, t) => {
			let n = [], r = s.readers?.[t];
			for (let t = l; t < u; t++) n[t - l] = r ? r(a[t]) : e[a[t]];
			return n;
		})), c) {
			if (o.readers) for (let e = 0; e < c.length; e++) c[e][u - l] = o.readers[e](p);
			else for (let e = 0; e < c.length; e++) c[e][u - l] = o.columns[e][p];
		} else a[u] = p;
		u++, (e.offset < e.count || Dd(e, t)) && n.push(f, e.read(B(e.block, e.offset)));
	}
	return s && d(), o;
}
function Ad({ field: e }, t = "groups") {
	let n = e === void 0 ? void 0 : Bu(W(e));
	return {
		name: "mergeFacets",
		parameters: [t],
		run(e, r) {
			let i = new Map(e.map((e) => [JSON.stringify(e.key), e.blocks]));
			return r[t].map(({ key: e, members: t }) => {
				let r = t.map((e) => i.get(JSON.stringify(e)) ?? []);
				return {
					key: e,
					blocks: n ? kd(r, n) : r.flat(),
					metadata: { sampleCount: t.length }
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/coverageSweep.js
var jd = class {
	#e = new sr();
	#t;
	#n = 0;
	constructor(e) {
		this.span = e;
	}
	add(e, t, n) {
		this.#r(e), this.#i(e), this.#n += n, this.#e.push(n, t);
	}
	flush() {
		this.#r(), this.#t = void 0;
	}
	#r(e) {
		let t;
		for (; (t = this.#e.peekValue()) !== void 0 && (e === void 0 || t < e);) {
			this.#i(t);
			let e = this.#e.pop();
			this.#n = this.#e.length ? this.#n - e : 0;
		}
	}
	#i(e) {
		let t = this.#t;
		this.#t = e, t !== void 0 && t !== e && this.span(t, e, this.#n);
	}
};
//#endregion
//#region ../core/src/data/columnar/transforms/coverage.js
function Md({ start: e, end: t, chrom: n, weight: r, as: i = "coverage", asStart: a = e, asEnd: o = t, asChrom: s = n }, c = W) {
	let l = Vu([
		c(e, "start"),
		c(t, "end"),
		n ? c(n, "chrom") : void 0,
		r ? c(r, "weight") : void 0
	]);
	function u({ file: e, blocks: t }) {
		let n = [], r = [], c = [], u = [], d, f;
		function p() {
			n.push(f[0]), r.push(f[1]), c.push(f[2]), s && u.push(d);
		}
		let m = new jd((e, t, n) => {
			f?.[2] === n ? f[1] = t : (f && f[2] !== 0 && p(), f = [
				e,
				t,
				n
			]);
		});
		function h() {
			m.flush(), f && p(), f = void 0;
		}
		for (let e of t) {
			let [t, n, r, i] = l(e);
			for (let a = 0, o = H(e); a < o; a++) {
				let o = B(e, a), s = r?.(o);
				s !== d && h(), d = s, m.add(t(o), n(o), i ? i(o) : 1);
			}
		}
		return h(), {
			file: e,
			length: n.length,
			columns: {
				[a]: n,
				[o]: r,
				[i]: c,
				...s ? { [s]: u } : {}
			}
		};
	}
	return {
		name: "coverage",
		run(e) {
			return e.map((e) => ({
				...e,
				blocks: Array.from(Ru(e), u)
			}));
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/categoricalCoverage.js
function Nd({ start: e, end: t, chrom: n, category: r, asStart: i = e, asEnd: a = t, asChrom: o = n, as: s = [
	"category",
	"count",
	"total"
] }, c = W) {
	let l = [
		i,
		a,
		...s,
		...o ? [o] : []
	];
	if (s.length !== 3 || new Set(l).size !== l.length || l.some((e) => !e || e === "__uniqueId")) throw Error("Categorical coverage requires distinct output field names.");
	let u = Vu([
		c(e, "start"),
		c(t, "end"),
		c(r, "category"),
		n ? c(n, "chrom") : void 0
	]), d = n ? void 0 : {
		path: [i],
		descending: !1
	}, f = n && !o ? void 0 : [
		...n ? [[o]] : [],
		[i],
		[a]
	];
	return {
		name: "categoricalCoverage",
		run(e) {
			return e.map((e) => {
				let t = l.map(() => []), r = f ? [] : void 0, i = /* @__PURE__ */ new Map(), a = [], s = 0, c = 0, p = new sr(), m = /* @__PURE__ */ new Set(), h = -Infinity, g = 0, _ = 0, v;
				function y(e, t) {
					e.pending || (e.pending = !0, a[s++] = e), e.delta || c++, e.delta += t, e.delta || c--;
				}
				function b(e) {
					for (; h < e;) {
						if (c) {
							let e = t[0].length;
							for (let { category: e, count: n } of i.values()) n && (t[0].push(g), t[1].push(h), t[2].push(e), t[3].push(n), t[4].push(_), o && t[5].push(v));
							r && t[0].length !== e && r.push(t[0].length), g = h;
						}
						for (let e = 0; e < s; e++) {
							let t = a[e];
							t.count += t.delta, _ += t.delta, t.delta = 0, t.pending = !1, a[e] = void 0, t.count || i.delete(t.category);
						}
						for (s = 0, c = 0, h = Math.min(e, p.peekValue() ?? Infinity); p.peekValue() === h;) y(p.pop(), -1);
					}
				}
				for (let t of e.blocks) {
					let e = H(t);
					if (!e) continue;
					let [r, a, o, s] = u(t);
					for (let c = 0; c < e; c++) {
						let e = B(t, c), l = o(e);
						if (l == null) continue;
						if (typeof l != "string" && typeof l != "boolean" && !Number.isFinite(l)) throw Error("Invalid categoricalCoverage category.");
						let u = s?.(e), d = r(e), f = a(e);
						if (n && typeof u != "string" || !Number.isFinite(d) || !Number.isFinite(f) || d >= f) throw Error("categoricalCoverage requires valid half-open intervals.");
						if (u !== v) {
							if (m.has(u)) throw Error("categoricalCoverage requires contiguous chromosomes.");
							m.add(u), b(Infinity), v = u, h = -Infinity;
						}
						if (d < h) throw Error("categoricalCoverage requires start-sorted intervals.");
						b(d);
						let g = i.get(l);
						g || (g = {
							category: l === 0 ? 0 : l,
							count: 0,
							delta: 0,
							pending: !1
						}, i.set(l, g)), y(g, 1), p.push(g, f);
					}
				}
				b(Infinity);
				for (let e of t) K(e);
				return iu({
					...e,
					blocks: [{
						length: t[0].length,
						columns: Object.fromEntries(l.map((e, n) => [e, t[n]]))
					}]
				}, {
					numericOrder: d,
					contiguous: f && {
						keys: f,
						uniquePrefixLength: f.length - 1,
						prefixContiguous: !0,
						ends: r && Uint32Array.from(r)
					}
				});
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/pileup.js
function Pd({ start: e, end: t, spacing: n = 1, as: r = "lane", preference: i, preferredOrder: a }, o = W) {
	if (!!i != !!a) throw Error("Pileup requires both \"preference\" and \"preferredOrder\".");
	let s = o(e, "start"), c = o(t, "end"), l = i && o(i, "preference");
	return {
		name: "pileup",
		run(e) {
			return e.map((e) => {
				let t = new sr(), i = new sr(), o = l && (/* @__PURE__ */ new Float64Array(65536)).fill(-Infinity), u = -Infinity, d = 0, f = e.blocks.map((e) => {
					let f = Ai(e), p = G(f, s), m = G(f, c), h = l && G(f, l), g = new Uint32Array(f.length);
					for (let e = 0, r = H(f); e < r; e++) {
						let r = B(f, e), s = p(r), c = m(r) + n, l;
						if (o) {
							s < u && o.fill(-Infinity);
							let e = a.indexOf(h(r));
							if (l = e >= 0 && o[e] < s ? e : o.findIndex((e) => e < s), l < 0) throw Error("Out of lanes!");
							o[l] = c;
						} else {
							for (; t.length && (t.peekValue() <= s || s < u);) {
								let e = t.pop();
								i.push(e, e);
							}
							l = i.pop() ?? d++, t.push(l, c);
						}
						u = s, g[r] = l;
					}
					return {
						...f,
						columns: {
							...f.columns,
							[r]: g
						}
					};
				});
				return {
					...e,
					blocks: f
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/stack.js
function Fd({ groupby: e, field: t, baseField: n, sort: r, offset: i = "zero", cardinality: a = 4, as: o = ["y0", "y1"] }, s = W) {
	let c = e.map((e, t) => s(e, "groupby", t)), l = c.map(Y), u = t ? Y(s(t, "field")) : () => 1, d = n ? Y(s(n, "baseField")) : void 0, f = r ? [r.field].flat().map((e, t) => s(e, "field", t, r)) : [];
	return {
		name: "stack",
		run(e) {
			let t = r ? er(f.map(Id), r.order) : void 0;
			return e.map((e) => {
				let n = e.blocks.map(Ai), r = su(e, c), s = Lu(n), f = r ? Cu(s, l, r.ends) : Ld(s, l), p = new Map(n.map((e) => [e, {
					...e,
					columns: {
						...e.columns,
						[o[0]]: new Float64Array(e.length),
						[o[1]]: new Float64Array(e.length)
					}
				}])), m = [];
				for (let e of f) {
					t && e.sort(t);
					let n = d ? e.filter((e) => d(e) !== null) : e, r = i === "zero" || i === "diverging" ? 1 : _o(e, u), s = r;
					if (i === "information") {
						let t = r - (e.length - n.length), i = 0;
						for (let e of n) {
							let n = u(e) / t;
							i -= n * Math.log2(n);
						}
						s = t / (Math.log2(a) - i) * (t / r);
					}
					let c = 0, l = 0;
					for (let e of n) {
						let t = u(e), n, a;
						i === "diverging" && (!Number.isFinite(t) || t === 0) ? n = a = t === 0 ? 0 : NaN : i === "diverging" && t < 0 ? (a = l, n = l += t) : (n = c, a = c += t, i === "normalize" || i === "information" ? (n /= s, a /= s) : i === "center" && (n -= r / 2, a -= r / 2));
						let d = p.get(e.block), f = d.columns[o[0]], h = d.columns[o[1]];
						f[e.index] = n, h[e.index] = a, m.push(e);
					}
				}
				return {
					...e,
					blocks: Wu(m, (e) => p.get(e), n.some(Hu))
				};
			});
		}
	};
}
function Id(e) {
	let t = Bu(e), n, r;
	return Jn(({ block: e, index: i }) => (e.columns !== n && (r = t(e), n = e.columns), r(i)));
}
function Ld(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t.map((e) => (t) => {
		let r = e(t);
		if (!(r instanceof Date)) return r;
		let i = +r;
		return n.has(i) || n.set(i, r), n.get(i);
	});
	return Su(Array.from(e), r);
}
//#endregion
//#region ../core/src/data/columnar/kernels/windowAggregateOps.js
var Rd = /* @__PURE__ */ new Set([
	"min",
	"max",
	"q1",
	"median",
	"q3"
]), zd = /* @__PURE__ */ new Set(["mean", "variance"]), Bd = {
	valid: (e) => e.valid,
	sum: (e) => e.valid ? e.sum : void 0,
	min: (e) => e.valid ? e.values[0] : void 0,
	max: (e) => e.valid ? e.values[e.values.length - 1] : void 0,
	mean: (e) => e.valid ? e.mean : void 0,
	q1: (e) => e.valid ? e.q1() : void 0,
	median: (e) => e.valid ? e.median() : void 0,
	q3: (e) => e.valid ? e.q3() : void 0,
	variance: (e) => e.valid > 1 ? e.m2 / (e.valid - 1) : void 0
}, Vd = /* @__PURE__ */ new Set(["count", ...Object.keys(Bd)]);
function Hd(e, t) {
	let n = t.map(({ op: e }) => e), r = t.map(({ resultIndex: e }) => e), i = n.map((e) => {
		if (!Object.hasOwn(Bd, e)) throw Error(`Unsupported aggregate window operation: ${e}`);
		return Bd[e];
	});
	return ((t, a, o) => {
		let s = r.map((e) => o[e]), c = a.starts, l = a.stops, u = c[c.length - 1] === 0 && l[0] === t.length, d = new Ud(e, n, u);
		if (u) {
			for (let e of t) d.add(e);
			d.needsOrderedValues && d.values.reverse().sort((e, t) => e - t || Number(Number.isNaN(e)) - Number(Number.isNaN(t)));
			for (let e = 0; e < i.length; e++) s[e].fill(i[e](d));
			return;
		}
		let f = 0, p = 0;
		for (let e = 0; e < c.length; e++) {
			let n = c[e], r = l[e];
			for (; f < n;) d.remove(t[f++]);
			for (; f > n;) d.add(t[--f]);
			for (; p < r;) d.add(t[p++]);
			for (; p > r;) d.remove(t[--p]);
			for (let t = 0; t < i.length; t++) s[t][e] = i[t](d);
		}
	});
}
var Ud = class {
	accessor;
	needsSum;
	needsMoments;
	needsOrderedValues;
	valid;
	sum;
	mean;
	m2;
	values;
	constructor(e, t, n = !1) {
		this.accessor = e, this.needsSum = t.includes("sum"), this.needsMoments = t.some((e) => zd.has(e)), this.needsOrderedValues = t.some((e) => Rd.has(e)), this.deferSorting = n, this.reset();
	}
	reset() {
		this.valid = 0, this.sum = 0, this.mean = 0, this.m2 = 0, this.values = [];
	}
	add(e) {
		let t = this.accessor(e);
		if (t == null || t === "" || Number.isNaN(t) || (this.valid += 1, !this.needsSum && !this.needsMoments && !this.needsOrderedValues)) return;
		let n = +t;
		if (this.needsSum && (this.sum += n), this.needsMoments) {
			let e = n - this.mean;
			this.mean += e / this.valid, this.m2 += e * (n - this.mean);
		}
		this.needsOrderedValues && (this.deferSorting ? this.values.push(n) : this.values.splice(pt(this.values, n), 0, n));
	}
	remove(e) {
		let t = this.accessor(e);
		if (t == null || t === "" || Number.isNaN(t)) return;
		let n = this.valid;
		if (--this.valid, !this.needsSum && !this.needsMoments && !this.needsOrderedValues) return;
		let r = +t;
		if (this.needsSum && (this.sum -= r), this.needsMoments) {
			if (this.valid) {
				let e = this.mean;
				this.mean = (e * n - r) / this.valid, this.m2 -= (r - e) * (r - this.mean);
			} else this.mean = 0, this.m2 = 0;
		}
		if (this.needsOrderedValues) {
			let e = pt(this.values, r);
			if (this.values[e] !== r) throw Error("Window aggregate state is inconsistent.");
			this.values.splice(e, 1);
		}
	}
	q1() {
		return je(this.values, .25);
	}
	median() {
		return je(this.values, .5);
	}
	q3() {
		return je(this.values, .75);
	}
}, Wd = /* @__PURE__ */ new Set([
	"row_number",
	"rank",
	"dense_rank",
	"percent_rank",
	"cume_dist",
	"ntile",
	"lag",
	"lead",
	"first_value",
	"last_value",
	"nth_value",
	"prev_value",
	"next_value"
]), Gd = /* @__PURE__ */ new Set([
	"row_number",
	"rank",
	"dense_rank",
	"percent_rank",
	"cume_dist",
	"ntile"
]);
function Kd(e, t, n) {
	let r = t;
	switch (e) {
		case "row_number": return (e, t, n) => {
			for (let t = 0; t < e.length; t++) n[t] = t + 1;
		};
		case "rank": return (e, t, n) => {
			let r = t.peerStarts;
			for (let t = 0; t < e.length; t++) n[t] = r[t] + 1;
		};
		case "dense_rank": return (e, t, n) => {
			let r = t.peerStarts, i = 0;
			for (let t = 0; t < e.length; t++) r[t] == t && (i += 1), n[t] = i;
		};
		case "percent_rank": return (e, t, n) => {
			let r = t.peerStarts, i = e.length - 1;
			for (let t = 0; t < e.length; t++) n[t] = r[t] / i;
		};
		case "cume_dist": return (e, t, n) => {
			let r = t.peerStops, i = e.length;
			for (let t = 0; t < e.length; t++) n[t] = r[t] / i;
		};
		case "ntile": {
			let e = n;
			return (t, n, r) => {
				let i = n.peerStops, a = t.length;
				for (let n = 0; n < t.length; n++) r[n] = Math.ceil(e * i[n] / a);
			};
		}
		case "lag": {
			let e = Number(n) || 1;
			return (t, n, i) => {
				for (let n = 0; n < t.length; n++) i[n] = n >= e ? r(t[n - e]) : null;
			};
		}
		case "lead": {
			let e = Number(n) || 1;
			return (t, n, i) => {
				let a = t.length - e;
				for (let n = 0; n < t.length; n++) i[n] = n < a ? r(t[n + e]) : null;
			};
		}
		case "first_value": return (e, t, n) => {
			let i = t.starts, a = t.stops;
			for (let t = 0; t < e.length; t++) n[t] = i[t] < a[t] ? r(e[i[t]]) : null;
		};
		case "last_value": return (e, t, n) => {
			let i = t.starts, a = t.stops;
			for (let t = 0; t < e.length; t++) n[t] = i[t] < a[t] ? r(e[a[t] - 1]) : null;
		};
		case "nth_value": {
			let e = n;
			return (t, n, i) => {
				let a = n.starts, o = n.stops;
				for (let n = 0; n < t.length; n++) {
					let s = a[n] + e - 1;
					i[n] = s < o[n] ? r(t[s]) : null;
				}
			};
		}
		case "prev_value": return (e, t, n) => {
			let i = null;
			for (let t = 0; t < e.length; t++) {
				let a = r(e[t]);
				a != null && (i = a), n[t] = i;
			}
		};
		case "next_value": return (e, t, n) => {
			let i = -1, a = null;
			for (let t = 0; t < e.length; t++) {
				if (t > i) {
					for (i = t; i < e.length && (a = r(e[i])) == null;) i += 1;
					i == e.length && (a = null);
				}
				n[t] = a;
			}
		};
	}
}
//#endregion
//#region ../core/src/data/columnar/kernels/windowPartition.js
function qd(e, t) {
	if (!Array.isArray(e.ops) || e.ops.length == 0) throw Error("The \"ops\" property must contain at least one operation.");
	let n = e.type == "window" ? e : void 0;
	Xd("fields", e.fields, e.ops.length), Xd("params", n?.params, e.ops.length), Xd("as", e.as, e.ops.length);
	let r = n ? n.frame ?? [null, 0] : [null, null];
	if (!Array.isArray(r) || r.length != 2) throw Error("The \"frame\" property must contain exactly two offsets.");
	for (let e of r) if (e != null && (!Number.isInteger(e) || !Number.isFinite(e))) throw Error("Window frame offsets must be integers or null.");
	let i = [], a = /* @__PURE__ */ new Map(), o = [], s = [], c = !1, l = !1;
	for (let n = 0; n < e.ops.length; n++) {
		let { as: r, kind: u, op: d, field: f, parameter: p } = Jd(e, n);
		if (s.push(r), c ||= u === "aggregate" || d === "first_value" || d === "last_value" || d === "nth_value", u == "window") {
			let e = Gd.has(d);
			l ||= e && d !== "row_number";
			let r = e ? void 0 : t(f, n);
			i.push((t) => {
				let i = Kd(d, e ? void 0 : t(r), p);
				return (e, t, r) => i(e, t, r[n]);
			});
		} else if (d == "count") o.push(n);
		else {
			let e = a.get(f);
			e || (e = {
				field: t(f, n),
				results: []
			}, a.set(f, e)), e.results.push({
				op: d,
				resultIndex: n
			});
		}
	}
	let u = r[0] == null && r[1] == null && i.length == 0;
	if (o.length) {
		let e = Yd(o);
		i.push(() => e);
	}
	for (let { field: e, results: t } of a.values()) i.push((n) => Hd(n(e), t));
	let d = {
		frame: r,
		sharedFrame: u,
		ignorePeers: n?.ignorePeers ?? !1,
		needsFrame: c,
		needsPeerBounds: l,
		outputFields: s
	};
	return {
		outputFields: s,
		bind(e) {
			let t = i.map((t) => t(e));
			return {
				...d,
				partitionEvaluators: t
			};
		}
	};
}
function Jd(e, t) {
	let n = e.ops[t], r = e.fields?.[t] ?? null, i = e.type == "window" ? e.params?.[t] : void 0, a = Vd.has(n) ? "aggregate" : e.type == "window" && Wd.has(n) ? "window" : null;
	if (!a) throw Error(`Unsupported ${e.type} operation: ${n}`);
	if ((a == "window" ? !Gd.has(n) : n != "count") && r == null) throw Error(`Window operation "${n}" requires a field.`);
	if (n == "ntile" || n == "nth_value") {
		if (!Number.isInteger(i) || i <= 0) throw Error(`Window operation "${n}" requires a positive integer parameter.`);
	} else if (i != null && !Number.isFinite(i)) throw Error(`Window operation "${n}" requires a numeric parameter.`);
	let o = e.as?.[t];
	if (o != null && (typeof o != "string" || o.length == 0)) throw Error("Window output field names must be non-empty strings.");
	return {
		op: n,
		kind: a,
		field: r,
		parameter: i,
		as: Zd(e, t)
	};
}
function Yd(e) {
	return (t, n, r) => {
		let i = e.map((e) => r[e]), a = n.starts, o = n.stops;
		for (let e = 0; e < a.length; e++) {
			let t = o[e] - a[e];
			for (let n of i) n[e] = t;
		}
	};
}
function Xd(e, t, n) {
	if (t && t.length != n) throw Error(`The "${e}" property must contain one entry for every window operation.`);
}
function Zd(e, t) {
	let n = e.ops[t], r = e.fields?.[t];
	return e.as?.[t] ?? (r == null ? n : `${n}_${r}`);
}
function Qd(e, t, n) {
	let { frame: r, ignorePeers: i, needsFrame: a, needsPeerBounds: o } = n, s = o || t && a && !i, c = e.length, l = Array(s ? c : 0), u = Array(s ? c : 0), d = Array(a ? c : 0), f = Array(a ? c : 0);
	if (t) {
		let n = 0;
		for (let r = 1; r <= c; r++) if (r == c || t(e[n], e[r]) != 0) {
			if (s) for (let e = n; e < r; e++) l[e] = n, u[e] = r;
			n = r;
		}
	} else if (s) for (let e = 0; e < c; e++) l[e] = e, u[e] = e + 1;
	for (let e = 0; e < d.length; e++) {
		let n = r[0] == null ? 0 : $d(e + r[0], 0, c), a = r[1] == null ? c : $d(e + r[1] + 1, 0, c);
		t && !i && (n > 0 && n < c && l[n] != n && (n = l[n]), a > 0 && a < c && (a = u[a - 1])), n > a && (a = n), d[e] = n, f[e] = a;
	}
	return {
		starts: d,
		stops: f,
		peerStarts: l,
		peerStops: u
	};
}
function $d(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
function ef(e, t, n, r) {
	let { outputFields: i, partitionEvaluators: a, sharedFrame: o } = t, s = o ? {
		starts: [0],
		stops: [e.length],
		peerStarts: [],
		peerStops: []
	} : Qd(e, n, t), c = r ?? i.map(() => Array(o ? 1 : e.length));
	for (let t of a) t(e, s, c);
	return c;
}
//#endregion
//#region ../core/src/data/columnar/transforms/window.js
function tf(e) {
	let t = e.map(H), n = t.reduce((e, t) => e + t, 0), r = Array(n), i = new Uint32Array(n), a = new Uint32Array(n), o = 0;
	for (let n = 0; n < e.length; n++) {
		let s = e[n].selection;
		for (let e = 0; e < t[n]; e++, o++) r[o] = o, i[o] = n, a[o] = s?.[e] ?? e;
	}
	return {
		rows: r,
		blockIndices: i,
		physicalRows: a,
		bind(t) {
			let n = e.map((e) => G(e, t));
			return (e) => n[i[e]](a[e]);
		}
	};
}
function nf(e, t = W) {
	let n = qd(e, (e, n) => t(e, "fields", n)), r = (e.groupby ?? []).map((e, n) => t(e, "groupby", n)), i = { writtenFields: n.outputFields }, a = e.type === "window" ? e.sort : void 0, o = a && [a.field].flat().map((e, n) => t(e, "field", n, a));
	function s(e, t) {
		let i = t.map(Ai), { rows: s, blockIndices: c, physicalRows: l, bind: u } = tf(i), d = n.bind(u), f = r.map(u), p = o ? er(o.map((e) => Jn(u(e))), a.order) : void 0, m = t === e.blocks && su(e, r), h = m ? Cu(s, f, m.ends) : Su(s, f), g = i.map((e) => d.outputFields.map(() => Array(e.length)));
		for (let e of h) {
			if (!e.length) continue;
			p && e.sort(p);
			let t = c[e[0]], n = i[t], r = !d.sharedFrame && !n.selection && e.length === n.length && e.every((e, n) => c[e] === t && l[e] === n), a = ef(e, d, p, r ? g[t] : void 0);
			if (!r) for (let t = 0; t < e.length; t++) {
				let n = e[t], r = l[n], i = g[c[n]];
				for (let e = 0; e < i.length; e++) i[e][r] = a[e][d.sharedFrame ? 0 : t];
			}
		}
		return i.map((e, t) => ({
			...e,
			columns: {
				...e.columns,
				...Object.fromEntries(d.outputFields.map((n, r) => {
					let i = g[t][r];
					return e.selection || K(i), [n, i];
				}))
			}
		}));
	}
	return {
		name: e.type,
		run(e) {
			return cu(e, e.map((e) => ({
				...e,
				blocks: Ru(e).flatMap(({ blocks: t }) => s(e, t)).toArray()
			})), i);
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/joinaggregate.js
function rf(e, t) {
	return nf({
		...e,
		type: "joinaggregate"
	}, t);
}
//#endregion
//#region ../core/src/data/columnar/kernels/setIntersections.js
function af(e) {
	if (Array.isArray(e.element) && !e.element.length) throw Error("\"element\" must contain at least one field.");
	if (e.membership === "") throw Error("\"membership\" must name a non-empty field.");
}
function of(e, t) {
	if (typeof e != "string" && typeof e != "boolean" && !(typeof e == "number" && Number.isFinite(e))) throw Error(`The ${t} field must contain finite scalar values. Received: ${String(e)}`);
}
function sf(e) {
	if (e === !0 || e === 1) return !0;
	if (e === !1 || e === 0) return !1;
	throw Error(`The membership field must contain true, false, 1, or 0. Received: ${String(e)}`);
}
var cf = class {
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	#i = [];
	#a = /* @__PURE__ */ new Map();
	#o = [];
	constructor(e, t, n) {
		this.#e = e, this.#t = t, this.#n = n;
	}
	#s(e) {
		let t = this.#r, n = this.#e.length - 1;
		for (let r = 0; r < n; r++) {
			let n = this.#e[r](e);
			of(n, "element");
			let i = t.get(n);
			i || t.set(n, i = /* @__PURE__ */ new Map()), t = i;
		}
		let r = this.#e[n](e);
		of(r, "element");
		let i = t.get(r);
		return i || (i = /* @__PURE__ */ new Map(), t.set(r, i), this.#i.push(i)), i;
	}
	add(e) {
		let t = this.#t(e);
		of(t, "set");
		let n = this.#a.get(t);
		n === void 0 && (n = this.#o.length, this.#a.set(t, n), this.#o.push(t));
		let r = !this.#n || sf(this.#n(e)), i = this.#s(e);
		if (i.has(n) && i.get(n) !== r) throw Error("Conflicting membership values for the same element and set.");
		i.set(n, r);
	}
	result() {
		let e = this.#o, t = /* @__PURE__ */ new Map();
		for (let n of this.#i) {
			let r = e.map((e, t) => n.get(t) === !0), i = r.map((e) => e ? "1" : "0").join(""), a = t.get(i);
			a ? a.profileSize++ : t.set(i, {
				profileKey: i,
				profileSize: 1,
				profileDegree: r.filter(Boolean).length,
				memberships: r
			});
		}
		return {
			sets: e,
			profiles: t
		};
	}
};
//#endregion
//#region ../core/src/data/columnar/transforms/setIntersection.js
function lf(e, t = W) {
	af(e);
	let n = [e.element].flat().map((e, n) => Y(t(e, "element", n))), r = Y(t(e.set, "set")), i = e.membership && Y(t(e.membership, "membership"));
	return {
		name: "setIntersection",
		run(e) {
			return e.map((e) => {
				let t = Ru(e), a = Array.from(t, ({ file: e, blocks: t }) => {
					let a = new cf(n, r, i);
					for (let e of Lu(t)) a.add(e);
					let { sets: o, profiles: s } = a.result(), c = o.length * s.size, l = {
						profileKey: Array(c),
						profileSize: new Uint32Array(c),
						profileDegree: new Uint32Array(c),
						set: Array(c),
						setIndex: new Uint32Array(c),
						member: Array(c)
					}, u = 0;
					for (let e of s.values()) for (let t = 0; t < o.length; t++, u++) l.profileKey[u] = e.profileKey, l.profileSize[u] = e.profileSize, l.profileDegree[u] = e.profileDegree, l.set[u] = o[t], l.setIndex[u] = t, l.member[u] = e.memberships[t];
					return {
						file: e,
						length: c,
						columns: l
					};
				});
				return {
					...e,
					blocks: a
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/cross.js
function uf(e = "cross") {
	let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
	function r(e) {
		let t = Array.from(Lu(e.flatMap(({ blocks: e }) => e)));
		if (!t.length) return {
			size: 0,
			fields: {}
		};
		let n = t[0], r = Object.keys(n.block.columns).filter((e) => bi(n.block.columns[e], n.index)), i = new Set(r), a = Object.fromEntries(r.map((e) => [e, Array(t.length)]));
		for (let [e, { block: n, index: r }] of t.entries()) {
			let t = Object.keys(n.columns).filter((e) => bi(n.columns[e], r));
			if (t.length !== i.size || t.some((e) => !i.has(e))) throw Error("Cross foreign data must have homogeneous fields.");
			for (let i of t) a[i][e] = _i(n.columns[i], r);
		}
		let o = Object.fromEntries(Object.entries(a).map(([e, t]) => [e, t.every((e) => typeof e == "number") ? Float64Array.from(t) : t]));
		return {
			size: t.length,
			fields: o
		};
	}
	return {
		name: "cross",
		run(i, a, o) {
			let s = o[e];
			if (!s) throw Error(`Cross needs the "${e}" side relation.`);
			let c = t.get(s);
			return c || (c = r(s), t.set(s, c)), V(i, (e) => {
				let t = H(e), r = t * c.size;
				if (!r) return {
					length: r,
					columns: {},
					file: e.file
				};
				for (let n of Object.keys(c.fields)) if (Object.hasOwn(e.columns, n)) {
					for (let r = 0; r < t; r++) if (bi(e.columns[n], B(e, r))) throw Error(`Cross fields must be unique. Duplicate field: "${n}".`);
				}
				let i = n.get(e);
				if (i?.copies !== c.size && (i = {
					copies: c.size,
					columns: ff(e, t, c.size)
				}, n.set(e, i)), i.foreign?.input !== c.fields) {
					let e = i.foreign, t = Object.fromEntries(Object.entries(c.fields).map(([t, n]) => {
						if (e && Object.hasOwn(e.input, t)) {
							let r = e.input[t];
							if (n === r || n.every((e, t) => Object.is(e, r[t]))) return [t, e.output[t]];
						}
						let i = df(n, r);
						return K(i), [t, i];
					}));
					i.foreign = {
						input: c.fields,
						output: t
					};
				}
				return {
					length: r,
					columns: {
						...i.columns,
						...i.foreign.output
					},
					file: e.file
				};
			});
		}
	};
}
function df(e, t) {
	if (e instanceof Float64Array) {
		let n = new Float64Array(t);
		for (let r = 0; r < t; r += e.length) n.set(e, r);
		return n;
	}
	let n = Array(t);
	for (let r = 0; r < t; r += e.length) for (let t = 0; t < e.length; t++) n[r + t] = e[t];
	return n;
}
function ff(e, t, n) {
	let r = t * n, i;
	return Object.fromEntries(Object.entries(e.columns).map(([a, o]) => {
		if (!Array.isArray(o) && !ArrayBuffer.isView(o)) {
			if (!i) {
				i = new Uint32Array(r);
				for (let r = 0; r < t; r++) i.fill(B(e, r), r * n, (r + 1) * n);
			}
			let s = Ei(o, i);
			return di(s) && n > 1 && Ri(s, n), [a, s];
		}
		let s = Array(r), c = !0, l = !0;
		for (let r = 0; r < t; r++) {
			let t = B(e, r);
			if (Object.hasOwn(o, t)) {
				let e = o[t];
				e !== null && (typeof e == "object" || typeof e == "function") && (l = !1), s.fill(e, r * n, (r + 1) * n);
			} else c = !1;
		}
		return c && (K(s), l && n > 1 && Ri(s, n)), [a, s];
	}));
}
//#endregion
//#region ../core/src/data/columnar/transforms/coordinateLookup.js
function pf(e, { side: t = "lookup", coverage: n = "loadedDomain", coverageSide: r, target: i = "targetDomain", assembly: a = "chromosomeOffsets" } = {}, o = W) {
	let s = e.fields ?? e.key, c = e.fields === void 0 ? "key" : "fields", l = [s].flat().map((e, t) => o(e, c, Array.isArray(s) ? t : void 0));
	if (l.length < 1 || l.length > 2) throw Error("Coordinate lookup requires continuous or chrom/pos fields.");
	let u = nd(e, { side: t }, o), d = [
		...r ? [] : [n],
		i,
		...l.length === 2 ? [a] : []
	], f = (e, t) => r ? t[r][0]?.metadata?.loadedDomain : e[n];
	return {
		name: "coordinateLookup",
		parameters: d,
		readinessParameters: [i],
		ready(e, t) {
			let n = f(e, t), r = e[i];
			return !!n && (!r || Math.min(...n) <= Math.min(...r) && Math.max(...n) >= Math.max(...r));
		},
		run(e, t, n) {
			let r = f(t, n), i = Math.min(...r), o = Math.max(...r), s = t[a], c = V(e, (e) => {
				let [t, n] = l.map((t) => G(e, t)), r = H(e), a = new Uint32Array(r), c = 0;
				for (let l = 0; l < r; l++) {
					let r = B(e, l), u = t(r), d = +u;
					if (n) {
						let e = s.get(u);
						if (e === void 0) throw Error(`Unknown chromosome/contig: ${u}`);
						d = e + +n(r);
					}
					i <= d && d <= o && (a[c++] = r);
				}
				return c === r ? e : {
					...e,
					selection: a.subarray(0, c)
				};
			});
			return u.run(c, t, n);
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/dendrogramLayout.js
var mf = [
	"sourceId",
	"targetId",
	"sourceHeight",
	"targetHeight",
	"sourceIndex",
	"targetIndex",
	"sourceOffset",
	"targetOffset"
];
function hf(e) {
	let t = e.leaf !== void 0;
	if (t) {
		if (e.leafIndex !== void 0 || e.siblingOrder !== void 0 == (e.leafOrder !== void 0)) throw Error("Categorical dendrograms require exactly one of siblingOrder and leafOrder, without leafIndex.");
	} else if (e.domainParam !== void 0 || e.siblingOrder !== void 0 || e.leafOrder !== void 0) throw Error("Numeric dendrograms require leafIndex without categorical ordering or publication.");
	let n = e.as ?? mf.map((e, n) => t && (n === 4 || n === 5) ? e.replace("Index", "Value") : e);
	if (n.length !== 8 || new Set(n).size !== 8 || n.some((e) => typeof e != "string" || !e || e === "__uniqueId")) throw Error("Dendrogram as must contain eight distinct, nonempty field names, excluding " + Te + ".");
	return n;
}
function gf(e, t, n) {
	let { categorical: r, keyAccessor: i, parentAccessor: a, heightAccessor: o, leafAccessor: s, siblingOrderAccessor: c } = t, l = [], u = /* @__PURE__ */ new Map(), d = Array.from(e, (e) => {
		let t = i(e);
		if (!yf(t) || u.has(t)) throw Error("Invalid or duplicate dendrogram key: " + String(t));
		let n = o(e);
		if (typeof n != "number" || !Number.isFinite(n) || n < 0) throw Error("Invalid dendrogram height for node " + String(t));
		let r = {
			key: t,
			row: e,
			parent: null,
			children: [],
			height: n,
			position: 0,
			firstLeaf: 0,
			lastLeaf: 0,
			leafCount: 0
		};
		return u.set(t, r), r;
	});
	if (!d.length) return {
		nodes: d,
		categories: l
	};
	let f = [];
	for (let e of d) {
		let t = a(e.row);
		if (t === null) f.push(e);
		else {
			let n = yf(t) && u.get(t);
			if (!n) throw Error("Missing dendrogram parent for node " + String(e.key));
			e.parent = n, n.children.push(e);
		}
	}
	if (f.length !== 1) throw Error("Dendrogram requires exactly one root; found " + f.length);
	if (c) for (let e of d) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e.children) {
			let e = c(n.row);
			if (typeof e != "number" || !Number.isFinite(e) || t.has(e)) throw Error("Invalid or duplicate dendrogram sibling order at node " + String(n.key));
			t.add(e);
		}
		e.children.sort((e, t) => c(e.row) - c(t.row));
	}
	let p = [], m = [f[0]];
	for (; m.length;) {
		let e = m.pop();
		p.push(e);
		for (let t = e.children.length - 1; t >= 0; t--) m.push(e.children[t]);
	}
	if (p.length !== d.length) {
		let e = new Set(p), t = d.find((t) => !e.has(t));
		throw Error("Dendrogram cycle or disconnected node: " + String(t.key));
	}
	let h = p.filter((e) => !e.children.length);
	r && (l = _f(h, s, c ? void 0 : n));
	for (let e of h) {
		let t = r ? e.position : s(e.row);
		if (typeof t != "number" || !Number.isSafeInteger(t) || t < 0 || t >= 2 ** 44) throw Error("Invalid dendrogram leaf index for node " + String(e.key));
		e.position = t;
	}
	h.sort((e, t) => e.position - t.position), h.forEach((e, t) => {
		if (t > 0 && e.position === h[t - 1].position) throw Error("Duplicate dendrogram leaf index: " + e.position);
		e.firstLeaf = e.lastLeaf = t, e.leafCount = 1;
	});
	for (let e of p.reverse()) {
		if (!e.children.length) continue;
		let t = Infinity, n = -Infinity;
		e.firstLeaf = Infinity, e.lastLeaf = -Infinity;
		for (let r of e.children) t = Math.min(t, r.position), n = Math.max(n, r.position), e.firstLeaf = Math.min(e.firstLeaf, r.firstLeaf), e.lastLeaf = Math.max(e.lastLeaf, r.lastLeaf), e.leafCount += r.leafCount;
		if (e.lastLeaf - e.firstLeaf + 1 !== e.leafCount) throw Error("Incompatible dendrogram leaf order at node " + String(e.key));
		e.position = (t + n) / 2;
	}
	return {
		nodes: d,
		categories: l
	};
}
function _f(e, t, n) {
	let r = e.map((e) => t(e.row));
	vf(r);
	let i = n ? n() : r;
	vf(i);
	let a = Array.from(i), o = new Map(a.map((e, t) => [e, t]));
	for (let t = 0; t < e.length; t++) {
		let n = o.get(r[t]);
		if (n === void 0) throw Error("Dendrogram leafOrder is missing category " + String(r[t]));
		e[t].position = n;
	}
	return a;
}
function vf(e) {
	if (!Array.isArray(e) || e.some((e) => !(typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e))) || new Set(e).size !== e.length) throw Error("Dendrogram categories must be unique strings, finite numbers, or booleans.");
}
function yf(e) {
	return typeof e == "string" || typeof e == "number" && Number.isFinite(e);
}
//#endregion
//#region ../core/src/data/columnar/expressions/scalar.js
var bf = {
	length: 1,
	columns: {}
};
function xf(e, t) {
	if (!(e && typeof e == "object" && "expr" in e)) return {
		parameters: [],
		read: () => e
	};
	if (!t) throw Error("A scalar expression requires an expression compiler.");
	let n = nu(e.expr, t);
	return {
		parameters: n.parameters,
		read: (e) => n.bind(bf, e)(0)
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/dendrogram.js
function Sf(e, t) {
	let n = hf(e), r = e.leaf !== void 0, i = Y(W(e.key)), a = Y(W(e.parentKey)), o = Y(W(e.height)), s = Y(W(e.leaf ?? e.leafIndex)), c = e.siblingOrder && Y(W(e.siblingOrder)), l = xf(e.leafOrder, t), u = {
		categorical: r,
		keyAccessor: i,
		parentAccessor: a,
		heightAccessor: o,
		leafAccessor: s,
		siblingOrderAccessor: c
	}, d = /* @__PURE__ */ new WeakMap();
	return {
		name: "dendrogram",
		parameters: l.parameters,
		output: e.domainParam === void 0 ? void 0 : {
			initial: Object.freeze([]),
			read: (e) => d.get(e),
			equals: (e, t) => e.length === t.length && e.every((e, n) => e === t[n])
		},
		run(t, i) {
			let a = l.read(i), o = e.domainParam !== void 0, s = [], c = t.map((e) => {
				if (o && e.key !== null) throw Error("Publishing dendrograms do not support facets.");
				let t = Ru(e).toArray();
				if (o && t.filter(({ blocks: e }) => e.some(H)).length > 1) throw Error("Publishing dendrograms require one tree per completed flow.");
				let i = t.flatMap(({ file: e, blocks: i }) => {
					let { nodes: o, categories: c } = gf(Array.from(Lu(i)), u, () => a);
					o.length && (s = c);
					let l = (e) => r ? c[Math.floor(e)] : Math.floor(e), d = Cu(o.values().filter((e) => e.parent), [(e) => e.row.block.file]), f = Array.from(d, (e) => Cf(e, n, l));
					return !f.length && t.length > 1 && f.push({
						file: e,
						length: 0,
						columns: {}
					}), f;
				});
				return {
					...e,
					blocks: i
				};
			});
			return o && d.set(c, Object.freeze(s)), c;
		}
	};
}
function Cf(e, t, n) {
	let r = e.length, i = Object.create(null);
	for (let [a, o] of e.entries()) {
		let e = o.parent, { block: s, index: c } = o.row;
		for (let [e, t] of Object.entries(s.columns)) e !== "__uniqueId" && bi(t, c) && ((i[e] ??= Array(r))[a] = _i(t, c));
		let l = [
			e.key,
			o.key,
			e.height,
			o.height,
			n(e.position),
			n(o.position),
			e.position % 1,
			o.position % 1
		];
		for (let [e, n] of t.entries()) (i[n] ??= Array(r))[a] = l[e];
	}
	return {
		length: r,
		columns: i,
		file: e[0].row.block.file
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/measureText.js
function wf({ field: e, fontSize: t, as: n }, r, i, a = W) {
	let o = xf(t, i), s = a(e, "field");
	return {
		name: "measureText",
		parameters: o.parameters,
		run(e, t) {
			let i = o.read(t);
			return V(e, (e) => {
				let t = G(e, s), a = new Float64Array(e.length);
				for (let n = 0, o = H(e); n < o; n++) {
					let o = B(e, n), s = t(o);
					a[o] = s === void 0 ? 0 : r(s, i);
				}
				return {
					...e,
					columns: {
						...e.columns,
						[n]: a
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/truncateText.js
function Tf(e, t, n, r, i) {
	if (t === void 0 || !Number.isFinite(t)) return e;
	if (t <= 0) return "";
	if (!n || n(e, r) <= t) return e;
	if (n(i, r) > t) return "";
	let a = 0, o = e.length;
	for (; a < o;) {
		let s = Math.ceil((a + o) / 2);
		n(e.slice(0, s) + i, r) <= t ? a = s : o = s - 1;
	}
	return e.slice(0, a) + i;
}
//#endregion
//#region ../core/src/data/columnar/transforms/truncateText.js
function Ef({ field: e, as: t = e, ellipsis: n = "...", fontSize: r, limit: i }, a, o = W) {
	let s = o(e, "field");
	return {
		name: "truncateText",
		run(e) {
			return V(e, (e) => {
				let o = G(e, s), c = Array(e.length);
				for (let t = 0, s = H(e); t < s; t++) {
					let s = B(e, t), l = o(s);
					c[s] = l == null ? "" : Tf(String(l), i, a, r, n);
				}
				return {
					...e,
					columns: {
						...e.columns,
						[t]: c
					}
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/legendLabelLayout.js
function Df(e, t) {
	let n = Number(e), r = Number.isFinite(n) && n >= 0 ? n : 100, i = Number(t);
	return Math.sqrt(r) + (Number.isFinite(i) ? i : 0);
}
function Of(e) {
	return {
		row: new Float64Array(e),
		column: new Float64Array(e),
		symbolX: new Float64Array(e),
		symbolX2: new Float64Array(e),
		entryX: new Float64Array(e),
		entryY: new Float64Array(e),
		entryWidth: new Float64Array(e),
		entryHeight: new Float64Array(e),
		labelX: new Float64Array(e),
		labelY: new Float64Array(e)
	};
}
function kf(e, t, n, r, i, a) {
	let o = e.direction === "horizontal", s = e.columns > 0 ? e.columns : o ? t : 1, c = Math.ceil(t / Math.max(s, 1)), l = e.columnPadding ?? 0, u = e.rowPadding ?? 0, d = e.labelOffset ?? 0, f = e.fontSize ?? 10, p = e.xOffset ?? 0, m = e.yOffset ?? 0, h = e.symbolOffset ?? 0, g = new Float64Array(s), _ = new Float64Array(s), v = new Float64Array(c), y = Of(t);
	for (let e = 0; e < t; e++) {
		let t = o ? Math.floor(e / s) : e % c, a = o ? e % s : Math.floor(e / c);
		y.row[e] = t, y.column[e] = a;
		let l = Df(r(e), i(e));
		g[a] = Math.max(g[a], l), _[a] = Math.max(_[a], n(e)), v[t] = Math.max(v[t], l, f);
	}
	let b = new Float64Array(s), x = new Float64Array(s);
	for (let e = 0, t = 0; e < s; e++) {
		let n = g[e] + d + _[e];
		x[e] = t, b[e] = n, t += n + l;
	}
	let S = new Float64Array(c);
	for (let e = 0, t = 0; e < c; e++) S[e] = t, t += v[e] + u;
	for (let e = 0; e < t; e++) {
		let t = y.row[e], n = y.column[e], r = x[n], i = S[t], a = g[n], o = v[t];
		y.symbolX[e] = r + p + h, y.symbolX2[e] = r + p + h + a, y.entryX[e] = r + p + h + a / 2, y.entryY[e] = i + m, y.entryWidth[e] = b[n], y.entryHeight[e] = o, y.labelX[e] = r + p + a + d, y.labelY[e] = i + m + o / 2;
	}
	return a == null ? y : {
		...y,
		entryY2: y.entryY.map((e) => a - e),
		labelY2: y.labelY.map((e) => a - e)
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/packLegendLabels.js
function Af(e, t, n, r) {
	return typeof e == "string" ? Y(r(e, n)) : () => e ?? t;
}
function jf(e, t, n = W) {
	let r = Af(e.labelWidth, 0, "labelWidth", n), i = Af(e.symbolSize, 100, "symbolSize", n), a = Af(e.symbolStrokeWidth, 0, "symbolStrokeWidth", n), o = xf(e.yExtent, t);
	return {
		name: "packLegendLabels",
		parameters: o.parameters,
		run(t, n) {
			let s = o.read(n);
			return t.map((t) => {
				let n = Array.from(Lu(t.blocks)), o = n.length, c = kf(e, o, (e) => r(n[e]), (e) => i(n[e]), (e) => a(n[e]), s), l = Object.create(null);
				for (let [e, { block: t, index: r }] of n.entries()) for (let [n, i] of Object.entries(t.columns)) bi(i, r) && ((l[n] ??= Array(o))[e] = _i(i, r));
				return {
					...t,
					blocks: [{
						length: o,
						columns: {
							...l,
							...c
						}
					}]
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/displace1dSolver.js
function Mf(e, t, n, r = []) {
	let i = typeof t == "number";
	if (!i && e.length != t.length) throw Error("displace1d positions and lengths must have the same number of values.");
	if (n && (!Number.isFinite(n[0]) || !Number.isFinite(n[1]) || n[0] > n[1])) throw Error("displace1d extent must contain finite ascending bounds.");
	let a = [], o = [];
	Array.isArray(r) && (r.length = e.length);
	let s = 0, c = 0, l = -Infinity, u = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], d = i ? t : t[n];
		if (!Number.isFinite(r)) throw Error("displace1d positions must be finite numbers.");
		if (!Number.isFinite(d) || d < 0) throw Error("displace1d lengths must be finite non-negative numbers.");
		if (r < l) throw Error("displace1d items must be ordered by ascending position.");
		n > 0 && (s += (c + d) / 2);
		let f = r - s;
		for (u += f, a.push(1), o.push(f); o.length > 1 && o.at(-2) > o.at(-1);) {
			let e = a.pop(), t = o.pop(), n = a.length - 1, r = a[n], i = r + e;
			o[n] = (o[n] * r + t * e) / i, a[n] = i;
		}
		c = d, l = r;
	}
	let d = -Infinity, f = Infinity, p;
	if (n && e.length > 0) {
		let r = i ? t : t[0], a = i ? t : t[t.length - 1];
		d = n[0] + r / 2, f = n[1] - a / 2 - s, d > f && (p = Math.max(f, Math.min(d, u / e.length)));
	}
	s = 0, c = 0;
	let m = 0, h = a[0] ?? 0;
	for (let n = 0; n < e.length; n++) {
		let l = e[n], u = i ? t : t[n];
		n > 0 && (s += (c + u) / 2);
		let g = p ?? o[m];
		r[n] = Math.max(d, Math.min(f, g)) + s - l, h--, h == 0 && (m++, h = a[m] ?? 0), c = u;
	}
	return r;
}
function Nf(e, t, n) {
	if (!Number.isFinite(t)) throw Error("displace1d positionFactor must be a finite number.");
	if (!Number.isFinite(e) || e < 0) throw Error("displace1d length must be a finite non-negative number.");
	if (n !== void 0 && (!Array.isArray(n) || n.length != 2 || !Number.isFinite(n[0]) || !Number.isFinite(n[1]) || n[0] > n[1])) throw Error("displace1d extent must contain finite ascending bounds.");
}
function Pf(e, t, n) {
	if (!e) return;
	n ??= [0, 0];
	let r = e[0] * t, i = e[1] * t;
	return n[0] = Math.min(r, i), n[1] = Math.max(r, i), n;
}
//#endregion
//#region ../core/src/data/columnar/transforms/displace1d.js
function Ff(e, t, n, r = 1) {
	let i = new Float64Array(t), a = 0;
	for (let t of e) {
		let e = G(t, n);
		for (let n = 0, o = H(t); n < o; n++) i[a++] = e(B(t, n)) * r;
	}
	return i;
}
function If({ pos: e, length: t, positionFactor: n = 1, extent: r, as: i = "displacement" }, a, o = W) {
	let s = o(e, "pos"), c = typeof t == "string" ? o(t, "length") : void 0, l = xf(typeof t == "string" ? 0 : t, a), u = xf(n, a), d = xf(r, a);
	return {
		name: "displace1d",
		parameters: [.../* @__PURE__ */ new Set([
			...l.parameters,
			...u.parameters,
			...d.parameters
		])],
		run(e, t) {
			let n = l.read(t), r = u.read(t), a = d.read(t);
			return Nf(n, r, a), e.map((e) => {
				let t = e.blocks.map(Ai), o = t.reduce((e, t) => e + H(t), 0), l = Ff(t, o, s, r), u = Mf(l, c ? Ff(t, o, c) : n, Pf(a, r), new Float64Array(l.length)), d = 0, f = t.map((e) => {
					let t = d + H(e), n;
					if (e.selection) {
						n = Array(e.length);
						for (let t = 0; t < e.selection.length; t++) n[e.selection[t]] = u[d + t];
					} else n = u.subarray(d, t), K(n);
					return d = t, {
						...e,
						columns: {
							...e.columns,
							[i]: n
						}
					};
				});
				return {
					...e,
					blocks: f
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/displace2dConstraintSolver.js
var Lf = .02, Rf = 2, zf = .9, Bf = 1.5, Vf = 32, Hf = 32, Uf = 128, Wf = 8, Gf = 1, Kf = 40, qf = Math.PI * (3 - Math.sqrt(5)), Jf = .01, Yf = .05, Xf = 4, Zf = 800, Qf = class {
	items;
	xExtent;
	yExtent;
	#e;
	#t;
	#n;
	#r = 0;
	#i = 0;
	#a = !0;
	constructor(e, t, n) {
		let r = e.some(({ anchorX: e, anchorY: t, width: n, height: r, anchorWidth: i, anchorHeight: a }) => ![
			e,
			t,
			n,
			r,
			i,
			a
		].every(Number.isFinite) || Math.min(n, r, i, a) < 0), i = [t, n].some((e) => e && (!Number.isFinite(e[0]) || !Number.isFinite(e[1]) || e[0] > e[1]));
		if (r || i) throw Error("displace2d received invalid geometry.");
		this.items = e, this.xExtent = t, this.yExtent = n, this.#e = new Float64Array(e.length), this.#t = new Float64Array(e.length), this.#n = Float64Array.from(e, (t) => sp(t.priority, e.length));
	}
	get active() {
		return this.#a;
	}
	compactTowardAnchors() {
		let e = !1;
		for (let t = 0; t < this.items.length; t++) {
			let n = this.items[t];
			if (n.width == 0 || n.height == 0) {
				e ||= n.x != n.anchorX || n.y != n.anchorY, n.x = n.anchorX, n.y = n.anchorY;
				continue;
			}
			let r = n.x - n.anchorX, i = n.y - n.anchorY;
			for (let a = 0; a < Vf; a++) {
				let o = a / Vf, s = n.anchorX + r * o, c = n.anchorY + i * o;
				if (this.#l(t, s, c)) {
					e ||= s != n.x || c != n.y, n.x = s, n.y = c;
					break;
				}
			}
		}
		return e;
	}
	step() {
		if (!this.#a) return !1;
		let e = this.items;
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			this.#e[t] = n.x, this.#t[t] = n.y, (n.width == 0 || n.height == 0) && (n.x = n.anchorX, n.y = n.anchorY);
		}
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			n.width > 0 && n.height > 0 && (this.#s(t), this.#c(t));
		}
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (n.width != 0 && n.height != 0) {
				for (let r = t + 1; r < e.length; r++) {
					let i = e[r];
					if (i.width == 0 || i.height == 0) continue;
					let a = ep(n.x, n.y, n.width + Rf, n.height + Rf, i.x, i.y, i.width + Rf, i.height + Rf, t, r);
					if (!a) continue;
					let o = this.#n[t], s = this.#n[r], c = o + s;
					this.#o(t, a.x * o * zf / c, a.y * o * zf / c), this.#o(r, -a.x * s * zf / c, -a.y * s * zf / c);
				}
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					if (i.anchorWidth == 0 || i.anchorHeight == 0) continue;
					let a = ep(n.x, n.y, n.width + Rf, n.height + Rf, i.anchorX, i.anchorY, i.anchorWidth + Rf, i.anchorHeight + Rf, t, e.length + r);
					a && this.#o(t, a.x * zf, a.y * zf);
				}
				this.#s(t);
			}
		}
		let t = 0;
		for (let n = 0; n < e.length; n++) this.#s(n), t = Math.max(t, Math.abs(e[n].x - this.#e[n]), Math.abs(e[n].y - this.#t[n]));
		let n = (this.#r + 1) % Hf == 0, r = t > Jf && !n || tp(e);
		if (r && n && this.#u()) {
			r = tp(e);
			for (let n = 0; n < e.length; n++) t = Math.max(t, Math.abs(e[n].x - this.#e[n]), Math.abs(e[n].y - this.#t[n]));
		}
		if (!r && t <= Jf && this.#d()) {
			r = tp(e);
			for (let n = 0; n < e.length; n++) t = Math.max(t, Math.abs(e[n].x - this.#e[n]), Math.abs(e[n].y - this.#t[n]));
		}
		return this.#r++, !r && t <= Jf ? this.#i++ : this.#i = 0, (this.#i >= Xf || this.#r >= Zf) && (this.#a = !1), t > 0;
	}
	solve() {
		for (; this.#a;) this.step();
	}
	#o(e, t, n) {
		let r = this.items[e];
		r.x = cp(r.x + t, this.#e[e] - Bf, this.#e[e] + Bf), r.y = cp(r.y + n, this.#t[e] - Bf, this.#t[e] + Bf);
	}
	#s(e) {
		let t = this.items[e];
		this.xExtent && t.width <= this.xExtent[1] - this.xExtent[0] && this.#o(e, cp(t.x, this.xExtent[0] + t.width / 2, this.xExtent[1] - t.width / 2) - t.x, 0), this.yExtent && t.height <= this.yExtent[1] - this.yExtent[0] && this.#o(e, 0, cp(t.y, this.yExtent[0] + t.height / 2, this.yExtent[1] - t.height / 2) - t.y);
	}
	#c(e) {
		let t = this.items[e], n = cp(t.x + (t.anchorX - t.x) * Lf, this.#e[e] - Bf, this.#e[e] + Bf), r = cp(t.y + (t.anchorY - t.y) * Lf, this.#t[e] - Bf, this.#t[e] + Bf);
		(n != t.x || r != t.y) && this.#l(e, n, r) && (t.x = n, t.y = r);
	}
	#l(e, t, n) {
		let r = this.items[e];
		if (!ip(t, r.width, this.xExtent) || !ip(n, r.height, this.yExtent)) return !1;
		for (let i = 0; i < this.items.length; i++) {
			let a = this.items[i];
			if (i != e && rp(t, n, r.width, r.height, a.x, a.y, a.width, a.height) || rp(t, n, r.width, r.height, a.anchorX, a.anchorY, a.anchorWidth, a.anchorHeight)) return !1;
		}
		return !0;
	}
	#u() {
		let e = 0;
		for (let t = this.items.length - 1; t >= 0; t--) {
			let n = this.items[t];
			if (n.width == 0 || n.height == 0 || this.#l(t, n.x, n.y)) continue;
			let r = Math.max(4, Math.sqrt(n.width * n.height) / 4), i = op(t, this.items.length) / 2 ** 32 * Math.PI * 2;
			if (this.#f(t, r, i, Infinity, !0) && e++, e >= Wf) break;
		}
		return e > 0;
	}
	#d() {
		let e = 0;
		for (let t = this.items.length - 1; t >= 0; t--) {
			let n = this.items[t], r = Math.hypot(n.x - n.anchorX, n.y - n.anchorY);
			if (n.width == 0 || n.height == 0 || r <= Gf) continue;
			let i = Math.max(4, Math.min(n.width, n.height) / 3), a = op(t, this.items.length + 1) / 2 ** 32 * Math.PI * 2, o = r + $f(this.items, t, n.x, n.y);
			if (this.#f(t, i, a, o, !1) && e++, e >= Wf) break;
		}
		return e > 0;
	}
	#f(e, t, n, r, i) {
		let a = this.items[e], o = a.x, s = a.y;
		for (let c = 0; c < Uf; c++) {
			let l = t * Math.sqrt(c + 1) * (i ? 1 + c / 508 : 1);
			if (l + Gf >= r) break;
			let u = n + c * qf, d = a.anchorX + Math.cos(u) * l, f = a.anchorY + Math.sin(u) * l;
			if (this.#l(e, d, f)) {
				let t = l + $f(this.items, e, d, f);
				t + Gf < r && (r = t, o = d, s = f);
			}
		}
		return o == a.x && s == a.y ? !1 : (a.x = o, a.y = s, !0);
	}
};
function $f(e, t, n, r) {
	let i = e[t], a = n - i.anchorX, o = r - i.anchorY, s = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (n == t || r.width == 0 || r.height == 0) continue;
		let c = 2 / r.width, l = 2 / r.height, u = (i.anchorX - r.x) * c, d = (i.anchorY - r.y) * l, f = a * c, p = o * l, m = f * f + p * p, h = cp(-(u * f + d * p) / m, 0, 1), g = u + h * f, _ = d + h * p, v = Math.max(0, 1 - (g * g + _ * _) / 2);
		s = Math.max(s, Kf * v * v);
	}
	return s;
}
function ep(e, t, n, r, i, a, o, s, c, l) {
	let u = e - i, d = t - a, f = (n + o) / 2 - Math.abs(u), p = (r + s) / 2 - Math.abs(d);
	if (f > 0 && p > 0) {
		if (u == 0 && d == 0) {
			let e = (r + s) / (n + o + r + s);
			return op(c, l) / 2 ** 32 < e ? {
				x: f * ap(u, c, l),
				y: 0
			} : {
				x: 0,
				y: p * ap(d, c, l)
			};
		}
		return f < p || f == p && op(c, l) % 2 == 0 ? {
			x: f * ap(u, c, l),
			y: 0
		} : {
			x: 0,
			y: p * ap(d, c, l)
		};
	}
}
function tp(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n.width != 0 && n.height != 0) {
			for (let r = t + 1; r < e.length; r++) if (np(n, e[r]) > Yf) return !0;
			for (let t of e) {
				if (t.anchorWidth == 0 || t.anchorHeight == 0) continue;
				let e = (n.width + t.anchorWidth) / 2 + Rf - Math.abs(n.x - t.anchorX), r = (n.height + t.anchorHeight) / 2 + Rf - Math.abs(n.y - t.anchorY);
				if (e > Yf && r > Yf) return !0;
			}
		}
	}
	return !1;
}
function np(e, t) {
	if (t.width == 0 || t.height == 0) return 0;
	let n = (e.width + t.width) / 2 + Rf - Math.abs(e.x - t.x), r = (e.height + t.height) / 2 + Rf - Math.abs(e.y - t.y);
	return n > 0 && r > 0 ? Math.min(n, r) : 0;
}
function rp(e, t, n, r, i, a, o, s) {
	return n > 0 && r > 0 && o > 0 && s > 0 && Math.abs(e - i) * 2 < n + o + 4 && Math.abs(t - a) * 2 < r + s + 4;
}
function ip(e, t, n) {
	return !n || t > n[1] - n[0] || e - t / 2 >= n[0] && e + t / 2 <= n[1];
}
function ap(e, t, n) {
	return e == 0 ? op(t, n) & 2 ? -1 : 1 : Math.sign(e);
}
function op(e, t) {
	return (Math.imul(e + 1, 2654435761) ^ Math.imul(t + 1, 2246822507)) >>> 0;
}
function sp(e, t) {
	return t <= 1 ? 1 : .2 + .8 * e / (t - 1);
}
function cp(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
//#endregion
//#region ../core/src/data/columnar/kernels/scalePosition.js
function lp(e, t = .5) {
	if (e.type == "band" || e.type == "point") return e.bandwidth() * t;
	if (e.type == "index" || e.type == "locus") {
		let n = e;
		return Math.sign(n.step()) * n.bandwidth() * t;
	}
	return 0;
}
//#endregion
//#region ../core/src/data/columnar/kernels/displace2dGeometry.js
function up({ xScale: e, yScale: t, xAxisLength: n, yAxisLength: r, triangle: i }) {
	let a = i ? 0 : lp(e), o = lp(t), s = e.type === "locus" || e.type === "index";
	return {
		x: (t, r) => {
			if (i) {
				if (!Number.isFinite(t) || !Number.isFinite(r)) return NaN;
				t = (t + r) / 2, s && (t = Math.floor(t));
			}
			return (e(t) + a) * n;
		},
		y: (e, n) => {
			if (i) {
				if (!Number.isFinite(e) || !Number.isFinite(n)) return NaN;
				n -= e;
			}
			return (1 - t(n) - o) * r;
		},
		contains: (e, t) => e >= 0 && e <= n && t >= 0 && t <= r
	};
}
function dp(e) {
	if (typeof e != "string" && !(typeof e == "number" && Number.isFinite(e))) throw Error("displace2d keys must be strings or finite numbers.");
}
function fp(e) {
	if (!Number.isFinite(e) || e <= 0) throw Error("displace2d animationHalfLife must be positive and finite.");
	return e;
}
//#endregion
//#region ../core/src/data/columnar/kernels/displace2dMotion.js
var pp = 4, mp = 2, hp = 64, gp = 600, _p = .05, vp = 1e3 / 60;
function yp(e, t) {
	let { anchorX: n, anchorY: r } = e;
	if (!t) return {
		...e,
		x: n,
		y: r,
		displayX: n,
		displayY: r
	};
	let i = n - t.anchorX, a = r - t.anchorY;
	return {
		...e,
		x: t.x + i,
		y: t.y + a,
		displayX: t.displayX + i,
		displayY: t.displayY + a
	};
}
function bp(e, t, n, r, i, a) {
	let o = new Qf(e, [0, t], [0, n]);
	if (r) {
		if (i && o.compactTowardAnchors(), a) for (let e = 0; e < mp; e++) o.step();
	} else o.solve();
	return o;
}
function xp(e, t) {
	return Math.min(50, Math.max(1, t === void 0 ? vp : e - t));
}
function Sp(e, t, n) {
	let r = performance.now(), i = !1;
	for (let t = 0; t < hp; t++) {
		i = !1;
		for (let t of e) t.active && t.step(), i ||= t.active;
		if (!i || performance.now() - r >= pp) break;
	}
	let a = 1 - 2 ** (-t / fp(n)), o = gp * t / 1e3, s = !1, c = !1;
	for (let { items: t } of e) for (let e of t) {
		let t = e.x - e.displayX, n = e.y - e.displayY;
		t !== 0 && (e.displayX += Cp(t, a, o)), n !== 0 && (e.displayY += Cp(n, a, o)), s ||= t !== 0 || n !== 0, c ||= Math.abs(e.x - e.displayX) > _p || Math.abs(e.y - e.displayY) > _p;
	}
	return {
		changed: s,
		pending: i || c
	};
}
function Cp(e, t, n) {
	return Math.abs(e) <= _p ? e : Math.max(-n, Math.min(n, e * t));
}
//#endregion
//#region ../core/src/data/columnar/transforms/layoutRows.js
function wp(e, t) {
	let n = e.map(Ai), r = Array.from(Lu(n)), i = new Map(n.map((e) => {
		let n = t.map(() => Array(e.length)), r = {
			...e.columns,
			...Object.fromEntries(t.map((e, t) => [e, n[t]]))
		};
		return [e, {
			block: {
				...e,
				columns: r
			},
			lanes: n
		}];
	}));
	return {
		rows: r,
		write(e, t, n) {
			i.get(e.block).lanes[t][e.index] = n;
		},
		blocks: () => n.map((e) => i.get(e).block),
		select: (e) => Wu(e.map(({ block: e, index: t }) => ({
			block: i.get(e).block,
			index: t
		})))
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/displace2d.js
function Tp(e, t, n, r) {
	if (typeof e == "string") {
		let r = Y(n(e, t));
		return {
			parameters: [],
			bind: () => r
		};
	}
	let i = xf(e, r);
	return {
		parameters: i.parameters,
		bind: (e) => {
			let t = i.read(e);
			return (e) => t;
		}
	};
}
function Ep({ x: e, y: t, key: n, width: r, height: i, anchorWidth: a = 0, anchorHeight: o = 0, animationHalfLife: s = 120, as: c = ["xDisplacement", "yDisplacement"] }, l, u = "viewport", d, f = W) {
	if (n && c.includes(n)) throw Error("displace2d output must preserve the key.");
	let p = Y(f(e, "x")), m = Y(f(t, "y")), h = n && Y(f(n, "key")), g = xf(s, l), _ = Object.entries({
		width: r,
		height: i,
		anchorWidth: a,
		anchorHeight: o
	}).map(([e, t]) => Tp(t, e, f, l)), v = Array.from(/* @__PURE__ */ new Set([u, ..._.flatMap(({ parameters: e }) => e)])), y = Array.from(/* @__PURE__ */ new Set([
		...v,
		...g.parameters,
		...d ? [d] : []
	])), b = !!d, x, S = [], C, w, T = /* @__PURE__ */ new Map(), E = [], D = [], O = 120, k = !1, A;
	function ee(e, t) {
		let n = t[u];
		if (!n?.xAxisLength || !n.yAxisLength) {
			E = [], D = [], k = !1;
			return;
		}
		let r = up(n), [i, a, o, s] = _.map((e) => e.bind(t)), c = b && (h || e === x), l = /* @__PURE__ */ new Map(), d = [], f = 0, g = e.map((e) => {
			let t = [], u = 0, g = !1, _ = !1;
			for (let n of Lu(e.blocks)) {
				let e = u++, d = h ? h(n) : f;
				if (f++, h && (dp(d), l.has(d))) throw Error(`displace2d key must be unique: ${d}`);
				let v = c ? T.get(d) : void 0;
				h && l.set(d, v);
				let y = p(n), x = m(n), S = r.x(y, x), C = r.y(y, x);
				if (!r.contains(S, C)) continue;
				_ ||= !!v, g ||= !v;
				let w = yp({
					index: e,
					anchorX: S,
					anchorY: C,
					width: i(n),
					height: a(n),
					anchorWidth: o(n),
					anchorHeight: s(n),
					priority: t.length
				}, v);
				b && l.set(d, w), t.push(w);
			}
			if (t.length) {
				let e = bp(t, n.xAxisLength, n.yAxisLength, b, _, g);
				b && d.push(e);
			}
			return t;
		});
		T = l, E = g, D = d, k = D.length > 0, k || (A = void 0);
	}
	return {
		name: "displace2d",
		parameters: y,
		needsFrame: () => k,
		advance(e) {
			if (!k) return !1;
			let t = xp(e, A), n = Sp(D, t, O);
			return k = n.pending, A = k ? e : void 0, n.changed;
		},
		run(e, t) {
			O = fp(g.read(t));
			let n = d && t[d];
			if (e !== x || v.some((e, n) => !Object.is(t[e], S[n]))) ee(e, t), x = e, S = v.map((e) => t[e]);
			else if (w && n === C) return w;
			return C = n, w = e.map((e, t) => {
				let n = wp(e.blocks, c);
				for (let e of n.rows) n.write(e, 0, 0), n.write(e, 1, 0);
				for (let e of E[t] ?? []) {
					let t = n.rows[e.index];
					n.write(t, 0, (b ? e.displayX : e.x) - e.anchorX), n.write(t, 1, (b ? e.displayY : e.y) - e.anchorY);
				}
				return {
					...e,
					blocks: n.blocks()
				};
			}), w;
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/axisLabelOverlap.js
function Dp(e, t, n, r) {
	if (e.length < 3 || !Ap(e, t, r)) return e;
	let i = e;
	do
		switch (n) {
			case "parity":
				i = Op(i);
				break;
			case "greedy":
				i = kp(i, t, r);
				break;
			default: throw Error("Invalid axis label overlap method: " + n);
		}
	while (i.length >= 3 && Ap(i, t, r));
	let a = e.at(-1);
	return i.length < 3 && i.at(-1) !== a && (i.length > 1 && i.pop(), i.push(a)), i;
}
function Op(e) {
	return e.filter((e, t) => t % 2 == 0);
}
function kp(e, t, n) {
	let r = [], i;
	for (let a of e) {
		let e = t(a);
		(i == null || !jp(i, e, n)) && (r.push(a), i = e);
	}
	return r;
}
function Ap(e, t, n) {
	let r = t(e[0]);
	for (let i = 1; i < e.length; i++) {
		let a = t(e[i]);
		if (jp(r, a, n)) return !0;
		r = a;
	}
	return !1;
}
function jp(e, t, n) {
	return n > Math.max(t[0] - e[1], e[0] - t[1]);
}
//#endregion
//#region ../core/src/data/columnar/kernels/axisLabels.js
function Mp(e) {
	if ((e.labelOverlap || e.labelFlush !== !1 || e.labelFlushZoomExtent) && !zp(e.labelAngle)) throw Error("Axis label layout requires an axis-aligned label angle.");
}
function Np(e, t, n, r, i, a) {
	let { rows: o, visible: s, offsets: c } = a;
	o.length = 0, s.clear(), c?.clear();
	let l = lp(t), u = t, d = "gapMapping" in t ? t.gapMapping(n) : void 0, f = (e) => (d ? d.position(e, .5) : u(e) + l) * n, p = (t, n) => Ip(n, i.labelWidth(t), e.labelFontSize, e.labelAngle, e.channel, e.labelAlign, e.labelBaseline), m = i.chromLabelWidth ? t.genome() : void 0;
	for (let a of r) {
		if (m) {
			let r = m.getChromosome(i.chromLabel(a));
			if (jp(p(a, (u(i.value(a)) + l) * n), Hp(t(r.continuousStart) * n, (d ? d.position(r.continuousEnd, 0, !0) : t(r.continuousEnd)) * n, i.chromLabelWidth(a), e.chromLabelPadding, e.chromLabelAlign, n), e.chromLabelSpacing)) continue;
		}
		o.push(a);
	}
	for (let t of o) {
		let r = i.value(t), a = f(r), o = e.labelFlushZoomExtent && i.zoomExtent(t) ? Vp(a, p(t, 0), n, e.labelFlushOffset) : e.labelFlush === !1 ? 0 : Bp(a, p(t, 0), n, e.labelFlush, e.labelFlushOffset), s = e.channel === "x" ? o : -o;
		i.setOffset(t, s), c?.set(r, s);
	}
	let h = Pp(e.labelOverlap, t), g = o.filter((e) => {
		if (i.label(e) === "") return !1;
		if (t.type !== "band" && t.type !== "point") return !0;
		let r = f(i.value(e));
		return r >= 0 && r <= n;
	}), _ = h ? Fp(g, (t) => {
		let n = p(t, f(i.value(t))), r = i.offset(t), a = e.channel === "x" ? r : -r;
		return [n[0] + a, n[1] + a];
	}, i.explicit, h, e.labelSeparation) : g;
	for (let e of _) s.add(i.value(e));
	for (let e of o) i.setVisible(e, s.has(i.value(e)));
}
function Pp(e, t) {
	switch (e) {
		case !1:
		case "parity":
		case "greedy": return e;
		case "auto": return ht(t.type) || t.type == "symlog" ? "greedy" : "parity";
		default: throw Error("Invalid axis label overlap method: " + e);
	}
}
function Fp(e, t, n, r, i) {
	let a = Dp(e.filter(n), t, r, i), o = Dp(e.filter((e) => !n(e) && a.every((n) => !jp(t(e), t(n), i))), t, r, i);
	return a.concat(o);
}
function Ip(e, t, n, r, i, a, o) {
	let s = -Lp(a) * t, c = s + t, l = -Rp(o) * n, u = l + n, d = -r * Math.PI / 180, f = Math.sin(d), p = Math.cos(d), m = i == "x" ? s * p - l * f : s * f + l * p, h = i == "x" ? c * p - l * f : c * f + l * p, g = i == "x" ? c * p - u * f : c * f + u * p, _ = i == "x" ? s * p - u * f : s * f + u * p;
	return [e + Math.min(m, h, g, _), e + Math.max(m, h, g, _)];
}
function Lp(e) {
	switch (e) {
		case "left": return 0;
		case "center": return .5;
		case "right": return 1;
		default: throw Error("Invalid label alignment: " + e);
	}
}
function Rp(e) {
	switch (e) {
		case "top": return 0;
		case "middle": return .5;
		case "bottom":
		case "alphabetic":
		case "baseline": return 1;
		default: throw Error("Invalid label baseline: " + e);
	}
}
function zp(e) {
	return e % 90 == 0;
}
function Bp(e, t, n, r, i) {
	let a = Math.abs(e), o = Math.abs(n - e);
	return a < o && a <= r ? -t[0] - i : o <= r ? -t[1] + i : 0;
}
function Vp(e, t, n, r) {
	return e < n - e ? Math.max(0, -e - t[0] - r) : Math.min(0, n - e - t[1] + r);
}
function Hp(e, t, n, r, i, a) {
	let o = Math.min(e, t), s = Math.max(e, t), c = s - o, l = Math.max(0, o), u = Math.min(a, s);
	if (n + 2 * r > c - r) return [l, u];
	switch (i) {
		case "left": {
			let e = l + r;
			return [e, e + n];
		}
		case "center": {
			let e = Math.max(n / 2, Math.min(a - n / 2, (l + u) / 2));
			return [e - n / 2, e + n / 2];
		}
		case "right": {
			let e = u - r;
			return [e - n, e];
		}
		default: throw Error("Invalid chromosome label alignment: " + i);
	}
}
//#endregion
//#region ../core/src/data/columnar/transforms/axisLabelLayout.js
function Up(e) {
	return ({ block: t, index: n }) => {
		let r = U(t, e);
		return r && _i(r, n);
	};
}
function Wp(e, t = "axisGeometry") {
	Mp(e);
	let n = Y(W(e.labelWidth)), r = e.chromLabelWidth && Y(W(e.chromLabelWidth)), i = Up("label"), a = Up("explicit"), o = Up("zoomExtent"), s = Up("value"), c = Up("chromLabel");
	return {
		name: "axisLabelLayout",
		parameters: [t],
		run(l, u) {
			let d = u[t];
			return l.map((t) => {
				if (!d.axisLength) return {
					...t,
					blocks: []
				};
				let l = wp(t.blocks, [e.labelOffset, e.labelVisible]), u = /* @__PURE__ */ new Map(), f = [];
				return Np(e, d.scale, d.axisLength, l.rows, {
					value: s,
					label: i,
					explicit: a,
					zoomExtent: o,
					chromLabel: c,
					labelWidth: n,
					chromLabelWidth: r,
					setOffset(e, t) {
						u.set(e, t), l.write(e, 0, t);
					},
					offset: (e) => u.get(e),
					setVisible: (e, t) => l.write(e, 1, t)
				}, {
					rows: f,
					visible: /* @__PURE__ */ new Set()
				}), {
					...t,
					blocks: l.select(f)
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/data/columnar/kernels/reservationMap.js
var Gp = class {
	constructor(e, t = -Infinity, n = Infinity) {
		this.maxSize = e, this.lowerLimit = t, this.upperLimit = n;
		let r = this.maxSize * 2 + 1;
		this.lowerLimits = new Float64Array(r), this.upperLimits = new Float64Array(r), this.lowerChildren = new Int32Array(r), this.upperChildren = new Int32Array(r), this.reset();
	}
	reset() {
		this.lowerLimits.fill(0), this.upperLimits.fill(0), this.lowerChildren.fill(0), this.upperChildren.fill(0), this.n = 1, this.lowerLimits[0] = this.lowerLimit, this.upperLimits[0] = this.upperLimit;
	}
	_findSlot(e, t, n = 0) {
		if (e >= this.lowerLimits[n] && t <= this.upperLimits[n]) {
			let r = this.lowerChildren[n];
			if (r) {
				let i = this._findSlot(e, t, r);
				return i >= 0 ? i : this._findSlot(e, t, this.upperChildren[n]);
			}
			return n;
		}
		return -1;
	}
	reserve(e, t) {
		if (t - e <= 0) throw Error("Cannot reserve an empty or negative-size slot!");
		if (this.n + 1 > this.lowerLimits.length) return !1;
		let n = this._findSlot(e, t);
		if (n < 0) return !1;
		let r = this.n++, i = this.n++;
		return this.lowerLimits[r] = this.lowerLimits[n], this.upperLimits[r] = e, this.lowerLimits[i] = t, this.upperLimits[i] = this.upperLimits[n], this.lowerChildren[n] = r, this.upperChildren[n] = i, !0;
	}
};
//#endregion
//#region ../core/src/data/columnar/kernels/topK.js
function Kp(e, t, n = (e) => +e, r = 0, i = e.length) {
	let a = i - r;
	if (t <= 0 || a <= 0) return [];
	let o = new sr(), s = 0;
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
//#region ../core/src/data/columnar/kernels/scoredLabelSelection.js
function qp(e) {
	let t = e.channel ?? "x";
	if (t !== "x" && t !== "y") throw Error("Invalid channel: " + t);
	return t;
}
function Jp(e, t, n) {
	let r = We(n.start), i = We(n.end), a = e.padding ?? 0, o = [];
	return (s, c) => {
		let l = t.getScale(), u = t.getAxisLength();
		if (!u) return !1;
		let d = lp(l), f = e.pos2 != null && "gapMapping" in l && l.gapMapping(u), p = l.domain(), m = Kp(s, 70, n.score, i.left(s, p[0]), r.right(s, p[1])), h = /* @__PURE__ */ new Map();
		for (let t of m) {
			let r = n.start(t), i = n.end(t), s = (f ? f.position(r) : l(r) + d) * u, p = (f ? f.position(i, 0, !0) : l(i) + d) * u, m = n.width(t) + a * 2, g = (s + p) / 2, _ = Math.max(0, (p - s - m) / 2);
			_ > 0 && (g += Math.min(Math.max(0, m / 2 - g), _), g -= Math.min(Math.max(0, m / 2 + g - u), _));
			let v = n.lane(t), y = h.get(v);
			y || (y = o[h.size] ??= new Gp(200), y.reset(), h.set(v, y)), y.reserve(g - m / 2, g + m / 2) && c(t, e.asMidpoint ? l.invert(g / u - (f ? 0 : d)) : void 0);
		}
		return !0;
	};
}
//#endregion
//#region ../core/src/data/columnar/transforms/filterScoredLabels.js
function Yp(e, t = "axisGeometry", n = W) {
	qp(e);
	let r = Y(n(e.pos, "pos")), i = e.pos2 ? Y(n(e.pos2, "pos2")) : r, a = Y(n(e.score, "score")), o = Y(n(e.width, "width")), s = e.lane ? Y(n(e.lane, "lane")) : () => 0, c = e.asMidpoint, l = /* @__PURE__ */ new WeakMap();
	return {
		name: "filterScoredLabels",
		parameters: [t],
		run(n, u) {
			let d = u[t], f = Jp(e, {
				getScale: () => d.scale,
				getAxisLength: () => d.axisLength
			}, {
				start: r,
				end: i,
				score: a,
				width: o,
				lane: s
			});
			return n.map((e) => {
				let t = l.get(e.blocks);
				t || (t = Array.from(Lu(e.blocks.map(Ai))), t.sort((e, t) => r(e) - r(t)), l.set(e.blocks, t));
				let n = [], i = c ? /* @__PURE__ */ new Map() : void 0;
				f(t, (e, t) => {
					if (n.push(e), i) {
						let { block: n, index: r } = e, a = i.get(n);
						if (!a) {
							let e = Array(n.length);
							a = {
								block: {
									...n,
									columns: {
										...n.columns,
										[c]: e
									}
								},
								column: e
							}, i.set(n, a);
						}
						a.column[r] = t;
					}
				});
				let a = Wu(n, i && ((e) => i.get(e).block));
				return {
					...e,
					blocks: a
				};
			});
		}
	};
}
//#endregion
//#region ../core/src/fonts/textMetrics.js
function Xp(e, t) {
	return e.requestFont(t);
}
function Zp(e, t, n) {
	return {
		width: e.measureWidth(t, n),
		height: e.getHeight(n)
	};
}
function Qp(e, t, n) {
	let r = t * Math.PI / 180, i = Math.abs(Math.sin(r)), a = Math.abs(Math.cos(r));
	return n == "vertical" ? e.width * i + e.height * a : e.width * a + e.height * i;
}
//#endregion
//#region ../core/src/data/transforms/auxiliaryData.js
function $p(e) {
	return "source" in e.from && e.from.source == "input";
}
function em(e) {
	return e.type == "lookup" && !$p(e) || e.type == "coordinateLookup" || e.type == "cross";
}
function tm(e) {
	if (e.type == "lookup") {
		let t = e;
		if ($p(t)) return;
		if ("lazy" in t.from && t.from.lazy.type !== "axisGenome") throw Error("Lookup tables cannot use lazy data sources other than axisGenome.");
		return {
			data: t.from,
			transforms: []
		};
	}
	if (e.type == "coordinateLookup") {
		let t = e;
		return {
			data: t.from.data,
			transforms: nm(t.from.transform ?? [])
		};
	}
	if (e.type == "cross") {
		let t = e;
		if ("lazy" in t.from.data) throw Error("Cross cannot use lazy foreign data.");
		return {
			data: t.from.data,
			transforms: nm(t.from.transform ?? [])
		};
	}
}
function nm(e) {
	if (e.some(em)) throw Error("Transforms with side inputs cannot be used in a side-input transform pipeline.");
	return e;
}
//#endregion
//#region ../core/src/data/columnarOperators.js
function rm(e, t = "x") {
	if (t !== "x" && t !== "y") throw Error("Invalid channel: " + t);
	let n = e.getScaleResolution(t).getScale(), r = "genome" in n ? n.genome() : void 0;
	if (!r) throw Error("LinearizeGenomicCoordinate transform requires a locus scale!");
	return r;
}
function im(e) {
	return {
		totalSize: e.totalSize,
		chromosomeOffsets: e.cumulativeChromPositions
	};
}
function am(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = (e, n, r) => {
		let i = {}, o = _r(e, i, {
			diagnosticSource: r?.diagnosticSource,
			resolveScaleResolution: (e) => t.getScaleResolution(e)
		}), s = o.scaleDependencies.map((e) => {
			let t = "\0scale" + a.size;
			return a.set(t, e), t;
		}), c = (e) => ({
			...i,
			...e
		});
		return {
			globals: o.globals,
			dependencies: s,
			createEvaluator: (e) => o.createEvaluator(c(e)),
			createBlockEvaluator: o.createBlockEvaluator && ((e) => {
				let t = o.createBlockEvaluator(e);
				return (e, n, r) => t(c(e), n, r);
			})
		};
	}, s = (n, r, i, a = e) => {
		let o = a[r], s = o == null ? [] : [r];
		return Array.isArray(o) && i !== void 0 && s.push(i), Vi(n, t.paramRuntime.getSpecLocation(a, s));
	}, c = e.type === "coordinateLookup" ? lm(e, t, n, a, s) : om(e, o, t, a, r, s, i);
	for (let e of c.parameters ?? []) {
		if (a.has(e)) continue;
		let n = t.paramRuntime.getParamRef(e);
		if (!n) throw Error(`Unknown parameter "${e}".`);
		a.set(e, n);
	}
	let l = "debounce" in e ? e.debounce : void 0;
	if (l !== void 0 && (!Number.isFinite(l) || l < 0)) throw Error(`The debounce for ${e.type} must be a non-negative finite number.`);
	return {
		operator: c,
		refs: a,
		debounce: l
	};
}
function om(e, t, n, r, i, a, o) {
	switch (e.type) {
		case "filter": {
			if ("expr" in e) return fu(e, t, i);
			let { param: r, empty: a = !0, fields: o = {} } = e, s = n.paramRuntime.findValue(r);
			if (!s) throw Error(`Selection parameter "${r}" not found.`);
			if (Ee(s)) {
				let { component: t } = s, i = o[t];
				if (Object.keys(o).length !== 1 || !i) throw Error(`Category filter fields must map the declared component "${t}".`);
				return pu(r, Vi(i, n.paramRuntime.getSpecLocation(e, ["fields", t])), a);
			}
			let c = Ct(s) && Object.keys(s.intervals).every((e) => (e === "x" || e === "y") && o[e] != null && o[`${e}2`] == null);
			return fu({
				expr: mt(e, s),
				interval: c ? e : void 0,
				acceptsAllRows: a ? (e) => !Fe(e[r]) : void 0
			}, t);
		}
		case "formula": return mu(e, t, i);
		case "collect": return ed(e, a);
		case "lookup": return nd(e, { self: $p(e) }, a);
		case "cross": return uf();
		case "values": return Iu(e, a);
		case "identifier": return Cd();
		case "linearizeGenomicCoordinate": {
			let t = "\0assembly";
			return r.set(t, n.paramRuntime.signal(t, im(rm(n, e.channel)))), Sd(e, t, a);
		}
		case "sample": return wd(e);
		case "aggregate": return Pu(e, (t, r) => n.paramRuntime.getSpecLocation(e, [t, r]));
		case "project": return hu(e, a);
		case "flatten": return id(e, a);
		case "flattenSequence": return sd(e, a);
		case "flattenCigar": return hd(e, a);
		case "flattenCompressedExons": return ud(e, a);
		case "flattenDelimited": return od(e, a);
		case "alignmentMismatches": return yd(e, a);
		case "regexExtract": return bd(e, a);
		case "regexFold": return xd(e, o);
		case "coverage": return Md(e, a);
		case "categoricalCoverage": return Nd(e, a);
		case "setIntersection": return lf(e, a);
		case "dendrogram": return Sf(e, t);
		case "displace1d": return If(e, t, a);
		case "displace2d": return cm(e, t, n, r, a);
		case "pileup": return Pd(e, a);
		case "measureText":
		case "truncateText": {
			let r = Xp(n.context.textMetrics, e), i = r.measureWidth.bind(r);
			return e.type === "measureText" ? wf(e, i, t, a) : Ef(e, i, a);
		}
		case "packLegendLabels": return jf(e, t, a);
		case "axisLabelLayout":
		case "filterScoredLabels": {
			let t = "\0axisGeometry", i = e.type === "axisLabelLayout", o = i ? e.channel : qp(e);
			return r.set(t, sm(n, o, i)), i ? Wp(e, t) : Yp(e, t, a);
		}
		case "stack": return Fd(e, a);
		case "window": return nf(e, a);
		case "joinaggregate": return rf(e, a);
		default: throw Error(`Columnar transform "${e.type}" is not bound yet.`);
	}
}
function sm(e, t, n = !1) {
	let r = e.getScaleResolution(t);
	if (!r) throw Error(`Layout requires a ${t} scale.`);
	let i = t === "x" ? "width" : "height", a = n ? () => e.layoutCoords?.[i] ?? r.getAxisLength() : () => r.getAxisLength(), o = e.paramRuntime.signal("axis length", a());
	return e.registerDisposer(e._addBroadcastHandler("layoutComputed", () => o.set(a()))), e.paramRuntime.computed("axis geometry", [r.getMappingRef(), o], () => ({
		scale: r.getScale(),
		axisLength: o.get()
	}));
}
function cm(e, t, n, r, i) {
	let a = "\0displaceViewport", o = sm(n, "x"), s = sm(n, "y"), c = st(n) !== void 0;
	r.set(a, n.paramRuntime.computed("displacement viewport", [o, s], () => ({
		xScale: o.get().scale,
		yScale: s.get().scale,
		xAxisLength: o.get().axisLength,
		yAxisLength: s.get().axisLength,
		triangle: c
	})));
	let l = n.context.animator;
	if (l.transitionsEnabled === !1) return Ep(e, t, a, void 0, i);
	let u = "\0displaceFrame", d = n.paramRuntime.signal("displacement frame", 0);
	r.set(u, d);
	let f = Ep(e, t, a, u, i), p = !1, m = !1, h = () => {
		f.needsFrame() && !p && (p = !0, l.requestTransition(g));
	}, g = (e) => {
		m || (p = !1, f.advance(e) && (d.set(d.get() + 1), n.paramRuntime.flushNow()), h());
	};
	return n.registerDisposer(() => {
		m = !0, l.cancelTransition(g);
	}), {
		...f,
		run(e, t, n) {
			let r = f.run(e, t, n);
			return h(), r;
		}
	};
}
function lm(e, t, n, r, i) {
	let a = e.channel ?? "x";
	if (!(n instanceof ps)) throw Error("Coordinate lookup requires a single-axis lazy side data source.");
	let o = t.getScaleResolution(a);
	if (n.channel !== a || n.scaleResolution !== o) throw Error("Coordinate lookup data must use the same positional scale and channel.");
	let s = "\0targetDomain", c = "\0assembly";
	return r.set(s, o.getDomainRef()), [e.fields ?? e.key].flat().length === 2 && r.set(c, t.paramRuntime.signal(c, rm(t, a).cumulativeChromPositions)), pf(e, {
		side: e.type,
		coverageSide: "coverage",
		target: s,
		assembly: c
	}, i);
}
//#endregion
//#region ../core/src/marks/rect.js
var um = class extends On {
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"x2",
			"y2",
			"x2Offset",
			"y2Offset",
			"fill",
			"stroke",
			"fillOpacity",
			"strokeOpacity",
			"strokeWidth"
		];
	}
	getOffsetBand(e) {
		return +(e == "x2Offset" || e == "y2Offset");
	}
	fixEncoding(e) {
		return jn(e, "x", wt(e.xOffset)), jn(e, "y", wt(e.yOffset)), Nn(e, this.properties.filled), Pn(e, this.properties.filled), delete e.color, delete e.opacity, e;
	}
};
//#endregion
//#region ../core/src/marks/ruleLikeEncoding.js
function dm(e, t) {
	if (Cn(e, "x"), Cn(e, "y"), !(e.x && e.y && e.x2 && e.y2)) {
		if (e.x && e.x2 && !e.y) e.y = { value: .5 }, e.y2 = e.y;
		else if (e.y && e.y2 && !e.x) e.x = { value: .5 }, e.x2 = e.x;
		else if (e.x && !e.y) e.y = { value: 0 }, e.y2 = { value: 1 }, e.x2 = e.x;
		else if (e.y && !e.x) e.x = { value: 0 }, e.x2 = { value: 1 }, e.y2 = e.y;
		else if (e.x && e.y && e.y2) e.x2 = e.x;
		else if (e.y && e.x && e.x2) e.y2 = e.y;
		else if (e.y && e.x) {
			if (!e.x2 && gt(e.y) && e.y.type == "quantitative") e.x2 = e.x, e.y2 = { datum: 0 };
			else if (!e.y2 && gt(e.x) && e.x.type == "quantitative") e.y2 = e.y, e.x2 = { datum: 0 };
			else throw Error(`Cannot infer ${t} mark's secondary position channel from the encoding: ` + JSON.stringify(e));
		} else throw Error(`At a minimum, either the x or y channel must be defined in the ${t} mark's encoding: ` + JSON.stringify(e));
	}
	return e;
}
//#endregion
//#region ../core/src/marks/arrow.js
var fm = class extends On {
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"x2",
			"y2",
			"x2Offset",
			"y2Offset",
			"fill",
			"stroke",
			"fillOpacity",
			"strokeOpacity",
			"strokeWidth",
			"size",
			"direction"
		];
	}
	fixEncoding(e) {
		return dm(e, "arrow"), !e.size && pm(this.properties.size) && (e.size = mm(this.properties.size, this.properties.size.channel ?? "auto", e)), Nn(e, this.properties.filled), Pn(e, this.properties.filled), delete e.color, delete e.opacity, e;
	}
};
function pm(e) {
	return typeof e == "object" && !!e && "band" in e && typeof e.band == "number";
}
function mm(e, t, n) {
	let r = hm(t, n), i = r == "x" ? "width" : "height", a = n[r];
	return { value: { expr: `${gt(a) && a.scale !== null ? `bandwidth("${r}") * ${i}` : i} * ${e.band}` } };
}
function hm(e, t) {
	if (e == "auto") return gm(t);
	if (_m(t)) throw Error("Band-relative arrow size is not supported for diagonal arrows.");
	return e;
}
function gm(e) {
	if (_m(e)) throw Error("Band-relative arrow size is not supported for diagonal arrows.");
	return vm(e) ? "y" : "x";
}
function _m(e) {
	return vm(e) && ym(e);
}
function vm(e) {
	return e.x2 != null && e.x2 !== e.x;
}
function ym(e) {
	return e.y2 != null && e.y2 !== e.y;
}
//#endregion
//#region ../core/src/marks/rule.js
var bm = "horizontal", xm = "vertical", Sm = class extends On {
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"x2",
			"y2",
			"x2Offset",
			"y2Offset",
			"size",
			...this.getType() == "rule" ? [
				"fill",
				"fillOpacity",
				"stroke",
				"strokeWidth",
				"strokeOpacity"
			] : []
		];
	}
	fixEncoding(e) {
		if (this.getType() == "tick") this.fixTickEncoding(e), bn(e, "fill");
		else {
			dm(e, "rule");
			let t = this.properties.filled;
			e.fill || (t ? bn(e, "fill") : e.fill = { value: null }), !e.stroke && !t && bn(e, "stroke"), e.stroke ??= { value: null }, "value" in e.stroke && e.stroke.value === null && !("condition" in e.stroke) && (e.strokeWidth = { value: 0 });
		}
		return delete e.color, e;
	}
	fixTickEncoding(e) {
		let t = this.properties;
		e.x ??= { value: .5 }, e.y ??= { value: .5 }, e.size = { value: t.thickness };
		let n = t.orient ?? Cm(e);
		if (!n) throw Error("Cannot infer tick orientation from the encoding. Specify the tick mark's orient explicitly.");
		return wm(e, n), e;
	}
};
function Cm(e) {
	if (!e.y) return xm;
	if (!e.x) return bm;
	let t = Tm(e.x), n = Tm(e.y);
	if (!t && n) return xm;
	if (t && !n) return bm;
}
function wm(e, t) {
	t == xm ? (e.x2 = e.x, Tm(e.y) ? [e.y, e.y2] = Dm(e.y) : (e.y = { value: 0 }, e.y2 = { value: 1 })) : (e.y2 = e.y, Tm(e.x) ? [e.x, e.x2] = Dm(e.x) : (e.x = { value: 0 }, e.x2 = { value: 1 }));
}
function Tm(e) {
	return gt(e) && (e.type == "ordinal" || e.type == "nominal");
}
function Em(e, t) {
	return y(e, {
		...e,
		band: t
	});
}
function Dm(e) {
	let t = (1 - (e.band ?? 1)) / 2;
	return [Em(e, t), Em(e, 1 - t)];
}
//#endregion
//#region ../core/src/marks/link.js
var Om = class extends On {
	constructor(e) {
		super(e), this.properties.noFadingOnSecondPass ??= this.properties.noFadingOnPointSelection ?? !1;
	}
	get defaultHitTestMode() {
		return "endpoints";
	}
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"x2",
			"y2",
			"x2Offset",
			"y2Offset",
			"size"
		];
	}
	fixEncoding(e) {
		return e.x2 ||= gt(e.x) ? { datum: 0 } : e.x, e.y2 ||= gt(e.y) ? { datum: 0 } : e.y, e;
	}
}, km = class extends On {
	#e;
	constructor(e) {
		super(e), this.#e = m(e.paramRuntime, this.properties.fitToBand, "Reactive text fitToBand changes are not supported.", (t) => e.registerDisposer(t)) ?? !1, this.fontMeasurement = Xp(e.context.textMetrics, this.properties);
	}
	initializeEncoders() {
		let e = !this.encoders;
		super.initializeEncoders(), e && this.watchEncodedDataExpressions(["text", "logoLetters"]);
	}
	getSupportedChannels() {
		return [
			...super.getSupportedChannels(),
			"x2",
			"y2",
			"x2Offset",
			"y2Offset",
			"size",
			"fill",
			"fillOpacity",
			"text",
			"angle"
		];
	}
	fixEncoding(e) {
		e.fill || bn(e, "fill"), delete e.color;
		for (let t of xt) this.#e ? jn(e, t) : xn(e, t);
		return e;
	}
};
//#endregion
//#region ../../node_modules/d3-ease/src/cubic.js
function Am(e) {
	return --e * e * e + 1;
}
function jm(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
//#endregion
//#region ../core/src/utils/eerp.js
function Mm(e, t, n) {
	return e * (t / e) ** +n;
}
//#endregion
//#region ../core/src/scales/domainLifecycle.js
function Nm(e, t) {
	return {
		visibleDomain: e,
		resetDomain: t,
		initialReference: void 0,
		dataExtent: void 0,
		phase: "collecting",
		transition: void 0,
		transitionSerial: 0
	};
}
function Pm(e, t, n) {
	switch (t.type) {
		case "set": return Im(e, { domain: t.domain }, 0, n);
		case "frame":
		case "finish": return e.transition?.id === t.id ? Lm(t.type === "finish" ? {
			...e,
			transition: void 0
		} : e, t.type === "finish" ? e.transition.target : t.target, n) : Rm(e);
		case "navigate": {
			let r = "viewport" in t.target;
			if (n.scaleKind === "discrete" && !r) throw Error("Discrete domains do not support navigation or reset.");
			return Im(e.phase === "collecting" && !r ? {
				...e,
				phase: "interacted"
			} : e, t.target, t.duration, n);
		}
		case "data":
		case "configuration":
		case "expression":
		case "selection":
		case "selection-sync":
		case "viewport":
		case "membership": return Fm(e, t, n);
		default: throw Error("Unknown domain update: " + t.type);
	}
}
function Fm(e, t, n) {
	let r = {
		...e,
		resetDomain: t.resetDomain,
		dataExtent: t.dataExtent,
		initialReference: e.phase === "ready" ? e.initialReference : t.referenceDomain ?? e.initialReference,
		phase: t.readiness === "ready" ? "ready" : e.phase
	};
	if (t.candidate === void 0) return Rm(r);
	let i = t.type === "selection" || t.type === "selection-sync";
	if (t.type === "selection-sync" && I(t.candidate, e.visibleDomain) || !(n.selectionLinked || i || t.type === "configuration" || t.type === "expression" && !n.animateChanges) && e.phase !== "collecting" && n.zoomable) return Rm(r);
	let a = t.type === "selection-sync" || t.type === "data" || t.type === "membership";
	if (n.selectionLinked && a && e.transition && I(t.candidate, e.visibleDomain) || e.transition && "viewport" in e.transition.target && I(t.candidate, e.visibleDomain)) return Rm(r);
	let o = e.phase === "ready" && n.scaleKind === "continuous" && n.rendered && n.animateChanges && !n.selectionLinked && !i;
	return o && e.transition && "domain" in e.transition.target && I(t.candidate, e.transition.target.domain) ? Rm(r) : Im(r, { domain: t.candidate }, o ? 500 : 0, n);
}
function Im(e, t, n, r) {
	let i = "viewport" in t, a = i ? t.viewport?.interval ?? [0, e.visibleDomain.length] : t.domain, o = i ? t.viewport?.gapRanks : t.gapDomain, s = i ? e.viewport?.interval ?? [0, e.visibleDomain.length] : e.visibleDomain;
	if (n > 0 && (i || r.scaleKind !== "discrete") && s.length === 2 && a.length === 2 && Number.isFinite(+a[1] - a[0]) && Number.isFinite(+s[1] - s[0]) && (+a[1] - a[0]) * (+s[1] - s[0]) > 0 && (!I(a, s) || !I(o ?? [], (i ? e.viewport?.gapRanks : e.gapDomain) ?? []))) {
		let r = e.transitionSerial + 1;
		return {
			state: {
				...e,
				transition: {
					id: r,
					target: t
				},
				transitionSerial: r
			},
			domainChanged: !1,
			syncSelection: !1,
			transition: {
				type: "start",
				id: r,
				from: s,
				to: a,
				target: t,
				duration: n
			}
		};
	}
	return {
		...Lm({
			...e,
			transition: void 0
		}, t, r),
		transition: e.transition ? { type: "cancel" } : { type: "none" }
	};
}
function Lm(e, t, n) {
	if ("viewport" in t) return Rm({
		...e,
		viewport: t.viewport
	});
	let { domain: r, gapDomain: i } = t, a = !I(r, e.visibleDomain) || !I(i ?? [], e.gapDomain ?? []);
	return {
		state: a ? {
			...e,
			visibleDomain: r,
			gapDomain: i,
			viewport: e.phase === "ready" ? Vs(e.viewport ? { interval: e.viewport.interval } : e.viewport, r.length) : e.viewport
		} : e,
		domainChanged: a,
		syncSelection: n.selectionLinked && n.zoomable,
		transition: { type: "none" }
	};
}
function Rm(e) {
	return {
		state: e,
		domainChanged: !1,
		syncSelection: !1,
		transition: { type: "none" }
	};
}
//#endregion
//#region ../core/src/scales/domainRuntime.js
var zm = 2 ** 53 - 1 - 1, Bm = class {
	#e;
	#t;
	#n;
	#r;
	policy = () => {
		throw Error("Domain inputs are not bound.");
	};
	#i = [];
	#a;
	#o = !1;
	#s = !1;
	#c = !1;
	#l = !1;
	#u;
	#d;
	syncSelection = () => void 0;
	constructor({ runtime: e, manager: t, animator: n, domain: r, resetDomain: i, notifyDomain: a, notifyViewport: o, publishZoom: s, renderImmediately: c }) {
		let l = new Dr(() => e);
		this.#e = l, this.#t = t, this.#n = n, this.#r = l.signal("domain state", {
			...Nm(r, i),
			viewport: "viewport" in t.scale ? t.scale.viewport() : void 0
		});
		let u = l.computed("scale viewport", [this.#r], () => this.state.viewport, { equals: cr });
		o && l.effect([u], () => {
			this.state.viewport !== void 0 && o();
		}), this.domain = l.computed("displayed domain", [this.#r], () => this.state.visibleDomain, { equals: I }), this.#u = s, l.effect([this.domain], a), this.#d = l.signal("domain render publication", 0), l.effect([this.domain, this.#d], () => {
			if (!this.#s && !this.#c) return;
			let e = this.#c;
			this.#c = !1, this.#s = !1, e ? c() : n.requestRender();
		});
	}
	domain;
	get runtime() {
		return this.#e;
	}
	get state() {
		return this.#r.get();
	}
	get stateRef() {
		return this.#r;
	}
	update(e, t = !0) {
		if (this.#o) return Promise.resolve();
		let n = new Promise((n, r) => {
			this.#i.push({
				update: e,
				render: t,
				resolve: n,
				reject: r
			});
		});
		return this.#e.requestUpdate(this.#f, zm, this.#p), n.catch(() => {}), this.#e.flushNow({ afterTransaction: !0 }), n;
	}
	cancelSourceUpdates() {
		this.#i = this.#i.filter((e) => "candidate" in e.update ? (e.resolve(), !1) : !0), this.#l = !1, this.#e.cancelUpdate(this.#m);
	}
	#f = () => {
		if (this.#i.length) {
			let e = this.#i.shift();
			try {
				let t = e.update;
				if (t.type === "selection-sync" && !I(t.candidate, this.state.visibleDomain)) {
					e.resolve();
					return;
				}
				t.type === "set" ? t = {
					...t,
					domain: this.#t.normalizeDomain(t.domain)
				} : "target" in t && "domain" in t.target && !t.target.gapDomain && (t = {
					...t,
					target: { domain: this.#t.normalizeDomain(t.target.domain) }
				}), "readiness" in t && this.state.phase !== "ready" && (t.type !== "selection-sync" && (this.#l = t.readiness === "ready", this.#e.requestUpdate(this.#m, zm + 1, this.#p)), t = {
					...t,
					readiness: "pending"
				});
				let n = this.state, r = Pm(n, t, this.policy()), i = !cr(n.viewport, r.state.viewport);
				if (r.transition.type !== "none" && this.#g(), r.domainChanged && (this.#t.mirrorDomain(r.state.visibleDomain, r.state.gapDomain), this.#s ||= e.render), i && (this.#t.mirrorViewport(r.state.viewport ?? null), this.#s ||= e.render), this.#r.set(r.state), r.syncSelection && (this.syncSelection(), this.#o) || (r.domainChanged || i || !cr(n.initialReference, r.state.initialReference) || !cr(n.dataExtent, r.state.dataExtent)) && (this.#u(), this.#o)) {
					e.resolve();
					return;
				}
				this.#s && this.#h(), r.transition.type === "start" ? this.#_(r.transition).then(e.resolve, e.reject) : e.resolve();
			} catch (t) {
				throw e.reject(t), this.#p(t), t;
			} finally {
				this.#i.length && this.#e.requestUpdate(this.#f, zm, this.#p);
			}
		}
	};
	#p = (e) => {
		this.#l = !1;
		for (let t of this.#i.splice(0)) t.reject(e);
	};
	#m = () => {
		if (!this.#o && this.#l && this.state.phase !== "ready") {
			let e = Vs(this.state.viewport, this.state.visibleDomain.length), t = !cr(e, this.state.viewport);
			t && this.#t.mirrorViewport(e ?? null), this.#r.set({
				...this.state,
				phase: "ready",
				viewport: e
			}), t && this.#u();
		}
	};
	#h() {
		this.#d.set(this.#d.get() + 1);
	}
	renderImmediately() {
		this.#o || (this.#c = !0, this.#h(), this.#e.flushNow({ afterTransaction: !0 }));
	}
	#g() {
		this.#a &&= (this.#a.canceled = !0, void 0);
	}
	async #_(e) {
		let t = e.from, n = e.to, r = t[1] - t[0], i = n[1] - n[0], a = t[0] + r / 2, o = n[0] + i / 2, s = this.#t.scale, c = "navigationMapping" in s ? s : void 0, l = c?.navigationMapping(), u = c?.copy();
		u && ("viewport" in e.target ? u.viewport(e.target.viewport) : u.domain(n, e.target.gapDomain));
		let d = u?.navigationMapping(), f = vr();
		this.#a = f, await this.#n.transition({
			duration: e.duration,
			easingFunction: jm,
			cancelToken: f,
			onUpdate: (s) => {
				if (f.canceled) return;
				if (l && d) {
					let t = l.interpolate(d, s);
					this.update({
						type: "frame",
						id: e.id,
						target: "viewport" in e.target ? { viewport: {
							interval: t.domain,
							gapRanks: t.ranks
						} } : {
							domain: t.domain,
							gapDomain: t.ranks
						}
					});
					return;
				}
				let c = Mm(r, i, s), u = r === i ? s : (r - c) / (r - i), p = u * o + (1 - u) * a;
				this.update({
					type: "frame",
					id: e.id,
					target: { domain: [t[0] === n[0] ? t[0] : p - c / 2, t[1] === n[1] ? t[1] : p + c / 2] }
				});
			}
		}), !f.canceled && this.state.transition?.id === e.id && (this.#a = void 0, await this.update({
			type: "finish",
			id: e.id
		}));
	}
	dispose() {
		this.#o = !0, this.#g(), this.#e.cancelUpdate(this.#f), this.#e.cancelUpdate(this.#m);
		for (let e of this.#i.splice(0)) e.resolve();
		this.#e.dispose();
	}
};
//#endregion
//#region ../core/src/scales/selectionDomainUtils.js
function Vm(e, t) {
	let n = e.getValue(t);
	if (n) {
		if (!Ct(n)) throw Error(`Selection domain parameter "${t}" must be an interval selection.`);
		return n;
	}
}
function Hm(e) {
	return e && Vm(e.runtime, e.param);
}
function Um(e, t) {
	let n = e.paramRuntime.paramConfigs.get(t.param);
	if (!n || !g(n)) return;
	let r = _e(n.select);
	if (Me(r) && r.encodings?.includes(t.encoding) && e.paramRuntime.findRuntimeForParam(t.param) === t.runtime) return n;
}
function Wm(e, t) {
	let n = !1;
	return e.visit((e) => {
		let r = Um(e, t);
		r && r.persist !== !1 && (n = !0);
	}), n;
}
function Gm(e, t) {
	return (/* @__PURE__ */ new Set([...e.getLayoutAncestors(), ...e.getDataAncestors()])).values().some((e) => Um(e, t));
}
function Km(e, t, n = {}) {
	if (!e || e.length !== 2) return;
	let r = Number(e[0]), i = Number(e[1]);
	if (!Number.isFinite(r) || !Number.isFinite(i)) return;
	let a = Math.min(r, i), o = Math.max(r, i);
	if (a = Math.max(t[0], a), o = Math.min(t[1], o), !(a > o) && !(n.roundToIntegers && (a = Math.round(a), o = Math.round(o), a = Math.max(t[0], a), o = Math.min(t[1], o), a > o))) return [a, o];
}
//#endregion
//#region ../core/src/genome/locusFormat.js
var qm = Rt(",d");
function Jm(e) {
	return e.chrom + ":" + qm(Math.floor(e.pos + 1));
}
function Ym(e) {
	return !Qn(e) && "chrom" in e ? Jm(e) : "" + e;
}
function Xm(e, t) {
	return e.chrom + ":" + qm(Math.floor(e.pos + 1)) + "-" + (e.chrom == t.chrom ? "" : t.chrom + ":") + qm(Math.ceil(t.pos));
}
//#endregion
//#region ../core/src/genome/genomes.js
var Zm = {
	dm6: "chr3R	32079331\nchr3L	28110227\nchr2R	25286936\nchrX	23542271\nchr2L	23513712\nchrY	3667352\nchr4	1348131\nchrM	19524",
	hg18: "chr1	247249719\nchr2	242951149\nchr3	199501827\nchr4	191273063\nchr5	180857866\nchr6	170899992\nchr7	158821424\nchr8	146274826\nchr9	140273252\nchr10	135374737\nchr11	134452384\nchr12	132349534\nchr13	114142980\nchr14	106368585\nchr15	100338915\nchr16	88827254\nchr17	78774742\nchr18	76117153\nchr19	63811651\nchr20	62435964\nchr21	46944323\nchr22	49691432\nchrX	154913754\nchrY	57772954\nchrM	16571",
	hg19: "chr1	249250621\nchr2	243199373\nchr3	198022430\nchr4	191154276\nchr5	180915260\nchr6	171115067\nchr7	159138663\nchr8	146364022\nchr9	141213431\nchr10	135534747\nchr11	135006516\nchr12	133851895\nchr13	115169878\nchr14	107349540\nchr15	102531392\nchr16	90354753\nchr17	81195210\nchr18	78077248\nchr19	59128983\nchr20	63025520\nchr21	48129895\nchr22	51304566\nchrX	155270560\nchrY	59373566\nchrM	16571",
	hg38: "chr1	248956422\nchr2	242193529\nchr3	198295559\nchr4	190214555\nchr5	181538259\nchr6	170805979\nchr7	159345973\nchr8	145138636\nchr9	138394717\nchr10	133797422\nchr11	135086622\nchr12	133275309\nchr13	114364328\nchr14	107043718\nchr15	101991189\nchr16	90338345\nchr17	83257441\nchr18	80373285\nchr19	58617616\nchr20	64444167\nchr21	46709983\nchr22	50818468\nchrX	156040895\nchrY	57227415\nchrM	16569",
	hs1: "chr1	248387328\nchr2	242696752\nchr3	201105948\nchr4	193574945\nchr5	182045439\nchr6	172126628\nchr7	160567428\nchr8	146259331\nchr9	150617247\nchr10	134758134\nchr11	135127769\nchr12	133324548\nchr13	113566686\nchr14	101161492\nchr15	99753195\nchr16	96330374\nchr17	84276897\nchr18	80542538\nchr19	61707364\nchr20	66210255\nchr21	45090682\nchr22	51324926\nchrX	154259566\nchrY	62460029\nchrM	16569",
	mm9: "chr1	197195432\nchr2	181748087\nchr3	159599783\nchr4	155630120\nchr5	152537259\nchr6	149517037\nchr7	152524553\nchr8	131738871\nchr9	124076172\nchr10	129993255\nchr11	121843856\nchr12	121257530\nchr13	120284312\nchr14	125194864\nchr15	103494974\nchr16	98319150\nchr17	95272651\nchr18	90772031\nchr19	61342430\nchrX	166650296\nchrY	15902555\nchrM	16299",
	mm10: "chr1	195471971\nchr2	182113224\nchr3	160039680\nchr4	156508116\nchr5	151834684\nchr6	149736546\nchr7	145441459\nchr8	129401213\nchr9	124595110\nchr10	130694993\nchr11	122082543\nchr12	120129022\nchr13	120421639\nchr14	124902244\nchr15	104043685\nchr16	98207768\nchr17	94987271\nchr18	90702639\nchr19	61431566\nchrX	171031299\nchrY	91744698\nchrM	16299"
};
function Qm(e) {
	if (!(e in Zm)) throw Error(`Unknown assembly: ${e}`);
	return Zm[e].split("\n").map((e) => {
		let t = e.split("	");
		return {
			name: t[0],
			size: parseInt(t[1])
		};
	});
}
//#endregion
//#region ../core/src/genome/genome.js
var $m = class {
	constructor(e) {
		if (this.config = {
			name: "custom",
			...e
		}, "baseUrl" in e) throw Error("The `baseUrl` property in genome config has been removed in GenomeSpy v0.52.0. Use `url` instead. See https://genomespy.app/docs/grammar/genomic-coordinates/.");
		if (!ih(e)) throw Error("Not a genome configuration: " + JSON.stringify(e));
		if (this.chromosomes = [], this.cumulativeChromPositions = /* @__PURE__ */ new Map(), this.chromosomesByName = /* @__PURE__ */ new Map(), this.startByIndex = [], this.totalSize = 0, oh(this.config)) this.setChromSizes(this.config.contigs);
		else if (!ah(this.config)) {
			let e = Qm(this.config.name);
			if (e) this.setChromSizes(e);
			else throw Error(`Unknown genome: ${this.config.name}. Please provide contigs or a URL. See https://genomespy.app/docs/grammar/genomic-coordinates/.`);
		}
	}
	get name() {
		return this.config.name;
	}
	async load(e) {
		if (ah(this.config)) try {
			let t = ci(e, this.config.url), n = await fetch(t);
			if (!n.ok) throw Error(`${n.status} ${n.statusText}`);
			this.setChromSizes(eh(await n.text()));
		} catch (e) {
			throw Error(`Could not load chrom sizes: ${this.config.url}. Reason: ${e.message}`, { cause: e });
		}
	}
	hasChrPrefix() {
		return this.chromosomes.some((e) => e.name.startsWith("chr"));
	}
	setChromSizes(e) {
		this.chromosomes = [], this.cumulativeChromPositions = /* @__PURE__ */ new Map(), this.chromosomesByName = /* @__PURE__ */ new Map();
		let t = 0;
		this.startByIndex = [0];
		for (let n = 0; n < e.length; n++) {
			this.startByIndex.push(t);
			let r = e[n].size, i = {
				...e[n],
				continuousStart: t,
				continuousEnd: t + r,
				continuousInterval: [t, t + r],
				index: n,
				number: n + 1,
				odd: !(n & 1)
			};
			this.chromosomes.push(i), t += i.size;
		}
		let n = Yi(this.chromosomes);
		for (let [e, t] of n) this.chromosomesByName.set(e, t);
		for (let e of this.chromosomes) {
			this.chromosomesByName.set(e.number, e);
			let t = String(e.number);
			this.chromosomesByName.has(t) || this.chromosomesByName.set(t, e);
		}
		for (let [e, t] of this.chromosomesByName) this.cumulativeChromPositions.set(e, t.continuousStart);
		this.totalSize = t;
	}
	getExtent() {
		return [0, this.totalSize];
	}
	toContinuous(e, t) {
		let n = this.cumulativeChromPositions.get(e);
		if (n === void 0) throw Error("Unknown chromosome/contig: " + e);
		return n + +t;
	}
	toChromosome(e) {
		if (e > this.totalSize) return;
		e = Math.floor(e);
		let t = ot(this.startByIndex, e) - 1;
		if (t > 0 && t <= this.chromosomes.length) return this.chromosomes[t - 1];
	}
	toChromosomal(e) {
		let t = this.toChromosome(e);
		if (t) return {
			chrom: t.name,
			pos: Math.floor(e) - t.continuousStart
		};
	}
	getChromosome(e) {
		return this.chromosomesByName.get(e);
	}
	formatInterval(e) {
		return Xm(...this.toChromosomalInterval(e));
	}
	formatLocus(e) {
		let t = this.toChromosomal(e);
		if (t) return Jm(t);
	}
	toChromosomalInterval(e) {
		let t = this.toChromosomal(e[0] + .5), n = this.toChromosomal(e[1] - .5);
		return n.pos += 1, [t, n];
	}
	toContinuousInterval(e) {
		let [t, n] = e;
		return n ||= t, [this.toContinuous(t.chrom, t.pos ?? 0), this.toContinuous(n.chrom, n.pos ?? this.chromosomesByName.get(n.chrom)?.size)];
	}
	toDiscreteChromosomeIntervals(e) {
		let t = e[0], n = e[1], r = [];
		if (t.chrom === n.chrom) r.push({
			chrom: t.chrom,
			startPos: t.pos,
			endPos: n.pos
		});
		else {
			let e = this.chromosomes.findIndex((e) => e.name === t.chrom), i = this.chromosomes.findIndex((e) => e.name === n.chrom);
			r.push({
				chrom: t.chrom,
				startPos: t.pos,
				endPos: this.chromosomes[e].size
			});
			for (let t = e + 1; t < i; t++) r.push({
				chrom: this.chromosomes[t].name,
				startPos: 0,
				endPos: this.chromosomes[t].size
			});
			r.push({
				chrom: n.chrom,
				startPos: 0,
				endPos: n.pos
			});
		}
		return r;
	}
	continuousToDiscreteChromosomeIntervals(e) {
		return this.toDiscreteChromosomeIntervals([this.toChromosomal(e[0]), this.toChromosomal(e[1])]);
	}
};
function eh(e) {
	return uo(e).map(([e, t]) => ({
		name: e,
		size: parseInt(t)
	}));
}
function th(e) {
	return Yn(e) && "chrom" in e;
}
function nh(e) {
	return e.every(th);
}
function rh(e) {
	return nh(e) && (e[1] ?? e[0]).pos !== void 0;
}
function ih(e) {
	return Yn(e) && ("name" in e || ah(e) || oh(e));
}
function ah(e) {
	return ih(e) && "url" in e;
}
function oh(e) {
	return ih(e) && "contigs" in e;
}
//#endregion
//#region ../core/src/scales/domainPlanner.js
function* sh(e, t) {
	t?.domain !== void 0 && (yield t);
	for (let { channel: t, channelDef: n, contributesToDomain: r } of e) {
		let e = n.scale?.domain;
		r && e !== void 0 && (yield {
			channel: t,
			type: n.type,
			domain: e
		});
	}
}
function ch(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && e.source === "viewport";
}
function lh(e, t, n, r, i) {
	let a = Array.from(sh(e, t).filter((e) => (e === t || e.domain) && !ch(e.domain))), o = /* @__PURE__ */ new Map();
	for (let { domain: e } of a) for (let t of Er(e)) o.has(t.expr) || o.set(t.expr, n(t));
	return {
		members: e,
		link: r,
		expressions: Array.from(o.values()),
		read(e, t) {
			let n = r && t?.intervals[r.encoding], s = n?.length === 2 && n[0] !== n[1], c;
			for (let { type: t, domain: r } of a) {
				let a;
				if (mh(r)) {
					if (s) a = gn(t, i(n));
					else if (e && r.initial) a = dh(t, r.initial, i);
					else continue;
				} else a = dh(t, fr(r, (e) => o.get(e.expr)), i);
				c = c ? c.extendAll(a) : a;
			}
			return c;
		}
	};
}
function uh(e, t, n) {
	let r = !1, i;
	for (let { channel: a, domain: o } of sh(e, t)) {
		if (ch(o)) continue;
		if (!mh(o)) {
			r = !0;
			continue;
		}
		let e = ph(a, o), t = n(o.param);
		if (i && (i.runtime !== t || i.param !== o.param || i.encoding !== e)) throw Error("Conflicting selection domain references on a shared scale: " + i.param + "." + i.encoding + " vs " + o.param + "." + e + ".");
		i = {
			runtime: t,
			param: o.param,
			encoding: e,
			hasInitial: (i?.hasInitial ?? !1) || o.initial !== void 0
		};
	}
	if (i && r) throw Error("Cannot mix selection-driven and literal configured domains on a shared scale.");
	return i;
}
function dh(e, t, n) {
	let r = n(t), i = e === "locus" && nh(t) && !rh(t) ? r : pn(e, r);
	return gn(e, i);
}
function fh(e, t) {
	if (!t || e.size < 2 || !e.values().some((e) => Gm(e.view, t))) return;
	let n = Array.from(new Set(Array.from(e).filter((e) => e.contributesToDomain).map((e) => e.view.getPathString?.() ?? e.view.name ?? "(unknown)")));
	throw Error(`Selection domain reference "${t.param}.${t.encoding}" cannot use a shared ${t.encoding} scale when the same interval selection is defined in that shared view group (${n.join(", ")}). This creates a feedback loop between brushing and the scale domain. Make the linked ${t.encoding} scale independent, for example with "resolve": { "scale": { "${t.encoding}": "independent" } } on the common ancestor.`);
}
function ph(e, t) {
	if (t.encoding) return t.encoding;
	let n = h(e);
	if (n === "x" || n === "y") return n;
	throw Error(`Selection domain reference "${t.param}" on channel "${e}" requires an explicit "encoding" ("x" or "y").`);
}
function mh(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && typeof e.param == "string";
}
function hh(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (!i.contributesToDomain) continue;
		let e = n(i);
		if (e.length === 0) continue;
		let a = i.view.getDataReadout(), o = a && i.view.mark.getDomainBinding?.(i.channel), s = a ?? null, c = r.get(s);
		if (c || (c = /* @__PURE__ */ new Map(), r.set(s, c)), o) {
			let e = o.getKey();
			c.has(e) || c.set(e, a.getCachedDomain(e, () => o.read(a)));
		} else for (let n of e) {
			if (!a && !n.constant) continue;
			let e = Et(n, t);
			c.has(e) || c.set(e, a ? a.getDomain(t, n) : gn(t).extend(n({})));
		}
	}
	if (r.size === 0) return;
	let i = gn(t);
	for (let e of r.values()) for (let t of e.values()) i.extendAll(t);
	return i;
}
function gh(e, t, n, r) {
	return e == "locus" ? t(r) : e == "index" ? n?.length ? fn(e, n) : [] : n ?? [];
}
function _h(e) {
	let t = e.view.mark.encoders?.[e.channel];
	return t ? v(t).filter(Pe).filter((e) => !e.channelDef.domainInert) : [];
}
//#endregion
//#region ../core/src/data/formats/delimitedRead.js
var vh = -(2 ** 31), yh = 2 ** 31 - 1, bh = 2 ** 32 - 1;
function xh(e, t) {
	let n = () => Wi(Yt(e, t)), r = Sh(t);
	if (r === void 0) return n();
	let i = t.type === "tsv" ? "	" : ",", a = t.header ? t.header.map($n).join(i) + "\n" + e : e, o = [], s = [], c = [], l = 0;
	return Gt(i).parseRows(a, (e, t) => {
		if (t === 0) {
			let t = new Map(e.map((e, t) => [e, t]));
			o = Array.from(t.keys()), s = Array.from(t.values()), c = o.map(() => []);
		} else {
			for (let t = 0; t < c.length; t++) c[t].push(e[s[t]] ?? "");
			l++;
		}
		return null;
	}), Ch({
		names: o,
		tokens: c,
		length: l
	}, r) ?? n();
}
function Sh(e) {
	let t = e.parse ?? null;
	if (!(t && t !== "auto" && Object.values(t).some((e) => !Object.hasOwn(Kt, e)))) return t;
}
function Ch({ names: e, tokens: t, length: n }, r) {
	let i = r === "auto", a = i ? null : r, o = Object.keys(a ?? {});
	if (e.includes("__proto__") || i && e.includes("") || o.some((t) => !e.includes(t))) return;
	if (!n) return {
		length: n,
		columns: {}
	};
	let s = Object.create(null);
	for (let n = 0; n < e.length; n++) {
		let r = e[n], o = t[n], c = a && Object.hasOwn(a, r) ? a[r] : null, l;
		l = i ? wh(o) : c === "number" || c === "integer" ? Eh(o, !1) : c && c !== "unknown" ? Th(o, c) : o, K(l), s[r] = l;
	}
	return {
		length: n,
		columns: s
	};
}
function wh(e) {
	if (e.every((e) => e === "true" || e === "false")) return Th(e, "boolean");
	if (!Number.isNaN(+e[0])) {
		let t = Eh(e, !0);
		if (t) return t;
	}
	return Th(e, e.every((e) => !Number.isNaN(Date.parse(e))) ? "date" : "string");
}
function Th(e, t) {
	let n = Kt[t];
	return e.map((e) => n(e));
}
function Eh(e, t) {
	let n = e.includes(""), r = n ? Array(e.length) : new Float64Array(e.length), i = !n, a = 0, o = 0;
	for (let n = 0; n < e.length; n++) {
		let s = Kt.number(e[n]);
		if (t && Number.isNaN(s)) return;
		r[n] = s, i && (i = Number.isInteger(s) && !Object.is(s, -0), i && (s < a && (a = s), s > o && (o = s)));
	}
	return i && a >= vh && o <= yh ? new Int32Array(r) : i && a >= 0 && o <= bh ? new Uint32Array(r) : r;
}
//#endregion
//#region ../core/src/data/sources/urlSource.js
var Dh = new TextDecoder(), Oh = {
	csv: Wt("csv"),
	tsv: Wt("tsv")
}, kh = Wt("json"), Ah = class extends Zr {
	#e = new AbortController();
	#t = !1;
	#n;
	constructor(e, t) {
		super(t), this.registerDisposer(() => this.#e.abort()), this.params = T(t.paramRuntime, e, () => this.load(), (e) => this.registerDisposer(e), Bc(e.url)), this.baseUrl = t?.getBaseUrl();
	}
	get identifier() {
		let { url: e, format: t } = this.params, n = Array.isArray(e) ? e[0] : e, r = t?.type ?? (typeof n == "string" && en(n));
		return JSON.stringify({
			params: this.params,
			baseUrl: this.baseUrl,
			columns: !t?.parse && r && Wt(r)?.readProjectedUrl ? this.#n : void 0
		});
	}
	setFieldProjection(e) {
		this.#n = e;
	}
	get label() {
		return "urlSource";
	}
	async #r(e, t) {
		let n = ci(this.baseUrl, e.urlsFromFile), r = { type: e.type ?? "tsv" }, i = await Fh(n, $t(r.type), t);
		return t.throwIfAborted(), Yt(i, Ut(r)).map((e) => ({ url: ci(n, typeof e == "string" ? e : e.url) }));
	}
	async load() {
		if (this.disposed) return;
		this.#e.abort(), this.#e = new AbortController();
		let e = this.#e.signal, t = () => !this.disposed && !e.aborted;
		this.#t = !1, this.requestedFields = void 0, this.setLoadingStatus("loading"), this.reset();
		let n, r = !1;
		try {
			let n = F(this.params.url), i = typeof n == "object" && "urlsFromFile" in n ? await this.#r(n, e) : await zc({
				url: this.params.url,
				baseUrl: this.baseUrl,
				paramRuntime: this.paramRuntime
			});
			if (!t()) return;
			let a = i[0]?.url;
			if (a) {
				let n = Xt(this.params, a), o = $t(n.type), s = Wt(n.type), c = qt(n) && s === Oh[n.type];
				r = c || n.type === "json" && s === kh;
				let l, u = o === "arrayBuffer" && !n.parse;
				this.acceptColumnBlock && i.every((e) => !e.fields) && (o === "text" && c ? l = (e) => xh(e, Ut(n)) : u && (l = s?.readColumns));
				let d = u && l && s?.readProjectedUrl ? this.#n : void 0, f = d && s.readProjectedUrl;
				this.requestedFields = d;
				let p = this.view.context.dataFlow.loadingStatusRegistry, m = (e) => {
					t() && p.setSourceActivity(this, e);
				}, h, g = () => h ??= (async () => {
					m({ phase: "processing" }), await this.view.context.waitForDataProcessingPaint?.(e), e.throwIfAborted();
				})(), _ = i.length === 1 ? {
					report: m,
					beginProcessing: g
				} : void 0, v = await Promise.all(i.map(async (r) => {
					let i = {
						type: "file",
						url: r.url
					}, a = r.onLoadError !== "skip" && f, s = async (t) => {
						let n = await Fh(i.url, o, e, _, t);
						return a && await g(), n;
					}, c = a ? void 0 : await Wc(r, s, e);
					if (t() && (a || c !== void 0)) try {
						if (a || await g(), l) {
							let t = a ? await a({
								file: i,
								fields: d,
								signal: e,
								download: s
							}) : await l(c, i, d);
							return a && await g(), {
								file: i,
								blocks: Array.isArray(t) ? t : [t]
							};
						}
						let o = await Yt(c, Ut(n));
						if (!t()) return;
						if (r.fields) {
							let e = Vc(r.fields);
							for (let t of o) e(t);
						}
						return {
							file: i,
							chunks: [o]
						};
					} catch (e) {
						if (!t()) return;
						throw e.errorPhase === "request" ? e : Error(`Cannot parse: ${r.url}: ${e.message}`, { cause: e });
					}
				}));
				if (!t()) return;
				for (let e of v) if (e) {
					if ("blocks" in e) for (let t of e.blocks) this.acceptColumnBlock(e.file, t);
					else this.publishFileRows(e.file, e.chunks);
				}
			}
		} catch (e) {
			e instanceof Rc || (n = e);
		}
		if (t()) {
			try {
				this.complete(!n, n, r);
			} catch (e) {
				n ??= e;
			}
			t() && (n ? this.#i(n, n.errorPhase ?? "processing") : this.resultError || this.setLoadingStatus("complete"));
		}
	}
	get hasDownstreamProcessingError() {
		return this.#t;
	}
	reportProcessingError(e, { downstream: t = !1 } = {}) {
		this.resultError || (this.#t = t, this.resultError = e, this.#i(e, "processing"));
	}
	#i(e, t) {
		Lc(e), this.setLoadingStatus("error", e instanceof Error ? e.message : String(e), t, Xn(e));
	}
};
function jh(e) {
	return "url" in e;
}
function Mh(e) {
	return e.length >= 10 && e[0] == 31 && e[1] == 139 && e[2] == 8 && !(e[3] & 224);
}
function Nh(e) {
	return e ? e.toLowerCase().split(",").some((e) => e.trim() == "gzip") : !1;
}
function Ph(e) {
	if (typeof DecompressionStream != "function") throw Error("Gzip-compressed URL data requires DecompressionStream support.");
	let t = new ReadableStream({ start(t) {
		t.enqueue(e), t.close();
	} }).pipeThrough(new DecompressionStream("gzip"));
	return new Response(t).arrayBuffer();
}
async function Fh(e, t, n, r, i) {
	let a = r ? performance.now() : 0;
	try {
		if (i ??= await fetch(e, { signal: n }), !i.ok) throw Error(`${i.status} ${i.statusText}`);
	} catch (t) {
		throw Object.assign(Error(`Could not load data: ${e}. Reason: ${t.message}`, { cause: t }), { errorPhase: "request" });
	}
	let o = Qt(e) || Ht(i.headers.get("content-type")) || Nh(i.headers.get("content-encoding")), s = r && !o && t === "json", c = o ? "arrayBuffer" : s ? "text" : t, l = r ? await al(i, a, n, r.report, (e) => Ih(e, c)) : await Ih(i, c);
	if (r && await r.beginProcessing(), !o) return s ? JSON.parse(l) : l;
	let u = new Uint8Array(l), d = Mh(u) ? await Ph(u) : l;
	return t == "arrayBuffer" ? d : Dh.decode(d);
}
function Ih(e, t) {
	return typeof e[t] == "function" ? e[t]() : e.text();
}
//#endregion
//#region ../core/src/view/dataReadiness.js
function Lh(e, t) {
	let n = {};
	for (let r of t) {
		let t = e.getScaleResolution(r);
		t && (n[r] = Array.from(t.getDomain()));
	}
	return Object.keys(n).length ? n : void 0;
}
function Rh(e, t, n) {
	return Bh(e, n).every((e) => Vh(e, t));
}
function zh(e) {
	return "ensureViewportData" in e;
}
function* Bh(e, t) {
	let n = t ?? Gh, r = [];
	e.visit((e) => {
		e instanceof X && n(e) && r.push(e);
	});
	for (let e of r) {
		let t = e.getDataReadout();
		if (!t) continue;
		let n = Array.from(Jl(e));
		n.some(zh) && (yield {
			readout: t,
			nodes: n
		});
	}
}
function Vh({ readout: e, nodes: t }, n) {
	return e.completed && t.every((e) => e.isDataReady()) && t.every((e) => !zh(e) || e.isViewportReady(n));
}
function Hh(e, t, n, r, i) {
	let a = i ?? Gh;
	return new Promise((i, o) => {
		let s = !1, c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = () => {
			p(), f();
		}, d = () => {
			for (let e of c) e();
			c.clear(), e.removeBroadcastListener("subtreeDataReady", u), r && r.removeEventListener("abort", m);
		}, f = () => {
			if (s) return !0;
			try {
				let r = Array.from(Bh(t, a));
				if (!Uh(e, r)) return !1;
				for (let { readout: e } of r) if (e instanceof rn && e.failure) throw e.failure.error;
				if (!r.every((e) => Vh(e, n))) return !1;
				s = !0, d(), i();
			} catch (e) {
				s = !0, d(), o(e);
			}
			return !0;
		}, p = () => {
			let e = (e) => {
				l.has(e) || (l.add(e), c.add(e instanceof rn ? e.observeOutcome(f) : e.observe(f)));
			};
			for (let { readout: n } of Bh(t, a)) e(n);
		}, m = () => {
			s = !0, d(), o(/* @__PURE__ */ Error("Lazy subtree readiness was aborted."));
		};
		if (e.addBroadcastListener("subtreeDataReady", u), r) {
			if (r.aborted) {
				m();
				return;
			}
			r.addEventListener("abort", m, { once: !0 });
		}
		try {
			if (p(), c.add(e.dataFlow.loadingStatusRegistry.subscribe(f, { outcomesOnly: !0 })), f()) return;
			Kh(t, n, a), f();
		} catch (e) {
			s = !0, d(), o(e);
		}
	});
}
function Uh(e, t) {
	let n = !1;
	for (let r of t.values().flatMap(({ nodes: e }) => e)) {
		let t = e.dataFlow.loadingStatusRegistry.getSource(r);
		if (t?.status === "error") {
			if (r instanceof Ah && r.hasDownstreamProcessingError) continue;
			throw Error(`Data loading failed at "${t.viewPath}": ${t.message ?? t.sourceId}`);
		}
		n ||= t?.status === "loading";
	}
	return !n;
}
function Wh(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let { nodes: r } of Bh(e, t)) for (let e of r) zh(e) && n.add(e);
	return n;
}
function Gh(e) {
	return e.isVisible() && e.getEffectiveOpacity() > 0;
}
function Kh(e, t, n) {
	for (let r of Wh(e, n)) r.ensureViewportData(t);
}
//#endregion
//#region ../core/src/scales/viewportDomain.js
var qh = 150;
function Jh(e, t) {
	let n = /* @__PURE__ */ new Set(), r = !1;
	for (let { channel: i, type: a, domain: o } of sh(e, t)) {
		if (!ch(o)) {
			r = !0;
			continue;
		}
		if (a === "nominal" || a === "ordinal") throw Error(`Viewport-derived domains require a continuous scale, but channel "${i}" has type "${a}".`);
		let e = o.mode ?? "intersect";
		if (e !== "intersect" && e !== "contain") throw Error(`Unknown viewport domain mode: ${e}.`);
		n.add(e);
	}
	if (n.size && r) throw Error("Cannot mix viewport-derived and other configured domains on a shared scale.");
	if (n.size > 1) throw Error("Cannot mix viewport domain modes on a shared scale.");
	if (n.size) for (let { view: t, channel: n } of e) {
		let e = t.mark.getDomainBinding?.(n)?.viewportError;
		if (e) throw Error(e);
	}
	return n.values().next().value;
}
function Yh(e, t, n, r) {
	let i = gn(t), a = !1;
	for (let o of e) {
		if (!o.contributesToDomain) continue;
		let e = n(o);
		if (e.length === 0) continue;
		let s = r(o), c = o.view.getDataReadout(), l = c && o.view.mark.getDomainBinding?.(o.channel);
		if (l) i.extendAll(l.read(c, s)), a = !0;
		else for (let n of e) c ? (i.extendAll(c.getViewportDomain(t, n, s)), a = !0) : n.constant && (i.extend(n({})), a = !0);
	}
	return a ? i : void 0;
}
function Xh(e, t, n, r) {
	let i = [];
	for (let { channel: a, resolution: o } of Zh(e, t)) {
		if (n(o)) throw Error(`Viewport-derived scale domains form a dependency cycle in view "${e.view.getPathString()}".`);
		let t = o.getScale();
		if (!N(t.type) || P(t.type)) continue;
		let s = e.view.mark.encoders?.[a];
		if (!s) continue;
		let c = tg(s);
		if (!c) continue;
		let l = a === "x" ? "x2" : "y2", u = e.view.mark.encoders?.[l], d = u ? tg(u) : void 0;
		i.push({
			channel: a,
			get domain() {
				let e = o.getDomain();
				return [e[0], e.at(-1)];
			},
			accessor: c,
			...d && { accessor2: d },
			mode: r
		});
	}
	if (i.length === 0) {
		let n = e.view.getPathString?.() ?? e.view.name ?? "(unknown)";
		throw Error(`Viewport-derived ${t.channel} domain in view "${n}" requires an independent continuous positional scale.`);
	}
	return i;
}
function* Zh(e, t) {
	for (let n of xt) {
		let r = e.view.getScaleResolution(n);
		r && r !== t && (yield {
			channel: n,
			resolution: r
		});
	}
}
function Qh(e, t) {
	return Iterator.from(e).flatMap((e) => Zh(e, t)).map(({ resolution: e }) => e);
}
function $h(e, t) {
	for (let n of e) {
		if (!n.view.getDataReadout()?.completed) return !1;
		let e = {};
		for (let r of t(n)) e[r.channel] = Array.from(r.domain);
		if (!Rh(n.view, e, (e) => e === n.view)) return !1;
	}
	return !0;
}
var eg = class {
	#e;
	#t = !1;
	constructor({ isReady: e, update: t }) {
		this.isReady = e, this.update = t;
	}
	schedule(e) {
		e && this.#t && this.isReady() ? (this.#t = !1, this.update()) : (clearTimeout(this.#e), this.#t = !1, this.#e = setTimeout(() => {
			this.#e = void 0, this.isReady() ? this.update() : this.#t = !0;
		}, qh));
	}
	clear() {
		clearTimeout(this.#e), this.#e = void 0, this.#t = !1;
	}
};
function tg(e) {
	return le(e) ?? v(e).find(Pe);
}
//#endregion
//#region ../core/src/scales/domainInputs.js
function ng({ owner: e, manager: t, props: n, explicit: r, type: i, configuredDomain: a, dataMembers: o, getLocusExtent: s, viewport: c, viewportDependencies: l, getConstraints: u, getZoomExtent: d, ignoreSelectionInitial: f, lastVisible: p }) {
	let m = e.runtime, { members: g, link: _, expressions: v } = a, y = Array.from(g, (e) => e.view);
	e.policy = () => ({
		zoomable: N(n.type) && !P(n.type) && !!n.zoom,
		scaleKind: n.type === "index" ? "index" : N(n.type) && !P(n.type) ? "continuous" : "discrete",
		rendered: y.some((e) => e.hasRendered()),
		animateChanges: n.domainTransition !== !1,
		selectionLinked: !!_
	});
	let b = [];
	try {
		let y = new Set(v.flatMap((e) => Array.from(e.scaleBindings.get("zoomLevel") ?? []).filter((e) => e.isZoomable()))), x = new Map(Array.from(o, (e) => [e, _h(e)])), S = new Map(Array.from(o, (e) => [e, c && e.view.mark.encoders ? u(e) : []])), C = m.signal("selection domain input", {
			value: Hm(_),
			ignoreInitial: f
		});
		b.push(C.dispose);
		let w, T, E = [], D = !1, O = m.computed("configured domain", [C, ...v.flatMap((e) => e.dependencies)], () => {
			let { ignoreInitial: e, value: t } = C.get();
			return a.read(!e, t);
		}, { equals: (e, t) => cr(e, t) });
		b.push(O.dispose);
		let k = () => {
			if (c) {
				let e = Yh(o, i, (e) => x.get(e), (e) => S.get(e));
				return e?.length && (p = e), p;
			}
			return hh(o, i, (e) => x.get(e));
		}, A = () => o.values().every((e) => {
			if (!e.view.isDataInitialized()) {
				let t = e.channelDef.scale?.domain;
				return t !== void 0 && !ch(t);
			}
			return e.view.mark.encoders?.[e.channel] ? x.get(e).every((e) => e.constant) ? !0 : e.view.getDataReadout()?.isPublicationReady() ?? !1 : !1;
		}), ee = (e) => gh(i, s, e, n.assembly), te = () => $h(o, (e) => S.get(e)), j = () => {
			let a = T;
			if (T = void 0, D || !a) return;
			if (a === "selection-sync") {
				e.update({
					type: a,
					candidate: e.state.visibleDomain,
					resetDomain: t.normalizeDomain(O.get() ?? ee(void 0)),
					referenceDomain: e.state.initialReference,
					dataExtent: e.state.dataExtent,
					readiness: e.state.phase === "ready" ? "ready" : "pending"
				});
				return;
			}
			let o = O.get(), s = _ ? C.get().value?.intervals[_.encoding] : void 0, c = s != null && s[0] === s[1], l = typeof n.zoom == "object" && n.zoom.extent === "data", u = i !== "locus" && (!o || _) || l ? k() : void 0;
			E = ee(u);
			let d = o ?? E, f = t.domainProps(n, d, r), p = t.prepareDomain(f);
			p.applyOrdinalUnknown && t.scale.unknown(p.ordinalUnknown), P(n.type) && (t.scale.props.domainIndexer = f.domainIndexer);
			let m = c || a === "viewport" && !te() ? void 0 : p.domain ?? void 0;
			e.update({
				type: a,
				candidate: m,
				resetDomain: t.normalizeDomain(o ?? ee(void 0)),
				referenceDomain: _ ? E : m,
				dataExtent: l && u?.length ? Array.from(fn(i, u)) : void 0,
				readiness: e.state.phase === "ready" || A() ? "ready" : "pending"
			});
		}, ne = (e) => {
			(!T || e === "selection" || T !== "selection" && e !== "selection-sync" && (e !== "data" || T === "selection-sync")) && (T = e), m.requestUpdate(j, zm - 1, () => {
				T = void 0;
			});
		}, M = new eg({
			isReady: te,
			update: () => {
				ne("viewport"), m.flushNow({ afterTransaction: !0 });
			}
		});
		for (let t of l) b.push(t.getDomainRef().subscribe(() => {
			e.state.phase === "ready" ? M.schedule(!1) : ne("viewport");
		}));
		b.push(() => M.clear()), _ ? b.push(_.runtime.subscribe(_.param, () => {
			let e = C.get(), t = Hm(_), n = t?.intervals[_.encoding], r = w !== void 0 && t === w;
			C.set({
				value: t,
				ignoreInitial: n ? !1 : e.value?.intervals[_.encoding] ? !0 : e.ignoreInitial
			}), ne(r ? "selection-sync" : "selection");
		})) : b.push(O.subscribe(() => ne("expression")));
		let re = () => {
			c && e.state.phase === "ready" ? M.schedule(!0) : ne("data"), m.flushNow({ afterTransaction: !0 });
		}, ie = /* @__PURE__ */ new Set();
		for (let e of o) {
			let t = e.view.getDataReadout();
			if (!t || ie.has(t)) continue;
			let n = e.view.getDomainSensitiveScaleChannels();
			for (let i of x.get(e)) {
				let e = h(i.scaleChannel);
				if (r || !n.has(e)) {
					b.push(t.subscribeDomainChanges(re)), ie.add(t);
					break;
				}
			}
		}
		return {
			members: g,
			zoomLevelResolutions: y,
			get lastVisible() {
				return p;
			},
			get ignoreSelectionInitial() {
				return C.get().ignoreInitial;
			},
			request: ne,
			readData: k,
			syncSelection() {
				if (!_ || !n.zoom || !N(n.type) || P(n.type)) return;
				let t = Hm(_);
				if (!t) return;
				let r = Km(e.state.visibleDomain, d());
				if (!r) return;
				let i = Km(E, d()), a = cr(r, i) ? null : r;
				if (cr(t.intervals[_.encoding] ?? null, a)) return;
				let o = {
					...t,
					intervals: {
						...t.intervals,
						[_.encoding]: a
					}
				};
				w = o;
				try {
					_.runtime.setValue(_.param, o);
				} finally {
					w = void 0;
				}
			},
			dispose() {
				D = !0, m.cancelUpdate(j);
				for (let e of b) e();
			}
		};
	} catch (e) {
		for (let e of b.reverse()) e();
		throw e;
	}
}
//#endregion
//#region ../core/src/genome/scaleIndex.js
function rg() {
	let e = [0, 1], t = [0, 1], n = 1, r, i = /* @__PURE__ */ new Map(), a = (n) => {
		let a = u.enabled();
		n = a ? n ?? u.axisLength() : 0;
		let o = i.get(n);
		return o || (o = Ls({
			domain: e,
			range: t,
			cuts: a ? u.positions : [],
			width: n > 0 ? u.width / n : 0,
			ranks: r,
			...d
		}), i.set(n, o)), o;
	}, o = 0, s = () => a().step, c = (e) => a().position(e), l = () => i.clear(), u = $e(c, l), d = Ps(c, "index", l);
	return c.invert = (e) => a().invertPoint(e).value, c.navigationMapping = a, c.gapMapping = (e) => u.enabled() && (e ?? u.axisLength()) > 0 ? a(e) : void 0, c.sizeForStep = (t) => {
		if (!u.enabled()) return t * It(n, d.paddingInner, d.paddingOuter);
		if (!n && !r) return 0;
		let i = r?.[0] ?? se(u.positions, e[0]), a = r?.[1] ?? se(u.positions, e[1], !0);
		return t * Math.max(r ? 2 ** -52 : 1, n - d.paddingInner + 2 * d.paddingOuter) + u.width * (a - i);
	}, c.gapDomain = () => r, c.domain = function(t, a) {
		if (arguments.length) {
			i.clear(), r = a;
			let o = mo(t);
			return e = a ? o : Rs(o), n = e[1] - e[0], c;
		}
		return e.slice();
	}, c.range = function(e) {
		return arguments.length ? (i.clear(), t = [...e], c) : t;
	}, c.numberingOffset = function(e) {
		return arguments.length ? (o = e, c) : o;
	}, c.step = s, c.bandwidth = () => Math.abs(s() * (1 - d.paddingInner)), c.ticks = (e) => {
		let r = o - (1 - d.paddingInner) / 2;
		return Vt(c.invert(t[0]) + r, c.invert(t[1]) + r, Math.min(e, Math.ceil(n))).filter(Number.isInteger).map((e) => e - o);
	}, c.tickFormat = (t, r) => {
		if (r) throw Error("Index scale's tickFormat does not support a specifier!");
		let i = zt(e[0], e[1], Math.min(t, Math.ceil(n))) < 1e5 ? Rt(",") : Rt(".3s");
		return (e) => i(e + o);
	}, c.copy = () => {
		let n = rg().domain(e, r).range(t).paddingInner(d.paddingInner).paddingOuter(d.paddingOuter).align(d.align).numberingOffset(o).gapPositions(u.positions).gapWidth(u.width).axisLength(u.axisLength);
		return c.props && Object.assign(n, { props: c.props }), n;
	}, c;
}
//#endregion
//#region ../core/src/genome/scaleLocus.js
var ig = 1e6, ag = .65;
function og() {
	let e = rg().numberingOffset(1), t;
	e.genome = function(n) {
		return arguments.length ? (t = n, e) : t;
	}, e.ticks = (n) => {
		if (!t) return [];
		let r = e.domain(), i = r[1] - r[0], a = e.numberingOffset(), o = (1 - e.paddingInner()) / 2, [s, c] = e.range().map((t) => e.invert(t) - o), l = t.toChromosome(Math.max(s, 0)), u = t.toChromosome(Math.min(c, t.totalSize - 1)), d = Math.max(1, Math.min(n ?? 10, i)), f = zt(r[0], r[1], d);
		f < ig && (f = zt(r[0], r[1], Math.max(1, Math.min((n ?? 10) * ag, i)))), f = Math.max(1, f);
		let p = [];
		for (let e = l.index; e <= u.index; e++) {
			let n = t.chromosomes[e], r = Math.max(n.continuousStart + f, n.continuousStart + Math.ceil((s + a - n.continuousStart) / f) * f), i = Math.min(n.continuousEnd - f / 4, c + a);
			for (let e = r; e <= i; e += f) p.push(e - a);
		}
		return p;
	}, e.tickFormat = (n, r) => {
		if (!t) return;
		if (r) throw Error("Locus scale's tickFormat does not support a specifier!");
		let i = e.domain(), a = i[1] - i[0], o = e.numberingOffset(), s = zt(i[0], i[1], Math.max(1, Math.min(n ?? 10, a))) < ig ? Rt(",") : Rt(".3s"), c = (e) => e - t.toChromosome(e).continuousStart;
		return (e) => s(c(e) + o);
	};
	let n = e.copy;
	return e.copy = () => {
		let e = n(), r = t;
		return e.genome = function(t) {
			return arguments.length ? (r = t, e) : r;
		}, e.genome(t);
	}, e;
}
function sg(e) {
	return e.type == "locus";
}
function cg(e, t) {
	let n = pg(e);
	return n ? n.toChromosomal(t) : t;
}
function lg(e, t) {
	let n = pg(e);
	return n && th(t) ? n.toContinuous(t.chrom, t.pos) : t;
}
function ug(e, t) {
	let n = pg(e);
	return n && nh(t) ? n.toContinuousInterval(t) : t;
}
function dg(e, t) {
	let n = pg(e);
	return n ? n.toChromosomalInterval(t) : t;
}
function fg(e) {
	let t = pg(e);
	if (!t) throw Error("No genome has been defined!");
	return t.getExtent();
}
function pg(e) {
	if (e && "toChromosomal" in e) return e;
	if (e && "genome" in e) return e.genome();
}
//#endregion
//#region ../core/src/scales/scaleInstanceManager.js
var mg = [
	"assembly",
	"domainIndexer",
	"gapPositions",
	"gapWidth",
	"viewport"
], hg = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	mapping;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	#m = !1;
	#h;
	#g;
	constructor({ channel: e, getRuntime: t, createExpression: n, onRangeChange: r, onDomainChange: i, onViewportChange: a = () => {
		throw Error("Viewport commands are not configured.");
	}, getGenomeStore: o, getAxisLength: s = () => 0 }) {
		this.#t = e, this.#i = t, this.#o = n, this.#s = r, this.#c = i, this.#d = a, this.#f = o, this.#p = s;
	}
	get scale() {
		return this.#e;
	}
	get initializingRange() {
		return this.#m;
	}
	resetScale() {
		this.#e = void 0, this.#l = void 0, this.#g = void 0, this.#n = void 0;
	}
	getLocusGenome(e) {
		let t = this.#f();
		if (!t) throw Error("No genome has been defined!");
		return e ? t.getGenome(e) : t.getGenome();
	}
	createScale(e, t) {
		let n = tc({
			...this.#S(e),
			range: void 0
		});
		if (n.props = e, "unknown" in n && n.unknown(null), this.#e = n, this.#n = typeof n.range == "function" ? n.range() : void 0, this.#_(e), "axisLength" in n && n.axisLength(this.#p), this.#l = n.domain, "viewport" in n) {
			let t = n;
			this.#u = t.viewport, this.#u(e.viewport ? { interval: e.viewport } : null);
		}
		if (n.type !== "null" && (this.#a = t(n.domain())), !this.#r) {
			this.#r = new Dr(() => this.#i()), this.mapping = this.#r.operation("scale mapping", [], () => null, (e) => {
				e && this.#b(e);
			}, { equals: _g });
			let e = this.mapping.get();
			this.#r.effect([this.mapping], () => {
				let t = this.mapping.get(), n = e && (t.gapWidth !== e.gapWidth || !I(t.gapPositions, e.gapPositions)), r = e && !I(e.props.viewport ?? [], t.props.viewport ?? []);
				if (e = t, t.gapDomain && n) this.#c(Array.from(t.domain));
				else {
					if (t.viewport !== void 0 && (n || r)) {
						let e = r ? t.props.viewport : t.viewport?.interval;
						this.#d(e ? { interval: e } : null);
					}
					this.#s();
				}
			});
		}
		this.#m = !0;
		try {
			this.configureMapping(e), this.#r.flushNow();
		} finally {
			this.#m = !1;
		}
		return this.#C(), this.#e;
	}
	#_(e) {
		let t = this.#e;
		t && sg(t) && t.genome(this.getLocusGenome(e.assembly));
	}
	domainProps(e, t, n) {
		let r = { ...e };
		if (P(e.type)) {
			let e = this.#h ??= oe();
			e.addAll(t ?? []);
			let i = t && new Set(t), a = n ? t ?? [] : e.domain().filter((e) => !i || i.has(e));
			r.domain = a.length ? a : gn("nominal"), r.domainIndexer = e;
		} else t?.length && (r.domain = t);
		return !r.domain && r.domainMid !== void 0 && (r.domain = [r.domainMin ?? 0, r.domainMax ?? 1]), r;
	}
	prepareDomain(e) {
		let t = this.#e.copy();
		return t.type = this.#e.type, Qs(t, this.#y(e)), oc(t, e);
	}
	configureProperties(e) {
		this.#g = void 0, this.#e.props = e, this.#_(e);
	}
	validateRangeExpression(e, t) {
		if (e !== "ordinal") throw Error("A scale range expression requires scale type \"ordinal\".");
		if (!Array.isArray(t) || t.length === 0) throw Error("An ordinal scale range expression must return a non-empty array.");
		let n = ge(this.#t), r = n ? "CSS colors" : "strings or finite numbers";
		for (let e of t) if (!(n ? typeof e == "string" && Le(e) : typeof e == "string" || Number.isFinite(e))) throw Error(`Ordinal range values must be ${r}.`);
		return t;
	}
	configureMapping(e) {
		let t = this.#e, n = t.type === "null" ? [] : [this.#a], a = (e, t) => {
			if (!i(e)) return () => e;
			let r = this.#o(e, t);
			return n.push(...r.dependencies), r;
		}, o = Array.isArray(e.range) ? e.range.map((e) => a(e)) : void 0, s = i(e.range) ? a(e.range) : void 0, c = dc(e.scheme), l = c && a(c), u = O(e), d = t.type === "band" || t.type === "point";
		if (u && ![
			"index",
			"locus",
			"band",
			"point"
		].includes(t.type)) throw Error("Grouping gaps require a positional index, locus, band, or point scale.");
		if (u && d && e.round) throw Error("Grouping gaps on band/point scales do not support round: true.");
		let f = a(u ? e.gapPositions : null, "Grouping gaps"), p = a(u ? e.gapWidth ?? 6 : 0, "Grouping gaps"), m = vg.some((t) => i(e[t])) ? vg.map((t) => a(e[t], "Reactive padding")) : void 0, h = t.type === "band" ? "band" : "index", g = (t, n = 0) => {
			let r = vg[t], a = m[t](null), o = t === 0 ? Infinity : 1;
			if (i(e[r]) && !(Number.isFinite(a) && a >= 0 && a <= o)) throw Error(`${r} expression must resolve to a finite number from 0 to ${o}.`);
			let s = a ?? n;
			return r === "padding" ? s : Ns(h, r, s);
		}, _, v = r(null);
		this.#m = !1, this.mapping.rebind(n, () => {
			let n = t.type === "null" ? null : this.#a.get(), r = n ? n.visibleDomain : [], i = this.mapping.get(), a = f(null);
			(a !== _ || d && i?.domain !== r && !I(i?.domain ?? [], r)) && (v = this.#x(a, r), _ = a);
			let c;
			if (s) {
				let n = this.validateRangeExpression(t.type, s(null));
				c = e.reverse ? n.toReversed() : Array.from(n);
			} else c = o?.map((e) => e(null)), e.reverse && c?.reverse();
			let u;
			if (m) {
				let e = g(0);
				u = [g(1, e), g(2, e)];
			}
			let h = l && fc(l(null)), y = t.type === "null" || i?.scale === t && i.props === e && i.schemeName === h && i.domain.length === r.length ? void 0 : this.#v(e, h);
			return {
				scale: t,
				props: e,
				padding: u,
				domain: r,
				gapDomain: n?.gapDomain,
				viewport: n?.viewport,
				gapPositions: v,
				gapWidth: p(null),
				range: c,
				schemeName: h,
				prepared: y
			};
		}), this.#r.flushNow({ afterTransaction: !0 });
	}
	#v(e, t) {
		e = this.#y(e);
		let n = this.#e.copy();
		n.type = this.#e.type, Qs(n, e);
		let r = e.scheme;
		return t !== void 0 && (r = typeof r == "object" && "name" in r ? {
			...r,
			name: t
		} : t), ec(n, {
			...e,
			scheme: r,
			range: void 0
		}), Object.assign(n, { props: e });
	}
	#y(e) {
		let t = this.#S(e);
		return {
			...$s(this.#e.type, this.mapping.get()?.props, t),
			...t
		};
	}
	#b({ props: e, padding: t, range: n, prepared: r, gapPositions: i, gapWidth: a, viewport: o }) {
		let s = this.#e;
		if (!s || s.type === "null") return;
		if (r && (Qs(s, r.props), s.range && s.range(r.range()), "interpolator" in r && "interpolator" in s && s.interpolator(r.interpolator()), "bins" in r ? s.bins = r.bins : delete s.bins), t && (r || !gg(this.mapping.get()?.padding, t))) {
			let [e, n] = t;
			Qs(s, {
				paddingInner: e,
				paddingOuter: n
			});
		}
		o !== void 0 && "viewport" in s && this.#u(o);
		let c = n ?? (e.scheme === void 0 && this.#n);
		c && s.range(c), "gapPositions" in s && (I(s.gapPositions(), i) || s.gapPositions(i), s.gapWidth() !== (a ?? 0) && s.gapWidth(a));
	}
	#x(e, t) {
		if (e == null) return r(null);
		if (this.#e.type === "band" || this.#e.type === "point") {
			if (!Array.isArray(e)) throw Error("Band/point gapPositions must be an array of category values or null.");
			if (!e.every(un)) throw Error("Gap categories must be strings, numbers, or booleans.");
			let n = new Set(e);
			return r(t.flatMap((e, t) => t > 0 && n.has(e) ? [t] : []));
		}
		if (e !== "chromosomes") return r(e);
		if (!sg(this.#e)) throw Error("gapPositions: \"chromosomes\" requires a locus scale.");
		return r(this.#e.genome().chromosomes.slice(1).map((e) => e.continuousStart));
	}
	normalizeDomain(e) {
		return this.#g ??= this.#e.copy(), this.#g.domain(Array.from(e)), this.#g.domain();
	}
	mirrorDomain(e, t) {
		this.#l(Array.from(e), t);
	}
	mirrorViewport(e) {
		this.#u(e);
	}
	#S(e) {
		let t = { ...e };
		for (let e of mg) delete t[e];
		for (let e of vg) if (i(t[e])) {
			if (t.type !== "band" && t.type !== "index") throw Error(e + " expressions require a band or index scale.");
			delete t[e];
		}
		return t;
	}
	#C() {
		let e = this.#e;
		if (e.type === "null") return;
		let t = (t, n) => (function(r) {
			return arguments.length ? (n(r), e) : t();
		});
		if (e.domain = t(e.domain, (e) => this.#c(Array.from(e))), "viewport" in e) {
			let n = e;
			n.viewport = t(n.viewport, this.#d);
		}
	}
	dispose() {
		this.#r?.dispose();
	}
};
function gg(e, t) {
	return e === t || !!e && !!t && I(e, t);
}
function _g(e, t) {
	return e === t || !!e && !!t && e.scale === t.scale && e.props === t.props && e.schemeName === t.schemeName && gg(e.padding, t.padding) && (e.domain === t.domain || I(e.domain, t.domain)) && I(e.gapDomain ?? [], t.gapDomain ?? []) && I(e.gapPositions, t.gapPositions) && e.gapWidth === t.gapWidth && cr(e.viewport, t.viewport) && gg(e.range, t.range);
}
var vg = [
	"padding",
	"paddingInner",
	"paddingOuter"
];
//#endregion
//#region ../core/src/utils/mergeObjects.js
function yg(e, t, n) {
	if (n ||= [], e.some((e) => e === null)) {
		if (e.every((e) => e === null)) return null;
		throw console.warn(e), Error("Cannot merge objects with nulls!");
	}
	let r = {}, i = (e, t) => e === t || bg(e) && bg(t) || bg(e) && t === !0 || e === !0 && Yn(t) || Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => e === t[n]), a = (e) => {
		for (let a in e) {
			let o = e[a];
			if (!n.includes(a) && o !== void 0) {
				if (r[a] !== void 0 && !i(r[a], o)) console.warn(`Conflicting property ${a} of ${t}: (${JSON.stringify(r[a])} and ${JSON.stringify(e[a])}). Using ${JSON.stringify(r[a])}.`);
				else {
					let t = r[a];
					if (bg(t)) bg(o) && (r[a] = yg([t, o], a));
					else if (bg(o)) {
						if (t !== !0 && t !== void 0) throw Error("Bug in merge! Target is: " + t);
						r[a] = yg([{}, o], a);
					} else r[a] = o, a === "expr" && y(e, r);
				}
			}
		}
	};
	for (let t of e) a(t);
	return r;
}
function bg(e) {
	return Yn(e) && !Array.isArray(e);
}
//#endregion
//#region ../core/src/config/scaleConfig.js
var xg = {
	nominal: "nominalColorScheme",
	ordinal: "ordinalColorScheme",
	quantitative: "quantitativeColorScheme"
}, Sg = /* @__PURE__ */ new Set(["rect"]), Cg = /* @__PURE__ */ new Set([
	"shape",
	"size",
	"angle",
	"heatmap",
	"ramp",
	"diverging"
]);
function wg(e) {
	return typeof e == "string" || typeof e == "object" && !!e;
}
function Tg(e) {
	return Cg.has(e);
}
function Eg(e, t) {
	if (Tg(t)) return Ag(e)[t];
}
function Dg(e) {
	if ([
		"nominal",
		"ordinal",
		"quantitative",
		"index",
		"locus"
	].includes(e)) return e;
}
function Og(e) {
	if (!e) return {};
	let t = { ...e };
	for (let e of [
		"nominal",
		"ordinal",
		"quantitative",
		"index",
		"locus",
		"nominalColorScheme",
		"ordinalColorScheme",
		"quantitativeColorScheme",
		"indexColorScheme",
		"locusColorScheme"
	]) delete t[e];
	return t;
}
function kg(e, t) {
	let n = Dg(t);
	return z(e.flatMap((e) => {
		let t = e.scale;
		return [t, t && n ? t[n] : void 0];
	}));
}
function Ag(e) {
	return z(e.map((e) => e.range));
}
function jg(e, { channel: t, dataType: n, isExplicitDomain: r, markTypes: i, hasDomainMid: a }) {
	let o = kg(e, n), s = Ag(e), c = { ...Og(o) };
	if (r ? c.zero = !1 : c.zero === void 0 && o.zero !== void 0 && (c.zero = o.zero), vt(t) && c.nice === void 0 && (c.nice = o.nice === void 0 ? !r : o.nice), ge(t) && c.scheme === void 0) {
		if (n == "quantitative") {
			let e = a || o.domainMid !== void 0 ? s.diverging : i?.length && i.every((e) => Sg.has(e)) ? s.heatmap : s.ramp, t = wg(e) ? e : o.quantitativeColorScheme;
			wg(t) && (c.scheme = t);
		} else {
			let e = o[xg[n] ?? xg.quantitative];
			wg(e) && (c.scheme = e);
		}
	} else ne(t) && c.range === void 0 ? c.range = t == "shape" ? s.shape ?? [] : t == "direction" ? ["forward", "reverse"] : [] : t == "size" && c.range === void 0 ? c.range = s.size : t == "angle" && c.range === void 0 && (c.range = s.angle);
	return c;
}
//#endregion
//#region ../core/src/scales/scalePropsResolver.js
function Mg({ channel: e, dataType: t, orderedMembers: n, viewLevelScaleProps: r, isExplicitDomain: i, configScopes: a, getOwnerScaleResolution: o }) {
	let c = n, l = c.map((e) => typeof e.view.getMarkType == "function" ? e.view.getMarkType() : void 0).filter((e) => !!e), u = yg(r ? [r.props] : c.map((e) => e.channelDef.scale).filter((e) => e !== void 0), "scale", ["domain"]);
	if (u === null || u.type == "null") return { type: "null" };
	let d = {
		...jg(a, {
			channel: e,
			dataType: t,
			isExplicitDomain: i,
			markTypes: l,
			hasDomainMid: u.domainMid !== void 0
		}),
		...u
	};
	if (d.type ||= Mt(e, t), qe(e) && c.some((t) => wt(t.view.getEncoding()[pe(e)])) && d.type == "band" && d.padding === void 0 && (d.paddingInner ??= .2, d.paddingOuter ??= .2), s(e, t, r ? d.type : void 0, `View-level scales.${e}.type`), typeof d.range == "string") {
		if (!Tg(d.range)) throw Error("Unknown named scale range \"" + d.range + "\". Supported names: shape, size, angle, heatmap, ramp, diverging.");
		let t = Eg(a, d.range);
		if (t === void 0) throw Error("Named scale range \"" + d.range + "\" is not configured in config.range.");
		ge(e) && (typeof t == "string" || typeof t == "object" && t && !Array.isArray(t)) ? (d.scheme = t, delete d.range) : d.range = t;
	}
	if (e == "y" && P(d.type) && d.reverse == null && (d.reverse = !0), ct(e) && P(d.type) && !d.range) {
		let t = e == "xOffset" ? "x" : "y", n = o?.(t);
		if (n?.getResolvedScaleType() == "band") {
			if (n.hasGroupingGaps()) throw Error("Automatically fitted categorical offsets do not support grouping gaps on the primary band scale.");
			n.getScale(), d.range = [0, { expr: `bandwidth("${t}") * ${t == "x" ? "width" : "height"}` }];
		}
	}
	if (d.range && d.scheme && delete d.scheme, d.domainTransition === void 0 && (d.domainTransition = !(c.some((e) => Er(e.channelDef.scale?.domain).length > 0) || Er(r?.props.domain).length > 0)), !("zoom" in d)) {
		let e = kg(a, t);
		e.zoom === void 0 ? ["index", "locus"].includes(d.type) && (d.zoom = !0) : d.zoom = e.zoom;
	}
	kt(d, e);
	let f = De(d.type);
	if ((d.viewport !== void 0 || f && d.zoom) && (!f || !["x", "y"].includes(e))) throw Error("Categorical viewports and navigation require a positional band or point scale.");
	if (f && typeof d.zoom == "object") throw Error("Categorical zoom must be boolean; its bounds are the full domain.");
	if (f && d.round && (d.zoom || d.viewport != null)) throw Error("Categorical scale navigation does not support round: true.");
	return d;
}
//#endregion
//#region ../core/src/scales/zoomDomainUtils.js
function Ng(e, t, n, r, i = {}) {
	let a = i.onUnsupported ?? "throw";
	switch (e.type.replace(/^(sequential|diverging)-/, "")) {
		case "linear":
		case "index":
		case "locus": return Vn(t, n, r);
		case "log": return Rn(t, n, r);
		case "pow":
		case "sqrt": return Ln(t, n, r, e.exponent());
		case "symlog": return zn(t, n, r, e.constant());
		default:
			if (a === "identity") return t;
			throw Error("Zooming is not implemented for: " + e.type);
	}
}
//#endregion
//#region ../core/src/scales/scaleInteractionController.js
var Pg = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	constructor({ getScale: e, navigate: t, renderImmediately: n, getInitialDomainSnapshot: r, getDataZoomExtent: i, getResetDomain: a, fromComplexInterval: o, getGenomeExtent: s }) {
		this.#e = e, this.#t = t, this.#n = n, this.#r = r, this.#i = i, this.#a = a, this.#o = o, this.#s = s;
	}
	getZoomExtent() {
		let e = this.#e();
		if (De(e.type)) return this.#i() ?? [0, e.domain().length];
		let t = e.props.zoom;
		return Ig(e, t, this.#o, this.#s, this.#r, this.#i);
	}
	isZoomable() {
		return this.isZoomingSupported() && !!this.#e().props.zoom;
	}
	isZoomingSupported() {
		let e = this.#e().type;
		return re(e);
	}
	isZoomed() {
		let e = this.#e();
		if (De(e.type)) {
			let t = e.viewport(), n = this.getZoomExtent(), r = Vs(e.props.viewport ? { interval: e.props.viewport } : null, n[1]);
			return !!t?.gapRanks || !I(t?.interval ?? n, r?.interval ?? n);
		}
		return this.isZoomingSupported() && !I(this.#a(), this.#e().domain());
	}
	zoom(e, t, n, r) {
		if (!this.isZoomingSupported()) return !1;
		let i = this.#e(), a = this.#c();
		if (De(i.type) && this.getZoomExtent()[1] <= 1) return !1;
		let o = "navigationMapping" in i && i.navigationMapping(r);
		if (o) {
			let r = o.navigate(e, t, i.props.reverse ? -n : n), a = this.getZoomExtent(), s = Zn(r.domain, a[0], a[1]), c = I(s, r.domain) ? r.ranks : void 0;
			return this.#t(De(i.type) ? { viewport: {
				interval: s,
				gapRanks: c
			} } : {
				domain: s,
				gapDomain: c
			}, 0), !0;
		}
		let s = Lg(i, a, e, t, n), c = this.getZoomExtent();
		return s = Zn(s, c[0], c[1]), [0, 1].some((e) => s[e] != a[e]) ? (this.#t({ domain: s }, 0), !0) : !1;
	}
	async zoomTo(e, t = !1) {
		if (!this.isZoomingSupported()) throw Error("Not a zoomable scale!");
		let n = this.#e();
		if (De(n.type)) throw Error("Use zoomToViewport() for a categorical scale.");
		let r = Rg(n.type, e, this.#o);
		return this.#l({ domain: r }, t);
	}
	#c() {
		let e = this.#e();
		return De(e.type) ? e.viewport()?.interval ?? this.getZoomExtent() : e.domain();
	}
	async zoomToViewport(e, t) {
		let n = this.#e();
		if (!De(n.type)) throw Error("Scale viewports require a band or point scale.");
		let r = Vs(Bs(e), this.getZoomExtent()[1]);
		return this.#l({ viewport: r }, t);
	}
	#l(e, t) {
		let { duration: n, renderImmediately: r } = Fg(t), i = this.#t(e, n, r);
		return r && this.#n(), i;
	}
	resetZoom() {
		if (!this.isZoomingSupported()) throw Error("Not a zoomable scale!");
		let e = this.#e();
		if (De(e.type)) {
			let t = this.isZoomed();
			return this.zoomToViewport(e.props.viewport ? { interval: e.props.viewport } : null), t;
		}
		let t = e.domain(), n = this.#a();
		return this.#t({ domain: n }, 0), !I(t, e.domain());
	}
	getZoomLevel() {
		if (this.isZoomable()) {
			let e = this.getZoomExtent(), t = e.every(Number.isFinite) ? e : this.#r() ?? this.#e().domain();
			return Bn(t) > 0 ? Bn(t) / Bn(this.#c()) : 1;
		}
		return 1;
	}
};
function Fg(e = {}) {
	(Gn(e) || typeof e == "number") && (e = { duration: e });
	let t = e.duration ?? 0;
	Gn(t) && (t = t ? 700 : 0);
	let n = e.renderImmediately === !0;
	if (t > 0 && n) throw Error("renderImmediately is not supported for animated zooms.");
	return {
		duration: t,
		renderImmediately: n
	};
}
function Ig(e, t, n, r, i, a) {
	if (zg(t)) {
		if (nr(t.extent)) return Rg(e.props.type, t.extent, n);
		if (t.extent === "data") return a() ?? i() ?? e.domain();
		if (t.extent === "unbounded") {
			if (e.props.type === "locus") throw Error("Zoom extent \"unbounded\" is not supported for locus scales.");
			return [-Infinity, Infinity];
		}
	}
	return t && e.props.type == "locus" ? r() : i() ?? e.domain();
}
function Lg(e, t, n, r, i) {
	let a = t;
	switch (e.props.reverse && (i = -i), e.type) {
		case "linear":
			a = rr(a, i || 0);
			break;
		case "log":
			a = or(a, i || 0);
			break;
		case "pow":
		case "sqrt":
			a = Un(a, i || 0, e.exponent());
			break;
		case "symlog":
			if (i !== 0) throw Error("Panning is not implemented for: " + e.type);
			break;
		default: throw Error("Zooming is not implemented for: " + e.type);
	}
	let o = e.invert(r);
	return Ng(e, a, o, n);
}
function Rg(e, t, n) {
	let r = e === "locus" ? n(t) : t;
	return e === "locus" && nh(t) && !rh(t) ? r : pn(e, r);
}
function zg(e) {
	return Yn(e);
}
//#endregion
//#region ../core/src/scales/resolutionMemberOrder.js
function Bg(e) {
	let t = e.view.getPathString(), n = e.channel ?? "";
	return t + "|" + n;
}
function Vg(e) {
	return Array.from(e, (e) => ({
		member: e,
		key: Bg(e)
	})).sort((e, t) => e.key.localeCompare(t.key)).map(({ member: e }) => e);
}
//#endregion
//#region ../core/src/scales/resolutionOwnerPrecedence.js
function Hg(e, t) {
	return e === t || e.getDataAncestors().includes(t) ? "incoming" : t.getDataAncestors().includes(e) ? "current" : "conflict";
}
ve("index", rg, ["continuous"]), ve("locus", og, ["continuous"]), ve("null", cn, []);
var Ug = class e {
	static #e = /* @__PURE__ */ new WeakMap();
	#t = /* @__PURE__ */ new Set();
	#n = !1;
	#r = /* @__PURE__ */ new Set();
	#i;
	#a;
	#o;
	get #s() {
		return this.#i?.state;
	}
	#c = /* @__PURE__ */ new Set();
	#l;
	#u = {
		domain: /* @__PURE__ */ new Set(),
		range: /* @__PURE__ */ new Set(),
		viewport: /* @__PURE__ */ new Set()
	};
	#d;
	#f;
	#p = !1;
	#m;
	#h;
	#g = 0;
	#_;
	#v;
	#y;
	#b;
	get #x() {
		return this.#_ ??= new Dr(() => this.#C.paramRuntime);
	}
	constructor(e, t, n = !1) {
		this.channel = e, this.direct = n, this.type = null, this.name = void 0, this.#m = t, this.isExplicitlyOwned() && t.registerDisposer(() => this.dispose()), this.#d = new hg({
			channel: e,
			getRuntime: () => this.#x,
			createExpression: (e, t) => {
				let n = this.#T(e);
				return t && this.#E(n, t), n;
			},
			onRangeChange: () => {
				this.#F("range"), this.#M.animator.requestRender();
			},
			onDomainChange: (e) => {
				this.#ce({
					type: "set",
					domain: e
				});
			},
			onViewportChange: (e) => {
				this.#ce({
					type: "navigate",
					target: { viewport: Bs(e) },
					duration: 0
				});
			},
			getGenomeStore: () => this.#M.genomeStore,
			getAxisLength: () => this.getAxisLength()
		}), this.#f = new Pg({
			getScale: () => this.#d.scale ?? this.getScale(),
			navigate: (e, t, n = !1) => this.#ce({
				type: "navigate",
				target: e,
				duration: t
			}, !n),
			renderImmediately: () => this.#i.renderImmediately(),
			getInitialDomainSnapshot: () => this.#s.initialReference,
			getDataZoomExtent: () => De(this.getResolvedScaleType()) ? [0, this.#s.visibleDomain.length] : this.#s.dataExtent,
			getResetDomain: () => this.#s.resetDomain,
			fromComplexInterval: this.fromComplexInterval.bind(this),
			getGenomeExtent: () => this.#N()
		});
	}
	get #S() {
		let e = this.#t.values().next().value;
		if (!e) throw Error("ScaleResolution has no members!");
		return e.view;
	}
	isExplicitlyOwned() {
		let e = this.#m?.spec.scales?.[this.channel]?.type;
		return !!e && e !== "null" && !this.direct;
	}
	get #C() {
		return this.#m ?? this.#S;
	}
	get #w() {
		if (!this.#h) {
			let e;
			for (let t of this.#t) if (!c(t.view)) {
				if (!e) e = t.view;
				else if (t.view !== e) return this.#C;
			}
			if (e) return e;
		}
		return this.#C;
	}
	#T(e) {
		try {
			return this.#w.paramRuntime.createExpression(e);
		} catch (e) {
			let t = e instanceof Error ? e.message : "", n = /^Unknown variable "([^"]+)" in expression: /.exec(t);
			throw n ? this.#k(n[1], e) : e;
		}
	}
	#E(e, t) {
		let { channel: n } = this;
		if (![
			"x",
			"xOffset",
			"y",
			"yOffset"
		].includes(n)) return;
		let r = n.startsWith("x") ? "width" : "height", i = n.endsWith("Offset"), a = /* @__PURE__ */ new Set([this.#w, ...Array.from(this.#t, (e) => e.view)]);
		for (let n of a) {
			if (!n.isStepSized(r, i) || n.paramRuntime.hasConfiguredParamInScopeChain(r)) continue;
			let a = n.paramRuntime.getParamRef(r);
			if (a && e.dependencies.some((e) => Ar(e, a))) throw Error(`${t} on a step-sized axis cannot depend on its allocated ${r}.`);
		}
	}
	#D(e) {
		return this === e || Array.from(this.#o?.zoomLevelResolutions ?? []).some((t) => t.#D(e));
	}
	#O(e) {
		let t = this.#w.paramRuntime.findRuntimeForParam(e);
		if (!t) throw this.#k(e, /* @__PURE__ */ Error(`Selection domain parameter "${e}" was not found.`));
		return Vm(t, e), t;
	}
	#k(e, t) {
		let n = this.#w === this.#C && (this.#t.size > 1 || Array.from(this.#t).some((e) => e.view !== this.#C));
		return Error(`Parameter "${e}" is not visible from the ${n ? "shared " : ""}${this.channel} scale resolution. Move the parameter to the resolution-owning view and use push: "outer" if a child must update it.`, { cause: t });
	}
	#A(e = this.#t) {
		return e.values().filter((e) => e.contributesToDomain);
	}
	#j(e = this.#t) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.view;
			if (!e.isVisible()) continue;
			let r = n.channelDef?.scale?.domain;
			(e.isDataInitialized() || r !== void 0 && !ch(r)) && t.add(n);
		}
		return t;
	}
	get #M() {
		return this.#C.context;
	}
	get zoomExtent() {
		return (this.#d.scale && N(this.#d.scale.type) && this.#f.getZoomExtent()) ?? [-Infinity, Infinity];
	}
	#N(e) {
		return fg(this.#P(e));
	}
	#P(e) {
		if (this.type === "locus") return this.#d.scale ?? this.#d.getLocusGenome(e);
	}
	addEventListener(e, t) {
		this.#u[e].add(t);
	}
	removeEventListener(e, t) {
		this.#u[e].delete(t);
	}
	subscribeZoomExtent(e) {
		return this.#c.add(e), () => this.#c.delete(e);
	}
	#F(e) {
		let t = this.#C.paramRuntime;
		t.runInTransaction(() => {
			for (let t of this.#u[e].values()) t({
				type: e,
				scaleResolution: this
			});
		}), t.flushNow();
	}
	syncLinkedSelectionFromDomain() {
		this.#o?.syncSelection();
	}
	#I() {
		let e = uh(this.#j(), this.#Y(), (e) => this.#O(e));
		return fh(this.#t, e), e;
	}
	#L() {
		return Jh(this.#t, this.#Y());
	}
	#R() {
		return !(this.#o?.ignoreSelectionInitial ?? this.#p);
	}
	#z() {
		return lh(new Set(this.#t.values().filter((e) => e.view.isVisible())), this.#Y(), (e) => this.#T(e), this.#I(), (e) => this.fromComplexInterval(e));
	}
	#B(e) {
		return e.read(this.#R(), Hm(e.link));
	}
	#V(e) {
		let { channel: t, channelDef: n } = e;
		this.#h && this.#Q(e);
		let r = n.type == null && this.type;
		if (!n.type && !we(t) && !r) throw Error(`The "type" property must be defined in channel definition: "${t}": ${JSON.stringify(n)}. Must be one of: "quantitative", "ordinal", "nominal", "locus", "index"`);
		let i = n.type, a = n?.scale?.name, o = n.scale?.type ?? (i === "index" || i === "locus" ? i : void 0);
		if (s(this.channel, i, o, `encoding.${t}.scale.type`), a) {
			if (this.name !== void 0 && a != this.name) throw Error(`Shared scales have conflicting names: "${a}" vs. "${this.name}"!`);
			this.name = a;
		}
		if (!r) {
			if (!this.type || this.#t.size === 0) this.type = i;
			else if (i !== this.type && !we(t)) throw Error(`Can not use shared scale for different data types: ${this.type} vs. ${i}. Use "resolve: independent" for channel ${this.channel}`);
		}
		this.#t.add(e);
	}
	#H() {
		this.#n || this.#d.scale && (this.#t.size > 0 || this.isExplicitlyOwned()) && this.#x.runInTransaction(() => this.#oe());
	}
	#U(e) {
		this.#n || (this.#te(), e && this.#d.scale && this.#h ? e.add(this) : this.#H());
	}
	static batchMemberRemovals(e, t) {
		if (this.#e.has(e)) return t();
		let n = /* @__PURE__ */ new Set();
		this.#e.set(e, n);
		try {
			t();
		} finally {
			this.#e.delete(e), this.#W(n);
		}
	}
	static #W(e) {
		for (let t of e) e.delete(t), t.#H();
	}
	static registerInBatch(e, t = !1) {
		let n = Array.from(e).filter(([, e]) => e.length).map(([e, t]) => ({
			resolution: e,
			entries: t,
			members: new Set(e.#t),
			type: e.type,
			name: e.name
		})), r = 0;
		try {
			for (let { resolution: e, entries: r } of n) {
				for (let { member: n, setDisposer: i } of r) i(e.#G(n, t));
				e.#te();
			}
			for (let { resolution: e } of n) e.#$();
			for (let { resolution: e } of n) r++, e.#H();
		} catch (e) {
			for (let { resolution: e, members: t, type: r, name: i } of n) e.#t = t, e.type = r, e.name = i, e.#te();
			try {
				for (let { resolution: e } of n.slice(0, r)) e.#H();
			} catch (t) {
				e && typeof e == "object" && (e.rollbackError = t);
			}
			throw e;
		}
	}
	#G(t, n = !1) {
		let r = Wg(t), i = r.channelDef.scale;
		return n && i && Object.keys(i).length && !this.#t.values().some(({ channelDef: e }) => cr(e.scale, i)) && this.#K(), this.#V(r), () => {
			let t = this.#n ? void 0 : e.#e.get(r.view.context);
			t?.size && this.#t.has(r) && (this.#t.size === 1 && !this.isExplicitlyOwned() || this.#d.scale && !this.#h) && e.#W(t);
			let n = this.#t.delete(r);
			return n && this.#U(t), n && this.#t.size === 0 && !this.isExplicitlyOwned();
		};
	}
	isScaleInitialized() {
		return !!this.#d.scale;
	}
	validateInsertedViewLevelScaleProps(e) {
		e.getDataAncestors().includes(this.#h?.view) || this.#K();
	}
	#K() {
		throw Error(`Cannot change the declaration of an existing shared ${this.channel} scale during insertion. Configure it before insertion or use an independent scale.`);
	}
	attachViewLevelScaleProps(e, t) {
		if (this.#h && this.#h.view !== e) {
			let t = Hg(this.#h.view, e);
			if (t === "current") return;
			if (t === "conflict") throw Error(`Multiple view-level scale declarations target the same ${this.channel} scale resolution.`);
		}
		for (let e of this.#t) this.#Q(e);
		this.#q({
			view: e,
			props: t
		});
	}
	clearViewLevelScaleProps(e) {
		this.#h?.view === e && this.#q(void 0);
	}
	#q(e) {
		let t = this.#h?.props, n = e?.props;
		(n?.name || t?.name) && (this.name = n?.name), this.#h = e, this.#ee(), this.#J(Gg(t, n) ? "configuration" : "membership");
	}
	#J(e) {
		this.#d.scale && this.#x.runInTransaction(() => {
			this.#$().type === this.#d.scale.type ? this.bindDomainInputs() : (this.#d.resetScale(), this.initializeScale()), this.#se(e), this.#x.flushNow({ afterTransaction: !0 });
		});
	}
	getViewLevelScaleProps() {
		return this.#h;
	}
	#Y() {
		let e = this.#h?.props.domain;
		if (e !== void 0) return {
			channel: this.channel,
			type: this.type,
			domain: e
		};
	}
	#X(e, t) {
		return Xh(e, this, (e) => this.#Z(e, /* @__PURE__ */ new Set()), t);
	}
	#Z(e, t) {
		return e === this ? !0 : t.has(e) || !e.#L() ? !1 : (t.add(e), Qh(e.#A(), e).some((e) => this.#Z(e, t)));
	}
	#Q(e) {
		if (e.channelDef.scale !== void 0) throw Error(`Cannot mix view-level scales.${this.channel} with encoding.${e.channel}.scale in the same scale resolution.`);
	}
	registerDisposer(e) {
		return this.#r.add(e), () => {
			this.#r.delete(e);
		};
	}
	dispose() {
		if (!this.#n) {
			this.#n = !0;
			for (let e of this.#r) e();
			this.#r.clear(), this.#o?.dispose(), this.#c.clear(), this.#u.domain.clear(), this.#u.range.clear(), this.#u.viewport.clear(), this.#i?.dispose(), this.#d.dispose(), this.#_?.dispose(), this.#h = void 0;
		}
	}
	bindDomainInputs(e) {
		let t = this.#o?.lastVisible;
		this.#i?.cancelSourceUpdates(), this.#o &&= (this.#p = this.#o.ignoreSelectionInitial, this.#o.dispose(), void 0);
		let n = this.#d.scale;
		if (!n || n.type === "null" || !this.#t.size && !this.isExplicitlyOwned()) return;
		e ??= this.#z();
		let r = new Set(this.#A(e.members)), i = this.#$(), a = this.#L(), o = ng({
			owner: this.#i,
			manager: this.#d,
			props: i,
			explicit: this.isDomainDefinedExplicitly(),
			type: this.type,
			configuredDomain: e,
			dataMembers: r,
			getLocusExtent: (e) => this.#N(e),
			viewport: a !== void 0,
			viewportDependencies: new Set(a && Qh(r, this)),
			getConstraints: (e) => this.#X(e, a),
			getZoomExtent: () => this.zoomExtent,
			ignoreSelectionInitial: this.#p,
			lastVisible: t
		}), s = Array.from(o.zoomLevelResolutions).find((e) => e.#D(this));
		if (s) throw o.dispose(), Error(`Scale zoom dependency cycle: ${this.channel} domain reads the zoom level of ${s.channel}.`);
		this.#o = o;
	}
	isDomainDefinedExplicitly() {
		return sh(this.#t, this.#Y()).some(({ domain: e }) => !ch(e));
	}
	isDomainInitialized() {
		let e = this.#d.scale;
		if (!e) return !1;
		let t = e.domain();
		return N(e.type) ? t.length > 2 || t.length === 2 && t.some((e) => e !== 0) : t.length > 0;
	}
	#$() {
		return ni(this, "mergedScaleProps", () => {
			let e = Mg({
				channel: this.channel,
				dataType: this.type,
				orderedMembers: this.#ne(),
				viewLevelScaleProps: this.#h,
				isExplicitDomain: this.isDomainDefinedExplicitly(),
				configScopes: this.#C.getConfigScopes(),
				getOwnerScaleResolution: (e) => this.#C.getScaleResolution(e)
			});
			return this.#ie(e), this.#ae(e), e;
		});
	}
	#ee() {
		$r(this, "mergedScaleProps"), this.#v && this.#v.set(this.#v.get() + 1);
	}
	#te() {
		this.#l = void 0, this.#ee();
	}
	#ne() {
		return this.#l ||= Vg(this.#t), this.#l;
	}
	getOrderedMembers() {
		return this.#ne().slice();
	}
	getDebugState() {
		let e = this.#d.scale, t = e && typeof e.domain == "function", n = e && typeof e.range == "function";
		return {
			kind: "scale",
			channel: this.channel,
			hostView: this.#C,
			name: this.name,
			type: this.type,
			resolvedScaleType: this.getResolvedScaleType(),
			domain: t ? this.getDomain() : void 0,
			complexDomain: t ? this.getComplexDomain() : void 0,
			range: n ? e.range() : void 0,
			zoomable: this.isZoomable(),
			zoomed: this.isZoomable() ? this.isZoomed() : !1,
			members: this.#ne().map((e) => this.#re(e)),
			activeMemberCount: this.#j().size,
			dataDomainMemberCount: Array.from(this.#A()).length,
			viewLevelScaleProps: this.#h ? {
				view: this.#h.view,
				props: structuredClone(this.#h.props)
			} : void 0
		};
	}
	#re(e) {
		return {
			view: e.view,
			channel: e.channel,
			channelDef: structuredClone(e.channelDef),
			contributesToDomain: e.contributesToDomain,
			active: this.#j().has(e)
		};
	}
	#ie(e) {
		let t = this.#I();
		if (!t || e === null || e.type === "null") return;
		let n = N(e.type) && !P(e.type) && !!e.zoom;
		if (t.hasInitial && !n) throw Error(`Selection domain reference "${t.param}.${t.encoding}" cannot use "initial" with a non-zoomable ${this.channel} scale. Enable zoom on the linked scale or remove "initial".`);
	}
	#ae(e) {
		if (this.#L() && e !== null && e.type !== "null") {
			if (!N(e.type) || P(e.type)) throw Error(`Viewport-derived domains require a continuous ${this.channel} scale.`);
			if ((this.channel === "x" || this.channel === "y") && e.zoom) throw Error(`Viewport-derived domains cannot target a zoomable ${this.channel} scale.`);
		}
	}
	getAssemblyRequirement() {
		if (this.type !== "locus") return {
			assembly: void 0,
			needsDefaultAssembly: !1
		};
		let e = this.#h ? [this.#h.props] : this.#ne().map((e) => e.channelDef.scale).filter((e) => e !== void 0);
		if (e.some((e) => e === null || e.type === "null")) return {
			assembly: void 0,
			needsDefaultAssembly: !1
		};
		let t = e.find((e) => e?.assembly !== void 0)?.assembly;
		return {
			assembly: t,
			needsDefaultAssembly: t === void 0
		};
	}
	getResolvedScaleType() {
		let e = this.#$();
		if (e !== null && e.type !== "null") return e.type;
	}
	hasGroupingGaps() {
		let e = this.#$();
		return e !== null && O(e);
	}
	refreshVisibility() {
		let e = this.#o?.members;
		e && this.#t.values().some((t) => e.has(t) !== t.view.isVisible()) && this.reconfigure();
	}
	reconfigure() {
		this.#x.runInTransaction(() => {
			this.#ee(), this.#oe();
		});
	}
	#oe() {
		this.bindDomainInputs(), this.#se("membership");
	}
	#se(e) {
		let t = this.#d.scale;
		if (!t || t.type === "null") return;
		let n = this.#$();
		this.#d.configureProperties(n), this.#o.request(e), this.#i.runtime.flushNow({ afterTransaction: !0 }), this.#d.scale === t && t.props === n && this.#d.configureMapping(n);
	}
	#ce(e, t = !0) {
		return this.#i.update(e, t);
	}
	getViewport() {
		let e = this.getScale();
		if (!De(e.type)) throw Error("Scale viewports require a band or point scale.");
		let t = this.#s.viewport?.interval;
		return t ? [t[0], t[1]] : null;
	}
	zoomToViewport(e, t) {
		return this.#f.zoomToViewport(e === null ? null : { interval: e }, t);
	}
	get scale() {
		if (this.#d.scale) return this.#d.scale;
		throw Error("ScaleResolution.scale accessed before initialization. Call initializeScale().");
	}
	getScale() {
		if (this.#g > 0) throw Error(`Scale dependency cycle: channel "${this.channel}" cannot read its own scale while its domain is being resolved.`);
		if (this.#d.initializingRange) throw Error(`Scale dependency cycle: channel "${this.channel}" reads its scale while its range is being initialized.`);
		return this.#d.scale ?? this.initializeScale();
	}
	initializeScale() {
		if (this.#d.scale) return this.#d.scale;
		let e = this.#$(), t, n;
		if (e === null || e.type === "null") e = { type: "null" };
		else {
			if (O(e) && !["x", "y"].includes(this.channel)) throw Error("Grouping gaps require a positional index, locus, band, or point scale.");
			this.#g += 1;
			try {
				t = this.#z(), n = this.#B(t) ?? gh(this.type, (e) => this.#N(e), void 0, e.assembly);
			} finally {
				--this.#g;
			}
			e = this.#d.domainProps(e, n, this.isDomainDefinedExplicitly());
		}
		let r = this.#i;
		try {
			let r = this.#d.createScale(e, (e) => (this.#s ? this.#d.mirrorDomain(this.#s.visibleDomain, this.#s.gapDomain) : (this.#i = new Bm({
				runtime: this.#C.paramRuntime,
				manager: this.#d,
				animator: this.#M.animator,
				domain: e,
				resetDomain: this.#d.normalizeDomain(n),
				renderImmediately: () => this.#M.renderImmediately(),
				notifyDomain: () => this.#F("domain"),
				notifyViewport: () => this.#F("viewport"),
				publishZoom: () => {
					this.#y && this.#y.set(this.#y.get() + 1);
					for (let e of this.#c) e();
				}
			}), this.#i.syncSelection = () => this.syncLinkedSelectionFromDomain()), this.#i.stateRef));
			return this.bindDomainInputs(t), r;
		} catch (e) {
			throw this.#o?.dispose(), this.#o = void 0, this.#d.resetScale(), this.#i !== r && this.#i?.dispose(), this.#i = r, e;
		}
	}
	getMappingRef() {
		return this.#d.initializingRange || this.getScale(), this.#d.mapping;
	}
	observeMapping(e) {
		return this.#x.effect([this.getMappingRef()], e);
	}
	getConfigurationRef() {
		return this.#v ??= this.#x.signal("scale configuration", 0);
	}
	getDomainRef() {
		return this.getDomain(), this.#i.domain;
	}
	getFullExtentRef() {
		return this.getScale(), this.#a ??= this.#x.computed("scale full extent", [this.#i.stateRef, this.getConfigurationRef()], () => {
			let e = this.#i.state;
			return this.type === "locus" ? {
				extent: this.#N(),
				ready: !0
			} : this.isDomainDefinedExplicitly() && !this.#I() ? {
				extent: e.resetDomain,
				ready: !0
			} : {
				extent: e.initialReference ?? [],
				ready: e.phase === "ready"
			};
		}, { equals: (e, t) => cr(e, t) });
	}
	getDomain() {
		if (this.#g > 0) throw Error(`Scale dependency cycle: channel "${this.channel}" cannot read its own domain while its domain is being resolved.`);
		return this.#d.scale || this.initializeScale(), Array.from(this.#s.visibleDomain);
	}
	getDataDomain() {
		if (this.#o) return this.#o.readData();
		let e = this.#j(this.#A()), t = this.#L();
		return t ? Yh(e, this.type, _h, (e) => this.#X(e, t)) : hh(e, this.type, _h);
	}
	getComplexDomain() {
		if (this.type === "locus") {
			let [e, t] = this.getDomain();
			return [this.toComplex(Math.floor(e)), this.toComplex(Math.ceil(t) - 1)];
		}
		return dg(this.#P(), _n(this.type, this.getDomain()));
	}
	getAssembly() {
		if (this.type !== "locus") throw Error("Assembly access requires a locus scale.");
		return { contigs: this.#d.getLocusGenome(this.getAssemblyRequirement().assembly).chromosomes.map(({ name: e, size: t }) => ({
			name: e,
			size: t
		})) };
	}
	getLinkedSelectionDomainInfo() {
		let e = this.#I();
		if (!e) return;
		let t = this.#C.getLayoutAncestors().at(-1);
		return {
			param: e.param,
			encoding: e.encoding,
			persist: !!t && Wm(t, e)
		};
	}
	isZoomed() {
		return this.#f.isZoomed();
	}
	isZoomable() {
		let e = this.#$();
		return e === null || e.type === "null" ? !1 : re(e.type) && !!e.zoom;
	}
	hasConfiguredZoomExtent() {
		let e = this.#$().zoom;
		return typeof e == "object" && e.extent !== void 0 && e.extent !== "unbounded";
	}
	zoom(e, t, n, r) {
		return this.#f.zoom(e, t, n, r);
	}
	async zoomTo(e, t = !1) {
		return this.#f.zoomTo(e, t);
	}
	resetZoom() {
		return this.#f.resetZoom();
	}
	getZoomLevel() {
		return this.isZoomable() ? this.#f.getZoomLevel() : 1;
	}
	getZoomLevelRef() {
		return this.#b ||= (this.#y = this.#x.signal("zoom publication revision", 0), this.#x.computed("scale zoom level", [this.#y, this.getConfigurationRef()], () => this.getZoomLevel())), this.#b;
	}
	getAxisLength() {
		if (this.channel !== "x" && this.channel !== "y") throw Error("Axis length is only defined for x and y channels!");
		let e = Array.from(this.#t).map((e) => e.view.layoutCoords?.[this.channel === "x" ? "width" : "height"]).filter((e) => e > 0);
		return e.length ? e.reduce((e, t) => Math.min(e, t), 1e4) : 0;
	}
	invertToComplex(e) {
		let t = this.getScale();
		if ("invert" in t) {
			let n = t.invert(e);
			return this.toComplex(n);
		}
		throw Error("The scale does not support inverting!");
	}
	toComplex(e) {
		return cg(this.#P(), e);
	}
	fromComplex(e) {
		return lg(this.#P(), e);
	}
	fromComplexInterval(e) {
		return this.type == "locus" ? ug(this.#P(this.getAssemblyRequirement().assembly), e) : e;
	}
};
function Wg(e) {
	let t = e.channelDef.scale, n = t?.assembly;
	if (!t || !n || typeof n != "object" || !("url" in n)) return e;
	let r = si(e.view.getBaseUrl(), n.url);
	return r === n.url ? e : {
		...e,
		channelDef: {
			...e.channelDef,
			scale: {
				...t,
				assembly: {
					...n,
					url: r
				}
			}
		}
	};
}
function Gg(e, t) {
	return [
		"domain",
		"domainMin",
		"domainMid",
		"domainMax",
		"domainRaw",
		"nice",
		"zero",
		"padding",
		"exponent",
		"constant",
		"assembly",
		"type"
	].some((n) => {
		let r = n, i = e?.[r], a = t?.[r];
		return !cr(i, a);
	});
}
//#endregion
//#region ../core/src/utils/coalesce.js
function Kg(...e) {
	for (let t of e) if (t !== void 0) return t;
}
//#endregion
//#region ../core/src/scales/axisResolution.js
var qg = class {
	#e = /* @__PURE__ */ new Set();
	#t;
	constructor(e, t, n) {
		this.channel = e, this.scaleResolution = t, this.hostView = n;
	}
	registerMember(e) {
		return this.#n(e), this.#e.add(e), $r(this, "axisProps"), () => {
			this.#e.delete(e), $r(this, "axisProps");
		};
	}
	hasVisibleNonChromeMember() {
		for (let e of this.#e) if (e.view.isVisible()) return !0;
		return !1;
	}
	isVisible() {
		return this.hostView.isVisible() && (this.scaleResolution.isExplicitlyOwned() && this.scaleResolution.getViewLevelScaleProps().view.isVisible() || this.hasVisibleNonChromeMember());
	}
	getDebugState() {
		return {
			kind: "axis",
			channel: this.channel,
			hostView: this.hostView,
			scaleResolution: this.scaleResolution,
			title: this.getTitle(),
			axisProps: this.getAxisProps(),
			hasVisibleNonChromeMember: this.hasVisibleNonChromeMember(),
			members: Vg(this.#e).map((e) => ({
				view: e.view,
				channel: e.channel,
				channelDef: structuredClone(e.channelDef)
			})),
			viewLevelAxisProps: this.#t ? {
				view: this.#t.view,
				props: structuredClone(this.#t.props)
			} : void 0
		};
	}
	getAxisProps() {
		return ni(this, "axisProps", () => {
			let e;
			if (this.#t) e = [this.#t.props];
			else {
				let t = Vg(this.#e);
				if (!t.length) return this.scaleResolution.isExplicitlyOwned() ? {} : null;
				e = t.map((e) => {
					let t = e.view.mark.encoding[e.channel];
					return "axis" in t && t.axis;
				});
			}
			return e.length > 0 && e.some((e) => e === null) ? null : yg(e.filter((e) => e !== void 0), "axis", ["title"]);
		});
	}
	getTitle() {
		if (this.#t?.props.title !== void 0) return this.#t.props.title;
		let e = Vg(this.#e).map((e) => {
			let t = o(e.view, e.channel);
			if (!ut(t)) return {
				member: e,
				axisTitle: "axis" in t ? t.axis?.title : void 0,
				explicitTitle: Kg("axis" in t ? t.axis?.title : void 0, t.title),
				implicitTitle: Kg(Ie(t) ? t.field : void 0, n(t) ? t.expr : void 0)
			};
		}), t = e.map((e) => e.axisTitle).find((e) => e !== void 0);
		if (t !== void 0) return t;
		let r = e.filter((t) => {
			if (we(t.member.channel) && !t.explicitTitle) {
				let n = h(t.member.channel);
				return e.find((e) => e.member.view == t.member.view && e.member.channel == n)?.explicitTitle === void 0;
			}
			return !0;
		}), i = new Set(r.map((e) => Kg(e.explicitTitle, e.implicitTitle)).filter(qn));
		return i.size ? [...i].join(", ") : null;
	}
	attachViewLevelAxisProps(e, t) {
		if (this.#t && this.#t.view !== e) {
			let t = Hg(this.#t.view, e);
			if (t === "current") return;
			if (t === "conflict") throw Error(`Multiple view-level axis declarations target the same ${this.channel} axis resolution.`);
		}
		for (let e of Vg(this.#e)) {
			let t = e.view.mark.encoding[e.channel];
			if ("axis" in t && t.axis !== void 0) throw Error(`Cannot mix view-level axes.${this.channel} with encoding.${e.channel}.axis in the same axis resolution.`);
		}
		this.#t = {
			view: e,
			props: t
		}, $r(this, "axisProps");
	}
	clearViewLevelAxisProps(e) {
		this.#t?.view === e && (this.#t = void 0, $r(this, "axisProps"));
	}
	getViewLevelAxisProps() {
		return this.#t;
	}
	#n(e) {
		if (!this.#t) return;
		let t = e.view.mark.encoding[e.channel];
		if ("axis" in t && t.axis !== void 0) throw Error(`Cannot mix view-level axes.${this.channel} with encoding.${e.channel}.axis in the same axis resolution.`);
	}
};
//#endregion
//#region ../core/src/config/configLayers.js
function Jg() {
	let e = [];
	return {
		appendConfig(t, n) {
			Yg(e, t, n);
		},
		appendStyle(t, n) {
			Xg(e, t, n);
		},
		merge() {
			return z(e.map((e) => e.config));
		}
	};
}
function Yg(e, t, n) {
	n && (Xg(e, t, Object.hasOwn(n, "style") ? n.style : void 0), e.push({
		kind: "config",
		config: n
	}));
}
function Xg(e, t, n) {
	if (n === void 0) return;
	if (n === null) {
		Zg(e);
		return;
	}
	let r = yn(t, n);
	e.push({
		kind: "style",
		config: r
	});
}
function Zg(e) {
	for (let t = e.length - 1; t >= 0; t--) e[t].kind == "style" && e.splice(t, 1);
}
//#endregion
//#region ../core/src/config/legendConfig.js
function Qg(e, t) {
	let n = z(e.map((e) => e.legend?.layout)), r = n[t], i = [
		"left",
		"right",
		"top",
		"bottom"
	].includes(t);
	return {
		anchor: r?.anchor ?? n.anchor ?? "start",
		direction: r?.direction ?? n.direction ?? (t == "left" || t == "right" ? "vertical" : "horizontal"),
		wrap: i && (r?.wrap ?? n.wrap ?? !0)
	};
}
function $g(e, t, n = {}) {
	let r = e[0], i = e.slice(1), a = Jg();
	e_(a, e, r, n.track);
	for (let [t, r] of i.entries()) {
		let i = e.slice(0, t + 2);
		t_(a, i, r, n.track), n_(a, i, r.legend);
	}
	n_(a, e, t);
	let o = a.merge();
	return delete o.layout, o;
}
function e_(e, t, n, r) {
	let i = t.slice(0, 1);
	n_(e, i, n?.legend), t_(e, i, n, r);
}
function t_(e, t, n, r) {
	r && n_(e, t, n?.legendTrack);
}
function n_(e, t, n) {
	e.appendConfig(t, n);
}
//#endregion
//#region ../core/src/scales/legendResolution.js
var r_ = /* @__PURE__ */ new Set([
	"color",
	"fill",
	"stroke",
	"opacity",
	"fillOpacity",
	"strokeOpacity",
	"shape",
	"size"
]), i_ = /* @__PURE__ */ new Set([
	"color",
	"fill",
	"stroke"
]), a_ = class {
	selectionBindings = /* @__PURE__ */ new Map();
	#e = /* @__PURE__ */ new Set();
	#t;
	constructor(e) {
		this.channel = e;
	}
	registerMember(e) {
		return this.#r(e), this.#e.add(e), () => this.removeMember(e) && this.#e.size === 0;
	}
	removeMember(e) {
		return this.#e.delete(e);
	}
	getLegendDefs() {
		let e = /* @__PURE__ */ new Set(), t = [];
		for (let n of Vg(this.#e)) {
			let r = this.#n(n);
			r && !e.has(r.scaleResolution) && (e.add(r.scaleResolution), r.binding = this.selectionBindings.get(r.scaleResolution), t.push(r));
		}
		return t;
	}
	#n(e) {
		let { channel: t, view: n } = e;
		if (p_(t, n)) return;
		let r = u_(t, n);
		if (!r || ut(r)) return;
		let i = "legend" in r ? r.legend : void 0;
		if (!this.#t && i === null || "scale" in r && r.scale === null) return;
		let a = this.#t?.props ?? i, o = a === void 0 ? void 0 : {
			disable: !1,
			...a
		}, s = n.getScaleResolution(t);
		if (!s) return;
		let c = $g(n.getConfigScopes(), o, { track: c_(n) });
		if (c.disable === !0) return;
		let l = l_(t, r);
		if (!l) return;
		let u = "title" in r ? r.title : void 0, d = c.title === void 0 ? u === void 0 ? Ie(r) ? r.field : void 0 : u : c.title, f = "format" in r ? r.format : void 0, p = l == "symbol" ? m_(t, n) : void 0, m = l == "symbol" ? s_(t, n) : void 0;
		return {
			view: n,
			channel: t,
			field: Ie(r) ? r.field : void 0,
			type: l,
			symbolChannels: p,
			symbolGeometry: m,
			legend: {
				...c,
				title: d
			},
			format: f,
			dataType: r.type,
			scaleResolution: s
		};
	}
	hasVisibleNonChromeMember() {
		for (let e of this.#e) if (e.view.isVisible() && !e.view.getLayoutAncestors().some(u)) return !0;
		return !1;
	}
	getDebugState() {
		let e = this.getLegendDefs();
		return {
			kind: "legend",
			channel: this.channel,
			hostView: e[0]?.scaleResolution.getDebugState().hostView ?? this.#t?.view ?? this.#e.values().next().value?.view,
			legendDefs: e.map((e) => ({
				...e,
				view: e.view,
				scaleResolution: e.scaleResolution,
				legend: structuredClone(e.legend)
			})),
			hasVisibleNonChromeMember: this.hasVisibleNonChromeMember(),
			members: Vg(this.#e).map((e) => ({
				view: e.view,
				channel: e.channel
			})),
			viewLevelLegendProps: this.#t ? {
				view: this.#t.view,
				props: structuredClone(this.#t.props)
			} : void 0
		};
	}
	attachViewLevelLegendProps(e, t) {
		if (this.#t && this.#t.view !== e) {
			let t = Hg(this.#t.view, e);
			if (t === "current") return;
			if (t === "conflict") throw Error(`Multiple view-level legend declarations target the same ${this.channel} legend resolution.`);
		}
		let n = Array.from(this.#e).find((e) => o_(e));
		if (n) throw Error(`Cannot mix view-level legends.${this.channel} with encoding.${n.channel}.legend in the same legend resolution.`);
		this.#t = {
			view: e,
			props: t
		};
	}
	clearViewLevelLegendProps(e) {
		this.#t?.view === e && (this.#t = void 0);
	}
	getViewLevelLegendProps() {
		return this.#t;
	}
	#r(e) {
		if (this.#t && o_(e)) throw Error(`Cannot mix view-level legends.${this.channel} with encoding.${e.channel}.legend in the same legend resolution.`);
	}
};
function o_(e) {
	let t = u_(e.channel, e.view);
	return !!(t && "legend" in t && t.legend !== void 0);
}
function s_(e, t) {
	let n = t.getMarkType();
	return e == "size" && (n == "rule" || n == "link") ? "stroke" : "point";
}
function c_(e) {
	let t = u_("x", e), n = e.getScaleResolution("x")?.getResolvedScaleType();
	return t?.type == "index" || t?.type == "locus" || n == "index" || n == "locus";
}
function l_(e, t) {
	if ([
		"opacity",
		"fillOpacity",
		"strokeOpacity",
		"size"
	].includes(e) && t.type == "quantitative" || (t.type === "nominal" || t.type === "ordinal") && r_.has(e)) return "symbol";
	if (t.type === "quantitative" && i_.has(e)) return "gradient";
}
function u_(e, t) {
	return Lt(t.getEncoding()[e]);
}
function d_(e, t) {
	let n = u_(e, t);
	return !!(n && "legend" in n && n.legend === null);
}
function f_(e, t, n) {
	let r = u_(e, n), i = u_(t, n), a = n.getScaleResolution(e), o = n.getScaleResolution(t);
	return Ie(r) && Ie(i) && r.field === i.field && a && o && I(a.getDomain(), o.getDomain());
}
function p_(e, t) {
	if (e !== "shape") return !1;
	let n = u_(e, t);
	if (!Ie(n)) return !1;
	for (let n of [
		"color",
		"fill",
		"stroke"
	]) if (f_(n, e, t) && !d_(n, t)) return !0;
	return !1;
}
function m_(e, t) {
	if (!ge(e)) return {};
	let n = u_(e, t), r = u_("shape", t), i = t.getScaleResolution("shape");
	return Ie(n) && Ie(r) && i && f_(e, "shape", t) && !d_("shape", t) ? { shape: i.name ?? "shape" } : {};
}
//#endregion
//#region ../core/src/view/resolutionPlanner.js
var h_ = (e, t, n) => {
	let r = e;
	for (; !r.isResolutionBoundary(n) && (g_(r, t, n) == "forced" || r.dataParent && [
		"shared",
		"excluded",
		"forced"
	].includes(g_(r.dataParent, t, n))) && g_(r, t, n) != "excluded" && !(t === "scale" && r.resolutions.scale[n]?.isExplicitlyOwned());) r = r.dataParent;
	return r;
};
function g_(e, t, n) {
	let r = e.getConfiguredOrDefaultResolution(n, t);
	switch (r) {
		case "independent":
		case "shared":
		case "excluded":
		case "forced": return r;
		case "collected":
			if (t == "legend") return g_(e, "scale", n);
			throw Error(`Resolution behavior "collected" is only supported for legends, not ${t}s.`);
		default: throw Error(`Unknown ${t} resolution behavior: ${r}`);
	}
}
var __ = (e, t, n, r) => {
	let i = Lt(r);
	if (!i) return;
	let a = h(i.resolutionChannel ?? n);
	if (!S(a)) return;
	let o = i.scale === null || we(n) && Lt(e.mark.encoding[a])?.scale === null;
	if (!(o && t !== "scale") && (t != "axis" || vt(a)) && (t != "legend" || !vt(a) && !ct(a))) return {
		view: o ? e : h_(e, t, a),
		channel: n,
		channelDef: i,
		targetChannel: a,
		direct: o
	};
}, v_ = (e, t) => {
	for (let [n, r] of Object.entries(e.mark.encoding)) r && !Array.isArray(r) && t(n, r);
}, y_ = (e) => {
	let t = [];
	for (let [n, r] of Object.entries(e.getEncoding())) {
		if (!r || Array.isArray(r)) continue;
		let i = __(e, "legend", n, r);
		i && !vt(i.channel) && t.push(i);
	}
	return t;
};
function b_(e, t, n) {
	let r = e.resolutions.axis[t];
	if (e.getScaleResolution(t) !== n) throw Error(`Shared axes must have a shared scale! Declare or share the ${t} scale at the axis host or an ancestor.`);
	if (!r) {
		r = new qg(t, n, e), e.resolutions.axis[t] = r;
		let i = n.registerDisposer(() => {
			delete e.resolutions.axis[t];
		});
		e.registerDisposer(() => {
			i(), delete e.resolutions.axis[t];
		});
	}
	return r;
}
var x_ = (e) => {
	v_(e, (t, n) => {
		let r = __(e, "axis", t, n);
		if (!r || !vt(t) || !qe(r.targetChannel)) return;
		let i = b_(r.view, r.targetChannel, e.getScaleResolution(r.targetChannel));
		e.registerDisposer(i.registerMember({
			view: e,
			channel: t,
			channelDef: r.channelDef
		}));
	});
}, S_ = (e, t) => {
	for (let { view: n, channel: r, targetChannel: i } of t) {
		if (vt(r)) continue;
		let t = i;
		n.resolutions.legend[t] || (n.resolutions.legend[t] = new a_(t));
		let a = n.resolutions.legend[t], o = a.registerMember({
			view: e,
			channel: r
		});
		e.registerDisposer(() => {
			o() && n.resolutions.legend[t] === a && delete n.resolutions.legend[t];
		});
	}
};
function C_(e) {
	let t = /* @__PURE__ */ new Map();
	v_(e, (n, r) => {
		let i = __(e, "scale", n, r);
		if (!i) return;
		let { view: a, targetChannel: o, channelDef: s, direct: c } = i, l = a.resolutions.scale[o] ??= new Ug(o, a, c), u = e.options.deferredScaleRegistrations?.get(l) ?? t.get(l);
		u || t.set(l, u = []), u.push({
			member: {
				view: e,
				channel: n,
				channelDef: s,
				contributesToDomain: !e.isDomainInert()
			},
			setDisposer: (t) => e.registerDisposer(() => {
				t() && a.resolutions.scale[o] === l && (l.dispose(), delete a.resolutions.scale[o]);
			})
		});
	}), Ug.registerInBatch(t);
}
var w_ = (e, t) => {
	t !== "scale" && c(e) || (t == "axis" ? x_(e) : t == "legend" ? S_(e, y_(e)) : C_(e));
}, T_ = {
	point: Sn,
	rect: um,
	raster: An,
	arrow: fm,
	rule: Sm,
	tick: Sm,
	link: Om,
	text: km
}, X = class extends Nr {
	#e = null;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	validatePointSelectionSources() {
		for (let e of this.paramRuntime.paramConfigs.values()) {
			if (!("select" in e)) continue;
			let t = _e(e.select);
			if (t.type !== "point" || !t.encodings) continue;
			let n = t.encodings[0], r = ie(Ft(e) ? this.mark.encoding : this.mark.selectionEncoding, n, (e) => this.getScaleResolution(e)?.getScale());
			this.#t.set(n, yt(r.field));
		}
	}
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, i, a), this.spec = e;
		try {
			let e = T_[this.getMarkType()];
			if (e) this.mark = new e(this);
			else throw Error(`No such mark: ${this.getMarkType()}`);
			this.resolve(), this.registerDisposer(this._addBroadcastHandler("subtreeDataReady", () => {
				for (let e of xt) this.getScaleResolution(e)?.syncLinkedSelectionFromDomain();
			})), this.needsAxes = {
				x: !0,
				y: !0
			}, this.#r();
		} catch (e) {
			throw this.disposeSubtree({ checkDependencies: !1 }), e;
		}
	}
	#r() {
		for (let [t, n] of this.paramRuntime.paramConfigs) {
			if (!("select" in n) || !Ft(n)) continue;
			let r = typeof n.select == "object" ? n.select : void 0, i = _e(n.select, "bind" in n ? n.bind : void 0), a = i.on, o = i.clear;
			if (Ot(i)) {
				let n = ["mouseover", "pointerover"].includes(a.type), s, c = (e) => {
					s = e, this.paramRuntime.setValue(t, e);
				}, l = ke(a, jt(this.paramRuntime, r, "on")), u = n ? "mousemove" : a.type, d = (e) => e.type === u && l(e.proxiedMouseEvent);
				this.#n.set(t, d);
				let f = ke(o, jt(this.paramRuntime, r, "clear")), p = () => {
					c(me(i));
				};
				this.addInteractionListener(u, (r) => {
					if (!d(r)) return;
					let a = r.markHit === void 0 ? this.context.getCurrentHover() : r.markHit, o = a?.mark?.unitView, l = o === this ? a.datum : null;
					if (!n && o && o !== this && o.paramRuntime.findRuntimeForParam(t) === this.paramRuntime.findRuntimeForParam(t) && o.#n.get(t)?.(r) || n && !l && this.paramRuntime.findValue(t) !== s) return;
					let u;
					if (i.encodings) u = At(this.paramRuntime.findValue(t), l ? this.#t.get(i.encodings[0])(l) : void 0, !!i.toggle && r.mouseEvent.shiftKey);
					else if (i.toggle) {
						if (r.mouseEvent.shiftKey) {
							if (l) {
								let e = this.paramRuntime.findValue(t);
								u = Se(e, { toggle: [l] });
							}
						} else u = e(l ? [l] : null);
					} else {
						let e = this.paramRuntime.findValue(t);
						(l !== e.datum || n && e !== s) && (u = Re(l));
					}
					u !== void 0 && c(u);
				}), (a.type === "wheel" || o?.type === "wheel") && this.addInteractionListener("wheelclaimprobe", (e) => {
					e.wheelIntent !== "scroll" && (a.type === "wheel" && l(e.proxiedMouseEvent) || o?.type === "wheel" && f(e.proxiedMouseEvent)) && e.claimWheel(this, { smooth: !1 });
				}), n && this.addInteractionListener("mouseleave", (e) => {
					!e.pointedViews.has(this) && this.paramRuntime.findValue(t) === s && p();
				});
				let m = n && o?.type === "mouseleave";
				o && !m && this.addInteractionListener(o.type, (e) => {
					f(e.proxiedMouseEvent) && p();
				});
			}
		}
	}
	arrange(e, t, n = {}) {
		this.isConfiguredVisible() && (super.arrange(e, t, n), e.pushView(this, t), e.renderMark(this.mark, n), e.popView(this));
	}
	getMarkType() {
		return typeof this.spec.mark == "object" ? this.spec.mark.type : this.spec.mark;
	}
	getEncoding() {
		let e = super.getEncoding(), t = this.mark.getSupportedChannels();
		for (let n of Object.keys(e)) n !== "key" && (t.includes(n) || delete e[n]);
		return e;
	}
	resolve(e) {
		e ? w_(this, e) : (this.resolve("scale"), this.resolve("axis"), this.resolve("legend"));
	}
	getDataAccessor(e) {
		let t = this.mark.encoders;
		if (t) return t[e] ? le(t[e]) : void 0;
	}
	getSearchAccessors() {
		if (!this.#e) {
			let e = Gi(this.getEncoding()) ?? [];
			this.#e = e.map((e) => yt(e));
		}
		return this.#e;
	}
	getFacetAccessor(e) {
		return this.getDataAccessor("sample") || super.getFacetAccessor(this);
	}
	getZoomLevel() {
		return xt.map((e) => this.getScaleResolution(e)?.getZoomLevel() ?? 1).reduce((e, t) => e * t, 1);
	}
	propagateInteraction(e) {
		this.handleInteraction(e, !0), e.target = this, !e.stopped && this.handleInteraction(e, !1);
	}
	getDefaultResolution(e, t) {
		return e == "x" ? "shared" : "independent";
	}
}, E_ = /* @__PURE__ */ new WeakMap();
function D_(e) {
	let t = E_.get(e);
	if (t) return t;
	let n = Promise.resolve().then(() => (e.activate(), e.load())).finally(() => {
		E_.delete(e);
	});
	return E_.set(e, n), n;
}
async function O_(e) {
	let t, n = e.connectPublication((e) => t = e, { acceptColumns: !1 });
	try {
		if (e.initializeOnce(), await D_(e), e.disposed) throw new DOMException("The data source was disposed.", "AbortError");
		if (t?.status === "failed") throw t.error;
		if (t?.status !== "ready") throw Error("The source did not publish data.");
		return t.files.flatMap((e) => {
			if (!("chunks" in e)) throw Error("Expected rows from the eager source.");
			return e.chunks.flat();
		});
	} finally {
		n();
	}
}
function k_(e) {
	let t = e.filter((e) => e instanceof X);
	for (let t of e) for (let [e, n] of t.paramRuntime.paramConfigs) "select" in n && t.paramRuntime.findSelectionCapability(e);
	for (let e of t) {
		Ce(e);
		let t = e.mark;
		t.initializeEncoders(), e.registerDisposer(e.getDataReadout().observe(() => {
			t.initializeData(), e.context.animator.requestRender();
		}));
	}
	for (let t of e) t._setDataInitializationState("ready");
	let n = new Set(t.flatMap((e) => Object.values(e.mark.encoders).flatMap(v).filter(Pe).map((t) => e.getScaleResolution(t.scaleChannel))));
	for (let e of n) e.bindDomainInputs();
	return t;
}
function A_(e) {
	let t = {
		type: "subtreeDataReady",
		payload: { subtreeRoot: e }
	};
	e.visit((e) => e.handleBroadcast(t));
}
//#endregion
//#region ../core/src/data/sources/sourcePublication.js
function j_(e, t) {
	if (e.status !== "ready") return e;
	let { files: n, loadedDomain: r } = e, i = e.encodeCategories && t && [...t.entries().filter(([, e]) => e > 0)].sort((e, t) => t[1] - e[1]), a = i?.length ? pi(!!r) : void 0;
	return {
		status: "ready",
		table: [{
			key: null,
			metadata: r && { loadedDomain: r },
			blocks: n.map((e) => {
				let t = "block" in e ? {
					...e.block,
					file: e.file
				} : M_(e.chunks.length === 1 ? e.chunks[0] : e.chunks.flat(), e.file);
				if (!a || t.root) return t;
				let n;
				for (let [e] of i) {
					let r = U(t, e);
					if (r?.length !== t.length) continue;
					let i = mi(r, a);
					i && (n ??= Object.assign(Object.create(null), t.columns), n[e] = i);
				}
				return n ? {
					...t,
					columns: n
				} : t;
			})
		}]
	};
}
function M_(e, t) {
	if (!Array.isArray(e[0])) return Wi(e, t);
	let n = new Uint32Array(e.length + 1), r = [];
	for (let t = 0; t < e.length; t++) {
		let i = e[t];
		if (!Array.isArray(i)) throw Error("Expected list rows throughout the file batch.");
		for (let e of i) r.push(e);
		n[t + 1] = r.length;
	}
	return Fi(Di(n, r), t);
}
//#endregion
//#region ../core/src/data/sources/sequenceSource.js
function N_(e) {
	return "sequence" in e;
}
var P_ = class extends Zr {
	constructor(e, t) {
		if (super(t), this.sequence = T(t.paramRuntime, e.sequence, () => this.loadSynchronously(), (e) => this.registerDisposer(e)), !("start" in this.sequence)) throw Error("'start' is missing from sequence parameters!");
		if (!("stop" in this.sequence)) throw Error("'stop' is missing from sequence parameters!");
	}
	get label() {
		return "sequenceSource";
	}
	loadSynchronously() {
		let e = F(this.sequence.as) ?? "data", t = F(this.sequence.start) ?? 0, n = F(this.sequence.step) ?? 1, r = F(this.sequence.stop);
		this.reset(), this.beginBatch({ type: "file" });
		for (let i = t; i < r; i += n) this.appendRow({ [e]: i });
		this.complete();
	}
	async load() {
		this.loadSynchronously();
	}
};
//#endregion
//#region ../core/src/data/sources/dataSourceFactory.js
function F_(e, t) {
	let n = f(e, t.context.getSpecOrigin, [])?.origin, r = I_(e, t);
	return r.origin = n, r;
}
function I_(e, t) {
	if (tn(e)) return new Jt(e, t);
	if (jh(e)) return new Ah(e, t);
	if (N_(e)) return new P_(e, t);
	if (L_(e)) return fs(e.lazy, t);
	throw Error("Cannot figure out the data source type: " + JSON.stringify(e));
}
function L_(e) {
	return "lazy" in e;
}
//#endregion
//#region ../core/src/data/sources/namedSource.js
function R_(e) {
	return "name" in e;
}
var z_ = class extends Zr {
	constructor(e, t, n) {
		super(t), this.params = e, this.binding = n;
	}
	get identifier() {
		return this.params.name;
	}
	get shareKey() {
		return this.binding;
	}
	get label() {
		return "namedSource";
	}
	get supportsDictionaryEncoding() {
		return !0;
	}
	updateDynamicData(e) {
		this.view.context.dataFlow.updateNamedDataBinding(this.binding, e === void 0 ? void 0 : { rows: e });
	}
	loadSynchronously() {
		let e = this.binding.getData(), t = { type: "file" };
		if (this.reset(), "blocks" in e) for (let n of e.blocks) this.acceptColumnBlock(t, n);
		else if (this.beginBatch(t), e.rows.length > 0) {
			let t = Zt(e.rows[0]);
			for (let n of e.rows) this.appendRow(t(n));
		}
		this.complete();
	}
	async load() {
		this.loadSynchronously();
	}
};
//#endregion
//#region ../core/src/view/flowBuilder.js
function B_(e) {
	if (e.type === "collect" && e.groupby?.length) throw Error("collect.groupby cannot repartition inherited facet data.");
	if ([
		"displace1d",
		"filterScoredLabels",
		"packLegendLabels",
		"axisLabelLayout"
	].includes(e.type)) throw Error(`Transform "${e.type}" does not support inherited facet data.`);
}
function V_(e) {
	for (let t of e.getDataAncestors()) {
		if (t !== e && Ae(t.spec)) return !0;
		if (t.spec.data) return !1;
	}
	return !1;
}
function H_(e, t) {
	if (!t) return e.getDescendants();
	let n = [];
	return e.visit((e) => {
		if (!t(e)) return qr;
		n.push(e);
	}), n;
}
function U_(e) {
	let t = [], n = {}, r = e.mark.encoding, i = e.getEncoding(), a = [];
	for (let [e, t] of Object.entries(r)) {
		let n = e;
		(h(n) === n || n in i) && vt(n) && !Array.isArray(t) && ye(t) && a.push({
			channel: n,
			chromPosDef: t
		});
	}
	let o = nn(a, (e) => h(e.channel), (e) => e.chromPosDef.chrom);
	for (let [a, s] of o.entries()) for (let [o, c] of s.entries()) {
		let s = [], l = [], u = [];
		for (let { channel: t, chromPosDef: a } of c) {
			let o = (e) => e.replace(/[^A-Za-z0-9_]/g, ""), c = [
				"_linearized_",
				o(a.chrom),
				"_",
				o(a.pos)
			].join(""), d = {
				...e.spec.encoding?.[t] ?? i[t] ?? r[t] ?? {},
				field: c
			};
			delete d.chrom, delete d.pos, !d.type && a.type && (d.type = a.type), n[t] = d, s.push(a.pos), u.push(a.offset ?? 0), l.push(c);
		}
		t.push({
			type: "linearizeGenomicCoordinate",
			channel: a,
			chrom: o,
			pos: s,
			offset: u,
			as: l
		});
	}
	return t.length ? {
		transforms: t,
		rewrittenEncoding: n,
		rewrite: () => {
			e.spec.encoding = {
				...e.spec.encoding,
				...n
			}, $r(e.mark, "encoding");
		}
	} : void 0;
}
function W_(e, t) {
	let r = {
		...e.getEncoding(),
		...t
	}.x;
	if (!gt(r) || !e.getScaleResolution("x")?.isZoomable()) return;
	let i = e.mark.encoding.x, a = gt(i) && "buildIndex" in i ? i.buildIndex : void 0;
	if (a === !1) return null;
	if (Ie(r)) return a ? { field: r.field } : null;
	if (n(r)) throw Error("An indexed zoomable x channel must be mapped to a field.");
}
//#endregion
//#region ../core/src/genomeSpy/viewDataInit.js
var G_ = /* @__PURE__ */ new WeakMap();
function K_(e) {
	let t = Array.from(e, (e) => e.prepareData()).filter(Boolean);
	if (t.length) return Promise.all(t);
}
async function q_(e, t) {
	let n = e.context, r = !1;
	n.requestVisibilityRefresh = () => {
		r = !0;
	}, e.registerDisposer(() => {
		n.requestVisibilityRefresh = void 0;
	});
	let i = K_(Q_(e).required);
	for (i && await i, await t(); r && n.requestVisibilityRefresh;) r = !1, await Y_(e);
	n.requestVisibilityRefresh &&= (t) => {
		if (t) return r = !1, Y_(e, t);
		r || (r = !0, queueMicrotask(() => {
			r && n.requestVisibilityRefresh && (r = !1, Y_(e).catch(n.reportError));
		}));
	};
}
async function J_(e, t, n) {
	let { required: r } = Q_(e);
	n();
	let i = new Set(t.getDescendants()), { required: a } = Q_(e, (e) => i.has(e) || !r.has(e));
	await (e.context.requestVisibilityRefresh?.(a) || Y_(e, a));
}
async function Y_(e, t) {
	let n = e.context;
	e._invalidateCacheByPrefix("size", "progeny"), e.visit((e) => {
		e.isVisible() || (e.facetCoords.clear(), e.layoutCoords = void 0);
		for (let t of Object.values(e.resolutions.scale)) t.refreshVisibility();
	}), n.highlightView(null), n.requestLayoutReflow();
	let { required: r } = Q_(e), i = (e) => r.has(e), a = () => {
		n.requestVisibilityRefresh && (e._invalidateCacheByPrefix("size", "progeny"), n.requestLayoutReflow());
	};
	if (t) {
		Z_(e, (e) => i(e) && (t.has(e) || e.getDataInitializationState() !== "none")), Z_(e, i)?.then(a).catch(n.reportError);
		let r = t.values().map((e) => G_.get(e));
		await Promise.all(new Set(r));
	} else await Z_(e, i);
	a();
}
async function X_(e, t) {
	if (!e.context.columnarBinding) {
		await tv(e.getLayoutAncestors().at(-1));
		return;
	}
	let { required: n, producerPaths: r } = Q_(e), i = (e) => n.has(e), a = t && /* @__PURE__ */ new Set([...t, ...r]);
	Z_(e, i, a);
	let o = n.values().filter((e) => !a || a.has(e)).map((e) => G_.get(e));
	await Promise.all(new Set(o));
}
function Z_(e, t, n) {
	let r = H_(e, t), i = new Set(r.values().filter((e) => (!n || n.has(e)) && !G_.has(e) && e.getDataInitializationState() === "none"));
	if (!i.size) return;
	let a = o().finally(() => {
		for (let e of i) G_.delete(e);
	});
	for (let e of i) G_.set(e, a);
	return a;
	async function o() {
		let t = K_(i);
		return t && await t, e.context.columnarBinding.initializeViews(e, i);
	}
}
function Q_(e, t) {
	let n = e.layoutParent && !e.layoutParent.isVisible() ? [] : H_(e, (e) => e.isConfiguredVisible()), r = new Set(t ? n.filter(t) : n), i = /* @__PURE__ */ new Set(), a = (e) => {
		e && !i.has(e) && (i.add(e), r.add(e), a(e.layoutParent), a(e.dataParent));
	};
	for (let e of r) for (let t of e.paramRuntime.outputs) a(t.producerView);
	return {
		required: r,
		producerPaths: i
	};
}
//#endregion
//#region ../core/src/data/columnarViewBinding.js
var $_ = /* @__PURE__ */ new Set([
	"filter",
	"collect",
	"sample",
	"identifier",
	"publish"
]);
function ev(e = []) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		if (n.type !== "project") break;
		if (Array.isArray(n.fields)) {
			try {
				let e = n.fields.map((e) => W(e)[0]);
				if (e.every((e) => !t.has(e))) return [...new Set(e)].sort();
			} catch {}
			break;
		}
		if (!Array.isArray(n.exclude)) break;
		for (let e of n.exclude) t.add(e);
	}
}
async function tv(e, t) {
	let n = new nv(e);
	e.context.columnarBinding = n;
	try {
		await n.initialize(t);
	} catch (t) {
		throw e.disposeSubtree({ checkDependencies: !1 }), e.context.columnarBinding = void 0, t;
	}
}
var nv = class {
	#e = new Ql();
	#t = 0;
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Map();
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new WeakMap();
	#u = /* @__PURE__ */ new Map();
	#d = /* @__PURE__ */ new Map();
	#f = /* @__PURE__ */ new Set();
	#p = /* @__PURE__ */ new Map();
	#m = /* @__PURE__ */ new Map();
	#h = /* @__PURE__ */ new Map();
	#g = /* @__PURE__ */ new Map();
	#_ = [];
	#v = /* @__PURE__ */ new Map();
	#y = /* @__PURE__ */ new Map();
	#b = /* @__PURE__ */ new Set();
	#x = !0;
	constructor(e) {
		this.root = e, this.runtime = e.paramRuntime;
	}
	get publicationRevision() {
		return this.#t;
	}
	*debugNodes() {
		let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
		for (let { view: t, handles: n } of this.#n.values()) for (let r of n) e.set(r, t);
		for (let { handle: n, source: r, owners: i } of this.#r.values()) e.set(n, i.values().next().value), t.set(n, r);
		for (let n of this.#e.debugNodes()) {
			let r = t.get(n.handle);
			yield {
				...n,
				requestedFields: r?.requestedFields,
				view: e.get(n.handle),
				params: this.#u.get(n.handle)?.spec ?? (r && "params" in r ? r.params : void 0),
				domainSensitiveScaleChannels: this.#m.get(n.handle) ?? []
			};
		}
	}
	async initialize(e) {
		await q_(this.root, () => {
			let { required: t } = Q_(this.root);
			return this.initializeViews(this.root, t, e);
		});
	}
	async initializeViews(e, t, n) {
		let r = this.#S(t), { dataFlow: i, textMetrics: a } = e.context;
		k_(r), this.#R(), n?.(i);
		let o = this.#x ? this.#r.values() : new Set(r.flatMap((e) => [...this.#n.get(e).sources, ...this.#C(e)])).values();
		await a.waitUntilReady(), e.invalidateSizeCache(), await Promise.all(o.filter(({ source: e }) => !e.disposed).map((e) => e.initialLoad ??= D_(e.source)));
		for (let e of r) for (let t of this.#n.get(e)?.handles ?? []) this.#b.delete(t);
		this.#x = !1, this.#M(), this.runtime.flushNow(), await this.runtime.whenPropagated(), A_(e);
	}
	#S(e) {
		for (let e of this.root.getDescendants()) for (let t of e.flowOutputs) this.#a.set(t.value, t);
		try {
			for (let t of e) this.#w(t);
			for (let e of this.#_) e();
		} finally {
			this.#a.clear(), this.#_.length = 0;
		}
		return Array.from(this.#n.keys()).filter((e) => e.getDataInitializationState() === "none");
	}
	readout(e) {
		return this.#n.get(e)?.readout;
	}
	dataSource(e) {
		return this.#n.get(e)?.dataSource;
	}
	getDomainSensitiveScaleChannels(e) {
		let t = /* @__PURE__ */ new Set(), n = this.#n.get(e)?.relation;
		if (n === void 0) return t;
		for (let e of this.#e.primaryPath(n)) for (let n of this.#m.get(e) ?? []) t.add(n);
		return t;
	}
	*sourceDependencies(e) {
		for (let { source: t } of this.#C(e)) yield t;
	}
	*linearizedCoordinates(e) {
		let t = this.#n.get(e)?.relation;
		if (t !== void 0) for (let e of this.#e.primaryPath(t)) {
			let t = this.#u.get(e)?.spec;
			t?.type === "linearizeGenomicCoordinate" && (yield t);
		}
	}
	#C(e) {
		let t = this.#n.get(e);
		if (t?.relation === void 0) return [];
		if (!t.sourceDependencies) {
			let e = new Set(this.#e.sourceDependencies(t.relation));
			t.sourceDependencies = this.#r.values().filter(({ handle: t }) => e.has(t)).toArray();
		}
		return t.sourceDependencies;
	}
	#w(e) {
		let t = this.#n.get(e);
		if (t) {
			if (t.binding) throw Error(`Circular columnar data dependency for ${e.getPathString()}.`);
			return t.relation;
		}
		let n = {
			view: e,
			handles: /* @__PURE__ */ new Set(),
			sources: /* @__PURE__ */ new Set(),
			subscriptions: [],
			binding: !0
		};
		this.#n.set(e, n);
		let { data: r, transform: i } = e.spec, a;
		if (r ? (a = this.#D(r, n, ev(i)), n.dataSource = n.sources.values().find(({ handle: e }) => e === a)?.source) : e.dataParent && (a = this.#w(e.dataParent)), i && (a = this.#O(a, i, n, V_(e))), Ae(e.spec)) a = this.#E(n, this.#e.transform(a, ed({ groupby: e.getFacetFields() }))), this.#T(n, a);
		else if (e instanceof X) {
			if (!a) throw Error(`A unit view (${e.getPathString()}) has no data source.`);
			e.mark.initializeRecordIdentity();
			let t = U_(e);
			if (t) {
				n.linearizedX = t.rewrittenEncoding.x, this.#_.push(t.rewrite);
				for (let r of t.transforms) {
					let t = rm(e, r.channel), i = this.#E(n, this.#e.parameter("assembly", im(t)));
					a = this.#E(n, this.#e.transform(a, Sd(r), { parameters: { assembly: i } })), this.#u.set(a, {
						location: void 0,
						spec: r
					});
				}
			}
			if (e.mark.requiresRecordIdentity()) {
				let e = this.#e.primaryPath(a).some((e) => this.#f.has(e));
				a = this.#E(n, this.#e.transform(a, Cd(e)));
			}
			let r = e.getLayoutAncestors().some((e) => Ae(e.spec)) ? void 0 : e.getFacetFields(), i = W_(e, t?.rewrittenEncoding);
			(r?.length || i) && (a = this.#E(n, this.#e.transform(a, ed({
				groupby: r,
				sort: i
			})))), this.#T(n, a);
		}
		return n.relation = a, n.binding = !1, a;
	}
	#T(e, t) {
		let n = this.#E(e, this.#e.collect(t, e.view.name));
		e.readout = new rn((e) => this.#F(n, e)), this.#c.set(n, e.readout), this.#b.add(n);
	}
	#E(e, t) {
		return e.handles.add(t), t;
	}
	#D(e, t, n) {
		let r = t.view, i = R_(e) ? r.namedDataScope.resolve(e.name) : void 0;
		if (i && !(i instanceof Jr)) {
			!this.#i.has(i) && !this.#n.get(i.producerView)?.binding && this.#w(i.producerView);
			let e = this.#i.get(i);
			if (!e) throw tr(/* @__PURE__ */ Error(`Derived dataset "${i.name}" requires an earlier publish transform.`), i.specLocation);
			return e;
		}
		let a = i instanceof Jr ? new z_(e, i.owner ?? this.root, i) : F_(e, r);
		a instanceof Ah ? a.setFieldProjection(n) : a instanceof sl && a.shareKey == null && (a.requestedFields = n);
		let o = a instanceof Ah && !("url" in e && (typeof e.url == "string" || Array.isArray(e.url) && e.url.every((e) => typeof e == "string"))), s = i ?? (o ? a : a.shareKey ?? a), c = this.#r.get(s);
		if (c) a.dispose();
		else {
			let e = this.#e.source(a.label);
			a.domainSensitiveScaleChannels.length && this.#m.set(e, a.domainSensitiveScaleChannels), c = {
				handle: e,
				source: a,
				owners: /* @__PURE__ */ new Set()
			}, this.#r.set(s, c), a.connectPublication((t) => {
				this.#h.set(e, t), this.#M(), !this.#x && t.status !== "pending" && (a.replaysSynchronously || a instanceof Ah || a instanceof ps) && this.runtime.flushNow({ afterTransaction: !0 });
			}), r.context.dataFlow.addDataSource(a), a.initializeOnce();
		}
		return c.owners.add(r), t.sources.add(c), c.handle;
	}
	#O(e, t, n, r = !1) {
		let i = n.view;
		for (let a of t) {
			let t = i.paramRuntime.getSpecLocation(a, "expr" in a ? ["expr"] : []);
			try {
				if (!e) throw Error(`Transform "${a.type}" requires input data.`);
				if (a.type === "branch") {
					if ("data" in a || !a.transform.length) throw Error("A branch requires transforms over its current input.");
					this.#O(e, a.transform, n, r);
					continue;
				}
				if (a.type === "mergeFacets") {
					e = this.#k(e, n, t);
					continue;
				}
				if (a.type === "publish") {
					let r = this.#E(n, this.#e.transform(e, Fu(a)));
					this.#u.set(r, {
						location: t,
						spec: a
					}), this.#i.set(i.namedDataScope.getDerivedBinding(a.dataset), r);
					continue;
				}
				r && B_(a);
				let o = tm(a), s = o && this.#D(o.data, n), c = a.type === "coordinateLookup" ? this.#r.values().find((e) => e.handle === s)?.source : void 0, l, u = a.type === "regexFold" ? (e) => this.#d.get(l)?.get(e) : void 0, { operator: d, refs: f, debounce: p } = am(a, i, c, this.#A(e, i), u), m = o && {
					[a.type]: this.#O(s, o.transforms, n),
					...c && { coverage: s }
				}, h = Object.fromEntries([...f].map(([e, t]) => [e, this.#j(e, t, n)]));
				if (l = this.#E(n, this.#e.transform(e, d, {
					parameters: h,
					sides: m,
					deferReplay: p !== void 0
				})), e = l, this.#u.set(e, {
					location: t,
					spec: a
				}), a.type === "identifier" && this.#f.add(e), (a.type === "filterScoredLabels" || a.type === "axisLabelLayout") && this.#m.set(e, [a.channel ?? "x"]), p !== void 0 && this.#y.set(e, { delay: p }), d.output) {
					let t = dr([a]).next();
					if (t.done) throw Error(`Missing output declaration for "${a.type}".`);
					let n = i.paramRuntime.resolveOutput(t.value.target);
					this.#o.set(n, e), this.#s.set(e, n), this.#b.add(e);
				}
			} catch (e) {
				throw tr(e, t);
			}
		}
		return e;
	}
	#k(e, t, n) {
		let { view: r } = t, i = r.options.facetMerge;
		if (!i?.groupby.length) throw Error("Sample summarization requires a sample field.");
		let a = (r.options.inheritEncoding && r.spec.encoding?.x === void 0 ? this.#n.get(r.dataParent)?.linearizedX : void 0) ?? r.getEncoding().x;
		if (!Ie(a)) throw Error("Sample summarization requires an x field.");
		let o = a.type === "nominal" || a.type === "ordinal" ? void 0 : {
			field: a.field,
			numeric: !0
		}, s = this.#E(t, this.#e.transform(e, ed({
			groupby: i.groupby,
			sort: o
		}))), c = this.#j("groups", i.membership(), t), l = this.#E(t, this.#e.transform(s, Ad({ field: o?.field }), { parameters: { groups: c } }));
		return this.#u.set(s, { location: n }), this.#u.set(l, { location: n }), this.#p.set(l, r), l;
	}
	#A(e, t) {
		if (!this.#p.size) return;
		let n = this.#e.primaryPath(e).map((e) => this.#p.get(e)).find(Boolean);
		if (n) for (let e of t.getDataAncestors()) {
			if (e === n) return { sampleCount: "sampleCount" };
			if (e.paramRuntime.hasLocalParam("sampleCount")) return;
		}
	}
	#j(e, t, n) {
		let r = this.#a.get(t);
		if (r) {
			!this.#o.has(r) && !this.#n.get(r.producerView)?.binding && this.#w(r.producerView);
			let t = this.#o.get(r);
			if (!t) throw Error(`Output parameter "${e}" requires an earlier producer.`);
			return t;
		}
		let i = this.#E(n, this.#e.parameter(e, t.get()));
		return n.subscriptions.push(t.subscribe(() => {
			this.#g.set(i, t), this.#M();
		})), i;
	}
	#M() {
		this.#x || this.runtime.requestUpdate(this.#P, 0, this.#N);
	}
	#N = () => {
		this.#h.clear(), this.#g.clear(), this.#v.clear();
	};
	#P = () => {
		let e = /* @__PURE__ */ new Map();
		for (let [t, n] of this.#h) try {
			e.set(t, j_(n, this.#d.get(t)));
		} catch (n) {
			let r = this.#L(t);
			if (!(r instanceof Ah)) throw n;
			r.reportProcessingError(n), e.set(t, {
				status: "failed",
				error: n
			});
		}
		let t = new Map([...this.#g].map(([e, t]) => [e, t.get()])), n = new Map(this.#v);
		this.#N();
		let r = this.#e.settle({
			sources: e,
			parameters: t,
			replayRequests: n,
			suspendedEndpoints: this.#b.size ? this.#b : void 0
		}), i;
		for (let [t, n] of e) n.status === "ready" && this.#L(t) instanceof Ah && (i ??= /* @__PURE__ */ new Set()).add(t);
		r.collectors.size && this.#t++;
		for (let [e, t] of r.collectors) {
			let n = this.#c.get(e);
			i && t.status === "ready" && this.#l.set(t.snapshot, i), n.completed && t.status !== "ready" && this.root.context.animator.requestRender(), n.install(t);
		}
		for (let [e, t] of r.values) t.status === "ready" && this.#s.get(e).value.set(t.publication.value);
		for (let [e, t] of r.replays) {
			let n = this.#y.get(e);
			clearTimeout(n.timer), n.timer = t === null ? void 0 : setTimeout(() => {
				this.#v.set(e, t), this.#M(), this.runtime.flushNow();
			}, n.delay);
		}
		let a;
		for (let e of r.collectors.keys()) try {
			this.#c.get(e).notify();
		} catch (t) {
			this.#F(e, t) || (a ??= t);
		}
		for (let e of [r.collectors, r.values]) for (let t of e.values()) {
			if (t.status !== "failed" || this.#L(t.origin)) continue;
			let e = tr(t.error, this.#u.get(t.origin)?.location), n = i && this.#I(t.origin, i);
			n ? n.reportProcessingError(e, { downstream: !0 }) : a ??= e;
		}
		if (a) throw a;
	};
	#F(e, t) {
		let n = this.#c.get(e);
		if (!n.completed) return !1;
		let { snapshot: r } = n, i = this.#l.get(r), a = i && this.#I(e, i);
		return a ? (n.install({
			status: "failed",
			origin: e,
			error: t,
			revision: r.revision
		}), a.reportProcessingError(t, { downstream: !0 }), n.notify(), !0) : !1;
	}
	#I(e, t) {
		return this.#e.sourceDependencies(e).filter((e) => t.has(e)).map((e) => this.#L(e)).find((e) => e instanceof Ah);
	}
	#L(e) {
		return this.#r.values().find((t) => t.handle === e)?.source;
	}
	#R() {
		this.#d.clear();
		for (let { view: e, relation: t } of this.#n.values()) {
			if (!(e instanceof X) || !e.mark.encoders) continue;
			let n = Object.values(e.mark.encoders).values().flatMap((e) => e.branches);
			for (let { accessor: r } of n) {
				let { fieldBinding: n, channelDef: i } = r;
				if (!n || n.normalize || !Pe(r)) continue;
				let a = e.getScaleResolution(r.scaleChannel)?.getResolvedScaleType();
				if (a !== "ordinal" && a !== "band" && a !== "point") continue;
				let o = "domainInert" in i && i.domainInert, s = "scale" in i && i.scale?.domain !== void 0, c = W(n.field);
				c.length === 1 && this.#z(this.#B(t, c[0]), o || s ? 1 : 2);
			}
		}
		for (let e of this.#u.keys()) {
			let { dictionaryKey: t, indexedExpressionFields: n } = this.#e.getOperator(e);
			t !== void 0 && this.#z(this.#B(e, t, !0), 1);
			for (let t of n ?? []) this.#z(this.#B(e, t, !0), 0);
		}
	}
	#z(e, t) {
		if (!e) return;
		let { handle: n, field: r } = e, i = this.#d.get(n);
		i || this.#d.set(n, i = /* @__PURE__ */ new Map());
		let a = i.get(r);
		i.set(r, t === 0 || a === 0 ? 0 : (a ?? 0) + t);
	}
	#B(e, t, n = !1) {
		let r = this.#e.primaryPath(e);
		n && r.next();
		for (let e of r) {
			let n = this.#e.getOperator(e);
			if (!n || n.dictionaryOutput === t) return {
				handle: e,
				field: t
			};
			if (n.traceDictionaryInput) {
				if (t = n.traceDictionaryInput(t), t === void 0) return;
			} else if (!$_.has(n.name)) return;
		}
	}
	#V(e) {
		let t = new Set([...e].flatMap((e) => [...this.#n.get(e)?.handles ?? []]));
		for (let { handle: n, owners: r } of this.#r.values()) [...r].every((t) => e.has(t)) && t.add(n);
		return t;
	}
	assertCanDispose(e) {
		this.#e.assertCanDispose(this.#V(e));
	}
	disposeViews(e) {
		let t = new Set([...e].filter((e) => this.#n.has(e)));
		if (!t.size) return;
		let n = this.#V(t);
		this.#e.dispose(n);
		for (let e of t) {
			let t = this.#n.get(e);
			if (t) {
				this.#n.delete(e);
				for (let e of t.subscriptions) e();
				for (let n of t.sources) n.owners.delete(e);
			}
		}
		for (let [e, t] of this.#r) n.has(t.handle) && (this.root.context.dataFlow.removeDataSource(t.source), this.#r.delete(e));
		for (let e of n) this.#h.delete(e), this.#g.delete(e), this.#c.get(e)?.dispose(), this.#c.delete(e), this.#u.delete(e), this.#f.delete(e), this.#p.delete(e), this.#m.delete(e), this.#s.delete(e), this.#b.delete(e), this.#v.delete(e), clearTimeout(this.#y.get(e)?.timer), this.#y.delete(e);
		for (let [e, t] of this.#i) n.has(t) && this.#i.delete(e);
		for (let [e, t] of this.#o) n.has(t) && this.#o.delete(e);
		this.#R(), this.#n.size || (this.runtime.cancelUpdate(this.#P), this.#N());
	}
}, rv = "\n@scope {\n:scope {\n--genome-spy-basic-spacing: 10px;\n--genome-spy-font-family:\nsystem-ui, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif,\n\"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\";\n\nfont-family: var(--genome-spy-font-family);\n\nposition: relative;\n\ndisplay: flex;\nflex-direction: column;\n}\n\n/* Public color properties remain unset so host overrides can inherit. */\n.gs-theme-colors {\nposition: absolute;\nwidth: 0;\nheight: 0;\noverflow: hidden;\nvisibility: hidden;\npointer-events: none;\n--_genome-spy-foreground: light-dark(black, #e5ebf1);\n--_genome-spy-stroke: light-dark(gray, #a0adba);\n--_genome-spy-grid: light-dark(lightgray, #3a4653);\n--_genome-spy-chromosome-tick: light-dark(#989898, #b0bdca);\n--_genome-spy-symbol-stroke: light-dark(#888, #c0cbd6);\n--_genome-spy-background: transparent;\n}\n\n.canvas-wrapper {\nposition: relative;\nflex-grow: 1;\noverflow: hidden;\n}\n\ncanvas {\ndisplay: block;\ntouch-action: none;\ntransform: scale(1, 1);\nopacity: 1;\n\n@media (prefers-reduced-motion: no-preference) {\ntransition:\ntransform 0.6s,\nopacity 0.6s;\n}\n\n&:focus,\n&:focus-visible {\noutline: none;\n}\n}\n\n.loading {\n> canvas {\ntransform: scale(0.95, 0.95);\nopacity: 0;\n}\n}\n\n.loading-indicators {\nposition: absolute;\ninset: 0;\n\nuser-select: none;\npointer-events: none;\n\ndiv {\nposition: absolute;\ndisplay: flex;\nalign-items: center;\njustify-content: center;\n\n> div {\nfont-size: 11px;\ntransition: opacity 0.2s;\nbackground: white;\npadding: 2px 5px;\ndisplay: flex;\nborder-radius: 3px;\ngap: 0.5em;\nopacity: 0;\n\n&.loading {\nopacity: 0.5;\n}\n\n&.error {\nopacity: 0.8;\ncolor: firebrick;\n}\n\n> * {\ndisplay: block;\n}\n\n> span {\nwhite-space: pre-line;\noverflow-wrap: anywhere;\n}\n\n.percentage {\ndisplay: inline-block;\ninline-size: 2ch;\ntext-align: end;\nwhite-space: nowrap;\nfont-variant-numeric: tabular-nums;\n}\n\nimg {\nwidth: 1.5em;\nheight: 1.5em;\n}\n}\n}\n}\n\n.gs-tooltip {\nposition: fixed;\ninset: auto;\nmargin: 0;\nborder: 0;\n\nmax-width: 450px;\noverflow: hidden;\n\n--background-color: light-dark(#f6f6f6, #252f3b);\nbackground: var(--background-color);\ncolor: var(--genome-spy-foreground, light-dark(black, #e5ebf1));\npadding: var(--genome-spy-basic-spacing);\n\n--font-size: 12px;\nfont-size: var(--font-size);\n\nbox-shadow: 0px 3px 15px 0px rgba(0, 0, 0, 0.21);\n\n&:not(.sticky) {\npointer-events: none;\n}\n\ntransition:\noutline-color 0.3s ease-in-out,\nbox-shadow 0.3s ease-in-out;\n\noutline: 0px solid transparent;\n&.sticky {\noutline: 2px solid currentColor;\nbox-shadow: 0px 3px 18px 0px rgba(0, 0, 0, 0.3);\n}\n\nz-index: 100;\n\n> :last-child {\nmargin-bottom: 0;\n}\n\n> .title {\npadding-bottom: calc(var(--genome-spy-basic-spacing) / 2);\nmargin-bottom: calc(var(--genome-spy-basic-spacing) / 2);\nborder-bottom: 1px dashed var(--background-color);\nborder-bottom: 1px dashed\ncolor-mix(in srgb, currentColor 25%, var(--background-color));\n}\n\n.summary {\nfont-size: 12px;\n}\n\ntable {\nwidth: auto;\nmax-width: none;\nmargin: 0;\nbackground: transparent;\nborder-collapse: collapse;\nfont-size: var(--font-size);\n\nth,\ntd {\nborder: 0;\nbackground: transparent;\ncolor: inherit;\npadding: 2px 0.4em;\nvertical-align: top;\nfont-size: var(--font-size);\n\n&:first-child {\npadding-left: 0;\n}\n}\n\nth {\ntext-align: left;\nfont-weight: bold;\n}\n}\n\n.color-legend {\ndisplay: inline-block;\nwidth: 0.8em;\nheight: 0.8em;\nmargin-left: 0.4em;\nbox-shadow: 0px 0px 3px 1px var(--background-color);\n}\n\n.color-legend-unmapped {\nbackground-color: transparent;\nborder: 1px solid currentColor;\nbox-sizing: border-box;\nbox-shadow: none;\n}\n\n.attributes {\n.hovered {\nbackground-color: light-dark(#e0e0e0, #3a4653);\n}\n}\n\n.autoscroll-container {\nmax-height: min(40em, 50vh);\noverflow-x: hidden;\noverflow-y: auto;\npadding-right: var(--genome-spy-basic-spacing);\nmargin-right: calc(-1 * var(--genome-spy-basic-spacing));\n}\n\n.na {\ncolor: light-dark(#aaa, #a0adba);\nfont-style: italic;\nfont-size: 80%;\n}\n}\n\n.gene-track-tooltip {\n.summary {\nfont-size: 90%;\n}\n}\n\n.gs-input-binding {\ndisplay: grid;\ngrid-template-columns: max-content max-content;\ncolumn-gap: 1em;\nrow-gap: 0.3em;\njustify-items: start;\n\n> select,\n> input:not([type=\"checkbox\"]) {\nwidth: 100%;\n}\n\ninput[type=\"range\"] + span {\ndisplay: inline-block;\nmargin-left: 0.3em;\nmin-width: 2.2em;\nfont-variant-numeric: tabular-nums;\n}\n\ninput[type=\"range\"],\ninput[type=\"radio\"] {\nvertical-align: text-bottom;\n}\n\n.radio-group {\ndisplay: flex;\nalign-items: center;\n}\n\n.description {\nmax-width: 26em;\ngrid-column: 1 / -1;\ncolor: #777;\nfont-size: 90%;\nmargin-top: -0.5em;\n}\n}\n\n.gs-input-bindings {\nflex-basis: content;\nfont-size: 14px;\npadding: var(--genome-spy-basic-spacing);\n}\n\n/* Body embeds must retain viewport bounds after failed startup cleanup. */\n:scope:is(body) > .message-box {\nposition: fixed;\n}\n\n.message-box {\ndisplay: flex;\nalign-items: center;\njustify-content: center;\nposition: absolute;\ntop: 0;\nheight: 100%;\nwidth: 100%;\n\n> div {\nborder: 1px solid red;\npadding: 10px;\nbackground: #fff0f0;\nwhite-space: pre-wrap;\noverflow-wrap: anywhere;\nmax-width: calc(100% - 40px);\nmax-height: calc(100% - 40px);\noverflow: auto;\n}\n}\n}\n", iv = "gs-suppress-tooltip", av = "gs-freeze-interaction", ov = "gs-tooltip", sv = class {
	#e = !1;
	#t = !0;
	#n = void 0;
	#r = 0;
	#i = void 0;
	#a = 0;
	#o;
	#s = !1;
	#c = [!0];
	constructor(e) {
		this.#o = document.createElement("div"), this.#o.className = ov, this.#o.setAttribute("popover", "manual"), e.appendChild(this.#o), this.clear();
	}
	set sticky(e) {
		!e && this.#e && this.clear(), this.#e = e, this.#o.classList.toggle("sticky", this.#e);
	}
	get sticky() {
		return this.#e;
	}
	set visible(e) {
		e != this.#t && (this.#o.style.display = e ? null : "none", this.#l(e), this.#t = e);
	}
	get visible() {
		return this.#t;
	}
	get enabled() {
		return Fn(this.#c) ?? !0;
	}
	containsEvent(e) {
		return e.composedPath().includes(this.#o);
	}
	pushEnabledState(e) {
		this.#c.push(e), e || (this.visible = !1);
	}
	popEnabledState() {
		this.#c.pop();
	}
	handleMouseMove(e) {
		if (this.#e) return;
		this.mouseCoords = [e.clientX, e.clientY];
		let t = performance.now();
		!this.visible && !this._isPenalty() && t - this.#a > 500 && (this.#r = t + 70), this.#i && lv(this.mouseCoords, this.#i) > 20 && (this.#r = t + 400), this.#i = this.mouseCoords, this.visible && this.updatePlacement(), this.#a = t;
	}
	updatePlacement() {
		let [e, t] = this.mouseCoords, n = e + 10;
		n > window.innerWidth - 10 - this.#o.offsetWidth && (n = e - 10 - this.#o.offsetWidth), this.#o.style.left = n + "px", this.#o.style.top = Math.min(t + 10, window.innerHeight - 10 - this.#o.offsetHeight) + "px";
	}
	setContent(e) {
		this.#e || (!e || !this.enabled || this._isPenalty() ? (this.visible &&= (ao("", this.#o), !1), this.#n = void 0) : (ao(e, this.#o), this.#o.querySelectorAll(".autoscroll-container").forEach(cv), this.visible = !0, this.updatePlacement()));
	}
	clear() {
		this.#n = void 0, this.setContent(void 0);
	}
	updateWithDatum(e, t, n = e) {
		if (n !== this.#n) {
			this.#n = n, t ||= (e) => Promise.resolve(q` ${JSON.stringify(e)} `);
			let r = n;
			t(e).then((e) => {
				this.#n === r && this.setContent(e);
			}).catch((e) => {
				if (e !== "debounced") throw e;
			});
		}
	}
	_isPenalty() {
		return this.#r && this.#r > performance.now();
	}
	#l(e) {
		e != this.#s && (e && this.#o.showPopover ? this.#o.showPopover() : !e && this.#o.hidePopover && this.#o.hidePopover(), this.#s = e);
	}
};
function cv(e) {
	e && queueMicrotask(() => {
		e.querySelector("tr.hovered")?.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	});
}
function lv(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) n += (e[r] - t[r]) ** 2;
	return Math.sqrt(n);
}
//#endregion
//#region ../core/src/genomeSpy/containerUi.js
function uv(e) {
	e.classList.add("genome-spy");
	let t = dv(e), n = pv("div", { class: "canvas-wrapper" });
	return e.appendChild(n), n.classList.add("loading"), {
		canvasWrapper: n,
		loadingIndicatorsElement: pv("div", { class: "loading-indicators" }),
		tooltip: new sv(e),
		styleElement: t
	};
}
function dv(e) {
	let t = document.createElement("style");
	return t.textContent = rv, e.appendChild(t), t;
}
function fv(e, t) {
	let n = document.createElement("div");
	n.className = "message-box";
	let r = document.createElement("div");
	return r.textContent = t, n.appendChild(r), e.appendChild(n), n;
}
function pv(e, t) {
	let n = document.createElement(e);
	for (let [e, r] of Object.entries(t)) [
		"innerHTML",
		"innerText",
		"className"
	].includes(e) && (n[e] = r), n.setAttribute(e, r);
	return n;
}
//#endregion
//#region ../core/src/config/defaultThemeColors.js
var mv = Object.freeze({
	foreground: "black",
	stroke: "gray",
	grid: "lightgray",
	chromosomeTick: "#989898",
	symbolStroke: "#888",
	background: null
});
function Z(e) {
	return { expr: `defaultThemeColors.${e} || ${JSON.stringify(mv[e])}` };
}
var hv = /* @__PURE__ */ new WeakSet();
function gv(e) {
	return hv.has(e);
}
function _v(e = []) {
	let t = e.find((e) => e.name === "defaultThemeColors");
	if (t) {
		if ("select" in t || "ruler" in t || "bind" in t || "transition" in t) throw Error("The \"defaultThemeColors\" parameter must declare a palette value or expression.");
		return "expr" in t || vv(t.value), e;
	}
	let n = {
		name: "defaultThemeColors",
		value: { ...mv }
	};
	return hv.add(n), [n, ...e];
}
function vv(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("The \"defaultThemeColors\" parameter must contain a palette object.");
	for (let t of Object.keys(mv)) {
		let n = e[t];
		if (n !== void 0 && (t !== "background" || n !== null) && typeof n != "string") throw Error("The \"defaultThemeColors\" palette requires a color for \"" + t + "\".");
	}
}
//#endregion
//#region ../core/src/genomeSpy/defaultThemeStyle.js
function yv(e, t) {
	if (!gv(t.paramRuntime.paramConfigs.get("defaultThemeColors"))) return;
	let n = e.appendChild(document.createElement("div"));
	n.className = "gs-theme-colors", n.setAttribute("aria-hidden", "true");
	let r = Object.keys(mv), i = getComputedStyle(n);
	function a() {
		let e = { ...mv };
		for (let t of r) {
			let r = t.replace(/[A-Z]/g, "-$&").toLowerCase();
			n.style.color = `var(--genome-spy-${r}, var(--_genome-spy-${r}))`;
			let a = i.color, o = Le(a);
			if (!o) throw Error(`Unsupported CSS color for defaultThemeColors.${t}: ${a}. Use named, hex, RGB, or HSL colors.`);
			e[t] = t === "background" && o.opacity === 0 ? null : o.formatRgb();
		}
		let a = t.paramRuntime.getValue("defaultThemeColors");
		r.some((t) => a[t] !== e[t]) && t.paramRuntime.setValue("defaultThemeColors", e);
	}
	function o() {
		try {
			a();
		} catch (e) {
			t.context.reportError(e);
		}
	}
	let s = matchMedia("(prefers-color-scheme: dark)");
	s.addEventListener("change", o);
	let c = new MutationObserver(o), l = e;
	for (; l;) l instanceof Element && c.observe(l, { attributes: !0 }), l = l.parentNode ?? (l instanceof ShadowRoot ? l.host : null);
	t.registerDisposer(() => {
		c.disconnect(), s.removeEventListener("change", o), n.remove();
	}), a();
}
//#endregion
//#region ../../node_modules/lit-html/directive.js
var bv = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, xv = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Sv = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, Cv = "important", wv = " !" + Cv, Tv = xv(class extends Sv {
	constructor(e) {
		if (super(e), e.type !== bv.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(wv);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? Cv : "") : n[e] = r;
			}
		}
		return Ua;
	}
}), Ev = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cstyle%3e.spinner_ajPY{transform-origin:center;animation:spinner_AtaB%20.75s%20infinite%20linear}@keyframes%20spinner_AtaB{100%25{transform:rotate(360deg)}}%3c/style%3e%3cpath%20d='M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z'%20opacity='.25'/%3e%3cpath%20d='M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z'%20class='spinner_ajPY'/%3e%3c/svg%3e", Dv = {
	left: "0px",
	top: "0px",
	width: "100%",
	height: "100%"
};
function Ov(e) {
	let t = 0, n, r, i = !1;
	for (let a of e) {
		if (a.status === "error") return {
			status: "error",
			detail: [a.message, Fc(a.errorLocation)].filter(Boolean).join("\n")
		};
		a.status === "loading" ? (r = a.activity, t ? n !== r?.phase && (n = void 0) : n = r?.phase, t++) : i = !0;
	}
	return t ? (t > 1 && (r = n === "index" || n === "processing" ? { phase: n } : void 0), {
		status: "loading",
		activity: r
	}) : i ? { status: "complete" } : void 0;
}
function kv({ status: e, activity: t, detail: n }) {
	if (e === "error") return "Loading\nfailed" + (n ? ": " + n : "");
	if (t?.phase === "index") return "Loading index...";
	if (t?.phase === "processing") return "Processing...";
	if (!t?.bytes) return "Loading...";
	let { received: r, total: i } = t.bytes;
	return Math.floor(r / i * 100);
}
var Av = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a = /* @__PURE__ */ new Set();
	#o;
	constructor(e, t, n) {
		this.#e = e, this.#t = t, this.#n = n, this.#r = t.observe(() => this.updateLayout()), this.updateLayout();
	}
	destroy() {
		this.#r(), clearTimeout(this.#i), this.#o?.finish();
	}
	updateLayout() {
		let e = this.#n(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = !1, a = (e, t, a) => {
			i ||= t.status !== "complete", t.activity?.phase === "processing" && r.add(e);
			let o = kv(t), s = JSON.stringify([
				a,
				t.status,
				o
			]);
			n.has(s) || n.set(s, this.#c(t.status, o, a));
		};
		if (e?.visit((e) => {
			if (!(e instanceof X) || !e.isVisible()) return;
			let n = Jl(e).map((e) => this.#t.getSource(e)).filter((e) => e !== void 0), r = e.coords;
			if (!r) {
				for (let e of n) t.add(e);
				return;
			}
			let i = Ov(n);
			i && a(e, i, {
				left: `${r.x}px`,
				top: `${r.y}px`,
				width: `${r.width}px`,
				height: `${r.height}px`
			});
		}), e && !i) {
			let n = Ov(t);
			n && n.status !== "complete" && a(e, n, Dv);
		}
		clearTimeout(this.#i), i ? this.#e.style.display = "block" : this.#i = setTimeout(() => {
			this.#e.style.display = "none";
		}, 3e3), ao(n.values(), this.#e), r.values().some((e) => !this.#a.has(e)) && this.#s(), this.#a = r;
	}
	#s() {
		let e = this.#e.ownerDocument, t = e.defaultView;
		if (!t || e.hidden || !this.#e.isConnected) return;
		if (this.#o) {
			this.#o.restart();
			return;
		}
		let { promise: n, resolve: r } = Promise.withResolvers(), i = 0, a = () => {
			e.hidden && o();
		}, o = () => {
			t.cancelAnimationFrame(i), clearTimeout(c), e.removeEventListener("visibilitychange", a), this.#o = void 0, r();
		}, s = () => {
			t.cancelAnimationFrame(i), i = t.requestAnimationFrame(() => {
				i = t.requestAnimationFrame(o);
			});
		}, c = setTimeout(o, 75);
		this.#o = {
			promise: n,
			restart: s,
			finish: o
		}, e.addEventListener("visibilitychange", a), s();
	}
	waitForProcessingPaint(e) {
		let t = this.#o?.promise;
		if (this.#a.size && !e?.aborted && t) return e ? new Promise((n) => {
			let r = () => {
				e.removeEventListener("abort", r), n();
			};
			e.addEventListener("abort", r, { once: !0 }), t.then(r);
		}) : t;
	}
	#c(e, t, n) {
		let r = typeof t == "number" ? q`Loading (<span class="percentage">${t}</span>%)` : t;
		return q`<div style=${Tv(n)}>
            <div class=${e}>
                ${e === "error" ? J : q`<img src=${Ev} alt="" />`}
                <span>${r}</span>
            </div>
        </div>`;
	}
}, jv = class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Set();
	#r = 0;
	setSource(e, t, n, r, i) {
		if (e.disposed) return;
		let a = this.#e.get(e);
		if (!a) {
			let n = e.view, r = n.getLayoutAncestors().at(-1);
			a = {
				sourceId: "source-" + this.#r++,
				viewId: Ki(r).getId(n),
				viewPath: n.getPathString(),
				...e.origin === void 0 ? {} : { origin: e.origin },
				status: t
			};
			let i = a.sourceId;
			e.registerDisposer(() => {
				this.#e.delete(e), this.#i({
					type: "remove",
					sourceId: i
				});
			});
		}
		a = {
			...a,
			status: t
		}, delete a.message, delete a.errorPhase, delete a.errorLocation, delete a.activity, t === "error" && Object.assign(a, {
			message: n,
			errorPhase: r,
			errorLocation: i
		}), this.#e.set(e, a), this.#i({
			type: "update",
			entry: a
		});
	}
	setSourceActivity(e, t) {
		let n = this.#e.get(e);
		if (n?.status !== "loading") return;
		let r = {
			...n,
			activity: t
		};
		this.#e.set(e, r), this.#i({
			type: "update",
			entry: r
		}, !0);
	}
	#i(e, t = !1) {
		for (let [n, r] of this.#t) if (!(t && r)) try {
			n(structuredClone(e));
		} catch (e) {
			queueMicrotask(() => reportError(e));
		}
		this.invalidateIndicators();
	}
	invalidateIndicators() {
		for (let e of this.#n) e();
	}
	getSnapshot() {
		return Array.from(this.#e.values(), (e) => structuredClone(e));
	}
	getSource(e) {
		return this.#e.get(e);
	}
	subscribe(e, { outcomesOnly: t = !1 } = {}) {
		return this.#t.set(e, t), () => {
			this.#t.delete(e);
		};
	}
	observe(e) {
		return this.#n.add(e), () => {
			this.#n.delete(e);
		};
	}
	clear() {
		this.#t.clear(), this.#n.clear(), this.#e.clear();
	}
};
//#endregion
//#region ../core/src/genomeSpy/viewHighlight.js
function Mv(e) {
	return (t) => {
		if (e.querySelector(".view-highlight")?.remove(), t) {
			if (!t.isVisible()) return;
			let n = t.coords;
			if (n) {
				let t = document.createElement("div");
				t.className = "view-highlight", t.style.position = "absolute", t.style.left = n.x + "px", t.style.top = n.y + "px", t.style.width = n.width + "px", t.style.height = n.height + "px", t.style.border = "1px solid green", t.style.backgroundColor = "rgba(0, 255, 0, 0.05)", t.style.pointerEvents = "none", e.appendChild(t);
			}
		}
	};
}
//#endregion
//#region ../core/src/genomeSpy/keyboardListenerManager.js
var Nv = class {
	#e;
	constructor() {
		this.#e = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		document.addEventListener(e, t);
		let n = this.#e.get(e);
		return n || (n = /* @__PURE__ */ new Set(), this.#e.set(e, n)), n.add(t), () => {
			document.removeEventListener(e, t), n.delete(t);
		};
	}
	removeAll() {
		for (let [e, t] of this.#e) {
			for (let n of t) document.removeEventListener(e, n);
			t.clear();
		}
		this.#e.clear();
	}
}, Pv = class {
	#e;
	constructor() {
		this.#e = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		let n = this.#e.get(e);
		n || (n = /* @__PURE__ */ new Set(), this.#e.set(e, n)), n.add(t);
	}
	remove(e, t) {
		this.#e.get(e)?.delete(t);
	}
	emit(e, t, n) {
		n ? this.#e.get(e)?.forEach((e) => {
			try {
				e(t);
			} catch (e) {
				n(e);
			}
		}) : this.#e.get(e)?.forEach((e) => e(t));
	}
	clear() {
		this.#e.clear();
	}
}, Fv = "gs-param-" + Math.random().toString(36).slice(2), Iv = 0;
function Lv(e) {
	let t = [];
	for (let n of e.paramConfigs.values()) {
		if (!ce(n)) continue;
		let r = n.bind;
		if (!r || !("input" in r)) continue;
		let i = n.name, a = (t) => {
			e.setValue(i, t);
		}, o = e.getTargetValue?.(i) ?? e.getValue(i), s = r.name ?? i, c = r.debounce ? ui(a, r.debounce, !1) : a, l = `${Fv}-${Iv++}`, u = r.description ? l + "-description" : J;
		if (r.input == "range") t.push(q`<label for=${l}>${s}</label>
                    <div>
                        <input
                            id=${l}
                            type="range"
                            aria-describedby=${u}
                            min=${r.min ?? 0}
                            max=${r.max ?? 100}
                            step=${r.step ?? zt(r.min, r.max, 100)}
                            .value=${o}
                            @input=${(e) => {
			c(e.target.valueAsNumber), e.target.nextElementSibling.textContent = e.target.valueAsNumber;
		}}
                        /><span>${o}</span>
                    </div>`);
		else if (r.input == "checkbox") t.push(q`<label for=${l}>${s}</label>
                    <input
                        id=${l}
                        type="checkbox"
                        aria-describedby=${u}
                        ?checked=${o}
                        @input=${(e) => c(e.target.checked)}
                    />`);
		else if (r.input == "radio") {
			let e = l + "-label";
			t.push(q`<span id=${e} class="label">${s}</span>
                    <div
                        class="radio-group"
                        role="radiogroup"
                        aria-labelledby=${e}
                        aria-describedby=${u}
                    >
                        ${r.options.map((e, t) => {
				let n = `${l}-option-${t}`;
				return q`<label for=${n}>
                                <input
                                    id=${n}
                                    type="radio"
                                    name=${l}
                                    value=${e}
                                    .checked=${o == e}
                                    @input=${(e) => c(e.target.value)}
                                />${r.labels?.[t] ?? e}</label
                            >`;
			})}
                    </div>`);
		} else if (r.input == "select") t.push(q`<label for=${l}>${s}</label>
                    <select
                        id=${l}
                        aria-describedby=${u}
                        @input=${(e) => c(e.target.value)}
                    >
                        ${r.options.map((e, t) => q`<option
                                    value=${e}
                                    ?selected=${o == e}
                                >
                                    ${r.labels?.[t] ?? e}
                                </option>`)}
                    </select> `);
		else if (r.input == "text" || r.input == "number" || r.input == "color") t.push(q`<label for=${l}>${s}</label>
                    <div>
                        <input
                            id=${l}
                            type=${r.input}
                            aria-describedby=${u}
                            placeholder=${r.placeholder ?? ""}
                            autocomplete=${r.autocomplete ?? "off"}
                            .value=${o}
                            @focus=${(e) => e.target.select()}
                            @input=${(e) => {
			c(r.input == "number" ? e.target.valueAsNumber : e.target.value);
		}}
                        />
                    </div>`);
		else throw Error("Unsupported input type: " + r.input);
		r.description && t.push(q`<div id=${u} class="description">
                    ${r.description}
                </div>`);
	}
	return t;
}
//#endregion
//#region ../core/src/genomeSpy/inputBindingManager.js
var Rv = class {
	#e;
	#t;
	#n;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.#n = void 0;
	}
	initialize(e) {
		let t = [];
		e.visit((e) => {
			let n = e.paramRuntime;
			t.push(...Lv(n));
		});
		let n = this.#t.inputBindingContainer;
		if (n && n != "none" && t.length) {
			if (this.#n = document.createElement("div"), this.#n.className = "gs-input-bindings", n == "default") this.#e.appendChild(this.#n);
			else if (n instanceof HTMLElement) n.appendChild(this.#n);
			else throw Error("Invalid inputBindingContainer");
			t.length && ao(q`<div class="gs-input-binding">${t}</div>`, this.#n);
		}
	}
	remove() {
		this.#n?.remove();
	}
};
//#endregion
//#region ../core/src/genomeSpy/scrollbarOscillationGuard.js
function zv(e) {
	let { documentElement: t, defaultView: n } = e.ownerDocument, r = e.querySelector("canvas"), i = n.innerWidth, a = n.innerHeight, o = 0, s, c;
	function l() {
		s = void 0, o = 0, c &&= (e.style.removeProperty("min-block-size"), n.removeEventListener("resize", u), void 0);
	}
	function u() {
		let { innerWidth: e, innerHeight: t } = n;
		(i !== e || a !== t) && (i = e, a = t, l());
	}
	return {
		update(a, d) {
			u();
			let f = parseFloat(r.style.width);
			if (!(Math.abs(f - a) <= .01)) return;
			if (c) {
				let e = a === c.width ? c : s;
				if (e.width === a && e.height === d) return;
				l();
			}
			let p = o;
			o = i - t.clientWidth, o === 0 && (s && p > 0 && s.height > d && Math.abs(s.width - a - p) < 1 ? (e.style.minBlockSize = `${s.height}px`, c = {
				width: a,
				height: d
			}, n.addEventListener("resize", u)) : s = {
				width: a,
				height: d
			});
		},
		finalize: l
	};
}
//#endregion
//#region ../core/src/utils/fetchUtils.js
var Bv = class extends Error {
	constructor(e, t) {
		super(t), this.kind = e;
	}
};
async function Vv(e, t = {}) {
	let n;
	try {
		n = await fetch(e, { signal: t.signal });
	} catch (e) {
		throw new Bv("network", String(e));
	}
	if (!n.ok) throw new Bv("http", String(n.status) + " " + n.statusText);
	try {
		return await n.json();
	} catch (e) {
		throw new Bv("json", String(e));
	}
}
//#endregion
//#region ../core/src/view/viewUtils.js
function Hv(e) {
	return Yn(e) && "field" in e && qn(e.field);
}
function Uv(e) {
	return Yn(e) && ("row" in e && Yn(e.row) || "column" in e && Yn(e.column));
}
function Wv(e) {
	let t = /* @__PURE__ */ new Set();
	e.visit((e) => {
		for (let n of Object.values(e.resolutions.scale)) {
			let e = n.name;
			if (e && t.has(e)) throw Error(`The same scale name "${e}" occurs in multiple scale resolutions!`);
			t.add(e);
		}
	});
}
function Gv(e) {
	for (let t of xt) {
		let n = e.getScaleResolution(t);
		n && !n.name && n.isZoomable() && (n.name = `${t}_at_root`);
	}
}
function Kv(e) {
	let t = [];
	return e.visit((e) => {
		if (e instanceof X) {
			let n = e.getEncoding(), r = (n, i) => {
				if (i && typeof i == "object" && !Array.isArray(i) && (Ie(i) && "type" in i ? t.push({
					view: e,
					channel: n,
					field: i.field,
					type: i.type
				}) : Ie(i) && n === "semanticScore" && t.push({
					view: e,
					channel: n,
					field: i.field,
					type: "quantitative"
				}), "condition" in i)) {
					let { condition: e } = i;
					if (Array.isArray(e)) for (let t of e) r(n, t);
					else r(n, e);
				}
			};
			for (let [e, t] of Object.entries(n)) r(e, t);
			return qr;
		}
	}), t;
}
async function qv(e, t, n) {
	let r = e.import;
	if (!("url" in r)) throw Error("Not an url import: " + JSON.stringify(r));
	let i = ci(t, r.url), a;
	try {
		a = await Vv(i);
	} catch (e) {
		throw Error(`Could not load imported view spec: ${i}. Reason: ${e.message}`, { cause: e });
	}
	if (n.isViewSpec(a)) return a.baseUrl = ci(oi(r.url), a.baseUrl), a;
	throw Error(`The imported spec "${i}" is not a view spec: ${JSON.stringify(e)}`);
}
function Jv(e) {
	let t = e.getSize(), n = e.getPadding(), r = (e, t) => e.grow > 0 ? void 0 : e.px + t;
	return {
		width: r(t.width, n.horizontalTotal),
		height: r(t.height, n.verticalTotal)
	};
}
//#endregion
//#region ../core/src/data/dataFlow.js
var Yv = class {
	#e;
	loadingStatusRegistry;
	constructor() {
		this.#e = /* @__PURE__ */ new Set(), this.loadingStatusRegistry = new jv();
	}
	get dataSources() {
		return [...this.#e];
	}
	addDataSource(e) {
		this.#e.add(e);
	}
	removeDataSource(e) {
		e.dispose(), this.#e.delete(e);
	}
	findNamedDataSource(e) {
		let t;
		for (let n of this.#e.values()) if (n instanceof z_ && e === n.identifier) {
			if (t && t !== n) throw Error(`Named data "${e}" is ambiguous across scoped datasets. Use the dataset owner's ViewHandle.datasets.set() method.`);
			t = n;
		}
		if (t) return { dataSource: t };
	}
	updateNamedDataBinding(e, t) {
		e.beginUpdate(), e.setData(t);
		for (let t of this.#e.values()) t instanceof z_ && t.binding === e && t.loadSynchronously();
	}
}, Xv = class {
	constructor(e) {
		this.genomes = /* @__PURE__ */ new Map(), this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map(), this.#n = /* @__PURE__ */ new Map(), this.#r = 0, this.#i = void 0, this.baseUrl = e;
	}
	#e;
	#t;
	#n;
	#r;
	#i;
	async initialize(e) {
		let { name: t, ...n } = e;
		this.configureGenomes(/* @__PURE__ */ new Map([[t, n]]), t), await this.ensureAssembly(t);
	}
	configureGenomes(e, t) {
		this.genomes.clear(), this.#t.clear(), this.#n.clear(), this.#r = 0, this.#e = new Map(e), this.#i = t;
	}
	getDefaultAssemblyName() {
		if (this.#i) return this.#i;
		if (this.#e.size === 1) return this.#e.keys().next().value;
		if (this.#e.size === 0 && this.genomes.size === 1) return this.genomes.keys().next().value;
	}
	async ensureAssemblies(e) {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) {
			if (!r) continue;
			let e = Zv(r);
			n.has(e) || (n.add(e), t.push(this.ensureAssembly(r)));
		}
		await Promise.all(t);
	}
	async ensureAssembly(e) {
		if (typeof e == "object") return this.#d(e);
		let t = this.genomes.get(e);
		if (t) return t;
		let n = this.#e.get(e);
		if (n) return this.#u(e, n);
		let r = this.#s(e);
		if (r) return r;
		throw this.#o(e);
	}
	getGenome(e) {
		if (e && typeof e == "object") return this.#f(e);
		if (typeof e == "string") {
			let t = this.genomes.get(e);
			if (t) return t;
			if (this.#e.has(e)) throw Error(`Genome ${e} has not been loaded yet. Call ensureAssembly("${e}") before accessing it.`);
			let n = this.#s(e);
			if (n) return n;
			throw this.#o(e);
		}
		let t = this.getDefaultAssemblyName();
		if (t) return this.getGenome(t);
		if (this.#e.size > 1) throw Error("Cannot pick a default genome! More than one have been configured!");
		if (this.genomes.size === 0 && this.#e.size) throw Error("Default genome is not loaded. Define root `assembly` or call ensureAssembly() first.");
		if (this.genomes.size > 1) throw Error("Cannot pick a default genome! More than one have been configured!");
		if (this.genomes.size === 0) throw Error("No genomes have been configured!");
		return this.genomes.values().next().value;
	}
	#a(e) {
		try {
			return new $m({ name: e });
		} catch {
			return;
		}
	}
	#o(e) {
		return /* @__PURE__ */ Error(`No genome with the name ${e} has been configured!`);
	}
	#s(e) {
		let t = this.#a(e);
		if (t) return this.genomes.set(e, t), t;
	}
	async #c(e, t) {
		let n = this.#t.get(e);
		if (!n) throw Error(`No pending genome load for ${e}.`);
		await n;
		let r = this.genomes.get(e);
		if (!r) throw Error(t);
		return r;
	}
	async #l(e, t) {
		let n = t.load(this.baseUrl);
		this.#t.set(e, n);
		try {
			await n;
		} catch (t) {
			throw this.genomes.delete(e), t;
		} finally {
			this.#t.delete(e);
		}
		return t;
	}
	async #u(e, t) {
		let n = this.genomes.get(e);
		if (n) return this.#t.has(e) ? this.#c(e, `Loading genome ${e} failed before it became available.`) : n;
		if (this.#t.has(e)) return this.#c(e, `Loading genome ${e} failed before it became available.`);
		let r = new $m({
			name: e,
			...t
		});
		return this.genomes.set(e, r), "url" in t ? this.#l(e, r) : r;
	}
	async #d(e) {
		this.#p(e);
		let t = this.#m(e), n = this.genomes.get(t);
		if (n) return this.#t.has(t) ? this.#c(t, `Loading inline assembly ${t} failed before it became available.`) : n;
		if (this.#t.has(t)) return this.#c(t, `Loading inline assembly ${t} failed before it became available.`);
		if ("contigs" in e) {
			let n = new $m({
				name: t,
				contigs: e.contigs
			});
			return this.genomes.set(t, n), n;
		}
		let r = new $m({
			name: t,
			url: e.url
		});
		return this.genomes.set(t, r), this.#l(t, r);
	}
	#f(e) {
		this.#p(e);
		let t = this.#m(e), n = this.genomes.get(t);
		if (n) {
			if (this.#t.has(t)) throw Error(`Inline URL assembly ${t} has not been loaded yet. Call ensureAssembly() before accessing it.`);
			return n;
		}
		if ("url" in e) throw Error("Inline URL assemblies must be loaded first. Call ensureAssembly() before accessing it.");
		let r = new $m({
			name: t,
			contigs: e.contigs
		});
		return this.genomes.set(t, r), r;
	}
	#p(e) {
		if ("contigs" in e == "url" in e) throw Error("Inline `scale.assembly` objects must define exactly one of `contigs` or `url`.");
	}
	#m(e) {
		let t = JSON.stringify(e), n = this.#n.get(t);
		if (n) return n;
		let r = `inline_assembly_${this.#r}`;
		for (this.#r += 1; this.genomes.has(r) || this.#e.has(r) || this.#t.has(r);) r = `inline_assembly_${this.#r}`, this.#r += 1;
		return this.#n.set(t, r), r;
	}
};
function Zv(e) {
	return typeof e == "string" ? `name:${e}` : `inline:${JSON.stringify(e)}`;
}
//#endregion
//#region ../core/src/tooltip/refseqGeneTooltipHandler.js
var Qv = /* @__PURE__ */ new Map(), $v = { Organism: "Homo sapiens" };
async function ey(e, t, n = {}) {
	let r = e.symbol, i = {
		...$v,
		GENE: r
	};
	for (let [e, t] of Object.entries(n)) typeof t == "string" && (i[e] = t);
	let a = Qv.get(r) ?? await ry(i);
	return a ? (Qv.set(r, a), q`
            <div class="title">
                <strong>${a.name}</strong>
                ${a.description}
            </div>
            <p class="summary">${a.summary}</p>
            <p class="source">Source: NCBI RefSeq Gene</p>
        `) : null;
}
async function ty(e) {
	let t = { mode: "cors" }, n = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi");
	n.search = new URLSearchParams({
		db: "gene",
		term: iy(e),
		sort: "relevance",
		retmax: "1",
		retmode: "json"
	}).toString();
	let r = (await fetch(n.toString(), t).then((e) => e.json())).esearchresult.idlist[0];
	if (r) {
		let e = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi");
		return e.search = new URLSearchParams({
			db: "gene",
			id: r,
			retmode: "json"
		}).toString(), (await fetch(e.toString(), t).then((e) => e.json())).result[r];
	}
	return null;
}
var ny = ui(ty, 500);
function ry(e) {
	return ny(e);
}
function iy(e) {
	return Object.entries(e).filter(([e, t]) => t && t.length > 0).map(([e, t]) => `("${t}"[${e}])`).join(" AND ");
}
//#endregion
//#region ../core/src/utils/formatObject.js
var ay = Rt(".4~r"), oy = Rt(".4~e");
function sy(e) {
	return e == null ? q` <span class="na">NA</span> ` : qn(e) ? e.substring(0, 30) : Number.isInteger(e) ? "" + e : Qn(e) ? Math.abs(e) > 10 ** 8 || Math.abs(e) < 10 ** -8 ? oy(e) : ay(e) : Gn(e) ? e ? "True" : "False" : nr(e) ? q`${e.map((t, n) => [sy(t), n < e.length - 1 ? ", " : J])}` : "?" + typeof e + " " + e;
}
//#endregion
//#region ../core/src/tooltip/flattenDatumRows.js
function cy(e) {
	let t = [];
	return ly(Object.entries(e), t), t;
}
function ly(e, t, n) {
	for (let [r, i] of e) r.startsWith("_") || (typeof i == "object" && i && !Array.isArray(i) ? ly(Object.entries(i), t, (n || "") + r + ".") : t.push({
		key: (n || "") + r,
		value: i
	}));
}
//#endregion
//#region ../core/src/tooltip/configuredTooltipRows.js
var uy = /* @__PURE__ */ new WeakMap();
function dy(e, t) {
	let n = t.encoding.tooltip;
	if (n === void 0) return;
	if (n === null) return [];
	let r = Array.isArray(n) ? n : [n];
	if (r.length === 0) throw Error("The tooltip channel array must not be empty.");
	return r.map((n) => fy(e, t, n));
}
function fy(e, t, n) {
	let r = py(t, n), i = r(e), a = "format" in n && n.format && typeof i == "number" && Number.isFinite(i) ? Rt(n.format)(i) : i;
	return {
		key: my(n),
		value: a,
		...r.sourceField ? { sourceField: r.sourceField } : {},
		...a === i ? {} : { formatted: !0 }
	};
}
function py(e, t) {
	let n = uy.get(e);
	n || (n = /* @__PURE__ */ new WeakMap(), uy.set(e, n));
	let r = n.get(t);
	if (r) return r;
	let i = tt("tooltip", t, e.unitView.paramRuntime);
	return "field" in t && (i.sourceField = t.field), n.set(t, i), i;
}
function my(e) {
	if ("title" in e && e.title !== void 0) return e.title === null ? "" : e.title;
	if ("field" in e) return e.field;
	if ("expr" in e) return e.expr;
	if ("datum" in e) return "datum";
	if ("value" in e) return "value";
	throw Error("Invalid tooltip channel definition: " + JSON.stringify(e));
}
//#endregion
//#region ../core/src/tooltip/tooltipContext.js
var hy = {
	x: "x2",
	y: "y2"
}, gy = /* @__PURE__ */ new Set([
	"auto",
	"locus",
	"interval",
	"endpoints",
	"disabled"
]), _y = /* @__PURE__ */ new WeakMap();
function vy(e, t, n, r) {
	let i = xy(t), a = Cy("x", e, t, i, Fy(n, "x")), o = Cy("y", e, t, i, Fy(n, "y")), s = a.rows.length > 0 && o.rows.length > 0, c = [...s ? Sy("x", a.rows) : a.rows, ...s ? Sy("y", o.rows) : o.rows], l = /* @__PURE__ */ new Set();
	for (let n of [a, o]) for (let r of n.usedLinearizedFields) {
		let n = i.get(r);
		n && !n.ambiguous && Iy(e, r, n, t) && (l.add(n.chrom), l.add(n.pos));
	}
	return {
		facetId: r?.slice(),
		tooltipRows: dy(e, t),
		hiddenRowKeys: [...l],
		genomicRows: c,
		flattenDatumRows: () => cy(e),
		formatGenomicLocus: (e, n) => My(t, e, n),
		formatGenomicInterval: (e, n) => Ny(t, e, n)
	};
}
function yy({ datum: e, mark: t, facetId: n, cellIndex: r }, i) {
	let a = r === void 0 ? void 0 : t.getCellTooltipData(e, r);
	return {
		datum: a?.datum ?? e,
		context: a ? by(a, t, i, n) : vy(e, t, i, n)
	};
}
function by({ datum: e, cell: t, axes: n, scaleAxis: r }, i, a, o) {
	let s = [], c = [];
	for (let { axis: e, start: t, end: o } of n) {
		let n = e === "x" ? "Column" : "Row", l = r(e);
		if (i.encoders[l]?.scale?.type === "index") {
			let r = i.encoding[e], a = r && "title" in r ? r.title : null;
			s.push({
				key: a || n,
				value: t
			});
			continue;
		}
		if (!Py(i, l)) continue;
		let u = Fy(a, e);
		if (u === "disabled") continue;
		let d = (e) => My(i, l, e);
		u === "endpoints" ? c.push({
			key: n + " start",
			value: d(t)
		}, {
			key: n + " end",
			value: d(o)
		}) : c.push({
			key: n,
			value: u === "locus" ? d(t) : Ny(i, l, [t, o])
		});
	}
	return {
		facetId: o?.slice(),
		rasterCell: t,
		tooltipRows: dy(e, i),
		genomicRows: c,
		flattenDatumRows: () => [...s, ...cy(e)],
		formatGenomicLocus: (e, t) => My(i, r(e), t),
		formatGenomicInterval: (e, t) => Ny(i, r(e), t)
	};
}
function xy(e) {
	let t = _y.get(e);
	if (t) return t;
	let n = Ay(e);
	return _y.set(e, n), n;
}
function Sy(e, t) {
	let n = e.toUpperCase() + " ";
	return t.map((e) => ({
		key: n + e.key,
		value: e.value
	}));
}
function Cy(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Set();
	if (i === "disabled") return {
		rows: [],
		usedLinearizedFields: a
	};
	let o = ky(n, e, t);
	if (!o) return {
		rows: [],
		usedLinearizedFields: a
	};
	o.field && a.add(o.field);
	let s = ky(n, hy[e], t);
	s?.field && a.add(s.field);
	let c = i === "auto" ? wy(o, s, r) : i;
	if (c === "endpoints" && s) {
		let [t, i] = Ey(o, s, r);
		return {
			rows: [{
				key: "Endpoint 1",
				value: My(n, e, t.value) ?? String(t.value)
			}, {
				key: "Endpoint 2",
				value: My(n, e, i.value) ?? String(i.value)
			}],
			usedLinearizedFields: a
		};
	}
	return c === "interval" && s ? {
		rows: [{
			key: "Interval",
			value: Ny(n, e, [o.value, s.value]) ?? o.value + " - " + s.value
		}],
		usedLinearizedFields: a
	} : {
		rows: [{
			key: "Coordinate",
			value: My(n, e, o.value) ?? String(o.value)
		}],
		usedLinearizedFields: a
	};
}
function wy(e, t, n) {
	if (!t || e.value === t.value) return "locus";
	let r = Ty(e.field, n), i = Ty(t.field, n);
	return r && i && r !== i ? "endpoints" : "interval";
}
function Ty(e, t) {
	let n = e ? t.get(e) : void 0;
	return n && !n.ambiguous ? n.groupId : void 0;
}
function Ey(e, t, n) {
	let r = Dy(e.field, n), i = Dy(t.field, n);
	return r === 2 && i !== 2 || i === 1 && r !== 1 || r === 2 && i === 1 ? [t, e] : [e, t];
}
function Dy(e, t) {
	let n = e ? t.get(e) : void 0, r = [
		n?.pos,
		n?.chrom,
		e
	], i;
	for (let e of r) {
		let t = Oy(e);
		if (t !== void 0) {
			if (i === void 0) i = t;
			else if (i !== t) return;
		}
	}
	return i;
}
function Oy(e) {
	if (!e) return;
	let t = e.toLowerCase(), n = t.match(/(?:^|[^0-9])(1|2)$/);
	if (n) return n[1] === "1" ? 1 : 2;
	let r = t.match(/(?:^|[_-])(first|second)(?:[_-]|$)/);
	if (r) return r[1] === "first" ? 1 : 2;
}
function ky(e, t, n) {
	let r = e.encoders?.[t];
	if (r?.scale?.type !== "locus") return;
	let i = le(r);
	if (!i) return;
	let a = +i(n);
	if (Number.isFinite(a)) return {
		value: a,
		field: i.fields?.length === 1 ? i.fields[0] : void 0
	};
}
function Ay(e) {
	let t = /* @__PURE__ */ new Map(), n = 0, r = e.unitView, i = r?.context?.columnarBinding?.linearizedCoordinates(r) ?? [];
	for (let e of i) {
		let r = mn(e.as), i = mn(e.pos), a = jy(e.offset, i.length), o = "g" + n++, s = e.channel === "y" ? "y" : "x";
		for (let n = 0; n < r.length; n++) {
			if (n >= i.length) continue;
			let c = t.get(r[n]);
			c ? c.ambiguous = !0 : t.set(r[n], {
				groupId: o,
				chrom: e.chrom,
				pos: i[n],
				offset: a[n],
				channel: s,
				ambiguous: !1
			});
		}
	}
	return t;
}
function jy(e, t) {
	let n = mn(e);
	return n.length === 0 ? Array(t).fill(0) : n.length === 1 ? Array(t).fill(n[0]) : n.length === t ? n : Array(t).fill(0);
}
function My(e, t, n) {
	return Py(e, t)?.formatLocus(n);
}
function Ny(e, t, n) {
	return Py(e, t)?.formatInterval(n);
}
function Py(e, t) {
	let n = e.encoders?.[t]?.scale;
	return n?.type === "locus" && "genome" in n ? n.genome() : void 0;
}
function Fy(e, t) {
	let n = e?.genomicCoordinates?.[t], r = typeof n == "string" ? n : n?.mode ?? "auto";
	if (!gy.has(r)) throw Error("Unknown genomic coordinate display mode: \"" + r + "\"");
	return r;
}
function Iy(e, t, n, r) {
	let i = Py(r, n.channel);
	if (!i) return !1;
	let a = e[n.chrom], o = e[n.pos], s = e[t];
	if (a === void 0 || o === void 0 || s === void 0) return !1;
	let c = +o, l = +s;
	if (!Number.isFinite(c) || !Number.isFinite(l)) return !1;
	let u;
	try {
		u = i.toContinuous(a, c - n.offset);
	} catch {
		return !1;
	}
	return Math.abs(u - l) < 1e-6;
}
//#endregion
//#region ../core/src/tooltip/dataTooltipHandler.js
async function Ly(e, t, n, r) {
	let i = (e) => In(e).join("."), a = (e) => e != null && !(typeof e == "number" && Number.isNaN(e)), o = (e, n, r) => {
		for (let [o, s] of Object.entries(t.encoders)) {
			let t = s ? le(s)?.fields : void 0;
			if (t && t.some((t) => t === e || i(t) === e)) switch (o) {
				case "color":
				case "fill":
				case "stroke": {
					let e = s(r);
					return e == null ? a(n) ? q`
                                <span
                                    class="color-legend color-legend-unmapped"
                                ></span>
                            ` : "" : q`
                                <span
                                    class="color-legend"
                                    style=${"background-color: " + String(e)}
                                ></span>
                            `;
				}
			}
		}
		return "";
	}, s = r ?? vy(e, t, n), c = s.tooltipRows ? s.tooltipRows : s.flattenDatumRows ? s.flattenDatumRows() : cy(e), l = s.genomicRows ?? [], u = new Set(s.hiddenRowKeys ?? []), d = c.filter((t) => !u.has(t.key) || o(t.sourceField ?? t.key, t.value, e)), f = [...l, ...d];
	if (!f.length) return;
	let p = t.encoding.sample?.field, m = p == null ? void 0 : i(p), h = q`
        <table class="attributes">
            ${f.map((t) => {
		let n = t.sourceField ?? t.key, r = m !== void 0 && typeof t.value == "string" && (t.sourceField ? i(t.sourceField) : t.key) === m, a = t.formatted || r ? t.value : sy(t.value), s = o(n, t.value, e);
		return q`
            <tr>
                <th>${t.key}</th>
                <td>${a} ${s}</td>
            </tr>
        `;
	})}
        </table>
    `, g = t.unitView.getTitleText();
	return q`${g ? q`
              <div class="title">
                  <strong>${g}</strong>
              </div>
          ` : ""}${h}`;
}
//#endregion
//#region ../core/src/genome/assemblyPreflight.js
function Ry(e) {
	let t = [], n = !1, r = By(e);
	for (let e of r) {
		let r = e.getAssemblyRequirement();
		r.assembly && t.push(r.assembly), r.needsDefaultAssembly && (n = !0);
	}
	return {
		assemblies: t,
		needsDefaultAssembly: n
	};
}
async function zy(e, t) {
	let { assemblies: n, needsDefaultAssembly: r } = Ry(e);
	if (r) {
		let e = t.getDefaultAssemblyName();
		if (!e) throw Error("No default assembly has been configured. Set root `assembly`, define exactly one entry in root `genomes`, or set `scale.assembly` on each locus scale.");
		n.push(e);
	}
	await t.ensureAssemblies(n);
}
function By(e) {
	let t = /* @__PURE__ */ new Set(), n = ["x", "y"], r = (e) => {
		for (let r of n) {
			let n = e.getScaleResolution(r);
			n && t.add(n);
		}
	};
	return r(e), Ir(e, r), t;
}
//#endregion
//#region ../core/src/scales/viewLevelScaleProps.js
function Vy(e) {
	let t = [];
	for (let n of e.getDescendants()) {
		let e = n.spec.scales;
		if (e) for (let [r, i] of Object.entries(e)) t.push(Wy(n, r, i));
	}
	return t;
}
function Hy(e) {
	for (let t of Vy(e)) {
		let { view: e, channel: n, props: r } = t;
		if (t.resolution ??= Wy(e, n, r).resolution, !t.resolution && !e.resolutions.scale[n] && r.type && r.type !== "null") {
			let t = new Ug(n, e);
			t.type = r.type === "locus" || r.type === "index" ? r.type : P(r.type) ? "nominal" : "quantitative", e.resolutions.scale[n] = t;
		}
	}
	let t = Vy(e);
	for (let { resolution: e, view: n, props: r } of t) {
		let t = e?.getViewLevelScaleProps();
		e && (t?.view !== n || t.props !== r) && e.attachViewLevelScaleProps(n, r);
	}
	return t;
}
function Uy(e) {
	let t = new Set(e.getDescendants());
	for (let n of e.getDataAncestors().slice(1)) for (let e of Object.values(n.resolutions.scale)) {
		let n = e.getViewLevelScaleProps()?.view;
		t.has(n) && e.clearViewLevelScaleProps(n);
	}
}
function Wy(e, t, n) {
	let r = Gy(e, t);
	if (r.size > 1) throw Error(`View-level scales.${t} maps to multiple scale resolutions. Move scales.${t} closer to the intended subtree or configure scale resolution explicitly.`);
	return {
		view: e,
		channel: t,
		props: n,
		resolution: r.values().next().value
	};
}
function Gy(e, t) {
	let n = /* @__PURE__ */ new Set(), r = e.resolutions.scale[t];
	return r && !r.direct && n.add(r), jr(e, (r) => {
		if (r !== e && (r.isResolutionBoundary(t) || r.getConfiguredOrDefaultResolution(t, "scale") === "excluded")) return qr;
		let i = r.getScaleResolution(t);
		i && !i.direct && n.add(i);
	}), n;
}
//#endregion
//#region ../core/src/scales/viewLevelGuideProps.js
var Ky = {
	declarationKey: "axes",
	resolutionType: "axis",
	getResolution: (e, t) => e.getAxisResolution(t),
	getAllResolutions: (e) => Object.values(e.resolutions.axis),
	attach: (e, t, n) => e.attachViewLevelAxisProps(t, n),
	getAttachedProps: (e) => e.getViewLevelAxisProps(),
	clear: (e, t) => e.clearViewLevelAxisProps(t)
}, qy = {
	declarationKey: "legends",
	resolutionType: "legend",
	getResolution: (e, t) => e.getLegendResolution(t),
	getAllResolutions: (e) => Object.values(e.resolutions.legend),
	attach: (e, t, n) => e.attachViewLevelLegendProps(t, n),
	getAttachedProps: (e) => e.getViewLevelLegendProps(),
	clear: (e, t) => e.clearViewLevelLegendProps(t)
};
function Jy(e) {
	return jr(e, (e) => {
		for (let t of Object.keys(e.spec.axes ?? {})) {
			let n = e.getScaleResolution(t);
			n && !n.direct && b_(h_(e, "axis", t), t, n);
		}
	}), Zy(e, Ky);
}
function Yy(e) {
	return Zy(e, qy);
}
function Xy(e) {
	tb(e, Ky), tb(e, qy);
}
function Zy(e, t) {
	tb(e, t);
	let n = Qy(e, t);
	for (let e of n) e.resolution && t.attach(e.resolution, e.view, e.props);
	return n;
}
function Qy(e, t) {
	let n = [];
	for (let r of e.getDescendants()) {
		let e = r.spec[t.declarationKey];
		if (e) for (let [i, a] of Object.entries(e)) n.push($y(r, t, i, a));
	}
	return n;
}
function $y(e, t, n, r) {
	let i = eb(e, t, n);
	if (i.size > 1) throw Error(`View-level ${t.declarationKey}.${n} maps to multiple ${t.resolutionType} resolutions. Move ${t.declarationKey}.${n} closer to the intended subtree or configure ${t.resolutionType} resolution explicitly.`);
	return {
		view: e,
		channel: n,
		props: r,
		resolution: i.values().next().value
	};
}
function eb(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	return jr(e, (i) => {
		if (i !== e && (i.isResolutionBoundary(n) || i.getConfiguredOrDefaultResolution(n, t.resolutionType) === "excluded")) return qr;
		let a = t.getResolution(i, n);
		a && !i.getScaleResolution(n)?.direct && r.add(a);
	}), r;
}
function tb(e, t) {
	let n = new Set(e.getDescendants()), r = nb(e, t);
	for (let e of r) {
		let r = t.getAttachedProps(e);
		r && n.has(r.view) && t.clear(e, r.view);
	}
}
function nb(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.getDescendants()) for (let e of t.getAllResolutions(r)) n.add(e);
	return n;
}
//#endregion
//#region ../core/src/genomeSpy/viewHierarchyConfig.js
function rb(e) {
	Tr(e), Wv(e), Gv(e);
}
function ib(e) {
	ab(e.getDescendants());
}
function ab(e) {
	e = Array.from(e);
	for (let t of e) for (let e of Object.values(t.resolutions.scale)) e.initializeScale();
	for (let t of e) t.configurePostScaleParams(), t.configureViewOpacity(), t.finalizeParamRuntimeInitialization();
}
//#endregion
//#region ../core/src/view/containerMutationHelper.js
var ob = class {
	constructor(e, t) {
		this.container = e, this.options = t;
	}
	async addChildSpec(e, t) {
		let { specs: n } = this.options, r = t ?? n.length, i = this.container.getNextAutoName(this.options.namePrefix), a = !1, o = !1, s = this.options.specValidator ? k(e) : e;
		Tt(s) || this.options.specValidator?.(s);
		let c = new Map(this.container.getDataAncestors().flatMap((e) => Object.values(e.resolutions.scale)).filter((e) => e.isScaleInitialized()).map((e) => [e, []])), l = await this.container.context.createOrImportView(s, this.container, this.container, i, this.options.specValidator, {
			...this.options.createViewOptions,
			deferredScaleRegistrations: c
		});
		try {
			Tr(l);
			for (let { view: e, resolution: t } of Vy(l)) c.has(t) && t.validateInsertedViewLevelScaleProps(e);
			Ug.registerInBatch(c, !0), n.splice(r, 0, e), a = !0;
			let t = this.options.insertView(l, r);
			o = !0, Hy(this.container), Jy(this.container), Yy(this.container), await zy(l, this.container.context.genomeStore);
			let i = await this.options.syncMutationGuideViews?.(t);
			await this.initializeMutationViews(i, l);
		} catch (e) {
			if (o) await this.#e(r, e);
			else {
				a && n.splice(r, 1);
				let e = this.container.context.dataFlow.dataSources;
				l.disposeSubtree(), await sb(e);
			}
			throw e;
		}
		return this.container.invalidateSizeCache(), this.container.context.requestLayoutReflow(), l;
	}
	async #e(e, t) {
		try {
			await this.removeChildAt(e, { requestLayout: !1 });
		} catch (e) {
			t.rollbackError = e;
		}
	}
	async removeChildAt(e, t = {}) {
		let n = this.container.children[e];
		if (!n) throw Error("Child index out of range!");
		n.assertCanDisposeSubtree();
		let r = this.container.context.dataFlow.dataSources;
		try {
			Uy(n), Xy(this.container), this.options.removeView(e), this.options.specs.splice(e, 1), Hy(this.container), Jy(this.container), Yy(this.container);
			let r = await this.options.syncMutationGuideViews?.();
			await this.initializeMutationViews(r), t.requestLayout !== !1 && (this.container.invalidateSizeCache(), this.container.context.requestLayoutReflow());
		} finally {
			await sb(r);
		}
	}
	initializeMutationViews(e, t) {
		let { container: n } = this;
		if (!t && n.getDataInitializationState() === "none") return;
		let r = n.getLayoutAncestors().findLast((t) => e?.has(t)) ?? n, i = new Set(t?.getDescendants()), a = (e) => {
			e.getDataInitializationState() === "none" && i.add(e);
		};
		return r.visit((e) => {
			if (u(e) && e.getDataInitializationState() === "none") return e.visit(a), qr;
		}), ab(i), X_(r, i);
	}
};
async function sb(e) {
	let t = (await Promise.allSettled(e.filter((e) => e.disposed && e instanceof sl).map((e) => e.whenDisposed()))).find((e) => e.status === "rejected");
	if (t?.status === "rejected") throw t.reason;
}
//#endregion
//#region ../core/src/view/layerView.js
var cb = class extends Ji {
	#e = [];
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, i, a), this.needsAxes = {
			x: !0,
			y: !0
		};
	}
	async initializeChildren() {
		await this.createChildViews(this.spec.layer.map((e) => this.context.createOrImportView(e, this, this, this.getNextAutoName("layer"), (e) => {
			if (!ze(e)) throw new Ze("LayerView accepts only unit, layer, or multiscale specs as children!", this);
		}, {
			inheritEncoding: !0,
			layoutSizeParams: "inherit"
		})), (e) => {
			this.#e = e;
		});
	}
	async addChildSpec(e, t) {
		return this.#t().addChildSpec(e, t);
	}
	async removeChildAt(e) {
		await this.#t().removeChildAt(e);
	}
	moveChildAt(e, t) {
		vn(this.spec.layer, e, t), vn(this.#e, e, t), this.context.requestLayoutReflow();
	}
	#t() {
		return new ob(this, {
			specs: this.spec.layer,
			insertView: (e, t) => {
				e.layoutParent ??= this, this.#e.splice(t, 0, e);
			},
			removeView: (e) => {
				let t = this.#e[e];
				if (!t) throw Error("Child index out of range!");
				t.disposeSubtree(), this.#e.splice(e, 1);
			},
			namePrefix: "layer",
			createViewOptions: {
				inheritEncoding: !0,
				layoutSizeParams: "inherit"
			}
		});
	}
	get children() {
		return this.#e.slice();
	}
	#n() {
		return this.#e.filter((e) => e.isConfiguredVisible()).sort((e, t) => e.getZindex() - t.getZindex());
	}
	[Symbol.iterator]() {
		return this.#e.values();
	}
	arrange(e, t, n = {}) {
		if (this.isConfiguredVisible()) {
			super.arrange(e, t, n), e.pushView(this, t);
			for (let r of this.#n()) r.arrange(e, t, n);
			e.popView(this);
		}
	}
	propagateInteraction(e) {
		if (!this.isConfiguredVisible() || (this.handleInteraction(e, !0), e.stopped)) return;
		let t = this.#n();
		for (let n = t.length - 1; n >= 0; n--) if (t[n].propagateInteraction(e), e.stopped) return;
		this.handleInteraction(e, !1);
	}
}, lb = class {
	#e;
	constructor(e, t = Infinity) {
		this.n = typeof e == "number" ? e : e.length, this.maxCols = t, this.#e = typeof e == "number" ? void 0 : e;
	}
	get nRows() {
		return this.#e ? Math.max(-1, ...this.#e.map(([, e]) => e)) + 1 : this.maxCols === Infinity ? 1 : Math.ceil(this.n / this.maxCols);
	}
	get nCols() {
		return this.#e ? Math.max(-1, ...this.#e.map(([e]) => e)) + 1 : Math.min(this.n, this.maxCols);
	}
	get rowIndices() {
		return this.#t(1, this.nRows);
	}
	get colIndices() {
		return this.#t(0, this.nCols);
	}
	#t(e, t) {
		let n = [];
		if (this.#e) {
			for (let e = 0; e < t; e++) n.push([]);
			for (let t = 0; t < this.n; t++) n[this.#e[t][e]].push(t);
		} else {
			let r = this.nCols, i = e === 0 ? r : 1;
			for (let a = 0; a < t; a++) {
				let t = e === 0 ? a : a * r, o = e === 0 ? this.n : Math.min(this.n, t + r), s = [];
				for (let e = t; e < o; e += i) s.push(e);
				n.push(s);
			}
		}
		return n;
	}
	getCellIndex(e, t) {
		let n = this.#e ? this.#e.findIndex(([n, r]) => n === e && r === t) : t * this.nCols + e;
		return e < this.nCols && n >= 0 && n < this.n ? n : void 0;
	}
	getCellCoords(e) {
		if (!(e < 0 || e >= this.n)) return this.#e ? this.#e[e] : [e % this.nCols, Math.floor(e / this.nCols)];
	}
}, ub = {
	x: "axisX",
	y: "axisY"
}, db = {
	top: "axisTop",
	bottom: "axisBottom",
	left: "axisLeft",
	right: "axisRight"
}, fb = {
	nominal: "axisNominal",
	ordinal: "axisOrdinal",
	quantitative: "axisQuantitative",
	index: "axisIndex",
	locus: "axisLocus"
};
function pb(e, { channel: t, orient: n, type: r, style: i }) {
	let a = Jg();
	for (let [o, s] of e.entries()) {
		let c = ub[t], l = n ? db[n] : void 0, u = r ? fb[r] : void 0, d = e.slice(0, o + 1), f = [
			s.axis,
			c ? s[c] : void 0,
			l ? s[l] : void 0,
			u ? s[u] : void 0
		];
		for (let e of f) a.appendConfig(d, e);
		a.appendStyle(d, i);
	}
	return a.merge();
}
//#endregion
//#region ../core/src/view/axisView.js
var mb = "chromosome_ticks_and_labels", hb = "labels_main", gb = "ticks_and_labels", _b = "axisExtent", vb = "domainGapsEnabled", yb = "labelWidth", bb = "labelVisible", xb = "labelOffset", Sb = "chromLabelWidth", Cb = 4, wb = 5, Tb = 10, Eb = 2;
function Db(e) {
	return e == "x" ? "y" : "x";
}
var Ob = {
	x: ["bottom", "top"],
	y: ["left", "right"]
}, kb = {
	bottom: "x",
	top: "x",
	left: "y",
	right: "y"
};
function Ab(e) {
	return kb[e];
}
function jb(e) {
	switch (e) {
		case "left": return "right";
		case "right": return "left";
		case "top": return "bottom";
		case "bottom": return "top";
		default: throw Error("Invalid axis orient: " + e);
	}
}
function Mb(e) {
	let t = e.placement === "inside" ? jb(e.orient) : e.orient;
	return {
		tickSide: t,
		anchor: +(t == "bottom" || t == "left"),
		offsetDirection: t == "bottom" || t == "right" ? 1 : -1
	};
}
function Nb(e) {
	return !e || e.axisProps.placement === "inside" ? 0 : Math.max(e.getPerpendicularSize() + (e.axisProps.offset ?? 0), 0);
}
var Pb = class extends cb {
	#e;
	#t;
	#n;
	#r;
	#i = !1;
	#a = !1;
	constructor(e, t, n, r, i, a) {
		let o = Ab(e.orient), s = i.getScaleResolution(o), c = s.isZoomable(), u = s.hasConfiguredZoomExtent(), d = pb(i.getConfigScopes(), {
			channel: o,
			orient: e.orient,
			type: t,
			style: e.style
		}), f = Mn(i.getConfigScopes(), "text", void 0), p = {
			...d,
			...e
		}, m = t == "locus", h = {
			...Hb(t, p),
			...p,
			...m ? Vb(p) : {}
		};
		if (h.labelSqueeze && s.getResolvedScaleType() !== "band") throw Error("Axis labelSqueeze requires a band scale.");
		let g = m ? Jb(h, t, f, c, u) : qb(h, t, c, u, a?.labelClipPolicy ?? "pixel", f), _ = h.domain && s.hasGroupingGaps();
		if (_) {
			let e = ["band", "point"].includes(s.getResolvedScaleType()), n = g.layer[0];
			g.layer[0] = {
				name: "domain",
				layer: [{
					...n,
					name: "continuous",
					transform: [{
						type: "filter",
						expr: "!domainGapsEnabled"
					}]
				}, {
					...n,
					name: "groups",
					data: { lazy: {
						type: "scaleGroups",
						channels: [o]
					} },
					transform: [{
						type: "filter",
						expr: vb
					}],
					mark: {
						...n.mark,
						clamp: o
					},
					encoding: {
						[o]: {
							field: o + "Start",
							type: t,
							band: 0,
							...e ? {} : { [wn]: o + "2" }
						},
						[o + "2"]: {
							field: o + "End",
							band: +!!e,
							...e ? {} : { [wn]: o }
						}
					}
				}]
			};
		}
		if (super(g, n, r, i, `axis_${e.orient}`, a), this.labelClipPolicy = a?.labelClipPolicy ?? "pixel", this.axisProps = h, this.#e = Ib(h), this.#t = this.paramRuntime.allocateSetter(_b, this.#e), _) {
			let e = this.paramRuntime.allocateSetter(vb, !1);
			this.#n = () => {
				let t = s.getMappingRef();
				e(l(t.get())), this.registerDisposer(this.paramRuntime.effect([t], () => e(l(t.get()))));
			};
		}
		Vr(this, { skipSubtree: !0 }), Pr(this, { skipSubtree: !0 });
	}
	configurePostScaleParams() {
		super.configurePostScaleParams(), this.#n?.(), this.#n = void 0;
	}
	async initializeChildren() {
		await super.initializeChildren();
		let e = this.getDescendants().find((e) => e instanceof X && e.name === hb);
		e instanceof X && (this.#r = e), this.axisProps.labels && this.#r && this.registerDisposer(this._addBroadcastHandler("subtreeDataReady", () => this.#s()));
	}
	getSize() {
		let e = { px: this.getPerpendicularSize() }, t = { grow: 1 };
		return kb[this.axisProps.orient] == "x" ? new Br(t, e) : new Br(e, t);
	}
	getPerpendicularSize() {
		return this.#e;
	}
	isPickingSupported() {
		return !1;
	}
	#o() {
		this.#a || (this.#a = !0, queueMicrotask(() => {
			this.#a = !1, this.#c();
		}));
	}
	#s() {
		if (this.#i) return;
		let e = this.#r?.getDataReadout();
		e && (this.#i = !0, this.registerDisposer(e.observe(() => this.#o())), e.completed && this.#o());
	}
	#c() {
		let e = Ab(this.axisProps.orient), t = this.dataParent.getScaleResolution(e);
		if (t && !Fb(t.getScale())) return;
		let n = Bb(this.axisProps, this.#r);
		if (n === void 0) return;
		let r = Ib(this.axisProps, n);
		r >= this.#e + Eb && (this.#e = r, this.#t(r), this.invalidateSizeCache(), this.context.requestLayoutReflow());
	}
};
function Fb(e) {
	let t = e.domain();
	return N(e.type) ? t.length >= 2 && t.every((e) => Number.isFinite(Number(e))) && t.some((e) => Number(e) !== Number(t[0])) : t.length > 0;
}
function Ib(e, t) {
	let n = Lb(e);
	return e.labels && (n += t ?? Rb(e)), zb(e, n);
}
function Lb(e) {
	let t = e.ticks && e.tickSize || 0;
	return e.labels && (t += e.labelPadding), e.title && (t += e.titlePadding + e.titleFontSize), t;
}
function Rb(e) {
	return Ab(e.orient) == "x" ? e.labelFontSize : Tb;
}
function zb(e, t) {
	return Math.min(e.maxExtent || Infinity, Math.max(e.minExtent || 0, t));
}
function Bb(e, t) {
	let n = t?.getDataReadout();
	if (!n?.completed) return;
	let r = 0;
	n.visitData((e) => {
		r = Math.max(r, Number(e[yb]) || 0);
	});
	let i = t.mark, a = i.fontMeasurement.getHeight(Number(i.properties.size)), o = Qp({
		width: r,
		height: a
	}, e.labelAngle, Ab(e.orient) == "x" ? "vertical" : "horizontal");
	return Math.ceil(o);
}
function Vb(e) {
	switch (Mb(e).tickSide) {
		case "bottom":
		case "top": return {};
		case "left": return {
			labelAngle: -90,
			labelAlign: "center",
			labelPadding: 6
		};
		case "right": return {
			labelAngle: 90,
			labelAlign: "center",
			labelPadding: 6
		};
		default: throw Error("Invalid axis orient: " + e.orient);
	}
}
function Hb(e, t) {
	let n = Mb(t).tickSide, r = e == "nominal" || e == "ordinal", i = "center", a = "middle", o = t.labelAngle ?? ((n == "top" || n == "bottom") && r ? -90 : 0);
	switch (n) {
		case "left":
			i = "right";
			break;
		case "right":
			i = "left";
			break;
		case "top":
		case "bottom": Math.abs(o) > 30 ? (i = o > 0 == (n == "bottom") ? "left" : "right", a = "middle") : a = n == "top" ? "alphabetic" : "top";
	}
	return {
		labelAlign: i,
		labelAngle: o,
		labelBaseline: a
	};
}
function Ub(e, t) {
	let n = t.labelAngle % 90 == 0, r = t.labelOverlap;
	if (r === void 0) return Kb(e) && n ? "auto" : !1;
	if (r === !1) return !1;
	if (n) return r === !0 ? "parity" : r;
	throw Error("Axis label overlap removal requires an axis-aligned label angle.");
}
function Wb(e, t, n) {
	let r = t.labelAngle % 90 == 0, i = t.labelFlush;
	if (i === void 0) return Ab(t.orient) == "x" && Kb(e) && !n && r ? 1 : !1;
	if (i === !1) return !1;
	if (!Kb(e)) throw Error("Axis label flushing requires a quantitative, index, or locus axis.");
	if (r) return i === !0 ? 1 : i;
	throw Error("Axis label flushing requires an axis-aligned label angle.");
}
function Gb(e, t, n, r) {
	return t.labelFlush !== !1 && Ab(t.orient) == "x" && Kb(e) && t.labelAngle % 90 == 0 && n && r;
}
function Kb(e) {
	switch (e) {
		case "quantitative":
		case "index":
		case "locus": return !0;
		case "nominal":
		case "ordinal": return !1;
		default: throw Error("Invalid axis field type: " + e);
	}
}
function qb(e, t, n, r, i = "pixel", a = {}, o) {
	let s = e, c = Yb(s.labelFont, s.labelFontStyle, s.labelFontWeight, s.labelFontSize, a), l = !s.labelSqueeze && Ub(t, s), u = Wb(t, s, n), d = Gb(t, s, n, r), f = !!o || !!l || u !== !1 || d, p = Ab(s.orient), m = Db(p), { anchor: h, offsetDirection: g, tickSide: _ } = Mb(s), v = () => ({
		field: "value",
		type: t
	}), y = () => {
		let e = {
			fontSize: c.size,
			font: c.font,
			fontStyle: c.fontStyle,
			fontWeight: c.fontWeight
		}, t = [];
		if ((s.labelLimit ?? 0) > 0 && t.push({
			type: "truncateText",
			field: "label",
			limit: s.labelLimit,
			...e
		}), t.push({
			type: "measureText",
			field: "label",
			as: yb,
			...e
		}), o) {
			let e = o.textStyle;
			t.push({
				type: "measureText",
				field: "chromLabel",
				as: Sb,
				fontSize: e.size,
				font: e.font,
				fontStyle: e.fontStyle,
				fontWeight: e.fontWeight
			});
		}
		return f && t.push({
			type: "axisLabelLayout",
			channel: p,
			labelWidth: yb,
			labelFontSize: c.size,
			labelAngle: s.labelAngle,
			labelAlign: s.labelAlign,
			labelBaseline: s.labelBaseline,
			labelFlush: u,
			labelFlushZoomExtent: d,
			labelFlushOffset: s.labelFlushOffset ?? 0,
			labelOffset: xb,
			labelOverlap: l,
			labelSeparation: s.labelSeparation ?? 2,
			labelVisible: bb,
			...o ? {
				chromLabelWidth: Sb,
				chromLabelAlign: o.align,
				chromLabelPadding: o.padding,
				chromLabelSpacing: wb
			} : {}
		}), t;
	}, b = {
		resolve: { scale: { [p]: "forced" } },
		domainInert: !0,
		data: { lazy: {
			type: "axisTicks",
			channel: p,
			axis: e
		} },
		layer: []
	};
	if (s.domain && b.layer.push({
		name: "domain",
		data: { values: [{}] },
		mark: {
			type: "rule",
			clip: !1,
			strokeDash: s.domainDash,
			strokeCap: s.domainCap,
			color: s.domainColor,
			[m]: h,
			size: s.domainWidth
		}
	}), s.ticks || s.labels) {
		let e = {
			name: gb,
			transform: s.labels ? y() : void 0,
			encoding: { [p]: v() },
			layer: []
		};
		s.ticks && e.layer.push({
			name: "ticks",
			mark: {
				type: "rule",
				clip: !1,
				clamp: p,
				strokeDash: s.tickDash,
				strokeCap: s.tickCap,
				color: s.tickColor,
				size: s.tickWidth
			},
			encoding: {
				[m]: { value: h },
				[m + "2"]: { value: { expr: `${h} - ${s.tickSize} / ${_b} * ${h ? 1 : -1}` } }
			}
		}), s.labels && e.layer.push({
			name: hb,
			transform: f ? [{
				type: "filter",
				expr: `datum.${bb}`
			}] : void 0,
			mark: {
				type: "text",
				clip: i === "anchor" && "never",
				cullByVisibleRange: i === "anchor" ? p : void 0,
				...s.labelSqueeze ? {
					squeeze: !0,
					flushX: !1,
					flushY: !1
				} : {},
				align: s.labelAlign,
				angle: s.labelAngle,
				baseline: s.labelBaseline,
				font: c.font,
				fontStyle: c.fontStyle,
				fontWeight: c.fontWeight,
				[m + "Offset"]: (s.tickSize + s.labelPadding) * g,
				[m]: h,
				size: c.size,
				color: s.labelColor
			},
			encoding: {
				[p]: {
					...v(),
					...s.labelSqueeze ? { band: 0 } : {}
				},
				...s.labelSqueeze ? { [p + "2"]: {
					...v(),
					band: 1
				} } : {},
				...u !== !1 || d ? { [p + "Offset"]: {
					field: xb,
					type: "quantitative",
					scale: null
				} } : {},
				text: { field: "label" }
			}
		}), b.layer.push(e);
	}
	if (s.title) {
		let e = s.titleFit === "range" ? {
			[p]: 0,
			[p + "2"]: 1,
			[p === "x" ? "flushX" : "flushY"]: !0
		} : { [p]: .5 };
		b.layer.push({
			name: "title",
			data: { values: [{}] },
			mark: {
				...e,
				type: "text",
				clip: !1,
				align: "center",
				baseline: _ == "bottom" ? "bottom" : "top",
				angle: [
					0,
					90,
					0,
					-90
				][[
					"top",
					"right",
					"bottom",
					"left"
				].indexOf(_)],
				text: s.title,
				color: s.titleColor,
				font: s.titleFont,
				size: s.titleFontSize,
				fontStyle: s.titleFontStyle,
				fontWeight: s.titleFontWeight,
				[m]: 1 - h
			}
		});
	}
	return b;
}
function Jb(e, t, n = {}, r = !0, i = !1) {
	let a = e, o = Yb(a.chromLabelFont, a.chromLabelFontStyle, a.chromLabelFontWeight, a.chromLabelFontSize, n), s = Ab(a.orient), c = Db(s), { anchor: l, tickSide: u } = Mb(a), d = {
		textStyle: o,
		align: u == "right" ? "left" : a.chromLabelAlign,
		padding: Cb
	}, f = qb({
		...e,
		...Vb(e)
	}, t, r, i, "pixel", n, e.chromLabels ? d : void 0);
	if (e.chromTicks || e.chromLabels) {
		let n = {
			name: mb,
			data: { lazy: {
				type: "axisGenome",
				channel: s
			} },
			encoding: { [s]: {
				field: "continuousStart",
				type: t,
				band: 0
			} },
			layer: []
		};
		if (e.chromTicks && n.layer.push({
			name: "chromosome_ticks",
			mark: {
				type: "rule",
				strokeDash: e.chromTickDash,
				strokeDashOffset: e.chromTickDashOffset,
				[c]: l,
				[c + "2"]: { expr: `${l} - ${a.chromTickSize} / ${_b} * ${l ? 1 : -1}` },
				color: e.chromTickColor,
				size: a.chromTickWidth
			}
		}), e.chromLabels) {
			let r = s === "x", i = r ? {
				viewportEdgeFadeWidthLeft: 20,
				viewportEdgeFadeWidthRight: 20,
				viewportEdgeFadeDistanceRight: -10,
				viewportEdgeFadeDistanceLeft: -20
			} : u === "left" ? {
				viewportEdgeFadeWidthBottom: 20,
				viewportEdgeFadeWidthTop: 20,
				viewportEdgeFadeDistanceBottom: -20,
				viewportEdgeFadeDistanceTop: -10
			} : {};
			n.layer.push({
				name: "chromosome_labels",
				mark: {
					type: "text",
					size: o.size,
					font: o.font,
					fontWeight: o.fontWeight,
					fontStyle: o.fontStyle,
					color: a.chromLabelColor,
					align: u === "right" ? "right" : e.chromLabelAlign,
					baseline: "alphabetic",
					clip: !1,
					[c]: l,
					angle: r ? 0 : u === "left" ? -90 : 90,
					[r ? "paddingX" : "paddingY"]: d.padding,
					dy: u === "bottom" ? a.chromLabelPadding + a.chromLabelFontSize * .73 : -a.chromLabelPadding,
					...i
				},
				encoding: {
					[s + "2"]: {
						field: "continuousEnd",
						type: t
					},
					text: { field: "name" }
				}
			});
		}
		f.layer.push(n);
	}
	return f;
}
function Yb(e, t, n, r, i) {
	return {
		font: e ?? i.font,
		fontStyle: t ?? i.fontStyle,
		fontWeight: n ?? i.fontWeight,
		size: r ?? i.size
	};
}
//#endregion
//#region ../core/src/view/interactionRouting.js
function Xb(e, t, n) {
	e.isConfiguredVisible() && (e.handleInteraction(t, !0), !t.stopped && (n(), !t.stopped && e.handleInteraction(t, !1)));
}
function Zb(e, t, n, r) {
	return t() ? (n(), e.stopped || r?.(), !0) : !1;
}
//#endregion
//#region ../core/src/utils/ringBuffer.js
var Qb = class {
	#e;
	#t = 0;
	#n = 0;
	constructor(e) {
		this.#e = Array(e);
	}
	push(e) {
		this.#e[this.#t] = e, this.#t = (this.#t + 1) % this.size, this.#n = Math.min(this.#n + 1, this.size);
	}
	get() {
		let e = this.#e;
		return this.#n < this.size ? e.slice(0, this.#n) : e.slice(this.#t, this.size).concat(e.slice(0, this.#t));
	}
	get size() {
		return this.#e.length;
	}
	get length() {
		return this.#n;
	}
};
//#endregion
//#region ../core/src/utils/interactionEvent.js
function $b(e, t) {
	switch (e.deltaMode) {
		case 0: return e.deltaY;
		case 1: return e.deltaY * 16;
		case 2: return e.deltaY * t;
		default: throw Error("Unknown wheel delta mode: " + e.deltaMode);
	}
}
function ex(e) {
	return e.type === "touchgesture";
}
var tx = /* @__PURE__ */ new Map([
	["pointerdown", "mousedown"],
	["pointerup", "mouseup"],
	["pointermove", "mousemove"],
	["pointerenter", "mouseenter"],
	["pointerleave", "mouseleave"],
	["pointerout", "mouseout"]
]), nx = Object.freeze([...tx.keys()]);
function rx(e) {
	return tx.get(e) ?? e;
}
function ix(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return t.type === "wheel" && Number.isFinite(t.deltaX) && Number.isFinite(t.deltaY) && Number.isFinite(t.deltaMode) && typeof t.preventDefault == "function";
}
function ax(e, t, n) {
	return new Proxy(e, { get(e, r) {
		if (r === "deltaX") return t;
		if (r === "deltaY") return n;
		let i = Reflect.get(e, r, e);
		return typeof i == "function" ? i.bind(e) : i;
	} });
}
function ox(e) {
	let t = (e) => e === null || typeof e != "object" && typeof e != "function";
	return new Proxy(e, {
		get(e, n, r) {
			let i = Reflect.get(e, n, e);
			if (!t(i)) throw Error(`Access to non-primitive property "${String(n)}" is not allowed.`);
			return n === "type" && typeof i == "string" ? rx(i) : i;
		},
		getPrototypeOf() {
			return null;
		},
		ownKeys(e) {
			return Reflect.ownKeys(e).filter((n) => t(e[n])).map((e) => typeof e == "symbol" ? e : String(e));
		},
		getOwnPropertyDescriptor(e, n) {
			let r = Reflect.getOwnPropertyDescriptor(e, n);
			if (r && !("get" in r || "set" in r) && t(r.value)) return {
				value: r.value,
				writable: !!r.writable,
				enumerable: !!r.enumerable,
				configurable: !!r.configurable
			};
		},
		has(e, n) {
			return n in e && t(e[n]);
		}
	});
}
//#endregion
//#region ../core/src/utils/pointerDrag.js
var sx = [
	"pointermove",
	"pointerup",
	"pointercancel",
	"lostpointercapture"
];
function cx(e, { onMove: t, onFinish: n, onRelease: r, hoverContext: i, capture: a = !0 }) {
	if (!("pointerId" in e) || typeof e.pointerId != "number") throw Error("Expected a pointer event.");
	let o = e.currentTarget, { pointerId: s } = e, c = new AbortController(), { signal: l } = c, u = (e) => !l.aborted && (c.abort(), a && o.hasPointerCapture(s) && o.releasePointerCapture(s), n?.(e !== void 0), i?.resumeHoverTracking(e), e && r?.(e), !0), d = (e) => {
		e.pointerId === s && (e.type === "pointercancel" || e.type === "lostpointercapture" ? u() : e.type === "pointermove" && e.buttons & 1 ? t(e) : u(e));
	};
	a && o.setPointerCapture(s), i?.suspendHoverTracking();
	for (let e of sx) o.addEventListener(e, d, { signal: l });
	return () => u();
}
//#endregion
//#region ../core/src/view/layout/point.js
var lx = class e {
	static fromMouseEvent(t) {
		return new e(t.clientX, t.clientY);
	}
	static fromCanvasEvent(t) {
		let n = t.currentTarget;
		return n?.getBoundingClientRect ? e.fromCanvas(n, t.clientX, t.clientY) : e.fromMouseEvent(t);
	}
	static fromCanvas(t, n, r) {
		let i = t.getBoundingClientRect(), a = i.width > 0 && t.offsetWidth > 0 ? t.offsetWidth / i.width : 1, o = i.height > 0 && t.offsetHeight > 0 ? t.offsetHeight / i.height : 1;
		return new e((n - i.left) * a - t.clientLeft, (r - i.top) * o - t.clientTop);
	}
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	subtract(t) {
		return new e(this.x - t.x, this.y - t.y);
	}
	add(t) {
		return new e(this.x - t.x, this.y - t.y);
	}
	multiply(t) {
		return new e(this.x * t, this.y * t);
	}
	get length() {
		return Math.sqrt(this.x ** 2 + this.y ** 2);
	}
	equals(e) {
		return e ? e === this || e.x === this.x && e.y === this.y : !1;
	}
}, ux = 0, dx = /* @__PURE__ */ new WeakMap(), fx = Sx(), px = 6;
function mx() {
	ux = performance.now();
}
function hx() {
	return performance.now() - ux < 50;
}
function gx(e) {
	dx.get(e)?.smoother?.stop();
}
function _x(e) {
	return function(...t) {
		return mx(), e(...t);
	};
}
function vx(e, t, n, r, i, { lockAxis: a = !1 } = {}) {
	n = _x(n);
	let o = Cx(i);
	if (e.type == "wheel") {
		let i = e.wheelEvent, a = i.deltaMode ? 120 : 1;
		if (!i.deltaX && !i.deltaY) return;
		o.smoother?.stop();
		let { x: s, y: c } = e.point;
		if (r && r.cellIndex === void 0) {
			let n = yx(e.point, t, r);
			if (n) n.x !== void 0 && (s = n.x), n.y !== void 0 && (c = n.y);
			else {
				let e = r.mark.encoders;
				e.x && !e.x2 && !e.x.constant && (s = bx(e.x, r.datum) * t.width + t.x), e.y && !e.y2 && !e.y.constant && (c = (1 - bx(e.y, r.datum)) * t.height + t.y);
			}
		}
		(Math.abs(i.deltaX) <= Math.abs(i.deltaY) ? n({
			x: s,
			y: c,
			xDelta: 0,
			yDelta: 0,
			zDelta: i.deltaY * a / 300
		}) === !0 : n({
			x: s,
			y: c,
			xDelta: -i.deltaX * a,
			yDelta: 0,
			zDelta: 0
		}) === !0) && i.preventDefault();
	} else if (e.type == "mousedown" && e.mouseEvent.button === 0) {
		o.smoother && o.smoother.stop();
		let t = new Qb(30), r = e.mouseEvent;
		r.preventDefault();
		let s = e.point, c = s, l, u = (e) => (l === "x" ? e.yDelta = 0 : l === "y" && (e.xDelta = 0), n(e));
		return cx(r, {
			onMove: (e) => {
				let n = lx.fromCanvasEvent(e);
				if (a && !l) {
					let e = n.subtract(s);
					if (Math.max(Math.abs(e.x), Math.abs(e.y)) < 5) return;
					l = Math.abs(e.x) >= Math.abs(e.y) ? "x" : "y";
				}
				t.push({
					point: n,
					timestamp: performance.now()
				});
				let r = n.subtract(c);
				u({
					x: c.x,
					y: c.y,
					xDelta: r.x,
					yDelta: r.y,
					zDelta: 0
				}), c = n;
			},
			hoverContext: e.target?.context,
			onRelease: () => Tx(o, t, c, u, i, { minSampleCount: 5 })
		});
	} else if (ex(e.uiEvent)) {
		let t = e.uiEvent, { xDelta: r, yDelta: a, zDelta: s } = t;
		if (t.phase !== "move") {
			t.phase === "end" && t.pointerCount === 1 && Tx(o, o.touchPanEventBuffer, o.touchPanLastPoint, n, i, {
				minSampleCount: 2,
				minVelocityPxPerMs: .03
			}), wx(o);
			return;
		}
		o.touchPanPointerCount !== t.pointerCount && (wx(o), o.touchPanPointerCount = t.pointerCount);
		let c = new lx(e.point.x + r, e.point.y + a);
		if (o.touchPanLastPoint = c, t.pointerCount === 1 && (r !== 0 || a !== 0) && o.touchPanEventBuffer.push({
			point: c,
			timestamp: performance.now()
		}), r === 0 && a === 0 && s === 0) return;
		o.smoother?.stop(), n({
			x: e.point.x,
			y: e.point.y,
			xDelta: r,
			yDelta: a,
			zDelta: s
		});
	}
}
function yx(e, t, n) {
	if (n.mark.getType() !== "link") return;
	let r = n.mark.encoders;
	if (!(r.x && r.y && r.x2 && r.y2)) return;
	let i = !r.x.constant && !r.x2.constant, a = !r.y.constant && !r.y2.constant;
	if (!i && !a) return;
	let o = bx(r.x, n.datum) * t.width + t.x, s = (1 - bx(r.y, n.datum)) * t.height + t.y, c = bx(r.x2, n.datum) * t.width + t.x, l = (1 - bx(r.y2, n.datum)) * t.height + t.y, u = 0, d = 0;
	i && (u += (e.x - o) ** 2, d += (e.x - c) ** 2), a && (u += (e.y - s) ** 2, d += (e.y - l) ** 2);
	let f = r.size ? +r.size(n.datum) : 0, p = Number.isFinite(f) ? Math.max(f, px) : px, m = p * p;
	if (!(Math.min(u, d) > m)) return u <= d ? {
		x: i ? o : void 0,
		y: a ? s : void 0
	} : {
		x: i ? c : void 0,
		y: a ? l : void 0
	};
}
function bx(e, t) {
	let n = +e(t), r = e.scale;
	if (!r) return n;
	let i = xx(e.channelDef);
	return n + (Number.isFinite(i) ? ln(r, i) : 0);
}
function xx(e) {
	return e && "band" in e ? e.band ?? .5 : .5;
}
function Sx() {
	return {
		smoother: void 0,
		touchPanEventBuffer: new Qb(30),
		touchPanLastPoint: void 0,
		touchPanPointerCount: 0
	};
}
function Cx(e) {
	if (!e) return fx;
	let t = dx.get(e);
	return t || (t = Sx(), dx.set(e, t)), t;
}
function wx(e) {
	e.touchPanEventBuffer = new Qb(30), e.touchPanLastPoint = void 0, e.touchPanPointerCount = 0;
}
function Tx(e, t, n, r, i, a = {}) {
	if (!i || !n) return;
	let o = a.minSampleCount ?? 5, s = a.minVelocityPxPerMs ?? 0, c = performance.now(), l = t.get().filter((e) => c - e.timestamp < 160);
	if (l.length < o || l.length >= 5 && Ex(l)) return;
	let u = l.at(-1), d = l[0], f = u.point.subtract(d.point).multiply(1 / (u.timestamp - d.timestamp));
	if (!Number.isFinite(f.x) || !Number.isFinite(f.y) || f.length < s) return;
	let p = n.x, m = n.y;
	e.smoother = mr(i, (e) => {
		r({
			x: e.x,
			y: e.y,
			xDelta: p - e.x,
			yDelta: m - e.y,
			zDelta: 0
		}), p = e.x, m = e.y;
	}, 150, .5, {
		x: p,
		y: m
	}), e.smoother({
		x: n.x - f.x * 250,
		y: n.y - f.y * 250
	});
}
function Ex(e) {
	let t = e[Math.floor(e.length / 2)], n = t.point.subtract(e[0].point).multiply(t.timestamp - e[0].timestamp), r = e.at(-1).point.subtract(t.point).multiply(e.at(-1).timestamp - t.timestamp), i = n.length;
	return r.length / i < .4;
}
//#endregion
//#region ../core/src/view/axisGridView.js
var Dx = class extends cb {
	constructor(e, t, n, r, i, a) {
		super(jx(e, t), n, r, i, `axisGrid_${e.orient}`, a), this.axisProps = e, Vr(this, { skipSubtree: !0 }), Pr(this, { skipSubtree: !0 });
	}
	getOrient() {
		return this.axisProps.orient;
	}
	isPickingSupported() {
		return !1;
	}
};
function Ox(e, t) {
	let n = e, r = Ab(n.orient);
	return {
		name: "grid_lines",
		data: { lazy: {
			type: "axisTicks",
			channel: r,
			axis: e
		} },
		mark: {
			type: "rule",
			strokeDash: n.gridDash,
			strokeCap: n.gridCap,
			color: n.gridColor,
			size: n.gridWidth,
			opacity: n.gridOpacity
		},
		encoding: { [r]: {
			field: "value",
			type: t
		} }
	};
}
function kx(e, t) {
	let n = e, r = Ab(n.orient);
	return {
		name: "chromosome_lines",
		data: { lazy: {
			type: "axisGenome",
			channel: r
		} },
		mark: {
			type: "rule",
			strokeDash: n.chromGridDash,
			strokeCap: n.chromGridCap,
			color: n.chromGridColor,
			size: n.chromGridWidth,
			opacity: n.chromGridOpacity
		},
		encoding: { [r]: {
			field: "continuousStart",
			type: t,
			band: 0
		} }
	};
}
function Ax(e, t) {
	let n = e, r = Ab(n.orient);
	return {
		name: "chromosome_fill",
		data: { lazy: {
			type: "axisGenome",
			channel: r
		} },
		mark: { type: "rect" },
		encoding: {
			[r]: {
				field: "continuousStart",
				type: t,
				band: 0
			},
			[r + "2"]: {
				field: "continuousEnd",
				band: 0
			},
			fill: {
				field: "odd",
				type: "nominal",
				scale: {
					domain: [!1, !0],
					range: [n.chromGridFillEven ?? "white", n.chromGridFillOdd ?? "white"]
				}
			},
			opacity: {
				field: "odd",
				type: "nominal",
				scale: {
					type: "ordinal",
					domain: [!1, !0],
					range: [+!!n.chromGridFillEven, +!!n.chromGridFillOdd]
				}
			}
		}
	};
}
function jx(e, t) {
	let n = { ...e }, r = [];
	return n.chromGrid && (n.chromGridFillOdd || n.chromGridFillEven) && r.push(Ax(n, t)), n.chromGrid && n.chromGridOpacity > 0 && r.push(kx(n, t)), n.grid && n.gridOpacity > 0 && r.push(Ox(n, t)), {
		name: "grid_layers",
		resolve: { scale: {
			[Ab(e.orient)]: "forced",
			fill: "independent",
			opacity: "independent"
		} },
		domainInert: !0,
		layer: r
	};
}
//#endregion
//#region ../core/src/config/titleConfig.js
function Mx(e) {
	return z(e.map((e) => e.title));
}
function Nx(e, t) {
	return yn(e, t);
}
//#endregion
//#region ../core/src/view/titleView.js
var Px = {
	start: 0,
	middle: .5,
	end: 1
}, Fx = {
	start: "left",
	middle: "center",
	end: "right"
}, Ix = "group-title", Lx = "group-subtitle";
function Rx(e) {
	return Bx({
		subtitleColor: e.color,
		subtitleFont: e.font,
		subtitleFontSize: e.fontSize,
		subtitleFontStyle: e.fontStyle,
		subtitleFontWeight: e.fontWeight
	});
}
function zx(e) {
	return Bx({
		subtitleColor: e.subtitleColor,
		subtitleFont: e.subtitleFont,
		subtitleFontSize: e.subtitleFontSize,
		subtitleFontStyle: e.subtitleFontStyle,
		subtitleFontWeight: e.subtitleFontWeight,
		subtitlePadding: e.subtitlePadding
	});
}
function Bx(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function Vx(e) {
	let t = {}, n = {
		x: 0,
		y: 0
	}, r = Px[e.anchor ?? "middle"];
	switch (e.orient) {
		case "top":
			n = {
				x: r,
				y: 1
			}, t = {
				baseline: "alphabetic",
				angle: 0
			};
			break;
		case "right":
			n = {
				x: 1,
				y: 1 - r
			}, t = {
				baseline: "alphabetic",
				angle: 90
			};
			break;
		case "bottom":
			n = {
				x: r,
				y: 0
			}, t = {
				baseline: "top",
				angle: 0
			};
			break;
		case "left": n = {
			x: 0,
			y: r
		}, t = {
			baseline: "alphabetic",
			angle: -90
		};
	}
	return {
		orientConfig: t,
		xy: n
	};
}
function Hx(e, t = [], n = {}) {
	if (!e) return;
	let r = qn(e) ? { text: e } : e;
	if (!r.text) return;
	let i = Mx(t), a = Nx(t, r.style ?? Ix), o = Rx(Nx(t, Lx)), s = {
		...i,
		...n,
		...a,
		...o,
		...zx(i),
		...r
	};
	if (s.orient == "none") return;
	let { orientConfig: c } = Vx(s);
	return {
		...i,
		...c,
		...n,
		...a,
		...o,
		...zx(i),
		...r
	};
}
function Ux(e, t) {
	let n = e.subtitle ? $x(e, t) + (e.subtitlePadding ?? 0) : 0, r = e.offset + (Gx(e.orient) ? n : 0);
	return Kx(e.orient, r);
}
function Wx(e, t) {
	let n = Qx(e, t) + (e.subtitlePadding ?? 0), r = e.offset + (Gx(e.orient) ? 0 : n);
	return Kx(e.orient, r);
}
function Gx(e) {
	switch (e) {
		case "top":
		case "left": return !0;
		case "right":
		case "bottom": return !1;
		default: return !1;
	}
}
function Kx(e, t) {
	let n = {
		xOffset: 0,
		yOffset: 0
	};
	switch (e) {
		case "top":
			n.yOffset = -t;
			break;
		case "right":
			n.xOffset = t;
			break;
		case "bottom":
			n.yOffset = t;
			break;
		case "left": n.xOffset = -t;
	}
	return n;
}
function qx(e, t) {
	return Xp(t.textMetrics, e ?? {});
}
function Jx(e, t) {
	return Xp(t.textMetrics, nS(e));
}
function Yx(e, t) {
	qx(e, t), e.subtitle && Jx(e, t);
}
function Xx(e, t, n = 1) {
	if (!e || e.reserve === !1 || e.orient == "none" || e.offset < 0) return R.zero();
	let r = Zx(e, t), i = Math.ceil(r * n + Math.max(e.offset ?? 0, 0));
	switch (e.orient) {
		case "top": return new R(i, 0, 0, 0);
		case "right": return new R(0, i, 0, 0);
		case "bottom": return new R(0, 0, i, 0);
		case "left": return new R(0, 0, 0, i);
		default: return R.zero();
	}
}
function Zx(e, t) {
	let n = Qx(e, t);
	if (!e.subtitle) return n;
	let r = $x(e, t);
	return n + (e.subtitlePadding ?? 0) + r;
}
function Qx(e, t) {
	let n = qx(e, t), r = eS(e.fontSize, 12);
	return tS(e, e.text, n, r);
}
function $x(e, t) {
	let n = Jx(e, t), r = eS(e.subtitleFontSize, 11);
	return tS(e, e.subtitle, n, r);
}
function eS(e, t) {
	return i(e) ? t : e ?? t;
}
function tS(e, t, n, r) {
	let a = i(e.angle) ? 0 : e.angle ?? 0, o = e.orient == "top" || e.orient == "bottom" ? "vertical" : "horizontal";
	return Qp(rS(t, n, r), a, o);
}
function nS(e) {
	return {
		font: e.subtitleFont,
		fontStyle: e.subtitleFontStyle,
		fontWeight: e.subtitleFontWeight
	};
}
function rS(e, t, n) {
	return Zp(t, typeof e == "string" ? e : String(e.expr), n);
}
function iS(e, t, n, r) {
	return {
		type: "text",
		tooltip: null,
		clip: !1,
		...t,
		...n,
		text: r ? e.subtitle : e.text,
		align: e.align ?? Fx[e.anchor ?? "middle"],
		angle: e.angle,
		baseline: e.baseline,
		dx: e.dx,
		dy: e.dy,
		color: r ? e.subtitleColor : e.color,
		font: r ? e.subtitleFont : e.font,
		size: r ? e.subtitleFontSize : e.fontSize,
		fontStyle: r ? e.subtitleFontStyle : e.fontStyle,
		fontWeight: r ? e.subtitleFontWeight : e.fontWeight
	};
}
function aS(e, t) {
	let { xy: n } = Vx(e), r = [{
		name: "title",
		data: { values: [{}] },
		mark: iS(e, n, Ux(e, t), !1)
	}];
	return e.subtitle && r.push({
		name: "subtitle",
		data: { values: [{}] },
		mark: iS(e, n, Wx(e, t), !0)
	}), r;
}
function oS(e, t, n) {
	let r = n.frame ?? "group";
	if (n.reserve === !1) return r == "bounds" ? t : e;
	if (r == "bounds") return t;
	switch (n.orient) {
		case "top":
		case "bottom": return t.modify({
			x: () => e.x,
			width: () => e.width
		});
		case "left":
		case "right": return t.modify({
			y: () => e.y,
			height: () => e.height
		});
		default: return e;
	}
}
var sS = class e extends Ji {
	#e;
	titleSpec;
	static create(t, n, r, i, a, o, s) {
		let c = Hx(t, n);
		return c ? new e(c, r, i, a, o, s) : void 0;
	}
	constructor(e, t, n, r, i, a) {
		Yx(e, t);
		let o = aS(e, t);
		super({ layer: [] }, t, n, r, i, a), this.titleSpec = e, Vr(this, { skipSubtree: !0 }), Pr(this, { skipSubtree: !0 }), this.#e = o.map((e, n) => new X(e, t, this, r, i + "-" + (e.name ?? n)));
	}
	*[Symbol.iterator]() {
		yield* this.#e;
	}
	getOverhang() {
		return Xx(this.titleSpec, this.context);
	}
	arrange(e, t, n = {}) {
		if (this.isConfiguredVisible()) {
			super.arrange(e, t, n), e.pushView(this, t);
			for (let r of this.#e) r.arrange(e, t, n);
			e.popView(this);
		}
	}
}, cS = class extends X {
	#e;
	#t = L.ZERO;
	#n = L.ZERO;
	#r = L.ZERO;
	#i = 0;
	#a;
	#o = 0;
	#s;
	#c = () => !1;
	constructor(e, t, n = {}) {
		let r = {
			scrollbarSize: 8,
			scrollbarPadding: 2,
			scrollbarMinLength: 20
		};
		super({
			params: [{
				name: "scrollbarOpacity",
				value: 1
			}, {
				name: "scrollbarVisible",
				value: !1
			}],
			opacity: { expr: "scrollbarVisible ? scrollbarOpacity : 0" },
			data: { values: [{}] },
			mark: {
				type: "rect",
				fill: "#b0b0b0",
				fillOpacity: .6,
				stroke: "white",
				strokeWidth: 1,
				strokeOpacity: 1,
				cornerRadius: 5,
				clip: !1
			}
		}, e.layoutParent.context, e.layoutParent, e.view, "scrollbar-" + t, { chrome: !0 }), Vr(this, { skipSubtree: !0 }), this.config = r, this.#e = t === "horizontal" ? "width" : "height", this.#a = n.anchor ?? "start", this.#s = n.onViewportOffsetChange;
		let i = this.config.scrollbarPadding, a = this.config.scrollbarSize;
		this.#t = t == "vertical" ? new L(() => this.#n.x + this.#n.width - a - i, () => this.#n.y + i + this.scrollOffset, () => a, () => this.#f()) : new L(() => this.#n.x + i + this.scrollOffset, () => this.#n.y + this.#n.height - a - i, () => this.#f(), () => a), this.interpolateViewportOffset = this.#_(), this.registerDisposer(() => {
			this.#c(), this.interpolateViewportOffset.stop();
		}), this.addInteractionListener("mousedown", (e) => {
			e.stopPropagation();
			let { mouseEvent: n } = e;
			if (n.button !== 0 || this.#p() <= 0) return;
			let r = t === "vertical" ? "clientY" : "clientX";
			n.preventDefault();
			let i = this.scrollOffset, a = n[r], o = (e) => {
				let t = this.#p();
				if (t <= 0) return;
				let n = E(e[r] - a + i, 0, t);
				this.interpolateViewportOffset({ x: this.#h(n) });
			};
			this.#c = cx(n, {
				onMove: o,
				hoverContext: this.context
			});
		});
	}
	get viewportOffset() {
		return this.#l(this.#i);
	}
	get contentTranslation() {
		return (this.#a === "end" ? Math.max(0, this.#n[this.#e] - this.#r[this.#e]) : 0) - this.viewportOffset;
	}
	get scrollOffset() {
		return this.#m(this.viewportOffset);
	}
	canScroll() {
		return this.#g() > 0;
	}
	getWheelScroll(e) {
		let t = $b(e, this.#n.height), n = E(this.viewportOffset + t, 0, this.#g());
		if (n !== this.viewportOffset) return () => {
			this.interpolateViewportOffset.stop(), this.setViewportOffset(n, { syncSmoother: !0 }), this.context.animator.requestRender();
		};
	}
	setViewportOffset(e, { notify: t = !0, syncSmoother: n = !1 } = {}) {
		let r = this.#l(e), i = r !== this.#i;
		this.#i = r, n && (i || this.#o !== this.#g()) && (this.interpolateViewportOffset.stop(), this.interpolateViewportOffset = this.#_()), t && this.#s && this.#s(this.viewportOffset);
	}
	#l(e) {
		let t = this.#g(), n = E(e, 0, t);
		return this.#a === "end" ? t - n : n;
	}
	#u() {
		let e = this.#n[this.#e], t = this.#r[this.#e];
		return t > 0 ? Math.min(1, e / t) : 1;
	}
	#d() {
		return Math.max(0, this.#n[this.#e] - 2 * this.config.scrollbarPadding);
	}
	#f() {
		let e = this.#d(), t = this.#u() * e, n = this.config.scrollbarMinLength;
		return Math.min(e, Math.max(n, t));
	}
	#p() {
		return Math.max(0, this.#d() - this.#f());
	}
	#m(e) {
		let t = this.#g(), n = this.#p();
		return t <= 0 || n <= 0 ? 0 : e / t * n;
	}
	#h(e) {
		let t = this.#g(), n = this.#p();
		return t <= 0 || n <= 0 ? 0 : e / n * t;
	}
	#g() {
		return Math.max(0, this.#r[this.#e] - this.#n[this.#e]);
	}
	arrange(e, t, n) {
		super.arrange(e, this.#t, n);
	}
	updateScrollbar(e, t) {
		this.#n = e.flatten(), this.#r = t, this.paramRuntime.setValue("scrollbarVisible", this.canScroll()), this.setViewportOffset(this.viewportOffset, {
			notify: !1,
			syncSmoother: !0
		});
	}
	#_() {
		return this.#o = this.#g(), mr(this.context.animator, (e) => this.setViewportOffset(e.x), 35, .4, { x: this.viewportOffset });
	}
};
//#endregion
//#region ../core/src/config/viewConfig.js
function lS(e, t) {
	let n = ["cell", ...dn(t?.style)];
	return z(e.flatMap((e) => [e.view, ...n.map((t) => e.style?.[t])]).concat([t]));
}
//#endregion
//#region ../core/src/view/gridView/viewBackground.js
function uS(e) {
	let t = e?.fillOpacity ?? +!!e?.fill, n = e?.shadowOpacity ?? 0;
	if (e?.fill && t !== 0 || n !== 0) return {
		data: { values: [{}] },
		mark: {
			color: e.fill,
			opacity: t,
			type: "rect",
			clip: !1,
			tooltip: null,
			minHeight: 1,
			minOpacity: 0,
			shadowBlur: e.shadowBlur,
			shadowColor: e.shadowColor,
			shadowOffsetX: e.shadowOffsetX,
			shadowOffsetY: e.shadowOffsetY,
			shadowOpacity: e.shadowOpacity
		}
	};
}
function dS(e) {
	if (e && e.stroke && e.strokeWidth !== 0 && e.strokeOpacity !== 0) return {
		resolve: { scale: {
			x: "excluded",
			y: "excluded"
		} },
		data: { values: [
			{
				x: 0,
				y: 0,
				x2: 1,
				y2: 0
			},
			{
				x: 1,
				y: 0,
				x2: 1,
				y2: 1
			},
			{
				x: 1,
				y: 1,
				x2: 0,
				y2: 1
			},
			{
				x: 0,
				y: 1,
				x2: 0,
				y2: 0
			}
		] },
		mark: {
			size: e.strokeWidth ?? 1,
			color: e.stroke ?? "lightgray",
			strokeCap: "square",
			opacity: e.strokeOpacity ?? 1,
			type: "rule",
			clip: "never",
			tooltip: null
		},
		encoding: {
			x: {
				field: "x",
				type: "quantitative",
				scale: null
			},
			y: {
				field: "y",
				type: "quantitative",
				scale: null
			},
			x2: { field: "x2" },
			y2: { field: "y2" }
		}
	};
}
//#endregion
//#region ../core/src/view/gridView/legendLayout.js
var fS = 1;
function pS(e, t) {
	let n = Math.max(t.left?.getHeight() ?? 0, t.right?.getHeight() ?? 0);
	return n > 0 ? xr([e, { px: n }]) : e;
}
function mS(e, t) {
	let n = (n) => Nb(e[n]) + WC(t, n);
	return new R(n("top"), n("right"), n("bottom"), n("left"));
}
function hS(e) {
	if (e == "start") return 0;
	if (e == "middle") return .5;
	if (e == "end") return 1;
	throw Error(`Invalid legend region anchor: ${e}`);
}
function gS(e, t, n, r = 0) {
	let i = n.getPerpendicularSize(), a = n.getOffset(), o = t == "top" || t == "bottom", s = o ? e.width : e.height, c = n.getParallelSize?.(), l = c ?? s, u = hS(n.getAnchor?.() ?? "start") * (s - l);
	if (o) {
		let n = t == "bottom" ? e.height + r + a : -i - r - a;
		return e.translate(u, n).modify({
			width: l,
			height: i
		});
	}
	if (t === "left" || t === "right") {
		let n = t == "right" ? e.width + r + a : -i - r - a;
		return e.translate(n, u).modify({
			width: i,
			height: l
		});
	}
	if (TC.has(t)) {
		let o = n.getWidth?.() ?? i, s = n.getHeight?.() ?? c ?? e.height - 2 * a, l = t.endsWith("right") ? e.width - o - r - a : r + a, u = t.startsWith("bottom") ? e.height - s - a : a;
		return e.translate(l, u).modify({
			width: o,
			height: s
		});
	}
	throw Error(`Invalid legend orientation: ${t}`);
}
function _S(e, t, n, r, i, a, o, s) {
	for (let c of Object.values(e)) {
		if (!c.isActive()) continue;
		let { orient: e } = c, l = Nb(t[e]), u = n;
		if (s && (e === "left" || e === "right")) {
			let e = c.getHeight();
			e > u.height && (u = u.modify({ height: e }));
		}
		let d = gS(u, e, c, l);
		a(fS, o, () => c.arrange(r, d, i));
	}
}
//#endregion
//#region ../core/src/view/gridView/generatedChromeOverlay.js
function vS(e) {
	Vr(e, { skipSubtree: !0 }), Pr(e, { skipSubtree: !0 });
}
function yS({ spec: e, context: t, layoutParent: n, dataParent: r, name: i, zindex: a = 1 }) {
	let o = new cb(e, t, n, r, i);
	return vS(o), {
		view: o,
		zindex: a
	};
}
//#endregion
//#region ../core/src/view/gridView/selectionRectSpec.js
var bS = "intervalDragActive";
function xS({ scaleResolutionSource: e, selectionExpression: t, selection: n, channels: r = Object.keys(n.intervals), brushConfig: i = {} }) {
	let a = { ...i };
	if (delete a.zindex, xt.every((e) => !r.includes(e))) throw Error("SelectionRect requires at least one of the channels 'x' or 'y' to be present in the selection.");
	let o = r.includes("x") ? r.includes("y") ? !0 : "x" : "y", s = {
		name: "selectionRect",
		domainInert: !0,
		params: [{
			name: bS,
			value: !1
		}],
		resolve: { scale: {
			x: "forced",
			y: "forced"
		} },
		data: { values: [{}] },
		transform: [{
			type: "filter",
			expr: SS(t, r)
		}],
		encoding: {},
		layer: []
	};
	r.includes("x") && (s.encoding.x = CS(e, t, "x", 0), s.encoding.x2 = CS(e, t, "x", 1)), r.includes("y") && (s.encoding.y = CS(e, t, "y", 0), s.encoding.y2 = CS(e, t, "y", 1)), s.layer.push({
		name: "selectionRectRect",
		mark: {
			type: "rect",
			style: "selection-brush",
			clip: o,
			cursor: a.cursor ?? { expr: "intervalDragActive ? 'grabbing' : 'move'" },
			...a
		}
	});
	let c = (n) => {
		let r = e.getScaleResolution(n);
		return `format(${t}.intervals.${n}[1] - ${t}.intervals.${n}[0], '.3s')` + (r.type === "locus" ? " + 'b'" : "");
	}, l = i.measure == "inside" ? 9 : i.measure == "outside" ? -9 : 0;
	return r.includes("x") && l != 0 && s.layer.push({
		name: "selectionRectTextX",
		mark: {
			type: "text",
			align: "center",
			paddingX: 5,
			dy: l,
			tooltip: null
		},
		encoding: {
			text: { expr: c("x") },
			y: r.includes("y") ? CS(e, t, "y", 1) : { value: 1 },
			y2: null
		}
	}), r.includes("y") && l != 0 && s.layer.push({
		name: "selectionRectTextY",
		mark: {
			type: "text",
			align: "center",
			paddingY: 5,
			dy: l,
			tooltip: null,
			angle: -90
		},
		encoding: {
			text: { expr: c("y") },
			x2: null
		}
	}), s;
}
function SS(e, t) {
	return [e + ".type === 'interval'", ...t.map((t) => {
		let n = `${e}.intervals.${t}`;
		return `${n} != null && ${n}[0] < ${n}[1]`;
	})].join(" && ");
}
function CS(e, t, n, r) {
	return {
		datum: { expr: wS(t, n, r) },
		type: e.getScaleResolution(n).type,
		title: null
	};
}
function wS(e, t, n) {
	let r = `${e}.intervals.${t}`;
	return `(${r} != null ? ${r}[${n}] : 0)`;
}
//#endregion
//#region ../core/src/view/gridView/selectionRect.js
function TS({ selectionExpr: e, selectionExpression: t, channels: n, brushConfig: r = {}, context: i, layoutParent: a, dataParent: o, scaleResolutionSource: s, name: c = "selectionRect" }) {
	let l = e() ?? te(n), { zindex: u = 1, ...d } = r;
	return yS({
		spec: xS({
			scaleResolutionSource: s,
			selectionExpression: t,
			selection: l,
			channels: n,
			brushConfig: d
		}),
		context: i,
		layoutParent: a,
		dataParent: o,
		name: c,
		zindex: u
	});
}
//#endregion
//#region ../core/src/view/viewInteractionListenerTracker.js
var ES = class {
	constructor(e) {
		this.view = e;
	}
	view;
	#e = [];
	add(e, t, n) {
		this.view.addInteractionListener(e, t, n), this.#e.push({
			type: e,
			listener: t,
			capture: n
		});
	}
	dispose() {
		for (let { type: e, listener: t, capture: n } of this.#e) this.view.removeInteractionListener(e, t, n);
		this.#e = [];
	}
}, DS = 3, OS = 1, kS = 1, AS = 3, jS = class {
	constructor(e, t, n, r, i = e.view.paramRuntime, a = !0, o) {
		this.host = e, this.#e = new ES(e.view), this.#o(t, n, r, i, a, o), this.#r = i.registerSelectionController(t, this);
	}
	host;
	#e;
	#t = () => !1;
	#n = () => !1;
	#r = () => {};
	#i = [];
	#a(e, t, n = this.host.captureInteractions) {
		this.#e.add(e, t, n);
	}
	dispose() {
		this.#t(), this.#r(), this.#e.dispose(), this.#i.splice(0).forEach((e) => e());
	}
	contains(e) {
		return this.#n(e);
	}
	#o(e, t, n, r, a, o) {
		let s = this.host.view, c = n.encodings ?? ["x"], l = this.host.ramp, u = Object.fromEntries(c.map((t) => {
			let n = s.getScaleResolution(t), r = n?.getResolvedScaleType();
			if (!n || !r || !N(r)) throw Error(`No continuous scale found for interval selection param "${e}" on channel "${t}"! Scale type is "${r ?? "none"}".`);
			return [t, n];
		}));
		for (let e of Object.values(u)) {
			let t = () => this.#t();
			l ? this.#i.push(e.observeMapping(t)) : (e.addEventListener("domain", t), this.#i.push(() => e.removeEventListener("domain", t)));
		}
		let d = c.some((e) => u[e].isZoomable()), f = n.on ?? (d ? {
			type: "mousedown",
			filter: "event.shiftKey"
		} : { type: "mousedown" });
		if (f.type !== "mousedown") throw Error(`Interval selection param "${e}" currently supports only "mousedown" in "on".`);
		let { touchDrag: p = !f.filter && !d } = n, m = n.touchDrag !== void 0, h = i(p) ? r.createExpression(p) : () => p, g = "select" in t && typeof t.select == "object" ? t.select : void 0, _ = ke(f, jt(r, g, "on")), v = MS(n.zoom, d, e), y = ke(v, jt(r, g, "zoom")), b = n.clear, x = ke(b, jt(r, g, "clear")), S = r.getIntervalSelectionState(e), C = !1, w, T = !1, D = r.createExpression(e), O = (t, n = void 0) => {
			if (l && t.intervals[c[0]]) {
				let e = c[0], r = t.intervals[e], [i, a] = l.getDomain(), o = (e) => E(e, i, a), s = D().intervals[e], u = l.getScale();
				if (s && s.every((e, t) => n !== void 0 && t !== n || Math.abs(u(o(e)) - u(r[t])) < 1e-12)) return;
				n !== 0 && r[0] < r[1] && r[1] === a && (r[1] = Infinity);
			}
			r.setValue(e, t, { intervalGesture: T ? this : void 0 });
		}, k = () => {
			Ye(D()) && O(te(c));
		}, A = (e) => this.host.getInteractionCoords(e)?.containsPoint(e.x, e.y) ?? !1, ee = (t) => A(t) && (this.host.ownsInteraction?.(e, t) ?? !0), j = o;
		if (a) {
			if (!this.host.getSelectionRect || !this.host.setSelectionRect) throw Error("Interval selection hosts must provide a selection rectangle.");
			if (this.host.getSelectionRect()) throw Error("Only one interval selection per container is currently allowed!");
			j = TS({
				selectionExpr: D,
				selectionExpression: e,
				channels: c,
				brushConfig: n.mark,
				context: this.host.context,
				layoutParent: this.host.layoutParent,
				dataParent: s,
				scaleResolutionSource: s
			}), this.host.setSelectionRect(j);
		}
		let ne = (e, t = !1) => {
			j ? j.view.paramRuntime.setValue(bS, e) : l?.setDragActive(e, t);
		}, M = (e) => (l ? l.horizontal : e === "x") ? "x" : "y", re = (e, t, n) => {
			let r = M(e), i = r === "x" ? n.width : n.height, a = (t - n[r]) / i, o = r === "x" ? a : 1 - a;
			if (!l) return En(u[e].getScale(), o, i);
			let s = l.getScale(), [c, d] = l.getDomain();
			return o === s(c) ? c : o === s(d) ? d : s.invert(o);
		}, ie = (e, t, n) => Km(t, n, { roundToIntegers: !l && hn(u[e].getResolvedScaleType()) }), ae = l ? 0 : OS, oe = (e, t, n = ae) => {
			let r = e.width && e.height ? n : 0;
			return t.x >= e.x - r && t.x < e.x2 + r && t.y >= e.y - r && t.y < e.y2 + r;
		}, se = (e, t = ae, n = this.host.getProjectionCoords(c[0], e), r = D()) => {
			if (!Ye(r)) return;
			let i = l?.getScale();
			if (l && !i) return;
			let { intervals: a } = r;
			if (Object.values(a).some((e) => e && e[0] === e[1])) return;
			let o = (e, t) => {
				if (l) {
					let n = c[0];
					return e === M(n) ? i(E(a[n][t], ...l.getDomain())) : t;
				}
				let r = a[e];
				if (!r) return t;
				let o = u[e].getScale();
				if (hn(o.type)) {
					let i = o.gapMapping(e === "x" ? n.width : n.height);
					if (i) return i.position(r[t], 0, t === 1 && r[1] > r[0]);
				}
				return o(r[t]);
			}, s = (e) => n.denormalizePoint(o("x", e), o("y", e), !0), d = s(0), f = s(1), p = L.create(Math.min(d.x, f.x), Math.min(d.y, f.y), Math.abs(f.x - d.x), Math.abs(f.y - d.y));
			if (oe(p, e, t)) return {
				rectangle: p,
				lower: d,
				upper: f,
				intervals: a
			};
		}, ce = (e, t) => {
			if (!t || c.some((e) => !t.intervals[e])) return;
			let n;
			for (let r of c) {
				let i = M(r), a = t.lower[i], o = t.upper[i], s = Math.abs(e[i] - a), c = Math.abs(e[i] - o), l = Math.min(s, c), u = Math.abs(o - a), d = u < AS;
				if (l < (d ? DS : Math.min(DS, (u - 1) / 2)) && (!n || l < n.distance)) {
					let e = s <= c ? 0 : 1;
					n = {
						channel: r,
						bound: e,
						position: e === 0 ? a : o,
						anchor: e === 0 ? o : a,
						distance: l,
						sharedHandle: d
					};
				}
			}
			return n;
		}, le = ({ channel: e, bound: t, anchor: n, position: r }, i, a, o) => {
			let s = M(e), c = o[s], d = s === "x" ? o.width : o.height, f = r < n, p = f ? c : Math.max(c, n + kS), m = f ? Math.min(c + d, n - kS) : c + d;
			if (p > m) return;
			let h = re(e, E(a, p, m), o);
			if (!Number.isFinite(h)) return;
			let g = u[e], _ = i[1 - t], v = !l && hn(g.getResolvedScaleType()), y = +!!v, [b, x] = l ? l.getDomain() : g.zoomExtent, S = t === 0 ? b : Math.max(b, _ + y), C = t === 0 ? Math.min(x, _ - y) : x;
			if (S > C) return;
			let w = E(v ? Math.round(h) : h, S, C);
			if (w !== _) return t === 0 ? [w, _] : [_, w];
		}, ue = n.mark?.cursor === void 0, de = (e) => M(e.channel) === "x" ? "ew-resize" : "ns-resize", fe = (e) => {
			let t = e.point;
			if (ue && ee(t)) {
				let n = ce(t, se(t, DS));
				n && (e.cursor ??= de(n));
			}
		}, P = (e) => e.mouseEvent.button === 0 && ee(e.point) && (!l || !!l.getScale()), pe = (e, t) => {
			let n = D(), r = e.point, i = this.host.getProjectionCoords(c[0], r);
			w = void 0;
			let a = se(r, t ? ae : DS, i, n), o = !t && ce(r, a), d = a?.rectangle, f = !o && d && oe(d, r) ? d : void 0;
			if (!t) {
				let t = Ye(n);
				if (t && (C = !0), !o && !f && !_(e.proxiedMouseEvent)) {
					b && t && (w = r);
					return;
				}
			}
			e.stopPropagation(), S.begin(this, () => this.#t()), T = !0, ne(!!f, !o && !f), ue && o && (e.cursor = de(o)), !t && !o && !f && k();
			let p = t ?? e.mouseEvent, m = (e) => {
				let t = lx.fromCanvasEvent(e);
				if (o) {
					let { channel: e } = o, a = M(e), s = t[a] - r[a];
					if (o.sharedHandle) {
						if (!s) return;
						let { position: e, anchor: t, bound: n } = o;
						s < 0 != e < t && (o.position = t, o.anchor = e, o.bound = +(n === 0)), o.sharedHandle = !1;
					}
					let c = le(o, n.intervals[e], o.position + s, i);
					c && O({
						...n,
						intervals: {
							...n.intervals,
							[e]: c
						}
					}, o.bound);
					return;
				}
				let a = {};
				for (let e of c) {
					let n = u[e], o = l ? l.getDomain() : n.zoomExtent, s = M(e), c = r[s], d = t[s];
					f && (c = f[s] + (d - c), d = c + (s === "x" ? f.width : f.height));
					let p = re(e, c, i), m = re(e, d, i), h = [Math.min(p, m), Math.max(p, m)], g = f ? Zn(h, o[0], o[1]) : h;
					a[e] = ie(e, g, o) ?? [o[0], o[0]];
				}
				O({
					type: "interval",
					intervals: a
				});
			};
			return this.#t = cx(p, {
				onMove: m,
				capture: !t,
				hoverContext: t ? void 0 : s.context,
				onFinish: (e) => {
					T = !1, ne(!1), e || (C = !1, S.finish(this, !1));
				},
				onRelease: () => S.finish(this, !0)
			}), t && m(t), this.#t;
		};
		if (this.#a("mousedown", (e) => {
			P(e) && pe(e);
		}), ue && this.#a("mousemove", fe), p && (this.#a("touchdragstart", (e) => {
			let t = e.uiEvent;
			"activeEvent" in t && !e.stopped && (!t.brush || m && !t.brush.overridesPan) && h() && P(e) && (t.brush = {
				start: () => pe(e, t.activeEvent),
				overridesPan: m
			});
		}), b?.type === "dblclick" && !b.filter && this.#a("touchtap", (e) => {
			h() && ee(e.point) && !se(e.point) && S.clear();
		})), this.#e.add("mouseup", (e) => {
			if (fe(e), !w) return;
			let t = w;
			w = void 0, t.subtract(e.point).length < 2 && k();
		}), this.#a("click", (e) => {
			e.mouseEvent.button == 0 && (C &&= (e.stopPropagation(), !1));
		}, !0), this.#n = (e) => ee(e) && !!se(e), b) {
			let e = (e) => x(e.proxiedMouseEvent) && (l ? A(e.point) : this.#n(e.point));
			b.type === "wheel" && this.#a("wheelclaimprobe", (t) => {
				t.wheelIntent !== "scroll" && e(t) && (t.claimWheel(this, { smooth: !1 }), t.stopPropagation());
			}, !0), this.#a(b.type, (t) => {
				e(t) && (S.clear(), t.stopPropagation());
			}, !0);
		}
		let me = (e) => {
			if (e.wheelIntent === "scroll") return !1;
			let t = e.wheelEvent;
			return !!v && y(ox(t)) && this.#n(e.point) && t.deltaY !== 0 && Math.abs(t.deltaX) <= Math.abs(t.deltaY);
		};
		this.#a("wheelclaimprobe", (e) => {
			me(e) && (e.claimWheel(this, { smooth: !1 }), e.stopPropagation());
		}), this.#a("wheel", (e) => {
			if (!me(e)) return;
			let t = e.wheelEvent, n = D(), r = t.deltaMode ? 120 : 1, i = 2 ** (t.deltaY * r / 300), a = this.host.getProjectionCoords(c[0], e.point), o = { ...n.intervals }, s = !1;
			for (let t of c) {
				let n = o[t];
				if (!n || n.length !== 2) continue;
				let r = u[t], c = r.getScale(), d = l?.getDomain(), f = Ng(c, [...d ? n.map((e) => E(e, ...d)) : n], re(t, e.point[M(t)], a), i, { onUnsupported: "identity" }), p = ie(t, f, d ?? r.zoomExtent);
				p && (p[0] !== n[0] || p[1] !== n[1]) && (o[t] = p, s = !0);
			}
			s && (O({
				...n,
				type: "interval",
				intervals: o
			}), t.preventDefault(), e.stopPropagation());
		});
	}
};
function MS(e, t, n) {
	let r = e === void 0 ? !t : e;
	if (r === !1) return;
	if (r === !0) return { type: "wheel" };
	let i = Pt(r);
	return ae(i, ["wheel"], `Interval selection param "${n}" currently supports only "wheel" in "zoom".`), i;
}
//#endregion
//#region ../core/src/view/legend/gradientLegendBinding.js
function NS(e) {
	let t = { ...e.select.mark };
	delete t.zindex, delete t.measure;
	for (let [e, n] of Object.entries(t)) i(n) && Object.assign(t, { [e]: { expr: "legendBrushStyle_" + e } });
	return {
		name: "gradientBrush",
		data: { values: [{}] },
		transform: [{
			type: "filter",
			expr: "legendBrush.active"
		}],
		mark: {
			type: "rect",
			tooltip: !1,
			style: ["selection-brush", "gradient-selection-brush"],
			cursor: t.cursor ?? { expr: "legendCreating ? legendBrushCursor : intervalDragActive ? 'grabbing' : 'move'" },
			...t
		}
	};
}
function PS(e, t, n, r) {
	let { name: a, runtime: o, component: s } = t, c = t.select, l = n.find((e) => e.name === "gradientRamp"), u = e.getScaleResolution(s), d = e.legendProps.direction === "horizontal";
	for (let [t, n] of Object.entries(c.mark ?? {})) i(n) && e.paramRuntime.registerScopedExpression("legendBrushStyle_" + t, n.expr, o);
	let f = () => {
		let e = u.getDomain().map(Number);
		return [Math.min(e[0], e.at(-1)), Math.max(e[0], e.at(-1))];
	}, p = () => m.get(), m = e.paramRuntime.computed("gradient legend position mapping", [u.getMappingRef()], () => {
		let e = u.getDomain().map(Number);
		if (!e.length || Number.isFinite(e[0]) && e.every((t) => t === e[0])) return;
		if (!e.every(Number.isFinite) || e.some((t, n) => n && (t - e[n - 1]) * (e[1] - e[0]) <= 0)) throw Error(`Gradient binding "${a}" requires a strictly monotonic finite domain.`);
		let t = _c(u.getScale(), e[0], e.at(-1), !0);
		if (![
			0,
			.5,
			1
		].every((e) => Number.isFinite(t.invert(e)))) throw Error(`Gradient binding "${a}" requires an invertible numeric mapping.`);
		return t;
	});
	e.paramRuntime.registerParam({
		name: "intervalDragActive",
		value: !1
	}), e.paramRuntime.registerParam({
		name: "legendCreating",
		value: !1
	}), e.paramRuntime.registerParam({
		name: "legendBrushCursor",
		value: d ? "text" : "vertical-text"
	}), e.paramRuntime.registerComputed("legendBrush", () => [o.getParamRef(a), m], () => {
		let t = o.findValue(a).intervals[s], n = p();
		if (!n) return {
			active: !1,
			start: 0,
			end: 0,
			label: ""
		};
		let i = ts(u.getScale(), e.legendProps.tickCount ?? 5, r, !1), [c, l] = f(), d = (e) => Math.max(c, Math.min(l, e)), m = t ? n(d(t[0])) : 0, h = t ? n(d(t[1])) : 0;
		return {
			active: !!t && t[0] < t[1] && t[0] < l && t[1] > c,
			start: Math.min(m, h),
			end: Math.max(m, h),
			label: t ? t[1] === Infinity ? ">= " + i(t[0]) : i(t[0]) + " to <" + i(t[1]) : ""
		};
	});
	let h = () => {
		let e = l.context.columnarBinding?.readout(l);
		if (!e?.completed || !l.coords) return;
		let t = e.snapshot;
		if (!t.rowCount) return;
		let n = l.mark.encoders, r = [t.readRow(0), t.readRow(t.rowCount - 1)].flatMap((e) => [l.coords.denormalizePoint(Number(n.x(e)), Number(n.y(e)), !0), l.coords.denormalizePoint(Number(n.x2(e)), Number(n.y2(e)), !0)]), i = r.map((e) => e.x), a = r.map((e) => e.y);
		return L.create(Math.min(...i), Math.min(...a), Math.max(...i) - Math.min(...i), Math.max(...a) - Math.min(...a));
	}, g = new jS({
		view: e,
		layoutParent: e,
		context: e.context,
		getInteractionCoords: h,
		getProjectionCoords: () => h(),
		ramp: {
			horizontal: d,
			getDomain: f,
			getScale: p,
			setDragActive: (t, n) => {
				e.paramRuntime.setValue("intervalDragActive", t), e.paramRuntime.setValue("legendCreating", n);
			}
		}
	}, a, o.paramConfigs.get(a), c, o, !1);
	e.registerDisposer(() => g.dispose());
}
//#endregion
//#region ../core/src/view/legend/legendBinding.js
function FS(e) {
	let t = e.getLayoutAncestors().at(-1).getDescendants().filter((e) => !c(e)), n = new Set(t.flatMap((e) => Object.values(e.resolutions.legend)));
	for (let e of n) e.selectionBindings.clear();
	let r = Array.from(n).flatMap((e) => e.getLegendDefs().map((t) => ({
		resolution: e,
		definition: t
	})));
	for (let e of t) for (let t of e.paramRuntime.paramConfigs.values()) {
		if (!("bind" in t) || t.bind !== "legend" || !("select" in t)) continue;
		let n = _e(t.select, "legend"), i = n.type === "interval";
		if (!n.encodings) throw Error(`Legend binding "${t.name}" requires one categorical point projection.`);
		let a = n.encodings[0], o = e.getScaleResolution(a), s = r.filter(({ definition: e }) => (e.channel === a || a in (e.symbolChannels ?? {})) && e.view.getScaleResolution(a) === o);
		if (!o || (i ? o.type !== "quantitative" || !N(o.getResolvedScaleType()) : !["nominal", "ordinal"].includes(o.type) || !P(o.getResolvedScaleType())) || !s.length) throw Error(`Legend binding "${t.name}" requires an unambiguous ${i ? "quantitative gradient" : "categorical symbol"} legend in its declaring scope.`);
		let c = {
			name: t.name,
			runtime: e.paramRuntime,
			component: a,
			select: n
		}, l = c.runtime.getParamRef(c.name);
		for (let { resolution: e, definition: r } of s) {
			if (r.type !== (i ? "gradient" : "symbol")) throw Error(`Legend binding "${t.name}" requires the corresponding legend kind.`);
			if (i) {
				let e = r.view, n = e.mark.selectionEncoding[a] ?? e.getEncoding()[a];
				if (!n || !("field" in n) || "condition" in n || n.type !== "quantitative") throw Error(`Legend binding "${t.name}" requires an unconditional quantitative field.`);
			}
			let o = e.selectionBindings.get(r.scaleResolution);
			if (o) {
				if (o.runtime.getParamRef(o.name) !== l) throw Error(`A legend cannot bind competing selections "${o.name}" and "${t.name}".`);
				if (!cr(i ? o.select : o.select.clear, i ? n : n.clear) || i && !IS(o, c)) throw Error(`Shared legend binding "${t.name}" has conflicting ${i ? "interaction" : "clear"} settings.`);
			} else e.selectionBindings.set(r.scaleResolution, c);
		}
	}
}
function IS(e, t) {
	let n = e.select;
	return [n.touchDrag, ...Object.values(n.mark ?? {})].filter(i).every((n) => {
		let r = e.runtime.createExpression(n.expr).dependencies, i = t.runtime.createExpression(n.expr).dependencies;
		return r.length === i.length && r.every((e, t) => e === i[t]);
	});
}
function LS(e, t) {
	if (t.type !== "click" || t.markHit !== null || t.target && c(t.target)) return;
	let { shiftKey: n, ctrlKey: r, altKey: i, metaKey: a } = t.mouseEvent;
	if (!(n || r || i || a)) for (let t of e.getDescendants()) for (let e of Object.values(t.resolutions.legend)) for (let t of e.selectionBindings.values()) {
		let { name: e, runtime: n, select: r } = t;
		r.type === "point" && n.findValue(e).values.size && n.setValue(e, me(r));
	}
}
function RS(e, t, n) {
	let { name: r, runtime: a, component: o } = t, s = t.select, c = "legendSelection";
	e.paramRuntime.registerScopedExpression(c, r, a);
	let l = n.find((e) => e.name === "entries");
	for (let e of n) {
		if (!["symbols", "labels"].includes(e.name)) continue;
		let t = e.name === "labels", n = t ? "legendCategory" : o, r = e.mark.encoding;
		t && (r[n] = {
			field: "value",
			type: "nominal",
			resolutionChannel: o,
			domainInert: !0
		}, e.mark.nonvisualInputs.add(n));
		for (let e of t ? ["opacity"] : ["fillOpacity", "strokeOpacity"]) {
			let t = r[e] ?? { value: 1 }, a = t.value;
			r[e] = {
				...t,
				condition: {
					param: c,
					project: { [o]: n },
					value: a
				},
				value: i(a) ? { expr: `(${a.expr}) * 0.35` } : a * .35
			};
		}
	}
	let u = (e) => {
		let t;
		if (e.markHit !== void 0) {
			if (e.markHit?.mark !== l.mark) return;
			t = e.markHit.datum;
		} else {
			let n = l.getDataReadout();
			if (!n?.completed) return;
			let r = e.point.x - l.coords.x, i = e.point.y - l.coords.y;
			if (t = Iterator.from(n.getData()).find((e) => r >= e.symbolX && r <= e.symbolX + e.entryWidth && i >= e.entryY && i <= e.entryY + e.entryHeight), !t) return;
		}
		return e.stopPropagation(), t;
	};
	if (e.addInteractionListener("click", (e) => {
		let t = u(e);
		t && a.setValue(r, At(a.findValue(r), t.value, !!s.toggle && e.mouseEvent.shiftKey));
	}), s.clear) {
		let t = s.clear, n = ke(t);
		e.addInteractionListener(t.type, (e) => {
			u(e) && n(e.proxiedMouseEvent) && a.setValue(r, me(s));
		});
	}
}
//#endregion
//#region ../core/src/config/defaults/axisDefaults.js
var zS = {
	values: null,
	minExtent: 20,
	maxExtent: Infinity,
	offset: 0,
	domain: !0,
	domainWidth: 1,
	domainColor: "gray",
	domainDash: null,
	domainDashOffset: 0,
	domainCap: "square",
	ticks: !0,
	tickSize: 5,
	tickWidth: 1,
	tickColor: "gray",
	tickDash: null,
	tickDashOffset: 0,
	tickCap: "square",
	tickCount: null,
	tickMinStep: null,
	labels: !0,
	labelPadding: 4,
	labelFontSize: 10,
	labelLimit: 180,
	labelColor: "black",
	format: null,
	titleColor: "black",
	titleFont: "sans-serif",
	titleFontSize: 10,
	titlePadding: 3,
	grid: !1,
	gridCap: "butt",
	gridColor: "lightgray",
	gridDash: null,
	gridOpacity: 1,
	gridWidth: 1
};
function BS(e) {
	return `round(${e} / (30 + 55 * smoothstep(100, 700, ${e})))`;
}
var VS = { expr: BS("axisLength") }, HS = { tickCount: VS }, US = { tickCount: VS }, WS = {
	tickCount: { expr: "round(axisLength / 85)" },
	chromTicks: !0,
	chromTickSize: 18,
	chromTickWidth: 1,
	chromTickColor: "#989898",
	chromTickDash: [4, 2],
	chromTickDashOffset: 1,
	chromLabels: !0,
	chromLabelFontSize: 13,
	chromLabelFontWeight: "normal",
	chromLabelFontStyle: "normal",
	chromLabelColor: "black",
	chromLabelAlign: "left",
	chromLabelPadding: 7,
	chromGrid: !1,
	chromGridCap: "butt",
	chromGridColor: "gray",
	chromGridDash: [1, 5],
	chromGridOpacity: 1,
	chromGridWidth: 1
}, GS = { "igv-axis": {
	tickEndpoints: "only",
	labelFlush: !0,
	labelFlushOffset: -3,
	tickSize: 4,
	labelPadding: -1,
	domain: !0,
	grid: !1,
	title: null
} }, KS = "_legendLabelWidth", qS = "_legendSymbolSize", JS = "_legendStrokeWidth", YS = 200, XS = 256, ZS = 4, QS = 40, $S = 2, eC = {
	start: "left",
	middle: "center",
	end: "right"
}, tC = {
	start: "top",
	middle: "middle",
	end: "bottom"
}, nC = {
	fillOpacity: 0,
	shadowOpacity: 0,
	strokeOpacity: 0
};
function rC(e) {
	return {
		fill: e.backgroundFill,
		fillOpacity: e.backgroundFill ? e.backgroundFillOpacity ?? 1 : 0,
		stroke: e.backgroundStroke,
		strokeWidth: e.backgroundStrokeWidth,
		strokeOpacity: e.backgroundStroke ? e.backgroundStrokeOpacity ?? 1 : 0,
		shadowOpacity: 0
	};
}
function iC(e, t) {
	let n = e.title;
	if (!n) return;
	let r = e.titleFontSize ?? 11, i = e.titlePadding ?? 5, a = lC(e), o = Math.ceil(SC(e, t)) + i, s = e.titleAnchor ?? (a ? "middle" : "start"), c = hS(s);
	return {
		name: "title",
		width: a ? o : void 0,
		height: a ? { grow: 1 } : r + i,
		view: nC,
		data: { values: [{ label: n }] },
		transform: [{
			type: "truncateText",
			field: "label",
			limit: e.titleLimit,
			fontSize: r,
			font: e.titleFont,
			fontStyle: e.titleFontStyle,
			fontWeight: e.titleFontWeight
		}],
		mark: {
			type: "text",
			clip: !1,
			x: a ? cC(e) == "right" && o > 0 ? i / o : 0 : c,
			y: a ? 1 - c : .5,
			align: e.titleAlign ?? (a ? "left" : eC[s]),
			baseline: a ? tC[s] : "middle",
			color: e.titleColor,
			font: e.titleFont,
			fontStyle: e.titleFontStyle,
			fontWeight: e.titleFontWeight,
			size: r
		},
		encoding: { text: { field: "label" } }
	};
}
function aC(e, t, n, r = []) {
	let i = iC(e, n), a;
	return a = i ? cC(e) == "bottom" ? { vconcat: [t, i] } : cC(e) == "left" ? { hconcat: [i, t] } : cC(e) == "right" ? { hconcat: [t, i] } : { vconcat: [i, t] } : { vconcat: [t] }, {
		name: "legend_" + (e.orient ?? "right"),
		config: { mark: { tooltip: null } },
		padding: e.padding,
		resolve: { scale: Object.fromEntries(r.map((e) => [e, "forced"])) },
		spacing: 0,
		...a
	};
}
function oC(e) {
	return e.direction == "horizontal";
}
function sC(e) {
	return e.orient == "top" || e.orient == "bottom";
}
function cC(e) {
	return e.titleOrient ?? "top";
}
function lC(e) {
	let t = cC(e);
	return t == "left" || t == "right";
}
function uC(e) {
	return e.gradientStrokeColor === void 0 ? 0 : e.gradientStrokeWidth ?? 0;
}
function dC(e) {
	if (e !== void 0) return e == "transparent" ? { value: null } : { value: e };
}
function fC({ channel: e, dataType: t, horizontalPixelScale: n, verticalPixelScale: r, legend: i, symbolStyle: a }) {
	let o = a.encoding ?? {}, s = dC(i.symbolStrokeColor) ?? o.color ?? o.stroke ?? o.fill ?? dC(i.symbolBaseStrokeColor);
	return {
		name: "symbols",
		mark: {
			type: "rule",
			clip: !1,
			cullByVisibleRange: !1,
			opacity: a.mark?.opacity
		},
		encoding: {
			x: {
				field: "symbolX",
				type: "quantitative",
				scale: n,
				buildIndex: !1
			},
			x2: {
				field: "symbolX2",
				type: "quantitative",
				scale: n
			},
			y: {
				field: "labelY2",
				type: "quantitative",
				scale: r
			},
			y2: {
				field: "labelY2",
				type: "quantitative",
				scale: r
			},
			[e]: {
				field: "value",
				type: t,
				domainInert: !0
			},
			...s ? { color: s } : {},
			...o.opacity ? { opacity: o.opacity } : {}
		}
	};
}
function pC({ entries: e, binding: t, channel: n, symbolChannels: r = {}, symbolStyle: i = {}, symbolGeometry: a = "point", legend: o, format: s, dataType: c, context: l }) {
	let u = a == "stroke", d = o.labelAlign ?? "left", f = o.labelBaseline ?? "middle", p = o.labelFontSize ?? 10, m = /* @__PURE__ */ new Set([n, ...Object.keys(r)]), h = i.mark?.filled ?? n == "fill", g = new Set(m);
	g.has("color") && g.add(h ? "fill" : "stroke");
	let _ = { ...i.encoding };
	for (let [e, t] of [
		["opacity", o.symbolOpacity],
		["fill", o.symbolFillColor],
		["stroke", o.symbolStrokeColor],
		["size", o.symbolSize],
		["shape", o.symbolType],
		["strokeWidth", o.symbolStrokeWidth]
	]) t !== void 0 && !g.has(e) && (_[e] = e == "fill" || e == "stroke" ? dC(t) : { value: t });
	o.symbolFillColor !== void 0 && !g.has("fill") && !g.has("fillOpacity") && (_.fillOpacity ??= m.has("opacity") ? {
		field: "value",
		type: c,
		resolutionChannel: "opacity",
		domainInert: !0
	} : _.opacity ?? { value: i.mark?.fillOpacity ?? i.mark?.opacity ?? 1 }), i = {
		...i,
		encoding: _
	};
	let v = (e) => m.has(e) || m.has("color"), y = Object.fromEntries([["fill", dC(o.symbolBaseFillColor)], ["stroke", dC(o.symbolBaseStrokeColor)]].filter(([e, t]) => !v(e) && t !== void 0).map(([e, t]) => [e, t])), b = {
		domain: [0, { expr: "width" }],
		zero: !1,
		nice: !1
	}, x = {
		domain: [0, { expr: "height" }],
		zero: !1,
		nice: !1
	}, S = [u ? fC({
		channel: n,
		dataType: c,
		horizontalPixelScale: b,
		verticalPixelScale: x,
		legend: o,
		symbolStyle: i
	}) : {
		name: "symbols",
		mark: {
			type: "point",
			clip: !1,
			cullByVisibleRange: !1,
			filled: n == "fill",
			shape: o.symbolType ?? "circle",
			size: o.symbolSize,
			strokeWidth: o.symbolStrokeWidth ?? 1.5,
			...i.mark
		},
		encoding: {
			x: {
				field: "entryX",
				type: "quantitative",
				scale: b,
				buildIndex: !1
			},
			y: {
				field: "labelY2",
				type: "quantitative",
				scale: x
			},
			[n]: {
				field: "value",
				type: c,
				domainInert: !0
			},
			...y,
			...i.encoding,
			...Object.fromEntries(Object.entries(r).map(([e]) => [e, {
				field: "value",
				type: c,
				domainInert: !0
			}]))
		}
	}];
	return S.push({
		name: "labels",
		mark: {
			type: "text",
			clip: !1,
			cullByVisibleRange: !1,
			align: d,
			baseline: f,
			color: o.labelColor,
			font: o.labelFont,
			fontStyle: o.labelFontStyle,
			fontWeight: o.labelFontWeight,
			size: p
		},
		encoding: {
			x: {
				field: "labelX",
				type: "quantitative",
				scale: b,
				buildIndex: !1
			},
			y: {
				field: "labelY2",
				type: "quantitative",
				scale: x
			},
			text: { field: "label" }
		}
	}), t && S.push({
		name: "entries",
		mark: {
			type: "rect",
			tooltip: !1,
			cursor: "pointer",
			clip: !1,
			fillOpacity: 0,
			strokeWidth: 0,
			cullByVisibleRange: !1
		},
		encoding: {
			x: {
				field: "symbolX",
				type: "quantitative",
				scale: b,
				buildIndex: !1
			},
			x2: {
				expr: "datum.symbolX + datum.entryWidth",
				type: "quantitative",
				scale: b
			},
			y: {
				field: "entryY2",
				type: "quantitative",
				scale: x
			},
			y2: {
				expr: "datum.entryY2 - datum.entryHeight",
				type: "quantitative",
				scale: x
			}
		}
	}), aC(o, {
		name: "legendBody",
		height: { grow: 1 },
		view: nC,
		resolve: { scale: {
			x: "excluded",
			y: "excluded"
		} },
		data: e ? { values: e } : { lazy: {
			type: "legendEntries",
			channel: n,
			dataType: c,
			format: s,
			values: o.values,
			sizeMode: u ? "strokeWidth" : "area"
		} },
		transform: [
			{
				type: "truncateText",
				field: "label",
				limit: o.labelLimit,
				fontSize: p,
				font: o.labelFont,
				fontStyle: o.labelFontStyle,
				fontWeight: o.labelFontWeight
			},
			{
				type: "measureText",
				field: "label",
				as: KS,
				fontSize: p,
				font: o.labelFont,
				fontStyle: o.labelFontStyle,
				fontWeight: o.labelFontWeight
			},
			{
				type: "packLegendLabels",
				labelWidth: KS,
				columns: o.columns,
				symbolSize: u ? o.symbolSize : n == "size" ? qS : o.symbolSize,
				symbolStrokeWidth: u ? JS : o.symbolStrokeWidth,
				labelOffset: o.labelOffset,
				fontSize: p,
				rowPadding: o.rowPadding,
				columnPadding: o.columnPadding,
				symbolOffset: o.symbolOffset,
				yOffset: 0,
				yExtent: { expr: "height" },
				direction: o.direction ?? "vertical"
			}
		],
		layer: S
	}, l, [n, ...Object.keys(r)]);
}
function mC({ channel: e, legend: t, format: n, logarithmic: r, context: i, binding: a }) {
	let o = oC(t), s = t.gradientThickness ?? 12, c = t.gradientStrokeWidth ?? 0, l = uC(t), u = l > 0, d = t.gradientLength === void 0 ? {
		grow: 1,
		minPx: QS + l
	} : t.gradientLength + l, f = o ? "center" : t.labelAlign ?? "left", p = o ? "top" : t.labelBaseline ?? "middle", m = t.labelFontSize ?? 10, h = t.labelOffset ?? 4, g = {
		domain: [0, { expr: o ? "height" : "width" }],
		zero: !1,
		nice: !1
	}, _ = {
		domain: [0, 1],
		domainTransition: !1,
		zero: !1,
		nice: !1
	}, v = m, y = v + h, b = y + ZS, x = b, S = x + s, C = s, w = s + ZS, T = w + h, E = o ? "x" : "y", D = o ? "width" : "height", O = E + "2", k = o ? "y" : "x", A = k + "2", ee = o ? x : 0, te = o ? S : s, j = (e, t, n = !1) => ({
		...typeof e == "string" ? { field: e } : { datum: e },
		type: "quantitative",
		scale: t,
		...n ? { buildIndex: !1 } : {}
	}), ne = { lazy: {
		type: "legendGradientTicks",
		channel: e,
		count: t.tickCount ?? (r && !t.values ? { expr: `${D} > 0 ? ${BS(D)} : 5` } : void 0),
		format: n,
		values: t.values
	} }, M = [{
		name: "gradientRamp",
		mark: {
			type: "rect",
			clip: !1,
			opacity: t.gradientOpacity,
			...a ? {
				cursor: o ? "text" : "vertical-text",
				tooltip: !1
			} : {}
		},
		encoding: {
			[E]: j(o ? "position0" : "position1", _, E == "x"),
			[O]: j(o ? "position1" : "position0", _),
			[k]: j(ee, g, k == "x"),
			[A]: j(te, g),
			[e]: {
				field: "value",
				type: "quantitative",
				domainInert: !0
			}
		}
	}, {
		name: "gradientGuide",
		data: ne,
		layer: [{
			name: "gradientTicks",
			mark: {
				type: "rule",
				clip: !1
			},
			encoding: {
				[E]: j("position", _, E == "x"),
				[O]: j("position", _),
				[k]: j(o ? y : C, g, k == "x"),
				[A]: j(o ? b : w, g)
			}
		}, {
			name: "gradientLabels",
			transform: [
				{
					type: "filter",
					expr: "datum.label"
				},
				{
					type: "truncateText",
					field: "label",
					limit: t.labelLimit,
					fontSize: m,
					font: t.labelFont,
					fontStyle: t.labelFontStyle,
					fontWeight: t.labelFontWeight
				},
				{
					type: "measureText",
					field: "label",
					as: KS,
					fontSize: m,
					font: t.labelFont,
					fontStyle: t.labelFontStyle,
					fontWeight: t.labelFontWeight
				}
			],
			mark: {
				type: "text",
				clip: !1,
				align: f,
				baseline: p,
				color: t.labelColor,
				font: t.labelFont,
				fontStyle: t.labelFontStyle,
				fontWeight: t.labelFontWeight,
				size: m
			},
			encoding: {
				[E]: j("position", _, E == "x"),
				[k]: j(o ? v : T, g, k == "x"),
				text: { field: "label" }
			}
		}]
	}];
	a && M.push({
		...NS(a),
		encoding: {
			[E]: {
				datum: { expr: o ? "legendBrush.start" : "legendBrush.end" },
				type: "quantitative",
				scale: _
			},
			[O]: {
				datum: { expr: o ? "legendBrush.end" : "legendBrush.start" },
				type: "quantitative",
				scale: _
			},
			[k]: j(ee, g),
			[A]: j(te, g)
		}
	}), u && M.push({
		name: "gradientBorder",
		data: { values: [{}] },
		mark: {
			type: "rect",
			clip: !1,
			fillOpacity: 0,
			stroke: t.gradientStrokeColor,
			strokeWidth: c
		},
		encoding: {
			[E]: j(0, _, E == "x"),
			[O]: j(1, _),
			[k]: j(ee, g, k == "x"),
			[A]: j(te, g)
		}
	});
	let re = {
		name: "gradientBody",
		padding: l / 2,
		width: o ? d : void 0,
		height: o ? { grow: 1 } : d,
		view: nC,
		resolve: { scale: {
			x: "excluded",
			y: "excluded"
		} },
		data: { lazy: {
			type: "legendGradient",
			channel: e,
			count: XS
		} },
		layer: M
	}, ie = {
		name: "gradientSelectionFeedback",
		height: 20,
		data: { values: [{}] },
		transform: [{
			type: "formula",
			expr: "legendBrush.label",
			as: "label"
		}, {
			type: "truncateText",
			field: "label",
			limit: { expr: "width" },
			fontSize: m,
			font: t.labelFont,
			fontStyle: t.labelFontStyle,
			fontWeight: t.labelFontWeight
		}],
		mark: {
			type: "text",
			align: "left",
			baseline: "middle",
			size: m,
			color: t.labelColor,
			font: t.labelFont,
			fontStyle: t.labelFontStyle,
			fontWeight: t.labelFontWeight
		},
		encoding: {
			x: { value: 0 },
			y: { value: .5 },
			text: { field: "label" }
		}
	};
	return aC(t, a && t.selectionLabel !== !1 ? {
		vconcat: [re, ie],
		spacing: 0,
		resolve: { scale: { [e]: "forced" } }
	} : re, i, [e]);
}
var hC = class extends Ji {
	#e = [];
	#t;
	#n;
	#r;
	#i = [];
	#a;
	#o;
	constructor(e, t, n, r, i, a, o, s) {
		super({ layer: [] }, a, o, s, "legend_region_" + e), this.needsAxes = {
			x: !1,
			y: !1
		}, this.orient = e, this.#a = t, this.#o = n, this.#n = r, this.#t = i, Vr(this, { skipSubtree: !0 }), Pr(this, { skipSubtree: !0 });
	}
	addLegendView(e) {
		e.layoutParent = this, this.#e.push(e);
	}
	#s() {
		let e = this.#e.filter((e) => e.isActive());
		return (this.#i.length !== e.length || e.some((e, t) => e !== this.#i[t])) && (this.#r = void 0), e;
	}
	prepareLayoutSize(e, t) {
		if (!this.#n) return !1;
		let n = this.#s(), r = this.#o == "horizontal", i = n.map((e) => {
			let t = e.getSize();
			return r ? t.width : t.height;
		}), a = hr(i, r ? e : t, { spacing: this.#t }), o = !gC(this.#r, a);
		return this.#r = a, this.#i = n, o;
	}
	[Symbol.iterator]() {
		return this.#e.values();
	}
	isActive() {
		return this.#e.some((e) => e.isActive());
	}
	getSize() {
		let e = this.#s();
		if (!e.length) {
			let e = {
				px: 0,
				grow: 0
			};
			return new Br(e, e);
		}
		let t = this.#o == "horizontal", n = e.map((e) => e.getSize()), r = n.map((e) => t ? e.width : e.height), i = n.map((e) => t ? e.height : e.width), a = (e) => Or([...e, { px: (e.length - 1) * this.#t }]), o = this.#n && this.#r && this.#r.length > 1, s = o ? {
			grow: 1,
			minPx: 0
		} : a(r), c = o ? a(this.#r.map((e) => xr(e.map((e) => i[e])))) : xr(i);
		return t ? new Br(s, c) : new Br(c, s);
	}
	getPerpendicularSize() {
		return this.orient === "top" || this.orient === "bottom" ? this.getHeight() : this.getWidth();
	}
	getWidth() {
		return gr(this.getSize().width);
	}
	getHeight() {
		return gr(this.getSize().height);
	}
	getOffset() {
		return Math.max(0, ...this.#s().map((e) => e.getOffset()));
	}
	getAnchor() {
		return this.#a;
	}
	getParallelSize() {
		if (!this.#s().length) return 0;
		if (this.#n && this.#r && this.#r.length > 1) return;
		let e = this.getSize(), t = this.orient == "top" || this.orient == "bottom" ? e.width : e.height;
		if (pr(t) !== void 0) return gr(t);
	}
	isPickingSupported() {
		return this.#e.some((e) => e.isPickingSupported());
	}
	arrange(e, t, n = {}) {
		if (super.arrange(e, t, n), !this.isConfiguredVisible()) return;
		e.pushView(this, t);
		let r = this.#s(), i = this.#o == "horizontal", a = r.map((e) => e.getSize()), o = a.map((e) => i ? e.width : e.height), s = a.map((e) => i ? e.height : e.width), c = this.#r ?? [r.map((e, t) => t)], l = c.map((e) => xr(e.map((e) => s[e]))), u = yr(l, i ? t.height : t.width, { spacing: this.#t });
		for (let [a, l] of c.entries()) {
			let c = l.map((e) => o[e]), d = i ? t.width : t.height, f = c.every((e) => pr(e) !== void 0) ? Cr(c, { spacing: this.#t }) : d, p = hS(this.#a) * Math.max(0, d - f), m = yr(c, f, {
				spacing: this.#t,
				offset: p,
				devicePixelRatio: e.getDevicePixelRatio()
			}), h = u[a];
			for (let [a, o] of l.entries()) {
				let c = r[o], l = m[a], u = gr(s[o]), d = c.legendProps.title != null && cC(c.legendProps) == "top" ? 0 : Math.max(0, (h.size - u) / 2), f = i ? new L(() => t.x + l.location, () => t.y + h.location + d, () => l.size, () => u) : new L(() => t.x + h.location + d, () => t.y + l.location, () => u, () => l.size);
				c.arrange(e, f, n);
			}
		}
		e.popView(this);
	}
	propagateInteraction(e) {
		e.target = this, Xb(this, e, () => {
			this.#s().find((t) => t.coords?.containsPoint(e.point.x, e.point.y))?.propagateInteraction(e);
		});
	}
};
function gC(e, t) {
	return e?.length == t.length && e.every((e, n) => e.length == t[n].length && e.every((e, r) => e == t[n][r]));
}
var _C = class extends Ji {
	#e;
	#t;
	#n;
	#r;
	#i = [];
	#a;
	#o = () => !0;
	#s;
	#c = 0;
	#l = [];
	#u = /* @__PURE__ */ new Set();
	#d = !1;
	constructor({ entries: e, binding: t, channel: n, symbolChannels: r, symbolStyle: i, symbolGeometry: a, type: o, legend: s, format: c, dataType: l }, u, d, f, p) {
		let m = o == "gradient" ? mC({
			binding: t,
			channel: n,
			legend: s,
			format: c,
			logarithmic: ht(f.getScaleResolution(n)?.getResolvedScaleType()),
			context: u
		}) : pC({
			entries: e,
			binding: t,
			channel: n,
			symbolChannels: r,
			symbolStyle: i,
			symbolGeometry: a,
			legend: s,
			format: c,
			dataType: l,
			context: u
		});
		super(m, u, d, f, "legend_" + (s.orient ?? "right"), p), this.needsAxes = {
			x: !1,
			y: !1
		}, this.#e = t, this.#t = c, this.legendProps = s, this.#a = o ?? "symbol", this.#n = bC(this.#a, this.legendProps), Vr(this, { skipSubtree: !0 }), Pr(this, { skipSubtree: !0 });
	}
	async initializeChildren() {
		let e = { ...this.spec };
		delete e.name;
		let t = lS(this.getConfigScopes(), rC(this.legendProps));
		for (let [e, n] of Object.entries({
			background: uS(t),
			backgroundStroke: dS(t)
		})) n && this.#i.push(new X(n, this.context, this, this, e));
		this.#r = await this.context.createOrImportView(e, this, this, this.getNextAutoName("legend"), void 0, { layoutSizeParams: "force" }), Vr(this.#r, { skipSubtree: !0 }), Pr(this.#r, { skipSubtree: !0 }), this.#e && (this.#a === "gradient" ? PS : RS)(this, this.#e, this.getDescendants().filter((e) => e instanceof X), this.#t), this.#l = [];
		for (let e of this.getDescendants()) e instanceof X && (e.name === "labels" || e.name === "gradientLabels") && this.#l.push(e);
		this.#l.length > 0 && this.registerDisposer(this._addBroadcastHandler("subtreeDataReady", () => this.#g())), this.#c = this.getStackedParallelSize();
	}
	*[Symbol.iterator]() {
		yield* this.#i, this.#r && (yield this.#r);
	}
	getSize() {
		if (!this.isActive()) return new Br({
			px: 0,
			grow: 0
		}, {
			px: 0,
			grow: 0
		});
		let e = oC(this.legendProps), t = { px: this.getPerpendicularSize() }, n = this.#p() ? this.#f() : { px: this.getStackedParallelSize() };
		return (e ? new Br(n, t) : new Br(t, n)).addPadding(this.getPadding());
	}
	#f() {
		if (!this.#r) return {
			grow: 1,
			minPx: QS
		};
		let e = this.#r.getSize();
		return oC(this.legendProps) ? e.width : e.height;
	}
	#p() {
		return this.#m() && oC(this.legendProps) == sC(this.legendProps);
	}
	#m() {
		return this.#a == "gradient" && this.legendProps.gradientLength === void 0;
	}
	getPerpendicularSize() {
		return this.#e?.select.type === "interval" && this.legendProps.selectionLabel !== !1 ? oC(this.legendProps) ? this.#n + 20 : Math.max(110, this.#n) : this.#n;
	}
	getOffset() {
		return this.legendProps.offset ?? 0;
	}
	setActivePredicate(e) {
		this.#o = e;
	}
	isActive() {
		return super.isConfiguredVisible() && this.#o();
	}
	getStackedParallelSize() {
		let e = this.#s ?? vC(this.#l);
		return xC(this.legendProps, this.#a, e, this.context) + (this.#e?.select.type === "interval" && this.legendProps.selectionLabel !== !1 && !oC(this.legendProps) ? 20 : 0);
	}
	#h() {
		this.#d || (this.#d = !0, queueMicrotask(() => {
			this.#d = !1, this.#_();
		}));
	}
	#g() {
		for (let e of this.#l) {
			let t = e.getDataReadout();
			t && !this.#u.has(t) && (this.#u.add(t), this.registerDisposer(t.observe(() => this.#h())), t.completed && this.#h());
		}
	}
	#_() {
		let e = vC(this.#l);
		if (e === void 0) return;
		let t = this.#c;
		this.#s = e;
		let n = yC(this.legendProps, this.#a, e, this.context), r = n >= this.#n + $S, i = this.getStackedParallelSize(), a = Math.abs(i - t) >= $S;
		(r || a) && (r && (this.#n = n), this.#c = i, this.invalidateSizeCache(), this.context.requestLayoutReflow());
	}
	suspendLayoutDataUpdates() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.getDescendants()) {
			let n = t.getDataSource();
			n && "suspendRangeUpdates" in n && e.add(n);
		}
		let t = Array.from(e).map((e) => e.suspendRangeUpdates());
		return () => {
			for (let e of t) e();
		};
	}
	isPickingSupported() {
		return !!this.#e;
	}
	getParentGridChromePolicy() {
		return {
			axes: !1,
			background: !1
		};
	}
	arrange(e, t, n = {}) {
		if (super.arrange(e, t, n), this.isActive()) {
			e.pushView(this, t);
			for (let r of this.#i) r.arrange(e, t, n);
			this.#r?.arrange(e, t.shrink(this.getPadding()), n), e.popView(this);
		}
	}
	propagateInteraction(e) {
		Xb(this, e, () => this.#r?.propagateInteraction(e));
	}
};
function vC(e) {
	let t = 0, n = 0, r = 0, i = !1;
	for (let a of e) {
		let e = a.getDataReadout();
		if (!e?.completed) return;
		i = !0, e.visitData((e) => {
			t = Math.max(t, Number(e[KS]) || 0), n = Math.max(n, (Number(e.labelX) || 0) + (Number(e[KS]) || 0)), r = Math.max(r, Number(e.labelY) || 0);
		});
	}
	return i ? {
		maxWidth: Math.ceil(t),
		maxX: Math.ceil(n),
		maxY: Math.ceil(r)
	} : void 0;
}
function yC(e, t, n, r) {
	let i = oC(e), a = lC(e), o = bC(t, e), s = e.labelOffset ?? 4, c = i ? t == "gradient" ? o : n.maxY + (e.labelFontSize ?? 10) / 2 : t == "gradient" ? (e.gradientThickness ?? 12) + uC(e) + ZS + s + n.maxWidth : n.maxX || Math.sqrt(e.symbolSize ?? 100) + (e.symbolStrokeWidth ?? 1.5) + s + n.maxWidth, l = e.title ? i ? (e.titleFontSize ?? 11) + (a ? 0 : e.titlePadding ?? 5) : SC(e, r) + (a ? e.titlePadding ?? 5 : 0) : 0, u = i === a ? Math.max(c, l) : c + l;
	return Math.ceil(i ? Math.max(o, u) : Math.max(o, u, l));
}
function bC(e, t) {
	return e == "gradient" && oC(t) ? (t.labelFontSize ?? 10) + (t.labelOffset ?? 4) + ZS + (t.gradientThickness ?? 12) + uC(t) + 2 : 0;
}
function xC(e, t, n, r) {
	let i = lC(e), a = e.title ? (i ? SC(e, r) : e.titleFontSize ?? 11) + (e.titlePadding ?? 5) : 0, o = (t) => oC(e) == i ? Math.ceil(a + t) : Math.ceil(Math.max(a, t));
	if (t == "gradient") return o((e.gradientLength ?? YS) + uC(e));
	if (n) {
		let t = e.labelFontSize ?? 10;
		return o(oC(e) ? n.maxX : n.maxY + t / 2);
	}
	return o(Math.sqrt(e.symbolSize ?? 100) + (e.symbolStrokeWidth ?? 1.5));
}
function SC(e, t) {
	if (!e.title) return 0;
	let n = Xp(t.textMetrics, {
		font: e.titleFont,
		fontStyle: e.titleFontStyle,
		fontWeight: e.titleFontWeight
	}), r = e.titleFontSize ?? 11;
	return Zp(n, Tf(e.title, e.titleLimit, (e, t) => n.measureWidth(e, t), r, "..."), r).width;
}
//#endregion
//#region ../core/src/view/gridView/gridChildLegends.js
var CC = [
	"color",
	"fill",
	"stroke",
	"opacity",
	"fillOpacity",
	"strokeOpacity",
	"strokeWidth",
	"shape"
], wC = /* @__PURE__ */ new Set([
	"backgroundFill",
	"backgroundStroke",
	"gradientStrokeColor",
	"labelColor",
	"titleColor",
	"symbolFillColor",
	"symbolStrokeColor",
	"symbolBaseFillColor",
	"symbolBaseStrokeColor",
	"symbolOpacity"
]), TC = /* @__PURE__ */ new Set([
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
]), EC = /* @__PURE__ */ new Set([
	"left",
	"right",
	"top",
	"bottom",
	...TC
]);
function DC(e) {
	let t = e.legendProps.orient ?? "right";
	return TC.has(t);
}
function OC(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) n.visit((e) => {
		t.has(e) || t.set(e, t.size);
	});
	return t;
}
function kC(e) {
	return String(e.legend.title ?? e.field ?? e.channel).toLocaleLowerCase();
}
function AC(e) {
	let t = OC(e), n = [];
	for (let t of e) for (let e of Object.values(t.resolutions.legend)) for (let r of e.getLegendDefs()) n.push({
		definition: r,
		resolution: e,
		owner: t
	});
	return n.sort((e, n) => (t.get(e.definition.view) ?? 2 ** 53 - 1) - (t.get(n.definition.view) ?? 2 ** 53 - 1) || kC(e.definition).localeCompare(kC(n.definition)) || e.definition.channel.localeCompare(n.definition.channel)), n;
}
function jC(e, t) {
	if (e && "condition" in e) {
		let n = mn(e.condition);
		for (let e of n) if (Nt(xe(at(e, t))) && "value" in e) return { value: e.value };
	}
	return ut(e) ? { value: e.value } : void 0;
}
function MC(e) {
	return typeof e == "string" || i(e);
}
function NC(e, t, n, r) {
	MC(n.fill) && !t.has("fill") && (e.fill = { value: n.fill }), MC(n.stroke) && !t.has("stroke") && (e.stroke = { value: n.stroke }), MC(n.color) && !t.has("color") && (n.filled ? (!t.has("fill") && !e.fill && (e.fill = { value: n.color }), !t.has("stroke") && !e.stroke && (e.stroke = { value: null }), !t.has("strokeWidth") && !MC(n.stroke) && r.symbolStrokeColor === void 0 && (e.strokeWidth = { value: 0 })) : (!t.has("stroke") && !e.stroke && (e.stroke = { value: n.color }), !t.has("fill") && !e.fill && (e.fill = { value: n.color }), !t.has("fillOpacity") && r.symbolFillColor === void 0 && (e.fillOpacity = { value: 0 })));
}
function PC(e, t) {
	return !!Lt(e.spec.encoding?.[t]);
}
function FC(e, t, n) {
	[
		"color",
		"fill",
		"stroke"
	].some((e) => !t.has(e) && PC(n, e)) && !t.has("fill") && (e.fill = { value: Mn(n.getConfigScopes(), "rule", void 0).color ?? "black" });
}
function IC(e, t, n, r) {
	let i = /* @__PURE__ */ new Set([e, ...Object.keys(t)]), a = {
		mark: {},
		encoding: {}
	}, o = n.mark.properties, s = a.encoding, c = a.mark;
	for (let e of [
		"filled",
		"opacity",
		"fillOpacity",
		"strokeOpacity",
		"strokeWidth",
		"shape"
	]) o[e] !== void 0 && Object.assign(c, { [e]: o[e] });
	c.shape === void 0 && n.getMarkType() == "rect" && (c.shape = "square"), NC(s, i, o, r), FC(s, i, n);
	let l = n.spec.encoding?.color, u = o.filled, d = jC(l, n.spec.predicates ?? {});
	d && !i.has("color") && (u ? (s.fill = d, s.stroke = { value: null }, r.symbolStrokeColor === void 0 && (s.strokeWidth = { value: 0 })) : (s.stroke = d, s.fill = d, r.symbolFillColor === void 0 && (s.fillOpacity = { value: 0 })));
	for (let e of CC) {
		if (e == "color" || i.has(e)) continue;
		let t = n.spec.encoding?.[e], r = jC(t, n.spec.predicates ?? {});
		r && (s[e] = r);
	}
	if (e == "size" && n.getMarkType() == "rule") {
		let e = jC(n.mark.encoding.fill, n.spec.predicates ?? {}) ?? s.fill;
		e && (s.color = e);
	}
	return a;
}
function LC(e) {
	if (!EC.has(e)) throw Error(`Invalid legend orientation "${e}"!`);
}
function RC(e, t, n) {
	let r = m(t.paramRuntime, e.orient, "Reactive legend orient changes are not supported.", n);
	return r !== void 0 && LC(r), r === e.orient ? e : {
		...e,
		orient: r
	};
}
async function zC(e, t) {
	let n = e.view, r = [], a = (e, t) => {
		if (!i(e)) return e;
		let n = "__legend_style_" + r.length;
		return r.push({
			name: n,
			expr: e.expr,
			runtime: t
		}), { expr: n };
	}, o = [], s, c = RC(e.legend, n, (e) => o.push(e)), l = {}, u = {};
	for (let [e, t] of Object.entries(c)) wC.has(e) ? l[e] = a(t, n.paramRuntime) : u[e] = t;
	let d = Object.assign(T(n.paramRuntime, u, (e) => {
		if (e.has("disable")) {
			if (!s) throw Error("Legend has not been initialized!");
			s.invalidateSizeCache(), s.context.requestLayoutReflow();
		}
	}, (e) => o.push(e)), l), f = e.scaleResolution.getOrderedMembers()[0].view, p = e.type == "symbol" ? IC(e.channel, e.symbolChannels ?? {}, f, d) : void 0;
	if (p) {
		let e = p.mark;
		for (let [t, n] of Object.entries(e)) e[t] = a(n, f.paramRuntime);
		let t = p.encoding;
		for (let [e, n] of Object.entries(t)) t[e] = {
			...n,
			value: a(n.value, f.paramRuntime)
		};
	}
	s = new _C({
		channel: e.channel,
		type: e.type,
		symbolChannels: e.symbolChannels,
		symbolGeometry: e.symbolGeometry,
		symbolStyle: p,
		legend: d,
		format: e.format,
		dataType: e.dataType,
		binding: e.binding
	}, t.context, t, n);
	for (let e of o) s.registerDisposer(e);
	for (let { name: e, expr: t, runtime: n } of r) s.paramRuntime.registerScopedExpression(e, t, n);
	return await s.initializeChildren(), s;
}
async function BC(e, t, n, r, i) {
	for (let { definition: a, resolution: o, owner: s } of AC(t)) {
		if (!r(s, o)) continue;
		let t = await zC(a, n);
		i && !i(t, s) ? t.disposeSubtree() : VC(e, t, o);
	}
}
function VC(e, t, n) {
	let r = t.legendProps.orient ?? "right", i = e[r];
	if (!i) {
		let { anchor: n, direction: a, wrap: o } = Qg(t.layoutParent.getConfigScopes(), r);
		i = new hC(r, n, a, o, t.legendProps.spacing ?? 0, t.context, t.layoutParent, t.dataParent), e[r] = i;
	}
	t.setActivePredicate(() => !t.legendProps.disable && n.hasVisibleNonChromeMember()), i.addLegendView(t);
}
function HC(e, t, n, r) {
	let i = !1;
	for (let a of Object.values(e)) {
		let e = a.orient === "left" || a.orient === "right", o = a.prepareLayoutSize(t, r && e ? Infinity : n);
		i ||= o;
	}
	return i;
}
function UC(e) {
	for (let t of Object.values(e)) t.disposeSubtree();
}
function WC(e, t) {
	let n = e[t];
	return n?.isActive() ? n.getPerpendicularSize() + n.getOffset() : 0;
}
//#endregion
//#region ../core/src/view/gridView/legendCollection.js
function GC(e) {
	return KC(e.getDescendants());
}
function KC(e) {
	return e.filter((e) => !Wr(e) && Object.keys(e.resolutions.legend).length > 0);
}
function qC(e, t) {
	for (let n of e.getDataAncestors()) {
		let e = n.getConfiguredResolution(t, "legend") ?? n.getConfiguredResolution("default", "legend");
		if (e == "excluded") return;
		if (e == "collected") return n;
	}
}
//#endregion
//#region ../core/src/ruler/rulerDisabled.js
function JC(e) {
	let { config: t, paramRuntime: n, paramName: r, channels: a } = e, o = i(t.disabled) ? n.createExpression(t.disabled) : fe(t.disabled ?? !1), s = () => {
		let t = e.disabled;
		e.disabled = !!o(), e.disabled && !t && n.setValue(r, b(a));
	}, c = o.subscribe(s);
	return s(), c;
}
//#endregion
//#region ../core/src/view/scaleProjection.js
function YC(e, t) {
	return t.length === 1 && (Ue(e.spec) && t[0] === "x" || et(e.spec) && t[0] === "y");
}
function XC(e, t, n, r) {
	let i = e.getOrderedMembers().filter(({ view: e }) => !c(e) && !e.getLayoutAncestors().some((e) => e.layoutParent instanceof Hw && e.layoutParent.getAnnotationLayer() === e) && e.isVisible() && (!r || e.getLayoutAncestors().includes(r))).map(({ view: e }) => e.coords).filter((e) => e !== void 0 && e.width > 0 && e.height > 0);
	if (i.length === 0) return n;
	let a = Math.min(...i.map((e) => t === "x" ? e.x : e.y)), o = Math.max(...i.map((e) => t === "x" ? e.x2 : e.y2));
	return t === "x" ? n.modify({
		x: a,
		width: o - a
	}) : n.modify({
		y: a,
		height: o - a
	});
}
function ZC(e, t, n) {
	let { view: r } = e, i = t[0];
	return YC(r, t) && r instanceof Hw ? r.getTrackPlotGeometry(i)?.content ?? r.coords : e.getProjectionCoords(i, n);
}
//#endregion
//#region ../core/src/ruler/rulerCoordinate.js
function QC(e, t) {
	return t === "integer" ? !0 : t === "auto" ? e === "index" || e === "locus" : !1;
}
function $C(e, t, n = "auto") {
	if (e == null) return null;
	let r = t.getResolvedScaleType(), i = e;
	return QC(r, n) && (i = r === "index" || r === "locus" ? Math.floor(e) : Math.round(e)), r === "locus" && t.toComplex ? t.toComplex(i) : i;
}
//#endregion
//#region ../core/src/ruler/rulerMouseEventController.js
var ew = class {
	constructor(e, t, n, r, i, a = e.view.paramRuntime) {
		this.gridChild = e, this.paramName = t, this.config = n, this.channels = r, this.scaleResolutions = i, this.paramRuntime = a, this.#t = a.findValue(t), this.#e = new ES(e.view), this.eventConfig = Pt(n.on ?? "mousemove"), ae(this.eventConfig, ["mousemove", "mousedown"], `Ruler param "${t}" currently supports only "mousemove" and "mousedown" in "on".`), this.eventPredicate = ke(this.eventConfig, jt(a, n, "on")), this.clear = n.clear ?? (this.eventConfig.type === "mousemove" && "mouseleave"), this.disposeDisabled = JC(this), this.#i();
	}
	#e;
	eventConfig;
	eventPredicate;
	clear;
	disabled = !1;
	dragging = !1;
	#t;
	#n = () => !1;
	#r(e, t, n) {
		this.#e.add(e, (e) => {
			this.disabled || t(e);
		}, n);
	}
	dispose() {
		this.#n(), this.disposeDisabled(), this.#e.dispose();
	}
	#i() {
		this.eventConfig.type === "mousemove" ? this.#a() : this.#o(), this.clear !== "mouseup" && !this.eventConfig.filter && this.#r("touchtap", (e) => this.#u(this.#c(e.point)));
		let { touchDrag: e } = this.config, t = e === void 0 && this.eventConfig.type === "mousedown" && !this.eventConfig.filter;
		if (e || t) {
			let n = i(e) ? this.paramRuntime.createExpression(e) : () => e;
			this.#r("touchdragstart", (e) => {
				let r = e.uiEvent;
				"activeEvent" in r && !e.stopped && (t || n()) && (!r.ruler || !t && !r.ruler.overridesPan) && (r.ruler = {
					start: () => this.#s(e, r.activeEvent),
					overridesPan: !t
				});
			});
		}
	}
	#a() {
		if (this.#r("mousemove", (e) => {
			this.eventPredicate(e.proxiedMouseEvent) && this.#u(this.#c(e.point));
		}), this.clear === "mouseleave") this.#r("mouseleave", (e) => {
			e.pointedViews.has(this.gridChild.view) || this.#l();
		});
		else if (this.clear !== !1) throw Error(`Ruler param "${this.paramName}" currently supports only "mouseleave" or false in "clear" for mousemove rulers.`);
	}
	#o() {
		if (this.#r("mousedown", (e) => {
			e.mouseEvent.button === 0 && this.eventPredicate(e.proxiedMouseEvent) && this.#s(e);
		}), this.clear === "mouseleave") this.#r("mouseleave", (e) => {
			!this.dragging && !e.pointedViews.has(this.gridChild.view) && this.#l();
		});
		else if (this.clear !== !1 && this.clear !== "mouseup") throw Error(`Ruler param "${this.paramName}" currently supports only "mouseleave", "mouseup", or false in "clear" for mousedown rulers.`);
	}
	#s(e, t) {
		e.stopPropagation(), this.#n(), this.dragging = !0;
		let n = ZC(this.gridChild, this.channels, e.point), r = t ?? e.mouseEvent, i = (e) => {
			let t = lx.fromCanvasEvent(e);
			this.#u(this.#c(t, n));
		};
		return this.#n = cx(r, {
			onMove: i,
			capture: !t,
			onFinish: (e) => {
				this.dragging = !1, (e || t) && this.clear === "mouseup" && this.#l();
			}
		}), i(r), this.#n;
	}
	#c(e, t = ZC(this.gridChild, this.channels, e)) {
		let n = b(this.channels), r = t.normalizePoint(e.x, e.y, !0);
		for (let e of this.channels) {
			let i = this.scaleResolutions[e], a = En(i.getScale(), e === "x" ? r.x : r.y, e === "x" ? t.width : t.height);
			n.values[e] = $C(a, i, this.config.snap ?? "auto");
		}
		return n;
	}
	#l() {
		this.paramRuntime.findValue(this.paramName) === this.#t && this.#u(b(this.channels));
	}
	#u(e) {
		this.disabled || (this.#t = e, this.paramRuntime.setValue(this.paramName, e));
	}
}, tw = class {
	constructor(e, t, n, r, i, a = e.view.paramRuntime) {
		if (n.on !== void 0) throw Error(`Ruler param "${t}" with source "viewport" must not define "on".`);
		this.gridChild = e, this.paramName = t, this.config = n, this.channels = r, this.scaleResolutions = i, this.paramRuntime = a, this.listeners = [], this.disposeDisabled = JC(this), this.update(), this.#e();
	}
	listeners;
	disabled = !1;
	#e() {
		for (let e of this.channels) {
			let t = this.scaleResolutions[e], n = () => this.update();
			t.addEventListener("domain", n), t.addEventListener("range", n), this.listeners.push({
				scaleResolution: t,
				type: "domain",
				listener: n
			}, {
				scaleResolution: t,
				type: "range",
				listener: n
			});
		}
	}
	dispose() {
		this.disposeDisabled();
		for (let { scaleResolution: e, type: t, listener: n } of this.listeners) e.removeEventListener(t, n);
		this.listeners = [];
	}
	update() {
		if (this.disabled) return;
		let e = b(this.channels);
		for (let t of this.channels) {
			let n = this.scaleResolutions[t], r = n.getScale().invert(.5);
			e.values[t] = $C(r, n, this.config.snap ?? "auto");
		}
		this.paramRuntime.setValue(this.paramName, e);
	}
};
//#endregion
//#region ../core/src/view/gridView/rulerOverlay.js
function nw({ paramName: e, channels: t, display: n = "line", mark: r = {} }) {
	let { opacity: i, ...a } = r, o = {
		name: "rulerOverlay_" + e,
		domainInert: !0,
		opacity: i ?? (n === "band" ? 1 : .8),
		resolve: { scale: {
			x: "forced",
			y: "forced"
		} },
		data: { values: [{}] },
		transform: [{
			type: "filter",
			expr: sw(e, t)
		}],
		encoding: {},
		layer: []
	};
	if (n === "band") {
		let n = o.encoding;
		for (let r of t) o.encoding[r] = ow(cw(e, r)), n[r + "2"] = ow(lw(e, r));
		o.layer.push({
			name: "rulerOverlayBand",
			mark: {
				type: "rect",
				clip: !0,
				fill: "black",
				fillOpacity: .15,
				stroke: "black",
				strokeWidth: 1,
				opacity: 1,
				...a,
				tooltip: null
			}
		});
	} else for (let r of t) {
		let i = ow(cw(e, r));
		n === "center" && (i.band = .5);
		let s = {
			name: "rulerOverlayRule" + r.toUpperCase(),
			mark: {
				type: "rule",
				clip: !0,
				color: a.stroke ?? "black",
				size: a.strokeWidth ?? 1,
				strokeDash: a.strokeDash,
				opacity: 1,
				tooltip: null
			}
		};
		t.length === 1 ? o.encoding[r] = i : s.encoding = { [r]: i }, o.layer.push(s);
	}
	return o;
}
function rw({ paramName: e, channels: t, display: n, mark: r, context: a, layoutParent: o, dataParent: s, name: c, expressionRuntime: l }) {
	let u = /* @__PURE__ */ new Map(), d = yS({
		spec: nw({
			paramName: e,
			channels: t,
			display: n,
			mark: Object.fromEntries(Object.entries(r ?? {}).map(([t, n]) => {
				if (i(n)) {
					let r = "__ruler_" + e + "_" + t;
					return u.set(r, n.expr), [t, { expr: r }];
				}
				return [t, n];
			}))
		}),
		context: a,
		layoutParent: o,
		dataParent: s,
		name: c,
		zindex: r?.zindex ?? 1
	});
	for (let [e, t] of u) d.view.paramRuntime.registerScopedExpression(e, t, l);
	return d;
}
function iw({ config: e, scaleResolution: t, ...n }) {
	return rw({
		...n,
		display: aw(t.getResolvedScaleType(), e.snap, e.display),
		mark: e.mark
	});
}
function aw(e, t, n) {
	return n || ((e === "index" || e === "locus") && (t === void 0 || t === "auto" || t === "integer") ? "center" : "line");
}
function ow(e) {
	return {
		datum: { expr: e },
		type: null,
		title: null
	};
}
function sw(e, t) {
	return [e + ".type === 'ruler'", ...t.map((t) => e + ".values." + t + " != null")].join(" && ");
}
function cw(e, t) {
	return `linearize('${t}', ${e}.values.${t})`;
}
function lw(e, t) {
	return cw(e, t) + " + 1";
}
//#endregion
//#region ../core/src/view/gridView/overlayExtent.js
function uw({ extent: e, ownerSpec: t, channels: n, isAligned: r, label: i }) {
	if (e === "view") return "view";
	let a = n[0], o = a === "x" && Ue(t) || a === "y" && et(t), s;
	if (n.length === 1 ? o ? r(a) || (s = `because its ${a} projections do not align`) : s = `for channel "${a}" in this view` : s = "for multiple channels", s && e === "container") throw Error(`${i} cannot use extent "container" ${s}.`);
	return s ? "view" : "container";
}
//#endregion
//#region ../core/src/view/gridView/gridChild.js
function dw(e) {
	return Wr(e) ? [] : e instanceof X || Ae(e.spec) ? Object.keys(e.resolutions.legend).length > 0 ? [e] : [] : e instanceof cb ? [...Object.keys(e.resolutions.legend).length > 0 ? [e] : [], ...Array.from(e).flatMap((e) => dw(e))] : [];
}
function fw(e) {
	return Ue(e) || et(e) || bt(e);
}
function pw(e, t) {
	if (!YC(e, t)) return !1;
	let n = t[0], r = e.getScaleResolution(n);
	return r !== void 0 && e.children.every((e) => e.getScaleResolution(n) === r);
}
function mw(e, t, n, r) {
	if (!e) return;
	let i = new X(e, t.context, t, n, r, { chrome: !0 });
	return Vr(i, { skipSubtree: !0 }), i;
}
var hw = class {
	#e = [];
	#t;
	#n = !1;
	constructor(e, t, n) {
		this.layoutParent = t, this.view = e, this.#t = n, this.background = void 0, this.backgroundStroke = void 0, this.axes = {}, this.axisCandidates = [], this.gridLines = {}, this.legends = {}, this.scrollbars = {}, this.selectionRect = void 0, this.rulerOverlays = [], this.title = void 0, this.backgroundZindex = 0, this.backgroundStrokeZindex = void 0, this.coords = L.ZERO, this.plotCoords = L.ZERO;
		let r = e.needsAxes.x || e.needsAxes.y, i = e.getParentGridChromePolicy(), a = e.spec, o = "view" in a ? a.view : void 0;
		if (i.background && (r || o)) {
			let r = lS(e.getConfigScopes(), o);
			this.backgroundZindex = r?.zindex ?? 0, this.backgroundStrokeZindex = r?.strokeZindex, this.background = mw(uS(r), t, e, "background" + n), this.backgroundStroke = mw(dS(r), t, e, "backgroundStroke" + n);
		}
		this.title = e.spec.title ? sS.create(e.spec.title, e.getConfigScopes(), t.context, t, e, "title" + n) : void 0, e.spec.viewportWidth != null && (this.scrollbars.horizontal = new cS(this, "horizontal", { anchor: e.getViewportAnchor("viewportWidth") })), e.spec.viewportHeight != null && (this.scrollbars.vertical = new cS(this, "vertical", { anchor: e.getViewportAnchor("viewportHeight") })), Wr(e) || (this.#c(), this.#r()), e.registerDisposer(() => this.#l());
	}
	#r() {
		if (!Ae(this.view.spec)) for (let { owner: e, paramName: t, param: n } of this.#i()) {
			if (!ue(n)) continue;
			let r = n.ruler, i = r.encodings ?? ["x"];
			if (fw(this.view.spec) && (r.source === "viewport" || e !== this.view || !pw(this.view, i))) continue;
			let a = this.#s(t, i);
			r.source === "viewport" ? this.#e.push(new tw(this, t, r, i, a, e.paramRuntime)) : this.#e.push(new ew(this, t, r, i, a, e.paramRuntime)), r.display !== "none" && (this.#a(e, i, r.extent, `Ruler param "${t}"`) || this.rulerOverlays.push(iw({
				paramName: t,
				channels: i,
				config: r,
				scaleResolution: a[i[0]],
				context: this.layoutParent.context,
				layoutParent: this.layoutParent,
				dataParent: this.view,
				name: "rulerOverlay" + this.#t + "_" + t,
				expressionRuntime: e.paramRuntime
			})));
		}
	}
	*#i() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.view.getDataAncestors()) for (let [n, r] of t.paramRuntime.paramConfigs) e.has(n) || (e.add(n), yield {
			owner: t,
			paramName: n,
			param: r
		});
	}
	#a(e, t, n, r) {
		return uw({
			extent: n,
			ownerSpec: e.spec,
			channels: t,
			isAligned: (t) => e.getScaleResolution?.(t) === this.view.getScaleResolution(t),
			label: r
		}) === "container";
	}
	async #o() {
		if (!this.#n) {
			let e = [...this.selectionRect ? [this.selectionRect] : [], ...this.rulerOverlays];
			await Promise.all(e.map((e) => e.view.initializeChildren())), this.#n = !0;
		}
	}
	#s(e, t) {
		return Object.fromEntries(t.map((t) => {
			let n = this.view.getScaleResolution(t);
			if (!n?.getResolvedScaleType?.()) throw Error(`No scale found for ruler param "${e}" on channel "${t}".`);
			return [t, n];
		}));
	}
	#c() {
		if (!Ae(this.view.spec)) for (let { owner: e, paramName: t, param: n } of this.#i()) {
			if (!("select" in n)) continue;
			let r = _e(n.select);
			if (!Me(r) || "bind" in n && n.bind === "legend" || e === this.view && fw(e.spec)) continue;
			let i = r.encodings ?? ["x"];
			this.#a(e, i, r.extent, `Interval selection param "${t}"`) || this.#e.push(new jS(this, t, n, r, e.paramRuntime, !0));
		}
	}
	get context() {
		return this.layoutParent.context;
	}
	getInteractionCoords(e) {
		return this.coords.width > 0 && this.coords.height > 0 ? this.coords : this.view.coords;
	}
	getProjectionCoords(e, t) {
		return this.view.coords;
	}
	getSelectionRect() {
		return this.selectionRect;
	}
	setSelectionRect(e) {
		this.selectionRect = e;
	}
	*getChildren() {
		this.background && (yield this.background), this.backgroundStroke && (yield this.backgroundStroke), this.title && (yield this.title);
		for (let e of this.axisCandidates) yield e.axisView;
		yield* Object.values(this.legends), yield* Object.values(this.gridLines), yield this.view, yield* Object.values(this.scrollbars), this.selectionRect && (yield this.selectionRect.view);
		for (let e of this.rulerOverlays) yield e.view;
	}
	async syncGuideViews(e = {}) {
		this.#u(), await this.#o();
		let { view: t, axes: n, gridLines: r } = this, i = t.getParentGridChromePolicy(), a = (e, t) => {
			let r = e.getAxisProps();
			if (r === null) return;
			let i = { ...r };
			if (i.title === void 0 && (i.title = e.getTitle()), !i.orient && (i.orient = Ob[t].find((e) => !n[e]), !i.orient)) throw Error("No slots available for an axis! Perhaps a LayerView has more than two children?");
			if (!Ob[t].includes(i.orient)) throw Error(`Invalid axis orientation "${i.orient}" on channel "${t}"!`);
			return i;
		}, o = async (e, r, i) => {
			let o = a(e, r);
			if (o) {
				if (n[o.orient] && !this.allowDuplicateAxes()) throw Error(`An axis with the orient "${o.orient}" already exists!`);
				let a = new Pb(o, e.scaleResolution.type, this.layoutParent.context, this.layoutParent, i, { labelClipPolicy: this.getAxisLabelClipPolicy(r, t) });
				n[o.orient] ??= a, this.axisCandidates.push({
					axisView: a,
					channel: r,
					orient: o.orient,
					resolution: e
				}), await a.initializeChildren();
			}
		}, s = async (e, t, n) => {
			let i = a(e, t);
			if (!i) return;
			let o = {
				...pb(n.getConfigScopes(), {
					channel: t,
					orient: i.orient,
					type: e.scaleResolution.type,
					style: i.style
				}),
				...i
			};
			if (o.grid || o.chromGrid) {
				let t = new Dx(o, e.scaleResolution.type, this.layoutParent.context, this.layoutParent, n);
				r[i.orient] = t, await t.initializeChildren();
			}
		};
		if (i.axes) {
			for (let e of xt) {
				if (!t.needsAxes[e]) continue;
				let n = this.getAxisResolutionForAxis(e);
				if (n && await o(n, e, t), t.getConfiguredOrDefaultResolution(e, "axis") != "excluded") {
					let n = t.getAxisResolution(e);
					n && await s(n, e, t);
				}
			}
			if (t instanceof cb) for (let e of [!0, !1]) for (let n of t) for (let [t, r] of Object.entries(n.resolutions.axis)) {
				let i = r.getAxisProps();
				i && !!i.orient === e && await o(r, t, n);
			}
		}
		await BC(this.legends, e.legendOwners ?? dw(t), this.layoutParent, (e, t) => qC(e, t.channel) === void 0, e.legendFilter);
	}
	allowDuplicateAxes() {
		return !1;
	}
	getAxisResolutionForAxis(e) {
		return this.view.resolutions.axis[e];
	}
	getActiveAxisCandidate(e) {
		return this.axisCandidates.filter((t) => t.orient === e && t.resolution.isVisible()).at(-1);
	}
	dispose() {
		this.#l(), this.#u();
	}
	#l() {
		for (let e of this.#e) e.dispose();
		this.#e = [];
	}
	#u() {
		for (let e of this.axisCandidates) e.axisView.disposeSubtree();
		for (let e of Object.values(this.gridLines)) e.disposeSubtree();
		UC(this.legends), this.axes = {}, this.axisCandidates = [], this.gridLines = {}, this.legends = {};
	}
	getAxisLabelClipPolicy(e, t) {
		let n = t.options.axisLabelClipPolicy?.[e];
		if (n) return n;
		let r = t.getScaleResolution(e)?.getResolvedScaleType();
		return r === "band" || r === "point" || e === "x" && (t.spec.viewportWidth != null || this.layoutParent.spec.viewportWidth != null) || e === "y" && (t.spec.viewportHeight != null || this.layoutParent.spec.viewportHeight != null) ? "anchor" : "pixel";
	}
	getOverhang(e = this.axes) {
		return Sr(mS(e, this.legends).add(this.title?.getOverhang() ?? R.zero()).add(this.view.getOverhang()), this.view.spec.overhang, this.view.getStructuralOverhang());
	}
	prepareLegendLayoutSize(e, t) {
		return HC(this.legends, e, t, this.view.hasAspectRatioPlots());
	}
	getViewOverhang() {
		return Sr(this.view.getOverhang(), this.view.spec.overhang, this.view.getStructuralOverhang());
	}
	getAxisCoords(e = this.coords) {
		return e.shrink(this.getViewOverhang());
	}
	getTitleZindex() {
		return this.title?.titleSpec.zindex ?? 1;
	}
	arrangeTitle(e, t, n, r = this.axes) {
		if (this.title) {
			let { titleSpec: i } = this.title, a = i.frame === "bounds" ? t : this.view.getTitlePlotCoords(t, e.getDevicePixelRatio());
			this.title.arrange(e, oS(a, t.expand(mS(r, this.legends)), i), n);
		}
	}
	getOverhangAndPadding(e = this.axes) {
		return this.getOverhang(e).add(this.view.getPadding());
	}
}, Q = Object.freeze({
	background: 0,
	separator: 10,
	grid: 20,
	backgroundStroke: 30,
	axis: 40,
	legend: 50,
	selectionRect: 80,
	ruler: 82,
	scrollbar: 90,
	title: 100
}), gw = 10;
function _w(e, t, n, r) {
	return Object.fromEntries(e.filter(({ axisProps: { orient: e } }) => {
		switch (e) {
			case "left": return t === 0;
			case "right": return r.getCellIndex(t + 1, n) === void 0;
			case "top": return n === 0;
			case "bottom": return r.getCellIndex(t, n + 1) === void 0;
			default: throw Error("Unknown axis orientation: " + e);
		}
	}).map((e) => [e.axisProps.orient, e]));
}
function vw() {
	let e = [], t = [], n = [], r = /* @__PURE__ */ new WeakMap(), i = (n, r, i) => {
		(n > 0 ? t : e).push({
			zindex: n,
			order: r,
			arrange: i
		});
	}, a = (e) => {
		e.sort((e, t) => e.zindex - t.zindex || e.order - t.order);
		for (let t of e) t.arrange();
	};
	return {
		queueDecoration: i,
		getClipFlags(e) {
			let t = r.get(e);
			return t || (t = Qr(e), r.set(e, t)), t;
		},
		queueContent(e, t) {
			n.push({
				zindex: e,
				arrange: t
			});
		},
		arrange() {
			a(e);
			for (let e of n.sort((e, t) => e.zindex - t.zindex)) e.arrange();
			a(t);
		}
	};
}
function yw(e, t, n, r, i = t.axes ?? t.gridChild.axes) {
	let { gridChild: a, viewportCoords: o, viewCoords: s, containerCoords: c } = t, { queueDecoration: l } = r, u = ri(n), d = ai(o, u), f = a.view.isScrollable(), { background: p } = a;
	p && l(a.backgroundZindex, Q.background, () => p.arrange(e, d, {
		...n,
		clipRect: void 0
	}));
	let { view: m, gridLines: h, backgroundStroke: g, title: _, selectionRect: v, rulerOverlays: y } = a, b = t.axes ?? a.axes, { all: x, any: S } = r.getClipFlags(m), C = x || f, w = S || f;
	for (let t of Object.values(h)) l(t.axisProps.zindex ?? 0, Q.grid, () => t.arrange(e, o, n));
	let T = C ? ii(u, ti(d, x || !!a.scrollbars.horizontal, x || !!a.scrollbars.vertical)) : n.clip;
	r.queueContent(m.getZindex(), () => m.arrange(e, s, C ? {
		...n,
		clipRect: T?.rect,
		clip: T
	} : n)), g && l(xw(a.backgroundStrokeZindex, w), Q.backgroundStroke, () => g.arrange(e, d, {
		...n,
		clipRect: void 0
	}));
	for (let [t, r] of Object.entries(b)) {
		let i = t == "left" || t == "right" ? "vertical" : "horizontal", c = a.scrollbars[i], d = Sw(c ? o.modify(i == "vertical" ? {
			y: () => s.y,
			height: s.height
		} : {
			x: () => s.x,
			width: s.width
		}) : a.getAxisCoords(o), t, r), f = u;
		if (c) {
			let e = ti(o, i == "horizontal", i == "vertical");
			f = ii(f, e);
		}
		f && r.labelClipPolicy === "anchor" && (f = ti(f.rect, kb[t] === "x", kb[t] === "y")), l(bw(r.axisProps, w), Q.axis, () => r.arrange(e, d, {
			...n,
			clipRect: f?.rect,
			clip: f
		}));
	}
	_S(a.legends, i, o, e, n, l, Q.legend, m.hasAspectRatioPlots()), v && l(v.zindex, Q.selectionRect, () => v.view.arrange(e, s, n));
	for (let t of y) l(t.zindex, Q.ruler, () => t.view.arrange(e, s, n));
	for (let t of Object.values(a.scrollbars)) l(1, Q.scrollbar, () => {
		t.arrange(e, c, n);
	});
	return _ && l(a.getTitleZindex(), Q.title, () => a.arrangeTitle(e, o, n, b)), w;
}
function bw(e, t) {
	return e.zindex === void 0 ? e.placement === "inside" ? 1 : t ? gw : 0 : e.zindex;
}
function xw(e, t) {
	return e ?? (t ? gw : 0);
}
function Sw(e, t, n) {
	let r = n.axisProps, i = n.getPerpendicularSize(), a = r.placement === "inside", o = r.offset ?? 0, s = kb[t];
	if (!s) throw Error("Unknown axis orientation: " + t);
	let c = s === "x", l = c ? "height" : "width", u = t === "bottom" || t === "right", d = a ? -i - o : o, f = u ? e[l] + d : -i - d;
	return e.translate(c ? 0 : f, c ? f : 0).modify({ [l]: i });
}
//#endregion
//#region ../core/src/utils/keyboardZoomMotion.js
var Cw = {
	pan: {
		baseSpeed: 1,
		maxExtraSpeed: 3,
		pressHalfLifeMs: 30,
		releaseHalfLifeMs: 100,
		holdGrowthHalfLifeMs: 800,
		stopVelocity: .01
	},
	zoom: {
		baseSpeed: 3,
		maxExtraSpeed: 15,
		pressHalfLifeMs: 10,
		releaseHalfLifeMs: 100,
		holdGrowthHalfLifeMs: 600,
		stopVelocity: .01
	}
}, ww = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e = Cw) {
		this.#r = e.pan, this.#i = e.zoom, this.#e = {
			KeyW: !1,
			KeyA: !1,
			KeyS: !1,
			KeyD: !1
		}, this.#t = {
			velocity: 0,
			holdMs: 0,
			direction: 0
		}, this.#n = {
			velocity: 0,
			holdMs: 0,
			direction: 0
		};
	}
	isNavigationKey(e) {
		return e === "KeyW" || e === "KeyA" || e === "KeyS" || e === "KeyD";
	}
	handleKeyDown(e) {
		return this.#a(e, !0);
	}
	handleKeyUp(e) {
		return this.#a(e, !1);
	}
	reset() {
		this.#e.KeyW = !1, this.#e.KeyA = !1, this.#e.KeyS = !1, this.#e.KeyD = !1, this.#t.velocity = 0, this.#t.holdMs = 0, this.#t.direction = 0, this.#n.velocity = 0, this.#n.holdMs = 0, this.#n.direction = 0;
	}
	step(e) {
		if (e <= 0) return {
			panDelta: 0,
			zoomDelta: 0,
			active: this.isActive()
		};
		{
			let t = Tw(this.#e.KeyD, this.#e.KeyA), n = Tw(this.#e.KeyW, this.#e.KeyS), r = Ew(this.#t, t, e, this.#r), i = Ew(this.#n, n, e, this.#i), a = e / 1e3;
			return {
				panDelta: r * a,
				zoomDelta: i * a,
				active: this.isActive()
			};
		}
	}
	isActive() {
		return this.#e.KeyW || this.#e.KeyA || this.#e.KeyS || this.#e.KeyD ? !0 : this.#t.velocity !== 0 || this.#n.velocity !== 0;
	}
	#a(e, t) {
		if (this.isNavigationKey(e)) {
			let n = e;
			return this.#e[n] !== t && (this.#e[n] = t, !0);
		}
		return !1;
	}
};
function Tw(e, t) {
	return e === t ? 0 : t ? 1 : -1;
}
function Ew(e, t, n, r) {
	if (t !== 0) {
		e.direction !== t && (e.holdMs = 0), e.holdMs += n;
		let i = r.maxExtraSpeed * (1 - 2 ** (-e.holdMs / r.holdGrowthHalfLifeMs)), a = t * (r.baseSpeed + i);
		e.velocity = Dw(e.velocity, a, n, r.pressHalfLifeMs);
	} else e.holdMs = 0, e.velocity = Dw(e.velocity, 0, n, r.releaseHalfLifeMs), Math.abs(e.velocity) < r.stopVelocity && (e.velocity = 0);
	return e.direction = t, e.velocity;
}
function Dw(e, t, n, r) {
	return t + (e - t) * 2 ** (-n / r);
}
//#endregion
//#region ../core/src/view/gridView/zoomNavigationUtils.js
function Ow(e, t, n) {
	if (Ae(e.spec)) {
		let n = e, r = n.getZoomCoords(t);
		return r ? {
			view: n.child,
			coords: r
		} : void 0;
	}
	if (e instanceof X || e instanceof cb) return {
		view: e,
		coords: n
	};
}
function kw(e) {
	let t = {
		x: /* @__PURE__ */ new Set(),
		y: /* @__PURE__ */ new Set()
	};
	return e.visit((e) => {
		for (let [n, r] of Object.entries(t)) {
			let t = e.getScaleResolution(n);
			t && t.isZoomable() && r.add(t);
		}
	}), t;
}
function Aw(e) {
	let t = kw(e).x;
	if (t.size === 1) {
		let n = t.values().next().value, r = e.getScaleResolution("x");
		return !r || r !== n ? void 0 : n;
	}
}
//#endregion
//#region ../core/src/view/gridView/keyboardZoomController.js
var jw = class {
	#e;
	#t;
	#n = .5;
	#r = new ww();
	#i = !1;
	#a = 0;
	#o = (e) => {
		if (!this.#i) return;
		let t = Aw(this.#t);
		if (!t) {
			this.#r.reset(), this.#i = !1, this.#a = 0;
			return;
		}
		let n = Math.max(0, e - this.#a);
		this.#a = e;
		let r = this.#r.step(n);
		(r.panDelta !== 0 || r.zoomDelta !== 0) && t.zoom(2 ** r.zoomDelta, this.#n, r.panDelta) && (mx(), this.#e.animator.requestRender()), r.active ? this.#e.animator.requestTransition(this.#o) : (this.#i = !1, this.#a = 0);
	};
	constructor({ context: e, viewRoot: t }) {
		this.#e = e, this.#t = t, t.registerDisposer(() => {
			this.#i = !1, this.#a = 0, this.#r.reset(), e.animator.cancelTransition(this.#o);
		}), this.#s();
	}
	handlePointerEvent(e, t) {
		if (e) {
			let n = e.view;
			if (typeof n.getKeyboardZoomAnchorX == "function") {
				let e = n.getKeyboardZoomAnchorX(t.point);
				Number.isFinite(e) && (this.#n = Math.max(0, Math.min(1, e)));
			} else {
				let n = (Ow(e.view, t.point, e.coords)?.coords ?? e.coords).normalizePoint(t.point.x, t.point.y);
				this.#n = n.x;
			}
		} else return;
	}
	#s() {
		let e = this.#e.addKeyboardListener;
		typeof e == "function" && (this.#t.registerDisposer(e("keydown", (e) => {
			Mw(e) || this.#r.isNavigationKey(e.code) && Aw(this.#t) && this.#r.handleKeyDown(e.code) && (e.preventDefault(), this.#c());
		})), this.#t.registerDisposer(e("keyup", (e) => {
			this.#r.isNavigationKey(e.code) && this.#r.handleKeyUp(e.code) && Aw(this.#t) && (e.preventDefault(), this.#c());
		})));
	}
	#c() {
		this.#i || (this.#i = !0, this.#a = performance.now(), this.#e.animator.requestTransition(this.#o));
	}
};
function Mw(e) {
	return !!(e.altKey || e.ctrlKey || e.metaKey || Nw(e.target));
}
function Nw(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	if (t.isContentEditable) return !0;
	if (typeof t.nodeName == "string") {
		let e = t.nodeName.toLowerCase();
		return e === "input" || e === "textarea" || e === "select";
	}
	return !1;
}
//#endregion
//#region ../core/src/view/gridView/separatorView.js
var Pw = Object.freeze({
	size: 1,
	color: "#ccc",
	opacity: 1,
	strokeDash: [4, 4],
	strokeCap: "butt"
}), Fw = class {
	#e;
	#t;
	#n;
	#r;
	#i = [];
	constructor({ direction: e, props: t, context: n, layoutParent: r, dataParent: i, getName: a }) {
		this.#e = e, this.#t = t.includePlotMargin ?? !0, this.#r = t.zindex ?? 0;
		let o = { ...t };
		delete o.includePlotMargin, delete o.zindex, this.#n = new X(Lw(o), n, r, i, a(e === "horizontal" ? "separatorHorizontal" : "separatorVertical"), { chrome: !0 }), Vr(this.#n, { skipSubtree: !0 });
	}
	get view() {
		return this.#n;
	}
	getZindex() {
		return this.#r;
	}
	update(e, t, n, r, i) {
		let a = this.#t ? 0 : i.left, o = this.#t ? n.width : n.width - i.right, s = this.#t ? 0 : i.bottom, c = this.#t ? n.height : n.height - i.top, l = n.width || 1, u = n.height || 1, d = this.#e === "vertical";
		this.#i.length = Math.max(0, t - 1);
		for (let i = 1; i < t; i++) {
			let t = e[r(i) - 2], f = t.location + t.size / 2, p = this.#i[i - 1] ?? {};
			p.x = (d ? f : a) / l, p.x2 = (d ? f : o) / l, p.y = (d ? s : n.height - f) / u, p.y2 = (d ? c : n.height - f) / u, this.#i[i - 1] = p;
		}
		this.#n.getDataSource()?.updateDynamicData(this.#i);
	}
	arrange(e, t, n) {
		this.#n.arrange(e, t, n);
	}
};
function Iw(e) {
	if (!e) return null;
	let t = e === !0 ? { ...Pw } : {
		...Pw,
		...e
	};
	return t.strokeDash === Pw.strokeDash && (t.strokeDash = Pw.strokeDash.slice()), t;
}
function Lw(e) {
	return {
		domainInert: !0,
		data: { values: [] },
		resolve: { scale: {
			x: "excluded",
			y: "excluded"
		} },
		mark: {
			...e,
			type: "rule",
			clip: e.clip ?? !1,
			tooltip: null
		},
		encoding: {
			x: {
				field: "x",
				type: "quantitative",
				scale: null
			},
			y: {
				field: "y",
				type: "quantitative",
				scale: null
			},
			x2: { field: "x2" },
			y2: { field: "y2" }
		}
	};
}
//#endregion
//#region ../core/src/view/gridView/gridView.js
var Rw = 10, zw = .5;
function Bw(e, t, n = e.size) {
	return Math.max(0, Math.min(n, t - e.location));
}
function Vw(e, t) {
	let n = e.grow ?? 0, r = e.px ?? 0, i = Math.max(gr(e), gr(t));
	if (!n) return {
		px: Math.max(r, i),
		grow: 0
	};
	let a = {
		px: Math.max(r, t.px ?? 0),
		grow: n
	};
	i > (a.px ?? 0) && (a.minPx = i);
	let o = pr(e);
	return o !== void 0 && o >= i && (a.maxPx = o), a;
}
var Hw = class e extends Ji {
	#e = Infinity;
	#t = 10;
	#n = [];
	#r = {};
	#i = {};
	#a;
	#o = 0;
	#s = {};
	#c = null;
	#l = () => !1;
	#u = [];
	constructor(e, t, n, r, i, a, o) {
		super(e, t, n, r, i, o), this.spec = e, this.#t = e.spacing ?? 10, this.#e = a;
		let s = Iw("separator" in e ? e.separator : void 0);
		if (s) for (let t of qw(e)) this.#s[t] = new Fw({
			direction: t,
			props: s,
			context: this.context,
			layoutParent: this,
			dataParent: this,
			getName: (e) => this.getNextAutoName(e)
		});
		this.layoutParent || (this.#c = new jw({
			context: this.context,
			viewRoot: this
		}));
	}
	appendChild(e) {
		this.appendChildView(e);
	}
	appendChildView(e) {
		return this.insertChildViewAt(e, this.#n.length);
	}
	insertChildViewAt(e, t) {
		e.layoutParent ??= this;
		let n = new hw(e, this, this.#o);
		return this.#o++, this.#n.splice(t, 0, n), this.invalidateSizeCache(), n;
	}
	removeChildView(e) {
		let t = this.#n.findIndex((t) => t.view === e);
		if (t < 0) throw Error("Not my child view!");
		this.removeChildAt(t);
	}
	removeChildAt(e) {
		let t = this.#n[e];
		if (!t) throw Error("Child index out of range!");
		this.#d(t), this.#n.splice(e, 1), this.invalidateSizeCache();
	}
	moveChildAt(e, t) {
		vn(this.#n, e, t), this.invalidateSizeCache();
	}
	get visibleChildren() {
		return this.#n.filter((e) => e.view.isConfiguredVisible());
	}
	get layoutGrid() {
		return new lb(this.visibleChildren.length, this.#e ?? Infinity);
	}
	setChildren(e) {
		this.#n.length && Ug.batchMemberRemovals(this.context, () => {
			for (let e of this.#n) this.#d(e);
			this.#n = [];
		});
		for (let t of e) this.appendChild(t);
		this.invalidateSizeCache();
	}
	#d(e) {
		e.view.assertCanDisposeSubtree(), e.dispose();
		for (let t of e.getChildren()) t.disposeSubtree();
	}
	get children() {
		return this.#n.map((e) => e.view);
	}
	get childCount() {
		return this.#n.length;
	}
	getAnnotationLayer() {}
	get view() {
		return this;
	}
	get captureInteractions() {
		return !0;
	}
	ownsInteraction(t, n) {
		let r = this.findPointedChild(n);
		if (!r) return !0;
		if (r.view instanceof e && !r.view.ownsInteraction(t, n)) return !1;
		for (let e of r.view.getDataAncestors()) {
			if (e === this) return !0;
			if (e.paramRuntime.paramConfigs.has(t)) return !1;
		}
		return !0;
	}
	getInteractionCoords() {
		let e = this.#D();
		return e && this.options.alignedChannel === e ? this.getTrackPlotGeometry(e)?.viewport : e ? Jw(this.visibleChildren, this.#r, e) : void 0;
	}
	getProjectionCoords(e) {
		let t = this.getTrackPlotGeometry(e);
		if (!t) throw Error(`Cannot project a container interval on an empty ${e} grid.`);
		return t.content;
	}
	getTrackPlotPlacements() {
		let t = [];
		for (let n of this.visibleChildren) {
			if (n.view instanceof e) {
				t.push(...n.view.getTrackPlotPlacements());
				continue;
			}
			let r = [];
			n.view.visit((e) => {
				if (!e.isConfiguredVisible()) return qr;
				e instanceof X && !c(e) && r.push(e);
			}), r.length !== 0 && t.push({
				content: n.plotCoords,
				viewport: n.coords,
				views: r
			});
		}
		return t;
	}
	getTrackPlotGeometry(e) {
		if (e && this.options.alignedChannel === e) {
			let t = this.getAlignmentAnchor(e);
			if (!t) return;
			let n = Jw(this.visibleChildren, this.#r, e);
			if (!n) return;
			let r = t.getAlignmentCoords(e), i = e === "x" ? "width" : "height", a = n.modify({
				[e]: r[e],
				[i]: r[i]
			});
			return {
				content: a,
				viewport: a
			};
		}
		return this._cache("trackPlotGeometry/" + e, () => {
			let t = this.getTrackPlotPlacements().filter(({ content: e, viewport: t }) => e.width > 0 && e.height > 0 && t.width > 0 && t.height > 0);
			if (t.length === 0) return;
			if (e) {
				let n = zw / (typeof window > "u" ? 1 : window.devicePixelRatio ?? 1), r = this.getScaleResolution(e), i = new Set(t.flatMap(({ views: e }) => e));
				if (!r?.getOrderedMembers().some(({ view: e }) => i.has(e))) throw Error(`Container annotations require a shared ${e} scale defined by tracks.`);
				let a = t[0].content[e === "x" ? "width" : "height"], o = t[0].content[e === "x" ? "x" : "y"];
				for (let i of t) {
					for (let t of i.views) if (t.getScaleResolution(e) !== r) throw Error(`Container annotations require all visible tracks to use the shared ${e} scale resolution.`);
					let t = i.content[e === "x" ? "width" : "height"], s = i.content[e === "x" ? "x" : "y"];
					if (Math.abs(t - a) > n || Math.abs(s - o) > n) throw Error(`Container annotations require equal aligned visible plotting spans on the shared ${e} axis.`);
				}
			}
			let n = L.unionAll(t.map(({ content: e }) => e)), r = t.map(({ viewport: e }) => e), i = e ? Jw(this.visibleChildren, this.#r, e) : L.unionAll(r);
			if (n && i) return {
				content: n,
				viewport: i
			};
		});
	}
	setLegendFilter(e) {
		this.#a = e;
	}
	async syncGuideViews(e = {}) {
		let t = e.gridChildren ?? this.#n;
		await Promise.all([
			this.#f(),
			this.#p(e.legendOwners),
			this.#m()
		]), await Promise.all(t.map((e) => e.syncGuideViews({ legendFilter: this.#a }))), this.invalidateSizeCache();
	}
	async syncLegendViews() {
		await this.#p(GC(this)), this.invalidateSizeCache();
	}
	async #f() {
		for (let e of Object.values(this.#r)) e.disposeSubtree();
		this.#r = {};
		let e = [];
		for (let t of xt) {
			let n = this.resolutions.axis[t];
			if (!n) continue;
			let r = n.getAxisProps();
			if (!r) continue;
			let i = new Pb({
				title: n.getTitle(),
				orient: Ob[t][0],
				...r
			}, n.scaleResolution.type, this.context, this, this);
			e.push(i.initializeChildren()), this.#r[t] = i;
		}
		await Promise.all(e);
	}
	async #p(e) {
		UC(this.#i), this.#i = {}, await BC(this.#i, e ?? GC(this), this, (e, t) => Ww(e, t.channel) === this, this.#a);
	}
	async #m() {
		this.#C();
		let e = [];
		for (let [t, n] of this.paramRuntime.paramConfigs) if ("select" in n) {
			let r = _e(n.select);
			if (!Me(r) || "bind" in n && n.bind === "legend") continue;
			let i = r.encodings ?? ["x"], a = this.#h(i, r.extent, `Interval selection param "${t}"`);
			if (!a) continue;
			let o = this.paramRuntime.createExpression(t), s = o();
			(!s || !Ct(s)) && this.paramRuntime.setValue(t, n.value ? {
				type: "interval",
				intervals: n.value
			} : te(i));
			let c = TS({
				selectionExpr: o,
				selectionExpression: t,
				channels: i,
				brushConfig: r.mark,
				context: this.context,
				layoutParent: this,
				dataParent: this,
				scaleResolutionSource: this
			});
			this.#u.push({
				overlay: c,
				order: Q.selectionRect,
				channel: a,
				controller: new jS(this, t, n, r, this.paramRuntime, !1, c)
			}), e.push(c.view.initializeChildren());
		} else if (ue(n) && n.ruler.display !== "none") {
			let r = n.ruler.encodings ?? ["x"], i = this.#h(r, n.ruler.extent, `Ruler param "${t}"`);
			if (!i) continue;
			let a = iw({
				paramName: t,
				channels: r,
				config: n.ruler,
				scaleResolution: this.getScaleResolution(i),
				context: this.context,
				layoutParent: this,
				dataParent: this,
				name: "rulerOverlay_" + t,
				expressionRuntime: this.paramRuntime
			});
			this.#u.push({
				overlay: a,
				order: Q.ruler,
				channel: i
			}), e.push(a.view.initializeChildren());
		}
		await Promise.all(e);
	}
	#h(e, t, n) {
		if (e.length === 1) return uw({
			extent: t,
			ownerSpec: this.spec,
			channels: e,
			isAligned: (e) => this.#g(e),
			label: n
		}) === "container" ? e[0] : void 0;
	}
	#g(e) {
		let t = this.getScaleResolution(e);
		return t != null && this.#n.every((n) => n.view.getScaleResolution(e) === t);
	}
	*[Symbol.iterator]() {
		for (let e of this.#n) yield* e.getChildren();
		for (let { overlay: e } of this.#u) yield e.view;
		let e = this.getAnnotationLayer();
		e && (yield e);
		for (let e of Object.values(this.#s)) yield e.view;
		for (let e of Object.values(this.#r)) yield e;
		yield* Object.values(this.#i);
	}
	#_(e) {
		let t = e == "column" ? "width" : "height", n = e === "column" ? "x" : "y", r = n === "x" ? [["before", "left"], ["after", "right"]] : [["before", "top"], ["after", "bottom"]], i = (r) => {
			let i = this.alignsChild(r.view, n) ? r.view.getAlignment(n).size : zr(r.view.getViewportSize()[t], -r.getViewOverhang()[t]);
			return e === "row" && r.view.hasAspectRatioPlots() ? pS(i, r.legends) : i;
		};
		return this._cache(`size/directionSizes/${e}`, () => {
			let t = this.visibleChildren;
			return this.layoutGrid[e == "column" ? "colIndices" : "rowIndices"].map((a) => {
				let o = a.map((e) => t[e]), s = {
					before: 0,
					after: 0
				}, c = {
					before: 0,
					after: 0
				};
				for (let e of o) {
					let t = e.view.getStructuralOverhang(), i = this.alignsChild(e.view, n) ? e.view.getAlignment(n) : {
						before: t[r[0][1]],
						after: t[r[1][1]]
					}, a = this.getChildOverhangAndPadding(e);
					for (let [e, t] of r) s[e] = Math.max(s[e], i[e]), c[e] = Math.max(c[e], a[t]);
				}
				let l = this.getTrackSizeAndInsets(n, o, xr(this.getPlotSizeChildren(e, o).map(i)), s), u = o.map((e) => e.view.getStructuralSizeDefs(n));
				return {
					axisBefore: c.before - s.before,
					axisAfter: c.after - s.after,
					structuralBefore: l.before,
					structuralAfter: l.after,
					flexBefore: zr(xr(u.map((e) => e.before)), l.before - s.before),
					flexAfter: zr(xr(u.map((e) => e.after)), l.after - s.after),
					view: l.size
				};
			});
		});
	}
	alignsChild(e, t) {
		return this.options.alignedChannel === t;
	}
	getAlignmentAnchor(e) {
		return this.options.alignedChannel === e ? this.visibleChildren[0]?.view : void 0;
	}
	getTrackSizeAndInsets(e, t, n, r) {
		return {
			size: n,
			...r
		};
	}
	getAlignment(e) {
		let t = this.getAlignmentAnchor(e);
		return t ? this._cache("size/alignment/" + e, () => {
			let n = e === "x" ? "column" : "row", r = this.visibleChildren.findIndex((e) => e.view === t), i = this.layoutGrid.getCellCoords(r)[e === "x" ? 0 : 1], a = this.getFlexItems(n), o = this.getViewSlot(i), s = a.slice(0, o), l = a.slice(o + 1);
			if ([...s, ...l].some((e) => e.grow)) {
				let t = this.#_(n).findIndex((e, t) => t !== i && e.view.grow), r = this.layoutGrid[n === "row" ? "rowIndices" : "colIndices"][t], a = e === "x" ? "width" : "height", o = r.flatMap((e) => this.visibleChildren[e].view.getDescendants()).filter((e) => !c(e) && e.getSize()[a].grow), s = o.find((e) => e.spec[a] !== void 0) ?? o.at(-1);
				throw new Ze("Nested aligned structural panels require fixed or step sizes.", s).withSpecLocation(s.spec, [a]);
			}
			let u = this.getGridOverhang();
			return {
				size: a[o],
				before: s.reduce((e, t) => e + gr(t), 0) - u[e === "x" ? "left" : "top"],
				after: l.reduce((e, t) => e + gr(t), 0) - u[e === "x" ? "right" : "bottom"]
			};
		}) : super.getAlignment(e);
	}
	getAlignmentCoords(e) {
		let t = this.getAlignmentAnchor(e);
		return t ? t.getAlignmentCoords(e) : super.getAlignmentCoords(e);
	}
	findPointedChild(t) {
		let n = this.visibleChildren.filter((e) => e.coords.containsPoint(t.x, t.y));
		return !this.getAlignmentAnchor("x") && !this.getAlignmentAnchor("y") ? n[0] : n.find((e) => e.view.getLayoutFootprints().some(({ coords: e }) => e.containsPoint(t.x, t.y))) ?? n.find(({ view: n }) => n instanceof e && n.#v(t));
	}
	#v(t) {
		return (this.getInteractionCoords()?.containsPoint(t.x, t.y) ?? !1) || this.visibleChildren.some(({ view: n }) => n instanceof e && n.#v(t));
	}
	getLayoutFootprints() {
		return this._cache("layoutFootprints", () => {
			let e = [], t = (t, n, r = !0) => e.push({
				view: t,
				coords: n,
				chrome: r
			}), n = this.layoutGrid, r = Object.values(this.#r);
			for (let [i, a] of this.visibleChildren.entries()) {
				e.push(...a.view.getLayoutFootprints());
				let [o, s] = n.getCellCoords(i), c = {
					..._w(r, o, s, n),
					...a.axes
				}, l = a.getAxisCoords();
				for (let e of Yw(l, mS(c, {}))) t(a.view, e);
				for (let e of Yw(l, a.view.getPadding())) t(a.view, e);
				for (let e of Object.values(a.legends).filter((e) => e.isActive())) t(a.view, e.coords);
				if (a.title) for (let e of Yw(a.title.coords, a.title.getOverhang())) t(a.view, e);
				a.background && t(a.view, a.background.coords, !1);
			}
			for (let e of Object.values(this.#i).filter((e) => e.isActive())) t(this, e.coords);
			return e;
		});
	}
	getChildOverhangAndPadding(e) {
		return e.getOverhangAndPadding();
	}
	getPlotSizeChildren(e, t) {
		return t;
	}
	getFlexItems(e) {
		let t = this.#_(e), n = [];
		for (let [e, r] of t.entries()) e > 0 && n.push({
			px: this.#t,
			grow: 0
		}), n.push(zr(r.flexBefore, r.axisBefore)), n.push(r.view), n.push(zr(r.flexAfter, r.axisAfter));
		return n;
	}
	#y(e) {
		let t = e == "row" ? this.spec.height : this.spec.width, n = t || t === 0 ? wr(this.resolveSizeValue(e == "row" ? "height" : "width", t)) : void 0, r = n && this.#_(e).length === 1, i = this.getFlexItems(e);
		if (r) {
			let e = this.getViewSlot(0);
			i[e] = Vw(n, i[e]);
		}
		let a = Or(i);
		return n && !r ? Vw(n, a) : a;
	}
	getViewSlot(e) {
		return 4 * e + 1;
	}
	getOverhang() {
		return this.getGridOverhang().add(this.#b()).add(this.getStructuralOverhang());
	}
	getStructuralOverhang() {
		if (!this.visibleChildren.length) return R.zero();
		let e = this.getAlignmentAnchor("x") ? this.getAlignment("x") : {
			before: this.#_("column").at(0).structuralBefore,
			after: this.#_("column").at(-1).structuralAfter
		}, t = this.getAlignmentAnchor("y") ? this.getAlignment("y") : {
			before: this.#_("row").at(0).structuralBefore,
			after: this.#_("row").at(-1).structuralAfter
		};
		return new R(t.before, e.after, t.after, e.before);
	}
	getGridOverhang() {
		let e = this.#_("column"), t = this.#_("row");
		return !e.length || !t.length ? R.zero() : new R(t.at(0).axisBefore, e.at(-1).axisAfter, t.at(-1).axisAfter, e.at(0).axisBefore);
	}
	#b() {
		return mS(this.#x(), this.#i);
	}
	#x() {
		let e = {};
		for (let t of Object.values(this.#r)) e[t.axisProps.orient] = t;
		return e;
	}
	getSize() {
		return this._cache("size", () => {
			let e = this.#y("row");
			return new Br(this.#y("column"), this.hasAspectRatioPlots() ? pS(e, this.#i) : e).addPadding(this.#b());
		});
	}
	hasAspectRatioPlots() {
		return this._cache("size/aspectRatioPlots", () => this.visibleChildren.some(({ view: e }) => e.hasAspectRatioPlots()));
	}
	#S(t, n) {
		this.layoutParent || (t = t.shrink(this.getPadding()));
		let r = this.hasAspectRatioPlots(), i = !1, a = t.shrink(this.#b()), o = Rw;
		for (; HC(this.#i, a.width, a.height, r);) {
			if (--o === 0) throw Error("Shared legend layout did not settle.");
			i = !0, this.invalidateSizeCache(), a = t.shrink(this.#b());
		}
		let s = { devicePixelRatio: r ? void 0 : n }, c = (e, t) => {
			let n = this.getFlexItems(e), { sizes: r, growth: i } = ur(n, t);
			return {
				coords: Xr(n, r, t, s),
				growth: i
			};
		}, l = this.layoutGrid;
		for (let t = 0; t < Rw; t++) {
			let t = c("column", a.width), r = c("row", a.height), o = !1;
			for (let [i, s] of this.visibleChildren.entries()) {
				let { view: c } = s, [u, d] = l.getCellCoords(i), f = t.coords[this.getViewSlot(u)], p = r.coords[this.getViewSlot(d)], m = Bw(f, a.width), h = c.aspectRatio, g = h === void 0 ? p.size : f.size / h, _ = Bw(p, a.height, g);
				if (h !== void 0 && c.setAspectRatioHeight(g) && (o = !0), c instanceof e && c.hasAspectRatioPlots()) {
					let e = s.getViewOverhang(), t = c.#S(L.create(0, 0, f.size + e.width, p.size + e.height), n);
					o ||= t.changed;
				}
				let v = c.prepareLayoutSize?.(m, _, t.growth, r.growth) === !0, y = s.prepareLegendLayoutSize(m, _);
				o ||= v || y;
			}
			if (!o) return {
				coords: a,
				columnLayout: t,
				rowLayout: r,
				grid: l,
				changed: i
			};
			i = !0, this.invalidateSizeCache();
		}
		throw Error("Grid layout did not settle.");
	}
	arrange(e, t, n = {}) {
		if (this._invalidateCacheByPrefix("trackPlotGeometry"), this._invalidateCacheByPrefix("layoutFootprints"), !this.isConfiguredVisible()) return;
		super.arrange(e, t, n);
		let r = e.getDevicePixelRatio(), i = this.#S(t, r), { columnLayout: a, rowLayout: o, grid: s } = i;
		t = i.coords, e.pushView(this, t);
		let c = (e) => Math.round(e * r) / r, l = [];
		for (let [e, n] of this.visibleChildren.entries()) {
			let { view: r } = n, [i, u] = s.getCellCoords(e), d = a.coords[this.getViewSlot(i)], f = o.coords[this.getViewSlot(u)], p = n.getViewOverhang(), m = r.aspectRatio === void 0 ? f.size : r.getSize().height.px, h = (e, t, n) => n ? e[t].grow ? (t == "width" ? d : f).size : e[t].px : (t === "width" ? d.size : m) + p[t], g = (e) => ({
				width: h(e, "width", r.spec.viewportWidth != null),
				height: h(e, "height", r.spec.viewportHeight != null)
			}), { width: _, height: v } = g(r.getViewportSize()), y = L.create(d.location - p.left, f.location - p.top, _, v).translateBy(t), { horizontal: b, vertical: x } = n.scrollbars, S = r.isScrollable() ? y.modify(g(r.getSize())).translate(() => c(b?.contentTranslation ?? 0), () => c(x?.contentTranslation ?? 0)) : y;
			for (let e of Object.values(n.scrollbars)) e.updateScrollbar(y, S);
			n.coords = y, n.plotCoords = S, l.push({
				col: i,
				row: u,
				viewportCoords: y,
				viewCoords: S,
				containerCoords: t,
				gridChild: n
			});
		}
		let u = this.getGridOverhang(), d = L.unionAll(l.map((e) => e.viewCoords)), f = vw(), { queueDecoration: p } = f;
		for (let r of ["vertical", "horizontal"]) {
			let i = this.#s[r];
			i && (i.update(r === "vertical" ? a.coords : o.coords, r === "vertical" ? s.nCols : s.nRows, t, (e) => this.getViewSlot(e), u), p(i.getZindex(), Q.separator, () => i.arrange(e, t, n)));
		}
		if (d) for (let { overlay: t, order: r, channel: i } of this.#u) p(t.zindex, r, () => {
			let r = t.zindex > 0 ? this.getTrackPlotGeometry(i) : void 0;
			t.view.arrange(e, r?.content ?? XC(this.getScaleResolution(i), i, d, this), n);
		});
		for (let t of l) {
			let { gridChild: r, viewportCoords: i, col: a, row: o } = t, c = _w(Object.values(this.#r), a, o, s), l = yw(e, t, n, f, {
				...c,
				...r.axes
			});
			for (let t of Object.values(c)) {
				let a = t.axisProps.orient;
				p(bw(t.axisProps, l), Q.axis, () => {
					let o = r.getAxisCoords(i);
					t.arrange(e, Sw(o, a, t), n);
				});
			}
		}
		if (!l.length) for (let r of Object.values(this.#r)) {
			let { orient: i } = r.axisProps, a = Sw(t, i, r);
			p(bw(r.axisProps, !1), Q.axis, () => r.arrange(e, a, n));
		}
		_S(this.#i, this.#x(), t, e, n, p, Q.legend, this.hasAspectRatioPlots()), f.arrange();
		let m = this.getAnnotationLayer(), h = m ? this.getTrackPlotGeometry(this.#D()) : void 0;
		if (m && h) {
			let t = ri(n), r = ii(t, ti(h.viewport, !0, !0));
			m.arrange(e, h.content, {
				...n,
				clipRect: r?.rect,
				clip: r
			});
		}
		e.popView(this);
	}
	dispose() {
		this.#l();
		for (let { controller: e } of this.#u) e?.dispose();
		super.dispose();
	}
	#C() {
		for (let { controller: e, overlay: t } of this.#u) e?.dispose(), t.view.disposeSubtree();
		this.#u = [];
	}
	*#w() {
		for (let e of Object.values(this.#i)) e.isActive() && (yield e);
		for (let e of this.visibleChildren) for (let t of Object.values(e.legends)) t.isActive() && (yield t);
	}
	propagateInteraction(e) {
		Xb(this, e, () => {
			for (let t of this.#w()) if (t.coords?.containsPoint(e.point.x, e.point.y)) {
				t.propagateInteraction(e);
				return;
			}
			let t = this.findPointedChild(e.point), n = t?.view, r = e.type === "wheelclaimprobe";
			if (!r) {
				this.#c?.handlePointerEvent(t, e);
				for (let n of Object.values(t?.scrollbars ?? {})) if (Zb(e, () => n.coords.containsPoint(e.point.x, e.point.y), () => n.propagateInteraction(e)), e.stopped) return;
			}
			let i = this.getAnnotationLayer(), a = i ? this.getTrackPlotGeometry(this.#D())?.viewport : void 0;
			if (!(i && a?.containsPoint(e.point.x, e.point.y) && this.context.getCurrentHover()?.mark?.unitView?.getLayoutAncestors().includes(i) && (i.propagateInteraction(e), e.stopped || r && e.wheelClaimed))) {
				if (r) this.#T(e, t);
				else if (n) Zb(e, () => !0, () => n.propagateInteraction(e), () => {
					if (e.type !== "wheel" && e.type !== "mousedown" && e.type !== "touchgesture" && e.type !== "touchdragstart") return;
					let r = Ow(n, e.point, t.coords);
					r && this.#O(e, r.coords, kw(r.view), t);
				});
				else {
					let t = this.#E(e.point);
					t ? this.#O(e, t.coords, t.zoomableResolutions) : e.type === "mousedown" && (this.#k("vertical") || this.#k("horizontal")) && this.#O(e, L.ZERO, {
						x: /* @__PURE__ */ new Set(),
						y: /* @__PURE__ */ new Set()
					});
				}
			}
		}), this.layoutParent || LS(this, e);
	}
	#T(e, t) {
		let n = t?.view;
		if (n?.propagateInteraction(e), e.stopped || e.wheelClaimed) return;
		if (e.wheelIntent === "scroll") {
			let n = t?.scrollbars.vertical, r = n?.getWheelScroll(e.wheelEvent);
			r && e.claimWheel(n, { scroll: r });
			return;
		}
		if (!n) {
			this.#E(e.point) && e.claimWheel(this);
			return;
		}
		let r = Ow(n, e.point);
		if (!r) return;
		let i = kw(r.view);
		Object.values(i).some((e) => e.size > 0) && e.claimWheel(r.view);
	}
	#E(e) {
		let t = this.#D();
		if (!t) return;
		let n = this.getScaleResolution(t);
		if (!n?.isZoomable()) return;
		let r = this.getInteractionCoords();
		if (!r?.containsPoint(e.x, e.y)) return;
		let i = {
			x: /* @__PURE__ */ new Set(),
			y: /* @__PURE__ */ new Set()
		};
		return i[t].add(n), {
			coords: r,
			zoomableResolutions: i
		};
	}
	#D() {
		return Ue(this.spec) ? "x" : et(this.spec) ? "y" : void 0;
	}
	#O(e, t, n, r) {
		if ("activeEvent" in e.uiEvent) {
			(n.x.size || n.y.size) && (e.uiEvent.panAvailable = !0);
			return;
		}
		e.target ??= this;
		let i = e.type === "mousedown" ? {
			x: n.x.size ? void 0 : this.#k("horizontal", r),
			y: n.y.size ? void 0 : this.#k("vertical", r)
		} : {}, a = this.context.getCurrentHover(), o = vx(e, t, (e) => {
			let r = Kw(t, e, n, this.context.animator), a = Gw(i.x, e.xDelta), o = Gw(i.y, e.yDelta);
			return (a || o) && this.context.animator.requestRender(), r || a || o;
		}, !e.facetId || a?.facetId && I(e.facetId, a.facetId) ? a : void 0, this.context.animator, { lockAxis: !!(i.x || i.y) });
		o && (this.#l(), this.#l = o);
	}
	#k(t, n) {
		let r = n?.view ?? this;
		for (let n = r.layoutParent; n; n = n.layoutParent) {
			if (n instanceof e) {
				let e = n.#n.find((e) => e.view === r)?.scrollbars[t];
				if (e?.canScroll()) return e;
			}
			r = n;
		}
	}
	getDefaultResolution(e, t) {
		return "independent";
	}
};
function Uw(e, t) {
	let n = e.getLayoutAncestors().find((e) => e instanceof Hw);
	if (!n) throw Error(`Legend collection for channel "${t}" declared at view "${e.name}" requires a GridView layout host.`);
	return n;
}
function Ww(e, t) {
	let n = qC(e, t);
	if (n) return Uw(n, t);
	let r = e.getLayoutAncestors();
	for (let e of r) {
		if (!(e instanceof Hw)) continue;
		let t = e.getAnnotationLayer();
		if (t && r.includes(t)) return e;
	}
	return e instanceof Hw ? e : void 0;
}
function Gw(e, t) {
	if (!e || !t) return !1;
	let n = e.viewportOffset;
	return e.interpolateViewportOffset.stop(), e.setViewportOffset(n - t, { syncSmoother: !0 }), e.viewportOffset !== n;
}
function Kw(e, t, n, r) {
	let i = !1, a = !1, o = e.normalizePoint(t.x, t.y), s = e.normalizePoint(t.x + t.xDelta, t.y + t.yDelta), c = {
		x: s.x - o.x,
		y: s.y - o.y
	};
	for (let [r, s] of Object.entries(n)) if (!(s.size <= 0)) {
		i = !0;
		for (let n of s) a = n.zoom(2 ** t.zDelta, r == "y" ? 1 - o[r] : o[r], r == "x" ? c.x : -c.y, r == "x" ? e.width : e.height) || a;
	}
	return a && r.requestRender(), i;
}
function qw(e) {
	return "vconcat" in e ? ["horizontal"] : "hconcat" in e ? ["vertical"] : ["horizontal", "vertical"];
}
function Jw(e, t, n) {
	if (e.length === 0) return;
	let [r, i, a, o, s, c] = n == "x" ? [
		"x",
		"x2",
		"y",
		"y2",
		"top",
		"bottom"
	] : [
		"y",
		"y2",
		"x",
		"x2",
		"left",
		"right"
	], l = -Infinity, u = Infinity, d = Infinity, f = -Infinity;
	for (let t of e) {
		let { coords: e } = t, n = t.getOverhang();
		l = Math.max(l, e[r]), u = Math.min(u, e[i]), d = Math.min(d, e[a] - n[s]), f = Math.max(f, e[o] + n[c]);
	}
	let p = [s, c];
	for (let e of Object.values(t)) {
		let t = e.coords;
		t && p.includes(e.axisProps.orient) && (d = Math.min(d, t[a]), f = Math.max(f, t[o]));
	}
	if (l >= u || d >= f) return;
	let m = u - l, h = f - d;
	return n === "x" ? L.create(l, d, m, h) : L.create(d, l, h, m);
}
function Yw(e, t) {
	return [
		L.create(e.x, e.y - t.top, e.width, t.top),
		L.create(e.x2, e.y, t.right, e.height),
		L.create(e.x, e.y2, e.width, t.bottom),
		L.create(e.x - t.left, e.y, t.left, e.height)
	].filter((e) => e.width > 0 && e.height > 0);
}
//#endregion
//#region ../core/src/view/gridView/guideViewSync.js
async function Xw(e) {
	Hy(e), Jy(e), Yy(e), await zy(e, e.context.genomeStore), await Zw(e);
}
async function Zw(e) {
	let t = e.getDescendants();
	FS(e);
	let n = /* @__PURE__ */ new Map();
	for (let e of KC(t)) for (let t of new Set(Object.values(e.resolutions.legend))) {
		let r = Ww(e, t.channel);
		if (r) {
			let t = n.get(r) ?? [];
			t.includes(e) || (t.push(e), n.set(r, t));
		}
	}
	for (let e of t) e instanceof Ji && await e.syncGuideViews({ legendOwners: n.get(e) ?? [] });
}
//#endregion
//#region ../core/src/view/concatView.js
var Qw = class extends Hw {
	#e;
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, i, bt(e) ? e.columns : Ue(e) ? 1 : Infinity, a);
	}
	async initializeChildren() {
		let e = this.#r();
		await this.createChildViews(this.#n().map((t) => this.context.createOrImportView(t, this, this, this.getNextAutoName("grid"), this.options.childSpecValidator, e)), (e) => this.setChildren(e)), await this.#t();
	}
	getAnnotationLayer() {
		return this.#e;
	}
	async #t() {
		let e = Ue(this.spec) ? "x" : et(this.spec) ? "y" : void 0, t = Ue(this.spec) || et(this.spec) ? this.spec.annotate : void 0;
		if (!t?.length || !e) return;
		let n = e === "x" ? "y" : "x", r = {
			layer: t.map((t) => $w(k(t), e, n)),
			resolve: { scale: { [e]: "forced" } }
		};
		this.#e = await this.context.createOrImportView(r, this, this, this.getNextAutoName("annotation"), void 0, {
			inheritEncoding: !1,
			layoutSizeParams: "inherit"
		}), Vr(this.#e);
	}
	async addChildSpec(e, t) {
		return this.#i().addChildSpec(e, t);
	}
	async removeChildAt(e) {
		await this.#i().removeChildAt(e);
	}
	async moveChildAt(e, t) {
		let n = this.#i();
		vn(this.#n(), e, t), super.moveChildAt(e, t);
		let r = await this.#a([]);
		await n.initializeMutationViews(r), this.context.requestLayoutReflow();
	}
	getDefaultResolution(e, t) {
		return t == "axis" ? "independent" : Ue(this.spec) && e === "x" || et(this.spec) && e === "y" ? "shared" : "independent";
	}
	isConfiguredVisible() {
		return super.isConfiguredVisible() && (!this.options.collapseWhenEmpty || this.children.some((e) => e.isConfiguredVisible()));
	}
	#n() {
		let e = this.spec;
		return bt(e) ? e.concat : Ue(e) ? e.vconcat : e.hconcat;
	}
	#r() {
		let e = {
			inheritEncoding: !0,
			imposedAlignmentChannel: this.options.alignedChannel
		};
		return this.options.layoutSizeParams == "force" && (e.layoutSizeParams = "force"), e;
	}
	#i() {
		return new ob(this, {
			specs: this.#n(),
			insertView: (e, t) => this.insertChildViewAt(e, t),
			removeView: (e) => super.removeChildAt(e),
			syncMutationGuideViews: (e) => this.#a(e ? [e] : []),
			namePrefix: "grid",
			createViewOptions: this.#r(),
			specValidator: this.options.childSpecValidator
		});
	}
	async #a(e) {
		FS(this);
		for (let t of e) await Zw(t.view);
		await this.syncGuideViews({
			gridChildren: e,
			legendOwners: GC(this)
		});
		let t = /* @__PURE__ */ new Set([this]);
		for (let e of this.getDataAncestors()) if (Object.values(e.spec.resolve?.legend ?? {}).includes("collected")) {
			let n = e.getLayoutAncestors().find((e) => e instanceof Hw);
			n && !t.has(n) && (await n.syncLegendViews(), t.add(n));
		}
		return t;
	}
};
function $w(e, t, n) {
	if (!it(e) && !Ne(e)) throw Error("Container annotations accept only unit or layer specifications.");
	let r = e.resolve?.scale, i = r?.[t] ?? r?.default;
	if (i === "independent" || i === "excluded") throw Error(`Container annotations cannot use an independent ${t} scale.`);
	if (e.scales?.[t] !== void 0 || e.scales?.[n] !== void 0) throw Error("Container annotations cannot override positional scale settings.");
	return e.encoding && eT(e.encoding, t, n), Ne(e) && (e.resolve = {
		...e.resolve,
		scale: {
			...e.resolve?.scale,
			[t]: "forced"
		}
	}, e.layer = e.layer.map((e) => $w(e, t, n))), e;
}
function eT(e, t, n) {
	for (let [n, r] of Object.entries(e)) Array.isArray(r) || tT(r, (e) => {
		let r = e.resolutionChannel;
		if (r !== void 0 && vt(h(r)) && h(n) !== t) throw Error(`Container annotation channel ${n} cannot resolve through positional channel ${r}.`);
	});
	for (let n of [t, w(t)]) {
		let r = e[n];
		r && tT(r, (e) => {
			if (e.scale !== void 0) throw Error(`Container annotation encodings on ${n} cannot define scale settings.`);
			if (e.resolutionChannel !== void 0 && h(e.resolutionChannel) !== t) throw Error(`Container annotation channel ${n} must resolve through ${t}.`);
			"value" in e || (e.domainInert = !0);
		});
	}
	for (let t of [n, w(n)]) {
		let n = e[t];
		n && tT(n, (e) => {
			if (!("value" in e) && e.scale !== null) throw Error(`Container annotation encodings on ${t} must use scale: null.`);
		});
	}
}
function tT(e, t) {
	if (!e || typeof e != "object") return;
	t(e);
	let n = e.condition;
	if (n) for (let e of Array.isArray(n) ? n : [n]) e && typeof e == "object" && t(e);
}
//#endregion
//#region ../core/src/view/facetLayout.js
function nT(e, t, n) {
	let r = (e.row ? t.row.length : 1) * (e.column ? t.column.length : 1), i = new lb(r, e.row ? e.column && t.column.length || 1 : n ?? Infinity);
	return Object.assign(i, {
		cells: Array.from({ length: r }, (n, r) => {
			let [a, o] = i.getCellCoords(r), s = [];
			return e.row && s.push(t.row[o]), e.column && s.push(t.column[e.row ? a : r]), {
				facetId: s,
				row: o,
				column: a
			};
		}),
		hasRowFacet: !!e.row
	});
}
function rT(e) {
	return e !== void 0 && e.header !== null && e.header?.labels !== !1;
}
function iT(e, t, n, r, i = {
	row: 0,
	column: 0
}) {
	let a = oT(e, t, n, i, r), o = Or(a.column.sizes, i.column, t.width.grow), s = Or(a.row.sizes, i.row, t.height.grow);
	return new Br(o, s);
}
function aT(e, t, n, r, i, a = {
	row: 0,
	column: 0
}, o) {
	let s = oT(e, n, r, a, i), c = yr(s.column.sizes, t.width, {
		devicePixelRatio: o,
		offset: t.x,
		spacing: a.column
	}), l = yr(s.row.sizes, t.height, {
		devicePixelRatio: o,
		offset: t.y,
		spacing: a.row
	});
	return e.cells.map((e) => {
		let t = c[e.column], n = l[e.row], r = s.column.paddings[e.column], i = s.row.paddings[e.row], a = s.column.headers[e.column], o = s.row.headers[e.row], u = L.create(t.location, n.location, t.size, n.size).shrink(new R(o.top, a.right, o.bottom, a.left));
		return {
			cell: e,
			viewportCoords: u,
			childCoords: u.shrink(new R(i.top, r.right, i.bottom, r.left))
		};
	});
}
function oT(e, t, n, r, i) {
	let a = e.rowIndices, o = e.colIndices, s = e.cells.map(n), c = e.cells.map((t) => {
		let n = i.row, s = i.column, c = a[t.row].length - 1, l = o[t.column].length - 1, u = new R(n.top + (!e.hasRowFacet || t.row === 0 ? s.top : 0), s.right + (t.column === c ? n.right : 0), n.bottom + (!e.hasRowFacet || t.row === l ? s.bottom : 0), s.left + (t.column === 0 ? n.left : 0));
		return new R(u.top > 0 ? u.top + r.row : 0, u.right > 0 ? u.right + r.column : 0, u.bottom > 0 ? u.bottom + r.row : 0, u.left > 0 ? u.left + r.column : 0);
	}), l = (e, t) => t.reduce((t, n) => t.union(e[n]), R.zero()), u = (e, n) => {
		let r = e.map((e) => l(s, e)), i = e.map((e) => l(c, e));
		return {
			paddings: r,
			headers: i,
			sizes: r.map((e, r) => t.addPadding(e.add(i[r]))[n])
		};
	};
	return {
		column: u(o, "width"),
		row: u(a, "height")
	};
}
//#endregion
//#region ../core/src/view/facetHeaderView.js
var sT = /* @__PURE__ */ new Set([
	"labels",
	"format",
	"style",
	"orient",
	"anchor",
	"frame",
	"offset",
	"reserve",
	"zindex",
	"align",
	"angle",
	"baseline",
	"dx",
	"dy",
	"color",
	"font",
	"fontSize",
	"fontStyle",
	"fontWeight"
]), cT = class e extends X {
	titleSpec;
	formatLabel = String;
	static create(t, n, r, i = {}) {
		let a = n.getConfigScopes(), o = z([...a.map((e) => e.header), ...a.map((e) => t === "row" ? e.headerRow : e.headerColumn)]);
		if ((i.labels ?? o.labels) === !1) return;
		let s = Hx({
			text: " ",
			style: o.style ?? [],
			...i
		}, a, {
			orient: t === "row" ? "left" : "top",
			anchor: "middle",
			align: "center",
			baseline: "middle",
			offset: 9,
			fontSize: 12,
			color: "black",
			reserve: !0,
			zindex: 1,
			...o
		});
		if (s && ![
			"left",
			"right",
			"top",
			"bottom"
		].includes(s.orient)) throw Error("Facet header orient must be left, right, top, bottom, or none.");
		return s ? new e(t, n, r, s, i.format ?? o.format) : void 0;
	}
	constructor(e, t, n, r, i) {
		if (super(lT(r), t.context, t, n, t.getNextAutoName(e === "column" ? "facetHeaderColumn" : "facetHeaderRow"), { chrome: !0 }), this.titleSpec = r, Vr(this, { skipSubtree: !0 }), i !== void 0) {
			let e = Rt(i);
			this.formatLabel = (t) => typeof t == "number" ? e(t) : String(t);
		}
	}
	getLabelOverhang(e) {
		let t = this.titleSpec;
		if (t.reserve === !1 || t.offset < 0) return R.zero();
		let n = t.align === "center" && t.baseline === "middle" ? .5 : 1, r = e.reduce((e, r) => e.union(Xx({
			...t,
			text: this.formatLabel(r)
		}, this.context, n)), R.zero());
		return R.createFromRecord({ [t.orient]: Math.max(18, r[t.orient]) });
	}
	updateLayout(e, t, n, r, i) {
		let a = e === "row" ? n.rowIndices : n.hasRowFacet ? n.colIndices : t.map((e, t) => [t]), { xy: o } = Vx(this.titleSpec), s = Ux(this.titleSpec, this.context), c = this.titleSpec.orient, l = this.titleSpec.reserve !== !1 && this.titleSpec.offset >= 0 ? R.createFromRecord({ [c]: c === "left" || c === "right" ? i.column : i.row }) : R.zero();
		this.updateData(a.map((n) => {
			let i = oS(L.unionAll(n.map((e) => t[e].childCoords)), L.unionAll(n.map((e) => t[e].viewportCoords)).expand(l), this.titleSpec), a = t[n[0]].cell;
			return {
				x: (i.x + o.x * i.width + s.xOffset - r.x) / r.width,
				y: 1 - (i.y + (1 - o.y) * i.height + s.yOffset - r.y) / r.height,
				text: this.formatLabel(e === "row" ? a.facetId[0] : a.facetId.at(-1))
			};
		}));
	}
	updateData(e) {
		let t = this.getDataSource();
		if (t) {
			let n = this.getDataReadout();
			if (n.completed) {
				let t = n.getData()[Symbol.iterator]();
				if (e.every(({ x: e, y: n, text: r }) => {
					let i = t.next().value;
					return i !== void 0 && i.x === e && i.y === n && i.text === r;
				}) && t.next().done) return;
			}
			t.updateDynamicData(e);
		}
	}
};
function lT(e) {
	return {
		domainInert: !0,
		data: { values: [] },
		resolve: { scale: {
			x: "excluded",
			y: "excluded"
		} },
		mark: iS(e, {
			x: 0,
			y: 0
		}, {
			xOffset: 0,
			yOffset: 0
		}, !1),
		encoding: {
			x: {
				field: "x",
				type: "quantitative",
				scale: null
			},
			y: {
				field: "y",
				type: "quantitative",
				scale: null
			},
			text: {
				field: "text",
				type: "nominal"
			}
		}
	};
}
//#endregion
//#region ../core/src/view/facetView.js
var uT = class e extends Ji {
	child;
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	#i = [];
	#a = {
		row: [],
		column: []
	};
	#o = [];
	#s = L.ZERO;
	#c;
	#l = () => {
		this.#v() && this.context.requestLayoutReflow();
	};
	constructor(e, t, n, r, i, a) {
		let o = gT(e), s = vT(e.spacing);
		super(e, t, n, r, i, a), this.#e = o, this.#t = s;
		try {
			for (let e of ["row", "column"]) {
				let t = this.#e[e];
				t && (this.#e[e] = T(this.paramRuntime, t, this.#l));
			}
			this.#v();
		} catch (e) {
			throw this.disposeSubtree({ checkDependencies: !1 }), e;
		}
	}
	async initializeChildren() {
		if (this.#y(this), this.child = await this.context.createOrImportView(this.spec.spec, this, this, this.getNextAutoName("facet"), (e) => {
			if (!ze(e)) throw new Ze("Facet children must import unit, layer, or multiscale specs.", this);
		}, {
			inheritEncoding: !0,
			axisLabelClipPolicy: {
				x: "pixel",
				y: "pixel"
			}
		}), this.child instanceof e) throw Error("Facet specs cannot contain an immediate facet child.");
		this.child.visit((e) => {
			if (e.spec.viewportWidth !== void 0 || e.spec.viewportHeight !== void 0) throw Error("Facet children do not support viewportWidth or viewportHeight. Set the viewport on the facet instead.");
			this.#y(e);
		}), this.#n = new dT(this.child, this, 0);
		for (let e of ["column", "row"]) {
			let t = this.#e[e];
			if (rT(t)) {
				let n = cT.create(e, this, this.child, t.header);
				n && this.#r.set(e, n);
			}
			if (t && t.header !== null) {
				let n = Hx(t.title === void 0 ? t.field : t.title, this.getConfigScopes(), { orient: e === "row" ? "left" : "top" });
				n && this.#i.push(new sS(n, this.context, this, this.child, this.getNextAutoName(e === "row" ? "facetTitleRow" : "facetTitleColumn")));
			}
		}
	}
	async syncGuideViews() {
		await this.#n.syncGuideViews(), this.invalidateSizeCache();
	}
	*[Symbol.iterator]() {
		this.#n ? yield* this.#n.getChildren() : this.child && (yield this.child), yield* this.#r.values(), yield* this.#i;
	}
	getFacetFields() {
		return this.#e.fields;
	}
	getSize() {
		return this.isConfiguredVisible() ? (this.#_(), this.#c?.completed ? this._cache("size/size", () => this.#f()) : this.#f()) : lr;
	}
	#u() {
		return this._cache("size/facetGrid", () => nT(this.#e, this.#a, this.spec.columns));
	}
	#d() {
		return this.#i.reduce((e, t) => e.add(t.getOverhang()), R.zero());
	}
	#f() {
		return iT(this.#u(), this.child.getViewportSize(), (e) => this.#h(e), this.#p(), this.#t).addPadding(this.#d());
	}
	#p() {
		return {
			row: this.#r.get("row")?.getLabelOverhang(this.#a.row) ?? R.zero(),
			column: this.#r.get("column")?.getLabelOverhang(this.#a.column) ?? R.zero()
		};
	}
	#m(e) {
		return _w(Object.values(this.#n.axes), e.column, e.row, this.#u());
	}
	#h(e) {
		return this.#n.getOverhangAndPadding(this.#m(e));
	}
	getTitlePlotCoords(e, t) {
		let n = e.modify({
			x: 0,
			y: 0
		}).shrink(this.#d()), r = L.unionAll(this.#g(n, t).map(({ childCoords: e }) => e));
		return r ? r.translateBy(e).intersect(e) : e;
	}
	#g(e, t) {
		return aT(this.#u(), e, this.child.getViewportSize(), (e) => this.#h(e), this.#p(), this.#t, t);
	}
	arrange(e, t, n = {}) {
		if (this.#o = [], this.#s = L.ZERO, !this.isConfiguredVisible()) return;
		super.arrange(e, t, n);
		for (let e of Object.values(this.#n.axes)) e.visit((e) => e.facetCoords.clear());
		this.#_(), e.pushView(this, t);
		let r = L.create(0, 0, t.width, t.height), i = this.#i.map((e) => (r = r.shrink(e.getOverhang()), {
			title: e,
			frame: r
		})), a = this.#g(r, e.getDevicePixelRatio()), o = ri(n), s = L.unionAll(a.map((e) => e.childCoords)) ?? L.ZERO;
		this.#s = ai(s.translateBy(t), o);
		let c = vw();
		for (let r of a) {
			let i = ai(r.viewportCoords.translateBy(t), o), a = r.childCoords.translateBy(t);
			this.#o.push({
				...r,
				viewportCoords: i,
				childCoords: a
			}), yw(e, {
				gridChild: this.#n,
				containerCoords: t,
				viewportCoords: a,
				viewCoords: a,
				axes: this.#m(r.cell)
			}, {
				...n,
				facetId: r.cell.facetId,
				firstFacet: this.#o.length === 1
			}, c);
		}
		for (let [i, o] of this.#r) o.updateLayout(i, a, this.#u(), r, this.#t), c.queueDecoration(o.titleSpec.zindex, Q.title, () => o.arrange(e, r.translateBy(t), n));
		if (i.length && a.length) for (let { title: r, frame: a } of i) c.queueDecoration(r.titleSpec.zindex, Q.title, () => r.arrange(e, oS(s, a, r.titleSpec).translateBy(t), n));
		c.arrange(), e.popView(this);
	}
	getInteractionCell(e) {
		return this.#o.find((t) => t.viewportCoords.containsPoint(e.x, e.y));
	}
	getZoomCoords(e) {
		let t = this.getInteractionCell(e);
		if (t) return t.childCoords;
		if (!this.#s.containsPoint(e.x, e.y)) return;
		let n, r = Infinity;
		for (let { childCoords: t, viewportCoords: i } of this.#o) {
			if (i.width <= 0 || i.height <= 0) continue;
			let a = e.x - E(e.x, t.x, t.x2), o = e.y - E(e.y, t.y, t.y2), s = a * a + o * o;
			s < r && (n = t, r = s);
		}
		if (n) return n.translate(e.x - E(e.x, n.x, n.x2), e.y - E(e.y, n.y, n.y2));
	}
	propagateInteraction(e) {
		Xb(this, e, () => {
			let t = this.getInteractionCell(e.point);
			t && this.child.isConfiguredVisible() && (e.facetId = t.cell.facetId, this.child.propagateInteraction(e));
		});
	}
	#_() {
		let e = this.getDataReadout();
		e && e !== this.#c && (this.#c = e, this.registerDisposer(e.observe(this.#l)), this.#v(), this.invalidateSizeCache());
	}
	#v() {
		let e = fT(this.#e, this.#c);
		return I(e.row, this.#a.row) && I(e.column, this.#a.column) ? !1 : (this.#a = e, this.invalidateSizeCache(), !0);
	}
	#y(e) {
		for (let t of [
			"scale",
			"axis",
			"legend"
		]) {
			if (e !== this && t === "legend") continue;
			let n = e.spec.resolve?.[t] ?? {}, r = e === this ? n : {
				x: n.x ?? n.default,
				y: n.y ?? n.default
			};
			for (let [n, i] of Object.entries(r)) if (i === "independent") throw Error(`FacetView currently supports only shared ${t} resolutions. Channel "${n}" is resolved independently in view "${e.name}".`);
		}
	}
}, dT = class extends hw {
	getInteractionCoords(e) {
		return this.layoutParent.getInteractionCell(e)?.childCoords;
	}
	getProjectionCoords(e, t) {
		return this.getInteractionCoords(t);
	}
	getAxisResolutionForAxis(e) {
		return this.view.getAxisResolution(e);
	}
};
function fT(e, t) {
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	for (let i of t?.completed ? t.getFacetIds() : []) {
		if (i === void 0) continue;
		let t = mn(i);
		e.row && n.add(t[0]), e.column && r.add(t.at(-1));
	}
	return {
		row: pT(n, e.row),
		column: pT(r, e.column)
	};
}
function pT(e, t) {
	let n = F(t?.domain);
	if (t && Object.hasOwn(t, "domain")) {
		if (!mT(n)) throw Error("Facet domain must resolve to an array of scalar values.");
		e = new Set(n);
	}
	let r = t?.sort ?? (n === void 0 ? "ascending" : void 0);
	if (r === void 0) return Array.from(e);
	if (Array.isArray(r)) {
		let t = new Set(r);
		return Array.from(t).filter((t) => e.has(t)).concat(Array.from(e).filter((e) => !t.has(e)));
	}
	return Array.from(e).sort(r === "descending" ? (e, t) => hT(t, e) : hT);
}
function mT(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e));
}
function hT(e, t) {
	return e < t ? -1 : +(e > t);
}
function gT(e) {
	let t, n, r = e.facet;
	if (Hv(r)) n = _T(r, "column");
	else if (Uv(r)) t = _T(r.row, "row"), n = _T(r.column, "column");
	else throw Error("Invalid facet specification: " + JSON.stringify(r));
	if (e.columns !== void 0 && !Hv(r)) throw Error("Facet \"columns\" requires a single field definition, not a row/column mapping.");
	if (e.columns !== void 0 && (!Number.isInteger(e.columns) || e.columns < 1)) throw Error("Facet \"columns\" must be a positive integer.");
	let i = [t?.field, n?.field].filter((e) => e !== void 0);
	if (!i.length) throw Error("Facet specification must define at least one field.");
	return {
		row: t,
		column: n,
		fields: i
	};
}
function _T(e, t) {
	if (e === void 0) return;
	if (!Hv(e)) throw Error(`Facet ${t} definition must define a field.`);
	let n = e.sort;
	if (n !== void 0 && n !== "ascending" && n !== "descending" && !mT(n)) throw Error("Facet sort must be \"ascending\", \"descending\", or an array of scalar values.");
	let r = e.header;
	if (r != null && (typeof r != "object" || Array.isArray(r) || Object.keys(r).some((e) => !sT.has(e)) || r.labels !== void 0 && typeof r.labels != "boolean" || r.format !== void 0 && typeof r.format != "string")) throw Error("Facet header must be null or an object with supported title properties, boolean \"labels\", and string \"format\".");
	return e;
}
function vT(e = 10) {
	if (typeof e != "number" && (typeof e != "object" || !e || Array.isArray(e) || Object.keys(e).some((e) => e !== "row" && e !== "column"))) throw Error("Facet spacing must be a number or an object with \"row\" and \"column\" gaps.");
	let { row: t = 10, column: n = 10 } = typeof e == "number" ? {
		row: e,
		column: e
	} : e;
	if (![t, n].every((e) => Number.isFinite(e) && e >= 0)) throw Error("Facet spacing must use finite nonnegative numbers.");
	return {
		row: t,
		column: n
	};
}
//#endregion
//#region ../core/src/view/surroundView.js
var yT = [
	"top",
	"right",
	"bottom",
	"left"
], bT = class e extends Hw {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = {
		x: 0,
		y: 0
	};
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, i, 3, a), this.spec = e;
		for (let t of Object.keys(e.surround)) if (!yT.includes(t)) throw this.#o(`Unknown surround side "${t}".`, e, ["surround", t]);
		if ("axes" in e || "viewportWidth" in e || "viewportHeight" in e) throw this.#o("Surround axes and viewports must be configured on its plots.", e);
		ST(e, this);
		for (let t of ["x", "y"]) if (this.getConfiguredOrDefaultResolution(t, "axis") !== "independent") throw this.#o("Surround does not support cross-region shared axes.", e, [
			"resolve",
			"axis",
			t
		]);
	}
	async initializeChildren() {
		this.#e = await this.context.createOrImportView(this.#i(this.spec.spec), this, this, "center", (e) => this.#a(e), { inheritEncoding: !0 });
		let e = await Promise.all(yT.flatMap((e) => {
			let t = this.spec.surround[e];
			return t === void 0 ? [] : [this.#r(e, t)];
		}));
		this.setChildren([this.#e, ...e]);
	}
	async #r(e, t) {
		let n = xT(e), r = n === "x" ? "y" : "x", i = n === "x" ? "width" : "height", a = Array.isArray(t) ? this.spec : t, o = Array.isArray(t) ? ["surround", e] : void 0, s = Array.isArray(t) ? { views: t } : t;
		if (!Array.isArray(s.views)) throw this.#o(`Surround ${e} requires a views array.`, a, o ?? ["views"]);
		let c = [
			"width",
			"height",
			"viewportWidth",
			"viewportHeight"
		].find((e) => e in s);
		if (c) throw this.#o(`Surround ${e} groups inherit their aligned size from the center; specify thickness on their plots.`, a, [c]);
		ST(s, this);
		let { views: l, ...u } = s, d = k(u);
		delete d.overhang;
		let f = l.map((t) => this.#i(t, e)), p = y(a, {
			...d,
			[i]: "container",
			...n === "x" ? { vconcat: f } : { hconcat: f }
		}, o), m = await this.context.createOrImportView(p, this, this, e, void 0, {
			inheritEncoding: !0,
			collapseWhenEmpty: !0,
			alignedChannel: n,
			resolutionBoundaryChannels: [r],
			childSpecValidator: (t) => this.#a(t, e)
		});
		return Array.isArray(t) && Vr(m), this.#t.set(m, e), m;
	}
	#i(e, t) {
		let n = k(e);
		return Tt(n) || this.#a(n, t), n;
	}
	#a(e, t) {
		let n = t && ft(e);
		if (!ze(e) && !n) throw this.#o(`Surround ${t ?? "center"} accepts unit or layer plots${t ? " and nested surrounds" : ""}.`, e);
		let r = t ? xT(t) : this.options.imposedAlignmentChannel;
		if (r) {
			let i = r === "x" ? "width" : "height";
			if (e[i] !== void 0) throw this.#o(`Surround ${t ?? "center"} plots inherit ${i} from the center; specify only their thickness.`, e, [i]);
			n || (e[i] = "container");
		}
		if ("viewportWidth" in e || "viewportHeight" in e) throw this.#o("Surround plots do not support scrollable viewports.", e);
	}
	#o(e, t, n = []) {
		return new Ze(e, this).withSpecLocation(t, n);
	}
	isConfiguredVisible() {
		return super.isConfiguredVisible() && (this.#e?.isConfiguredVisible() ?? !1);
	}
	getDefaultResolution(e, t) {
		return t === "scale" && (e === "x" || e === "y") ? "shared" : "independent";
	}
	get visibleChildren() {
		return this.isConfiguredVisible() ? super.visibleChildren : [];
	}
	get layoutGrid() {
		let e = this.visibleChildren.map(({ view: e }) => e === this.#e ? "center" : this.#t.get(e)), t = Number(e.includes("left")), n = Number(e.includes("top")), r = {
			center: [t, n],
			top: [t, 0],
			right: [t + 1, n],
			bottom: [t, n + 1],
			left: [0, n]
		};
		return new lb(e.map((e) => r[e]));
	}
	getPlotSizeChildren(e, t) {
		let n = t.find(({ view: e }) => e === this.#e);
		return n ? [n] : t;
	}
	alignsChild(e, t) {
		let n = this.#t.get(e);
		return e === this.#e || n !== void 0 && xT(n) === t;
	}
	getAlignmentAnchor(e) {
		return this.#e;
	}
	getFlexItems(e) {
		let t = super.getFlexItems(e), n = e === "column" ? "x" : "y";
		if (this.options.imposedAlignmentChannel === n || !t.length) return t;
		let r = this.layoutGrid.getCellCoords(0)[n === "x" ? 0 : 1], i = this.getViewSlot(r);
		return t.some((e, t) => t !== i && e.grow) ? t.map((e, t) => t !== i && e.grow ? { px: br((e.px ?? 0) + e.grow * this.#n[n], e) } : e) : t;
	}
	getStructuralSizeDefs(e) {
		let t = e === "x" ? "column" : "row", n = super.getFlexItems(t);
		if (!n.length || this.options.imposedAlignmentChannel === e) return super.getStructuralSizeDefs(e);
		let r = this.layoutGrid.getCellCoords(0)[e === "x" ? 0 : 1], i = this.getViewSlot(r), a = this.getGridOverhang();
		return {
			before: zr(Or(n.slice(0, i)), -a[e === "x" ? "left" : "top"]),
			after: zr(Or(n.slice(i + 1)), -a[e === "x" ? "right" : "bottom"])
		};
	}
	prepareLayoutSize(e, t, n, r) {
		if (n === this.#n.x && r === this.#n.y) return !1;
		let i = this.getOverhang();
		this.#n = {
			x: n,
			y: r
		}, this._invalidateCacheByPrefix("size");
		let a = this.getOverhang();
		return yT.some((e) => i[e] !== a[e]);
	}
	getTrackSizeAndInsets(e, t, n, r) {
		let i = { ...r }, a = e === "x" ? "width" : "height";
		if (t.some((e) => e.view === this.#e)) {
			let t = e === "x" ? ["left", "right"] : ["top", "bottom"];
			for (let [e, n] of t.entries()) this.visibleChildren.some((e) => this.#t.get(e.view) === n) && (i[e === 0 ? "before" : "after"] = 0);
		} else {
			let o = t[0], s = this.#t.get(o.view), c = s === "left" || s === "top" ? "before" : "after", l = this.getChildOverhangAndPadding(o)[a] + (this.spec.spacing ?? 10), u = this.#s(e, c);
			if (n.grow) {
				let e = Math.min(n.maxPx ?? Infinity, u - l);
				e > gr(n) && (n = {
					...n,
					minPx: e
				});
			}
			i[c] = Math.max(r[c], u - gr(n) - l);
		}
		return {
			size: n,
			...i
		};
	}
	#s(e, t) {
		return Math.max(0, ...this.visibleChildren.filter((t) => this.alignsChild(t.view, e)).map((n) => n.view.getAlignment(e)[t]));
	}
	getChildOverhangAndPadding(e) {
		let t = this.#t.get(e.view);
		if (!t) return e.getOverhangAndPadding();
		let n = this.spec.surround[t], r = Array.isArray(n) ? void 0 : n.overhang, i = e.view.getStructuralOverhang(), a = Sr(e.getOverhangAndPadding(), r, i), o = xT(t) === "x", s = o ? ["left", "right"] : ["top", "bottom"], c = { ...a };
		for (let n of s) {
			let a = this.visibleChildren.find(({ view: e }) => this.#t.get(e) === n);
			if (!a || a.view.getAlignment(xT(n))[t === "top" || t === "left" ? "before" : "after"] > 0 || r?.[n] === !0 || this.#c(e.view, n) || !o && a.getOverhangAndPadding()[t] > 0) continue;
			let s = o ? "width" : "height", l = gr(a.view.getViewportSize()[s]) + (this.spec.spacing ?? 10);
			c[n] = Math.max(i[n], c[n] - l);
		}
		return R.createFromRecord(c);
	}
	#c(e, t) {
		return [e, ...e.children].some((e) => e.isConfiguredVisible() && (e.spec.overhang?.[t] === !0 || e.getPadding()[t] > 0));
	}
	getTrackPlotGeometry() {
		let e = this.#e.coords;
		return e ? {
			content: e,
			viewport: e
		} : void 0;
	}
	async syncGuideViews(e) {
		this.#l(), await super.syncGuideViews(e);
	}
	#l() {
		if (this.resolutions.axis.x || this.resolutions.axis.y) throw this.#o("Surround does not support axes hoisted from its plots.", this.spec);
		let e = new Set(Array.from(this.#t.values(), xT));
		for (let t of e) this.#u(this.#e, t, "center");
		for (let [e, t] of this.#t) this.#u(e, xT(t), t);
		for (let e of this.getDescendants()) if (e instanceof X && !c(e)) for (let t of ["x", "y"]) {
			let n = e.getAxisResolution(t);
			if (n && this.getDataAncestors().includes(n.hostView)) throw new Ze("Surround does not support axes hoisted from its plots.", e);
		}
	}
	#u(t, n, r) {
		t.visit((t) => {
			if (t instanceof e) return this.#u(t.#e, n, r), qr;
			if (t instanceof X && !c(t)) for (let e of [n, n === "x" ? "x2" : "y2"]) {
				let i = Lt(t.mark.encoding[e]);
				if (!i || i.scale === null) continue;
				let a = h(i.resolutionChannel ?? e);
				if (!S(a) || t.getScaleResolution(a) !== this.#e.getScaleResolution(n)) throw new Ze(`Surround ${r} plot "${t.name}" must share the center's ${n} scale.`, t).withSpecLocation(t.spec, ["encoding", e]);
			}
		});
	}
	arrange(t, n, r = {}) {
		if (!this.layoutParent) {
			let e = this.getPadding();
			this.prepareLayoutSize(n.width, n.height, ur(super.getFlexItems("column"), n.width - e.width).growth, ur(super.getFlexItems("row"), n.height - e.height).growth);
		}
		if (super.arrange(t, n, r), !this.isConfiguredVisible()) return;
		this.#l();
		let i = this.#e.coords, a = .5 / t.getDevicePixelRatio();
		for (let [t, n] of this.#t) {
			let r = xT(n), o = r === "x" ? "width" : "height";
			t.visit((t) => {
				if (!t.isConfiguredVisible() || c(t)) return qr;
				if (t instanceof X || t instanceof e) {
					let s = t.getAlignmentCoords(r);
					if (Math.abs(s[r] - i[r]) > a || Math.abs(s[o] - i[o]) > a) throw new Ze(`Surround ${n} plot "${t.name}" has an incompatible ${r} plotting span.`, t);
					if (t instanceof e) return qr;
				}
			});
		}
		if (this.children.some((t) => t instanceof Hw && t.children.some((t) => t instanceof e))) {
			let e = this.visibleChildren.map((e) => e.view.getLayoutFootprints());
			for (let t = 0; t < e.length; t++) for (let n = t + 1; n < e.length; n++) for (let r of e[t]) for (let t of e[n]) {
				if (r.chrome && t.chrome) continue;
				let e = r.coords, n = t.coords;
				if (Math.min(e.x2, n.x2) - Math.max(e.x, n.x) > a && Math.min(e.y2, n.y2) - Math.max(e.y, n.y) > a) throw new Ze(`Surround panels "${r.view.name}" and "${t.view.name}" overlap.`, t.view).withSpecLocation();
			}
		}
	}
};
function xT(e) {
	return e === "top" || e === "bottom" ? "x" : "y";
}
function ST(e, t) {
	if (e.params?.some((e) => ue(e) || g(e) && _e(e.select).type === "interval")) throw new Ze("Surround input controllers must be configured on its plots.", t);
}
//#endregion
//#region ../core/src/config/resolveConfig.js
function CT({ defaultConfig: e, builtInTheme: t, theme: n }) {
	return z([
		e,
		t,
		n
	]);
}
function wT(e, t) {
	if (e || t) return z([e, t]);
}
//#endregion
//#region ../core/src/view/viewFactory.js
var TT = "viewRoot", ET = /* @__PURE__ */ new WeakMap();
function DT(e) {
	return ET.get(e) ?? e;
}
var OT = class {
	#e = /* @__PURE__ */ new Map();
	constructor(e = {}) {
		this.options = {
			allowImport: !0,
			wrapRoot: !0,
			...e
		};
		let t = (e) => (t, n, r, i, a, o) => new e(t, n, r, i, a, o);
		this.addViewType(Ne, t(cb)), this.addViewType(He, ((e, t, n, r, i, a) => new cb(be(e), t, n, r, i, a))), this.addViewType(it, t(X)), this.addViewType(Ue, t(Qw)), this.addViewType(et, t(Qw)), this.addViewType(bt, t(Qw)), this.addViewType(Ae, t(uT)), this.addViewType(ft, t(bT));
	}
	addViewType(e, t) {
		this.#e.set(e, t);
	}
	createView(e, t, n, r, i, a) {
		if (!a?.chrome && (!n || !c(n))) {
			e = Ke(e, r, a?.inheritEncoding);
			let t = _t(e);
			(t || t === null && st(r)) && (a = {
				...a,
				resolutionBoundaryChannels: [...a?.resolutionBoundaryChannels ?? [], "y"]
			});
		}
		for (let [o, s] of this.#e) if (o(e)) return s(e, t, n, r, i, a);
		throw MT(e) ? Error("SampleView is not supported by the @genome-spy/core package. Use @genome-spy/app instead!") : Error("Invalid spec, cannot figure out the view type from the properties: " + JSON.stringify([...Object.keys(e)]));
	}
	isViewSpec(e) {
		let t = [...this.#e.keys()].filter((t) => t(e));
		if (t.length > 1) throw Error("Ambiguous spec. Cannot create a view!");
		return t.length == 1;
	}
	async createOrImportView(e, t, n, r, i, a, o) {
		let s, c = Tt(e) ? e.name ?? null : void 0;
		if (Tt(e)) {
			let i;
			if ("url" in e.import) {
				if (this.options.allowImport) i = await qv(e, r.getBaseUrl(), t);
				else throw new Ze("Importing views is not allowed!", n);
			} else if ("template" in e.import) i = AT(e.import.template, r);
			else throw Error("Invalid import: " + JSON.stringify(e));
			a?.(i), jT(i, e), s = i;
		} else s = e;
		r || (s = y(s, {
			...s,
			params: _v(s.params)
		}));
		let l = (e) => e?.params?.some((e) => g(e) && _e(e.select).type == "interval"), u = Ue(s) || et(s) || bt(s) || ft(s), d = !r && this.options.wrapRoot && i === "viewRoot" && (!u || s.title !== void 0 || l(s));
		if (d) {
			let e = y(s, { ...s });
			delete e.theme, s = {
				name: "implicitRoot",
				vconcat: [e]
			};
		}
		r?.options.deferredScaleRegistrations && (o = {
			deferredScaleRegistrations: r.options.deferredScaleRegistrations,
			...o
		});
		let f = this.createView(s, t, n, r, i, o);
		try {
			kT(f);
			let e = f.spec.data;
			if (e && "lazy" in e) {
				let t = us(e.lazy);
				t && await t;
			}
			for (let { transform: e } of dr(f.spec.transform ?? [])) e.type === "publish" && f.namedDataScope.declareDerived(e);
			if (c !== void 0 && Kr(f, c), d && Vr(f), f instanceof Ji && await f.initializeChildren(), d) {
				let e = f;
				ET.set(f, e.children[0]);
			}
			return f.registerSizeInvalidation(), f;
		} catch (e) {
			throw f.disposeSubtree({ checkDependencies: !1 }), e;
		} finally {
			delete f.options.deferredScaleRegistrations;
		}
	}
};
function kT(e) {
	let { spec: t, layoutParent: n, aspectRatio: r } = e;
	if (r === void 0) return;
	let i = (n) => {
		throw new Ze(n, e).withSpecLocation(t, ["aspectRatio"]);
	};
	(!Number.isFinite(r) || r <= 0) && i("aspectRatio must be a positive, finite number."), e instanceof X || e instanceof cb || i("Set aspectRatio on a unit, layer, or multiscale plot."), (t.width == null || t.height !== void 0) && i("aspectRatio requires an explicit width and an omitted height."), (t.viewportWidth != null || !n?.getLayoutAncestors().every((e) => e instanceof Qw && e.spec.viewportWidth == null)) && i("aspectRatio requires a plot nested only in concatenations, without viewportWidth on the plot or its ancestors.");
}
function AT(e, t) {
	let n = t.spec?.templates?.[e];
	if (n) return k(n);
	if (t.dataParent) return AT(e, t.dataParent);
	throw Error(`Cannot find template "${e}" in current view or its ancestors!`);
}
function jT(e, t) {
	t.name != null && (e.name = t.name), t.visible != null && (e.visible = t.visible), t.zindex != null && (e.zindex = t.zindex), e.config = wT(t.config, e.config);
	let n = nr(t.params) ? t.params : Yn(t.params) ? Object.entries(t.params).map(([e, t]) => ({
		name: e,
		value: t
	})) : [];
	if (n.length) {
		e.params ??= [];
		for (let t of n) {
			let n = e.params.findIndex((e) => e.name == t.name);
			n >= 0 && (e.params[n] = t);
		}
		for (let t of n) e.params.some((e) => e.name == t.name) || e.params.push(t);
	}
}
function MT(e) {
	return "samples" in e && Yn(e.samples) && "spec" in e && Yn(e.spec);
}
//#endregion
//#region ../core/src/utils/inertia.js
var NT = class {
	constructor(e, t) {
		this.animator = e, this.disabled = !!t, this.maxDistance = 500, this.callback = null, this.targetValue = 0, this.lastValue = 0, this.smoother = mr(e, (e) => {
			let t = e.x - this.lastValue;
			this.lastValue = e.x, this.callback?.(t);
		}, 40, .1, { x: 0 });
	}
	cancel() {
		this.lastValue !== this.targetValue && (this.targetValue = Hn([this.lastValue, this.targetValue], .3), this.smoother({ x: this.targetValue }));
	}
	stop() {
		this.smoother.stop(), this.targetValue = this.lastValue, this.callback = null;
	}
	setMomentum(e, t) {
		if (this.disabled) {
			t(e);
			return;
		}
		this.callback = t;
		let n = E(this.targetValue + e - this.lastValue, -this.maxDistance, this.maxDistance);
		this.targetValue = this.lastValue + n, this.smoother({ x: this.targetValue });
	}
};
function PT(e) {
	let t = {}, n = [
		"string",
		"number",
		"boolean"
	], r = [
		"wheelDelta",
		"wheelDeltaX",
		"wheelDeltaY"
	];
	for (let i in e) {
		let a = i;
		!r.includes(i) && n.includes(typeof e[a]) && (t[a] = e[a]);
	}
	return t;
}
//#endregion
//#region ../core/src/utils/interaction.js
var FT = class {
	markHit;
	cursor;
	#e;
	#t;
	constructor(e, t, n) {
		this.point = e, this.#n = t, this.stopped = !1, this.wheelClaimed = !1, this.wheelOwner = void 0, this.wheelScroll = void 0, this.wheelSmooth = !0, this.#r = n, this.pointedViews = /* @__PURE__ */ new Map(), this.facetId = void 0, this.target = void 0, this.currentTarget = void 0, this.relatedTarget = void 0;
	}
	#n;
	#r;
	#i;
	get uiEvent() {
		return this.#n;
	}
	set uiEvent(e) {
		this.#n = e, this.#e = void 0, this.#t = void 0, this.#i = void 0;
	}
	stopPropagation() {
		this.stopped = !0;
	}
	claimWheel(e = this.target, { scroll: t = void 0, smooth: n = !0 } = {}) {
		if (this.type !== "wheel" && this.type !== "wheelclaimprobe") throw Error("Can claim wheel only for wheel events!");
		this.wheelClaimed = !0, this.wheelOwner = e, this.wheelScroll = t, this.wheelSmooth = n;
	}
	get wheelIntent() {
		return "intent" in this.uiEvent ? this.uiEvent.intent ?? "default" : "default";
	}
	setWheelDeltas(e, t) {
		if (!ix(this.uiEvent)) throw Error("Not a WheelEvent!");
		this.#i = {
			deltaX: e,
			deltaY: t
		}, this.#t = void 0;
	}
	get type() {
		return this.#r ?? rx(this.uiEvent.type);
	}
	set type(e) {
		this.#r = e;
	}
	get proxiedMouseEvent() {
		return this.#e ||= ox(this.mouseEvent), this.#e;
	}
	get mouseEvent() {
		if ("pointerEvent" in this.uiEvent) return this.uiEvent.pointerEvent;
		if ("sourceEvent" in this.uiEvent) return this.uiEvent.sourceEvent;
		if (this.uiEvent instanceof MouseEvent) return this.uiEvent;
		throw Error("Not a MouseEvent!");
	}
	get wheelEvent() {
		if ("sourceEvent" in this.uiEvent) return this.uiEvent.sourceEvent;
		if (!ix(this.uiEvent)) throw Error("Not a WheelEvent!");
		return this.#i ? (this.#t ||= ax(this.uiEvent, this.#i.deltaX, this.#i.deltaY), this.#t) : this.uiEvent;
	}
};
//#endregion
//#region ../core/src/genomeSpy/interactionDispatcher.js
function IT(e, t) {
	return e === t || e !== void 0 && t !== void 0 && I(e, t);
}
var LT = class {
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	constructor({ viewRoot: e }) {
		this.#e = e;
	}
	dispatch(e, t, n) {
		this.#t = e;
		let r = new FT(e, t);
		return r.markHit = n, this.#e.propagateInteraction(r), this.#n = r.target, r.type === "mousemove" && this.#i(r), r;
	}
	handlePointerLeave(e) {
		if (!this.#t || this.#r.size === 0) {
			this.#r.clear(), this.#n = void 0;
			return;
		}
		let t = new FT(this.#t, e, "mouseleave");
		this.#a(t, Array.from(this.#r.keys()), "mouseleave", void 0, this.#r), this.#r.clear(), this.#n = void 0;
	}
	getCurrentTarget() {
		return this.#n;
	}
	#i(e) {
		let t = e.pointedViews;
		if (t.size === 0) for (let n of this.#o(e.target)) t.set(n, void 0);
		let n = Array.from(t.keys()), r = Array.from(this.#r.keys()), i = r.filter((e) => !t.has(e) || !IT(t.get(e), this.#r.get(e))), a = n.filter((e) => !this.#r.has(e) || !IT(t.get(e), this.#r.get(e)));
		i.length > 0 && this.#a(e, i, "mouseleave", n.at(-1), this.#r), a.length > 0 && this.#a(e, a, "mouseenter", r.at(-1), t), this.#r = t;
	}
	#a(e, t, n, r, i) {
		for (let a = 0; a < t.length; a++) {
			let o = t[n === "mouseleave" ? t.length - 1 - a : a], s = new FT(e.point, e.uiEvent, n);
			if (s.target = o, s.currentTarget = o, s.relatedTarget = r, s.facetId = i.get(o), s.pointedViews = e.pointedViews, this.#s(o, s), s.stopped) return;
		}
	}
	#o(e) {
		return e ? e.getLayoutAncestors().reverse() : [];
	}
	#s(e, t) {
		e.handleInteraction(t, !0), !t.stopped && e.handleInteraction(t, !1);
	}
}, RT = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor({ canvas: e }) {
		this.#e = e;
	}
	update({ target: e, hover: t }) {
		this.#a(zT(e, t));
	}
	setInteractionCursor(e) {
		this.#i !== e && (this.#i = e, this.#o());
	}
	clear() {
		this.#i = void 0, this.#a(void 0);
	}
	#a(e) {
		let t = e?.getCursorSpec?.();
		this.#t === e && this.#n === t || (this.#r?.(), this.#r = void 0, this.#t = e, this.#n = t, e?.watchCursor?.(() => this.#o(), (e) => {
			this.#r = e;
		})), this.#o();
	}
	#o() {
		let e = this.#i ?? this.#t?.getCursor();
		this.#e.style.cursor = typeof e == "string" ? e : "";
	}
};
function zT(e, t) {
	let n = t?.mark;
	if (n?.getCursorSpec?.() !== void 0) return n;
	for (let t of e?.getLayoutAncestors() ?? []) if (t.getCursorSpec?.() !== void 0) return t;
}
//#endregion
//#region ../core/src/genomeSpy/interactionController.js
var BT = 4, VT = [
	"click",
	"dblclick",
	"contextmenu"
], HT = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	#m;
	#h;
	#g;
	#_ = !1;
	#v = !1;
	#y = !1;
	#b = 0;
	#x = !1;
	#S = 0;
	#C = new Pv();
	#w = /* @__PURE__ */ new Set();
	#T = /* @__PURE__ */ new Set();
	#E;
	#D = (e) => console.error(e);
	#O = () => !0;
	#k() {
		this.#n.sticky = !1, this.#y = !0, this.#n.clear();
	}
	constructor({ viewRoot: e, canvas: t, tooltip: n, animator: r, emitEvent: i, tooltipHandlers: a, renderPickingFramebuffer: o, readPickingId: s, resolveCellIndex: c, reportError: l, canPick: u, wheelBehavior: d = "default" }) {
		this.#e = e, this.#m = d, this.#t = t, this.#n = n, this.#r = r, this.#i = i, this.#a = a, this.#o = o ?? (() => {}), this.#s = s, this.#c = c, this.#D = l ?? this.#D, this.#O = u ?? this.#O, this.#l = new LT({ viewRoot: e }), this.#u = new RT({ canvas: t }), this.#d = void 0, this.#f = new NT(this.#r), this.#h = void 0, this.#g = void 0;
	}
	getCurrentHover() {
		return this.#d;
	}
	subscribeMarkEvent(e, t, n) {
		if (!VT.includes(t)) throw Error(`Unsupported mark event type: ${t}`);
		let r = {
			view: e,
			type: t,
			listener: n
		};
		return this.#w.add(r), () => this.#w.delete(r);
	}
	subscribeHover(e, t) {
		let n = {
			view: e,
			listener: t
		};
		this.#T.add(n);
		try {
			t(this.#H(e));
		} catch (e) {
			this.#D(e);
		}
		return () => this.#T.delete(n);
	}
	async pick(e, t) {
		if (!this.#s) throw Error("Explicit picking is not supported by this renderer.");
		let n = new lx(e.x, e.y);
		if (!this.#M(n)) throw Error("Pick point must be inside the canvas.");
		if (!this.#O()) return { status: "invalidated" };
		let r = this.#S;
		this.#o();
		let i = await this.#s(e.x, e.y);
		if (r !== this.#S || !this.#O()) return { status: "invalidated" };
		let a = this.#B(e.x, e.y, i ?? 0, t);
		return a ? {
			status: "hit",
			hit: a
		} : { status: "empty" };
	}
	invalidatePendingPicks() {
		this.#S++;
	}
	subscribeNativeEvent(e, t) {
		if (![
			...VT,
			"mousedown",
			"mouseup",
			"mousemove",
			"mouseenter",
			"mouseleave",
			"wheel"
		].includes(e)) throw Error(`Unsupported native event type: ${e}`);
		return this.#C.add(e, t), () => this.#C.remove(e, t);
	}
	suspendHoverTracking() {
		this.#b++, !this.#v && (this.#W(), this.#I());
	}
	resumeHoverTracking(e) {
		if (this.#b <= 0 || (this.#b--, this.#b > 0) || (this.#I(), this.#L())) return;
		e && (this.#g = this.#j(e)), e?.type !== "pointerup" && this.#u.setInteractionCursor(void 0);
		let t = this.#g;
		t && this.#M(t) ? this.#P(t) : (e && this.#l.handlePointerLeave(e), this.#W(), this.#u.clear());
	}
	registerInteractionEvents() {
		let e = this.#t, t = new AbortController(), n = { signal: t.signal }, r = performance.now(), i = !1, a = !1, o, s = (e) => {
			if (!o || e && o.id !== e.pointerId) return;
			let t = e?.type === "pointermove" || e?.type === "pointerleave";
			if (t && !this.#v) return;
			let { button: n, timer: r } = o;
			o = void 0, n === 2 ? this.#n.popEnabledState() : (clearTimeout(r), this.#v && (this.#v = !1, t && this.#b > 0 && this.#I()));
		}, c = (e, t, n) => {
			let r = this.#l.dispatch(e, t, n);
			if (!this.#_ && !this.#v && this.#n.clear(), t instanceof MouseEvent) {
				let e = this.#b === 0;
				(r.type === "mousedown" || r.type === "mouseup" || r.type === "mousemove" && e) && this.#u.setInteractionCursor(r.cursor), e && this.#F(r.target);
			}
			return r;
		}, l, u, d = (e, t) => {
			let n = {};
			u = n;
			let r, i = this.#R(e.x, e.y, () => u === n && !l, (e) => {
				r = e ?? null;
			});
			i ? i.then((i) => {
				if (u !== n) return;
				u = void 0, i && c(e, t, r);
				let a = l;
				l = void 0, a && d(a.point, a.event);
			}) : (u = void 0, c(e, t, r));
		}, f, p = (e, t) => {
			let n = e.then((e) => {
				f === n && (f = void 0), e && t();
			});
			f = n;
		}, m = (e, t) => {
			let n = performance.now(), o = n - r < 200;
			if (e instanceof MouseEvent) {
				let s = rx(e.type), m = t ?? this.#j(e);
				if (s === "click" || s === "dblclick") {
					let t = e.isTrusted && e.detail > 0;
					if (("pointerType" in e ? e.pointerType === "touch" : a && t) || t && !this.#M(m)) return;
				}
				let h = !1;
				if (this.#C.emit(s, {
					sourceEvent: e,
					point: m,
					preventViewDefault: () => {
						h = !0;
					}
				}, this.#D), h) {
					s === "wheel" && this.#A();
					return;
				}
				let g, _;
				if (VT.includes(s) && (g = this.#R(m.x, m.y, void 0, (t) => {
					_ = t ?? null, this.#V(e, m, t);
				}, f)), s !== "contextmenu" && this.#L()) {
					s === "wheel" && this.#A();
					return;
				}
				if (this.#g = m, s === "mousemove") {
					if (!o && this.#b === 0 && (this.#y = !1, this.#n.handleMouseMove(e), this.#_ = !1, e.buttons === 0 && !hx())) {
						u ? l = {
							point: m,
							event: e
						} : d(m, e), this.#f.cancel();
						return;
					}
					u = void 0, l = void 0;
				}
				if (s != "wheel" && this.#f.cancel(), (s == "mousedown" || s == "mouseup") && !hx()) this.#o();
				else if (s == "wheel") {
					r = n, this.#_ = !1;
					let t = e, i = Math.abs(t.deltaX) > Math.abs(t.deltaY), a = this.#m === "cooperative", o = a && !t.ctrlKey;
					if (!t.deltaX && !t.deltaY || o && i) {
						this.#A();
						return;
					}
					let s = () => c(m, {
						type: "wheelclaimprobe",
						sourceEvent: t,
						intent: o ? "scroll" : a ? "chart" : "default"
					}), l = s();
					if (l.wheelScroll || o || !l.wheelClaimed) {
						if (this.#A(), l.wheelScroll) {
							t.preventDefault(), l.wheelScroll();
							return;
						}
						if (a) return;
					} else {
						let e = l.wheelOwner;
						if (this.#p === e ? gx(this.#r) : this.#A(), this.#p = e, t.preventDefault(), !i && l.wheelSmooth) {
							let n = PT(t);
							this.#f.setMomentum(t.deltaY * (t.deltaMode ? 80 : 1), (r) => {
								let i = s();
								!i.wheelClaimed || i.wheelScroll || i.wheelOwner !== e || !i.wheelSmooth ? this.#A() : c(m, new WheelEvent("wheel", {
									...n,
									ctrlKey: t.ctrlKey,
									deltaMode: 0,
									deltaX: 0,
									deltaY: r
								}));
							});
							return;
						}
						this.#f.stop();
					}
					i && this.#W();
				}
				if (s === "click" && i) return;
				let v = s === "click" && this.#h?.subtract(lx.fromMouseEvent(e)).length >= 3, y = () => {
					if (s === "click") {
						let e = this.#d;
						if (this.#i("click", {
							type: s,
							viewPath: e?.mark.unitView.getLayoutAncestors().map((e) => e.name).reverse() ?? null,
							datum: e?.datum ?? null
						}), v) return;
					}
					c(m, e, _), s === "dblclick" && this.#b === 0 && this.#M(m) && this.#N();
				};
				g ? p(g, y) : y();
			}
		}, h = /* @__PURE__ */ new Map(), g = () => {
			let e = h.values(), t = e.next().value;
			if (!t) return;
			let n = e.next().value;
			return {
				pointerCount: n ? 2 : 1,
				centerX: n ? (t.clientX + n.clientX) / 2 : t.clientX,
				centerY: n ? (t.clientY + n.clientY) / 2 : t.clientY,
				distance: n ? UT(t, n) : 0
			};
		}, _ = (t, n, r = 0, i = 0, a = 0) => {
			c(lx.fromCanvas(e, t.centerX, t.centerY), {
				type: "touchgesture",
				phase: n,
				pointerCount: t.pointerCount,
				xDelta: r,
				yDelta: i,
				zDelta: a
			});
		}, v, y, b, x = (e, t) => {
			if (this.#L()) return;
			let n = {
				type: "touchdragstart",
				pointerEvent: e,
				activeEvent: t
			};
			if (!c(this.#j(e), n).stopped) {
				if (n.brush && (!n.panAvailable || n.brush.overridesPan)) {
					if (t.type === "pointermove") return n.brush.start();
				} else if (n.ruler && (!n.panAvailable || n.ruler.overridesPan)) return n.ruler.start();
			}
		}, S = (t, n) => {
			let { type: r, pointerId: i } = t, a = r === "pointerdown", o = r === "pointermove";
			if (!a && !h.has(i)) return;
			a && (e.setPointerCapture(i), h.size === 0 ? (y = t, gx(this.#r)) : (y = void 0, b?.(), b = void 0)), a || o ? (this.#f.cancel(), h.set(i, t)) : h.delete(i), this.#_ = !1;
			let s = v, l = g(), u = y, d = u && UT(u, t) < BT;
			if (o && d) return;
			if (v = l, a) {
				u && (b = x(u, t), b && (y = void 0));
				return;
			}
			if (y = void 0, !o) {
				if (b) {
					b = void 0;
					return;
				}
				if (!n && d && !this.#L()) {
					let e = this.#j(t);
					this.#M(e) && c(e, {
						type: "touchtap",
						pointerEvent: t
					});
				}
				(n || !l) && _(s, n ? "cancel" : "end");
				return;
			}
			if (u && (b = x(u, t)), b) return;
			let f = l.centerX - s.centerX, p = l.centerY - s.centerY, m = s.distance > 0 && l.distance > 0 ? Math.log2(s.distance / l.distance) : 0;
			(f !== 0 || p !== 0 || m !== 0) && Number.isFinite(f) && Number.isFinite(p) && Number.isFinite(m) && _(s, "move", f, p, m);
		}, C = (e) => {
			if (s(), this.#h = lx.fromMouseEvent(e), this.#v = !1, i = this.#n.sticky, i && this.#k(), e.button === 2) this.#n.pushEnabledState(!1), o = {
				id: e.pointerId,
				button: e.button
			};
			else if (e.button === 0 && this.#n.visible) {
				this.#v = !0;
				let t = e.shiftKey || e.ctrlKey || e.metaKey ? void 0 : setTimeout(() => {
					i = !0, this.#v = !1, this.#n.sticky = !0;
				}, 400);
				o = {
					id: e.pointerId,
					button: e.button,
					timer: t
				};
			}
		}, w = (e) => {
			let { type: t, pointerId: n, pointerType: r } = e, i = r === "touch", o = t === "pointercancel" || t === "lostpointercapture";
			if (t === "pointerdown" && (a = i), o && s(e), i || o && h.has(n)) (o || t === "pointerdown" || t === "pointermove" || t === "pointerup") && S(e, o);
			else if (!o) {
				switch (t) {
					case "pointerdown":
						C(e);
						break;
					case "pointermove":
					case "pointerup": {
						s(e);
						let t = this.#j(e);
						this.#M(t) && m(e, t);
						return;
					}
					case "pointerleave":
						s(e);
						break;
					case "pointerout":
						if (this.#L()) return;
						if (this.#b > 0) {
							this.#I();
							return;
						}
						this.#l.handlePointerLeave(e), this.#u.clear(), this.#n.clear(), this.#W(), this.#g = void 0, u = void 0, l = void 0;
						return;
				}
				m(e);
			}
		};
		for (let t of nx) e.addEventListener(t, w, n);
		e.addEventListener("pointercancel", w, n), e.addEventListener("lostpointercapture", w, n);
		for (let t of VT) e.addEventListener(t, m, n);
		if (e.addEventListener("wheel", m, {
			...n,
			passive: !1
		}), e.addEventListener("dragstart", (e) => e.stopPropagation(), n), globalThis.document?.addEventListener) {
			let t = {
				...n,
				capture: !0
			};
			document.addEventListener("pointerdown", (t) => {
				this.#n.sticky && !t.composedPath().includes(e) && !this.#n.containsEvent(t) && this.#k();
			}, t), document.addEventListener("pointerup", s, t), document.addEventListener("pointercancel", s, t);
		}
		return () => {
			t.abort(), s(), b?.();
			for (let t of h.keys()) e.hasPointerCapture(t) && e.releasePointerCapture(t);
			h.clear(), this.#A(), this.#C.clear(), this.#w.clear(), this.#T.clear();
		};
	}
	#A() {
		this.#f.stop(), this.#p = void 0, gx(this.#r);
	}
	#j(e) {
		return lx.fromCanvas(this.#t, e.clientX, e.clientY);
	}
	#M(e) {
		let t = this.#t;
		return e.x >= 0 && e.y >= 0 && e.x <= t.clientWidth && e.y <= t.clientHeight;
	}
	#N() {
		this.#x || (this.#x = !0, this.#r.requestRender(), window.requestAnimationFrame(() => {
			if (this.#x = !1, this.#b > 0 || this.#L()) return;
			let e = this.#g;
			!e || !this.#M(e) ? (this.#W(), this.#u.clear()) : (this.#I(), this.#P(e));
		}));
	}
	#P(e) {
		hx() ? this.#F(this.#l.getCurrentTarget()) : this.#R(e.x, e.y, () => this.#b === 0 && !this.#L() && this.#g === e, () => this.#F(this.#l.getCurrentTarget()));
	}
	#F(e) {
		this.#u.update({
			target: e,
			hover: this.#d
		});
	}
	#I() {
		this.#n.clear(), this.#_ = !1;
	}
	#L() {
		return typeof document < "u" && !!document.body && document.body.classList.contains("gs-freeze-interaction");
	}
	#R(e, t, n = () => !0, r, i) {
		if (!this.#O()) {
			r?.(void 0);
			return;
		}
		let a = this.#S;
		this.#o();
		let o = this.#s?.(e, t) ?? 0, s = (i) => {
			if (a !== this.#S || !this.#O() || !n()) return !1;
			this.#_ = !1;
			let o = this.#B(e, t, i ?? 0);
			return this.#z(a, o), r?.(o), !0;
		};
		if (o instanceof Promise || i) return (i ? Promise.all([i, o]).then(([, e]) => e) : Promise.resolve(o)).then(s, (e) => (console.error("Picking failed.", e), !1));
		s(o);
	}
	#z(e, t) {
		if (this.#E = e, this.#U(t ?? null), this.#d) {
			let e = this.#d, t = e.mark;
			this.updateTooltip(e.datum, async () => {
				if (!t.isPickingParticipant()) return;
				let n = t.properties.tooltip;
				if (n !== null && n !== !1) {
					let r = n?.handler ?? "default", i = this.#a[r];
					if (!i) throw Error("No such tooltip handler: " + r);
					let { datum: a, context: o } = yy(e, n?.params);
					return i(a, t, n?.params, o);
				}
			}, e);
		}
	}
	#B(e, t, n, r) {
		if (n === 0) return;
		let i, a = !1;
		return this.#e.visit((o) => {
			if (o instanceof X && o.mark.isPickingParticipant() && (!r || o.getLayoutAncestors().includes(r))) {
				let r = o.mark;
				for (let [s, c] of o.facetCoords) {
					let l = s !== void 0 && o.getLayoutAncestors().some((e) => Ae(e.spec)) ? s : void 0, u = c.containsPoint(e, t), d = o.mark.properties.clip, f = d === !0 || d === "x" && (e < c.x || e > c.x2) || d === "y" && (t < c.y || t > c.y2);
					if (!u && (l !== void 0 || a || f)) continue;
					let p = o.getDataReadout()?.findDatumByUniqueId(n);
					if (p) {
						let o = this.#c?.(r, p, e, t, l);
						if (o === null) continue;
						i = {
							mark: r,
							datum: p,
							uniqueId: n,
							...o === void 0 ? {} : { cellIndex: o },
							...l === void 0 ? {} : { facetId: l }
						}, a = u;
					}
					break;
				}
			}
			if (a) return Yr;
		}), i;
	}
	#V(e, t, n) {
		if (n) {
			for (let r of [...this.#w]) if (r.type === e.type && n.mark.unitView.getLayoutAncestors().includes(r.view)) try {
				let i = r.listener({
					sourceEvent: e,
					point: t,
					hit: n
				});
				i instanceof Promise && i.catch(this.#D);
			} catch (e) {
				this.#D(e);
			}
		}
	}
	#H(e) {
		let t = this.#d;
		return t && this.#E === this.#S && t.mark.isPickingParticipant() && t.mark.unitView.getLayoutAncestors().includes(e) ? t : void 0;
	}
	#U(e) {
		let t = this.#d;
		if (!(!t && !e || t && e && t.mark === e.mark && t.uniqueId === e.uniqueId && t.datum === e.datum && t.cellIndex === e.cellIndex && (t.facetId === e.facetId || t.facetId && e.facetId && I(t.facetId, e.facetId)))) {
			this.#d = e;
			for (let e of [...this.#T]) try {
				e.listener(this.#H(e.view));
			} catch (e) {
				this.#D(e);
			}
		}
	}
	#W() {
		this.#U(null);
	}
	updateTooltip(e, t, n = e) {
		if (!this.#y) {
			if (!this.#_ || !e) this.#n.updateWithDatum(e, t, n), this.#_ = !0;
			else throw Error("Tooltip has already been updated! Duplicate event handler?");
		}
	}
};
function UT(e, t) {
	let n = t.clientX - e.clientX, r = t.clientY - e.clientY;
	return Math.hypot(n, r);
}
//#endregion
//#region ../core/src/rendering/renderingBackend.js
async function WT(e) {
	if (e.renderer == "canvas") {
		if (!Dn.canvasBackend) throw GT("canvas");
		return Dn.canvasBackend(e);
	}
	if (e.renderer == "webgpu") {
		if (Dn.webgpuBackend) return Dn.webgpuBackend(e);
		throw Error("The experimental WebGPU renderer is only available in development and the playground preview.");
	}
	if (e.renderer != "auto" && e.renderer != "webgl") throw Error("Unknown renderer: " + e.renderer);
	let t = Dn.webglBackend, n = Dn.canvasBackend;
	if (!t) {
		if (e.renderer == "webgl") throw GT("webgl");
		if (n) return n(e);
		throw Error("No rendering backend is registered. Import \"@genome-spy/core/rendering/webgl.js\" or \"@genome-spy/core/rendering/canvas.js\" when using \"@genome-spy/core/minimal\".");
	}
	try {
		return await t(e);
	} catch (t) {
		if (e.renderer == "webgl") throw t;
		if (!n) throw Error("WebGL2 initialization failed and the Canvas2D fallback is not registered. Import \"@genome-spy/core/rendering/canvas.js\" when using \"@genome-spy/core/minimal\".", { cause: t });
		let r = await n(e);
		return li("WebGL2 is unavailable. Using the Canvas2D compatibility renderer."), r;
	}
}
function GT(e) {
	return /* @__PURE__ */ Error(`The "${e}" rendering backend is not registered. Import "@genome-spy/core/rendering/${e}.js" when using "@genome-spy/core/minimal".`);
}
//#endregion
//#region ../core/src/genomeSpy/viewContextFactory.js
function KT(e) {
	let t = (e) => {
		throw Error("ViewContext." + e + " is not configured.");
	}, n = {
		dataFlow: e.dataFlow ?? t("dataFlow"),
		getMarkRenderingDebugState: e.getMarkRenderingDebugState,
		animator: e.animator ?? t("animator"),
		genomeStore: e.genomeStore,
		textMetrics: e.textMetrics ?? t("textMetrics"),
		reportError: e.reportError,
		waitForDataProcessingPaint: e.waitForDataProcessingPaint,
		getSpecOrigin: e.getSpecOrigin,
		createOrImportView: async function(t, r, i, a, o, s) {
			let c = e.createOrImportViewWithContext;
			return c ? c(n, t, r, i, a, o, s) : Promise.reject(/* @__PURE__ */ Error("ViewContext.createOrImportView is not configured."));
		}
	}, r = [
		"requestLayoutReflow",
		"renderImmediately",
		"updateTooltip",
		"getNamedDataFromProvider",
		"getCurrentHover",
		"suspendHoverTracking",
		"resumeHoverTracking",
		"addKeyboardListener",
		"addBroadcastListener",
		"removeBroadcastListener",
		"highlightView",
		"isViewConfiguredVisible",
		"isViewSpec",
		"getBaseConfig"
	], i = e, a = n;
	for (let e of r) a[e] = i[e] ?? (() => t(e));
	return n;
}
//#endregion
//#region ../core/src/config/defaults/markDefaults.js
var qT = {
	xOffset: 0,
	yOffset: 0,
	opacity: 1,
	clamp: !1
}, JT = {
	x: .5,
	y: .5,
	filled: !0,
	size: 100,
	semanticScore: 0,
	shape: "circle",
	strokeWidth: 2,
	fillGradientStrength: 0,
	dx: 0,
	dy: 0,
	angle: 0,
	sampleFacetPadding: .1,
	semanticZoomFraction: .02,
	minPickingSize: 2
}, YT = {
	x2: void 0,
	y2: void 0,
	filled: !0,
	strokeWidth: 3,
	cornerRadius: 0,
	minWidth: .5,
	minHeight: .5,
	minOpacity: 1
}, XT = {
	x2: void 0,
	y2: void 0,
	filled: !0,
	strokeWidth: 1,
	direction: "forward",
	headAngle: 45,
	headNotchAngle: 90,
	headShape: "triangle",
	size: 8,
	minSize: 1,
	stem: !0,
	headWidth: 3,
	startNotch: !1,
	minStemLength: 0,
	headSpacing: null,
	headPlacement: "inside"
}, ZT = {
	"arrow-transcript": {
		headShape: "open",
		headAngle: 45,
		headWidth: 7,
		size: 1,
		headSpacing: 10,
		color: "black"
	},
	"arrow-block": {
		headShape: "triangle",
		headAngle: 45,
		headNotchAngle: 90,
		headWidth: 1,
		size: { band: 1 }
	},
	"arrow-block-notch": {
		headShape: "triangle",
		headAngle: 45,
		headNotchAngle: 90,
		headWidth: 1,
		size: { band: 1 },
		startNotch: !0,
		headPlacement: "outside",
		minStemLength: 15
	}
}, QT = {
	strokeAlign: "outside",
	filled: !0,
	fillOpacity: 1,
	strokeOpacity: 1,
	strokeWidth: 1,
	x2: void 0,
	y2: void 0,
	size: 1,
	minLength: 0,
	strokeDash: null,
	strokeDashOffset: 0,
	strokeCap: "butt"
}, $T = {
	minLength: 0,
	strokeDash: null,
	strokeDashOffset: 0,
	strokeCap: "butt",
	orient: void 0,
	thickness: 1
}, eE = {
	x: .5,
	y: .5,
	x2: void 0,
	y2: void 0,
	text: "",
	fillOpacity: 1,
	size: 11,
	font: void 0,
	fontStyle: void 0,
	fontWeight: void 0,
	align: "center",
	baseline: "middle",
	dx: 0,
	dy: 0,
	angle: 0,
	fitToBand: !1,
	squeeze: !0,
	paddingX: 0,
	paddingY: 0,
	flushX: !0,
	flushY: !0,
	logoLetters: !1,
	viewportEdgeFadeWidthTop: 0,
	viewportEdgeFadeWidthRight: 0,
	viewportEdgeFadeWidthBottom: 0,
	viewportEdgeFadeWidthLeft: 0,
	viewportEdgeFadeDistanceTop: -Infinity,
	viewportEdgeFadeDistanceRight: -Infinity,
	viewportEdgeFadeDistanceBottom: -Infinity,
	viewportEdgeFadeDistanceLeft: -Infinity
}, tE = {
	x: 0,
	x2: void 0,
	y: 0,
	y2: void 0,
	size: 1,
	segments: 101,
	arcHeightFactor: 1,
	minArcHeight: 1.5,
	minPickingSize: 3,
	clampApex: !1,
	maxChordLength: 5e4,
	arcFadingDistance: !1,
	linkShape: "arc",
	orient: "vertical"
}, nE = {
	nominalColorScheme: "tableau10",
	ordinalColorScheme: "blues",
	quantitativeColorScheme: "viridis"
}, rE = {
	shape: [
		"circle",
		"square",
		"triangle-up",
		"cross",
		"diamond"
	],
	size: [0, 400],
	angle: [0, 360],
	heatmap: "yellowgreenblue"
}, iE = {
	anchor: "middle",
	frame: "group",
	offset: 10,
	orient: "top",
	reserve: !0,
	align: void 0,
	angle: 0,
	baseline: "alphabetic",
	dx: 0,
	dy: 0,
	color: void 0,
	font: void 0,
	fontSize: 13,
	fontStyle: "normal",
	fontWeight: "normal",
	subtitlePadding: 3
}, aE = {
	orient: "top",
	frame: "group",
	reserve: !1,
	anchor: "start",
	align: "left",
	baseline: "top",
	offset: -10,
	dx: 10,
	fontSize: 12
}, oE = {
	view: {},
	mark: qT,
	point: JT,
	rect: YT,
	arrow: XT,
	rule: QT,
	tick: $T,
	text: eE,
	link: tE,
	axis: zS,
	axisX: HS,
	axisY: US,
	axisLocus: WS,
	legend: Os,
	legendTrack: js,
	scale: nE,
	range: rE,
	title: iE,
	style: {
		"group-title": {},
		"track-title": {
			orient: "left",
			frame: "group",
			reserve: !0,
			anchor: "middle",
			align: "right",
			baseline: "middle",
			angle: 0,
			fontSize: 12
		},
		overlay: aE,
		"overlay-title": aE,
		"group-subtitle": {
			fontSize: 11,
			fontStyle: "normal",
			fontWeight: "normal"
		},
		...GS,
		...As,
		...ZT,
		"selection-brush": {
			fill: "#808080",
			fillOpacity: .05,
			stroke: "black",
			strokeWidth: 1,
			strokeOpacity: .2
		}
	}
};
//#endregion
//#region ../core/src/genomeSpy/headlessBootstrap.js
function sE(e) {
	rb(e), ib(e);
	let t = DT(e), n = t.paramRuntime.createExpression("defaultThemeColors");
	t.paramRuntime.computed("theme colors", n.dependencies, () => vv(n()));
}
//#endregion
//#region ../core/src/utils/bindDisposer.js
function cE(e, t) {
	let n = !1, r = () => {
		n || (n = !0, t());
	};
	return e(r), r;
}
//#endregion
//#region ../core/src/paramRuntime/embedParamApi.js
function lE(e, t = {}) {
	return {
		get(n) {
			return dE(e, n, t);
		},
		getSelection(n) {
			return fE(e, n, t);
		}
	};
}
function uE(e, t, n, r) {
	yE(r);
	let i = e.paramRuntime.findConfiguredParam(t);
	if (!i) throw Error(`${n} "${t}" not found.`);
	let a = i.runtime.findRuntimeForParam(t);
	return {
		...i,
		valueRuntime: a
	};
}
function dE(e, t, n = {}) {
	let { runtime: r, valueRuntime: i } = uE(e, t, "Parameter", n);
	return vE(i, t, n, (e) => {
		r.setValue(t, e);
	});
}
function fE(e, t, n = {}) {
	let { config: r, runtime: i, valueRuntime: a } = uE(e, t, "Selection", n);
	if (!("select" in r)) throw Error("Parameter \"" + t + "\" is not a selection in this scope.");
	let o = _e(r.select), s = Me(o) ? a.getIntervalSelectionState(t) : void 0, c = (e) => mE(e, i, t);
	return {
		type: o.type,
		...o.type === "point" ? { membership: o.encodings ? "categories" : "records" } : {},
		getValue() {
			return yE(n), c(a.getValue(t));
		},
		subscribe(e, r = {}) {
			return yE(n), r.delivery === "commit" && s ? bE(n, s.subscribeCommit((t) => gE(e, c(t)))) : _E(a, t, () => {
				gE(e, c(a.getValue(t)));
			}, n);
		},
		clear() {
			yE(n), s ? s.clear() : i.setValue(t, me(o));
		},
		...Ot(o) ? { setValue(r) {
			yE(n), i.setValue(t, o.encodings ? Oe(o, r) : pE(e, o, r));
		} } : {},
		...s ? { contains(e) {
			yE(n);
			let r = i.getSelectionController(t);
			if (!r) throw Error("Selection \"" + t + "\" has no interaction host in this scope.");
			return r.contains(e);
		} } : {}
	};
}
function pE(t, n, r) {
	if (!Array.isArray(r)) throw Error("Expected an array of key tuples.");
	let i = n.toggle ? "multi" : "single";
	if (!r.length) return i === "multi" ? e() : Re(null);
	if (!(t instanceof X)) throw Error("Set point selections through a source unit view.");
	let a = qi(t.getEncoding());
	if (!a) throw Error("Setting point selections requires encoding.key.");
	for (let e of r) if (!Array.isArray(e) || e.length !== a.length || !e.every((e) => typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e))) throw Error("Key tuples must match encoding.key and contain finite scalar values.");
	let o = t.getDataReadout();
	if (!o?.isPublicationReady()) throw Error("Selection source data is not ready.");
	let s = Ge(i, a, r, (e, t) => o.findDatumByKey(e, t));
	if (s.unresolved.length) throw Error("Selection keys were not found in loaded data.");
	return s.selection;
}
function mE(e, t, n) {
	if (Ee(e)) return {
		type: "point",
		membership: "categories",
		active: e.values.size > 0,
		encodings: [e.component],
		values: Array.from(e.values, (e) => [e])
	};
	if (Ct(e)) return {
		type: "interval",
		active: Object.values(e.intervals).some((e) => e !== null),
		intervals: Object.fromEntries(Object.entries(e.intervals).map(([e, t]) => [e, t ? [...t] : null])),
		complexIntervals: t.getComplexIntervals(n, e.intervals)
	};
	let r;
	if (Ve(e)) r = e.datum ? [e.datum] : [];
	else if (rt(e)) r = Array.from(e.data.values());
	else throw Error("Unsupported selection snapshot value.");
	return {
		type: "point",
		membership: "records",
		active: r.length > 0,
		data: r.map(hE)
	};
}
function hE(e) {
	let t = { ...e };
	return delete t.__uniqueId, t;
}
function gE(e, t) {
	try {
		e(t);
	} catch (e) {
		console.error(e);
	}
}
function _E(e, t, n, r) {
	let i = e.getParamRef(t);
	return bE(r, e.effect([i], n));
}
function vE(e, t, n, r) {
	return {
		getValue() {
			return yE(n), e.getValue(t);
		},
		setValue(i) {
			if (yE(n), !e.isWritable(t)) throw Error("Cannot set computed parameter \"" + t + "\".");
			let a = e.findSelectionCapability(t);
			if (a && a.type !== "interval") throw Error(`Cannot set point selection parameter "${t}" through the embed API. Use getSelection().`);
			r(i);
		},
		subscribe(r) {
			return yE(n), _E(e, t, () => {
				gE(r, e.getValue(t));
			}, n);
		}
	};
}
function yE(e) {
	if (e.isActive && !e.isActive()) throw Error("Cannot use a parameter or selection handle after the embed was finalized.");
	if (e.isLive && !e.isLive()) throw Error("Cannot use a parameter or selection handle after its view was removed.");
}
function bE(e, t) {
	return e.registerDisposer ? cE(e.registerDisposer, t) : t;
}
function xE(e, t) {
	let n = /* @__PURE__ */ new Set();
	if (e.visit((e) => {
		e.paramRuntime.paramConfigs.get(t) && n.add(e.paramRuntime.findRuntimeForParam(t));
	}), n.size === 0) throw Error("Parameter \"" + t + "\" not found.");
	if (n.size > 1) throw Error("Parameter \"" + t + "\" is ambiguous.");
	let r = n.values().next().value;
	return vE(r, t, {}, (n) => {
		r.setValue(t, n), e.context.animator.requestRender();
	});
}
//#endregion
//#region ../core/src/genome/rootGenomeConfig.js
function SE(e) {
	if (e.genome && e.genomes) throw Error("Do not mix deprecated `genome` with `genomes`. Use only `genomes` and `assembly`.");
	if (e.genome && e.assembly) throw Error("Do not mix deprecated `genome` with root `assembly`. Use `genomes` and `assembly`.");
	if (e.genome) {
		let { name: t, ...n } = e.genome;
		return {
			genomesByName: !(Object.keys(n).length > 0) && wE(t) ? /* @__PURE__ */ new Map() : /* @__PURE__ */ new Map([[t, n]]),
			defaultAssembly: t,
			deprecationWarning: CE()
		};
	}
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of Object.entries(e.genomes ?? {})) t.set(n, r ?? {});
	let n = e.assembly;
	if (!n && t.size === 1 && (n = t.keys().next().value), n && !t.has(n) && !wE(n)) throw Error(`Root assembly "${n}" is neither defined in \`genomes\` nor a built-in assembly.`);
	return {
		genomesByName: t,
		defaultAssembly: n,
		deprecationWarning: void 0
	};
}
function CE() {
	return "Root `genome` is deprecated and will be removed in a future version. Use root `genomes` and `assembly` instead. Built-in migration example: {\"genome\":{\"name\":\"hg38\"}} -> {\"assembly\":\"hg38\"}.";
}
function wE(e) {
	try {
		return Qm(e), !0;
	} catch {
		return !1;
	}
}
//#endregion
//#region ../core/src/config/themes.js
var TE = {
	mark: { color: "#4c78a8" },
	point: {
		filled: !1,
		size: 30
	},
	rule: { color: "black" },
	text: { color: "black" },
	link: { color: "black" },
	header: { color: "black" },
	view: {
		continuousWidth: 300,
		continuousHeight: 300,
		step: 20,
		stroke: "#ddd",
		strokeWidth: 1
	},
	axis: {
		grid: !1,
		domain: !0,
		tickColor: "gray",
		domainColor: "gray",
		gridColor: "#ddd",
		labelColor: "#333",
		titleColor: "black",
		titleFontSize: 11,
		titleFontWeight: "bold"
	},
	axisX: { tickCount: { expr: "ceil(axisLength / 40)" } },
	axisY: { tickCount: { expr: "ceil(axisLength / 40)" } },
	axisLocus: {
		chromTickColor: "#989898",
		chromLabelColor: "black",
		chromGridColor: "gray"
	},
	legend: {
		symbolBaseStrokeColor: "#888",
		titleColor: "black",
		titleFontSize: 11,
		titleFontWeight: "bold"
	},
	style: {
		"group-title": {
			color: "black",
			fontSize: 13,
			fontWeight: "bold"
		},
		"group-subtitle": {
			color: "black",
			fontSize: 12
		},
		"arrow-transcript": { color: "black" },
		"selection-brush": { stroke: "black" }
	},
	axisQuantitative: { grid: !0 },
	scale: {
		nominalColorScheme: "tableau10",
		ordinalColorScheme: "blues",
		quantitativeColorScheme: "blues"
	},
	range: {
		heatmap: "yellowgreenblue",
		ramp: "blues",
		diverging: "blueorange"
	}
}, EE = {
	genomespy: {
		mark: { color: "#4c78a8" },
		rule: { color: Z("foreground") },
		text: { color: Z("foreground") },
		link: { color: Z("foreground") },
		header: { color: Z("foreground") },
		axis: {
			labelColor: Z("foreground"),
			titleColor: Z("foreground"),
			domainColor: Z("stroke"),
			tickColor: Z("stroke"),
			gridColor: Z("grid")
		},
		axisLocus: {
			chromTickColor: Z("chromosomeTick"),
			chromLabelColor: Z("foreground"),
			chromGridColor: Z("stroke")
		},
		legend: { symbolBaseStrokeColor: Z("symbolStroke") },
		style: {
			"arrow-transcript": { color: Z("foreground") },
			"selection-brush": { stroke: Z("foreground") },
			"gradient-selection-brush": { shadowColor: { expr: "defaultThemeColors.background || 'white'" } }
		}
	},
	vegalite: TE,
	quartz: z([TE, {
		background: "#f9f9f9",
		view: { fill: "#f9f9f9" },
		mark: { color: "#ab5787" },
		point: { size: 30 },
		axis: {
			domainColor: "#979797",
			domainWidth: .5,
			gridWidth: .2,
			labelColor: "#979797",
			tickColor: "#979797",
			tickWidth: .2,
			titleColor: "#979797"
		},
		axisX: {
			grid: !0,
			tickSize: 10
		},
		axisY: {
			domain: !1,
			grid: !0,
			tickSize: 0
		}
	}]),
	dark: z([TE, {
		background: "#333",
		view: {
			fill: "#333",
			stroke: "#888"
		},
		title: {
			color: "#fff",
			subtitleColor: "#fff"
		},
		axis: {
			domainColor: "#fff",
			gridColor: "#888",
			tickColor: "#fff",
			labelColor: "#fff",
			titleColor: "#fff"
		},
		text: { color: "#fff" },
		rule: { color: "#fff" },
		link: { color: "#fff" },
		header: { color: "#fff" },
		axisLocus: {
			chromLabelColor: "#fff",
			chromTickColor: "#aaa",
			chromGridColor: "#888"
		},
		legend: {
			labelColor: "#fff",
			titleColor: "#fff"
		},
		style: {
			"group-title": { color: "#fff" },
			"group-subtitle": { color: "#fff" },
			"arrow-transcript": { color: "#fff" },
			"selection-brush": { stroke: "#fff" },
			"gradient-selection-brush": { shadowColor: "#333" }
		}
	}]),
	fivethirtyeight: z([TE, {
		background: "#f0f0f0",
		view: { fill: "#f0f0f0" },
		mark: { color: "#30a2da" },
		point: {
			filled: !0,
			shape: "circle"
		},
		axis: {
			domainColor: "#cbcbcb",
			grid: !0,
			gridColor: "#cbcbcb",
			gridWidth: 1,
			labelColor: "#999",
			labelFontSize: 10,
			titleColor: "#333",
			tickColor: "#cbcbcb",
			tickSize: 10,
			titleFontSize: 14,
			titlePadding: 10,
			labelPadding: 4
		},
		axisNominal: { grid: !1 },
		axisOrdinal: { grid: !1 },
		title: {
			anchor: "start",
			fontSize: 24,
			fontWeight: 600,
			offset: 20
		}
	}]),
	urbaninstitute: z([TE, {
		background: "#FFFFFF",
		view: {
			fill: "#FFFFFF",
			stroke: "#000000",
			strokeOpacity: 0
		},
		mark: { color: "#1696d2" },
		point: { filled: !0 },
		text: {
			font: "Lato",
			color: "#1696d2",
			size: 11,
			align: "center",
			fontWeight: 400
		},
		title: {
			anchor: "start",
			fontSize: 18,
			font: "Lato"
		},
		axisX: {
			domain: !0,
			domainColor: "#000000",
			domainWidth: 1,
			grid: !1,
			labelFontSize: 12,
			labelFont: "Lato",
			labelAngle: 0,
			tickColor: "#000000",
			tickSize: 5,
			titleFontSize: 12,
			titlePadding: 10,
			titleFont: "Lato"
		},
		axisY: {
			domain: !1,
			domainWidth: 1,
			grid: !0,
			gridColor: "#DEDDDD",
			gridWidth: 1,
			labelFontSize: 12,
			labelFont: "Lato",
			labelPadding: 8,
			ticks: !1,
			titleFontSize: 12,
			titlePadding: 10,
			titleFont: "Lato"
		}
	}])
}, DE = Object.keys(EE);
function OE(e) {
	let t = { ...EE[e] };
	return delete t.background, t;
}
function kE(e) {
	if (!e) return [];
	let t = Array.isArray(e) ? e : [e], n = t.filter((e) => !(e in EE));
	if (n.length > 0) throw Error("Unknown theme \"" + n[0] + "\". Available themes: " + DE.join(", "));
	return t;
}
var AE = "genomespy";
function jE(e) {
	return EE[e].background;
}
function ME(e) {
	let t = kE(e);
	if (t.length != 0) return z(t.map((e) => OE(e)));
}
//#endregion
//#region ../core/src/genomeSpy/canvasBackground.js
function NE(e) {
	if (e.background !== void 0) return e.background;
	let t = e.theme ? Array.isArray(e.theme) ? e.theme : [e.theme] : [], n;
	for (let e of t) {
		let t = jE(e);
		t !== void 0 && (n = t);
	}
	return n;
}
function PE(e, t) {
	let n = NE(e), r = Array.isArray(e.theme) ? e.theme.at(-1) : e.theme, a = n ?? (!r || r === "genomespy" ? Z("background") : void 0);
	if (!i(a)) return () => a;
	let o = t.paramRuntime.createExpression(a), s = t.paramRuntime.computed("canvas background", o.dependencies, () => {
		let e = o();
		if (e !== null && typeof e != "string") throw Error("Canvas background expressions must return a color string or null.");
		return e ?? void 0;
	});
	return t.paramRuntime.effect([s], () => t.context.animator.requestRender()), () => s.get();
}
function FE(e, t) {
	return t.background === void 0 ? e ?? "white" : t.background;
}
//#endregion
//#region ../core/src/genomeSpyBase.js
var IE = class {
	#e = () => void 0;
	#t = [];
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u = !1;
	#d = !1;
	#f = !1;
	#p;
	#m = !1;
	#h;
	#g = /* @__PURE__ */ new Set();
	#_ = new Nv();
	#v = new Pv();
	#y = new Pv();
	constructor(e, t, n = {}) {
		if (n.wheelBehavior !== void 0 && n.wheelBehavior !== "default" && n.wheelBehavior !== "cooperative") throw Error("Invalid wheelBehavior: " + n.wheelBehavior);
		this.container = e, this.options = n, n.inputBindingContainer ??= "default", this.spec = t, this.viewFactory = new OT(), this.namedDataProviders = [], this.animator = new kr(() => this.renderAll(), (e) => this.#P(e)), this.genomeStore = void 0, this.viewVisibilityPredicate = (e) => e.isVisibleInSpec(), this.tooltipHandlers = {
			default: Ly,
			refseqgene: ey,
			...n.tooltipHandlers ?? {}
		}, this.viewRoot = void 0, this.#o = new Rv(e, n), this.dpr = window.devicePixelRatio;
	}
	get #b() {
		return this.container.querySelector(".canvas-wrapper");
	}
	get #x() {
		return this.#c.surface;
	}
	#S() {
		this.#o.initialize(this.viewRoot);
	}
	registerNamedDataProvider(e) {
		li("The `namedDataProvider` embed option is deprecated. Declare named datasets explicitly and update them through `api.datasets` or the owning `ViewHandle.datasets`."), this.namedDataProviders.unshift(e);
	}
	getNamedDataFromProvider(e) {
		for (let t of this.namedDataProviders) {
			let n = t(e);
			if (n) return n;
		}
	}
	updateNamedData(e, t) {
		li("`updateNamedData()` is deprecated. Update an explicitly declared dataset through `api.datasets` or its owning `ViewHandle.datasets`.");
		let n = this.viewRoot.context.dataFlow.findNamedDataSource(e);
		if (!n) throw Error("No such named data source: " + e);
		n.dataSource.updateDynamicData(t), this.animator.requestRender();
	}
	getParam(e) {
		return xE(this.viewRoot, e);
	}
	addEventListener(e, t) {
		this.#v.add(e, t);
	}
	removeEventListener(e, t) {
		this.#v.remove(e, t);
	}
	broadcast(e, t) {
		let n = {
			type: e,
			payload: t
		};
		this.viewRoot.visit((e) => e.handleBroadcast(n)), this.#y.emit(e, n);
	}
	#C = () => {};
	#w() {
		this.dpr = this.#x.getDevicePixelRatio();
		let e = this.viewRoot.paramRuntime.allocateSetter("devicePixelRatio", this.dpr), t = () => {
			this.#x.invalidateSize(), this.dpr = this.#x.getDevicePixelRatio(), e(this.dpr), this.computeLayout();
		}, n = () => {
			try {
				t(), this.renderAll();
			} catch (e) {
				this.#P(e);
			}
		};
		this.#C = n;
		let r = new ResizeObserver(() => {
			this.viewRoot.getSize().isGrowing() && (this.viewRoot.hasAspectRatioPlots() ? this.animator.requestTransition(t) : n());
		});
		r.observe(this.container), this.#t.push(() => r.disconnect());
		let i = null, a = () => {
			i != null && (i(), n());
			let e = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
			e.addEventListener("change", a), i = () => {
				e.removeEventListener("change", a);
			};
		};
		a(), this.#t.push(() => i());
	}
	async #T() {
		let { canvasWrapper: e, loadingIndicatorsElement: t, tooltip: n } = uv(this.container), r;
		this.#t.push(() => r?.finalize());
		let i = await WT({
			renderer: this.options.renderer ?? "auto",
			container: e,
			sizeSource: () => {
				let t = this.viewRoot, n = t ? Jv(t) : {
					width: void 0,
					height: void 0
				}, i = t?.layoutCoords;
				return i && n.width === void 0 && Number.isFinite(n.height) && t.hasAspectRatioPlots() ? (r ??= zv(e), r.update(i.width, n.height)) : r &&= (r.finalize(), void 0), n;
			},
			powerPreference: this.options.powerPreference ?? "default",
			onCanvasResize: () => this.#C(),
			onRenderInvalidated: () => this.animator.requestRender(),
			onError: (e) => this.#P(e),
			...this.options.fontCatalog === void 0 ? {} : { fontCatalog: this.options.fontCatalog }
		});
		if (this.#d) throw i.surface.finalize(), Error("GenomeSpy was destroyed during launch.");
		this.#c = i, e.appendChild(t), this.tooltip = n, this.#a = new jv(), this.#i = new Av(t, this.#a, () => this.viewRoot);
	}
	destroy() {
		if (this.#d) return;
		this.#d = !0, this.#s?.invalidatePendingPicks(), this.animator.finalize();
		let e = this.#b;
		for (this.container.classList.remove("genome-spy"), e?.classList.remove("loading"), this.#_.removeAll(), this.#t.forEach((e) => e()), this.#a?.clear(), this.#E(), this.#o.remove(), this.#i?.destroy(); this.container.firstChild;) this.container.firstChild.remove();
	}
	#E() {
		this.#r = void 0, this.viewRoot && this.#l !== this.viewRoot && (this.viewRoot.disposeSubtree(), this.#l = this.viewRoot), this.#c && !this.#u && (this.#c.surface.finalize(), this.#u = !0);
	}
	async #D() {
		await this.#O();
		let e = this.#k();
		await this.#j(e), await tv(this.viewRoot, (e) => this.broadcast("dataFlowBuilt", e)), this.#N(e);
	}
	async #O() {
		this.genomeStore = new Xv(this.spec.baseUrl);
		let { genomesByName: e, defaultAssembly: t, deprecationWarning: n } = SE(this.spec);
		this.genomeStore.configureGenomes(e, t), n && console.warn(n);
	}
	#k() {
		let e = new Yv();
		e.loadingStatusRegistry = this.#a;
		let t = CT({
			defaultConfig: oE,
			builtInTheme: ME(AE),
			theme: z([this.options.theme, ME(this.spec.theme)])
		});
		return KT({
			dataFlow: e,
			getMarkRenderingDebugState: this.#c.getMarkRenderingDebugState,
			animator: this.animator,
			genomeStore: this.genomeStore,
			textMetrics: this.#c.textMetrics,
			reportError: this.#P.bind(this),
			waitForDataProcessingPaint: (e) => this.#i.waitForProcessingPaint(e),
			getSpecOrigin: this.options.getSpecOrigin,
			updateTooltip: this.updateTooltip.bind(this),
			getNamedDataFromProvider: this.getNamedDataFromProvider.bind(this),
			getCurrentHover: () => this.#s.getCurrentHover(),
			suspendHoverTracking: () => this.#s?.suspendHoverTracking(),
			resumeHoverTracking: (e) => this.#s?.resumeHoverTracking(e),
			addKeyboardListener: (e, t) => this.#_.add(e, (n) => {
				this.#A(e, n) && t(n);
			}),
			addBroadcastListener: (e, t) => this.#y.add(e, t),
			removeBroadcastListener: (e, t) => this.#y.remove(e, t),
			renderImmediately: this.renderAll.bind(this),
			isViewConfiguredVisible: this.viewVisibilityPredicate,
			isViewSpec: (e) => this.viewFactory.isViewSpec(e),
			getBaseConfig: () => t,
			createOrImportViewWithContext: (e, t, n, r, i, a, o) => this.viewFactory.createOrImportView(t, e, n, r, i, a, o),
			highlightView: Mv(this.container)
		});
	}
	#A(e, t) {
		if (e === "keyup") return !0;
		let n = document.activeElement;
		return n && n !== document.body ? this.container.contains(n) : this.container.matches(":hover");
	}
	initializeViewVisibility() {
		if (this.options.initialVisibilityOverrides?.length) for (let [e, t] of Hr(this.viewRoot, this.options.initialVisibilityOverrides)) e.visibilityOverride = t;
	}
	async #j(e) {
		let t = this.spec;
		this.viewRoot = await e.createOrImportView(t, null, null, TT), this.initializeViewVisibility(), await Xw(this.viewRoot), this.#S(), sE(this.viewRoot), yv(this.container, DT(this.viewRoot)), this.#e = PE(this.spec, DT(this.viewRoot)), this.#M(), this.#x.invalidateSize(), this.#n = this.#c.createRenderCoordinator({
			viewRoot: this.viewRoot,
			getBackground: this.#e,
			broadcast: this.broadcast.bind(this),
			onLayoutComputed: (e) => {
				this.#r = this.#c.createCellIndexResolver?.(e), this.#i.updateLayout();
			}
		}), e.requestLayoutReflow = this.requestLayoutReflow.bind(this), this.#w();
	}
	#M() {
		let e = Lr(this.viewRoot);
		if (e.length) for (let t of e) console.warn("Selector constraints warning:", t.message);
	}
	#N(e) {
		e.requestLayoutReflow = this.requestLayoutReflow.bind(this), this.viewRoot.visit((e) => ei(e, "size")), this.#x.invalidateSize(), this.#s = new HT({
			wheelBehavior: this.options.wheelBehavior,
			viewRoot: this.viewRoot,
			canvas: this.#x.canvas,
			tooltip: this.tooltip,
			animator: this.animator,
			emitEvent: this.#v.emit.bind(this.#v),
			tooltipHandlers: this.tooltipHandlers,
			renderPickingFramebuffer: this.#c.readPickingId ? this.renderPickingFramebuffer.bind(this) : void 0,
			readPickingId: this.#c.readPickingId,
			resolveCellIndex: (...e) => this.#r?.(...e),
			reportError: this.#P.bind(this),
			canPick: () => !!this.viewRoot?.hasRendered() && this.#p === this.viewRoot.context.columnarBinding?.publicationRevision
		});
	}
	async launch() {
		this.#f = !0, this.#h = void 0;
		try {
			return await this.#T(), this.#F(), await this.#D(), this.#F(), this.#t.push(this.#s.registerInteractionEvents()), this.computeLayout(), this.animator.requestRender(), !0;
		} catch (e) {
			return this.#I(this.#h ?? e), !1;
		} finally {
			this.#f = !1, this.#b?.classList.remove("loading"), this.#d && this.#E();
		}
	}
	#P(e) {
		this.#d || (this.#f && !this.#h && (this.#h = e), this.#I(e));
	}
	#F() {
		if (this.#d) throw Error("GenomeSpy was destroyed during launch.");
		if (this.#h) throw this.#h;
	}
	#I(e) {
		if (this.#d || this.#g.has(e)) return;
		this.#g.add(e);
		let t = Ic(e);
		Lc(e);
		let n;
		try {
			n = this.options.onError?.(e, this.container);
		} catch (e) {
			console.error(e);
		}
		n || fv(this.container, t);
	}
	async initializeVisibleViewData() {
		this.viewRoot && (await Y_(this.viewRoot), this.viewRoot?.context.requestVisibilityRefresh && this.computeLayout());
	}
	async awaitVisibleLazyData(e) {
		this.viewRoot && await Hh(this.viewRoot.context, this.viewRoot, void 0, e, (e) => Gh(e) && RE(e));
	}
	updateTooltip(e, t) {
		this.#s.updateTooltip(e, t);
	}
	subscribeNativeEvent(e, t) {
		return this.#s.subscribeNativeEvent(e, t);
	}
	subscribeMarkEvent(e, t, n) {
		return this.#s.subscribeMarkEvent(e, t, n);
	}
	subscribeHover(e, t) {
		return this.#s.subscribeHover(e, t);
	}
	pick(e, t) {
		return this.#s.pick(e, t);
	}
	exportCanvas(e, t, n, r = "white") {
		try {
			return this.#c.exportCanvas({
				viewRoot: this.viewRoot,
				logicalWidth: e,
				logicalHeight: t,
				devicePixelRatio: n,
				clearColor: r
			});
		} finally {
			this.computeLayout(), this.renderAll();
		}
	}
	async exportRaster(e = {}) {
		let t = FE(this.#e(), e);
		try {
			return { blob: await kn(this.#c, {
				viewRoot: this.viewRoot,
				logicalWidth: e.logicalWidth,
				logicalHeight: e.logicalHeight,
				pixelRatio: e.pixelRatio,
				clearColor: t,
				mimeType: e.mimeType
			}) };
		} finally {
			this.computeLayout(), this.renderAll();
		}
	}
	async exportSvg(e = {}) {
		let t = this.#x.getLogicalCanvasSize(), n = e.logicalWidth ?? t.width, r = e.logicalHeight ?? t.height, i = FE(this.#e(), e);
		try {
			let { createSvgExport: t } = await LE(), { svg: a, warnings: o, rasterized: s } = await t({
				viewRoot: this.viewRoot,
				rasterizeSvgRuns: (e) => Tn(this.#c, e),
				logicalWidth: n,
				logicalHeight: r,
				background: i,
				rasterization: e.rasterization
			});
			return {
				blob: new Blob([new XMLSerializer().serializeToString(a)], { type: "image/svg+xml" }),
				warnings: o,
				rasterized: s
			};
		} finally {
			this.computeLayout(), this.renderAll();
		}
	}
	async analyzeSvgExport(e = {}) {
		let t = this.#x.getLogicalCanvasSize(), n = e.logicalWidth ?? t.width, r = e.logicalHeight ?? t.height;
		try {
			return (await LE()).analyzeSvgExport({
				viewRoot: this.viewRoot,
				logicalWidth: n,
				logicalHeight: r
			});
		} finally {
			this.computeLayout(), this.renderAll();
		}
	}
	getLogicalCanvasSize() {
		return this.#x.getLogicalCanvasSize();
	}
	getRenderedBounds() {
		let e = {
			width: void 0,
			height: void 0
		};
		return this.viewRoot.visit((t) => {
			for (let n of t.facetCoords.values()) e.width = Math.max(e.width ?? 0, n.x2), e.height = Math.max(e.height ?? 0, n.y2);
		}), e;
	}
	computeLayout() {
		this.#m = !1, this.#p = void 0, this.#b.style.flexGrow = this.viewRoot.getSize().height.grow > 0 ? "1" : "0", this.#n.computeLayout();
	}
	requestLayoutReflow() {
		this.#m = !0, this.animator.requestRender();
	}
	renderAll() {
		if (this.#f) return;
		this.#m && this.computeLayout(), this.#s?.invalidatePendingPicks();
		let e = this.viewRoot.context.columnarBinding?.publicationRevision;
		this.#n.renderAll(), this.#p = e;
	}
	renderPickingFramebuffer() {
		this.#n.renderPickingFramebuffer?.();
	}
	createPickingBufferVisualization() {
		return this.#n.createPickingBufferVisualization?.();
	}
	getSearchableViews() {
		let e = [];
		return this.viewRoot.visit((t) => {
			t instanceof X && t.getSearchAccessors().length > 0 && e.push(t);
		}), e;
	}
	getNamedScaleResolutions() {
		let e = /* @__PURE__ */ new Map();
		return this.viewRoot.visit((t) => {
			for (let n of Object.values(t.resolutions.scale)) n.name && e.set(n.name, n);
		}), e;
	}
};
async function LE() {
	let e = Dn.svgRenderer;
	if (!e) throw Error("SVG export is not registered. Import \"@genome-spy/core/rendering/svg.js\" when using \"@genome-spy/core/minimal\".");
	return e();
}
function RE(e) {
	return Jl(e).some((e) => e instanceof Zr && e.isRemoteLazy);
}
//#endregion
//#region ../core/src/view/viewRuntime.js
var zE = /* @__PURE__ */ new WeakMap();
function BE(e, t) {
	zE.set(e, t);
}
function VE(e) {
	let t = zE.get(e);
	if (!t) throw Error("Expected a ViewApi owned by this Core runtime.");
	return t.ensureActive(), t;
}
//#endregion
//#region ../core/src/data/copyDatum.js
function HE(e) {
	let t = structuredClone(e);
	return delete t[Te], t;
}
//#endregion
//#region ../core/src/data/runDataTransforms.js
function UE(e) {
	let t = e.type;
	switch (e.type) {
		case "formula": return mu(e, _r);
		case "filter":
			if ("expr" in e) return fu(e, _r);
			break;
		case "aggregate": return Pu(e);
		case "sample": return wd(e);
		case "window": return nf(e);
		case "joinaggregate": return rf(e);
	}
	throw Error(`Unsupported analysis transform: ${t}`);
}
function WE(e, t) {
	return Error(`transform[${e}]: ${t instanceof Error ? t.message : String(t)}`, { cause: t });
}
function GE(e, t, n) {
	let r = new Ql(), i = r.source("analysis input"), a = /* @__PURE__ */ new Map(), o = i;
	for (let [e, n] of t.entries()) try {
		let t = UE(n), i = t.parameters?.[0];
		if (i !== void 0) throw Error(`Unknown parameter "${i}".`);
		o = r.transform(o, t), a.set(o, e);
	} catch (t) {
		throw WE(e, t);
	}
	let s = r.collect(o, "analysis output");
	r.settle({ sources: /* @__PURE__ */ new Map([[i, {
		status: "ready",
		table: [{
			key: null,
			blocks: [Wi(e)]
		}]
	}]]) });
	let c = r.read(s);
	if (c.status === "failed") throw WE(a.get(c.origin), c.error);
	if (c.status !== "ready") throw Error("Analysis did not settle.");
	let { snapshot: l } = c, u = [];
	for (let e = 0; e < Math.min(n, l.rowCount); e++) u.push(l.readRow(e));
	return {
		rows: u,
		truncated: l.rowCount > n
	};
}
//#endregion
//#region ../core/src/data/formats/readBinary.js
async function KE(e, t) {
	let n = t?.type;
	if (n !== "arrow" && n !== "parquet") throw Error("Unsupported binary data format: " + String(n));
	let r = Wt(n);
	if (!r) throw Error("Data format is not registered: " + n);
	let i = qE(e);
	if (r.readColumns) {
		let e = await r.readColumns(i.slice().buffer);
		return { blocks: Array.isArray(e) ? e : [e] };
	}
	let a = await r(i, t);
	if (!Array.isArray(a)) throw Error(`The ${n} data reader did not return an array.`);
	return { rows: a };
}
function qE(e) {
	if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	throw TypeError("Binary data must be an ArrayBuffer or ArrayBufferView.");
}
//#endregion
//#region ../core/src/data/columnar/fromColumns.js
function JE(e) {
	let { length: t, columns: n } = e ?? {};
	if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) throw TypeError("Columnar dataset length must be a uint32.");
	if (!n || Object.prototype.toString.call(n) !== "[object Object]") throw TypeError("Columnar dataset columns must be a field mapping.");
	let r = Object.create(null);
	for (let [e, i] of Object.entries(n)) {
		let n = ArrayBuffer.isView(i) && "length" in i;
		if (!Array.isArray(i) && (!n || Object.prototype.toString.call(i).startsWith("[object Big"))) throw TypeError(`Column "${e}" must be an array or numeric typed array.`);
		if (i.length !== t) throw TypeError(`Column "${e}" must have length ${t}.`);
		r[e] = i, n && K(i);
	}
	return {
		length: t,
		columns: r
	};
}
//#endregion
//#region ../core/src/view/viewMutationApi.js
var $ = class extends Error {
	constructor(e, t, n) {
		super(t, n), this.name = "ViewMutationError", this.code = e;
	}
};
function YE(e, t) {
	let n = () => e.viewRoot;
	return XE(() => DT(n()), n, t);
}
function XE(e, t, n = () => !0) {
	return {
		set(r, i) {
			ZE(n);
			let a = e();
			nD(a, eD(a, r, t), i === void 0 ? void 0 : { rows: i });
		},
		setColumns(r, i) {
			ZE(n);
			let a = e();
			nD(a, eD(a, r, t), { blocks: [JE(i)] });
		},
		async load(r, i, a) {
			ZE(n);
			let o = e(), s = eD(o, r, t), c = s.beginUpdate(), l = a?.type ?? "unknown", u = () => (ZE(n), eD(o, r, t) === s && s.isCurrentUpdate(c)), d;
			try {
				d = await KE(i, a);
			} catch (e) {
				if (!u()) return;
				throw new $("datasetLoadFailed", `Cannot load named dataset "${r}" as ${l}: ${QE(e)}`, { cause: e });
			}
			u() && nD(o, s, d);
		},
		reset(r) {
			ZE(n);
			let i = e();
			nD(i, eD(i, r, t));
		}
	};
}
function ZE(e) {
	if (!e()) throw new $("staleEmbed", "Cannot update named data through a finalized embed.");
}
function QE(e) {
	return e instanceof Error ? e.message : String(e);
}
function $E(e, t) {
	let n = t();
	return e === n || !!n?.getDescendants?.().includes(e);
}
function eD(e, t, n) {
	if (n && !$E(e, n)) throw new $("staleHandle", "Cannot update named data through a stale view handle.");
	if (typeof t != "string" || !t.length) throw new $("invalidNamedData", "Named dataset name must be a non-empty string.");
	let r = e.namedDataScope.getLocalBinding(t);
	if (r instanceof Jr) return r;
	throw r ? new $("namedDataReadOnly", `Derived dataset "${t}" is read-only.`) : e.namedDataScope.findDeclaredBinding(t) ? new $("namedDataOwnerMismatch", "Named dataset \"" + t + "\" is declared by an ancestor view. Use the dataset owner's handle.") : new $("namedDataNotDeclared", "View does not declare named dataset \"" + t + "\". Add it to the view's datasets object before updating it.");
}
function tD(e, t, n) {
	nD(e, eD(e, t), { rows: n });
}
function nD(e, t, n) {
	e.context.dataFlow.updateNamedDataBinding(t, n), e.context.animator.requestRender();
}
var rD = {
	getOverride: (e) => e.visibilityOverride,
	setOverride(e, t) {
		e.visibilityOverride = t;
	}
};
function iD(e, t = () => !0, n = (e) => e(), r = rD) {
	let i = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), o = e, s = Promise.resolve(), c;
	function l() {
		return e.viewRoot;
	}
	function u(e) {
		return e instanceof Qw ? "concat" : e instanceof cb ? "layer" : e instanceof X ? "unit" : e instanceof Hw ? "grid" : "unknown";
	}
	function d(e) {
		if (e.explicitName) try {
			return Mr(e);
		} catch {
			return;
		}
	}
	function f(e) {
		let n = i.get(e);
		return n || (n = {
			id: Ki(l()).getId(e),
			get name() {
				return e.explicitName;
			},
			get selector() {
				return d(e);
			},
			get type() {
				return u(e);
			},
			isAlive: () => $E(e, l),
			parent: () => {
				if ($E(e, l) && e.layoutParent) return f(e.layoutParent);
			},
			children: () => {
				let t = y(e);
				return !$E(e, l) || !t ? [] : t.map((e) => f(e));
			},
			data: {
				read(t) {
					if (v(e), !Number.isSafeInteger(t?.limit) || t.limit < 0) throw Error("Data reads require a nonnegative safe integer limit.");
					if (!(e instanceof X)) throw Error("Data reads require a unit view.");
					let n = e.getDataReadout();
					if (!n?.isPublicationReady()) throw Error("View data is not ready.");
					let r = aD(e, t.scope), i = [];
					for (let e of n.getData()) if (r(e)) {
						if (i.length === t.limit) return {
							rows: i,
							truncated: !0
						};
						i.push(HE(e));
					}
					return {
						rows: i,
						truncated: !1
					};
				},
				transform(e) {
					for (let t of ["inputLimit", "limit"]) if (!Number.isSafeInteger(e?.[t]) || e[t] < 0) throw Error(t + " must be a nonnegative safe integer.");
					let t = n.data.read({
						scope: e.scope,
						limit: e.inputLimit
					});
					if (t.truncated) throw Error("Analysis input exceeds inputLimit. Narrow the scope or raise inputLimit.");
					return GE(t.rows, e.transform, e.limit);
				}
			},
			datasets: XE(() => e, l, t),
			params: lE(e, {
				isActive: t,
				isLive: () => $E(e, l),
				registerDisposer: (t) => e.registerDisposer(t)
			}),
			marks: m(e),
			visibility: p(e)
		}, i.set(e, n), a.set(n, e), n);
	}
	function p(e) {
		return {
			get locallyVisible() {
				return v(e), e.isLocallyVisible();
			},
			get staticDefault() {
				return v(e), e.visibilityIsExpression ? void 0 : e.isVisibleInSpec();
			},
			get override() {
				return v(e), r.getOverride(e);
			},
			setOverride: (t) => T(async () => {
				if (v(e), e.visibilityIsExpression) throw new $("expressionControlledVisibility", "View visibility is controlled by an expression.");
				if (t !== void 0 && typeof t != "boolean") throw TypeError("Visibility override must be a boolean or undefined.");
				await J_(l(), e, () => r.setOverride(e, t));
			})
		};
	}
	function m(e) {
		return {
			subscribe(t, n) {
				return v(e), cE((t) => e.registerDisposer(t), o.subscribeMarkEvent(e, t, (e) => n({
					sourceEvent: e.sourceEvent,
					point: g(e.point),
					hit: h(e.hit)
				})));
			},
			observeHover(t) {
				return v(e), cE((t) => e.registerDisposer(t), o.subscribeHover(e, (e) => t(e ? h(e) : void 0)));
			},
			pick(t) {
				return v(e), o.pick(t, e).then((e) => e.status === "hit" ? {
					status: "hit",
					hit: h(e.hit)
				} : e);
			}
		};
	}
	function h(e) {
		let t = { ...e.datum };
		return delete t[Te], {
			view: f(e.mark.unitView),
			uniqueId: e.uniqueId,
			...e.facetId === void 0 ? {} : { facetId: e.facetId.slice() },
			datum: t
		};
	}
	function g(e) {
		return Object.freeze({
			x: e.x,
			y: e.y
		});
	}
	function _() {
		if (!t()) throw new $("staleEmbed", "Cannot use an API handle after the embed was finalized.");
	}
	function v(e) {
		if (_(), !$E(e, l)) throw new $("staleHandle", "Cannot use an API handle for a removed view.");
	}
	function y(e) {
		let t = e.children;
		return Array.isArray(t) ? t : void 0;
	}
	function b(e) {
		if (e === "root") return f(l());
		if (sD(e)) return a.has(e) && e.isAlive() ? e : void 0;
		if (cD(e)) {
			let t = Gr(l(), e);
			return t ? f(t) : void 0;
		}
		throw new $("invalidAddress", "View address must be a handle, selector, or \"root\".");
	}
	function x(e) {
		let t = b(e);
		if (t) return t;
		throw sD(e) && a.has(e) ? new $("staleHandle", "Stale view handle no longer refers to a live view.") : new $("unresolvedAddress", "View address did not resolve to a live view.");
	}
	function S(e) {
		let t = x(e), n = a.get(t);
		if (!n) throw new $("invalidAddress", "View handle is not owned by this GenomeSpy instance.");
		return n;
	}
	function C(e) {
		let t = b(e);
		if (!t) return;
		let n = a.get(t)?.coords;
		if (n) return {
			x: n.x,
			y: n.y,
			width: n.width,
			height: n.height
		};
	}
	function w(e) {
		let t = l().context, n = () => e();
		return t.addBroadcastListener("layoutComputed", n), () => t.removeBroadcastListener("layoutComputed", n);
	}
	function T(e) {
		return c ? D(c, e) : E(e);
	}
	function E(e) {
		let t = s.then(e, e);
		return s = t.then(O, O), t;
	}
	function D(e, t) {
		let n = e.queue.then(t, t);
		return e.queue = n.then(O, (t) => {
			e.failed = !0, e.error = t;
		}), n;
	}
	function O() {}
	function k() {
		let e = c;
		if (e) return e.depth++, e;
		let t = l().context, n = t.requestLayoutReflow, r = {
			depth: 1,
			queue: Promise.resolve(),
			failed: !1,
			error: void 0,
			requestedLayoutReflow: !1,
			restoreLayoutReflow: () => {
				t.requestLayoutReflow = n, r.requestedLayoutReflow && n.call(t);
			}
		};
		return t.requestLayoutReflow = () => {
			r.requestedLayoutReflow = !0;
		}, c = r, r;
	}
	function A(e) {
		e.depth--, e.depth === 0 && (e.restoreLayoutReflow(), c = void 0);
	}
	async function ee(e) {
		let t;
		do
			t = e.queue, await t;
		while (e.queue !== t);
	}
	async function te(e) {
		let t = k(), n = t.failed, r, i, a = !1;
		try {
			r = await e(fe);
		} catch (e) {
			i = e, a = !0;
		}
		await ee(t);
		try {
			if (a) throw i;
			if (t.failed && t.failed !== n) throw t.error;
			return r;
		} finally {
			A(t);
		}
	}
	function j(e, t, r = {}) {
		return T(async () => {
			let i = S(e), a = ne(i), o = re(r.index, a), s = ie(t, r);
			return s !== void 0 && typeof s == "string" && ae(i, s), n(async () => {
				let e = await M(i, structuredClone(t), o);
				return r.scope !== void 0 && Fr(e, r.scope), f(e);
			});
		});
	}
	function ne(e) {
		if (!(e instanceof Qw) && !(e instanceof cb)) throw new $("unsupportedContainer", "Only concat and layer views support child insertion.");
		let t = y(e);
		if (!t) throw new $("unsupportedContainer", "Mutable container does not expose layout children.");
		return t.length;
	}
	async function M(e, t, n) {
		if (e instanceof Qw) return e.addChildSpec(t, n);
		if (e instanceof cb) {
			if (!se(t)) throw new $("unsupportedChildSpec", "Layer views accept only unit, layer, multiscale, or import specs as children.");
			return e.addChildSpec(t, n);
		}
		throw new $("unsupportedContainer", "Only concat and layer views support child insertion.");
	}
	function re(e, t) {
		let n = e ?? t;
		if (!Number.isInteger(n)) throw new $("invalidIndex", "Insert index must be an integer.");
		if (n < 0 || n > t) throw new $("invalidIndex", "Insert index must be between 0 and the current child count.");
		return n;
	}
	function ie(e, t) {
		let n = Tt(e) && "name" in e ? e.name : void 0;
		if (t.scope !== void 0 && n !== void 0 && t.scope !== n) throw new $("scopeMismatch", "Insert scope must match the import instance name.");
		return t.scope ?? n;
	}
	function ae(e, t) {
		let n = Rr(e).concat(t);
		l().visit((e) => {
			let r = Ur(e);
			if (r && r.name === t && oe(Rr(e), n)) throw new $("duplicateScope", "Scope \"" + t + "\" already exists.");
		});
	}
	function oe(e, t) {
		return e.length === t.length && e.every((e, n) => e === t[n]);
	}
	function se(e) {
		if (Tt(e)) return !0;
		let t = e;
		return it(t) || Ne(t) || He(t);
	}
	function ce(e) {
		return T(async () => {
			let t = S(e);
			if (t === l() || !t.layoutParent) throw new $("cannotRemoveRoot", "Removing the root view is not supported.");
			let r = t.layoutParent, i = y(r);
			if (!i) throw new $("unsupportedContainer", "Parent view does not expose layout children.");
			let a = i.indexOf(t);
			if (a < 0) throw new $("invalidHierarchy", "Target view is not a child of its layout parent.");
			ne(r), t.assertCanDisposeSubtree(), await n(() => N(r, a), t);
		});
	}
	async function N(e, t) {
		if (e instanceof Qw) await e.removeChildAt(t);
		else if (e instanceof cb) await e.removeChildAt(t);
		else throw new $("unsupportedContainer", "Only concat and layer views support child removal.");
	}
	function le(e, t) {
		return T(async () => {
			let r = S(e);
			if (r === l() || !r.layoutParent) throw new $("cannotMoveRoot", "Moving the root view is not supported.");
			let i = r.layoutParent, a = y(i);
			if (!a) throw new $("unsupportedContainer", "Parent view does not expose layout children.");
			let o = a.indexOf(r);
			if (o < 0) throw new $("invalidHierarchy", "Target view is not a child of its layout parent.");
			if (!t) throw new $("invalidIndex", "Move options with an index are required.");
			let s = ue(t.index, a.length - 1);
			return ne(i), n(async () => (await de(i, o, s), f(r)));
		});
	}
	function ue(e, t) {
		if (!Number.isInteger(e)) throw new $("invalidIndex", "Move index must be an integer.");
		if (e < 0 || e > t) throw new $("invalidIndex", "Move index must be between 0 and the remaining child count.");
		return e;
	}
	async function de(e, t, n) {
		if (e instanceof Qw) await e.moveChildAt(t, n);
		else if (e instanceof cb) e.moveChildAt(t, n);
		else throw new $("unsupportedContainer", "Only concat and layer views support child reordering.");
	}
	let fe = {
		root: () => f(l()),
		resolve: b,
		get: x,
		getLayoutBounds: C,
		subscribeToLayout: w,
		insert: j,
		remove: ce,
		move: le,
		transaction: (e) => c ? te(e) : E(() => n(() => te(e)))
	};
	return BE(fe, {
		ensureActive: _,
		getRoot: l,
		getView: S,
		getHandle: f
	}), fe;
}
function aD(e, t) {
	if (t === "all") return () => !0;
	if (t && typeof t == "object" && typeof t.selection == "string") {
		let n = e.paramRuntime.findSelectionCapability(t.selection);
		if (n?.type !== "interval") throw Error("Brush reads require an interval selection. Read point records through getSelection().getValue().data.");
		for (let { component: t } of n.components) oD(e, t), oD(e, t + "2");
		return M({
			param: t.selection,
			empty: !1
		}, e.mark.encoding, e.paramRuntime, e.mark.defaultHitTestMode);
	}
	if (t !== "viewport") throw Error("Data reads require an all, viewport, or named interval-selection scope.");
	let n = [];
	for (let t of ["x", "y"]) {
		let r = oD(e, t);
		if (!r) continue;
		let i = e.getScaleResolution(t), a = i.getScale().type;
		if (!N(a) || P(a)) throw Error("Viewport reads require continuous positional scales.");
		let o = i.getDomain(), s = oD(e, t === "x" ? "x2" : "y2");
		n.push({
			channel: t,
			accessor: r,
			accessor2: s,
			domain: [Math.min(o[0], o.at(-1)), Math.max(o[0], o.at(-1))]
		});
	}
	if (!n.length) throw Error("Viewport reads require a scaled positional encoding.");
	return (e) => n.every((t) => on(e, t));
}
function oD(e, t) {
	let n = e.mark.encoders[t];
	if (!n) return;
	if (n.branches.length !== 1) throw Error("Scoped data reads do not support conditional positional encodings.");
	let r = n.branches[0].accessor;
	return r.scaleChannel ? r : void 0;
}
function sD(e) {
	return typeof e == "object" && !!e && typeof e.isAlive == "function";
}
function cD(e) {
	return typeof e == "object" && !!e && Array.isArray(e.scope) && typeof e.view == "string";
}
//#endregion
//#region ../core/src/embedApi.js
function lD({ genomeSpy: e, isActive: t, debug: n, finalize: r, views: i }) {
	return {
		views: i ?? iD(e, t),
		datasets: YE(e, t),
		dataLoading: {
			getSnapshot: () => a().getSnapshot(),
			subscribe: (e) => a().subscribe(e)
		},
		events: { subscribe(n, r) {
			if (!t()) throw Error("Cannot subscribe to events through a finalized embed.");
			return e.subscribeNativeEvent(n, (e) => r({
				sourceEvent: e.sourceEvent,
				point: Object.freeze({
					x: e.point.x,
					y: e.point.y
				}),
				preventViewDefault: e.preventViewDefault
			}));
		} },
		params: lE(DT(e.viewRoot), { isActive: t }),
		finalize: r,
		addEventListener: e.addEventListener.bind(e),
		removeEventListener: e.removeEventListener.bind(e),
		getScaleResolutionByName(t) {
			return e.getNamedScaleResolutions().get(t);
		},
		getParam: e.getParam.bind(e),
		awaitVisibleLazyData: e.awaitVisibleLazyData.bind(e),
		getRenderedBounds: e.getRenderedBounds.bind(e),
		updateNamedData: e.updateNamedData.bind(e),
		getLogicalCanvasSize: e.getLogicalCanvasSize.bind(e),
		exportCanvas: e.exportCanvas.bind(e),
		imageExport: {
			raster: e.exportRaster.bind(e),
			svg: e.exportSvg.bind(e),
			analyzeSvg: e.analyzeSvgExport.bind(e)
		},
		debug: n
	};
	function a() {
		if (!t()) throw Error("Cannot observe data loading through a finalized embed.");
		return e.viewRoot.context.dataFlow.loadingStatusRegistry;
	}
}
//#endregion
//#region ../core/src/embedError.js
var uD = /* @__PURE__ */ new WeakMap();
function dD(e, t) {
	uD.get(e)?.forEach((e) => e.remove()), uD.delete(e);
	let n = !0, r;
	return {
		onError(e, i) {
			return n ? (r ??= e, !0) : t.onError?.(e, i);
		},
		complete(e) {
			if (!e || r !== void 0) throw r;
			n = !1;
		},
		fail(n, i, a) {
			for (let e of a) try {
				e();
			} catch (e) {
				console.error(e);
			}
			n !== r && Lc(n);
			let o = Ic(n), s;
			try {
				s = t.onError?.(n, i);
			} catch (e) {
				console.error(e);
			}
			if (!s) {
				let t = dv(i), n = fv(i, o);
				uD.set(e, [t, n]);
			}
			throw n;
		}
	};
}
//#endregion
//#region ../core/src/utils/inferSpecBaseUrl.js
var fD = [
	["/docs/example-specs/", "/docs/example-specs/"],
	["/examples/core/", "/examples/"],
	["/examples/docs/", "/examples/"],
	["/examples/app/", "/examples/"]
], pD = /^(?:[a-z]+:)?\/\//i, mD = "https://example.invalid";
function hD(e) {
	return pD.test(e) ? "external" : e.startsWith("/") ? "root" : "relative";
}
function gD(e) {
	let t = new URL(e, mD), n = fD.find(([e]) => t.pathname.startsWith(e));
	if (n) return vD(n[1], t, hD(e));
}
function _D(e) {
	let t = gD(e);
	if (t) return t;
	let n = new URL(e, mD);
	return vD(new URL("./", n).pathname, n, hD(e));
}
function vD(e, t, n) {
	return n === "external" ? t.origin + e : n === "root" ? e : e.slice(1);
}
//#endregion
//#region ../core/src/embedFactory.js
function yD(e) {
	return async function(t, n, r = {}) {
		let i = !0, a = () => i, o;
		if (qn(t)) {
			if (o = document.querySelector(t), !o) throw Error(`No such element: ${t}`);
		} else if (t instanceof HTMLElement) o = t;
		else throw Error(`Invalid element: ${t}`);
		let s, c = dD(o, r);
		try {
			let t = Yn(n) ? n : await xD(n);
			if (t.baseUrl ??= "", t.padding ??= 10, o == document.body) {
				let e = document.createElement("div");
				e.style.position = "fixed", e.style.inset = "0", e.style.overflow = "hidden", o.appendChild(e), o = e;
			}
			s = new e(o, t, {
				...r,
				onError: c.onError
			}), bD(s, r), c.complete(await s.launch());
		} catch (e) {
			c.fail(e, o, [() => s?.destroy()]);
		}
		return lD({
			genomeSpy: s,
			isActive: a,
			debug: {
				getViewRoot() {
					return s ? s.viewRoot : void 0;
				},
				getModules() {
					return import("./debug-BXyYdJBB.js");
				},
				createPickingBufferVisualization() {
					return i ? s.createPickingBufferVisualization() : void 0;
				}
			},
			finalize() {
				i = !1, s.destroy(), o.replaceChildren();
			}
		});
	};
}
function bD(e, t) {
	t.namedDataProvider && e.registerNamedDataProvider(t.namedDataProvider);
}
async function xD(e) {
	let t;
	try {
		t = await Vv(e);
	} catch (t) {
		throw Error(`Could not load or parse configuration: ${e}, reason: ${t.message}`, { cause: t });
	}
	return t.baseUrl || (t.baseUrl = _D(e)), t;
}
//#endregion
//#region ../core/src/index.js
var SD = yD(IE), { I: CD } = ro, wD = (e) => e, TD = (e) => e.strings === void 0, ED = () => document.createComment(""), DD = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new CD(r.insertBefore(ED(), i), r.insertBefore(ED(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = wD(e).nextSibling;
				wD(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, OD = (e, t, n = e) => (e._$AI(t, n), e), kD = {}, AD = (e, t = kD) => e._$AH = t, jD = (e) => e._$AH, MD = (e) => {
	e._$AR(), e._$AA.remove();
}, ND = (e, t) => {
	let n = e._$AN;
	if (n === void 0) return !1;
	for (let e of n) e._$AO?.(t, !1), ND(e, t);
	return !0;
}, PD = (e) => {
	let t, n;
	do {
		if ((t = e._$AM) === void 0) break;
		n = t._$AN, n.delete(e), e = t;
	} while (n?.size === 0);
}, FD = (e) => {
	for (let t; t = e._$AM; e = t) {
		let n = t._$AN;
		if (n === void 0) t._$AN = n = /* @__PURE__ */ new Set();
		else if (n.has(e)) break;
		n.add(e), RD(t);
	}
};
function ID(e) {
	this._$AN === void 0 ? this._$AM = e : (PD(this), this._$AM = e, FD(this));
}
function LD(e, t = !1, n = 0) {
	let r = this._$AH, i = this._$AN;
	if (i !== void 0 && i.size !== 0) {
		if (t) {
			if (Array.isArray(r)) for (let e = n; e < r.length; e++) ND(r[e], !1), PD(r[e]);
			else r != null && (ND(r, !1), PD(r));
		} else ND(this, e);
	}
}
var RD = (e) => {
	e.type == bv.CHILD && (e._$AP ??= LD, e._$AQ ??= ID);
}, zD = class extends Sv {
	constructor() {
		super(...arguments), this._$AN = void 0;
	}
	_$AT(e, t, n) {
		super._$AT(e, t, n), FD(this), this.isConnected = e._$AU;
	}
	_$AO(e, t = !0) {
		e !== this.isConnected && (this.isConnected = e, e ? this.reconnected?.() : this.disconnected?.()), t && (ND(this, e), PD(this));
	}
	setValue(e) {
		if (TD(this._$Ct)) this._$Ct._$AI(e, this);
		else {
			let t = [...this._$Ct._$AH];
			t[this._$Ci] = e, this._$Ct._$AI(t, this, 0);
		}
	}
	disconnected() {}
	reconnected() {}
}, BD = () => new VD(), VD = class {}, HD = /* @__PURE__ */ new WeakMap(), UD = xv(class extends zD {
	render(e) {
		return J;
	}
	update(e, [t]) {
		let n = t !== this.G;
		return n && this.rt(void 0), (n || this.lt !== this.ct) && (this.G = t, this.ht = e.options?.host, this.rt(this.ct = e.element)), J;
	}
	rt(e) {
		if (this.G !== void 0) {
			if (this.isConnected || (e = void 0), typeof this.G == "function") {
				let t = this.ht ?? globalThis, n = HD.get(t);
				n === void 0 && (n = /* @__PURE__ */ new WeakMap(), HD.set(t, n)), n.get(this.G) !== void 0 && this.G.call(this.ht, void 0), n.set(this.G, e), e !== void 0 && this.G.call(this.ht, e);
			} else this.G.value = e;
		}
	}
	get lt() {
		return typeof this.G == "function" ? HD.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
	}
	disconnected() {
		this.lt === this.ct && this.rt(void 0);
	}
	reconnected() {
		this.rt(this.ct);
	}
});
//#endregion
export { Ug as $, Xb as A, Bv as B, _S as C, vx as D, cS as E, Ly as F, Sv as G, Lv as H, cy as I, iv as J, bv as K, sy as L, Nb as M, cb as N, gx as O, ib as P, X as Q, Wv as R, DC as S, dS as T, Tv as U, Vv as V, xv as W, F_ as X, X_ as Y, O_ as Z, IE as _, ta as _t, AD as a, Am as at, hw as b, DD as c, mo as ct, dD as d, J as dt, Hh as et, lD as f, ao as ft, VE as g, na as gt, HE as h, Ha as ht, MD as i, Ym as it, Zb as j, $b as k, SD as l, fo as lt, tD as m, q as mt, UD as n, th as nt, TD as o, Is as ot, iD as p, Ua as pt, av as q, jD as r, Xm as rt, OD as s, Fs as st, BD as t, Lh as tt, xD as u, so as ut, Qw as v, uS as w, GC as x, Sw as y, Kv as z };
