import { C as e, D as t } from "./block-rFpMRu5Y.js";
import { u as n } from "./fields-CZWOcu4E.js";
import { t as r } from "./fromRows-qBx2Yl68.js";
//#region ../../node_modules/@uwdata/flechette/src/constants.js
var i = Uint8Array.of(65, 82, 82, 79, 87, 49), a = {
	V1: 0,
	V2: 1,
	V3: 2,
	V4: 3,
	V5: 4
}, o = {
	NONE: 0,
	Schema: 1,
	DictionaryBatch: 2,
	RecordBatch: 3,
	Tensor: 4,
	SparseTensor: 5
}, s = {
	Dictionary: -1,
	NONE: 0,
	Null: 1,
	Int: 2,
	Float: 3,
	Binary: 4,
	Utf8: 5,
	Bool: 6,
	Decimal: 7,
	Date: 8,
	Time: 9,
	Timestamp: 10,
	Interval: 11,
	List: 12,
	Struct: 13,
	Union: 14,
	FixedSizeBinary: 15,
	FixedSizeList: 16,
	Map: 17,
	Duration: 18,
	LargeBinary: 19,
	LargeUtf8: 20,
	LargeList: 21,
	RunEndEncoded: 22,
	BinaryView: 23,
	Utf8View: 24,
	ListView: 25,
	LargeListView: 26
}, c = {
	HALF: 0,
	SINGLE: 1,
	DOUBLE: 2
}, l = {
	DAY: 0,
	MILLISECOND: 1
}, u = {
	SECOND: 0,
	MILLISECOND: 1,
	MICROSECOND: 2,
	NANOSECOND: 3
}, d = {
	YEAR_MONTH: 0,
	DAY_TIME: 1,
	MONTH_DAY_NANO: 2
}, f = {
	Sparse: 0,
	Dense: 1
}, p = {
	LZ4_FRAME: 0,
	ZSTD: 1
}, m = { BUFFER: 0 }, h = Uint8Array, g = Uint16Array, ee = Uint32Array, te = BigUint64Array, ne = Int8Array, re = Int16Array, _ = Int32Array, v = BigInt64Array, ie = Float32Array, y = Float64Array;
function b(e) {
	return Object.prototype.toString.call(e);
}
function ae(e) {
	return b(e) === "[object ArrayBuffer]" || b(e) === "[object SharedArrayBuffer]";
}
function oe(e) {
	return b(e) === "[object Uint8Array]";
}
function se(e, t) {
	let n = Math.log2(e) - 3;
	return (t ? [
		ne,
		re,
		_,
		v
	] : [
		h,
		g,
		ee,
		te
	])[n];
}
function x(e, t) {
	let n = 0, r = e.length;
	if (r <= 2147483648) do {
		let i = n + r >>> 1;
		e[i] <= t ? n = i + 1 : r = i;
	} while (n < r);
	else do {
		let i = Math.trunc((n + r) / 2);
		e[i] <= t ? n = i + 1 : r = i;
	} while (n < r);
	return n;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/util/objects.js
function S(e, t, n) {
	if (t(e)) return e;
	throw Error(n(e));
}
function C(e, t, n) {
	return t = Array.isArray(t) ? t : Object.values(t), S(e, (e) => t.includes(e), n ?? (() => `${e} must be one of ${t}`));
}
function w(e, t) {
	for (let [n, r] of Object.entries(e)) if (r === t) return n;
	return "<Unknown>";
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/data-types.js
var T = (e) => `Unsupported data type: "${w(s, e)}" (id ${e})`, ce = (e, t, n = !0, r = null) => ({
	name: e,
	type: t,
	nullable: n,
	metadata: r
});
function le(e) {
	return Object.hasOwn(e, "name") && ue(e.type);
}
function ue(e) {
	return typeof e?.typeId == "number";
}
function E(e, t = "", n = !0) {
	return le(e) ? e : ce(t, S(e, ue, () => "Data type expected."), n);
}
var de = (e, t, n = !1, r = -1) => ({
	typeId: s.Dictionary,
	id: r,
	dictionary: e,
	indices: t || pe(),
	ordered: n
}), fe = (e = 32, t = !0) => ({
	typeId: s.Int,
	bitWidth: C(e, [
		8,
		16,
		32,
		64
	]),
	signed: t,
	values: se(e, t)
}), pe = () => fe(32), me = (e = 2) => ({
	typeId: s.Float,
	precision: C(e, c),
	values: [
		g,
		ie,
		y
	][e]
}), he = () => ({
	typeId: s.Binary,
	offsets: _
}), ge = () => ({
	typeId: s.Utf8,
	offsets: _
}), _e = (e, t, n = 128) => ({
	typeId: s.Decimal,
	precision: e,
	scale: t,
	bitWidth: C(n, [
		32,
		64,
		128,
		256
	]),
	values: n === 32 ? _ : te
}), ve = (e) => ({
	typeId: s.Date,
	unit: C(e, l),
	values: e === l.DAY ? _ : v
}), ye = (e = u.MILLISECOND) => {
	e = C(e, u);
	let t = e === u.SECOND || e === u.MILLISECOND ? 32 : 64;
	return {
		typeId: s.Time,
		unit: e,
		bitWidth: t,
		values: t === 32 ? _ : v
	};
}, be = (e = u.MILLISECOND, t = null) => ({
	typeId: s.Timestamp,
	unit: C(e, u),
	timezone: t,
	values: v
}), xe = (e = d.MONTH_DAY_NANO) => ({
	typeId: s.Interval,
	unit: C(e, d),
	values: e === d.MONTH_DAY_NANO ? void 0 : _
}), Se = (e) => ({
	typeId: s.List,
	children: [E(e)],
	offsets: _
}), Ce = (e) => ({
	typeId: s.Struct,
	children: Array.isArray(e) && e.length > 0 && le(e[0]) ? e : Object.entries(e).map(([e, t]) => ce(e, t))
}), we = (e, t, n, r) => (n ??= t.map((e, t) => t), {
	typeId: s.Union,
	mode: C(e, f),
	typeIds: n,
	typeMap: n.reduce((e, t, n) => (e[t] = n, e), {}),
	children: t.map((e, t) => E(e, `_${t}`)),
	typeIdForValue: r,
	offsets: _
}), Te = (e) => ({
	typeId: s.FixedSizeBinary,
	stride: e
}), Ee = (e, t) => ({
	typeId: s.FixedSizeList,
	stride: t,
	children: [E(e)]
}), De = (e, t) => ({
	typeId: s.Map,
	keysSorted: e,
	children: [t],
	offsets: _
}), Oe = (e = u.MILLISECOND) => ({
	typeId: s.Duration,
	unit: C(e, u),
	values: v
}), ke = () => ({
	typeId: s.LargeBinary,
	offsets: v
}), Ae = () => ({
	typeId: s.LargeUtf8,
	offsets: v
}), je = (e) => ({
	typeId: s.LargeList,
	children: [E(e)],
	offsets: v
}), Me = (e, t) => ({
	typeId: s.RunEndEncoded,
	children: [S(E(e, "run_ends"), (e) => e.type.typeId === s.Int, () => "Run-ends must have an integer type."), E(t, "values")]
}), Ne = (e) => ({
	typeId: s.ListView,
	children: [E(e, "value")],
	offsets: _
}), Pe = (e) => ({
	typeId: s.LargeListView,
	children: [E(e, "value")],
	offsets: v
}), D = new y(2).buffer;
new v(D), new ee(D), new _(D), new h(D);
function O(e) {
	if (e > 2 ** 53 - 1 || e < -(2 ** 53 - 1)) throw Error(`BigInt exceeds integer number representation: ${e}`);
	return Number(e);
}
function k(e, t) {
	return Number(e / t) + Number(e % t) / Number(t);
}
var A = (e) => BigInt.asUintN(64, e);
function Fe(e, t) {
	return BigInt.asIntN(64, e[t]);
}
function Ie(e, t) {
	let n = t << 1, r;
	return BigInt.asIntN(64, e[n + 1]) < 0 ? (r = A(~e[n]) | A(~e[n + 1]) << 64n, r = -(r + 1n)) : r = e[n] | e[n + 1] << 64n, r;
}
function Le(e, t) {
	let n = t << 2, r;
	return BigInt.asIntN(64, e[n + 3]) < 0 ? (r = A(~e[n]) | A(~e[n + 1]) << 64n | A(~e[n + 2]) << 128n | A(~e[n + 3]) << 192n, r = -(r + 1n)) : r = e[n] | e[n + 1] << 64n | e[n + 2] << 128n | e[n + 3] << 192n, r;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/util/strings.js
var Re = new TextDecoder("utf-8");
new TextEncoder();
function j(e) {
	return Re.decode(e);
}
function M(e, t) {
	return !!(e[t >> 3] & 1 << t % 8);
}
function N(e, t) {
	let n = t + z(e, t), r = n - z(e, n), i = R(e, r);
	return (t, a, o = null) => {
		if (t < i) {
			let i = R(e, r + t);
			if (i) return a(e, n + i);
		}
		return o;
	};
}
function P(e, t) {
	return t;
}
function F(e, t) {
	return !!I(e, t);
}
function I(e, t) {
	return L(e, t) << 24 >> 24;
}
function L(e, t) {
	return e[t];
}
function R(e, t) {
	return ze(e, t) << 16 >> 16;
}
function ze(e, t) {
	return e[t] | e[t + 1] << 8;
}
function z(e, t) {
	return e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24;
}
function Be(e, t) {
	return z(e, t) >>> 0;
}
function B(e, t) {
	return O(BigInt.asIntN(64, BigInt(Be(e, t)) + (BigInt(Be(e, t + 4)) << 32n)));
}
function V(e, t) {
	let n = t + z(e, t), r = z(e, n);
	return n += 4, j(e.subarray(n, n + r));
}
function H(e, t, n, r) {
	if (!t) return [];
	let i = t + z(e, t);
	return Array.from({ length: z(e, i) }, (t, a) => r(e, i + 4 + a * n));
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/util/struct.js
var U = Symbol("rowIndex");
function W(e, t) {
	class n {
		constructor(e) {
			this[U] = e;
		}
		toJSON() {
			return He(e, t, this[U]);
		}
	}
	let r = n.prototype;
	for (let n = 0; n < e.length; ++n) {
		if (Object.hasOwn(r, e[n])) continue;
		let i = t[n];
		Object.defineProperty(r, e[n], {
			get() {
				return i.at(this[U]);
			},
			enumerable: !0
		});
	}
	return (e) => new n(e);
}
function Ve(e, t) {
	return (n) => He(e, t, n);
}
function He(e, t, n) {
	let r = {};
	for (let i = 0; i < e.length; ++i) r[e[i]] = t[i].at(n);
	return r;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/batch.js
function Ue(e) {
	return e instanceof K;
}
var G = class {
	static ArrayType = null;
	constructor({ length: e, nullCount: t, type: n, validity: r, values: i, offsets: a, sizes: o, children: s }) {
		this.length = e, this.nullCount = t, this.type = n, this.validity = r, this.values = i, this.offsets = a, this.sizes = o, this.children = s, (!t || !this.validity) && (this.at = (e) => this.value(e));
	}
	get [Symbol.toStringTag]() {
		return "Batch";
	}
	at(e) {
		return this.isValid(e) ? this.value(e) : null;
	}
	isValid(e) {
		return M(this.validity, e);
	}
	value(e) {
		return this.values[e];
	}
	slice(e, t) {
		let n = t - e, r = Array(n);
		for (let t = 0; t < n; ++t) r[t] = this.at(e + t);
		return r;
	}
	*[Symbol.iterator]() {
		for (let e = 0; e < this.length; ++e) yield this.at(e);
	}
}, K = class extends G {
	constructor(e) {
		super(e);
		let { length: t, values: n } = this;
		this.values = n.subarray(0, t);
	}
	slice(e, t) {
		return this.nullCount ? super.slice(e, t) : this.values.subarray(e, t);
	}
	[Symbol.iterator]() {
		return this.nullCount ? super[Symbol.iterator]() : this.values[Symbol.iterator]();
	}
}, q = class extends G {
	static ArrayType = y;
}, J = class extends G {
	static ArrayType = Array;
}, We = class extends J {
	value(e) {
		return null;
	}
}, Y = class extends q {
	value(e) {
		return O(this.values[e]);
	}
}, Ge = class extends q {
	value(e) {
		let t = this.values[e], n = (t & 31744) >> 10, r = (t & 1023) / 1024, i = (-1) ** ((t & 32768) >> 15);
		switch (n) {
			case 31: return i * (r ? NaN : 1 / 0);
			case 0: return i * (r ? 6103515625e-14 * r : 0);
		}
		return i * 2 ** (n - 15) * (1 + r);
	}
}, Ke = class extends J {
	value(e) {
		return M(this.values, e);
	}
}, qe = class extends q {
	constructor(e) {
		super(e);
		let { scale: t } = this.type;
		this.scale = 10 ** t;
	}
	value(e) {
		return this.values[e] / this.scale;
	}
}, Je = class extends G {
	constructor(e) {
		super(e);
		let { bitWidth: t, scale: n } = this.type;
		this.decimal = t === 64 ? Fe : t === 128 ? Ie : Le, this.scale = 10n ** BigInt(n);
	}
}, Ye = class extends Je {
	static ArrayType = y;
	value(e) {
		return k(this.decimal(this.values, e), this.scale);
	}
}, Xe = class extends Je {
	static ArrayType = Array;
	value(e) {
		return this.decimal(this.values, e);
	}
}, Ze = class extends J {
	constructor(e) {
		super(e), this.source = e;
	}
	value(e) {
		return new Date(this.source.value(e));
	}
}, Qe = class extends q {
	value(e) {
		return 864e5 * this.values[e];
	}
}, $e = Y, et = class extends Y {
	value(e) {
		return super.value(e) * 1e3;
	}
}, tt = Y, nt = class extends Y {
	value(e) {
		return k(this.values[e], 1000n);
	}
}, rt = class extends Y {
	value(e) {
		return k(this.values[e], 1000000n);
	}
}, it = class extends J {
	value(e) {
		return this.values.subarray(e << 1, e + 1 << 1);
	}
}, at = class extends J {
	value(e) {
		let t = this.values, n = e << 4;
		return Float64Array.of(z(t, n), z(t, n + 4), B(t, n + 8));
	}
}, ot = ({ values: e, offsets: t }, n) => e.subarray(t[n], t[n + 1]), st = ({ values: e, offsets: t }, n) => e.subarray(O(t[n]), O(t[n + 1])), ct = class extends J {
	value(e) {
		return ot(this, e);
	}
}, lt = class extends J {
	value(e) {
		return st(this, e);
	}
}, ut = class extends J {
	value(e) {
		return j(ot(this, e));
	}
}, dt = class extends J {
	value(e) {
		return j(st(this, e));
	}
}, ft = class extends J {
	value(e) {
		let t = this.offsets;
		return this.children[0].slice(t[e], t[e + 1]);
	}
}, pt = class extends J {
	value(e) {
		let t = this.offsets;
		return this.children[0].slice(O(t[e]), O(t[e + 1]));
	}
}, mt = class extends J {
	value(e) {
		let t = this.offsets[e], n = t + this.sizes[e];
		return this.children[0].slice(t, n);
	}
}, ht = class extends J {
	value(e) {
		let t = this.offsets[e], n = t + this.sizes[e];
		return this.children[0].slice(O(t), O(n));
	}
}, gt = class extends J {
	constructor(e) {
		super(e), this.stride = this.type.stride;
	}
}, _t = class extends gt {
	value(e) {
		let { stride: t, values: n } = this;
		return n.subarray(e * t, (e + 1) * t);
	}
}, vt = class extends gt {
	value(e) {
		let { children: t, stride: n } = this;
		return t[0].slice(e * n, (e + 1) * n);
	}
};
function yt({ children: e, offsets: t }, n) {
	let [r, i] = e[0].children, a = t[n], o = t[n + 1], s = [];
	for (let e = a; e < o; ++e) s.push([r.at(e), i.at(e)]);
	return s;
}
var bt = class extends J {
	value(e) {
		return yt(this, e);
	}
}, xt = class extends J {
	value(e) {
		return new Map(yt(this, e));
	}
}, St = class extends J {
	constructor({ typeIds: e, ...t }) {
		super(t), this.typeIds = e, this.typeMap = this.type.typeMap;
	}
	value(e, t = e) {
		let { typeIds: n, children: r, typeMap: i } = this;
		return r[i[n[e]]].at(t);
	}
}, Ct = class extends St {
	value(e) {
		return super.value(e, this.offsets[e]);
	}
}, wt = class extends J {
	constructor(e, t = Ve) {
		super(e), this.names = this.type.children.map((e) => e.name), this.factory = t(this.names, this.children);
	}
	value(e) {
		return this.factory(e);
	}
}, Tt = class extends wt {
	constructor(e) {
		super(e, W);
	}
}, Et = class extends J {
	value(e) {
		let [{ values: t }, n] = this.children;
		return n.at(x(t, e));
	}
}, Dt = class extends J {
	setDictionary(e) {
		return this.dictionary = e, this.cache = e.cache(), this;
	}
	value(e) {
		return this.cache[this.key(e)];
	}
	key(e) {
		return this.values[e];
	}
}, Ot = class extends J {
	constructor({ data: e, ...t }) {
		super(t), this.data = e;
	}
	view(e) {
		let { values: t, data: n } = this, r = e << 4, i = r + 4, a = t, o = z(a, r);
		return o > 12 && (i = z(a, r + 12), a = n[z(a, r + 8)]), a.subarray(i, i + o);
	}
}, kt = class extends Ot {
	value(e) {
		return this.view(e);
	}
}, At = class extends Ot {
	value(e) {
		return j(this.view(e));
	}
};
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/column.js
function jt(e) {
	let t = [];
	return {
		add(e) {
			return t.push(e), this;
		},
		clear: () => t = [],
		done: () => new X(t, e)
	};
}
var X = class {
	constructor(e, t = e[0]?.type) {
		this.type = t, this.length = e.reduce((e, t) => e + t.length, 0), this.nullCount = e.reduce((e, t) => e + t.nullCount, 0), this.data = e;
		let n = e.length, r = new Int32Array(n + 1);
		if (n === 1) {
			let [t] = e;
			r[1] = t.length, this.at = (e) => t.at(e);
		} else for (let t = 0, i = 0; t < n; ++t) r[t + 1] = i += e[t].length;
		this.offsets = r;
	}
	get [Symbol.toStringTag]() {
		return "Column";
	}
	[Symbol.iterator]() {
		let e = this.data;
		return e.length === 1 ? e[0][Symbol.iterator]() : Mt(e);
	}
	at(e) {
		let { data: t, offsets: n } = this, r = x(n, e) - 1;
		return t[r]?.at(e - n[r]);
	}
	get(e) {
		return this.at(e);
	}
	toArray() {
		let { length: e, nullCount: t, data: n } = this, r = !t && Ue(n[0]), i = n.length;
		if (r && i === 1) return n[0].values;
		let a = new (!i || t > 0 ? Array : n[0].constructor.ArrayType ?? n[0].values.constructor)(e);
		return r ? Nt(a, n) : Pt(a, n);
	}
	cache() {
		return this._cache ??= this.toArray();
	}
};
function* Mt(e) {
	for (let t = 0; t < e.length; ++t) {
		let n = e[t][Symbol.iterator]();
		for (let e = n.next(); !e.done; e = n.next()) yield e.value;
	}
}
function Nt(e, t) {
	for (let n = 0, r = 0; n < t.length; ++n) {
		let { values: i } = t[n];
		e.set(i, r), r += i.length;
	}
	return e;
}
function Pt(e, t) {
	let n = -1;
	for (let r = 0; r < t.length; ++r) {
		let i = t[r];
		for (let t = 0; t < i.length; ++t) e[++n] = i.at(t);
	}
	return e;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/table.js
var Ft = class e {
	constructor(e, t, n = !1) {
		let r = e.fields.map((e) => e.name);
		this.schema = e, this.names = r, this.children = t, this.factory = n ? W : Ve;
		let i = [];
		this.getFactory = (e) => i[e] ?? (i[e] = this.factory(r, t.map((t) => t.data[e])));
	}
	get [Symbol.toStringTag]() {
		return "Table";
	}
	get numCols() {
		return this.names.length;
	}
	get numRows() {
		return this.children[0]?.length ?? 0;
	}
	getChildAt(e) {
		return this.children[e];
	}
	getChild(e) {
		let t = this.names.findIndex((t) => t === e);
		return t > -1 ? this.children[t] : void 0;
	}
	selectAt(t, n = []) {
		let { children: r, factory: i, schema: a } = this, { fields: o } = a;
		return new e({
			...a,
			fields: t.map((e, t) => It(o[e], n[t]))
		}, t.map((e) => r[e]), i === W);
	}
	select(e, t) {
		let n = this.names, r = e.map((e) => n.indexOf(e));
		return this.selectAt(r, t);
	}
	toColumns() {
		let { children: e, names: t } = this, n = {};
		return t.forEach((t, r) => n[t] = e[r]?.toArray() ?? []), n;
	}
	toArray() {
		let { children: e, getFactory: t, numRows: n } = this, r = e[0]?.data ?? [], i = Array(n);
		for (let e = 0, n = -1; e < r.length; ++e) {
			let a = t(e);
			for (let t = 0; t < r[e].length; ++t) i[++n] = a(t);
		}
		return i;
	}
	*[Symbol.iterator]() {
		let { children: e, getFactory: t } = this, n = e[0]?.data ?? [];
		for (let e = 0; e < n.length; ++e) {
			let r = t(e);
			for (let t = 0; t < n[e].length; ++t) yield r(t);
		}
	}
	at(e) {
		let { children: t, getFactory: n, numRows: r } = this;
		if (e < 0 || e >= r) return null;
		let [{ offsets: i }] = t, a = x(i, e) - 1;
		return n(a)(e - i[a]);
	}
	get(e) {
		return this.at(e);
	}
};
function It(e, t) {
	return t != null && t !== e.name ? {
		...e,
		name: t
	} : e;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/batch-type.js
function Lt(e, t = {}) {
	let { typeId: n, bitWidth: r, mode: i, precision: a, unit: o } = e, { useBigInt: c, useBigIntTimestamp: f, useDate: p, useDecimalInt: m, useMap: h, useProxy: g } = t;
	switch (n) {
		case s.Null: return We;
		case s.Bool: return Ke;
		case s.Int:
		case s.Time:
		case s.Duration: return c || r < 64 ? K : Y;
		case s.Float: return a ? K : Ge;
		case s.Date: return Rt(o === l.DAY ? Qe : $e, p && Ze);
		case s.Timestamp: return f ? K : Rt(o === u.SECOND ? et : o === u.MILLISECOND ? tt : o === u.MICROSECOND ? nt : rt, p && Ze);
		case s.Decimal: return r === 32 ? m ? K : qe : m ? Xe : Ye;
		case s.Interval: return o === d.DAY_TIME ? it : o === d.YEAR_MONTH ? K : at;
		case s.FixedSizeBinary: return _t;
		case s.Utf8: return ut;
		case s.LargeUtf8: return dt;
		case s.Binary: return ct;
		case s.LargeBinary: return lt;
		case s.BinaryView: return kt;
		case s.Utf8View: return At;
		case s.List: return ft;
		case s.LargeList: return pt;
		case s.Map: return h ? xt : bt;
		case s.ListView: return mt;
		case s.LargeListView: return ht;
		case s.FixedSizeList: return vt;
		case s.Struct: return g ? Tt : wt;
		case s.RunEndEncoded: return Et;
		case s.Dictionary: return Dt;
		case s.Union: return i ? Ct : St;
	}
	throw Error(T(n));
}
function Rt(e, t) {
	return t ? class extends t {
		constructor(t) {
			super(new e(t));
		}
	} : e;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/compression.js
var zt = -1, Bt = 8;
function Vt(e) {
	return `Missing compression codec "${w(p, e)}" (id ${e})`;
}
var Ht = /* @__PURE__ */ new Map();
function Ut(e) {
	return e != null && Ht.get(e) || null;
}
function Wt(e, { offset: t, length: n }, r) {
	if (n === 0) return {
		bytes: /* @__PURE__ */ new Uint8Array(),
		offset: 0,
		length: 0
	};
	let i = B(e, t), a = e.subarray(t + Bt, t + n), o = i === zt ? a : r.decode(a, i);
	return {
		bytes: o,
		offset: 0,
		length: o.length
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/block.js
function Gt(e, t) {
	return {
		offset: B(e, t),
		metadataLength: z(e, t + 8),
		bodyLength: B(e, t + 16)
	};
}
function Kt(e, t) {
	return H(e, t, 24, Gt);
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/body-compression.js
function qt(e, t) {
	let n = N(e, t);
	return {
		codec: n(4, I, p.LZ4_FRAME),
		method: n(6, I, m.BUFFER)
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/record-batch.js
function Jt(e, t, n) {
	let r = N(e, t), i = n < a.V4 ? 8 : 0;
	return {
		length: r(4, B, 0),
		nodes: H(e, r(6, P), 16, (e, t) => ({
			length: B(e, t),
			nullCount: B(e, t + 8)
		})),
		regions: H(e, r(8, P), 16 + i, (e, t) => ({
			offset: B(e, t + i),
			length: B(e, t + i + 8)
		})),
		compression: r(10, qt),
		variadic: H(e, r(12, P), 8, B)
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/dictionary-batch.js
function Yt(e, t, n) {
	let r = N(e, t);
	return {
		id: r(4, B, 0),
		data: r(6, (e, t) => Jt(e, t, n)),
		isDelta: r(8, F, !1)
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/data-type.js
function Xt(e, t, n, r) {
	C(n, s, T);
	let i = N(e, t);
	switch (n) {
		case s.Binary: return he();
		case s.Utf8: return ge();
		case s.LargeBinary: return ke();
		case s.LargeUtf8: return Ae();
		case s.List: return Se(r[0]);
		case s.ListView: return Ne(r[0]);
		case s.LargeList: return je(r[0]);
		case s.LargeListView: return Pe(r[0]);
		case s.Struct: return Ce(r);
		case s.RunEndEncoded: return Me(r[0], r[1]);
		case s.Int: return fe(i(4, z, 0), i(6, F, !1));
		case s.Float: return me(i(4, R, c.HALF));
		case s.Decimal: return _e(i(4, z, 0), i(6, z, 0), i(8, z, 128));
		case s.Date: return ve(i(4, R, l.MILLISECOND));
		case s.Time: return ye(i(4, R, u.MILLISECOND));
		case s.Timestamp: return be(i(4, R, u.SECOND), i(6, V));
		case s.Interval: return xe(i(4, R, d.YEAR_MONTH));
		case s.Duration: return Oe(i(4, R, u.MILLISECOND));
		case s.FixedSizeBinary: return Te(i(4, z, 0));
		case s.FixedSizeList: return Ee(r[0], i(4, z, 0));
		case s.Map: return De(i(4, F, !1), r[0]);
		case s.Union: return we(i(4, R, f.Sparse), r, H(e, i(6, P), 4, z));
	}
	return { typeId: n };
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/metadata.js
function Z(e, t) {
	let n = H(e, t, 4, (e, t) => {
		let n = N(e, t);
		return [n(4, V), n(6, V)];
	});
	return n.length ? new Map(n) : null;
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/schema.js
function Zt(e, t, n) {
	let r = N(e, t);
	return {
		version: n,
		endianness: r(4, R, 0),
		fields: r(6, Qt, []),
		metadata: r(8, Z)
	};
}
function Qt(e, t) {
	return H(e, t, 4, $t);
}
function $t(e, t) {
	let n = N(e, t), r = n(8, L, s.NONE), i = n(10, P, 0), a = n(12, tn), o = Xt(e, i, r, n(14, en, []));
	return a && (a.dictionary = o, o = a), {
		name: n(4, V),
		type: o,
		nullable: n(6, F, !1),
		metadata: n(16, Z)
	};
}
function en(e, t) {
	return H(e, t, 4, $t);
}
function tn(e, t) {
	if (!t) return null;
	let n = N(e, t);
	return de(null, n(6, nn, pe()), n(8, F, !1), n(4, B, 0));
}
function nn(e, t) {
	return Xt(e, t, s.Int);
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/message.js
var rn = (e, t) => `Expected to read ${e} metadata bytes, but only read ${t}.`, an = (e, t) => `Expected to read ${e} bytes for message body, but only read ${t}.`, on = (e) => `Unsupported message type: ${e} (${w(o, e)})`;
function Q(e, t) {
	let n = z(e, t) || 0;
	if (t += 4, n === -1 && (n = z(e, t) || 0, t += 4), n === 0) return null;
	let r = e.subarray(t, t += n);
	if (r.byteLength < n) throw Error(rn(n, r.byteLength));
	let i = N(r, 0), s = i(4, R, a.V1), c = i(6, L, o.NONE), l = i(8, P, 0), u = i(10, B, 0), d;
	if (l) {
		let n = c === o.Schema ? Zt : c === o.DictionaryBatch ? Yt : c === o.RecordBatch ? Jt : null;
		if (!n) throw Error(on(c));
		if (d = n(r, l, s), u > 0) {
			let n = e.subarray(t, t += u);
			if (n.byteLength < u) throw Error(an(u, n.byteLength));
			d.body = n;
		} else c !== o.Schema && (d.body = /* @__PURE__ */ new Uint8Array());
	}
	return {
		version: s,
		type: c,
		index: t,
		content: d
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/decode-ipc.js
function sn(e) {
	let t = ae(e) ? new Uint8Array(e) : e;
	return oe(t) && cn(t) ? un(t) : ln(t);
}
function cn(e) {
	if (!e || e.length < 4) return !1;
	for (let t = 0; t < 6; ++t) if (i[t] !== e[t]) return !1;
	return !0;
}
function ln(e) {
	let t = [e].flat(), n, r = [], i = [], a = [];
	for (let e of t) {
		if (!oe(e)) throw Error("IPC data batch was not a Uint8Array.");
		let t = 0;
		for (;;) {
			let s = Q(e, t);
			if (s === null) break;
			if (t = s.index, s.content) switch (s.type) {
				case o.Schema:
					n ||= s.content;
					break;
				case o.RecordBatch:
					r.push(s.content), a.push(i.length);
					break;
				case o.DictionaryBatch: i.push(s.content);
			}
		}
	}
	return {
		schema: n,
		dictionaries: i,
		records: r,
		dictsBeforeRecord: a,
		metadata: null
	};
}
function un(e) {
	let t = e.byteLength - (i.length + 4), n = N(e, t - z(e, t)), r = n(4, R, a.V1), o = n(8, Kt, []), s = n(10, Kt, []), c = s.map((e) => o.filter((t) => t.offset < e.offset).length);
	return {
		schema: n(6, (e, t) => Zt(e, t, r)),
		dictionaries: o.map(({ offset: t }) => Q(e, t).content),
		records: s.map(({ offset: t }) => Q(e, t).content),
		dictsBeforeRecord: c,
		metadata: n(12, Z)
	};
}
//#endregion
//#region ../../node_modules/@uwdata/flechette/src/decode/table-from-ipc.js
function dn(e, t) {
	return fn(sn(e), t);
}
function fn(e, t = {}) {
	let { schema: n = { fields: [] }, dictionaries: r, records: i, dictsBeforeRecord: a } = e, { version: o, fields: c } = n, l = /* @__PURE__ */ new Map(), u = mn(t, o, l), d = /* @__PURE__ */ new Map();
	pn(n, (e) => {
		let t = e.type;
		t.typeId === s.Dictionary && d.set(t.id, t.dictionary);
	});
	let f = (e) => {
		let { id: t, data: n, isDelta: r, body: i } = e, a = d.get(t), o = $(a, u({
			...n,
			body: i
		})), s = l.get(t);
		if (s) r ? l.set(t, new X([...s.data, o], a)) : l.set(t, new X([o], a));
		else {
			if (r) throw Error("Delta update can not be first dictionary batch.");
			l.set(t, new X([o], a));
		}
	}, p = c.map((e) => jt(e.type)), m = 0;
	for (let e = 0; e < i.length; e++) {
		let t = a ? a[e] : r.length;
		for (; m < t;) f(r[m++]);
		let n = u(i[e]);
		c.forEach((e, t) => p[t].add($(e.type, n)));
	}
	for (; m < r.length;) f(r[m++]);
	return new Ft(n, p.map((e) => e.done()), t.useProxy);
}
function pn(e, t) {
	e.fields.forEach(function e(n) {
		t(n), n.type.dictionary?.children?.forEach(e), n.type.children?.forEach(e);
	});
}
function mn(e, t, n) {
	let r = {
		version: t,
		options: e,
		dictionary: (e) => n.get(e)
	};
	return (e) => {
		let { length: t, nodes: n, regions: i, compression: a, variadic: o, body: s } = e, c = -1, l = -1, u = -1;
		return {
			...r,
			length: t,
			node: () => n[++c],
			buffer: (e) => {
				let { bytes: t, length: n, offset: r } = hn(s, i[++l], a);
				return e ? new e(t.buffer, t.byteOffset + r, n / e.BYTES_PER_ELEMENT) : t.subarray(r, r + n);
			},
			variadic: () => o[++u],
			visit(e) {
				return e.map((e) => $(e.type, this));
			}
		};
	};
}
function hn(e, t, n) {
	if (!n) return {
		bytes: e,
		...t
	};
	if (n.method !== m.BUFFER) throw Error(`Unknown compression method (${n.method})`);
	{
		let r = n.codec, i = Ut(r);
		if (!i) throw Error(Vt(r));
		return Wt(e, t, i);
	}
}
function $(e, t) {
	let { typeId: n } = e, { options: r, node: i, buffer: o, variadic: c, version: l } = t, u = Lt(e, r), d = {
		...i(),
		type: e
	};
	if (n === s.Null) return new u({
		...d,
		nullCount: d.length
	});
	switch (n) {
		case s.Bool:
		case s.Int:
		case s.Time:
		case s.Duration:
		case s.Float:
		case s.Decimal:
		case s.Date:
		case s.Timestamp:
		case s.Interval:
		case s.FixedSizeBinary: return new u({
			...d,
			validity: o(),
			values: o(e.values)
		});
		case s.Utf8:
		case s.LargeUtf8:
		case s.Binary:
		case s.LargeBinary: return new u({
			...d,
			validity: o(),
			offsets: o(e.offsets),
			values: o()
		});
		case s.BinaryView:
		case s.Utf8View: return new u({
			...d,
			validity: o(),
			values: o(),
			data: Array.from({ length: c() }, () => o())
		});
		case s.List:
		case s.LargeList:
		case s.Map: return new u({
			...d,
			validity: o(),
			offsets: o(e.offsets),
			children: t.visit(e.children)
		});
		case s.ListView:
		case s.LargeListView: return new u({
			...d,
			validity: o(),
			offsets: o(e.offsets),
			sizes: o(e.offsets),
			children: t.visit(e.children)
		});
		case s.FixedSizeList:
		case s.Struct: return new u({
			...d,
			validity: o(),
			children: t.visit(e.children)
		});
		case s.RunEndEncoded: return new u({
			...d,
			children: t.visit(e.children)
		});
		case s.Dictionary: {
			let { id: n, indices: r } = e;
			return new u({
				...d,
				validity: o(),
				values: o(r.values)
			}).setDictionary(t.dictionary(n));
		}
		case s.Union: return l < a.V5 && o(), new u({
			...d,
			typeIds: o(ne),
			offsets: e.mode === f.Sparse ? null : o(e.offsets),
			children: t.visit(e.children)
		});
		default: throw Error(T(n));
	}
}
new Uint16Array(new Uint8Array([1, 0]).buffer)[0];
//#endregion
//#region ../core/src/data/formats/arrowRead.js
function gn(e) {
	return e instanceof Uint8Array && e.byteOffset % 8 != 0 && (e = new Uint8Array(e)), dn(e).toArray();
}
function _n(e) {
	let t = dn(e), n = t.numRows;
	return n ? t.names.includes("__proto__") ? r(t.toArray()) : t.children.some(({ type: e }) => bn(e)) ? xn(t) : {
		length: n,
		columns: Object.fromEntries(t.names.map((e, n) => [e, vn(t.getChildAt(n))]))
	} : {
		length: n,
		columns: {}
	};
}
function vn(t) {
	if (yn(t.type)) {
		let n = t;
		return e(n.length, {
			read: (e) => n.at(e),
			decodeAll: () => n.toArray()
		});
	}
	let r = t.toArray();
	return n(r), r;
}
function yn(e) {
	let t = e.typeId;
	return t === s.Utf8 || t === s.LargeUtf8 || t === s.Utf8View;
}
function bn(e) {
	return e.typeId === s.Dictionary && e.indices.bitWidth <= 32 && yn(e.dictionary);
}
function xn(e) {
	return e.children[0].data.map(({ length: n }, r) => ({
		length: n,
		columns: Object.fromEntries(e.names.map((i, a) => {
			let o = e.getChildAt(a), s = o.data[r];
			if (bn(o.type)) {
				let { dictionary: e, values: r, validity: a, nullCount: o } = s, c = Object.freeze(e.cache()), l = r.subarray(0, n);
				return [i, t(l, c, o ? a : void 0)];
			}
			return [i, vn(new X([s], o.type))];
		}))
	}));
}
//#endregion
export { gn as readArrow, _n as readArrowColumns };
