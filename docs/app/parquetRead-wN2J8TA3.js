import { a as e, f as t, i as n, p as r, r as i, t as a, u as o } from "./rowgroup-DlFrvNhE.js";
//#region ../core/src/data/formats/parquetRead.js
var s = /* @__PURE__ */ new Map(), c = 200;
function l(e) {
	if (!e) return [];
	if (e.length === 1) return e[0];
	let t = 0;
	for (let n of e) t += n.length;
	let n = Array(t), r = 0;
	for (let t of e) {
		for (let e = 0; e < t.length; e++) n[r + e] = t[e];
		r += t.length;
	}
	return n;
}
function u(e) {
	let t = e.join(""), n = s.get(t);
	if (n) return n;
	let r = e.map((e, t) => JSON.stringify(e) + ": columnData[" + t + "][row - columnSkipped[" + t + "]]").join(",\n"), i = Function("groupData", "selectStart", "selectCount", "columnData", "columnSkipped", "for (let selectRow = 0; selectRow < selectCount; selectRow++) {\n    const row = selectStart + selectRow;\n    groupData[selectRow] = {\n" + r + "\n    };\n}\nreturn groupData;");
	return s.set(t, i), i;
}
function d(e, t, n, r, i, a) {
	for (let o = 0; o < n; o++) {
		let n = t + o, s = {};
		for (let e = 0; e < r.length; e++) s[r[e]] = i[e][n - a[e]];
		e[o] = s;
	}
	return e;
}
async function f({ asyncColumns: e }, t, n) {
	let r = await Promise.all(e.map((e) => e.data)), i = e.length, a = Array(i), o = Array(i), s = Array(i);
	for (let t = 0; t < i; t++) a[t] = e[t].pathInSchema[0], o[t] = l(r[t].data), s[t] = r[t].skipped;
	let f = n - t, p = Array(f);
	return i > c ? d(p, t, f, a, o, s) : u(a)(p, t, f, o, s);
}
async function p(s) {
	let c = await t(s), l = {
		file: s,
		metadata: c
	}, u = n(l);
	l.file = e(s, u);
	let d = r(c), p = u.groups.map((e) => a(i(l, u, e), d)), m = [];
	for (let e of p) o(m, await f(e, 0, e.groupRows));
	return m;
}
//#endregion
export { p as parquetReadObjects };
