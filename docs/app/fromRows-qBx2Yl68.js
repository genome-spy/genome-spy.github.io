import { u as e } from "./fields-CZWOcu4E.js";
//#region ../core/src/data/columnar/fromRows.js
function t(t, n) {
	let r = Object.create(null);
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		if (typeof n != "object" || !n || Array.isArray(n)) throw Error("Columnar input requires record objects.");
		for (let i of Object.keys(n)) {
			let a = Object.getOwnPropertyDescriptor(n, i);
			if (!("value" in a)) throw Error(`Input field "${i}" must be a data property.`);
			let o = r[i] ??= {
				values: Array(t.length),
				present: 0
			};
			o.values[e] = a.value, o.present++;
		}
	}
	let i = Object.create(null);
	for (let n of Object.keys(r)) {
		let { values: a, present: o } = r[n];
		o === t.length && e(a), i[n] = a;
	}
	return {
		length: t.length,
		columns: i,
		file: n
	};
}
//#endregion
export { t };
