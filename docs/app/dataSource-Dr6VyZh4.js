//#region ../core/src/data/sources/dataSource.js
var e = class {
	acceptColumnBlock;
	requestedFields;
	#e;
	#t = [];
	#n;
	#r = !1;
	#i = !1;
	#a = [];
	completed = !1;
	resultError;
	view;
	origin;
	constructor(e) {
		this.view = e;
	}
	connectPublication(e, { acceptColumns: t = !0 } = {}) {
		if (this.#e || this.disposed) throw Error("Expected an unbound data source.");
		return this.#e = e, this.acceptColumnBlock = t ? (e, t) => this.#t.push({
			file: e,
			block: t
		}) : void 0, () => {
			this.#e === e && this.#o();
		};
	}
	#o() {
		this.#e = void 0, this.acceptColumnBlock = void 0, this.#t = [], this.#n = void 0;
	}
	get disposed() {
		return this.#i;
	}
	initialize() {}
	initializeOnce() {
		this.#r ||= (this.initialize(), !0);
	}
	registerDisposer(e) {
		this.#i ? e() : this.#a.push(e);
	}
	dispose() {
		if (!this.#i) {
			this.#i = !0;
			for (let e of this.#a) e();
			this.#a.length = 0, this.#o();
		}
	}
	beginBatch(e) {
		this.#e && (this.#n = [], this.#t.push({
			file: e,
			chunks: [this.#n]
		}));
	}
	appendRow(e) {
		this.#e && this.#n.push(e);
	}
	publishFileRows(e, t) {
		this.#e && this.#t.push({
			file: e,
			chunks: t
		});
	}
	get publicationCoverage() {}
	get identifier() {}
	get shareKey() {
		return this.identifier;
	}
	get isRemoteLazy() {
		return !1;
	}
	setLoadingStatus(e, t, n, r) {
		this.view.context.dataFlow.loadingStatusRegistry.setSource(this, e, t, n, r);
	}
	get paramRuntime() {
		return this.view.paramRuntime;
	}
	get label() {
		return `(${this.constructor.name})`;
	}
	get domainSensitiveScaleChannels() {
		return [];
	}
	isDataReady() {
		return this.completed && !this.disposed;
	}
	async load() {}
	get supportsDictionaryEncoding() {
		return !1;
	}
	complete(e = !0, t, n = this.supportsDictionaryEncoding) {
		if (this.completed = !0, this.resultError = t, !this.#e) return;
		let r = this.#t;
		this.#t = [], this.#n = void 0;
		let i = this.publicationCoverage;
		if (i === null) return;
		let a = e ? {
			status: "ready",
			files: r,
			loadedDomain: i?.slice(),
			...n && { encodeCategories: n }
		} : {
			status: "failed",
			error: t ?? /* @__PURE__ */ Error("Data source \"" + this.label + "\" failed.")
		}, o = this.#e, s = this.view?.paramRuntime;
		s ? s.runInTransaction(() => o(a)) : o(a);
	}
	reset() {
		this.completed = !1, this.resultError = void 0, this.#t = [], this.#n = void 0, this.#e?.({ status: "pending" });
	}
	activate() {}
	get replaysSynchronously() {
		return "loadSynchronously" in this;
	}
};
//#endregion
export { e as t };
