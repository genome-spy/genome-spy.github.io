import{a as e,c as t,r as n,t as r}from"./lit-Dxc_Clhk.js";function i(e){let t=Object.entries(e);return t.length?t.map(([e,t])=>e+`: `+t).join(`, `):`-`}function a(e){return e.disposed?`disposed`:e.initialized?e.completed?`done`:`active`:`new`}function o(e){return e===void 0?`-`:typeof e==`string`?e:JSON.stringify(e)}var s=t`
    :host {
        display: block;
        height: 100%;
        min-height: 0;
        color: #d8dee9;
        background: #20242b;
        font:
            12px/1.45 ui-monospace,
            SFMono-Regular,
            Menlo,
            Consolas,
            "Liberation Mono",
            monospace;
    }

    .shell {
        display: grid;
        grid-template-rows: auto 1fr;
        height: 100%;
        min-height: 0;
    }

    .toolbar {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 0.65rem;
        border-bottom: 1px solid #3a404a;
        background: #292e36;
    }

    .toolbar-title {
        white-space: nowrap;
    }

    .panel-tabs {
        display: flex;
        gap: 0.2rem;
    }

    button,
    label {
        font: inherit;
    }

    button {
        color: #d8dee9;
        background: #353b45;
        border: 1px solid #4a5260;
        border-radius: 4px;
        padding: 0.2rem 0.45rem;
        cursor: pointer;
    }

    button:hover {
        background: #414856;
    }

    .panel-tab {
        color: #b8c0cc;
        background: transparent;
        border-color: transparent;
    }

    .panel-tab.selected {
        color: #f4f7fb;
        background: #174f78;
        border-color: #2d6e9e;
    }

    .close-button {
        margin-left: auto;
    }

    .main {
        display: grid;
        grid-template-columns: minmax(15rem, 38%) minmax(0, 1fr);
        height: 100%;
        min-height: 0;
    }

    .single-panel {
        display: block;
        box-sizing: border-box;
        height: 100%;
        min-height: 0;
        overflow: auto;
        padding: 0.75rem;
    }

    .tree,
    .details {
        min-height: 0;
        overflow: auto;
    }

    .tree {
        border-right: 1px solid #3a404a;
        padding: 0.4rem 0;
    }

    .tree-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.2rem 0.65rem 0.45rem;
        border-bottom: 1px solid #303743;
        margin-bottom: 0.3rem;
        color: #b8c0cc;
    }

    .details {
        padding: 0.75rem;
    }

    .empty {
        color: #9aa6b2;
        padding: 0.75rem;
    }

    .section-note {
        margin: -0.35rem 0 0.6rem;
        color: #9aa6b2;
    }

    .debug-errors {
        margin: 0 0 0.75rem;
        padding: 0.5rem 0.65rem;
        border: 1px solid #8f6a2f;
        border-radius: 4px;
        background: #34291c;
        color: #ffcf8a;
    }

    .debug-errors ul {
        margin: 0.35rem 0 0;
        padding-left: 1rem;
    }

    .node {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 0.45rem;
        width: 100%;
        min-width: 0;
        padding: 0.12rem 0.65rem;
        border: 0;
        border-radius: 0;
        background: transparent;
        color: inherit;
        text-align: left;
    }

    .node:hover {
        background: #303743;
    }

    .node.selected {
        background: #174f78;
    }

    .node.warning {
        color: #ffcf8a;
    }

    .node-main {
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }

    .node-meta {
        color: #9aa6b2;
        white-space: nowrap;
    }

    .badge {
        display: inline-block;
        margin-left: 0.35rem;
        padding: 0 0.25rem;
        border: 1px solid #596273;
        border-radius: 3px;
        color: #b8c0cc;
    }

    h2 {
        margin: 0 0 0.6rem;
        font-size: 0.9rem;
        line-height: 1.2;
    }

    h3 {
        margin: 0 0 0.6rem;
        font-size: 1rem;
        line-height: 1.2;
    }

    h3 {
        margin-top: 1rem;
        font-size: 0.8rem;
        color: #9aa6b2;
        text-transform: uppercase;
    }

    dl {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr);
        gap: 0.25rem 0.75rem;
        margin: 0;
    }

    dt {
        color: #9aa6b2;
    }

    dd {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    pre {
        margin: 0;
        padding: 0.6rem;
        overflow: auto;
        border: 1px solid #3a404a;
        border-radius: 4px;
        background: #171a20;
        color: #d8dee9;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 0.75rem;
    }

    th,
    td {
        padding: 0.25rem 0.35rem;
        border-bottom: 1px solid #303743;
        text-align: left;
        vertical-align: top;
    }

    th {
        color: #9aa6b2;
        font-weight: 600;
    }

    .linked {
        color: #8cc7ff;
        cursor: pointer;
    }

    .member-list {
        margin: 0;
        padding-left: 1rem;
    }

    .member-list li {
        margin: 0 0 0.15rem;
    }

    .link-button,
    .inline-action {
        padding: 0;
        border: 0;
        background: transparent;
        color: #8cc7ff;
    }

    .link-button {
        text-align: left;
    }

    .current-member {
        color: #d8dee9;
    }

    .current-member::after {
        color: #9aa6b2;
        content: " current";
    }

    .inline-action {
        margin-top: 0.25rem;
    }

    .link-button:hover,
    .inline-action:hover {
        background: transparent;
        text-decoration: underline;
    }

    .muted {
        color: #9aa6b2;
    }

    .flow-first {
        max-height: 22rem;
    }
`,c=class extends r{static properties={snapshot:{attribute:!1},selectedFlowNodeId:{attribute:!1}};static styles=s;constructor(){super(),this.snapshot={dataflow:{sourceIds:[],nodes:[],collectorCount:0}},this.selectedFlowNodeId=void 0}render(){if(this.snapshot.dataflow.sourceIds.length===0)return n`
                <div class="single-panel">
                    <p class="empty">No dataflow has been built yet.</p>
                </div>
            `;let e=this.selectedFlowNodeId?this.#r(this.selectedFlowNodeId):this.#r(this.snapshot.dataflow.sourceIds[0]);return n`
            <div class="main">
                <div class="tree">
                    <p class="empty">
                        ${this.snapshot.dataflow.sourceIds.length} sources,
                        ${this.snapshot.dataflow.collectorCount} collectors
                    </p>
                    ${this.snapshot.dataflow.sourceIds.map(e=>this.#e(this.#r(e),0))}
                </div>
                <div class="details">
                    ${this.#t(e)}
                </div>
            </div>
        `}#e(t,r){let i=t.id===this.selectedFlowNodeId,a;return t.disposed?a=`disposed`:t.initialized?t.completed||(a=`incomplete`):a=`new`,n`
            <button
                class=${[`node`,i?`selected`:``,a?`warning`:``].join(` `)}
                style=${`padding-left: ${.65+r*1.1}rem`}
                @click=${()=>this.#i(t.id)}
                @mouseenter=${()=>this.#o(t.viewId)}
                @mouseleave=${()=>this.#o(void 0)}
            >
                <span class="node-main">
                    ${t.childIds.length>0?`v`:`-`} ${t.label}
                    ${a?n`<span class="badge">${a}</span>`:e}
                </span>
                <span class="node-meta">out ${t.count}</span>
            </button>
            ${t.childIds.map(e=>this.#e(this.#r(e),r+1))}
        `}#t(e){return n`
            <h2>${e.label}</h2>
            <dl>
                <dt>id</dt>
                <dd>${e.id}</dd>
                <dt>out count</dt>
                <dd>${e.count}</dd>
                <dt>children</dt>
                <dd>${e.childIds.length}</dd>
                <dt>completed</dt>
                <dd>${String(e.completed)}</dd>
                <dt>initialized</dt>
                <dd>${String(e.initialized)}</dd>
                <dt>disposed</dt>
                <dd>${String(e.disposed)}</dd>
                <dt>view</dt>
                <dd>
                    ${e.viewId?n`<span
                                  class="linked"
                                  @click=${()=>this.#a(e.viewId)}
                                  >${e.viewPath}</span
                              >`:`-`}
                </dd>
                <dt>domain-sensitive scales</dt>
                <dd>
                    ${e.domainSensitiveScaleChannels.length?e.domainSensitiveScaleChannels.join(`, `):`-`}
                </dd>
            </dl>

            <h3>Params</h3>
            ${e.params?n`<pre>${o(e.params)}</pre>`:n`<p class="empty">No flow node parameters.</p>`}
            ${this.#n(e.fields)}

            <h3>First Datum</h3>
            ${e.first?n`<pre class="flow-first">
${o(e.first)}</pre>`:n`<p class="empty">
                          ${e.count>0?`No datum preview is available.`:`No data was propagated.`}
                      </p>`}
        `}#n(t){if(!t)return e;let{available:r,loaded:i,complete:a,requested:o}=t,s=[[`Schema`,a?`Complete`:`Partial`],[`Available`,r.join(`, `)||(a?`None`:`Unknown`)],[`Loaded`,i.join(`, `)||`None`]];return o!==void 0&&s.push([`Requested`,o===null?`Whole row`:o.map(l).join(`, `)||`None`]),n`
            <h3>Fields</h3>
            <dl>
                ${s.map(([e,t])=>n`<dt>${e}</dt>
                            <dd>${t}</dd>`)}
            </dl>
        `}#r(e){let t=this.snapshot.dataflow.nodes.find(t=>t.id===e);if(!t)throw Error(`Unknown inspector flow node: `+e);return t}#i(e){this.selectedFlowNodeId=e,this.dispatchEvent(new CustomEvent(`select-flow-node`,{detail:{flowNodeId:e},bubbles:!0,composed:!0}))}#a(e){this.dispatchEvent(new CustomEvent(`select-view`,{detail:{viewId:e},bubbles:!0,composed:!0}))}#o(e){this.dispatchEvent(new CustomEvent(`highlight-view`,{detail:{viewId:e},bubbles:!0,composed:!0}))}};function l(e){return e.map((e,t)=>/^[A-Za-z_$][\w$]*$/.test(e)?(t?`.`:``)+e:`[`+JSON.stringify(e)+`]`).join(``)}customElements.define(`gs-inspector-dataflow-panel`,c);var u=class extends r{static properties={snapshot:{attribute:!1}};static styles=s;constructor(){super(),this.snapshot={params:{scopes:[]}}}render(){let e=this.snapshot.params.scopes.filter(e=>e.params.length>0);return e.length===0?n`
                <div class="single-panel">
                    <p class="empty">No params.</p>
                </div>
            `:n`
            <div class="single-panel">
                <h2>Params</h2>
                ${e.map(e=>n`
                        <h3>
                            <span
                                class="linked"
                                @click=${()=>this.#e(e.viewId)}
                                >${e.viewPath}</span
                            >
                            <span class="muted">${e.scopeId}</span>
                        </h3>
                        ${d(e.params)}
                    `)}
            </div>
        `}#e(e){this.dispatchEvent(new CustomEvent(`select-view`,{detail:{viewId:e},bubbles:!0,composed:!0}))}};function d(e){return n`
        <table>
            <thead>
                <tr>
                    <th>name</th>
                    <th>kind</th>
                    <th>writable</th>
                    <th>value</th>
                    <th>config</th>
                </tr>
            </thead>
            <tbody>
                ${e.map(e=>n`
                        <tr>
                            <td>${e.name}</td>
                            <td>${e.kind}</td>
                            <td>${String(e.writable)}</td>
                            <td>${o(e.value)}</td>
                            <td>
                                ${e.config?o(e.config):`-`}
                            </td>
                        </tr>
                    `)}
            </tbody>
        </table>
    `}customElements.define(`gs-inspector-params-panel`,u);var f=class extends r{static properties={session:{attribute:!1},snapshot:{state:!0},selectedViewId:{state:!0},selectedFlowNodeId:{state:!0},activePanel:{state:!0},expandedResolutionMemberIds:{state:!0}};static styles=s;constructor(){super(),this.session=void 0,this.snapshot={rootId:void 0,nodes:[],resolutions:{scales:[],axes:[],legends:[]},dataflow:{sourceIds:[],nodes:[],collectorCount:0},params:{scopes:[]},marks:{marks:[]}},this.selectedViewId=void 0,this.selectedFlowNodeId=void 0,this.activePanel=`elements`,this.expandedResolutionMemberIds=new Set}connectedCallback(){super.connectedCallback(),this.#i()}disconnectedCallback(){this.#a(),super.disconnectedCallback()}updated(e){e.has(`session`)&&(this.#a(),this.#i()),(e.has(`selectedViewId`)||e.has(`activePanel`))&&this.#o()}#e=void 0;#t=e=>{this.selectedViewId=e.detail.viewId,this.activePanel=`elements`};#n=e=>{this.selectedFlowNodeId=e.detail.flowNodeId};#r=e=>{this.session?.highlightView(e.detail.viewId)};#i(){if(!this.session||this.#e)return;let e=()=>{this.snapshot=this.session.snapshot,this.selectedViewId&&!this.snapshot.nodes.some(e=>e.id===this.selectedViewId)?this.selectedViewId=this.snapshot.rootId:this.selectedViewId??=this.snapshot.rootId,this.selectedFlowNodeId&&!this.snapshot.dataflow.nodes.some(e=>e.id===this.selectedFlowNodeId)?this.selectedFlowNodeId=this.snapshot.dataflow.sourceIds[0]:this.selectedFlowNodeId??=this.snapshot.dataflow.sourceIds[0]};this.session.addEventListener(`snapshot`,e),this.#e=()=>{this.session?.removeEventListener(`snapshot`,e),this.#e=void 0},e()}#a(){this.#e?.()}#o(){(this.activePanel===`elements`||this.activePanel===`resolutions`)&&this.renderRoot.querySelector(`.node.selected[data-view-id="${this.selectedViewId}"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`})}render(){let e=this.#O(),t=this.#k();return n`
            <div class="shell">
                <div class="toolbar">
                    <strong class="toolbar-title">Inspector</strong>
                    <span class="panel-tabs">
                        ${this.#c(`elements`,`Views`)}
                        ${this.#c(`resolutions`,`Resolutions`)}
                        ${this.#c(`dataflow`,`Dataflow`)}
                        ${this.#c(`params`,`Params`)}
                    </span>
                    <button @click=${()=>this.#D()}>Refresh</button>
                    <button
                        class="close-button"
                        title="Close inspector"
                        aria-label="Close inspector"
                        @click=${()=>this.#s()}
                    >
                        x
                    </button>
                </div>
                ${this.#l(e,t)}
            </div>
        `}#s(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}#c(e,t){return n`
            <button
                class=${this.activePanel===e?`panel-tab selected`:`panel-tab`}
                @click=${()=>{this.activePanel=e}}
            >
                ${t}
            </button>
        `}#l(e,t){return this.activePanel===`dataflow`?n`
                <gs-inspector-dataflow-panel
                    .snapshot=${this.snapshot}
                    .selectedFlowNodeId=${this.selectedFlowNodeId}
                    @select-flow-node=${this.#n}
                    @select-view=${this.#t}
                    @highlight-view=${this.#r}
                ></gs-inspector-dataflow-panel>
            `:this.activePanel===`params`?n`
                <gs-inspector-params-panel
                    .snapshot=${this.snapshot}
                    @select-view=${this.#t}
                ></gs-inspector-params-panel>
            `:this.activePanel===`resolutions`?n`
                <div class="main">
                    ${this.#u(e)}
                    <div class="details">${this.#g()}</div>
                </div>
            `:n`
            <div class="main">
                ${this.#u(e)}
                <div class="details">
                    ${t?this.#f(t):n`<div class="empty">No view selected.</div>`}
                </div>
            </div>
        `}#u(e){return n`
            <div class="tree">
                <div class="tree-controls">
                    <label>
                        <input
                            type="checkbox"
                            .checked=${this.session?.includeChrome??!1}
                            @change=${e=>{let t=e.target;this.session?.setIncludeChrome(t.checked)}}
                        />
                        Show view chrome
                    </label>
                </div>
                ${e?this.#d(e,0):n`<div class="empty">
                              Launch the app to inspect the hierarchy.
                          </div>`}
            </div>
        `}#d(t,r){let i=t.id===this.selectedViewId;return n`
            <button
                class=${i?`node selected`:`node`}
                data-view-id=${t.id}
                style=${`padding-left: ${.65+r*1.1}rem`}
                @click=${()=>{this.selectedViewId=t.id}}
                @mouseenter=${()=>this.session?.highlightView(t.id)}
                @mouseleave=${()=>this.session?.highlightView(void 0)}
            >
                <span class="node-main">
                    ${t.childIds.length>0?`v`:`-`} ${t.name}
                    ${t.chrome?n`<span class="badge">chrome</span>`:e}
                    ${t.visible?e:n`<span class="badge">hidden</span>`}
                </span>
                <span class="node-meta"> ${t.markType??t.type} </span>
            </button>
            ${t.childIds.map(e=>this.#d(this.#A(e),r+1))}
        `}#f(e){return n`
            <h2>${e.path}</h2>
            ${this.#p(e)}
            <dl>
                <dt>id</dt>
                <dd>${e.id}</dd>
                <dt>class</dt>
                <dd>${e.className}</dd>
                <dt>type</dt>
                <dd>${e.type}</dd>
                <dt>mark</dt>
                <dd>${e.markType??`-`}</dd>
                <dt>selector</dt>
                <dd>${e.selector?JSON.stringify(e.selector):`-`}</dd>
                <dt>visible</dt>
                <dd>${String(e.visible)}</dd>
                <dt>configured visible</dt>
                <dd>${String(e.configuredVisible)}</dd>
                <dt>data init</dt>
                <dd>${e.dataInitializationState}</dd>
                <dt>bounds</dt>
                <dd>${e.bounds?JSON.stringify(e.bounds):`-`}</dd>
            </dl>

            <h3>Encodings</h3>
            <p class="section-note">
                Channels defined on this view and the resolution ids they use.
            </p>
            ${this.#h(e)}

            <h3>Resolutions</h3>
            <p class="section-note">
                Direct scale, axis, and legend resolution ids registered on this
                view.
            </p>
            <dl>
                <dt>scale</dt>
                <dd>${i(e.scaleResolutionIds)}</dd>
                <dt>axis</dt>
                <dd>${i(e.axisResolutionIds)}</dd>
                <dt>legend</dt>
                <dd>${i(e.legendResolutionIds)}</dd>
            </dl>

            <h3>Dataflow</h3>
            <p class="section-note">
                Flow nodes owned by this view. Use the Dataflow button to jump
                to the full flow tree.
            </p>
            ${this.#m(e)}

            <h3>Params</h3>
            <p class="section-note">Params declared in this view scope.</p>
            ${this.#T(e)}

            <h3>Mark</h3>
            <p class="section-note">
                Runtime mark state for unit views, including data and vertex
                counts.
            </p>
            ${this.#E(e)}

            <h3>Related Resolutions</h3>
            <p class="section-note">
                Resolutions that this view uses directly or participates in as a
                member. The Resolutions tab shows the global list.
            </p>
            ${this.#_(e)}

            <h3>Spec</h3>
            <p class="section-note">
                Authored or generated view spec snapshot for this runtime view.
            </p>
            <pre>${JSON.stringify(e.spec,null,2)}</pre>
        `}#p(t){return!t.debugErrors||t.debugErrors.length===0?e:n`
            <div class="debug-errors">
                <strong>Incomplete debug snapshot</strong>
                <ul>
                    ${t.debugErrors.map(e=>n`
                            <li>${e.field}: ${e.message}</li>
                        `)}
                </ul>
            </div>
        `}#m(e){let t=this.#N(e.id);return t.length===0?n`<p class="empty">No linked dataflow nodes.</p>`:n`
            <table>
                <thead>
                    <tr>
                        <th>node</th>
                        <th>out</th>
                        <th>state</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${t.map(e=>n`
                            <tr>
                                <td>${e.label}</td>
                                <td>${e.count}</td>
                                <td>${a(e)}</td>
                                <td>
                                    <button
                                        @click=${()=>this.#P(e.id)}
                                    >
                                        Dataflow
                                    </button>
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>
        `}#h(e){let t=Object.values(e.encodings);return t.length===0?n`<p class="empty">No encodings.</p>`:n`
            <table>
                <thead>
                    <tr>
                        <th>channel</th>
                        <th>field / expr / value</th>
                        <th>type</th>
                        <th>scale</th>
                        <th>axis</th>
                        <th>legend</th>
                    </tr>
                </thead>
                <tbody>
                    ${t.map(e=>n`
                            <tr>
                                <td>${e.channel}</td>
                                <td>
                                    ${e.field??e.expr??o(e.value)}
                                </td>
                                <td>${e.type??`-`}</td>
                                <td>${e.scaleResolutionId??`-`}</td>
                                <td>${e.axisResolutionId??`-`}</td>
                                <td>${e.legendResolutionId??`-`}</td>
                            </tr>
                        `)}
                </tbody>
            </table>
        `}#g(){let{scales:e,axes:t,legends:r}=this.snapshot.resolutions;return n`
            <h3>Scales</h3>
            ${this.#v(e)}
            <h3>Axes</h3>
            ${this.#y(t)}
            <h3>Legends</h3>
            ${this.#b(r)}
        `}#_(e){let{scales:t,axes:r,legends:i}=this.snapshot.resolutions,a=new Set(Object.values(e.scaleResolutionIds)),o=new Set(Object.values(e.axisResolutionIds)),s=new Set(Object.values(e.legendResolutionIds)),c=t.filter(t=>a.has(t.id)||t.members.some(t=>t.viewId===e.id)),l=r.filter(t=>o.has(t.id)||t.members.some(t=>t.viewId===e.id)),u=i.filter(t=>s.has(t.id)||t.members.some(t=>t.viewId===e.id));return c.length===0&&l.length===0&&u.length===0?n`<p class="empty">No related resolutions.</p>`:n`
            <h4>Scales</h4>
            ${this.#v(c)}
            <h4>Axes</h4>
            ${this.#y(l)}
            <h4>Legends</h4>
            ${this.#b(u)}
        `}#v(e){return e.length===0?n`<p class="empty">No scale resolutions.</p>`:n`
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>channel</th>
                        <th>name</th>
                        <th>type</th>
                        <th>domain</th>
                        <th>owner</th>
                        <th>members</th>
                    </tr>
                </thead>
                <tbody>
                    ${e.map(e=>n`
                            <tr>
                                <td>${e.id}</td>
                                <td>${e.channel}</td>
                                <td>${e.name??`-`}</td>
                                <td>
                                    ${e.resolvedScaleType??e.type}
                                </td>
                                <td>
                                    ${o(e.complexDomain??e.domain)}
                                </td>
                                <td>
                                    ${this.#S(e.hostViewId,e.hostViewPath,`Jump to owner view`)}
                                </td>
                                <td>
                                    ${this.#x(e.id,e.members)}
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>
        `}#y(e){return e.length===0?n`<p class="empty">No axis resolutions.</p>`:n`
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>channel</th>
                        <th>title</th>
                        <th>scale</th>
                        <th>owner</th>
                        <th>members</th>
                    </tr>
                </thead>
                <tbody>
                    ${e.map(e=>n`
                            <tr>
                                <td>${e.id}</td>
                                <td>${e.channel}</td>
                                <td>${e.title??`-`}</td>
                                <td>${e.scaleResolutionId??`-`}</td>
                                <td>
                                    ${this.#S(e.hostViewId,e.hostViewPath,`Jump to owner view`)}
                                </td>
                                <td>
                                    ${this.#x(e.id,e.members)}
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>
        `}#b(e){return e.length===0?n`<p class="empty">No legend resolutions.</p>`:n`
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>channel</th>
                        <th>definitions</th>
                        <th>owner</th>
                        <th>members</th>
                    </tr>
                </thead>
                <tbody>
                    ${e.map(e=>n`
                            <tr>
                                <td>${e.id}</td>
                                <td>${e.channel}</td>
                                <td>${e.definitionCount}</td>
                                <td>
                                    ${this.#S(e.hostViewId,e.hostViewPath,`Jump to owner view`)}
                                </td>
                                <td>
                                    ${this.#x(e.id,e.members)}
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>
        `}#x(t,r){if(r.length===0)return n`<span class="muted">none</span>`;let i=r.slice().sort((e,t)=>Number(!!e.chrome)-Number(!!t.chrome)),a=this.expandedResolutionMemberIds.has(t),o=a?i:i.slice(0,5);return n`
            <ul class="member-list">
                ${o.map(t=>t.viewId===this.selectedViewId?n`
                              <li>
                                  <span class="current-member">
                                      ${t.viewPath}:${t.channel}
                                  </span>
                                  ${t.chrome?n`<span class="badge"
                                                >chrome</span
                                            >`:e}
                              </li>
                          `:n`
                              <li>
                                  <button
                                      class="link-button"
                                      title="Jump to member view"
                                      @click=${()=>{this.#C(t)}}
                                      @mouseenter=${()=>this.session?.highlightView(t.viewId)}
                                      @mouseleave=${()=>this.session?.highlightView(void 0)}
                                  >
                                      ${t.viewPath}:${t.channel}
                                  </button>
                                  ${t.chrome?n`<span class="badge"
                                                >chrome</span
                                            >`:e}
                              </li>
                          `)}
            </ul>
            ${r.length>o.length?n`
                          <button
                              class="inline-action"
                              @click=${()=>this.#w(t,!0)}
                          >
                              Show all ${r.length}
                          </button>
                      `:e}
            ${a&&r.length>5?n`
                          <button
                              class="inline-action"
                              @click=${()=>this.#w(t,!1)}
                          >
                              Show fewer
                          </button>
                      `:e}
        `}#S(e,t,r){return!e||!t?n`<span class="muted">-</span>`:e===this.selectedViewId?n`<span class="current-member">${t}</span>`:n`
            <button
                class="link-button"
                title=${r}
                @click=${()=>{this.#C({viewId:e})}}
                @mouseenter=${()=>this.session?.highlightView(e)}
                @mouseleave=${()=>this.session?.highlightView(void 0)}
            >
                ${t}
            </button>
        `}async#C(e){!this.#M(e.viewId)&&this.session&&(await this.session.setIncludeChrome(!0),this.snapshot=this.session.snapshot),this.#M(e.viewId)&&(this.selectedViewId=e.viewId),this.activePanel=`elements`,this.session?.highlightView(void 0),await this.updateComplete,this.#o()}#w(e,t){let n=new Set(this.expandedResolutionMemberIds);t?n.add(e):n.delete(e),this.expandedResolutionMemberIds=n}#T(e){let t=this.#F(e.id);return!t||t.params.length===0?n`<p class="empty">No local params.</p>`:d(t.params)}#E(e){let t=this.#I(e.id);return t?n`
            <dl>
                <dt>type</dt>
                <dd>${t.type}</dd>
                <dt>ready</dt>
                <dd>${String(t.ready)}</dd>
                <dt>picking</dt>
                <dd>${String(t.pickingParticipant)}</dd>
                <dt>data count</dt>
                <dd>${t.dataCount??`-`}</dd>
                <dt>vertices</dt>
                <dd>${t.vertexCount??`-`}</dd>
                <dt>allocated vertices</dt>
                <dd>${t.allocatedVertices??`-`}</dd>
                <dt>ranges</dt>
                <dd>${t.rangeCount}</dd>
                <dt>encoding channels</dt>
                <dd>${t.encodingChannels.join(`, `)||`-`}</dd>
                <dt>encoder channels</dt>
                <dd>${t.encoderChannels.join(`, `)||`-`}</dd>
                <dt>search fields</dt>
                <dd>${t.searchFields.join(`, `)||`-`}</dd>
                <dt>uniforms dirty</dt>
                <dd>${String(t.markUniformsAltered)}</dd>
            </dl>

            <h3>Mark Props</h3>
            <pre>${o(t.properties)}</pre>
        `:n`<p class="empty">No mark for this view.</p>`}async#D(){this.session&&await this.session.refresh()}#O(){return this.snapshot.rootId?this.#j(this.snapshot.rootId):void 0}#k(){return this.selectedViewId?this.#j(this.selectedViewId)??this.#O():this.#O()}#A(e){let t=this.snapshot.nodes.find(t=>t.id===e);if(!t)throw Error(`Unknown inspector node: `+e);return t}#j(e){return this.snapshot.nodes.find(t=>t.id===e)}#M(e){return this.snapshot.nodes.some(t=>t.id===e)}#N(e){return this.snapshot.dataflow.nodes.filter(t=>t.viewId===e)}#P(e){this.selectedFlowNodeId=e,this.activePanel=`dataflow`}#F(e){return this.snapshot.params.scopes.find(t=>t.viewId===e)}#I(e){return this.snapshot.marks.marks.find(t=>t.viewId===e)}};customElements.define(`gs-inspector-panel`,f);export{f as GsInspectorPanel};