//#region ../core/src/genome/contigNames.js
function e(e) {
	let t = /* @__PURE__ */ new Map(), n = 0;
	for (let r of e) {
		if (!r.name || t.has(r.name)) throw Error("Contig names must be nonempty and unique.");
		if (n += r.size, !Number.isSafeInteger(r.size) || r.size <= 0 || !Number.isSafeInteger(n)) throw Error("Contig sizes and their sum must be positive safe integers.");
		t.set(r.name, r);
	}
	let r = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.name.replace(/^chr/i, "");
		for (let i of [
			e,
			"chr" + e,
			"CHR" + e,
			"Chr" + e
		]) t.has(i) || (r.has(i) && r.get(i) !== n ? r.set(i, null) : r.set(i, n));
	}
	for (let [e, n] of r) n && t.set(e, n);
	return t;
}
//#endregion
export { e as t };
