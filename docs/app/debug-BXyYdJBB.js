import { E as e } from "./triangleProjection-DRTzMRoM.js";
import { a as t } from "./viewSelectors-D07A8CBT.js";
import { a as n, g as r, o as i, r as a, v as o } from "./block-rFpMRu5Y.js";
import { i as s, n as c, t as l } from "./containerView-D9JH5JJv.js";
//#region ../core/src/debug/valuePreview.js
var u = 3, d = 12, f = 8, p = 160;
function m(e, t = 0) {
	if (typeof e != "object" || !e) return _(e);
	if (t >= u) return Array.isArray(e) ? `[Array(${e.length})]` : `[Object(${Object.keys(e).length})]`;
	if (Array.isArray(e)) return g(e.slice(0, f), e.length, t);
	let n = {}, r = e, i = Object.keys(r);
	for (let e of i.slice(0, d)) n[e] = m(r[e], t + 1);
	return i.length > d && (n["..."] = `${i.length - d} more keys`), n;
}
function h(e, t) {
	let n = r(e, t);
	return g(Array.from({ length: Math.min(n, f) }, (n, r) => o(e, t, r)), n, 0);
}
function g(e, t, n) {
	let r = e.map((e) => m(e, n + 1));
	return t > e.length && r.push(`... ${t - e.length} more items`), r;
}
function _(e) {
	return typeof e == "string" && e.length > p ? e.slice(0, p) + "..." : e;
}
//#endregion
//#region ../core/src/debug/dataflowDebugSnapshot.js
function v(e, t) {
	let n = t.rootView?.context.columnarBinding;
	return n ? y(n, t) : {
		sourceIds: [],
		nodes: [],
		collectorCount: 0
	};
}
function y(e, { getDebugId: t, includeValues: r = !0 }) {
	let o = new Map(e.debugNodes().map((e) => [e.handle, e])), s = /* @__PURE__ */ new Map(), c = [], l = 0;
	for (let [e, u] of o) {
		let d = t(u.identity), f = o.get(u.parent), p = 0, g = null, _ = /* @__PURE__ */ new Set(), v = u.kind === "source" ? /* @__PURE__ */ new Map() : void 0;
		for (let { blocks: e } of u.table ?? []) for (let t of e) {
			let e = i(t);
			if (r && !p && e) {
				let e = n(t, 0);
				g = t.root ? h(t.root, e) : m(a(t, e));
			}
			p += e;
			let o = Object.keys(t.columns);
			for (let e of o) _.add(e);
			if (v) {
				let e = t.file, n = v.get(e);
				n || (n = /* @__PURE__ */ new Set(), v.set(e, n));
				for (let e of o) n.add(e);
			}
		}
		let y = v?.entries().map(([e, n]) => ({
			id: t(e),
			...e.url !== void 0 && { url: e.url },
			...e.fieldNames && { declared: [...e.fieldNames] },
			loaded: [...n]
		})).toArray(), b = u.outputFields ?? y?.flatMap((e) => e.declared ?? []) ?? [], { view: x } = u;
		s.set(e, {
			id: d,
			parentId: f && t(f.identity),
			childIds: [],
			label: u.kind === "collector" ? "collect" : e.description,
			count: p,
			first: g,
			completed: !!u.table,
			initialized: !0,
			disposed: !1,
			params: r && u.params ? m(u.params) : void 0,
			viewId: x && t(x),
			viewPath: x?.getPathString(),
			domainSensitiveScaleChannels: u.domainSensitiveScaleChannels.slice(),
			fields: {
				available: [.../* @__PURE__ */ new Set([...b, ..._])],
				loaded: [..._],
				complete: u.outputFields !== void 0 || !!y?.length && y.every((e) => !!e.declared),
				...u.kind === "source" && { requested: u.requestedFields?.map((e) => [e]) ?? null },
				...y && { files: y }
			}
		}), u.kind === "source" && c.push(d), u.kind === "collector" && l++;
	}
	for (let { handle: e, parent: t } of o.values()) t && s.get(t).childIds.push(s.get(e).id);
	return {
		sourceIds: c,
		nodes: [...s.values()],
		collectorCount: l
	};
}
//#endregion
//#region ../core/src/debug/markDebugSnapshot.js
function b(e, t) {
	if (!e) return { marks: [] };
	let n = [];
	return x(e, (e) => {
		let r = e.mark;
		if (!r) return;
		let i = r.getDebugState(), a = e.context.getMarkRenderingDebugState?.(r);
		n.push({
			viewId: t.getDebugId(e),
			viewPath: e.getPathString(),
			type: r.getType(),
			ready: a?.ready ?? !1,
			pickingParticipant: r.isPickingParticipant(),
			markUniformsAltered: a?.markUniformsAltered ?? !1,
			encodingChannels: Object.keys(r.encoding),
			encoderChannels: r.encoders ? Object.keys(r.encoders) : [],
			searchFields: s(e.getEncoding()) ?? [],
			dataCount: S(e),
			vertexCount: a?.vertexCount,
			allocatedVertices: a?.allocatedVertices,
			rangeCount: a?.rangeCount ?? 0,
			properties: m(i.properties)
		});
	}), { marks: n };
}
function x(e, t) {
	if (t(e), e instanceof l) for (let n of e) x(n, t);
}
function S(e) {
	return e.getDataReadout()?.getItemCount();
}
//#endregion
//#region ../core/src/debug/paramDebugSnapshot.js
function C(e, t) {
	if (!e) return { scopes: [] };
	let n = [];
	return w(e, (e) => {
		let r = e.paramRuntime.getDebugState();
		n.push({
			viewId: t.getDebugId(e),
			viewPath: e.getPathString(),
			scopeId: r.scopeId,
			disposed: r.disposed,
			params: r.params.map((e) => ({
				name: e.name,
				kind: e.kind,
				value: m(e.value),
				writable: e.writable,
				configured: e.configured,
				config: e.config ? m(e.config) : void 0
			}))
		});
	}), { scopes: n };
}
function w(e, t) {
	if (t(e), e instanceof l) for (let n of e) w(n, t);
}
//#endregion
//#region ../core/src/debug/resolutionDebugSnapshot.js
function T(e, t) {
	if (!e) return {
		scales: [],
		axes: [],
		legends: []
	};
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	return D(e, (e) => {
		E(n, e.resolutions.scale), E(r, e.resolutions.axis), E(i, e.resolutions.legend);
	}), {
		scales: Array.from(n).map((e) => O(e, t)),
		axes: Array.from(r).map((e) => k(e, t)),
		legends: Array.from(i).map((e) => A(e, t))
	};
}
function E(e, t) {
	for (let n of Object.values(t)) n && e.add(n);
}
function D(e, t) {
	if (t(e), e instanceof l) for (let n of e) D(n, t);
}
function O(e, t) {
	let n = e.getDebugState();
	return {
		id: t.getDebugId(e),
		...M(n.hostView, t),
		channel: n.channel,
		name: n.name,
		type: n.type,
		resolvedScaleType: n.resolvedScaleType,
		domain: n.domain,
		complexDomain: n.complexDomain,
		range: n.range,
		zoomable: n.zoomable,
		zoomed: n.zoomed,
		activeMemberCount: n.activeMemberCount,
		dataDomainMemberCount: n.dataDomainMemberCount,
		members: n.members.map((e) => ({
			viewId: t.getDebugId(e.view),
			viewPath: e.view.getPathString(),
			chrome: j(e.view),
			channel: e.channel,
			field: "field" in e.channelDef ? e.channelDef.field : void 0,
			expr: "expr" in e.channelDef ? e.channelDef.expr : void 0,
			type: "type" in e.channelDef ? e.channelDef.type : void 0,
			contributesToDomain: e.contributesToDomain,
			active: e.active
		}))
	};
}
function k(e, t) {
	let n = e.getDebugState();
	return {
		id: t.getDebugId(e),
		...M(n.hostView, t),
		channel: n.channel,
		title: n.title,
		scaleResolutionId: n.scaleResolution ? t.getDebugId(n.scaleResolution) : void 0,
		hasVisibleNonChromeMember: n.hasVisibleNonChromeMember,
		members: n.members.map((e) => ({
			viewId: t.getDebugId(e.view),
			viewPath: e.view.getPathString(),
			chrome: j(e.view),
			channel: e.channel,
			field: "field" in e.channelDef ? e.channelDef.field : void 0,
			expr: "expr" in e.channelDef ? e.channelDef.expr : void 0,
			type: "type" in e.channelDef ? e.channelDef.type : void 0
		}))
	};
}
function A(e, t) {
	let n = e.getDebugState();
	return {
		id: t.getDebugId(e),
		...M(n.hostView, t),
		channel: n.channel,
		hasVisibleNonChromeMember: n.hasVisibleNonChromeMember,
		definitionCount: n.legendDefs.length,
		members: n.members.map((e) => ({
			viewId: t.getDebugId(e.view),
			viewPath: e.view.getPathString(),
			chrome: j(e.view),
			channel: e.channel
		}))
	};
}
function j(t) {
	return e(t) || t.getLayoutAncestors().some(e);
}
function M(e, t) {
	return {
		hostViewId: e ? t.getDebugId(e) : void 0,
		hostViewPath: e?.getPathString()
	};
}
//#endregion
//#region ../core/src/debug/viewDebugSnapshot.js
function N(t, n) {
	if (!t) return {
		rootId: void 0,
		nodes: []
	};
	let r = n.includeChrome ?? !1, i = [], a = (t, o) => {
		let s = e(t);
		if (s && !r) return;
		let c = n.getDebugId(t), u = P(t, c, o, s, n);
		if (i.push(u), t instanceof l) for (let e of t) {
			let t = a(e, c);
			t && u.childIds.push(t.id);
		}
		return u;
	};
	return {
		rootId: a(t, void 0)?.id,
		nodes: i
	};
}
function P(e, t, n, r, i) {
	let a = [];
	return {
		id: t,
		parentId: n,
		childIds: [],
		name: e.name,
		explicitName: e.explicitName,
		defaultName: e.defaultName,
		path: F(a, "path", e.name, () => e.getPathString()),
		className: e.constructor.name,
		type: F(a, "type", "unknown", () => I(e)),
		markType: F(a, "markType", void 0, () => L(e)),
		chrome: r,
		visible: F(a, "visible", !1, () => e.isVisible()),
		configuredVisible: F(a, "configuredVisible", !1, () => e.isConfiguredVisible()),
		visibleInSpec: F(a, "visibleInSpec", !1, () => e.isVisibleInSpec()),
		dataInitializationState: F(a, "dataInitializationState", "none", () => e.getDataInitializationState()),
		selector: F(a, "selector", void 0, () => R(e)),
		bounds: F(a, "bounds", void 0, () => z(e)),
		size: F(a, "size", void 0, () => B(e.getSize())),
		viewportSize: F(a, "viewportSize", void 0, () => B(e.getViewportSize())),
		scaleResolutionIds: F(a, "scaleResolutionIds", {}, () => V(e.resolutions.scale, i)),
		axisResolutionIds: F(a, "axisResolutionIds", {}, () => V(e.resolutions.axis, i)),
		legendResolutionIds: F(a, "legendResolutionIds", {}, () => V(e.resolutions.legend, i)),
		encodings: F(a, "encodings", {}, () => H(e, i)),
		paramNames: F(a, "paramNames", [], () => Array.from(e.paramRuntime.paramConfigs.keys())),
		spec: F(a, "spec", {}, () => structuredClone(e.spec)),
		debugErrors: a
	};
}
function F(e, t, n, r) {
	try {
		return r();
	} catch (r) {
		return console.warn(`Failed to collect view debug field "${t}".`, r), e.push({
			field: t,
			message: r instanceof Error ? r.message : String(r)
		}), n;
	}
}
function I(e) {
	if (typeof e.getMarkType == "function") return "unit";
	let t = e.constructor.name;
	return t.endsWith("View") ? t.slice(0, -4).toLowerCase() : t.toLowerCase();
}
function L(e) {
	let t = e;
	if (typeof t.getMarkType == "function") return t.getMarkType();
}
function R(e) {
	if (e.explicitName) return t(e);
}
function z(e) {
	let t = e.coords;
	if (t) return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height
	};
}
function B(e) {
	return {
		width: e.width,
		height: e.height
	};
}
function V(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(e)) i && (n[r] = t.getDebugId(i));
	return n;
}
function H(e, t) {
	let n = e.mark?.encoding ?? e.getEncoding(), r = {};
	for (let [i, a] of Object.entries(n)) a && (r[i] = {
		channel: i,
		field: "field" in a ? a.field : void 0,
		expr: "expr" in a ? a.expr : void 0,
		value: "value" in a ? a.value : void 0,
		type: "type" in a ? a.type : void 0,
		scaleResolutionId: U(e.resolutions.scale, i, t),
		axisResolutionId: U(e.resolutions.axis, i, t),
		legendResolutionId: U(e.resolutions.legend, i, t),
		channelDef: structuredClone(a)
	});
	return r;
}
function U(e, t, n) {
	let r = e[t];
	return r ? n.getDebugId(r) : void 0;
}
//#endregion
export { v as createDataflowDebugSnapshot, b as createMarkDebugSnapshot, C as createParamDebugSnapshot, T as createResolutionDebugSnapshot, N as createViewDebugSnapshot, c as getViewIdentityRegistry };
