import { U as e, dt as t, gt as n, l as r, mt as i, n as a, t as o, ut as s } from "./ref-Ce54NrlX.js";
//#region index.js
function c() {
	let e = document.querySelector("meta[name='base_url']").getAttribute("content");
	return e || console.error("No <meta name=\"base_url\" ...> found!"), e;
}
function l(e) {
	return /^(?:[a-z]+:|\/)/i.test(e) ? e : c() + "/" + e;
}
async function u(e, t, n, i, a) {
	let o = l("example-specs/"), s = /* @__PURE__ */ new Set(), c = (e) => {
		s.add(e);
	};
	try {
		if (t.baseUrl = t.baseUrl || (n ? l(n) : o), i === "core") return await r(e, t, { onError: c });
		if (i === "app") {
			let { appStyles: n, embed: r } = await import("./appEmbedRuntime-DjFQcvHo.js");
			return await a(n), await r(e, t, {
				embedMode: "embedded",
				onError: c
			});
		}
		throw Error(`Unknown GenomeSpy embed runtime: ${i}`);
	} catch (t) {
		if (s.has(t)) return;
		let n = document.createElement("pre");
		n.textContent = String(t), e.appendChild(n);
	}
}
var d = "genome-spy-app-embed-styles";
function f(e) {
	if (!document.getElementById(d)) {
		let t = document.createElement("style");
		t.id = d, t.textContent = e, document.head.appendChild(t);
	}
}
var p = class extends s {
	static get styles() {
		return n`
            .embed-links {
                margin: 0.3em 0 0.6em;
                text-align: center;
                font-size: 80%;

                a {
                    color: var(--md-typeset-a-color);
                    text-decoration: none;
                }

                a:hover {
                    color: var(--md-accent-fg-color);
                }
            }

            .genome-spy-app {
                box-shadow: 0px 5px 20px rgba(0, 0, 0, 0.1);
                border-radius: 3px;
                overflow: hidden;
            }
        `;
	}
	static get properties() {
		return {
			height: { type: String },
			specHidden: { type: Boolean },
			baseUrl: {
				type: String,
				attribute: "base-url"
			},
			playgroundUrl: {
				type: String,
				attribute: "playground-url"
			},
			pythonUrl: {
				type: String,
				attribute: "python-url"
			},
			runtime: { type: String }
		};
	}
	constructor() {
		super(), this.height = 300, this.specHidden = !1, this.baseUrl = void 0, this.playgroundUrl = void 0, this.pythonUrl = void 0, this.runtime = "core", this.embedRef = o(), this.appStyles = "", this.embedResult = void 0, this.observer = void 0, this.disconnected = !1, this.#e = !1;
	}
	render() {
		let n = this.specHidden || this.#e, r = this.playgroundUrl || this.pythonUrl || n, o = this.specHidden ? "Show JSON specification" : "Hide JSON specification";
		return i`
            ${this.appStyles ? i`<style>
                          ${this.appStyles}
                      </style>` : t}
            <div
                class="embed-container"
                style=${e({ height: this.height === "auto" ? "auto" : this.height + "px" })}
                ${a(this.embedRef)}
            ></div>
            ${r ? i`
                          <div class="embed-links">
                              ${n ? i`
                                            <a
                                                href="#"
                                                @click=${(e) => {
			this.#e = !0, this.specHidden = !this.specHidden, e.preventDefault();
		}}
                                                >${o}</a
                                            >
                                        ` : t}
                              ${this.playgroundUrl && n ? i` - ` : t}
                              ${this.playgroundUrl ? i`
                                            <a href=${this.playgroundUrl}
                                                >Edit this example in
                                                Playground</a
                                            >
                                        ` : t}
                              ${this.pythonUrl && (n || this.playgroundUrl) ? i` - ` : t}
                              ${this.pythonUrl ? i`
                                            <a href=${this.pythonUrl}
                                                >View Python example</a
                                            >
                                        ` : t}
                          </div>
                      ` : t}

            <div
                class="embed-spec"
                style=${e({ display: this.specHidden ? "none" : "block" })}
            >
                <slot></slot>
            </div>
        `;
	}
	#e;
	firstUpdated() {
		let e = this.shadowRoot.querySelector("slot").assignedNodes().filter((e) => e instanceof HTMLElement)[0]?.textContent;
		e && (this.observer = new IntersectionObserver((t) => {
			t.forEach((t) => {
				if (t.isIntersecting) {
					let n = t.target;
					this.embedToDoc(n, JSON.parse(e)), this.observer.unobserve(n);
				}
			});
		}), setTimeout(() => {
			this.disconnected || this.observer.observe(this.embedRef.value);
		}, 80));
	}
	async embedToDoc(e, t) {
		let n = await u(e, t, this.baseUrl, this.runtime, (e) => this.#t(e));
		n && (this.disconnected ? n.finalize() : this.embedResult = n);
	}
	async #t(e) {
		f(e), this.appStyles = e, this.requestUpdate(), await this.updateComplete;
	}
	disconnectedCallback() {
		this.disconnected = !0, this.observer?.disconnect(), this.embedResult?.finalize(), this.embedResult = void 0, super.disconnectedCallback();
	}
};
customElements.define("genome-spy-doc-embed", p);
//#endregion
export { p as GenomeSpyDocEmbed };
