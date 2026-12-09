//#region ../../node_modules/flatqueue/index.js
var e = class {
	constructor(e = Infinity, t = Float64Array, n = Uint32Array) {
		let r = e !== Infinity;
		this.ids = r ? new n(e) : [], this.values = r ? new t(e) : [], this.capacity = e, this.length = 0;
	}
	clear() {
		this.length = 0;
	}
	push(e, t) {
		if (this.length === this.capacity) throw RangeError("Queue is at capacity.");
		let n = this.length++;
		for (; n > 0;) {
			let e = n - 1 >> 1, r = this.values[e];
			if (t >= r) break;
			this.ids[n] = this.ids[e], this.values[n] = r, n = e;
		}
		this.ids[n] = e, this.values[n] = t;
	}
	pop() {
		if (this.length === 0) return;
		let e = this.ids, t = this.values, n = e[0], r = --this.length;
		if (r > 0) {
			let n = e[r], i = t[r], a = 0, o = r >> 1;
			for (; a < o;) {
				let n = (a << 1) + 1, o = n + 1, s = n + (+(o < r) & t[o] < t[n]);
				if (t[s] >= i) break;
				e[a] = e[s], t[a] = t[s], a = s;
			}
			e[a] = n, t[a] = i;
		}
		return n;
	}
	peek() {
		return this.length > 0 ? this.ids[0] : void 0;
	}
	peekValue() {
		return this.length > 0 ? this.values[0] : void 0;
	}
	shrink() {
		Array.isArray(this.ids) && (this.ids.length = this.length), Array.isArray(this.values) && (this.values.length = this.length);
	}
};
//#endregion
//#region ../core/src/utils/deepEqual.js
function t(e, r) {
	if (Object.is(e, r)) return !0;
	if (Array.isArray(e) || Array.isArray(r)) {
		if (!Array.isArray(e) || !Array.isArray(r) || e.length !== r.length) return !1;
		for (let n = 0; n < e.length; n++) if (!t(e[n], r[n])) return !1;
		return !0;
	}
	if (!n(e) || !n(r)) return !1;
	let i = Object.keys(e), a = Object.keys(r);
	if (i.length !== a.length) return !1;
	for (let n of i) if (!Object.prototype.hasOwnProperty.call(r, n) || !t(e[n], r[n])) return !1;
	return !0;
}
function n(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
//#endregion
export { e as n, t };
