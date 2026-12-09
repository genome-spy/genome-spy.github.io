import { a as e, r as t } from "./dataUtils-D---ZQJQ.js";
import { u as n } from "./fields-CZWOcu4E.js";
import { a as r, c as i, d as a, f as o, i as s, l as c, n as l, o as u, p as d, r as f, s as p, t as m, u as h } from "./rowgroup-DlFrvNhE.js";
//#region ../../node_modules/hyparquet/src/scan.js
async function g(e) {
	let t = await _(e);
	return {
		options: t,
		plan: s(t)
	};
}
async function _(e) {
	let t = e.metadata ?? await o(e.file, e), n = d(t).children.map((e) => e.element.name), r = i(e.filter).filter((e) => !n.includes(e));
	if (r.length) throw Error(`parquet filter columns not found: ${r.join(", ")}`);
	if (e.columns) {
		let t = e.columns.filter((e) => !n.includes(e));
		if (t.length) throw Error(`parquet column not found: ${t[0]}`);
	}
	let a = {
		...e,
		metadata: t
	};
	return a = await y(a), a = await b(a), a;
}
function v(e, t) {
	let n = {
		...e,
		file: r(e.file, t)
	};
	return t.groups.map((e) => f(n, t, e));
}
async function y(e) {
	if (!e.useBloomFilters || !e.filter || !e.metadata) return e;
	let t = d(e.metadata), n = {};
	for (let e of t.children) n[e.element.name] = e.element;
	let r = await u({
		file: e.file,
		metadata: e.metadata,
		filter: e.filter,
		filterStrict: e.filterStrict
	});
	return {
		...e,
		bloomFiltersByGroup: r,
		schemaElements: n
	};
}
async function b(e) {
	if (!e.usePageIndex || !e.filter || !e.metadata) return e;
	let { pageRangesByGroup: t, pageLocationsByGroup: n } = await p({
		file: e.file,
		metadata: e.metadata,
		filter: e.filter,
		filterStrict: e.filterStrict,
		rowStart: e.rowStart,
		rowEnd: e.rowEnd,
		columns: e.columns,
		bloomFiltersByGroup: e.bloomFiltersByGroup,
		schemaElements: e.schemaElements,
		parsers: e.parsers
	});
	return {
		...e,
		pageRangesByGroup: t,
		pageLocationsByGroup: n
	};
}
//#endregion
//#region ../../node_modules/hyparquet/src/read.js
var x = Symbol("rowIndex");
async function S(e) {
	e.metadata ??= await o(e.file, e);
	let { rowStart: t = 0, rowEnd: n, columns: r, onChunk: a, onComplete: s, rowFormat: u, filter: f, filterStrict: p = !0 } = e;
	if (f && u !== "object") throw Error("parquet filter requires rowFormat: \"object\"");
	if (e.includeRowIndex && u !== "object") throw Error("parquet includeRowIndex requires rowFormat: \"object\"");
	let _ = i(f), y = r;
	if (r && _.length) {
		let e = new Set(r), t = _.filter((t) => !e.has(t));
		t.length && (y = [...r, ...t]);
	}
	let b = await g(y === r ? e : {
		...e,
		columns: y
	}), S = b.options, w = y !== r, T = v(S, b.plan);
	if (!s && !a) {
		await C(T);
		return;
	}
	if (!S.metadata) throw Error("parquet requires metadata");
	let E = d(S.metadata), D = T.map((t) => m(t, E, e.parsers));
	if (a) for (let e of D) for (let t of e.asyncColumns) t.data.then(({ data: n, skipped: r }) => {
		let i = e.groupStart + r;
		for (let e of n) a({
			columnName: t.pathInSchema[0],
			columnData: e,
			rowStart: i,
			rowEnd: i + e.length
		}), i += e.length;
	}, () => {});
	if (s) {
		await C(D);
		let i = [];
		for (let a of D) {
			let o = a.selectStart ?? Math.max(t - a.groupStart, 0), s = a.selectEnd ?? Math.min((n ?? Infinity) - a.groupStart, a.groupRows), d = u === "object" ? await l(a, o, s, y, "object") : await l(a, o, s, r, "array");
			if (e.includeRowIndex) for (let e = 0; e < d.length; e++) Object.defineProperty(d[e], x, { value: a.groupStart + o + e });
			if (f) {
				for (let e of d) if (c(e, f, p)) {
					if (w && r) for (let t of _) r.includes(t) || delete e[t];
					i.push(e);
				}
			} else h(i, d);
		}
		s(i);
	} else await C(D);
}
async function C(e) {
	let t = e.flatMap((e) => e.asyncColumns.map((e) => e.data)), n = (await Promise.allSettled(t)).find((e) => e.status === "rejected");
	if (n) throw n.reason;
}
//#endregion
//#region ../core/src/data/formats/parquetColumns.js
async function w(e, t, r) {
	let i = e instanceof ArrayBuffer ? a(e) : await o(e), s = Number(i.num_rows), c = d(i).children.map(({ element: e }) => e.name);
	t && (t.fieldNames = c);
	let l = r?.every((e) => c.includes(e)) ? [...r] : c, u = Object.create(null);
	if (!s || !l.length) return {
		length: s,
		columns: u
	};
	let f = Object.create(null);
	await S({
		file: e,
		metadata: i,
		columns: l === c ? void 0 : l,
		onChunk({ columnName: e, columnData: t, rowStart: n }) {
			let r = f[e] ??= {
				values: t.length === s ? t : Array(s),
				written: 0
			};
			if (r.values !== t) for (let e = 0; e < t.length; e++) r.values[n + e] = t[e];
			r.written += t.length;
		}
	});
	for (let e of l) {
		let t = f[e];
		if (t?.written !== s) throw Error(`Incomplete Parquet column "${e}".`);
		n(t.values), u[e] = t.values;
	}
	return {
		length: s,
		columns: u
	};
}
async function T({ file: n, fields: r, signal: i, download: a }) {
	let { url: o } = n, s = async (e) => w(await a(e), n, r);
	if (t(o) || /^(?:blob|data):/i.test(o)) return s();
	let c = (e) => e?.body?.cancel().catch(() => void 0), l = async (e) => {
		let t = await fetch(o, {
			signal: i,
			headers: { Range: "bytes=" + e }
		}).catch(() => void 0);
		return i.throwIfAborted(), t;
	}, u = await l("0-0");
	if (u?.status === 200) return s(u);
	let d = Number(u?.headers.get("content-range")?.match(/^bytes 0-0\/(\d+)$/)?.[1]), f = u?.headers.get("content-encoding"), p = u?.headers.get("etag");
	if (await c(u), i.throwIfAborted(), u?.status !== 206 || !Number.isSafeInteger(d) || d < 8 || e(u.headers.get("content-type")) || f && f !== "identity") return s();
	let m = /* @__PURE__ */ Error("Unusable Parquet range response."), h, g = {
		byteLength: d,
		async slice(e, t = d) {
			if (h !== void 0) throw m;
			let n = `${e}-${t - 1}`, r = await l(n), i = r?.headers.get("etag");
			if (r?.status === 206 && (!p || !i || i === p) && r.headers.get("content-range") === `bytes ${n}/${d}`) {
				p ||= i;
				let n = await r.arrayBuffer().catch(() => void 0);
				if (n?.byteLength === t - e) return n;
			}
			throw h === void 0 && (h = r?.status === 200 ? r : null), r !== h && await c(r), m;
		}
	};
	try {
		return await w(g, n, r);
	} catch (e) {
		if (h === void 0) throw e;
		return i.throwIfAborted(), s(h ?? void 0);
	}
}
//#endregion
export { w as readParquetColumns, T as readProjectedParquetUrl };
