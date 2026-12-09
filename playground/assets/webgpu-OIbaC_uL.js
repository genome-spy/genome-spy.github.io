import{H as e}from"./defaultLocale-Big9F30A.js";import{B as t,Qn as n,Tt as r,Vt as i,Wt as a,Yt as o,Z as s,Zn as c,en as l,ln as u,lr as d,lt as f,n as p,nn as m,qt as h,rn as g,yn as _,zt as v}from"./triangleProjection-DVnB7tUs.js";import{C as y,N as b,S as x,f as S,l as C,o as w,r as T,s as E,t as D,u as O,z as k}from"./rasterization-BcrGSuGA.js";import{n as A,t as ee}from"./deepEqual-B0jnKLvj.js";import{a as te,o as ne}from"./clipOptions-DadVLVHq.js";import{a as re,o as ie}from"./block-wVyH06lB.js";import{r as ae,s as oe,t as se}from"./fields-BQOhwqAm.js";import{c as ce,l as le,o as ue,s as de}from"./index-C6PbiCro.js";import{n as fe,r as j,t as M}from"./performanceProfiler-t6gLo5-8.js";import{i as pe,n as me,r as he,t as ge}from"./renderingConstants-D802M4Wr.js";import{h as _e,m as ve,n as ye}from"./raster-Chl3--LT.js";import{o as be,t as xe}from"./nativeTextMetrics-Dc_2IoyJ.js";import{a as Se,i as Ce,n as we,r as Te}from"./markXIndex-CpvPgKhj.js";import{r as Ee}from"./rasterImage-BKZ15xH5.js";import{t as De}from"./dictionaryIds-BQb70AtO.js";var Oe=[{binding:0,visibility:7,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:96}}],ke=[{binding:0,visibility:1,buffer:{type:`read-only-storage`}}];function Ae(e,t,n){if(t.length>e.limits.maxBindGroups)throw Error(`${n} requires ${t.length} bind groups; maxBindGroups allows ${e.limits.maxBindGroups}.`);for(let r of t)if(r.length>e.limits.maxBindingsPerBindGroup)throw Error(`${n} requires ${r.length} bindings in one group; maxBindingsPerBindGroup allows ${e.limits.maxBindingsPerBindGroup}.`);let r=t.flat();for(let[t,i]of[[`vertex`,1],[`fragment`,2],[`compute`,4]]){let a=new Map;for(let{entry:e,name:t}of r){if(!(e.visibility&i))continue;let n=e.buffer?!e.buffer.type||e.buffer.type===`uniform`?`maxUniformBuffersPerShaderStage`:`maxStorageBuffersPerShaderStage`:e.texture?`maxSampledTexturesPerShaderStage`:e.sampler?`maxSamplersPerShaderStage`:e.storageTexture?`maxStorageTexturesPerShaderStage`:null;if(n){let e=a.get(n)??[];e.push(t),a.set(n,e)}}for(let[r,i]of a)if(i.length>e.limits[r])throw Error(`${n} ${t} stage requires ${i.length} resources; ${r} allows ${e.limits[r]}. Resources: ${i.join(`, `)}.`)}}var N=`webgpu-renderer`;function P(e,t){return e+`: `+t}var je=class{#e;#t=new Map;#n=1;constructor(e){this.#e=e}getOrCreate(e,t,n){let r=this.#t.get(e),i=r?.get(t);if(i)return this.#e(`programTemplateCacheHits`),i;r||(r=new Map,this.#t.set(e,r));let a=n(this.#n++);return r.set(t,a),this.#e(`programTemplateCacheMisses`),a}},Me=`
struct CompositeParams {
    opacity: f32,
}

@group(0) @binding(0) var<uniform> params: CompositeParams;
@group(0) @binding(1) var source: texture_2d<f32>;

struct VertexOut {
    @builtin(position) position: vec4<f32>,
    @location(0) uv: vec2<f32>,
}

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VertexOut {
    let positions = array<vec2<f32>, 6>(
        vec2<f32>(-1.0, -1.0),
        vec2<f32>(1.0, -1.0),
        vec2<f32>(-1.0, 1.0),
        vec2<f32>(-1.0, 1.0),
        vec2<f32>(1.0, -1.0),
        vec2<f32>(1.0, 1.0)
    );
    let uvs = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 1.0),
        vec2<f32>(0.0, 0.0),
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 1.0),
        vec2<f32>(1.0, 0.0)
    );
    var out: VertexOut;
    out.position = vec4<f32>(positions[vertexIndex], 0.0, 1.0);
    out.uv = uvs[vertexIndex];
    return out;
}

@fragment
fn fs_main(in: VertexOut) -> @location(0) vec4<f32> {
    let dimensions = textureDimensions(source);
    let pixel = min(
        vec2<i32>(in.uv * vec2<f32>(dimensions)),
        vec2<i32>(dimensions) - vec2<i32>(1)
    );
    return textureLoad(source, pixel, 0) * params.opacity;
}
`,Ne=5e3,Pe=class{#e;#t;#n=[];#r=new Set;#i=0;#a;constructor(e,t){this.#e=e,this.#t=t,this.#a=void 0}beginFrame(){this.#i++,this.#c()}acquire(e,t,n){let r=`${e}x${t}:${n}`,i=this.#n.findLastIndex(e=>e.key===r);if(i>=0){let e=this.#n.splice(i,1)[0];return e.generation=this.#i,e}let a=this.#e.createTexture({label:P(N,`transient ${e}x${t} ${n}x color`),size:{width:e,height:t},format:this.#t,sampleCount:n,usage:GPUTextureUsage.RENDER_ATTACHMENT|(n===1?GPUTextureUsage.TEXTURE_BINDING:0)}),o={key:r,texture:a,view:a.createView({label:P(N,`transient color view`)}),generation:this.#i,compositeBinding:null};return this.#r.add(o),o}release(e){this.#n.push(e)}endFrame(){for(let e=this.#n.length-1;e>=0;e--){let t=this.#n[e];t.generation!==this.#i&&(this.#n.splice(e,1),this.#o(t))}this.#s()}destroy(){this.#c();for(let e of this.#r)e.texture.destroy();this.#r.clear(),this.#n.length=0}#o(e){this.#r.delete(e),e.texture.destroy()}#s(){this.#c(),this.#n.length!==0&&(this.#a=setTimeout(()=>{this.#a=void 0;for(let e of this.#n)this.#o(e);this.#n.length=0},Ne))}#c(){this.#a!==void 0&&(clearTimeout(this.#a),this.#a=void 0)}},Fe=class{#e;#t;#n=1;#r;#i;#a=0;#o;constructor(e,t){this.#e=e,this.#t=Math.max(16,e.limits.minUniformBufferOffsetAlignment),this.#r=this.#s(this.#n),this.#i=new Float32Array(this.#n*this.#t/4);let n=e.createShaderModule({label:P(N,`composite shader`),code:Me});this.#o=e.createBindGroupLayout({label:P(N,`composite bind group layout`),entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:16}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`,multisampled:!1}}]}),this.pipeline=e.createRenderPipeline({label:P(N,`composite pipeline`),layout:e.createPipelineLayout({label:P(N,`composite pipeline layout`),bindGroupLayouts:[this.#o]}),vertex:{module:n,entryPoint:`vs_main`},fragment:{module:n,entryPoint:`fs_main`,targets:[{format:t,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},primitive:{topology:`triangle-list`}})}prepare(e){if(e>this.#n){let t=this.#n;for(;t<e;)t*=2;let n=this.#r;this.#n=t,this.#r=this.#s(t),this.#i=new Float32Array(t*this.#t/4),n.destroy()}this.#a=0}bind(e,t,n){let r=this.#a++;this.#i[r*this.#t/4]=n;let i=t.compositeBinding;(i===null||i.buffer!==this.#r)&&(i={buffer:this.#r,bindGroup:this.#e.createBindGroup({label:P(N,`composite bind group`),layout:this.#o,entries:[{binding:0,resource:{buffer:this.#r,size:16}},{binding:1,resource:t.view}]})},t.compositeBinding=i),e.setBindGroup(0,i.bindGroup,[r*this.#t])}flush(){this.#a&&this.#e.queue.writeBuffer(this.#r,0,this.#i.buffer,0,this.#a*this.#t)}destroy(){this.#r.destroy()}#s(e){return this.#e.createBuffer({label:P(N,`composite uniforms`),size:e*this.#t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}},Ie=class{#e;#t=null;#n=[];#r=[];#i;constructor(e){this.#e=e,this.#i=[NaN,NaN,NaN,NaN]}setPipeline(e){e!==this.#t&&(this.#e.setPipeline(e),this.#t=e)}setBindGroup(e,t,n){this.#n[e]===t&&Le(this.#r[e],n)||(n?this.#e.setBindGroup(e,t,n):this.#e.setBindGroup(e,t),this.#n[e]=t,this.#r[e]=n)}setScissorRect(e,t,n,r){let i=this.#i;(i[0]!==e||i[1]!==t||i[2]!==n||i[3]!==r)&&(this.#e.setScissorRect(e,t,n,r),i[0]=e,i[1]=t,i[2]=n,i[3]=r)}};function Le(e,t){if(e===t)return!0;if(!e||!t||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Re(e){return(e?.type===`index`||e?.type===`band`)&&(e.gapEnabled??(e.gapWidth!==0&&e.gapWidth!==null&&(e.gapPositions?.length??0)>0))}function ze(e,t,n){let r=t?.gapAxis??(e.startsWith(`y`)?`y`:`x`);return{geometry:n?n+`[1]`:`params.gapGeometry_`+e,placement:`gapPlacementFactor(i, ${+(r===`y`)}u)`}}function Be(e,t,n=!1){let r=0,i=e.length;for(;r<i;){let a=r+i>>>1;e[a]<t||!n&&e[a]===t?r=a+1:i=a}return r}function Ve(e){if(e!=null&&(!Number.isFinite(e)||e<0))throw Error(`Gap width must be finite and nonnegative.`);return e??0}function He(e,t,n,r,i,a){e[0]=t,e[1]=a?.[0]??Be(n,r),e[2]=a?.[1]??Be(n,i,!0),e[3]=+!!a}function Ue(e,t){return e===t||e.length===t.length&&e.every((e,n)=>e===t[n])}function We(e){let t=Array.from(new Set(e??[])).sort((e,t)=>e-t);if(t.some(e=>!Number.isSafeInteger(e)||e<0||e>=2**44))throw Error(`Gap positions must be integers in [0, 2^44).`);return t}var Ge=`
fn gapKeyGreater(a: vec2<u32>, b: vec2<u32>) -> bool {
    return a.x > b.x || (a.x == b.x && a.y > b.y);
}

fn cutRank(value: vec2<u32>, table: vec2<u32>, before: bool) -> u32 {
    var lo = 0u;
    var hi = table.y;
    while (lo < hi) {
        let mid = (lo + hi) / 2u;
        let offset = table.x + mid * 2u;
        let cut = vec2<u32>(scaleTables[offset], scaleTables[offset + 1u]);
        let less = cut.x < value.x || (cut.x == value.x && cut.y < value.y);
        if (less || (!before && all(cut == value))) { lo = mid + 1u; }
        else { hi = mid; }
    }
    return lo;
}

fn gapPlacementFactor(i: u32, axis: u32) -> f32 {
#if defined(PLACEMENT_ENABLED)
    let placement = getPlacementIndex(i);
    return placementRectangles[placement][axis + 2u];
#else
    return 1.0;
#endif
}

fn groupingGapsFit(range: vec2<f32>, geometry: vec4<f32>, placement: f32) -> bool {
    return abs(range.y - range.x) * placement > geometry.x * (geometry.z - geometry.y);
}

fn scaleIndexGaps(value: vec2<u32>, domain: vec3<f32>, range: vec2<f32>,
    table: vec2<u32>, geometry: vec4<f32>, paddingInner: f32,
    paddingOuter: f32, align: f32, band: f32, before: bool, placement: f32, minimumSpan: f32) -> f32 {
    let gap = geometry.x * sign(range.y - range.x) / max(placement, 1e-9);
    let available = range.y - range.x - gap * (geometry.z - geometry.y);
    let denominator = max(select(minimumSpan, 1e-9, geometry.w > 0.5), domain.z - paddingInner + 2.0 * paddingOuter);
    let step = available / select(1.0, denominator, denominator > 0.0);
    let start = range.x + (available - step * (domain.z - paddingInner)) * align;
    let hi = stableSub(f32(value.x) * 4096.0, domain.x);
    let lo = stableSub(f32(value.y), domain.y);
    let rank = f32(cutRank(value, table, before));
    return start + hi * step + lo * step + gap * (rank - geometry.y) + step * (1.0 - paddingInner) * band;
}

#if defined(BAND_GAPS_ENABLED)
fn scaleBandGaps(value: u32, domain: vec2<f32>, range: vec2<f32>,
    table: vec2<u32>, geometry: vec4<f32>, paddingInner: f32,
    paddingOuter: f32, align: f32, band: f32, placement: f32) -> f32 {
    let reverse = range.y < range.x;
    // Category lookup supplies a dense rank; reuse index gap projection.
    let numericDomain = vec3<f32>(domain.x, 0.0, domain.y - domain.x);
    return scaleIndexGaps(vec2<u32>(value >> 12u, value & 4095u),
        numericDomain, range, table, geometry, paddingInner, paddingOuter,
        select(align, 1.0 - align, reverse), select(band, 1.0 - band, reverse), false, placement, 0.0);
}
#endif
`,Ke=4294967295,qe=4294967295;function Je(e){let t=e>>>0;return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,t=Math.imul(t,2221713035),t^=t>>>16,t>>>0}function Ye(e,t){let n=[];for(let t of e)n.push([t,1]);return Xe(n,t)}function Xe(e,t={}){let n=Array.from(e),r=n.length,i=t.maxLoadFactor??.6;if(!(i>0&&i<1))throw Error(`maxLoadFactor must be between 0 and 1.`);let a=t.capacity??Qe(Math.ceil(r/i));if(!Number.isSafeInteger(a)||a<1)throw Error(`capacity must be a positive power of two.`);if(a&a-1)throw Error(`capacity must be a power of two.`);let o=new Uint32Array(a*2);for(let e=0;e<a;e+=1)o[e*2]=Ke;let s=a-1;for(let[e,t]of n){let n=Ze(e,`key`);if(n===4294967295)throw Error(`Hash table keys must not equal the empty sentinel (0xffffffff).`);let r=Ze(t,`value`),i=Je(n)&s,c=!1;for(let e=0;e<a;e+=1){let e=i*2,t=o[e];if(t===4294967295||t===n){o[e]=n,o[e+1]=r,c=!0;break}i=i+1&s}if(!c)throw Error(`Hash table insertion failed. Increase capacity or lower load factor.`)}return{table:o,capacity:a,size:r}}function Ze(e,t){if(!Number.isSafeInteger(e)||e<0||e>qe)throw Error(`${t} must be a non-negative u32.`);return e>>>0}function Qe(e){let t=Math.max(1,e);return--t,t|=t>>>1,t|=t>>>2,t|=t>>>4,t|=t>>>8,t|=t>>>16,t+1}function $e(e,t,n){if(!n)return null;let r=Array.from(n,t=>{if(!Number.isFinite(t)||!Number.isInteger(t))throw Error(`Ordinal domain on "${e}" requires integer u32 values.`);if(t<0||t>4294967295)throw Error(`Ordinal domain on "${e}" must fit in u32 values.`);if(t===4294967295)throw Error(`Ordinal domain on "${e}" must not contain 0xffffffff.`);return t>>>0}),i=new Set;for(let t of r){if(i.has(t))throw Error(`Ordinal domain on "${e}" must not contain duplicates.`);i.add(t)}return r}function et(e){if(e===null)return null;let{interval:t,gapRanks:n}=e;if(!Array.isArray(t)||t.length!==2||!t.every(Number.isFinite)||t[1]<t[0]||!n&&t[0]===t[1]||n&&(n.length!==2||!n.every(Number.isFinite)||n[1]<n[0]))throw Error(`A band viewport requires a finite increasing interval and optional gap ranks.`);return n?{interval:[t[0],t[1]],gapRanks:[n[0],n[1]]}:{interval:[t[0],t[1]]}}var tt=4096,nt=4294967295;function rt(e,t,n){if(!Number.isSafeInteger(e)||e<0)throw Error(`High-precision values must be non-negative safe integers.`);let r=e%tt,i=(e-r)/tt;if(i>nt)throw Error(`High-precision value exceeds the supported range for packed u32.`);t[n]=i,t[n+1]=r}function it(e){if(!Number.isFinite(e)||e<0)throw Error(`High-precision domain values must be finite and non-negative.`);let t=e%tt;return[e-t,t]}function at(e){return ot(e,new Uint32Array(e.length*2))}function ot(e,t){let n=e.length*2;if(t.length!==n)throw Error(`Packed target length (${t.length}) does not match ${n}.`);for(let n=0;n<e.length;n+=1)rt(e[n],t,n*2);return t}function st(e,t){let[n,r]=it(e);return[n,r,Number(t)-Number(e)]}var ct=new WeakMap;function lt(e){return e!==void 0&&`update`in e}function ut(e,t,n){return Array.isArray(e)&&(n||e.length===2)&&Array.isArray(t)&&t.length===2&&t.every(e=>typeof e==`number`)}function dt(e,t,n){e._assertAlive();let r=t.type===`band`,i=t.definition?.sharedScaleLayout;if(!i||!ut(t.domain,t.range,r))return;let{device:a}=e,o={...t,gapEnabled:Re(t),band:void 0,gapAxis:void 0,gapPeer:void 0,gapBefore:void 0},s=new Float32Array(12),c=s.subarray(4,8),l=new Uint32Array(s.buffer),u=new Uint32Array(l.length),d=i===`packed-index`,f=a.createBuffer({label:`Shared scale`,size:s.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),p={renderer:e,scale:o,buffer:f,cuts:[],listeners:new Set},m=!1,h=Object.freeze({update(t){if(!ct.has(h))throw Error(`Shared scale is disposed.`);let n={...o,...t};if(!ut(n.domain,n.range,r))throw Error(`The new mapping requires a different shared scale layout.`);if(!r&&n.viewport!=null)throw Error(`Scale viewport requires a band scale.`);let i=n.domain??[],g=r&&!Ue(i,o.domain??[]);if(r)n.domain=g||!m?$e(`shared scale`,`band`,i):o.domain;else if(!i.every(Number.isFinite))throw Error(`Shared scale domain requires finite bounds.`);let _=r?et(n.viewport??null):null,[v,y]=r?_?.interval??[0,i.length]:i,b=n.range,x=n.paddingInner??0,S=n.paddingOuter??0,C=n.align??.5;if(!b.every(Number.isFinite)||![x,S,C].every(Number.isFinite))throw Error(`Shared scale range and padding require finite values.`);let w=t.gapPositions===void 0&&m?p.cuts:We(n.gapPositions),T=Ve(n.gapWidth===void 0?6:n.gapWidth);if(!o.gapEnabled&&w.length&&T)throw Error(`The shared scale was created without grouping gaps.`);let E=!Ue(w,p.cuts);d?s.set(st(v,y)):(s[0]=v,s[1]=y),s[3]=C,s[8]=b[0],s[9]=b[1],s[10]=x,s[11]=S,o.gapEnabled&&He(c,T,w,v,y,_?.gapRanks??n.gapDomain),Object.assign(o,{domain:r?n.domain:i.slice(),range:b.slice(),viewport:_,gapPositions:w,gapDomain:n.gapDomain?.slice(),gapWidth:n.gapWidth,paddingInner:x,paddingOuter:S,align:C}),p.cuts=w;let D=!m||l.some((e,t)=>e!==u[t]);if(D&&(a.queue.writeBuffer(f,0,s),u.set(l),m=!0),D||E||g){for(let e of p.listeners)e(g,E);e.markPickingDirty()}},destroy(){ct.delete(h)&&(f.destroy(),p.listeners.clear(),n(h))}});ct.set(h,p);try{h.update({})}catch(e){throw h.destroy(),e}return e._ownResource(h)}var ft={r:0,g:0,b:0,a:0},F=class extends Error{},pt=Symbol.for(`genome-spy.performance-profiler`);function mt(){return globalThis[pt]}function ht(e,t){mt()?.addPhase(e,t)}function I(e,t){mt()?.addCount(e,t)}function gt(){return mt()?.enabled?performance.now():0}function _t(e,t){t&&ht(e,performance.now()-t)}var vt=class{#e;#t;#n=!1;#r;#i;constructor(e,t,n){this.#e=e,this.placementSetId=t,this.#t=`${N} placement set #${t}`,this._rectangles=yt(n),this.#r=bt(e.device,this._rectangles,this.#t),this.#i=this.#a()}get count(){return this._rectangles.length/4}get bindGroup(){if(this.#e._assertAlive(),this.#n)throw new F(`Placement set has been destroyed.`);return this.#i}#a(){return this.#e.device.createBindGroup({label:P(this.#t,`bind group`),layout:this.#e._placementBindGroupLayout,entries:[{binding:0,resource:{buffer:this.#r}}]})}replace(e){if(this.#e._assertAlive(),this.#n)throw new F(`Placement set has been destroyed.`);let t=yt(e);if(t.byteLength>this.#r.size){I(`placementBufferRecreations`);let e=this.#r;this.#r=bt(this.#e.device,t,this.#t),this.#i=this.#a(),e.destroy()}else t.byteLength&&(I(`placementBufferReplacements`),I(`placementUploadCalls`),I(`placementUploadBytes`,t.byteLength),this.#e.device.queue.writeBuffer(this.#r,0,t));this._rectangles=t,this.#e._renderFrame=null,this.#e._pickingFrame=null,I(`retainedNormalFrameInvalidations`),I(`retainedPickingFrameInvalidations`),this.#e.markPickingDirty()}destroy(){this.#n||(this.#n=!0,this.#r.destroy(),this.#e._placementSets.delete(this.placementSetId),this.#e._renderFrame=null,this.#e._pickingFrame=null,this.#e.markPickingDirty())}};function yt(e){if(!e||!(e.rectangles instanceof Float32Array))throw new F(`Placement data must contain Float32Array rectangles.`);if(e.rectangles.length%4!=0)throw new F(`Placement rectangles must contain four values per entry.`);for(let t=0;t<e.rectangles.length;t+=4){let n=e.rectangles[t],r=e.rectangles[t+1],i=e.rectangles[t+2],a=e.rectangles[t+3];if(!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a)||i<0||a<0)throw new F(`Placement rectangles must contain finite coordinates and non-negative sizes.`)}if(!mt()?.enabled)return new Float32Array(e.rectangles);let t=performance.now(),n=new Float32Array(e.rectangles);return I(`placementValidationSnapshotBytes`,n.byteLength),ht(`placementValidationSnapshot`,performance.now()-t),n}function bt(e,t,n){let r=e.createBuffer({label:P(n,`rectangles`),size:Math.max(16,t.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return t.byteLength&&(I(`placementUploadCalls`),I(`placementUploadBytes`,t.byteLength),e.queue.writeBuffer(r,0,t)),r}function xt(e){return e===`x`?1:e===`y`?2:e===`xy`?3:0}function St(e){let t=new ArrayBuffer(e);return{buffer:t,floats:new Float32Array(t),integers:new Uint32Array(t)}}async function Ct(e,t={}){if(!navigator.gpu)throw new F(`WebGPU is not supported in this browser.`);let n=await navigator.gpu.requestAdapter();if(!n)throw new F(`WebGPU adapter not available.`);let r=await n.requestDevice({requiredLimits:{maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize,maxBufferSize:n.limits.maxBufferSize}});Et(r);let i=e.getContext(`webgpu`);if(!i)throw new F(`Could not create a WebGPU context.`);return new wt({device:r,context:i,format:t.format??navigator.gpu.getPreferredCanvasFormat(),canvas:e,alphaMode:t.alphaMode??`premultiplied`,onInvalidate:t.onInvalidate,onDeviceLoss:t.onDeviceLoss})}var wt=class{#e;#t;#n=`alive`;#r=null;#i=new Set;#a;#o;#s=new Set;#c=1;#l=1;#u=!0;#d=null;#f=null;#p=null;#m={width:0,height:0};#h=[];#g=null;#_=[];#v;#y=1;#b;#x;#S;constructor({device:e,context:t,format:n,canvas:r,alphaMode:i,onInvalidate:a,onDeviceLoss:o}){this.device=e,this.context=t,this.format=n,this.canvas=r,this.alphaMode=i,this.#e=a??(()=>{}),this.#t=o??(()=>{}),e.lost.then(e=>this.#j(e)),t.configure({device:e,format:n,alphaMode:i}),this.pickFormat=`rgba8unorm`,this._marks=new Map,this._placementSets=new Map,this._programTemplateCache=new je(I),this.#a=new Pe(e,n),this.#o=new Fe(e,n),this._renderFrame=null,this._pickingFrame=null;let s=e.limits.minUniformBufferOffsetAlignment;this.#v=Math.ceil(96/s)*s,this.#b=St(this.#v),this.#x=e.createBuffer({label:P(N,`global uniforms`),size:this.#v,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._globalBindGroupLayout=e.createBindGroupLayout({label:P(N,`global bind group layout`),entries:Oe}),this.#S=e.createBindGroup({label:P(N,`global bind group`),layout:this._globalBindGroupLayout,entries:[{binding:0,resource:{buffer:this.#x,size:96}}]}),this._placementBindGroupLayout=e.createBindGroupLayout({label:P(N,`placement bind group layout`),entries:ke});let c=window.devicePixelRatio??1;this.updateGlobals({width:(r.width||1)/c,height:(r.height||1)/c,dpr:c})}updateGlobals(e){this._assertAlive(),this._globals=Tt(e),this.markPickingDirty()}createDetachedTarget(e,t){this._assertAlive();let n=e.getContext(`webgpu`);if(!n)throw new F(`Could not create a detached WebGPU context.`);n.configure({device:this.device,format:this.format,alphaMode:this.alphaMode});let r=Tt(t),i=!1,a=()=>{if(this._assertAlive(),i)throw new F(`Detached render target has been destroyed.`)},o={canvas:e,render:(t={})=>{a(),this.#N(n,e,r,t,!1)},onSubmittedWorkDone:async()=>{a(),await this.device.queue.onSubmittedWorkDone()},destroy:()=>{i||(i=!0,n.unconfigure(),this.#i.delete(o))}};return this.#i.add(o),o}#C(e){if(e<=this.#y)return;let t=this.#y;for(;t<e;)t*=2;let n=this.#x;this.#x=this.device.createBuffer({label:P(N,`global uniforms`),size:t*this.#v,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#b=St(t*this.#v),this.#S=this.device.createBindGroup({label:P(N,`global bind group`),layout:this._globalBindGroupLayout,entries:[{binding:0,resource:{buffer:this.#x,size:96}}]}),this.#y=t,n.destroy()}#w(e,t,n,r){let{floats:i,integers:a}=this.#b,{width:o,height:s,dpr:c}=this._globals,{viewport:l,visibleRange:u}=e,d=e.uniformIndex*this.#v/4;i[d]=l.width,i[d+1]=l.height,i[d+2]=c;let{x1:f,y1:p,x2:m,y2:h,cullX:g,cullY:_}=u;if(r&&e.compactVisibility===`scissor`){let{x:e,y:t,width:n,height:i}=r;f=Math.max(g?f:-1/0,(e-1)/c-l.x),p=Math.max(_?p:-1/0,(t-1)/c-l.y),m=Math.min(g?m:1/0,(e+n+1)/c-l.x),h=Math.min(_?h:1/0,(t+i+1)/c-l.y),g=_=!0}i[d+4]=f,i[d+5]=p,i[d+6]=m,i[d+7]=h,i[d+8]=+!!g,i[d+9]=+!!_,a[d+10]=e.firstInstance,i[d+12]=l.x,i[d+13]=l.y,i[d+14]=o,i[d+15]=s,a[d+16]=e.placement?.index??0,a[d+17]=e.placement?.clipMode??0,a[d+18]=e.placement?.count??0,a[d+19]=n?0:e.orderPass,i[d+20]=t.x/c,i[d+21]=t.y/c,i[d+22]=t.width/c,i[d+23]=t.height/c}#T(e){if(!e)return;let t=gt(),n=e*this.#v;this.device.queue.writeBuffer(this.#x,0,this.#b.buffer,0,n),I(`drawGlobalWrites`),I(`drawGlobalBytes`,n),_t(`drawGlobals`,t)}createMark(e,t,n={}){this._assertAlive();let r=this.#c++,i=n.label??`${e.type} #${r}`,a=e.createProgram(this,t,{label:i});this._marks.set(r,a),this.markPickingDirty();let o=a.getSlotHandles();return{markId:r,batchUpdates:o.batchUpdates,series:o.series,scales:o.scales,values:o.values,properties:o.properties,extraValues:o.extraValues,scalarSlots:o.scalarSlots,selections:o.selections}}createPlacementSet(e){this._assertAlive();let t=new vt(this,this.#l++,e);return this._placementSets.set(t.placementSetId,t),t}createSharedScale(e){return dt(this,e,e=>this.#s.delete(e))}markPickingDirty(){this.#n===`alive`&&(this.#u=!0)}_invalidate(){this.#n===`alive`&&(this.markPickingDirty(),this.#e())}_ownResource(e){return this._assertAlive(),this.#s.add(e),e}#E(){let e=Math.max(1,this.canvas.width),t=Math.max(1,this.canvas.height);this.#d&&this.#m.width===e&&this.#m.height===t||(this.#d?.destroy(),this.#d=this.device.createTexture({label:P(N,`picking texture`),size:{width:e,height:t},format:this.pickFormat,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),this.#f=this.#d.createView({label:P(N,`picking texture view`)}),this.#m={width:e,height:t},this.#p?.destroy(),this.#p=this.device.createBuffer({label:P(N,`picking readback`),size:256,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}))}#D(){I(`pickingRenders`),this.#E();let e=this.device.createCommandEncoder({label:P(N,`picking command encoder`)}),t=this._pickingFrame??this._renderFrame??this.#F(this._marks.keys());this.#C(t.length);let n={view:this.#f,...this.#m,x:0,y:0,label:N};try{this.#H(e,n,t,ft,!0),this.#O(e,t.length)}finally{this.#_.length=0}this.#u=!1}#O(e,t){this.#T(t);let n=gt();this.device.queue.submit([e.finish()]);for(let e of this.#_)e.commit();_t(`submission`,n)}pick(e,t){return this._assertAlive(),new Promise((n,r)=>{this.#h.push({x:e,y:t,resolve:n,reject:r}),this.#k()})}#k(){if(this.#g||!this.#h.length)return;let e=this.#h.shift();this.#g=e,Promise.resolve().then(()=>(this._assertAlive(),this.#M(e.x,e.y))).then(t=>this.#A(e,t,!1),t=>this.#A(e,t,!0))}#A(e,t,n){this.#g===e&&(this.#g=null,n?e.reject(t):e.resolve(t),this.#n===`alive`&&this.#k())}#j(e){if(this.#n!==`alive`)return;let t=e.message?`: ${e.message}`:``,n=new F(`WebGPU device was lost (${e.reason})${t}`);this.#n=`lost`,this.#r=n;let r=this.#g;this.#g=null,r?.reject(n);for(let e of this.#h)e.reject(n);this.#h.length=0,this.#e=()=>{},this.#t(e)}async#M(e,t){if(!this._marks.size)return null;this.#E(),this.#u&&this.#D();let n=this._globals.dpr,r=Math.floor(e*n),i=Math.floor(t*n);if(r<0||i<0||r>=this.#m.width||i>=this.#m.height)return null;let a=this.device.createCommandEncoder({label:P(N,`pick readback command encoder`)});a.copyTextureToBuffer({texture:this.#d,origin:{x:r,y:i}},{buffer:this.#p,bytesPerRow:256},{width:1,height:1,depthOrArrayLayers:1}),this.device.queue.submit([a.finish()]),await this.#p.mapAsync(GPUMapMode.READ,0,4);let o=new Uint8Array(this.#p.getMappedRange(0,4)),s=o[0]|o[1]<<8|o[2]<<16|o[3]<<24;return this.#p.unmap(),s===0?null:s-1>>>0}debugResources(e,t){this._assertAlive();let n=this._marks.get(e);if(!n)throw new F(`No such mark: ${e}`);n.debugResources(t)}render(e={}){this._assertAlive(),this.#N(this.context,this.canvas,this._globals,e,!0)}#N(e,t,n,r,i){let a=this._globals;this._globals=n;try{this.#P(e,t,r,i)}finally{this._globals=a}}#P(e,t,n,r){let{items:i,draws:a,groupCount:o}=this.#L(n.items??n.draws??this._marks.keys());I(`renderDraws`,a.length),I(`renderGroups`,o),this.#C(a.length),this.#o.prepare(a.length+o+1);let s=this.device.createCommandEncoder({label:P(N,`main command encoder`)}),c=e.getCurrentTexture().createView({label:P(N,`canvas texture view`)});this.#a.beginFrame();try{let e=gt();this.#z(s,{view:c,width:t.width,height:t.height,x:0,y:0,label:N},i,1,n.clearColor??{r:1,g:1,b:1,a:1}),this.#o.flush(),_t(`commandEncoding`,e),this.#O(s,a.length)}finally{this.#_.length=0,this.#a.endFrame()}r&&(this._renderFrame=a,this.#u=!0)}renderPicking(e={}){this._assertAlive(),this._pickingFrame=e.draws?this.#F(e.draws):this._pickingFrame??this._renderFrame??this.#F(this._marks.keys()),this.#u=!0}#F(e){let t=gt(),n={x:0,y:0,width:this._globals.width,height:this._globals.height},r=[];for(let t of e){let e=this.#I(t,n,r.length);e&&r.push(e)}return I(`normalizedDraws`,r.length),_t(`drawNormalization`,t),r}#I(e,t,n){let r=typeof e==`number`?{mark:{markId:e}}:e,i=r.mark.markId,a=this._marks.get(i);if(!a)throw new F(`No such mark: ${i}`);let o={...r.viewport??t};Nt(`viewport`,o,!0);let s=Ft(r.scissor??t,t),c=r.firstInstance??0;Mt(`firstInstance`,c);let l=r.instanceCount??a.drawCount-c;if(Mt(`instanceCount`,l),c+l>a.drawCount)throw new F(`Instance range exceeds mark count: ${a.drawCount}.`);let u=a.resolveDrawRange(c,l),d=a._placementIndex,f;if(d){if(!r.placement)throw new F(`Placement-enabled marks require a placement binding.`);let e=this._placementSets.get(r.placement.set.placementSetId);if(!e)throw new F(`No such placement set: ${r.placement.set.placementSetId}`);let n=r.placement.index;if(`source`in d&&d.source===`draw`){if(!Number.isInteger(n)||n<0)throw new F(`Draw placement marks require a non-negative index.`);if(n>=e.count)throw new F(`Placement index ${n} exceeds set count ${e.count}.`)}else if(n!==void 0)throw new F(`Per-instance placement marks forbid a draw-level index.`);if(f={bindGroup:e.bindGroup,count:e.count,index:n,clipToPlacement:r.placement.clipToPlacement,clipMode:xt(r.placement.clipToPlacement)},n!==void 0&&f.clipToPlacement){let r=n*4,i=e._rectangles,a={x:o.x+i[r]*o.width,y:o.y+i[r+1]*o.height,width:i[r+2]*o.width,height:i[r+3]*o.height},c=f.clipToPlacement;s=Ft(s,{x:c.includes(`x`)?a.x:t.x,y:c.includes(`y`)?a.y:t.y,width:c.includes(`x`)?a.width:t.width,height:c.includes(`y`)?a.height:t.height})}}else if(r.placement)throw new F(`Placement bindings require a placement-enabled mark.`);if(!(s.width<=0||s.height<=0))return{type:`draw`,requiredSampleCount:a.antialiasing===`multisample`?4:1,uniformIndex:n,markId:i,viewport:o,scissor:s,visibleRange:Pt(r.visibleRange,t),firstInstance:u.firstInstance,instanceCount:u.instanceCount,compactVisibility:r.compactVisibility??!1,orderPass:0,placement:f}}#L(e){let t=gt(),n={x:0,y:0,width:this._globals.width,height:this._globals.height},r=[],i=0,a=(e,t)=>{let i=[];for(let o of e)if(Ot(o)){let e=Math.min(1,Math.max(0,o.opacity??1));if(Number.isNaN(e))throw new F(`Render scope opacity must be a number.`);if(Nt(`render scope bounds`,o.bounds,!0),e===0||o.bounds.width===0||o.bounds.height===0)continue;let n=o.label??t,r=a(o.items,n);if(!r.length)continue;i.push({type:`group`,bounds:o.bounds,opacity:e,sampleCount:r.every(kt)?4:1,label:n,items:r})}else{let e=this.#I(o,n,r.length);if(e){let t=this._marks.get(e.markId),n=t._order;if(r.push(e),i.push(e),n&&t._orderActive){let t=n.matching===`first`,a=t?1:2,o=(t?2:1)|4;e.orderPass=a;let s={...e,uniformIndex:r.length,orderPass:o};r.push(s),i.push(s)}}}return i},o=(e,t,n,r)=>{let a=[],s=[],c,l=()=>{s.length&&(i++,a.push({type:`group`,bounds:c,opacity:1,sampleCount:4,label:r,items:s}),s=[],c=void 0)};for(let r of e)if(r.type===`group`){l();let e=Ft(r.bounds,n);if(!e.width||!e.height)continue;let s=o(r.items,r.sampleCount,e,r.label);if(!s.length)continue;r.opacity===1&&r.sampleCount===t?a.push(...s):(i++,r.bounds=e,r.items=s,a.push(r))}else if(t===1&&r.requiredSampleCount===4){let e=Ft(r.scissor,n);if(!e.width||!e.height)continue;s.push(r),c?At(c,e):c=e}else l(),a.push(r);return l(),a},s=a(e,N),c=this.#R(r,!1);if(c?.size)for(let e of r)c.has(e.markId)&&(e.compacted=!0);let l=o(s,1,n,N);return I(`normalizedDraws`,r.length),_t(`drawNormalization`,t),{items:l,draws:r,groupCount:i}}#R(e,t){let n;for(let r of e){if(r.orderPass&4||!r.compactVisibility&&(t||!r.orderPass)||r.requiredSampleCount!==1)continue;let e=this._marks.get(r.markId);e&&(r.compactVisibility||r.firstInstance===0&&r.instanceCount===e.drawCount)&&e._orderCompaction?.supportsCount(r.instanceCount)&&(n??=new Map,n.set(r.markId,r))}if(n){for(let t of e){let e=n.get(t.markId);e&&e!==t&&!(t.orderPass&4)&&n.delete(t.markId)}return n}}#z(e,t,n,r,i){let a=!1,o=[],s=()=>{if(o.length){if(r===1)this.#H(e,t,o,a?void 0:i);else if(!a)this.#V(e,t,o);else{let n=this.#a.acquire(t.width,t.height,1),r={texture:n,...t,view:n.view};this.#V(e,r,o),this.#W(e,t,r,1,a?void 0:i),this.#a.release(r.texture)}a=!0,o=[]}};for(let r of n)if(r.type===`group`){s();let n=this.#B(e,t,r);n&&(this.#W(e,t,n,r.opacity,a?void 0:i),this.#a.release(n.texture),a=!0)}else o.push(r);s(),a||this.#H(e,t,[],i)}#B(e,t,n){let r=this._globals.dpr,i=Ft(n.bounds,{x:t.x/r,y:t.y/r,width:t.width/r,height:t.height/r});if(!i.width||!i.height)return;let a=It(i,r,t),o=this.#a.acquire(a.width,a.height,1),s={view:o.view,...a,label:n.label};return this.#z(e,s,n.items,n.sampleCount,ft),{texture:o,...s}}#V(e,t,n){let r=this.#a.acquire(t.width,t.height,4),i=e.beginRenderPass({label:P(t.label,`multisample group pass`),colorAttachments:[{view:r.view,resolveTarget:t.view,clearValue:ft,loadOp:`clear`,storeOp:`discard`}]});this.#G(i,n,!1,t,4),i.end(),this.#a.release(r)}#H(e,t,n,r,i=!1){let a=i?this.#R(n,!0):void 0,o=i?a?.values():n;o&&this.#U(e,t,o,i);let s=e.beginRenderPass({label:P(t.label,i?`picking render pass`:`main render pass`),colorAttachments:[{view:t.view,...r?{clearValue:r}:{},loadOp:r?`clear`:`load`,storeOp:`store`}]});this.#G(s,n,i,t,1,a),s.end()}#U(e,t,n,r){let i;for(let a of n){if(!r&&(!a.compacted||a.orderPass&4))continue;let n=It(a.scissor,this._globals.dpr,t);if(n.width<=0||n.height<=0)continue;let o=this._marks.get(a.markId),s=o._orderCompaction;this.#w(a,t,r,n);let c=a.uniformIndex*this.#v,l=this.#b.integers;s.needsEncode(a.instanceCount,l,c)&&(i??=e.beginComputePass({label:P(N,`point order compaction`)}),s.encode(i,this.#S,c,a.instanceCount,o.drawCount,l),this.#_.push(s))}i?.end()}#W(e,t,n,r,i){let a=e.beginRenderPass({label:P(n.label,`group composite pass`),colorAttachments:[{view:t.view,...i?{clearValue:i}:{},loadOp:i?`clear`:`load`,storeOp:`store`}]}),o=n.x-t.x,s=n.y-t.y;a.setViewport(o,s,n.width,n.height,0,1),a.setScissorRect(o,s,n.width,n.height),a.setPipeline(this.#o.pipeline),this.#o.bind(a,n.texture,r),a.draw(6),a.end()}#G(e,t,n,r,i,a){let o=this._globals.dpr,s=new Ie(e);e.setViewport(0,0,r.width,r.height,0,1);for(let c of t){let t=n?a?.has(c.markId):i===1&&c.compacted;if(c.instanceCount===0||(n||t)&&c.orderPass&4)continue;let l=this._marks.get(c.markId);if(!l)continue;let u=It(c.scissor,o,r),{x:d,y:f,width:p,height:m}=u;if(p<=0||m<=0)continue;if(s.setScissorRect(d-r.x,f-r.y,p,m),this.#w(c,r,n,t?u:void 0),s.setBindGroup(0,this.#S,[c.uniformIndex*this.#v]),t){l._orderCompaction.draw(s,e,n);continue}let h={firstInstance:c.firstInstance,instanceCount:c.instanceCount,sampleCount:i};c.placement&&(h.placement=c.placement),n?l.preparePick(s,h):l.prepareDraw(s,h),c.placement&&s.setBindGroup(2,c.placement.bindGroup),l.draw(e,h)}}destroyMark(e){if(this.#n===`destroyed`)return;let t=this._marks.get(e);t&&(t.destroy(),this._marks.delete(e),this.markPickingDirty())}destroy(){if(this.#n===`destroyed`)return;this.#n=`destroyed`;for(let e of this._marks.values())e.destroy();this._marks.clear();for(let e of this._placementSets.values())e.destroy();this._placementSets.clear();for(let e of this.#i)e.destroy();for(let e of this.#s)e.destroy();this.#s.clear(),this._renderFrame=null,this.#x.destroy(),this.#a.destroy(),this.#o.destroy(),this.#d?.destroy(),this.#d=null,this.#f=null,this.#p?.destroy(),this.#p=null;for(let e of this.#h)e.resolve(null);this.#h.length=0;let e=this.#g;this.#g=null,e?.resolve(null),this.#e=()=>{},this.context.unconfigure(),this.device.destroy()}_assertAlive(){if(this.#n===`lost`)throw this.#r;if(this.#n===`destroyed`)throw new F(`Renderer has been destroyed.`)}};function Tt(e){let{width:t,height:n,dpr:r}=e;return jt(`width`,t),jt(`height`,n),jt(`dpr`,r),{width:t,height:n,dpr:r}}function Et(e){if(!mt()?.enabled)return;let t=e.queue;Dt(t,`writeBuffer`,e=>{let t=e[2],n=typeof e[3]==`number`?e[3]:0,r=e[4],i=typeof r==`number`?r:Math.max(0,(t?.byteLength??0)-n);I(`writeBufferCalls`),I(`writeBufferBytes`,i)}),Dt(t,`submit`,()=>I(`queueSubmissions`)),Dt(e,`createBuffer`,()=>I(`gpuBuffersCreated`)),Dt(e,`createTexture`,()=>I(`gpuTexturesCreated`)),Dt(e,`createShaderModule`,()=>I(`shaderModulesCreated`)),Dt(e,`createBindGroup`,()=>I(`bindGroupsCreated`)),Dt(e,`createRenderPipeline`,()=>I(`pipelinesCreated`)),Dt(e,`createCommandEncoder`,()=>I(`commandEncodersCreated`))}function Dt(e,t,n){let r=e,i=r[t];if(typeof i==`function`)try{r[t]=function(...e){return n(e),i.apply(this,e)}}catch{}}function Ot(e){return typeof e==`object`&&!!e&&`items`in e}function kt(e){return e.type===`group`?e.sampleCount===4:e.requiredSampleCount===4}function At(e,t){let n=Math.max(e.x+e.width,t.x+t.width),r=Math.max(e.y+e.height,t.y+t.height);e.x=Math.min(e.x,t.x),e.y=Math.min(e.y,t.y),e.width=n-e.x,e.height=r-e.y}function jt(e,t){if(!Number.isFinite(t)||t<=0)throw new F(`${e} must be a positive finite number.`)}function Mt(e,t){if(!Number.isInteger(t)||t<0)throw new F(`${e} must be a non-negative integer.`)}function Nt(e,t,n=!1){if(!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.width)||!Number.isFinite(t.height)||(n?t.width<0:t.width<=0)||(n?t.height<0:t.height<=0))throw new F(`${e} must have finite coordinates and ${n?`non-negative`:`positive`} dimensions.`)}function Pt(e,t){if(!e)return{x1:t.x,y1:t.y,x2:t.x+t.width,y2:t.y+t.height,cullX:!1,cullY:!1};let{x1:n,y1:r,x2:i,y2:a,cullX:o,cullY:s}=e;if(!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a)||n>i||r>a||typeof o!=`boolean`||typeof s!=`boolean`)throw new F(`visibleRange must have finite ordered bounds and boolean flags.`);return e}function Ft(e,t){if(!Number.isFinite(e.x)||!Number.isFinite(e.y)||!Number.isFinite(e.width)||!Number.isFinite(e.height))throw new F(`scissor must have finite coordinates and positive dimensions.`);if(e.width<=0||e.height<=0)return{x:e.x,y:e.y,width:0,height:0};let n=Math.max(e.x,t.x),r=Math.max(e.y,t.y),i=Math.min(e.x+e.width,t.x+t.width),a=Math.min(e.y+e.height,t.y+t.height);return{x:n,y:r,width:Math.max(0,i-n),height:Math.max(0,a-r)}}function It(e,t,n){let r=Math.max(n.x,Math.floor(e.x*t)),i=Math.max(n.y,Math.floor(e.y*t)),a=Math.min(n.x+n.width,Math.ceil((e.x+e.width)*t)),o=Math.min(n.y+n.height,Math.ceil((e.y+e.height)*t));return{x:r,y:i,width:a-r,height:o-i}}var Lt=`uRangeTable_`,Rt=`uDomainMapTable_`,L=`uDomain_`,zt=`uRange_`,Bt=`uRangeCount_`,Vt=`domainMap_`,Ht=`uDomainMapCount_`,Ut=`uRangeTexture_`,Wt=`uRangeSampler_`,Gt=`getScaled_`,Kt=`uScaleBase_`,qt=`uScaleExponent_`,Jt=`uScaleConstant_`,Yt=`uScalePaddingInner_`,Xt=`uScalePaddingOuter_`,Zt=`uScaleAlign_`,Qt=`uScaleBand_`,$t=`uSelection_`,en=`uSelectionCount_`,tn=`selection_`,nn=`checkSelection_`,rn=`isSelectionEmpty_`;function an(e,t){return`${$t}${e}_${t}_active`}function on(e,t){return`${$t}${e}_${t}`}function sn(e,t){return t===`f32`?e:`f32(${e})`}function cn(e){return e.replace(/^\n/,``).replace(/\n\s*$/,``)}function ln(e,t){let n=cn(t),r=e.body?`${e.body}\n${n}`:n;return{...e,body:r}}function un(e,t){return`
    let unitValue = clamp(${t}, 0.0, 1.0);
    return getInterpolatedColor(${`${Ut}${e}`}, ${`${Wt}${e}`}, unitValue);
`}function dn(e){let t={expr:e.rawValueExpr,body:``};for(let n of e.steps)t=n(t);let n=t.body?cn(t.body):``,r=e.functionName??e.name,i=cn(e.useRangeTexture?un(e.name,t.expr):`
    return ${t.expr};
`),a=n?`${n}\n${i}`:i;return`fn ${Gt}${r}(i: u32) -> ${e.returnType} {
${a}
}`}function fn(e){return t=>({...t,expr:sn(t.expr,e)})}function pn(e){return t=>({...t,expr:`clampToDomain(${t.expr}, ${e})`})}function mn(e,t){return n=>({...n,expr:t({name:e,valueExpr:n.expr})})}function hn(){return e=>({...e,expr:`roundLikeD3(${e.expr})`})}function gn({name:e,domainLength:t,outputComponents:n,outputScalarType:r,useRangeTexture:i}){let a=i||n===1?r:`vec4<f32>`,o=e=>i||n===1?`${e}.x`:e;return n=>({...ln(n,`
    const DOMAIN_LEN: u32 = ${t}u;
    let value = ${n.expr};
    let descending = params.${L}${e}[DOMAIN_LEN - 1u].x <
        params.${L}${e}[0u].x;
    var slot: u32 = 0u;
    for (var i: u32 = 1u; i + 1u < DOMAIN_LEN; i = i + 1u) {
        let stop = params.${L}${e}[i].x;
        if (select(value >= stop, value <= stop, descending)) {
            slot = i;
        }
    }
    let d0 = params.${L}${e}[slot].x;
    let d1 = params.${L}${e}[slot + 1u].x;
    let denom = d1 - d0;
    var t = select(0.5, (value - d0) / denom, denom != 0.0);
    let r0: ${a} = ${o(`params.${zt}${e}[slot]`)};
    let r1: ${a} = ${o(`params.${zt}${e}[slot + 1u]`)};
    let unit = mix(r0, r1, t);
`),expr:`unit`})}function _n({name:e,domainLength:t,outputComponents:n,outputScalarType:r}){let i=n===1?r:`vec4<f32>`,a=n===1?`params.${zt}${e}[slot].x`:`params.${zt}${e}[slot]`;return n=>({...ln(n,`
    let value = ${n.expr};
    const DOMAIN_LEN: u32 = ${t}u;
    var slot: u32 = 0u;
    for (var i: u32 = 0u; i < DOMAIN_LEN; i = i + 1u) {
        if (value >= params.${L}${e}[i].x) {
            slot = i + 1u;
        }
    }
    let out: ${i} = ${a};
`),expr:`out`})}function vn({name:e,rangeLength:t,outputComponents:n,outputScalarType:r}){let i=n===1?r:`vec4<f32>`,a=n===1?`params.${zt}${e}[slot].x`:`params.${zt}${e}[slot]`;return n=>({...ln(n,`
    let value = ${n.expr};
    let d0 = params.${L}${e}[0u].x;
    let d1 = params.${L}${e}[1u].x;
    let denom = d1 - d0;
    var t = select(0.0, (value - d0) / denom, denom != 0.0);
    t = clamp(t, 0.0, 1.0);
    const RANGE_LEN: u32 = ${t}u;
    let slot = min(RANGE_LEN - 1u, u32(floor(t * f32(RANGE_LEN))));
    let out: ${i} = ${a};
`),expr:`out`})}function yn(e,t,n=e){return`fn ${Gt}${n}(i: u32) -> ${t}`}function bn(e,t){return t?t+`[0].xy`:`readPacked2(params.${L}${e})`}function xn(e,t){return t?t+`[0].xyz`:`readPacked3(params.${L}${e})`}function R(e,t){return t?t+`[2].xy`:`readPacked2(params.${zt}${e})`}function Sn(e,t){return t?`${t}[2].z, ${t}[2].w, ${t}[0].w`:`params.${Yt}${e}, params.${Xt}${e}, params.${Zt}${e}`}function Cn(e,t){return t===`u32`?e:`u32(f32(${e}))`}function wn({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,clamp:i,round:a,useRangeTexture:o,sharedScaleName:s},c){let l=[];return r!==`f32`&&l.push(fn(r)),i&&l.push(pn(bn(e,s))),l.push(mn(e,c)),a&&!o&&l.push(hn()),dn({name:e,functionName:t,rawValueExpr:n,steps:l,returnType:o?`vec4<f32>`:`f32`,useRangeTexture:o})}var Tn=Symbol();function En(e){return Reflect.get(e,Tn)}function Dn(e){return!!e&&`data`in e&&e.data!=null}function On(e){return!!e&&`value`in e&&e.value!=null}function kn(e){if(Array.isArray(e))return!0;if(!ArrayBuffer.isView(e))return!1;let t=Object.prototype.toString.call(e);return t!==`[object DataView]`&&t!==`[object BigInt64Array]`&&t!==`[object BigUint64Array]`}var An={type:`rgba8unorm`,input:`u32`,output:`f32`,params:[],continuous:!1,vectorOutput:`always`,allowsU32InputOverride:!0,resources:{stopKind:null,needsDomainMap:!1,needsOrdinalRange:!1},validate({name:e,channel:t,outputComponents:n}){return(t.data!=null||En(t))&&n===4?null:`RGBA8 decoding on "${e}" requires a u32 series and four output components.`},emit({name:e,functionName:t,rawValueExpr:n}){return`${yn(e,`vec4<f32>`,t)} {
    return unpack4x8unorm(${n});
}`}},jn=Object.freeze({type:An.type,definition:Object.freeze(An)}),Mn={xClampRange:{type:`f32`,components:2,optional:!0},yClampRange:{type:`f32`,components:2,optional:!0}},Nn=`
fn clampPlacedPosition(position: vec2<f32>, i: u32) -> vec2<f32> {
    var result = position;
#if defined(xClampRange_DEFINED)
    let xBounds = getScaled_xClampRange(i);
    let xMin = applyPlacementPixel(vec2<f32>(xBounds.x, 0.0), i).x;
    let xMax = applyPlacementPixel(vec2<f32>(xBounds.y, 0.0), i).x;
    result.x = clamp(result.x, xMin, xMax);
#endif
#if defined(yClampRange_DEFINED)
    let yBounds = getScaled_yClampRange(i);
    let yMin = applyPlacementPixel(vec2<f32>(0.0, yBounds.x), i).y;
    let yMax = applyPlacementPixel(vec2<f32>(0.0, yBounds.y), i).y;
    result.y = clamp(result.y, yMin, yMax);
#endif
    return result;
}

// Project anchors before constructing geometry so pixel offsets and strokes
// retain their size in both smaller and larger placements.
fn projectClampedPosition(position: vec2<f32>, offset: vec2<f32>, i: u32) -> vec2<f32> {
    return clampPlacedPosition(applyPlacementPixel(position, i) + offset, i);
}
`;function Pn(e){let t=new Map,n=0;for(let r of e){let e=r.arrayLength!=null,i=e?16:r.components===1?4:r.components===2?8:16,a=e?16*r.arrayLength:r.components===1?4:r.components===2?8:16,o=e?16:void 0;n=Fn(n,i),t.set(r.name,{...r,offset:n,stride:o}),n+=a}return{entries:t,byteLength:Fn(n,16)}}function Fn(e,t){return Math.ceil(e/t)*t}var In=class{#e;constructor(e){let t=Pn(e);this.entries=t.entries,this.byteLength=t.byteLength,this.data=new ArrayBuffer(this.byteLength),this.#e=new Map(this.entries.values().map(e=>[e.name,Rn(this.data,e)]))}getSetter(e){return this.#e.get(e)??Ln}setValue(e,t){this.#e.get(e)?.(t)}},Ln=()=>{};function Rn(e,t){let{name:n,offset:r,components:i,arrayLength:a}=t,o=new(t.type===`u32`?Uint32Array:t.type===`i32`?Int32Array:Float32Array)(e,r);if(a===void 0&&i===1)return e=>{if(Array.isArray(e)||ArrayBuffer.isView(e)){let t=e;if(t.length!==1||typeof t[0]!=`number`)throw Error(`Uniform "${n}" expects 1 components`);o[0]=t[0]}else o[0]=e??0};if(a===void 0||i===1){let e=a??i,r=a===void 0?1:(t.stride??16)/4,s=a===void 0?`Uniform "${n}" expects ${i} components`:`Uniform "${n}" expects ${a} elements`;return t=>{if(!Array.isArray(t)&&!ArrayBuffer.isView(t))throw Error(s);let n=t;if(n.length!==e)throw Error(s);for(let t=0;t<e;t++){if(typeof n[t]!=`number`)throw Error(s);o[t*r]=n[t]}}}let s=(t.stride??16)/4;return e=>{if(!Array.isArray(e)&&!ArrayBuffer.isView(e))throw Error(`Uniform "${n}" expects an array value`);let t=e;if(t.length!==a)throw Error(`Uniform "${n}" expects ${a} elements`);for(let e=0;e<a;e++){let r=t[e];if(!Array.isArray(r)||r.length!==i)throw Error(`Uniform "${n}" expects ${i} components`);for(let t=0;t<i;t++)o[e*s+t]=r[t]??0}}}var zn={f32:Float32Array,i32:Int32Array,u32:Uint32Array};function Bn(e,t,n=new Map){let r=new Map,i=new Map,a={8:[],16:[]},o=0;for(let[s,c]of Object.entries(e)){if(!Dn(c))continue;let e=c.type??t[s]?.type;if(!e)throw Error(`Missing type for series channel "${s}".`);if(e!==`f32`&&e!==`u32`&&e!==`i32`)throw Error(`Packed series only supports f32/u32/i32 channels. "${s}" is ${e}.`);let l=c.inputComponents??c.components??1;if(l!==1&&l!==2&&l!==4)throw Error(`Packed series only supports 1, 2, or 4 components. "${s}" is ${l}.`);let u=n.get(s)??s,d=i.get(u);if(d){if(d.scalarType!==e||d.components!==l)throw Error(`Packed alias "${u}" must keep type/components consistent.`);r.set(s,d);continue}let f={name:s,scalarType:e,components:l,offset:o,stride:0};r.set(s,f),i.set(u,f);let p=c.data;e===`u32`&&l===1&&(p instanceof Uint8Array||p instanceof Uint16Array)?a[p instanceof Uint8Array?8:16].push(f):o+=l}let s=o*32;for(let e of[16,8])for(let t of a[e])t.offset=Math.floor(s/32),t.bits={width:e,shift:s%32},s+=e;o=Math.ceil(s/32);for(let e of r.values())e.stride=o;return{entries:r,stride:o}}function Vn({channels:e,arrays:t,layout:n,count:r}){let i=new Uint32Array(r*n.stride),a=new Set;for(let o of n.entries.values()){if(a.has(o))continue;a.add(o);let n=e[o.name];if(!n||!Dn(n))throw Error(`Missing series data for "${o.name}".`);let s=n.inputComponents??n.components??o.components,c=r*s,l=t?.[o.name]??n.data;if(!l)throw Error(`Missing data for "${o.name}".`);if(o.scalarType===`u32`&&n.scale?.type===`index`&&l instanceof Float64Array){if(s!==2)throw Error(`Channel "${o.name}" requires inputComponents: 2 when providing Float64Array data.`);let e=new Uint32Array(l.length*2);ot(l,e),l=e}let{stride:u,offset:d,components:f,bits:p,scalarType:m}=o,h=p?p.width===8?Uint8Array:Uint16Array:zn[m];if(!(l instanceof h)){let e=m===`i32`?`an`:`a`;throw Error(`Channel "${o.name}" expects ${e} ${h.name} for ${m} data`)}if(l.length<c)throw Error(`Channel "${o.name}" length (${l.length}) is less than count (${r}).`);let g=p?l:new Uint32Array(l.buffer,l.byteOffset,l.length);if(p)for(let e=0,t=d;e<r;e++,t+=u)i[t]|=g[e]<<p.shift;else if(f===1)for(let e=0,t=d;e<r;e++,t+=u)i[t]=g[e*s];else for(let e=0;e<r;e++){let t=e*u+d,n=e*s;for(let e=0;e<f;e++)i[t+e]=g[n+e]}}return i}var Hn=(globalThis.GPUTextureUsage?.TEXTURE_BINDING??0)|(globalThis.GPUTextureUsage?.COPY_DST??0);function Un(e,t,n=Hn,r){let i=e.createTexture({label:r,size:{width:t.width,height:t.height,depthOrArrayLayers:1},format:t.format,usage:n});return Wn(e,i,t),i}function Wn(e,t,n){e.queue.writeTexture({texture:t},z(n.data),{bytesPerRow:n.width*Gn(n.format),rowsPerImage:n.height},{width:n.width,height:n.height,depthOrArrayLayers:1})}function z(e){return e}function Gn(e){switch(e){case`r8uint`:return 1;case`r32float`:return 4;case`rg32float`:return 8;case`rgba8uint`:case`rgba8unorm`:case`rgba8unorm-srgb`:return 4;case`rgba16float`:return 8;default:return 4}}function Kn(e,t,n){for(let r of[`maxStorageBufferBindingSize`,`maxBufferSize`])if(t>e.limits[r])throw Error(`${n} requires ${t} bytes; ${r} allows ${e.limits[r]} bytes.`)}var qn=class{#e;#t;#n;#r=new Map;#i;#a=null;constructor(e,t,n,r=`mark`,i=!0){this.#e=e,this.#t=t,this.#n=r,i&&this.#o(),this.#i=Bn(t,n,this.#r)}get packedSeriesLayoutEntries(){return this.#i.entries}getPackedSeriesInfo(){let e=this.#i;return new Map([[`series`,{stride:e.stride,channels:Array.from(e.entries,([e,t])=>({...t,name:e,alias:this.#r.get(e)??e}))}]])}getBuffer(){return this.#a}inferCount(e){let t=null;for(let[n,r]of Object.entries(this.#t)){if(!Dn(r))continue;let i=e?.[n]??r.data;if(!i)throw Error(`Missing data for channel "${n}"`);let a=r.inputComponents??r.components??1,o=(r.scale?.type??`identity`)===`index`&&i instanceof Float64Array&&a===2?1:a;if(o<=0)throw Error(`Invalid input component count for "${n}"`);if(i.length%o!==0)throw Error(`Channel "${n}" length (${i.length}) must be divisible by ${o}.`);let s=i.length/o;if(t===null)t=s;else if(s!==t)throw Error(`Channel "${n}" count (${s}) does not match inferred count (${t}).`)}return t}#o(){this.#r.clear();let e=new Map;for(let[t,n]of Object.entries(this.#t)){if(!Dn(n))continue;let r=n.data;if(!r)continue;let i=e.get(r);i||(i=t,e.set(r,i)),this.#r.set(t,i)}}prepareSeries(e,t){let n=this.#i;if(!n.stride)return;Kn(this.#e,Math.max(4,t*n.stride*4),this.#n+` series`);let r=new Map,i={};for(let[t,n]of Object.entries(this.#t)){if(!Dn(n))continue;let a=e[t]??n.data;if(!a)throw Error(`Missing data for channel "${t}"`);let o=this.#r.get(t)??t,s=r.get(o);if(s&&s!==a){let e=this.#s(o);throw Error(`Series channels ${e.map(e=>`"${e}"`).join(`, `)} must share the same buffer.`)}r.set(o,a),i[t]=a}return{arrays:i,words:Vn({channels:this.#t,arrays:i,layout:n,count:t})}}applySeries(e){if(!e)return!1;let t=this.#c(e.words);for(let[t,n]of Object.entries(e.arrays))this.#t[t].data=n;return t}updateSeries(e,t){return this.applySeries(this.prepareSeries(e,t))}#s(e){return this.#r.entries().filter(([,t])=>t===e).map(([e])=>e).toArray()}#c(e){let t=Math.max(4,e.byteLength),n=!this.#a||this.#a.size<t;if(n){let e=this.#a;this.#a=this.#e.createBuffer({label:P(this.#n,`series`),size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),e?.destroy()}return e.byteLength&&this.#e.queue.writeBuffer(this.#a,0,z(e)),n}destroy(){this.#a?.destroy(),this.#a=null}};function Jn({device:e,label:t=`mark`,layout:n,uniformBuffer:r,resourceLayout:i,getSeriesBuffer:a,getScaleResources:o,getScaleTableBuffer:s,extraTextures:c,extraBuffers:l}){let u=[{binding:0,resource:{buffer:r}}],d=1;for(let e of i){if(e.role===`series`){let t=a();if(!t)throw Error(`Missing buffer binding for "${e.name}".`);u.push({binding:d++,resource:{buffer:t}});continue}let n=o(e.name);if(e.role===`scaleTables`)u.push({binding:d++,resource:{buffer:s()}});else if(e.role===`rangeTexture`){let r=n?.rangeTexture?.texture;if(!r)throw Error(`Missing range texture for "${e.name}".`);u.push({binding:d++,resource:r.createView({label:P(t,`scale ${e.name} range texture view`)})})}else if(e.role===`rangeSampler`){let t=n?.rangeTexture?.sampler;if(!t)throw Error(`Missing range sampler for "${e.name}".`);u.push({binding:d++,resource:t})}else if(e.role===`extraTexture`){let n=c.get(e.name)?.texture;if(!n)throw Error(`Missing extra texture for "${e.name}".`);u.push({binding:d++,resource:n.createView({label:P(t,`${e.name} texture view`)})})}else if(e.role===`extraSampler`){let t=c.get(e.name)?.sampler;if(!t)throw Error(`Missing extra sampler for "${e.name}".`);u.push({binding:d++,resource:t})}else if(e.role===`extraBuffer`){let t=l.get(e.name)??null;if(!t)throw Error(`Missing extra buffer for "${e.name}".`);u.push({binding:d++,resource:{buffer:t}})}else throw Error(`Unknown resource binding role "${e.role}".`)}return e.createBindGroup({label:P(t,`bind group`),layout:n,entries:u})}function Yn(e,{count:t=256,interpolate:n}={}){let r=typeof e==`function`?e:Zn(e,n),i=new Uint8Array(t*4);for(let e=0;e<t;e++){let n=Qn(r(t>1?e/(t-1):0)),a=e*4;for(let e=0;e<4;e++)i[a+e]=n[e]*255}return{data:i,format:`rgba8unorm`,width:t,height:1}}function Xn(e){if(typeof e==`string`)return e;if(!Array.isArray(e))throw Error(`Invalid color stop: ${String(e)}`);let[t=0,n=0,r=0,i=1]=e,a=Math.max(t,n,r,i),o=a<=1?255:1,s=a<=1?i:i/255;return`rgba(${t*o}, ${n*o}, ${r*o}, ${s})`}function Zn(e,t){let n=e.map(Xn),r=t??c,i=n.slice(0,-1).map((e,t)=>r(e,n[t+1]));return e=>{let t=e*i.length,n=Math.max(0,Math.min(i.length-1,Math.floor(t)));return i[n](t-n)}}function Qn(e){let t=n(e);if(!t)throw Error(`Invalid color: `+e);let r=t.rgb(),i=Math.max(0,Math.min(1,r.opacity));return i===0?[0,0,0,0]:[r.r/255,r.g/255,r.b/255,i]}var $n={type:`identity`,input:`any`,output:`same`,params:[],continuous:!1,vectorOutput:`always`,resources:{stopKind:null,needsDomainMap:!1,needsOrdinalRange:!1},emit:er};Object.freeze($n);function er({name:e,functionName:t,rawValueExpr:n,outputComponents:r,outputScalarType:i}){return`${yn(e,r===1?i:`vec${r}<f32>`,t)} { return ${n}; }`}function tr(e){if(!e||e.type==`identity`)return $n;if(!e.definition)throw Error(`Scale "${e.type}" has no definition. Import and use its scale factory.`);return e.definition}function nr(e){return tr(e).type}function rr(e,t){let n=e.resources;return{stopKind:n.stopKind&&n.supportsPiecewise&&t?`piecewise`:n.stopKind,needsDomainMap:!!n.needsDomainMap,needsOrdinalRange:!!n.needsOrdinalRange}}function ir(e,t){return e.output===`same`?t:`f32`}var ar={continuous:{getLengths:()=>({domainLength:2,rangeLength:2})},threshold:{getLengths:({name:e,scale:t})=>{let n=Array.isArray(t.domain)?t.domain:[],r=Array.isArray(t.range)?t.range:[];if(n.length===0)throw Error(`Threshold scale on "${e}" must define a non-empty domain.`);if(r.length<2)throw Error(`Threshold scale on "${e}" must define at least two range entries.`);if(r.length!==n.length+1)throw Error(`Threshold scale on "${e}" requires range length of ${n.length+1}, got ${r.length}.`);return{domainLength:n.length,rangeLength:r.length}}},piecewise:{getLengths:({name:e,scale:t})=>{let n=Array.isArray(t.domain)?t.domain:[],r=Array.isArray(t.range)?t.range:[];if(n.length<2)throw Error(`Piecewise scale on "${e}" must define at least two domain entries.`);if(r.length<2)throw Error(`Piecewise scale on "${e}" must define at least two range entries.`);if(r.length!==n.length)throw Error(`Piecewise scale on "${e}" requires range length of ${n.length}, got ${r.length}.`);return{domainLength:n.length,rangeLength:r.length}}}};function or(e){return ar[e]}function sr(e,t,n){let r=tr(n);if(r.getStopLengths){let i=r.getStopLengths({name:e,kind:t,scale:n});if(i)return i}return or(t).getLengths({name:e,scale:n})}function cr(e,t,n,r){let i=r===`threshold`?`Threshold`:`Piecewise`;if(!Array.isArray(t)||t.length<2)throw Error(`${i} scale on "${e}" must define at least two range entries.`);return t.map(t=>lr(e,t,n,i))}function lr(e,t,n,r){if(n===1){if(typeof t==`number`)return t;throw Error(`${r} scale on "${e}" expects numeric range values.`)}if(Array.isArray(t)){if(t.length===4)return t;if(t.length===3)return[...t,1]}if(typeof t==`string`)return Qn(t);throw Error(`${r} scale on "${e}" expects vec4 range values or CSS colors.`)}function ur(e,t,n){if(!Array.isArray(t)||t.length===0)throw Error(`Ordinal scale on "${e}" must define at least one range entry.`);return t.map(t=>lr(e,t,n,`Ordinal`))}function dr(e){return!Array.isArray(e)||e.length===0?!1:e.every(e=>typeof e==`string`||Array.isArray(e)&&(e.length===3||e.length===4))}function fr(e){if(e<=0)return[];if(e===1)return[0];let t=e-1,n=Array(e);for(let r=0;r<e;r++)n[r]=r/t;return n}function pr(e){return typeof e==`function`}function mr(e,t){if(!e)return!1;let n=tr(e),r=pr(e.range),i=dr(e.range);return!(r||e.interpolate!==void 0||i)||t!==4?!1:n.continuous}var hr=class{#e;#t;#n;#r;#i;#a=new Map;#o=new Map;#s=new Map;#c=[];#l=new Map;#u=null;#d=new Map;constructor({device:e,analysisByChannel:t,label:n=`mark`,getDefaultScaleRange:r,getUniformSetter:i}){this.#e=e,this.#t=n,this.#n=r,this.#r=i,this.#i=t}#f(e,t){this.#r(e)(t)}get tableBuffer(){return this.#u}#p(e,t,n){let r=new Uint32Array(t.buffer,t.byteOffset,t.byteLength/4),i=this.#d.get(e);if(i&&r.length<=i.capacity)return i.data=r,i.publish=n,n(i.offset),this.#e.queue.writeBuffer(this.#u,i.offset*4,z(r)),!1;this.#d.set(e,{data:r,offset:0,capacity:Math.max(1,r.length),publish:n});let a=0;for(let e of this.#d.values())e.offset=a,a+=e.capacity;let o=Math.min(this.#e.limits.maxStorageBufferBindingSize,this.#e.limits.maxBufferSize);if(a*4>o){a=0;for(let e of this.#d.values())e.offset=a,e.capacity=Math.max(1,e.data.length),a+=e.capacity}Kn(this.#e,a*4,this.#t+` scale/gap tables`);let s=this.#e.createBuffer({label:P(this.#t,`scale/gap tables`),size:a*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});for(let e of this.#d.values())e.publish(e.offset),this.#e.queue.writeBuffer(s,e.offset*4,z(e.data));return this.#u?.destroy(),this.#u=s,!0}#m(e){let t=this.#i.get(e);if(!t)throw Error(`Missing channel analysis for "${e}".`);return t}getChannelResources(e){return this.#a.get(e)}#h(e){let t=this.#a.get(e);return t||(t={},this.#a.set(e,t)),t}#g(e){return this.#a.get(e)?.scaleStops}addScaleUniforms(e,t,n){Re(n.scale)&&(e.push({name:`gapTable_`+t,type:`u32`,components:2}),n.sharedScale||e.push({name:`gapGeometry_`+t,type:`f32`,components:4}));let r=this.#m(t),i=r.stopKind;if(i&&!n.sharedScale){let{domainLength:a,rangeLength:o}=sr(t,i,n.scale),s=r.outputComponents,c=r.useRangeTexture,l=s===1?r.outputScalarType:`f32`,u=c?1:s,d=c?`f32`:l;e.push({name:L+t,type:`f32`,components:1,arrayLength:a}),e.push({name:zt+t,type:d,components:u,arrayLength:o})}for(let i of r.scaleDef.params)n.sharedScale&&i.prefix!==`uScaleBand_`||e.push({name:`${i.prefix}${t}`,type:`f32`,components:1});r.needsOrdinalRange&&(e.push({name:Lt+t,type:`u32`,components:1}),e.push({name:Bt+t,type:`f32`,components:1})),r.needsDomainMap&&(e.push({name:Rt+t,type:`u32`,components:2}),e.push({name:Ht+t,type:`f32`,components:1}))}initializeScale(e,t){let n=t.scale,r=ct.get(t.sharedScale);if(Re(n)){let t=r??{cuts:We(n.gapPositions),domain:n.type===`band`?[0,n.domain?.length??0]:this.#v(n.domain??[0,1]),width:Ve(n.gapWidth===void 0?6:n.gapWidth),ranks:n.type===`index`?n.gapDomain:void 0,geometry:[0,0,0,0],writeGeometry:this.#r(`gapGeometry_`+e)};this.#s.set(e,t),`writeGeometry`in t&&this.#b(t),this.#x()}let i=this.#m(e),a=i.stopKind;if(a&&!r){let{domainLength:t,rangeLength:r}=sr(e,a,n);this.#h(e).scaleStops={kind:a,domainLength:t,rangeLength:r},i.useRangeTexture&&r&&this.#f(zt+e,fr(r))}for(let t of i.scaleDef.params){if(r&&t.prefix!==`uScaleBand_`)continue;let i=t.defaultValue;t.prop&&n[t.prop]!==void 0&&(i=n[t.prop]),this.#f(`${t.prefix}${e}`,i)}if(i.needsDomainMap&&this.#f(Ht+e,-1),r){i.needsDomainMap&&this.#w(e,r.scale.domain);let t=this.#l.get(r)??[];t.push(e),this.#l.set(r,t);return}let o=this.#_(e,n,i);return this.#o.set(e,o),o}getScaleUpdater(e){let t=this.#o.get(e);if(!t)throw Error(`Missing scale updater for "${e}".`);return t}#_(e,t,n){let r=n.useRangeTexture,i=n.needsDomainMap,a=n.needsOrdinalRange,o=n.scaleDef,s=n.stopKind,c=s?this.#g(e):void 0,l=L+e,u=zt+e,d=this.#r(l),f=this.#r(u),p=s===`continuous`?this.#n(e):void 0,m=n.outputComponents??1,h=m===1?n.outputScalarType:`f32`,g=t.interpolate,_=(e,t)=>{if(Array.isArray(e)||ArrayBuffer.isView(e))return e;throw Error(t)},v=e=>{if(!Array.isArray(e))return!1;for(let t=0;t<e.length;t++)if(typeof e[t]!=`number`)return!1;return!0},y=i?r=>{if(!o.normalizeDomainMap)throw Error(`Scale "${n.scaleType}" does not provide domain map normalization.`);if(!Array.isArray(r)&&!ArrayBuffer.isView(r))throw Error(`Scale on "${e}" requires an explicit domain array.`);let i=r,a=o.normalizeDomainMap({name:e,scale:t,domain:i});return a?{needsRebind:this.#w(e,a.domainMap),domainUniform:a.domainUniform}:{needsRebind:!1}}:null,b=null,x=null;if(s){if(s===`continuous`){let n=c?.domainLength??2,r=o.normalizeDomain,i=c?.rangeLength;b=r?i=>{let a=r({name:e,scale:t,domain:i,domainLength:n});a&&d(a)}:t=>{let r=_(t,`Scale on "${e}" expects a domain array.`);if(n&&r.length!==n)throw Error(`Scale domain for "${e}" expects ${n} entries, got ${r.length}.`);d(r)},x=n=>{if(!Array.isArray(n))throw Error(`Scale on "${e}" expects a range array.`);if(i&&n.length!==i)throw Error(`Scale range for "${e}" expects ${i} entries, got ${n.length}.`);f(m===4&&t.type===`quantize`?n.map(t=>lr(e,t,m,`Quantize`)):n)}}else{if(!c)throw Error(`Scale on "${e}" has no recorded stop sizes.`);let t=c.domainLength,n=c.rangeLength,r=s===`threshold`?`Threshold`:`Piecewise`;b=n=>{let i=_(n,`${r} scale on "${e}" expects a domain array.`);if(i.length!==t)throw Error(`${r} scale on "${e}" expects ${t} domain entries, got ${i.length}.`);d(i)},x=t=>{if(!Array.isArray(t))throw Error(`${r} scale on "${e}" expects a range array.`);if(t.length!==n)throw Error(`${r} scale on "${e}" expects ${n} range entries, got ${t.length}.`);if(m===1&&v(t)){f(t);return}let i=cr(e,t,m,s);f(i)}}}let S=this.#s.get(e),C=S&&`writeGeometry`in S?S:void 0,w=et(t.viewport??null),T=t.domain?.length??0,E=()=>{let e=w?.interval??[0,T];d(e),C&&(C.domain=e,C.ranks=w?.gapRanks,this.#b(C))},D=e=>{if(t.type!==`band`)throw Error(`Scale viewport requires a band scale.`);w=et(e),E()},O=e=>{let t=y?.(e);return b?b(t?.domainUniform??e):t?.domainUniform&&d(t.domainUniform),t?.needsRebind??!1},k=r?t=>this.#S(e,t,c?.rangeLength,g):a?t=>{if(pr(t))throw Error(`Ordinal scale on "${e}" does not support interpolator ranges.`);if(!Array.isArray(t))throw Error(`Ordinal scale on "${e}" expects a range array.`);let n=t,r=m===1&&v(n)?n:ur(e,n,m),i=this.#D(r,m,h);return this.#O(e,i,r.length)}:s?t=>{if(pr(t))throw Error(`Scale on "${e}" does not support interpolator ranges.`);let n=t??(s===`continuous`?p??t:t);if(!Array.isArray(n))throw Error(`Scale on "${e}" expects a range array.`);return x(n),!1}:()=>!1,A=O;return t.type===`band`?A=e=>{let t=O(e);return T=e.length,E(),t}:C&&(A=(e,t)=>{let n=O(e);return C.domain=this.#v(e),C.ranks=t,this.#b(C),n}),{updateDomain:A,updateRange:k,updateViewport:D}}#v(e){let t=e.length===3?e[0]+e[1]:e[0];return[t,e.length===3?t+e[2]:e[1]]}#y(e){let t=this.#s.get(e);if(!t)throw Error(`Scale "${e}" was created without grouping gaps.`);if(!(`writeGeometry`in t))throw Error(`Update grouping gaps on the shared scale for "${e}".`);return t}updateGapPositions(e,t){let n=this.#y(e),r=We(t);if(Ue(r,n.cuts))return!1;n.cuts=r;let i=this.#x();return this.#b(n),i}updateGapWidth(e,t){let n=this.#y(e);n.width=Ve(t),this.#b(n)}#b(e){let{width:t,cuts:n,domain:r,ranks:i,geometry:a,writeGeometry:o}=e;He(a,t,n,r[0],r[1],i),o(a)}subscribeSharedScales(e){for(let[t,n]of this.#l){let r=(r,i)=>{let a=i&&this.#x();if(r)for(let e of n)a=this.#w(e,t.scale.domain)||a;e(a,r||i)};t.listeners.add(r),this.#c.push(()=>t.listeners.delete(r))}}#x(){let e=[],t=[];for(let[n,{cuts:r}]of this.#s){let i=t.find(e=>Ue(e.cuts,r)),a=i?.offset??e.length;if(!i)for(let t of r)e.push(Math.floor(t/4096),t%4096);t.push({name:n,offset:a,cuts:r})}let n=new Uint32Array(e.length?e:[0,0]);return this.#p(`gapCuts`,n,e=>{for(let n of t)this.#f(`gapTable_`+n.name,[e+n.offset,n.cuts.length])})}#S(e,t,n,r){let i=t,a;if(pr(i))a=Yn(i);else{if(!dr(i))throw Error(`Interpolated color scale on "${e}" requires a color range.`);let t=i;if(n!==void 0&&t.length!==n)throw Error(`Scale on "${e}" expects ${n} range entries, got ${t.length}.`);a=Yn(t,{interpolate:r})}return this.#C(e,a)}#C(e,t){let n=this.#h(e),r=n.rangeTexture,i=!r,a=i?this.#e.createTexture({label:P(this.#t,`scale ${e} range texture`),size:{width:t.width,height:t.height,depthOrArrayLayers:1},format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}):r.texture;return Wn(this.#e,a,t),n.rangeTexture={texture:a,sampler:r?.sampler??this.#e.createSampler({label:P(this.#t,`scale ${e} range sampler`)}),width:t.width,height:t.height,format:t.format},i}#w(e,t){let n=this.#T(t);return this.#E(e,n.table,n.length)}#T(e){if(e.length===0)return{table:new Uint32Array([Ke,0]),length:0};let{table:t}=Xe(e.map((e,t)=>[e,t]));return{table:t,length:e.length}}#E(e,t,n){return this.#f(Ht+e,n),this.#p(`domainMap_`+e,t,n=>{this.#f(Rt+e,[n,t.length/2])})}#D(e,t,n){if(t===1){let t=e;return n===`u32`?new Uint32Array(t):n===`i32`?new Int32Array(t):new Float32Array(t)}let r=new Float32Array(e.length*4);for(let t=0;t<e.length;t++)r.set(e[t],t*4);return r}#O(e,t,n){return this.#f(Bt+e,n),this.#p(`range_`+e,t,t=>{this.#f(Lt+e,t)})}destroy(){for(let e of this.#a.values())e.rangeTexture?.texture.destroy();this.#u?.destroy(),this.#u=null,this.#d.clear(),this.#a.clear(),this.#o.clear();for(let e of this.#c)e();this.#c.length=0,this.#l.clear(),this.#s.clear()}};function gr(e){if(!e||!tr(e).resources.supportsPiecewise)return!1;let t=Array.isArray(e.domain)?e.domain.length:0,n=Array.isArray(e.range)?e.range.length:0;return t>2||n>2}function _r(e){return e===`u32`?`u32`:e===`i32`?`i32`:`f32`}function vr(e){return En(e)?`fragment`:e.data==null?e.value!=null||e.default!=null?`value`:`missing`:`series`}function yr(e,t){let n=vr(t),r=tr(t.scale),i=nr(t.scale),a=t.components??1,o=_r(t.type),s=a===1?ir(r,o):`f32`,c=n===`series`||n===`fragment`||i===`identity`?a:1,l=t.inputComponents??c,u=t.scale?.range,d=pr(u),f=dr(u),p=d||t.scale?.interpolate!==void 0||f,m=mr(t.scale,a),h=gr(t.scale),g=rr(r,h),_=i!==`identity`||h||m||a!==l,v=g.needsOrdinalRange,y=g.needsDomainMap,b=r.continuous,x=r.vectorOutput??`never`,S=a>1&&l===1&&i!==`identity`&&(x===`always`||x===`interpolated`&&p);return{name:e,channel:t,sourceKind:n,scaleType:i,scaleDef:r,outputComponents:a,inputComponents:l,scalarType:o,outputScalarType:s,useRangeTexture:m,isPiecewise:h,needsScaleFunction:_,needsOrdinalRange:v,needsDomainMap:y,stopKind:g.stopKind,interpolateEnabled:p,allowsScalarToVector:S,isContinuousScale:b,rangeIsFunction:d,rangeIsColor:f}}function br(e){return e===`f32`||e===`u32`||e===`i32`}function xr(e,t,n){if(t.scale?.viewport!=null&&t.scale.type!==`band`)return`Scale viewport on "${e}" requires a band scale.`;let{scaleType:r,outputComponents:i,inputComponents:a,allowsScalarToVector:o,isContinuousScale:s,rangeIsFunction:c,rangeIsColor:l,isPiecewise:u,needsDomainMap:d,scalarType:f,outputScalarType:p,scaleDef:m,interpolateEnabled:h}=n,g=m?.vectorOutput??`never`,_=g===`always`||g===`interpolated`&&h,v=_&&o;if(i>1&&!(i===1||(r===`identity`?a===i:_)))return`Channel "${e}" uses vector components but scale "${r}" only supports scalars.`;if(c&&!s)return`Channel "${e}" only supports function ranges with continuous scales.`;if(c&&i!==4)return`Channel "${e}" requires vec4 outputs when using function ranges.`;if(t.scale?.interpolate!==void 0){if(!l)return`Channel "${e}" requires a color range when interpolate is set.`;if(!s)return`Channel "${e}" only supports color interpolation with continuous scales.`;if(i!==4)return`Channel "${e}" requires vec4 outputs when interpolate is set.`}if(s&&!c&&l&&i!==4)return`Channel "${e}" requires vec4 outputs when using color ranges.`;let y=m?.input??`any`;if(y===`numeric`&&!br(f))return`Channel "${e}" requires numeric input for "${r}" scale.`;if(y===`u32`&&f!==`u32`)return`Channel "${e}" requires u32 input for "${r}" scale.`;if(i>1&&f!==`f32`&&!v)return`Only f32 vectors are supported for "${e}" right now.`;let b=a===2&&i===1&&f===`u32`&&!!m?.allowsPackedScalarInput;return a>1&&f!==`f32`&&!b?`Only f32 vectors are supported for "${e}" input data.`:a!==i&&!v&&!b?`Channel "${e}" only supports mismatched input/output components when mapping scalars to vectors.`:m?.validate?.({name:e,channel:t,scaleType:r,outputComponents:i,inputComponents:a,scalarType:f,outputScalarType:p,isPiecewise:u,needsDomainMap:d,allowsScalarToVector:o,isContinuousScale:s,rangeIsFunction:c,rangeIsColor:l})||null}function Sr(e){return Array.isArray(e)&&e.length===2&&typeof e[0]==`number`&&typeof e[1]==`number`}var Cr=[0,0],wr=[0,0,0,0];function Tr(e,t,n,r){if(!t||typeof t.component!=`string`||!t.component)throw Error(`Interval selection "${e}" projections require a component.`);let i=`position`in t;if(i&&!r)throw Error(`Cell positions require a raster mark.`);let a=i?t.position:t.input,o=i?a+`2`:t.secondaryInput,s=i?void 0:t.hitTest,c=i?[`component`,`position`]:[`component`,`input`,`secondaryInput`,`hitTest`];if(typeof a!=`string`||!a||Object.keys(t).some(e=>!c.includes(e))||i&&![`x`,`y`].includes(a))throw Error(`Interval selection "${e}" has an invalid projection.`);let l=n(a,i);if(r&&!i&&l.scalarType!==`f32`)throw Error(`Raster field interval projections require a Float32Array.`);let u=l.inputComponents===2&&l.scalarType===`u32`;if(l.inputComponents!==1&&!u)throw Error(`Interval selection "${e}" requires a scalar or packed numeric input "${a}".`);if(o!==void 0){let t=n(o,i);if(t.inputComponents!==l.inputComponents||!i&&t.scalarType!==l.scalarType)throw Error(`Interval selection "${e}" requires matching representations for inputs "${a}" and "${o}".`)}if(s!==void 0&&(!o||![`intersects`,`encloses`,`endpoints`].includes(s)))throw Error(`Interval selection "${e}" has an invalid hit-test mode.`);return{...t,hitTest:s??`intersects`,scalarType:i&&!u?`f32`:l.scalarType,inputComponents:u?2:1}}function Er(e,t){return e.component===t.component?`position`in e?`position`in t&&e.position===t.position:`input`in t&&e.input===t.input&&e.secondaryInput===t.secondaryInput&&e.hitTest===(t.hitTest??`intersects`):!1}function Dr(e,t){if(!t||typeof t.selection!=`string`||!t.selection||![`single`,`multi`,`interval`].includes(t.type))throw Error(`Selection predicates require a named selection and type.`);if(t.type===`interval`&&`components`in t&&(!Array.isArray(t.components)||t.components.length===0||t.components.some(e=>typeof e!=`string`||!e)||new Set(t.components).size!==t.components.length))throw Error(`Interval selection "${t.selection}" requires distinct components.`);let n=e.get(t.selection);if(n){if(n.type!==t.type)throw Error(`Selection "${t.selection}" must keep a single type.`);if(t.type===`interval`&&`components`in t){if(n.declaredComponents&&(n.declaredComponents.length!==t.components.length||n.declaredComponents.some(e=>!t.components.includes(e))))throw Error(`Selection "${t.selection}" must keep the same components.`);n.declaredComponents=Array.from(t.components);for(let e of t.components)n.components?.includes(e)||n.components?.push(e)}return n}let r={name:t.selection,type:t.type,membershipUsed:!1};return t.type===`interval`&&(r.components=`components`in t?Array.from(t.components):[],`components`in t&&(r.declaredComponents=Array.from(t.components)),r.representations=new Map,r.projections=[]),e.set(r.name,r),r}function Or(e,t,n,r){if(e){if(`all`in e||`any`in e)for(let i of`all`in e?e.all:e.any)Or(i,t,n,r);else if(`not`in e)Or(e.not,t,n,r);else if(`selectionActive`in e)Dr(t,e.selectionActive);else if(`selection`in e){let i=Dr(t,e);if(i.membershipUsed=!0,e.type===`multi`){let t=e.input??`uniqueId`,r=n(t);if(r.scalarType!==`u32`||r.inputComponents!==1)throw Error(`Multi selection "${e.selection}" requires a scalar u32 input "${t}".`);if(i.input&&i.input!==t)throw Error(`Multi selection "${e.selection}" must keep one input binding.`);i.input=t}if(e.type!==`interval`)return;if(!Array.isArray(e.projections)||!e.projections.length)throw Error(`Interval selection "${e.selection}" must specify non-empty projections.`);for(let t of e.projections){let a=Tr(e.selection,t,n,r);i.components?.includes(a.component)||i.components?.push(a.component);let{component:o,scalarType:s,inputComponents:c}=a,l=i.representations.get(o);if(l&&(l.scalarType!==s||l.inputComponents!==c))throw Error(`WebGPU interval selection "${e.selection}" component "${o}" uses incompatible comparison types (${l.scalarType} × ${l.inputComponents} and ${s} × ${c}). Use inputs with the same type and component count on this mark.`);i.representations.set(o,{scalarType:s,inputComponents:c}),i.projections.some(e=>Er(e,a))||i.projections?.push(a)}}}}function kr(e,t,n,r,i){let a=new Map,o=(e,n)=>{let r=i&&!n?i.fields.get(e)?.name:e,a=t.get(r);if(!a)throw Error(`Selection references unknown input "${e}".`);return a};for(let t of Object.values(e))for(let e of t.conditions??[])Or(e.when,a,o,i);Or(n,a,o,i),Or(r?.when,a,o,i);for(let e of a.values())if(e.declaredComponents&&e.components?.some(t=>!e.declaredComponents?.includes(t)))throw Error(`Selection "${e.name}" projects an undeclared component.`);if(!e.uniqueId&&Array.from(a.values()).some(e=>e.membershipUsed&&e.type===`single`))throw Error(`Selections of type "single" require the "uniqueId" channel.`);return a}function Ar(e,t){return`all`in e||`any`in e?(`all`in e?e.all:e.any).some(e=>Ar(e,t)):`not`in e?Ar(e.not,t):`selectionActive`in e?e.selectionActive.selection===t:e.selection===t}var jr=class{#e;#t;#n;#r;#i;#a=new Map;constructor({device:e,channels:t,analysisByChannel:n,visibleWhen:r,cellPredicates:i,order:a,label:o=`mark`,setUniformValue:s}){this.cellPredicates=!!i,this.#e=e,this.#t=o,this.#n=s,this.#r=kr(t,n,r,a,i),this.#i=new Map(Array.from(this.#r.values()).filter(e=>a&&Ar(a.when,e.name)).map(e=>[e.name,!1])),this.orderActive=!1}#o(e,t){this.#i.has(e)&&(this.#i.set(e,t),this.orderActive=this.#i.values().some(Boolean))}get selectionDefs(){return Array.from(this.#r.values())}addSelectionUniforms(e){for(let t of this.#r.values())if(t.type===`single`)e.push({name:$t+t.name,type:`u32`,components:1});else if(t.type===`interval`)for(let[n,r]of(t.components??[]).entries()){e.push({name:an(t.name,n),type:`u32`,components:1});let i=t.representations?.get(r);i&&e.push({name:on(t.name,n),type:i.scalarType,components:i.inputComponents===2?4:2})}else if(t.type===`multi`)e.push({name:en+t.name,type:`u32`,components:1});else throw Error(`Selection "${t.name}" has unsupported type "${t.type}".`)}getExtraResourceDefs(){let e=[];for(let t of this.#r.values()){if(t.type!==`multi`)continue;let n=tn+t.name;e.push({name:n,kind:`buffer`,role:`extraBuffer`,wgslName:n,wgslType:`array<HashEntry>`,bufferType:`read-only-storage`,visibility:this.cellPredicates?`fragment`:`vertex`})}return e}initializeSelections(e){for(let t of this.#r.values())this.updateSelection(t,t.type===`single`?0:t.type===`interval`?{}:new Uint32Array,e)}updateSelection(e,t,n){let{name:r,type:i}=e;if(i===`single`){let e=t;this.#n($t+r,e),this.#o(r,e!==0)}else if(i===`interval`){let n=t??{},i=e.components??[];for(let e of Object.keys(n))if(!i.includes(e))throw Error(`Selection "${r}" cannot update unknown component "${e}".`);let a=i.map(t=>{let i=Object.hasOwn(n,t),a=n[t];if(i&&a!==null&&!Sr(a))throw Error(`Selection "${r}" component "${t}" requires two numeric bounds or null.`);let o=a!=null,s=e.representations?.get(t);return{active:o,bounds:s?o?s.inputComponents===2?at(a):a:s.inputComponents===2?wr:Cr:void 0}}),o=!0;for(let[e,{active:t,bounds:n}]of a.entries())o&&=t,this.#n(an(r,e),+!!t),n&&this.#n(on(r,e),n);this.#o(r,o)}else if(i===`multi`){let e=t,i=tn+r,a=this.#a.get(r),o=a?.buffer.size/(Uint32Array.BYTES_PER_ELEMENT*2),{table:s,size:c}=Ye(e,o!==void 0&&e.length/o<=.6?{capacity:o}:void 0);if(Kn(this.#e,s.byteLength,this.#t+` selection `+r),this.#n(en+r,c),this.#o(r,c>0),!a||a.buffer.size<s.byteLength){let e=this.#e.createBuffer({label:P(this.#t,`selection ${r}`),size:s.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return n.set(i,e),this.#a.set(r,{buffer:e}),a?.buffer.destroy(),this.#e.queue.writeBuffer(e,0,z(s)),!0}this.#e.queue.writeBuffer(a.buffer,0,z(s))}else throw Error(`Selection "${r}" has unsupported type.`);return!1}};function Mr(e,t){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`Predicate nodes must be objects.`);let n=e,r=Object.keys(n),i=[`compare`,`selection`,`selectionActive`,`all`,`any`,`not`].filter(e=>Object.hasOwn(n,e));if(i.length!==1)throw Error(`Predicate nodes must specify exactly one variant.`);let a=i[0];if(a===`all`||a===`any`){let e=n[a];if(!Array.isArray(e)||e.length===0)throw Error(`Predicate ${a} nodes must not be empty.`);if(r.length!==1)throw Error(`Predicate ${a} nodes cannot mix variants or leaf properties.`);e.forEach(e=>Mr(e,t))}else if(a===`not`){if(r.length!==1)throw Error(`Predicate not nodes cannot mix variants or leaf properties.`);Mr(n.not,t)}else if(a===`compare`){if(!t)throw Error(`Selection predicates cannot contain comparisons.`);if(r.some(e=>![`compare`,`left`,`right`].includes(e)))throw Error(`Comparison predicates cannot mix variants or leaf properties.`)}else if(a===`selectionActive`){let e=n.selectionActive;if(!e||typeof e!=`object`||r.length!==1)throw Error(`Selection activity requires a state reference.`);let t=e;if(typeof t.selection!=`string`||!t.selection)throw Error(`Selection activity requires a selection name.`);let i=t.type===`interval`;if(i){if(!Array.isArray(t.components)||!t.components.length||t.components.some(e=>typeof e!=`string`||!e)||new Set(t.components).size!==t.components.length)throw Error(`Interval selection activity requires distinct components.`)}else if(t.type!==`single`&&t.type!==`multi`)throw Error(`Selection activity has an invalid type.`);let a=i?[`selection`,`type`,`components`]:[`selection`,`type`];if(Object.keys(t).some(e=>!a.includes(e)))throw Error(i?`Interval selection activity has unsupported properties.`:`Selection activity has unsupported properties.`)}else{if(typeof n.selection!=`string`||!n.selection)throw Error(`Selection predicates require a selection name.`);if(n.empty!==void 0&&typeof n.empty!=`boolean`)throw Error(`Selection empty policy must be boolean.`);let e=n.type===`interval`;if(e){if(!Array.isArray(n.projections)||n.projections.length===0)throw Error(`Interval selections require non-empty projections.`)}else if(n.type!==`single`&&n.type!==`multi`||Object.hasOwn(n,`projections`))throw Error(`Selection predicates have an invalid type or projections.`);let t=e?[`selection`,`type`,`projections`,`empty`]:n.type===`multi`?[`selection`,`type`,`input`,`empty`]:[`selection`,`type`,`empty`];if(n.type===`multi`&&n.input!==void 0&&(typeof n.input!=`string`||!n.input))throw Error(`Multi selection input must be a nonempty string.`);if(r.some(e=>!t.includes(e)))throw Error(e?`Interval selection predicates cannot mix variants or leaf properties.`:`Selection predicates cannot mix variants or leaf properties.`)}return e}function Nr(e,t=!0){return e===void 0?void 0:Mr(e,t)}function Pr(e){return e===void 0?void 0:Mr(e,!1)}function Fr(e,t,n){if(`all`in e||`any`in e){let r=`all`in e?`&&`:`||`;return`(${(`all`in e?e.all:e.any).map(e=>Fr(e,t,n)).join(` ${r} `)})`}if(`not`in e)return`(!${Fr(e.not,t,n)})`;if(`compare`in e){if(!n)throw Error(`Comparisons are only available in visibility predicates.`);return n(e)}let r=`selectionActive`in e?e.selectionActive:e,i=t.get(r.selection);if(!i||i.type!==r.type)throw Error(`Predicate references unknown or incompatible selection "${r.selection}".`);if(`selectionActive`in e)return`(!${rn}${i.name}(i))`;if(e.type===`interval`){let t=e.projections.map(e=>{let t=i.projections?.findIndex(t=>Er(t,e));if(t===void 0||t<0)throw Error(`Selection "${i.name}" has an unknown projection.`);return`${nn}${i.name}_p${t}(i)`}),n=`${rn}${i.name}(i)`;return`(select(${t.join(` && `)}, ${e.empty===!1?`false`:`true`}, ${n}))`}return`${nn}${i.name}(i, ${e.empty===!1?`false`:`true`})`}function Ir(e){return`u_scalar_${e}`}function Lr({predicate:e,channelIRs:t,channelNames:n,inputNames:r,scalarSlots:i,selectionDefs:a,functionName:o=`isInstanceVisible`}){let s=new Map(t.map(e=>[e.name,e])),c=new Map(a.map(e=>[e.name,e]));function l(e){if(!e||typeof e!=`object`)throw Error(`Visibility predicate operands must be objects.`);let t=Object.keys(e);if(t.length!==1)throw Error(`Visibility predicate operands must specify exactly one namespace.`);let a=t[0],o=e[a];if(typeof o!=`string`||!o)throw Error(`Visibility predicate ${a} operands require a name.`);if(a===`slot`){let e=i[o];if(!e)throw Error(`Visibility predicate references unknown slot "${o}".`);return{expression:`params.${Ir(o)}`,type:e.type}}if(a===`channel`&&n.has(o)||a===`input`&&r.has(o)){let e=s.get(o);if(!e||e.inputComponents!==1)throw Error(`Visibility predicate input "${o}" must be scalar.`);return{expression:e.rawValueExpr,type:e.scalarType}}throw Error(`Visibility predicate references unknown ${a} "${o}".`)}function u(e){if(![`<`,`<=`,`>`,`>=`].includes(e.compare))throw Error(`Visibility predicate has unsupported comparison "${e.compare}".`);let t=l(e.left),n=l(e.right);if(t.type!==n.type)throw Error(`Visibility predicate comparison types must match: ${t.type} and ${n.type}.`);return`(${t.expression} ${e.compare} ${n.expression})`}return`
fn ${o}(i: u32) -> bool {
    return ${e?Fr(e,c,u):`true`};
}
`}function Rr({channels:e,context:t}){let n={},r=new Map,{channelSpecs:i}=t;for(let a of Object.keys(i)){let i=Br({name:a,configChannel:e?.[a],context:t});i&&(n[a]=i.channel,r.set(a,i.analysis))}return Vr(n,r,t),{channels:n,analysisByChannel:r}}function zr(e,t,n){let r=t,i=t.scale;if(lt(i)){let t=ct.get(i);if(!t||t.renderer!==n||(r.components??1)!==1)throw Error(`Invalid shared scale for "${e}".`);r.sharedScale=i,i=t.scale}let{band:a,gapAxis:o,gapPeer:s,gapBefore:c}=r;return i&&(r.sharedScale||a!==void 0||o!==void 0||s!==void 0||c!==void 0)&&(r.scale={...i,band:a??i.band,gapAxis:o??i.gapAxis,gapPeer:s??i.gapPeer,gapBefore:c??i.gapBefore}),r}function Br({name:e,configChannel:t,context:n}){let{channelSpecs:r}=n,i=r[e],a=zr(e,{type:i.type,components:i.components,scale:i.scale,value:i.default,...t},n.renderer),o=Dn(a)||!!En(a);if(a.components||=1,o&&!a.inputComponents&&(a.inputComponents=(a.scale?.type??`identity`)===`identity`?a.components:1),o&&(t?.value!==void 0||t?.default!==void 0))throw Error(`Channel "${e}" must not specify both data and value.`);return o&&(delete a.value,delete a.default),!o&&a.value===void 0&&(a.value=a.default??i.default),i.optional&&!o&&!On(a)?null:{channel:a,analysis:Ur(e,a,n)}}function Vr(e,t,n){let r=0;for(let[i,a]of Object.entries(e)){let o=a.conditions??[];if(!o.length)continue;let s=[];for(let a of o){let o={...a,when:a.when};if(!(`channel`in a)||!a.channel){s.push(o);continue}let c=`${i}__cond${r++}`,l=Hr({name:i,analysisName:c,configChannel:a.channel,context:n});e[c]=l.channel,t.set(c,l.analysis),s.push({...o,channelName:c})}a.conditions=s}}function Hr({name:e,analysisName:t,configChannel:n,context:r}){let{channelSpecs:i}=r,a=zr(e,{...n??{}},r.renderer),o=Dn(a)||!!En(a);if(a.conditions!==void 0)throw Error(`Channel "${e}" conditions must not nest other conditions.`);if(a.default!==void 0)throw Error(`Channel "${e}" conditions must not include defaults.`);if(a.components||=i[e]?.components??1,o&&!a.inputComponents&&(a.inputComponents=(a.scale?.type??`identity`)===`identity`?a.components:1),o&&a.value!==void 0)throw Error(`Channel "${e}" conditions must not specify both data and value.`);if(!o&&a.value===void 0)throw Error(`Channel "${e}" conditions must specify either data or value.`);if(o&&(delete a.value,delete a.default),o&&!a.type)throw Error(`Channel "${e}" conditions require a series data type.`);return{channel:a,analysis:Ur(e,a,r,t)}}function Ur(e,t,n,r=e){let{channelSpecs:i}=n;if(!Object.hasOwn(i,e))throw Error(`Unknown channel: ${e}`);let a=i[e];if(a?.components&&t.components!==a.components)throw Error(`Channel "${e}" must use ${a.components} components`);let o=yr(r,t),{scaleDef:s,outputComponents:c,sourceKind:l}=o,u=(s.allowsU32InputOverride===!0&&a?.type===`f32`&&t.type===`u32`||s.allowsF32InputOverride===!0&&a?.type===`u32`&&t.type===`f32`)&&(c===1||c===4);if(a?.type&&t.type&&t.type!==a.type&&!u)throw Error(`Channel "${e}" must use type "${a.type}"`);if(l===`missing`){if(a.optional)return o;throw Error(`Channel "${e}" must specify either data or value.`)}if((l===`series`||l===`fragment`)&&!t.type)throw Error(`Channel "${e}" requires a series data type.`);if(t.components&&![1,2,4].includes(t.components))throw Error(`Invalid component count for "${e}"`);if(t.inputComponents&&![1,2,4].includes(t.inputComponents))throw Error(`Invalid input component count for "${e}"`);let d=xr(e,t,o);if(d)throw Error(d);if(t.conditions!==void 0&&!Array.isArray(t.conditions))throw Error(`Channel "${e}" conditions must be an array.`);if(Array.isArray(t.conditions))for(let n of t.conditions){if(!n||typeof n!=`object`)throw Error(`Channel "${e}" has an invalid condition entry.`);if(!n.when||typeof n.when!=`object`)throw Error(`Channel "${e}" conditions require a "when" predicate.`);let{when:t,value:r}=n;if(Pr(t),n.channel){if(r!==void 0)throw Error(`Channel "${e}" conditions must not specify both channel and value.`);let t=n.channel;if(!t||typeof t!=`object`)throw Error(`Channel "${e}" conditions must include a channel config.`)}else{if(r===void 0)throw Error(`Channel "${e}" conditions require a value.`);if(o.outputComponents===1){if(typeof r!=`number`)throw Error(`Channel "${e}" conditions require scalar values.`)}else if(!kn(r)||r.length!==o.outputComponents)throw Error(`Channel "${e}" conditions require ${o.outputComponents}-component values.`)}}return o}var Wr=`

fn getDiscreteColor(s: texture_2d<f32>, index: i32) -> vec4<f32> {
    let size = textureDimensions(s).x;
    let ix = i32(u32(index) % size);
    return textureLoad(s, vec2<i32>(ix, 0), 0).rgba;
}

fn getInterpolatedColor(s: texture_2d<f32>, samp: sampler, unitValue: f32) -> vec4<f32> {
    return textureSampleLevel(s, samp, vec2<f32>(unitValue, 0.0), 0.0).rgba;
}

fn clampToRange(value: f32, range: vec2<f32>) -> f32 {
    return clamp(value, min(range.x, range.y), max(range.x, range.y));
}

fn clampToDomain(value: f32, domain: vec2<f32>) -> f32 {
    return clamp(value, min(domain.x, domain.y), max(domain.x, domain.y));
}

// Matches Math.round, which d3-interpolate uses for rangeRound. Negative half
// ties round toward positive zero.
fn roundLikeD3(value: f32) -> f32 {
    return floor(value + 0.5);
}

// Uniform arrays must use 16-byte elements, so scalar pairs are packed into vec4 slots.
fn readPacked2(values: array<vec4<f32>, 2>) -> vec2<f32> {
    return vec2<f32>(values[0].x, values[1].x);
}

fn readPacked3(values: array<vec4<f32>, 3>) -> vec3<f32> {
    return vec3<f32>(values[0].x, values[1].x, values[2].x);
}

// Using max to prevent the shader compiler from wrecking the precision.
// Otherwise the compiler could optimize the expression into a form that
// does premature rounding. globals.uZero is a uniform (always 0.0) to
// keep the division from constant folding.
fn stableSub(a: f32, b: f32) -> f32 {
    let inf = 1.0 / globals.uZero;
    return max(a - b, -inf);
}
`;function Gr(e){let t=new Set,n=new Set,r=[];function i(e){if(!n.has(e)){if(t.has(e))throw Error(`Scale WGSL dependency cycle: ${e.type}`);t.add(e);for(let t of e.wgslDeps??[])i(t);e.wgsl&&r.push(e.wgsl),t.delete(e),n.add(e)}}for(let t of e)i(t);return`${Wr}\n${r.join(`
`)}`}var Kr=`

const HASH_EMPTY_KEY: u32 = 0xffffffffu;
const HASH_NOT_FOUND: u32 = 0xffffffffu;

struct HashEntry {
    key: u32,
    value: u32,
};

// 32-bit integer hash for u32 keys. Keep in sync with JS hash32.
fn hash32(key: u32) -> u32 {
    var v = key;
    v ^= v >> 16u;
    v *= 0x7feb352du;
    v ^= v >> 15u;
    v *= 0x846ca68bu;
    v ^= v >> 16u;
    return v;
}
`;function qr(e){return`hashLookup_${e}`}function Jr(e,t){return`
fn ${qr(e)}(key: u32, maxProbes: u32) -> u32 {
    let size = ${t?.capacity??`arrayLength(&${e})`};
    if (size == 0u) {
        return HASH_NOT_FOUND;
    }
    let mask = size - 1u;
    var index = hash32(key) & mask;
    for (var probe = 0u; probe < maxProbes; probe += 1u) {
        let entry = ${t?`HashEntry(${t.buffer}[${t.offset} + index * 2u], ${t.buffer}[${t.offset} + index * 2u + 1u])`:`${e}[index]`};
        if (entry.key == key) {
            return entry.value;
        }
        if (entry.key == HASH_EMPTY_KEY) {
            return HASH_NOT_FOUND;
        }
        index = (index + 1u) & mask;
    }
    return HASH_NOT_FOUND;
}
`}function Yr(e,t){let n=[],r=!0,i=[];for(let[a,o]of e.split(/\r?\n/).entries()){let e=o.trim();if(!e.startsWith(`#`)){r&&i.push(o);continue}let s=e.match(/^#([A-Za-z]+)\b(.*)$/);if(!s)throw Qr(a,`Malformed directive`);let[,c,l]=s,u=l.trim();if(c===`if`){let e=Xr(u,t);n.push({parentActive:r,condition:e,elseSeen:!1}),r&&=e}else if(c===`else`){if(u)throw Qr(a,`#else does not accept an argument`);let e=n.at(-1);if(!e)throw Qr(a,`#else has no matching #if`);if(e.elseSeen)throw Qr(a,`#if block contains more than one #else`);e.elseSeen=!0,r=e.parentActive&&!e.condition}else if(c===`endif`){if(u)throw Qr(a,`#endif does not accept an argument`);let e=n.pop();if(!e)throw Qr(a,`#endif has no matching #if`);r=e.parentActive}else throw Qr(a,`Unsupported directive #${c}`)}if(n.length)throw Error(`Unterminated shader #if block.`);return i.join(`
`)}function Xr(e,t){let n=Zr(e),r=0,i=()=>n[r],a=()=>n[r++];function o(){if(i()===`!`)return a(),!o();if(i()===`(`){a();let e=c();if(a()!==`)`)throw Error(`Expected ")" in shader condition.`);return e}if(a()!==`defined`||a()!==`(`)throw Error(`Expected defined(NAME) in shader condition.`);let e=a();if(!e||!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))throw Error(`Expected a symbol name in defined(NAME).`);if(a()!==`)`)throw Error(`Expected ")" after shader symbol name.`);return t.has(e)}function s(){let e=o();for(;i()===`&&`;){a();let t=o();e&&=t}return e}function c(){let e=s();for(;i()===`||`;){a();let t=s();e||=t}return e}if(!n.length)throw Error(`Shader #if requires a condition.`);let l=c();if(r!==n.length)throw Error(`Unexpected token "${n[r]}" in shader condition.`);return l}function Zr(e){let t=[],n=/defined|[A-Za-z_][A-Za-z0-9_]*|&&|\|\||!|\(|\)/gy,r=0;for(;r<e.length;){if(/\s/.test(e[r])){r+=1;continue}n.lastIndex=r;let i=n.exec(e);if(!i)throw Error(`Unexpected token near "${e.slice(r)}" in shader condition.`);t.push(i[0]),r=n.lastIndex}return t}function Qr(e,t){return Error(`${t} at shader line ${e+1}.`)}function $r(e,t,n){if(typeof n!=`number`&&!kn(n))throw Error(`WGSL literals require a numeric scalar or vector.`);let r=e===`u32`?`u32`:e===`i32`?`i32`:`f32`,i=t=>{let n=Number(t??0);return e===`u32`?`u32(${Math.trunc(n)})`:e===`i32`?`i32(${Math.trunc(n)})`:Number.isInteger(n)?`${n}.0`:`${n}`};if(t===1)return i(typeof n==`number`?n:n[0]);let a=typeof n==`number`?[n]:n;return`vec${t}<${r}>(${Array.from({length:t},(e,t)=>i(a[t])).join(`, `)})`}var ei={BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1}.DEV??!1;function ti({name:e,scaleDef:t,functionName:n,rawValueExpr:r,scalarType:i,inputComponents:a,outputComponents:o,outputScalarType:s,scaleConfig:c,sharedScaleName:l,domainMapName:u=null,useRangeTexture:d=!1}){let f=Array.isArray(c?.domain)?c.domain.length:0,p=Array.isArray(c?.range)?c.range.length:0,m=gr(c);if(d&&o!==4)throw Error(`Channel "${e}" requires vec4 output when using interpolate textures.`);let h=c?.round===!0&&o===1&&!d,g={name:e,functionName:n,scaleConfig:c,sharedScaleName:l,rawValueExpr:r,inputScalarType:i,inputComponents:a,outputComponents:o,outputScalarType:s,clamp:c?.clamp===!0,round:h,domainLength:f,rangeLength:p,isPiecewise:m,domainMapName:u,useRangeTexture:d};return t.emit(g)}function ni({compiledChannels:e,uniformLayout:t,shaderBody:n,packedSeriesLayout:r,selectionDefs:i=[],visibleWhen:a,order:o,scalarSlots:s={},extraResources:c=[],placementIndex:l}){let{channels:u,channelIRs:d,channelNames:f,inputNames:p,cellPredicates:m}=e,h=l&&`source`in l&&l.source===`draw`,g=[],_=[],v=[],y=[],b=[],x=[],S=[];function C(e,t=e.name){return`fn ${Gt}${t}(i: u32) -> ${e.outputComponents===1?e.outputScalarType:`vec${e.outputComponents}<f32>`} { return ${e.rawValueExpr}; }`}let w=1,T=GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE,E=d.filter(e=>e.sourceKind===`series`),D=d.filter(e=>e.needsOrdinalRange),O=d.filter(e=>e.needsDomainMap),k=d.filter(e=>Re(e.channel.scale)),A=k.length>0;if(A||D.length||O.length){let e=w++,t=d.some(e=>e.sourceKind===`fragment`&&(e.needsDomainMap||e.needsOrdinalRange));g.push({binding:e,visibility:T|(t?GPUShaderStage.FRAGMENT:0),buffer:{type:`read-only-storage`}}),_.push({name:`scaleTables`,role:`scaleTables`}),v.push(`@group(1) @binding(${e}) var<storage, read> scaleTables: array<u32>;`)}let ee=d.filter(e=>e.useRangeTexture),te=new Set(t.map(({name:e})=>e)),ne=new Map(d.map(e=>[e.name,e])),re=e=>ne.get(m?m.fields.get(e)?.name:e),ie=new Map(i.map(e=>[e.name,e])),ae={channelIRs:d,channelNames:f,inputNames:p,scalarSlots:s,selectionDefs:i},oe=Lr({...ae,predicate:a,functionName:o||A?`isInstanceVisibleBase`:`isInstanceVisible`}),se=o?Lr({...ae,predicate:o.when,functionName:`isInstanceOrderMatch`}):``,ce=k.map(({name:e,channel:t,sharedScaleName:n})=>{let{geometry:r,placement:i}=ze(e,t.scale,n);return`groupingGapsFit(${R(e,n)}, ${r}, ${i})`}),le=o||A?`
fn isInstanceVisible(i: u32) -> bool {
    if (!isInstanceVisibleUnordered(i)) { return false; }
    ${o?`
    if (globals.orderPass == 0u) { return true; }
    let matches = isInstanceOrderMatch(i);
    return ((globals.orderPass & 3u) == 1u && matches) ||
        ((globals.orderPass & 3u) == 2u && !matches);
    `:`return true;`}
}

fn isInstanceVisibleUnordered(i: u32) -> bool {
    if (!isInstanceVisibleBase(i)) { return false; }
    ${A?`if (!(${ce.join(` && `)})) { return false; }`:``}
    return true;
}
`:``;function ue(e){let t=`${nn}${e.name}`,n=ne.get(`uniqueId`);if(ei&&e.type===`single`&&e.membershipUsed!==!1&&!n)throw Error(`Selection "${e.name}" requires a uniqueId channel.`);switch(e.type){case`single`:return`
fn ${t}(i: u32, allowEmpty: bool) -> bool {
    let selected = u32(params.${$t}${e.name});
    if (allowEmpty && selected == 0u) { return true; }
    if (selected == 0u) { return false; }
    let id = ${n?.rawValueExpr??`0u`};
    return id == selected;
}
fn ${rn}${e.name}(i: u32) -> bool {
    return params.${$t}${e.name} == 0u;
}
`;case`multi`:{let n=re(e.input??`uniqueId`),r=tn+e.name,i=qr(r);return`
fn ${t}(i: u32, allowEmpty: bool) -> bool {
    let count = u32(params.${en}${e.name});
    if (allowEmpty && count == 0u) { return true; }
    if (count == 0u) { return false; }
    let id = ${n?.rawValueExpr??`0u`};
    return ${i}(id, arrayLength(&${r})) != HASH_NOT_FOUND;
}
fn ${rn}${e.name}(i: u32) -> bool {
    return params.${en}${e.name} == 0u;
}
`}case`interval`:{let n=e.components??[],r=(e.projections??[]).map((r,i)=>{let a=n.indexOf(r.component),{value:o,secondary:s,readPackedBound:c=e=>e}=`position`in r?m.position(r.position):{value:re(r.input)?.rawValueExpr,secondary:r.secondaryInput&&re(r.secondaryInput)?.rawValueExpr};if(a<0||!o)throw Error(`Selection "${e.name}" has an unresolved projection input or component.`);let l=an(e.name,a),u=on(e.name,a),d=r.inputComponents===2,f=(e,t)=>d?`hpLessEq(${e}, ${t})`:`(${e} <= ${t})`,p=(e,t)=>d?`hpLess(${e}, ${t})`:`(${e} < ${t})`,h=d?`lo`:`min(bound.x, bound.y)`,g=d?`hi`:`max(bound.x, bound.y)`,_=d?`    let bound0 = ${c(`params.${u}.xy`)};
    let bound1 = ${c(`params.${u}.zw`)};
    let lo = select(bound1, bound0, hpLessEq(bound0, bound1));
    let hi = select(bound0, bound1, hpLessEq(bound0, bound1));`:`    let bound = params.${u};`,v;v=s?r.hitTest===`encloses`?`${f(h,`datumLo`)} && ${f(`datumHi`,g)}`:r.hitTest===`endpoints`?`(${f(h,`datum0`)} && ${p(`datum0`,g)}) || (${f(h,`datum1`)} && ${p(`datum1`,g)})`:`${p(h,`datumHi`)} && ${p(`datumLo`,g)}`:`${f(h,o)} && ${p(o,g)}`;let y=s?`    let datum0 = ${o};
    let datum1 = ${s};
    let datumLo = select(datum1, datum0, ${f(`datum0`,`datum1`)});
    let datumHi = select(datum0, datum1, ${f(`datum0`,`datum1`)});`:``;return`
fn ${t}_p${i}(i: u32) -> bool {
    if (params.${l} == 0u) { return false; }
${_}
${y}
    return ${p(h,g)} && (${v});
}
`});return`
fn ${rn}${e.name}(i: u32) -> bool {
    return ${n.map((t,n)=>`params.${an(e.name,n)} == 0u`).join(` || `)||`true`};
}
${r.join(`
`)}
`}default:throw Error(`Selection "${e.name}" has unsupported type "${e.type}".`)}}function de(e,t){let{name:n,outputComponents:r,outputScalarType:i}=e;return`
fn ${Gt}${n}(i: u32) -> ${r===1?i:`vec${r}<f32>`} {
${(e.channel.conditions??[]).map(e=>{let t=Fr(e.when,ie);return e.channelName?`    if (${t}) { return ${Gt}${e.channelName}(i); }`:`    if (${t}) { return ${$r(r===1?i:`f32`,r,e.value)}; }`}).join(`
`)}
    return ${Gt}${t}(i);
}
`}let fe=new Set(d.filter(e=>e.channel.scale?.type===`index`&&Re(e.channel.scale)).map(e=>e.channel.scale.gapPeer).filter(e=>e!==void 0));for(let e of fe){let t=ne.get(e);if(!t)throw Error(`Unknown grouping-gap peer channel "${e}".`);let n=e=>{if(e.channel.scale?.type!==`index`)return`fallback`;if(e.inputComponents===2)return e.rawValueExpr;let t=`u32(${e.rawValueExpr})`;return`vec2<u32>(${t} >> 12u, ${t} & 4095u)`},r=(t.channel.conditions??[]).map(e=>`    if (${Fr(e.when,ie)}) { return ${e.channelName?n(ne.get(e.channelName)):`fallback`}; }`);b.push(`fn gapPeer_${e}(i: u32, fallback: vec2<u32>) -> vec2<u32> {
${r.join(`
`)}
    return ${n(t)};
}`)}let j=new Set;for(let e of Object.keys(u))j.add(`${e}_DEFINED`);k.some(({channel:e})=>e.scale.type===`band`)&&j.add(`BAND_GAPS_ENABLED`),l&&(j.add(`PLACEMENT_ENABLED`),h&&j.add(`DRAW_PLACEMENT`));let M=r??new Map;if(ei&&E.length>0&&M.size===0)throw Error(`Packed series layout is required for series channels.`);if(E.length){let e=w++;g.push({binding:e,visibility:T,buffer:{type:`read-only-storage`}}),_.push({name:`series`,role:`series`}),v.push(`@group(1) @binding(${e}) var<storage, read> series: array<u32>;`)}for(let e of E){let{name:t}=e;if(e.inputComponents>1&&e.scalarType!==`f32`&&(e.scalarType!==`u32`||e.inputComponents!==2||e.scaleType!==`index`))throw Error(`Channel "${t}" does not support non-f32 vector inputs.`);let n=M.get(t);if(ei&&!n)throw Error(`Packed series layout is missing entry for "${t}".`);if(ei&&n.scalarType!==e.scalarType)throw Error(`Packed series type mismatch for "${t}". Expected ${e.scalarType}, got ${n.scalarType}.`);if(ei&&n.components!==e.inputComponents)throw Error(`Packed series component mismatch for "${t}". Expected ${e.inputComponents}, got ${n.components}.`);let{offset:r,stride:i,components:a,scalarType:o,bits:s}=n,c=a===1?o:`vec${a}<${o}>`,l=Array.from({length:a},(e,t)=>`series[base${t?` + ${t}u`:``}]`),u=a===1?l[0]:`vec${a}<u32>(${l.join(`, `)})`,d=s?`extractBits(${u}, ${s.shift}u, ${s.width}u)`:o===`u32`?u:`bitcast<${c}>(${u})`;y.push(`fn read_${t}(i: u32) -> ${c} {
    let base = ${r}u + i * ${i}u;
    return ${d};
}`)}if(i.length>0){i.some(e=>e.projections?.some(e=>e.inputComponents===2))&&x.push(`
fn hpLessEq(a: vec2<u32>, b: vec2<u32>) -> bool {
    return a.x < b.x || (a.x == b.x && a.y <= b.y);
}
fn hpLess(a: vec2<u32>, b: vec2<u32>) -> bool {
    return a.x < b.x || (a.x == b.x && a.y < b.y);
}
`);for(let e of i)x.push(ue(e))}for(let e of D){let{name:t}=e,n=e.outputScalarType,r=e.outputComponents!==1,i=r?`vec4<f32>`:n,a=r?`vec4<u32>(scaleTables[offset], scaleTables[offset + 1u], scaleTables[offset + 2u], scaleTables[offset + 3u])`:`scaleTables[offset]`;y.push(`fn readRange_${t}(index: u32) -> ${i} {
    let offset = params.${Lt}${t} + index * ${r?4:1}u;
    return ${!r&&n===`u32`?a:`bitcast<${i}>(${a})`};
}`)}for(let e of ee){let{name:t}=e,n=w++;g.push({binding:n,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,texture:{sampleType:`float`}}),_.push({name:t,role:`rangeTexture`}),v.push(`@group(1) @binding(${n}) var ${Ut}${t}: texture_2d<f32>;`);let r=w++;g.push({binding:r,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,sampler:{type:`filtering`}}),_.push({name:t,role:`rangeSampler`}),v.push(`@group(1) @binding(${r}) var ${Wt}${t}: sampler;`)}for(let e of c){let t=w++,n=e.visibility===`vertex`?GPUShaderStage.VERTEX:e.visibility===`fragment`?GPUShaderStage.FRAGMENT:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,r=e.wgslName??e.name;if(e.kind===`buffer`){g.push({binding:t,visibility:n,buffer:{type:e.bufferType??`read-only-storage`}}),_.push({name:e.name,role:e.role});let i=e.bufferType===`uniform`?`uniform`:`storage, read`;S.push(`@group(1) @binding(${t}) var<${i}> ${r}: ${e.wgslType??`array<f32>`};`)}else if(e.kind===`texture`){let i=e.dimension??`2d`,a=e.sampleType??`float`,o=a===`uint`?`u32`:a===`sint`?`i32`:`f32`,s=i===`2d-array`?`texture_2d_array<${o}>`:`texture_2d<${o}>`;g.push({binding:t,visibility:n,texture:{sampleType:a,viewDimension:i===`2d-array`?`2d-array`:`2d`}}),_.push({name:e.name,role:e.role}),S.push(`@group(1) @binding(${t}) var ${r}: ${s};`)}else e.kind===`sampler`&&(g.push({binding:t,visibility:n,sampler:{type:e.samplerType??`filtering`}}),_.push({name:e.name,role:e.role}),S.push(`@group(1) @binding(${t}) var ${r}: sampler;`))}for(let e of d){let{name:t}=e,n=(e.channel.conditions?.length??0)>0,r=n?`${t}_base`:t,i=e.transparentOnNonFinite?`${t}_finite`:r;if(e.needsScaleFunction?b.push(ti({name:t,functionName:i,scaleDef:e.scaleDef,rawValueExpr:e.rawValueExpr,scalarType:e.scalarType,inputComponents:e.inputComponents,outputComponents:e.outputComponents,outputScalarType:e.outputScalarType,scaleConfig:e.channel.scale,sharedScaleName:e.sharedScaleName,useRangeTexture:e.useRangeTexture,domainMapName:e.needsDomainMap?`${Vt}${t}`:null})):b.push(C(e,i)),e.transparentOnNonFinite){let t=e.outputComponents===1?`f32`:`vec4<f32>`;b.push(`
fn ${Gt}${r}(i: u32) -> ${t} {
    if ((bitcast<u32>(${e.rawValueExpr}) & 0x7f800000u) == 0x7f800000u) {
        return ${t}(0.0);
    }
    return ${Gt}${i}(i);
}`)}n&&b.push(de(e,r))}if(ei)for(let{name:e,needsOrdinalRange:t,needsDomainMap:n}of d){if(t&&!te.has(`uRangeCount_${e}`))throw Error(`Ordinal scale on "${e}" requires uniform "${Bt}${e}".`);if(n&&!te.has(`uDomainMapCount_${e}`))throw Error(`Scale on "${e}" requires uniform "${Ht}${e}".`)}let pe=t.map(({name:e,type:t,components:n,arrayLength:r})=>{let i=t===`u32`?`u32`:t===`i32`?`i32`:`f32`,a=n===1?i:n===2?`vec2<${i}>`:`vec4<${i}>`;return`    ${e}: ${r==null?a:`array<vec4<${i}>, ${r}>`},`}).join(`
`),me=Gr(new Set(d.filter(e=>e.needsScaleFunction).map(e=>e.scaleDef))),he=[...O.map(e=>Vt+e.name),...i.filter(e=>e.type===`multi`).map(e=>tn+e.name)],ge=he.map(e=>{let t=O.find(t=>Vt+t.name===e);return t?Jr(e,{buffer:`scaleTables`,offset:`params.${Rt}${t.name}.x`,capacity:`params.${Rt}${t.name}.y`}):Jr(e)}).join(`
`),_e=he.length>0;return{shaderCode:Yr(`
// Pipeline specialization keeps picking geometry separate from visible geometry.
override pickingEnabled: bool = false;

struct Globals {
    width: f32,
    height: f32,
    dpr: f32,
    uZero: f32,
    logicalVisibleRect: vec4<f32>,
    cullByVisibleRange: vec2<f32>,
    firstInstance: u32,
    viewportOrigin: vec2<f32>,
    canvasSize: vec2<f32>,
    placementIndex: u32,
    placementClipMode: u32,
    placementCount: u32,
    orderPass: u32,
    renderTargetOrigin: vec2<f32>,
    renderTargetSize: vec2<f32>,
};

@group(0) @binding(0) var<uniform> globals: Globals;

// A draw can extend past its logical viewport. Project into the active attachment.
fn localPixelToClip(pixel: vec2<f32>) -> vec2<f32> {
    let unit = (globals.viewportOrigin + pixel - globals.renderTargetOrigin) / globals.renderTargetSize;
    return unit * vec2<f32>(2.0, -2.0) + vec2<f32>(-1.0, 1.0);
}

#if defined(PLACEMENT_ENABLED)
@group(2) @binding(0) var<storage, read> placementRectangles: array<vec4<f32>>;

fn getPlacementIndex(i: u32) -> u32 {
#if defined(DRAW_PLACEMENT)
    return globals.placementIndex;
#else
    return u32(getScaled___placementIndex(i));
#endif
}

fn isPlacementVisible(i: u32) -> bool {
    let placementIndex = getPlacementIndex(i);
    if (placementIndex >= globals.placementCount) {
        return false;
    }
    let rect = placementRectangles[placementIndex];
    let bounds = vec4<f32>(
        globals.viewportOrigin + rect.xy * vec2<f32>(globals.width, globals.height),
        globals.viewportOrigin + (rect.xy + rect.zw) * vec2<f32>(globals.width, globals.height)
    );
    return rect.z > 0.0 && rect.w > 0.0 &&
        bounds.x < globals.canvasSize.x && bounds.y < globals.canvasSize.y &&
        bounds.z > 0.0 && bounds.w > 0.0;
}

fn placementClipBounds(i: u32) -> vec4<f32> {
    let placementIndex = getPlacementIndex(i);
    if (placementIndex >= globals.placementCount) {
        return vec4<f32>(-1e9);
    }
    let rect = placementRectangles[placementIndex];
    return vec4<f32>(
        globals.viewportOrigin.x + rect.x * globals.width,
        globals.viewportOrigin.y + rect.y * globals.height,
        globals.viewportOrigin.x + (rect.x + rect.z) * globals.width,
        globals.viewportOrigin.y + (rect.y + rect.w) * globals.height
    );
}

fn applyPlacementPixel(pixel: vec2<f32>, i: u32) -> vec2<f32> {
    let placementIndex = getPlacementIndex(i);
    if (placementIndex >= globals.placementCount) {
        return vec2<f32>(0.0);
    }
    let rect = placementRectangles[placementIndex];
    return rect.xy * vec2<f32>(globals.width, globals.height) + pixel * rect.zw;
}

fn isInsidePlacementClip(position: vec4<f32>, placementClip: vec4<f32>) -> bool {
    // TODO: Add the crop origin before comparing against canvas-space bounds.
    // An offset opacity group can lose marks with clipToPlacement enabled.
    // GenomeSpy's view adapter currently leaves this option unset.
    let logicalPosition = position.xy / globals.dpr;
    return ((globals.placementClipMode & 1u) == 0u ||
        (logicalPosition.x >= placementClip.x && logicalPosition.x <= placementClip.z)) &&
        ((globals.placementClipMode & 2u) == 0u ||
        (logicalPosition.y >= placementClip.y && logicalPosition.y <= placementClip.w));
}

#else
fn isPlacementVisible(i: u32) -> bool {
    return true;
}

fn applyPlacementPixel(pixel: vec2<f32>, i: u32) -> vec2<f32> {
    return pixel;
}

#endif

fn isOutsideVisibleRange(pos: vec2<f32>) -> bool {
    return isOutsideVisibleRangePadded(pos, 0.0);
}

fn isOutsideVisibleRangePadded(pos: vec2<f32>, padding: f32) -> bool {
    return (globals.cullByVisibleRange.x > 0.5 &&
                (pos.x < globals.logicalVisibleRect.x - padding ||
                 pos.x > globals.logicalVisibleRect.z + padding)) ||
           (globals.cullByVisibleRange.y > 0.5 &&
                (pos.y < globals.logicalVisibleRect.y - padding ||
                 pos.y > globals.logicalVisibleRect.w + padding));
}

${me}
${A?Ge:``}
${_e?Kr:``}

struct Params {
${pe}
};

@group(1) @binding(0) var<uniform> params: Params;

${v.join(`
`)}

${y.join(`
`)}

${x.join(`
`)}

${b.join(`
`)}

${S.join(`
`)}

${ge}

${oe}

${se}

${le}

fn premultiplyAlpha(color: vec4<f32>) -> vec4<f32> {
    return vec4<f32>(color.rgb * color.a, color.a);
}

${n}

fn encodePickId(id: u32) -> vec4<f32> {
    let r = f32(id & 255u);
    let g = f32((id >> 8u) & 255u);
    let b = f32((id >> 16u) & 255u);
    let a = f32((id >> 24u) & 255u);
    return vec4<f32>(r, g, b, a) / 255.0;
}

@fragment
fn fs_pick(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    if (in.pickId == 0u) {
        discard;
    }
    let color = shade(in);
    if (pickingEnabled && color.a <= 0.0) {
        discard;
    }
    return encodePickId(in.pickId);
}

`,j),resourceBindings:g,resourceLayout:_}}function ri(e,t,n,r,i,a){return JSON.stringify([e,t,n,r,i,a])}function ii({device:e,cache:t,globalBindGroupLayout:n,format:r,pickFormat:i,compiledChannels:a,uniformLayout:o,shaderBody:s,usesPickingEnabledInVertex:c=!1,orderCompaction:l,packedSeriesLayout:u,selectionDefs:d,visibleWhen:f,order:p,scalarSlots:m={},extraResources:h,primitiveTopology:g=`triangle-list`,placementBindGroupLayout:_,placementIndex:v,label:y}){let{shaderCode:b,resourceBindings:x,resourceLayout:S}=ni({compiledChannels:a,uniformLayout:o,shaderBody:s,packedSeriesLayout:u,selectionDefs:d,visibleWhen:f,order:p,scalarSlots:m,extraResources:h,placementIndex:v}),C=!!(v&&_),w=[{entry:{binding:0,visibility:3,buffer:{type:`uniform`}},name:`mark uniforms`},...x.map((e,t)=>({entry:e,name:S[t].role+` `+S[t].name}))],T=w.map(({entry:e})=>e),E=!v&&l?.supportsLayout(e.limits,T)?l:void 0;if(E)for(let e of T)e.visibility|=4;Ae(e,[Oe.map(e=>({entry:e,name:`global uniforms`})),w,...C?[ke.map(e=>({entry:e,name:`placement rectangles`}))]:[]],y);let D=ri(x,r,i,g,C,c),O=E?b+E.shader(!!p):b,k=t.getOrCreate(O,D,t=>{let a={id:t,firstBorrowerLabel:y,borrowerLabels:new Set([y])},o=`${N} program template #${t} (first used by ${y})`,s=e.createBindGroupLayout({label:P(o,`bind group layout`),entries:T}),l=e.createShaderModule({label:P(o,`shader`),code:O}),u={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},d=[n,s];C&&d.push(_);let f={layout:e.createPipelineLayout({label:P(o,`pipeline layout`),bindGroupLayouts:d}),vertex:{module:l,entryPoint:`vs_main`},primitive:{topology:g},fragment:{module:l,entryPoint:`fs_main`,targets:[{format:r,blend:u}]}},p=new Map,m=t=>{let n=p.get(t);return n||(n=e.createRenderPipeline({label:P(o,t==1?`render pipeline`:`${t}x render pipeline`),...f,multisample:{count:t}}),p.set(t,n)),n},h,v=(t,n)=>{let r=c?{pickingEnabled:1}:void 0;return e.createRenderPipeline({label:P(o,n===`vs_main`?`picking pipeline`:`compacted picking pipeline`),...f,layout:t,vertex:{...f.vertex,entryPoint:n,constants:r},fragment:{module:l,constants:{pickingEnabled:1},entryPoint:`fs_pick`,targets:[{format:i}]}})},b=()=>h??=v(f.layout,`vs_main`),x;return{bindGroupLayout:s,getPipeline:m,getPickPipeline:b,getOrderCompactionPipelines:E?()=>x??=E.createPipelines(e,o,d,f,v):void 0,diagnostics:a}});k.diagnostics.borrowerLabels.add(y);let A=S.map(e=>Object.freeze({...e}));return Object.freeze(A),{...k,resourceLayout:A}}function ai(e,t){if(e.sourceKind===`missing`)return null;let{name:n,outputComponents:r,inputComponents:i,scalarType:a,outputScalarType:o,scaleType:s,scaleDef:c,useRangeTexture:l,needsScaleFunction:u,needsOrdinalRange:d,needsDomainMap:f}=e,p=e.channel,m=e.sourceKind===`value`?`dynamic`in p&&p.dynamic?`uniform`:`literal`:e.sourceKind,h=En(p)??(m===`series`?`read_${n}(${t})`:m===`uniform`?`params.u_${n}`:$r(a,i,p.value??p.default));return{name:n,channel:p,sourceKind:m,transparentOnNonFinite:m===`fragment`&&a===`f32`&&o===`f32`&&(r===1||r===4),rawValueExpr:h,scalarType:a,outputComponents:r,inputComponents:i,outputScalarType:o,scaleType:s,scaleDef:c,useRangeTexture:l,needsScaleFunction:u,needsOrdinalRange:d,needsDomainMap:f}}function oi(e,t){let n=[];for(let r of e.values()){let e=ai(r,t);e&&n.push(e)}return n}function si({channels:e,analysisByChannel:t,channelNames:n,inputNames:r,cellPredicates:i,seriesIndexExpression:a=`i`}){return{channels:e,analysisByChannel:t,channelIRs:oi(t,a),channelNames:n,inputNames:r,cellPredicates:i}}function ci(e,t,n,r){let i=e[t]??={};r===void 0?Object.assign(i,n,{default:n}):(i.conditions??={})[r]=n}function li(e,t){if(e==null)return{};if(typeof e!=`object`||Array.isArray(e))throw Error(`Mark "inputs" must be an object.`);let n={},r=e;for(let[e,i]of Object.entries(r)){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))throw Error(`Scalar input "${e}" must be a valid identifier.`);if(t.has(e))throw Error(`Scalar input "${e}" conflicts with a visual channel.`);if(!i||typeof i!=`object`||!En(i)&&(!ArrayBuffer.isView(i.data)||i.data instanceof DataView))throw Error(`Scalar input "${e}" must specify typed-array data.`);if(i.type!==`f32`&&i.type!==`u32`&&i.type!==`i32`)throw Error(`Scalar input "${e}" must specify type "f32", "u32", or "i32".`);n[e]={data:i.data,[Tn]:En(i),type:i.type,components:1,inputComponents:1}}return n}function ui(e){if(e==null)return{};if(typeof e!=`object`||Array.isArray(e))throw Error(`Mark "scalarSlots" must be an object.`);let t={},n=e;for(let[e,r]of Object.entries(n)){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))throw Error(`Scalar slot "${e}" must be a valid identifier.`);if(!r||typeof r!=`object`)throw Error(`Scalar slot "${e}" must be an object.`);fi(e,r.type,r.value),t[e]=r}return t}function di(e){if(e===void 0)return;if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`Mark "order" must be an object.`);let t=e,n=Pr(t.when);if(!n)throw Error(`Mark "order" must specify a selection predicate.`);let r=t.matching??`last`;if(r!==`first`&&r!==`last`)throw Error(`Mark "order.matching" must be "first" or "last".`);return{when:n,matching:r}}function fi(e,t,n){if(t!==`f32`&&t!==`u32`&&t!==`i32`)throw Error(`Scalar slot "${e}" must specify type "f32", "u32", or "i32".`);if(typeof n!=`number`||Number.isNaN(n))throw Error(`Scalar slot "${e}" must not contain NaN.`);if(t===`u32`&&(!Number.isInteger(n)||n<0||n>4294967295))throw Error(`Scalar slot "${e}" requires a valid u32 value.`);if(t===`i32`&&(!Number.isInteger(n)||n<-2147483648||n>2147483647))throw Error(`Scalar slot "${e}" requires a valid i32 value.`)}var pi=class{#e=!1;_orderCompaction;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p;#m=0;#h=!1;#g=!1;#_;constructor(e,t,n={label:`mark`},r){this.renderer=e,this.device=e.device,this.label=n.label,this._markConfig=t;let i=Rr({channels:t.channels,context:{channelSpecs:this.channelSpecs,renderer:e}});this._channels=i.channels,this.antialiasing=this._resolveAntialiasing();let a=new Set(Object.keys(this._channels));this.#n=this.#v();let o=new Set(a);for(let e of this.#n)o.delete(e);this._placementIndex=t.placementIndex;let s=li(this._placementIndex&&`data`in this._placementIndex?{...t.inputs??{},__placementIndex:this._placementIndex}:t.inputs,a);this.#t=ui(t.scalarSlots);let c=t.cellPredicates,l=Nr(t.visibleWhen,!c);this._order=di(t.order),this._channels={...this._channels,...s};for(let[e,t]of Object.entries(s))i.analysisByChannel.set(e,yr(e,t));let u=si({channels:this._channels,analysisByChannel:i.analysisByChannel,channelNames:o,inputNames:new Set(Object.keys(s)),cellPredicates:c,seriesIndexExpression:typeof t.seriesIndexExpression==`string`?t.seriesIndexExpression:void 0});this.#r=this.#y(),this._seriesBuffers=new qn(this.device,this._channels,this.channelSpecs,this.label,!c),this.count=t.count??this._seriesBuffers.inferCount()??1;let d=this._seriesBuffers.prepareSeries({},this.count);this.#i=new hr({device:this.device,analysisByChannel:u.analysisByChannel,label:this.label,getDefaultScaleRange:e=>this.getDefaultScaleRange(e),getUniformSetter:e=>this._uniformBufferState.getSetter(e)}),this.#a=new jr({device:this.device,channels:this._channels,analysisByChannel:u.analysisByChannel,visibleWhen:l,cellPredicates:c,order:this._order,label:this.label,setUniformValue:(e,t)=>this._setUniformValue(e,t)}),this._uniformBufferState=null,this._extraTextures=new Map,this._extraBuffers=new Map,this._borrowedExtraTextures=new Set,this._borrowedExtraBuffers=new Set,this.#_={batchUpdates:e=>this.#D(e),series:{replace:(e,t)=>{this._assertAlive(),this.replaceSeries(e,t)}},scales:{},values:{},properties:{},extraValues:{},scalarSlots:{},selections:{}},this.#A(),this.#k(),this._initializeExtraResources(),this.#a.initializeSelections(this._extraBuffers);let f=[...this.#a.getExtraResourceDefs(),...this.getExtraResourceDefs()],p=new Map;for(let e of u.channelIRs){let t=e.channel.sharedScale;if(!t)continue;let n=ct.get(t),r=p.get(t);r||(r=`sharedScale_`+p.size,p.set(t,r),this._extraBuffers.set(r,n.buffer),this._borrowedExtraBuffers.add(r),f.push({name:r,kind:`buffer`,role:`extraBuffer`,visibility:c?`all`:`vertex`,bufferType:`uniform`,wgslType:`array<vec4<f32>, 3>`})),e.sharedScaleName=r}let{bindGroupLayout:m,getPipeline:h,getPickPipeline:g,getOrderCompactionPipelines:_,diagnostics:v,resourceLayout:y}=ii({device:this.device,cache:e._programTemplateCache,globalBindGroupLayout:e._globalBindGroupLayout,format:e.format,pickFormat:e.pickFormat,compiledChannels:u,uniformLayout:this.#s,shaderBody:this.buildShaderBody(u.channelIRs,this.#a.selectionDefs),usesPickingEnabledInVertex:this.usesPickingEnabledInVertex,orderCompaction:r,packedSeriesLayout:this._seriesBuffers.packedSeriesLayoutEntries??void 0,selectionDefs:this.#a.selectionDefs,visibleWhen:l,order:this._order,scalarSlots:this.#t,extraResources:f,primitiveTopology:this.primitiveTopology,placementBindGroupLayout:e._placementBindGroupLayout,placementIndex:this._placementIndex,label:this.label});this.#o=y,this.#p=v,this.#c=this.device.createBuffer({label:P(this.label,`uniforms`),size:this._uniformBufferState.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#j();let b=this._markConfig.dynamicValues??{};for(let[e,t]of Object.entries(b))this._setUniformValue(e,t.value);for(let[e,t]of Object.entries(this.#t))this._setUniformValue(Ir(e),t.value);this._writeUniforms(),this.#b(),this.#l=m,this.#d=h,this.#f=g,r&&_&&(this._orderCompaction=new r(this.device,this.label,_,()=>this.#u)),this._applyPreparedSeries(d,this.count,!1),this.#i.subscribeSharedScales((e,t)=>{t?this._queueSlotUpdate(e):this._orderCompaction?.invalidate()})}get drawCount(){return this.count}get _orderActive(){return this.#a.orderActive}resolveDrawRange(e,t){return{firstInstance:e,instanceCount:t}}get channelSpecs(){return{}}getExtraUniformLayout(){return[]}getExtraResourceDefs(){return[]}_initializeExtraResources(){}_writeExtraBuffer(e,t,n){let r=Math.max(n,t.byteLength),i=this._extraBuffers.get(e),a=!i||i.size<r,o=a?this.device.createBuffer({label:P(this.label,e),size:r,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}):i;return t.byteLength&&this.device.queue.writeBuffer(o,0,ArrayBuffer.isView(t)?z(t):t),a&&(this._extraBuffers.set(e,o),i?.destroy()),a}get shaderBody(){return``}buildShaderBody(e,t){return this.shaderBody}get usesPickingEnabledInVertex(){return!1}_resolveAntialiasing(){return`shader`}get primitiveTopology(){return`triangle-list`}get verticesPerInstance(){return 6}getDefaultScaleRange(e){}updateSeries(e,t,n=!1){let r=t??this._seriesBuffers.inferCount(e)??this.count??1;this._applyPreparedSeries(this._seriesBuffers.prepareSeries(e,r),r,n)}_applyPreparedSeries(e,t,n){let r=this._seriesBuffers.applySeries(e);this.count=t,this._orderCompaction?.invalidate(),(r||n||!this.#u)&&this._rebuildBindGroup(),this.renderer.markPickingDirty()}replaceSeries(e,t){this.updateSeries(this._resolveSeries(e),t)}_resolveSeries(e){let t={};for(let[n,r]of this.#r){if(r.length>1)throw Error(`Series replacement for channel "${n}" is not supported because it has multiple series-backed branches.`);let i=e[n];if(i===void 0)throw Error(`Series replacement is missing channel "${n}".`);t[r[0]]=i}return t}#v(){let e=new Set;for(let t of Object.values(this._channels))for(let n of t.conditions??[])n.channelName&&e.add(n.channelName);return e}#y(){let e=new Map;for(let[t,n]of Object.entries(this._channels)){if(this.#n.has(t))continue;let r=[];Dn(n)&&r.push(t);for(let e of n.conditions??[]){if(!e.channelName)continue;let t=this._channels[e.channelName];t&&Dn(t)&&r.push(e.channelName)}r.length>0&&e.set(t,r)}return e}_rebuildBindGroup(){this.#u=Jn({device:this.device,label:this.label,layout:this.#l,uniformBuffer:this.#c,resourceLayout:this.#o,getScaleTableBuffer:()=>this.#i.tableBuffer,getSeriesBuffer:()=>this._seriesBuffers.getBuffer(),getScaleResources:e=>this.#i.getChannelResources(e),extraTextures:this._extraTextures,extraBuffers:this._extraBuffers})}debugResources(e=this.constructor.name){}getSlotHandles(){return this.#_}#b(){let e=(e,t,n)=>{let r=this._channels[t];r&&(r.scale&&!r.sharedScale&&ci(this.#_.scales,e,this.#x(t),n),On(r)&&r.dynamic&&ci(this.#_.values,e,this.#C(t),n))};for(let[t,n]of Object.entries(this._channels))if(!this.#n.has(t)){e(t,t);for(let[r,{channelName:i}]of(n.conditions??[]).entries())i&&e(t,i,r)}let t=this._markConfig.dynamicValues??{};for(let e of Object.keys(t))this.#_.extraValues[e]=this.#w(e);for(let e of Object.keys(this.#t))this.#_.scalarSlots[e]=this.#T(e);for(let e of this.#a.selectionDefs)this.#_.selections[e.name]=this.#E(e)}#x(e){let t=this.#i.getScaleUpdater(e),n=Yt+e,r=Xt+e;return{setPadding:this.#S((t,i)=>{let{entries:a}=this._uniformBufferState;if(!a.has(n)||!a.has(r))throw Error(`Scale on "${e}" does not support padding updates.`);if(!Number.isFinite(t)||!Number.isFinite(i))throw Error(`Padding requires finite values.`);this._setUniformValue(n,t),this._setUniformValue(r,i)}),setViewport:this.#S(t.updateViewport),setGapPositions:this.#S(t=>this.#i.updateGapPositions(e,t)),setGapWidth:this.#S(t=>this.#i.updateGapWidth(e,t)),setDomain:this.#S(t.updateDomain),setRange:this.#S(t.updateRange)}}#S(e){return(t,n)=>{this._assertAlive(),this._queueSlotUpdate(e(t,n)===!0)}}#C(e){let t=`u_${e}`;if(!this._uniformBufferState?.entries.has(t))throw Error(`Uniform "${t}" is not available for updates.`);return{set:this.#S(this._uniformBufferState.getSetter(t))}}#w(e){if(!this._uniformBufferState?.entries.has(e))throw Error(`Uniform "${e}" is not available for updates.`);return{set:this.#S(t=>this._setExtraUniformValue(e,t))}}#T(e){let t=this.#t[e];if(!t)throw Error(`Unknown scalar slot "${e}".`);let n=Ir(e);if(!this._uniformBufferState?.entries.has(n))throw Error(`Uniform "${n}" is not available for updates.`);let r=this._uniformBufferState.getSetter(n);return{set:this.#S(n=>{fi(e,t.type,n),r(n)})}}_setExtraUniformValue(e,t){this._setUniformValue(e,t)}#E(e){let t=this.#S(t=>this.#a.updateSelection(e,t,this._extraBuffers));return e.type===`interval`?{type:e.type,components:e.components??[],set:t}:{type:e.type,set:t}}#D(e){this._assertAlive(),this.#m++;try{e()}finally{this.#m--,this.#m===0&&this.#O()}}_queueSlotUpdate(e){this.#h=!0,this.#g||=e,this.#m===0&&this.#O()}#O(){this.#h&&(this._writeUniforms(),this.#g&&this._rebuildBindGroup(),this._orderCompaction?.invalidate(),this.renderer.markPickingDirty(),this.#h=!1,this.#g=!1)}#k(){let e=Math.min(this.device.limits.maxUniformBufferBindingSize,this.device.limits.maxBufferSize),t=this._uniformBufferState.byteLength;if(t<=e)return;let n=this.#a.selectionDefs.filter(e=>e.type===`interval`).map(e=>`"${e.name}" (${e.components?.length??0} components)`).join(`, `);throw Error(`Uniform buffer for interval selection ${n||`mark`} requires ${t} bytes, exceeding the device limit of ${e} bytes.`)}#A(){let e=[];for(let[t,n]of Object.entries(this._channels))On(n)&&n.dynamic&&e.push({name:`u_${t}`,type:n.type??`f32`,components:n.inputComponents??n.components??1}),n.scale&&this.#i.addScaleUniforms(e,t,n);for(let[t,n]of Object.entries(this.#t))e.push({name:Ir(t),type:n.type,components:1});this.#a.addSelectionUniforms(e),this.#s=e.concat(this.getExtraUniformLayout()),this.#s.length===0&&this.#s.push({name:`dummy`,type:`f32`,components:1}),this._uniformBufferState=new In(this.#s)}#j(){for(let[e,t]of Object.entries(this._channels)){if(t.scale){let n=this.#i.initializeScale(e,t);n?.updateDomain(t.scale.domain,t.scale.gapDomain);let r=t.scale.range??this.getDefaultScaleRange(e);r!==void 0&&n?.updateRange(r)}On(t)&&t.dynamic&&this._setUniformValue(`u_${e}`,t.value)}this._initializeExtraUniforms()}_initializeExtraUniforms(){}_setUniformValue(e,t){this._uniformBufferState?.setValue(e,t)}_writeUniforms(){this._uniformBufferState&&this._uniformBufferState.byteLength!==0&&this.device.queue.writeBuffer(this.#c,0,this._uniformBufferState.data)}prepareDraw(e,t){e.setPipeline(this.#d(t.sampleCount)),e.setBindGroup(1,this.#u)}preparePick(e){e.setPipeline(this.#f()),e.setBindGroup(1,this.#u)}draw(e,t){e.draw(this.verticesPerInstance,t.instanceCount,0,t.firstInstance)}destroy(){if(!this.#e){this.#e=!0,this._orderCompaction?.destroy(),this.#c.destroy(),this._seriesBuffers.destroy(),this.#i.destroy();for(let[e,t]of this._extraBuffers)this._borrowedExtraBuffers.has(e)||t.destroy();this._extraBuffers.clear();for(let[e,{texture:t}]of this._extraTextures)this._borrowedExtraTextures.has(e)||t.destroy();this._extraTextures.clear()}}_assertAlive(){if(this.renderer._assertAlive(),this.#e)throw Error(`${this.constructor.name} has been destroyed.`)}},mi={type:`linear`,sharedScaleLayout:`bounds`,input:`numeric`,output:`f32`,params:[],continuous:!0,vectorOutput:`always`,wgsl:`
fn scaleLinear(value: f32, domain: vec2<f32>, range: vec2<f32>) -> f32 {
    let domainSpan = domain.y - domain.x;
    let rangeSpan = range.y - range.x;
    let unit = select(0.5, (value - domain.x) / domainSpan, domainSpan != 0.0);
    return unit * rangeSpan + range.x;
}
`,resources:{stopKind:`continuous`,supportsPiecewise:!0,needsDomainMap:!1,needsOrdinalRange:!1},validate:gi,emit:hi};Object.freeze(mi);function hi(e){let{name:t,functionName:n,rawValueExpr:r,inputScalarType:i,outputComponents:a,outputScalarType:o,clamp:s,round:c,useRangeTexture:l,domainLength:u,rangeLength:d,sharedScaleName:f}=e,p=u||2,m=d||2;if(p<2||m<2)throw Error(`Linear scale on "${t}" requires at least two domain and range entries.`);if(p!==m)throw Error(`Linear scale on "${t}" requires matching domain/range arrays.`);if(p===2&&m===2&&(l||a===1))return wn({name:t,functionName:n,rawValueExpr:r,inputScalarType:i,clamp:s,round:c,useRangeTexture:l,sharedScaleName:f},({name:e,valueExpr:t})=>`scaleLinear(${t}, ${bn(e,f)}, ${R(e,f)})`);let h=l?`vec4<f32>`:a===1?o:`vec${a}<f32>`,g=[];if(i!==`f32`&&g.push(fn(i)),s){let e=`vec2<f32>(params.${L}${t}[0].x, params.${L}${t}[${p}u - 1u].x)`;g.push(pn(e))}return g.push(gn({name:t,domainLength:p,outputComponents:a,outputScalarType:o,useRangeTexture:l})),c&&!l&&g.push(hn()),dn({name:t,functionName:n,rawValueExpr:r,steps:g,returnType:h,useRangeTexture:l})}function gi({name:e,channel:t,outputComponents:n,inputComponents:r,isPiecewise:i}){if(n!==1&&n!==4)return`Channel "${e}" uses ${n} components but linear scales only support scalars or vec4 outputs.`;if(!i)return null;let a=t.scale?.domain,o=t.scale?.range;return!Array.isArray(a)||a.length<2?`Piecewise scale on "${e}" requires at least two domain entries.`:!Array.isArray(o)||o.length<2?`Piecewise scale on "${e}" requires at least two range entries.`:a.length===o.length?r===1?null:`Piecewise scale on "${e}" requires scalar input values.`:`Piecewise scale on "${e}" requires range length of ${a.length}, got ${o.length}.`}function B(e,t){return{...t,type:e.type,definition:e}}var _i=mi;function V(e={}){return B(_i,e)}var vi={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{components:1,scale:V(),default:.5},y:{components:1,scale:V(),default:.5},xOffset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},size:{type:`f32`,components:1,default:100},shape:{type:`u32`,components:1,default:0},strokeWidth:{type:`f32`,components:1,default:2},dx:{type:`f32`,components:1,default:0},dy:{type:`f32`,components:1,default:0},fill:{type:`f32`,components:4,default:[.3,.5,.7,1]},stroke:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1},fillOpacity:{type:`f32`,components:1,default:1},strokeOpacity:{type:`f32`,components:1,default:1},angle:{type:`f32`,components:1,default:0},gradientStrength:{type:`f32`,components:1,default:0},strokeAlign:{type:`u32`,components:1,default:1},strokeOnlyAlign:{type:`u32`,components:1,optional:!0},minPickingSize:{type:`f32`,components:1,default:2}};function yi(e){return On(e)&&!e.scale&&!e.conditions?.length}function bi(e){return yi(e)&&e.value===0&&!e.dynamic}function xi(e,t,n){return`
const HAS_STROKE = ${e};
${Nn}

fn distanceToRatio(d: f32) -> f32 {
    return clamp(d * globals.dpr + 0.5, 0.0, 1.0);
}

fn circle(p: vec2<f32>, r: f32) -> f32 {
    return length(p) - r;
}

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) local: vec2<f32>,
    @location(1) radius: f32,
    @location(2) radiusWithPadding: f32,
    @location(3) fill: vec4<f32>,
    @location(4) stroke: vec4<f32>,
    @location(5) fillOpacity: f32,
    @location(6) strokeOpacity: f32,
    @location(7) halfStrokeWidth: f32,
    @location(8) gradientStrength: f32,
    @location(9) @interpolate(flat) strokeAlign: u32,
    @location(10) @interpolate(flat) pickId: u32,
    @location(11) opacity: f32,
};

fn culledPoint() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.local = vec2<f32>(0.0);
    out.radius = 0.0;
    out.radiusWithPadding = 0.0;
    out.fill = vec4<f32>(0.0);
    out.stroke = vec4<f32>(0.0);
    out.opacity = 0.0;
    out.fillOpacity = 0.0;
    out.strokeOpacity = 0.0;
    out.halfStrokeWidth = 0.0;
    out.gradientStrength = 0.0;
    out.strokeAlign = 0u;
    out.pickId = 0u;
    return out;
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledPoint();
    }
    return pointVertex(v, i);
}

fn pointCenter(i: u32) -> vec2<f32> {
    return projectClampedPosition(
        vec2<f32>(getScaled_x(i), getScaled_y(i)),
        vec2<f32>(getScaled_xOffset(i) + getScaled_dx(i), getScaled_yOffset(i) + getScaled_dy(i)), i);
}

fn pointQuadPadding(i: u32, strokeWidth: f32) -> f32 {
    return strokeWidth * f32(getScaled_strokeAlign(i)) + 1.0 / globals.dpr;
}

fn pointCullRadius(i: u32) -> f32 {
    // The draw list is shared with picking. Bound the enlarged picking quad
    // and allow the full stroke width even when a particular row hides it.
    let pixel = 1.0 / globals.dpr;
    let diameter = sqrt(max(getScaled_size(i), pixel * pixel));
    let strokeWidth = select(0.0, abs(getScaled_strokeWidth(i)), HAS_STROKE);
    return 0.5 * max(diameter + pointQuadPadding(i, strokeWidth), getScaled_minPickingSize(i));
}

fn pointVertex(v: u32, i: u32) -> VSOut {
    var quad = array<vec2<f32>, 4>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 1.0)
    );

    let size = getScaled_size(i);
    if (size < 0.0) { return culledPoint(); }
    var diameter = sqrt(size);

    var strokeWidth = getScaled_strokeWidth(i);
    let strokeOpacity = getScaled_strokeOpacity(i);

    if (strokeOpacity <= 0.0) {
        strokeWidth = 0.0;
    }

    // WebGL clamps subpixel fill geometry before enlarging the picking sprite.
    if (pickingEnabled && (strokeWidth <= 0.0 || getScaled_strokeAlign(i) == 0u)) {
        diameter = max(diameter, 1.0 / globals.dpr);
    }

    let padding = pointQuadPadding(i, strokeWidth);

    // Match WebGL's enlarged point sprite without expanding its silhouette
    // into the corners of the bounding quad.
    let total = select(diameter + padding,
        max(diameter + padding, getScaled_minPickingSize(i)), pickingEnabled);
    let center = pointCenter(i);
    if (isOutsideVisibleRangePadded(center, 0.5 * abs(total))) {
        return culledPoint();
    }

    let local = quad[v];
    let clip = localPixelToClip(center + (local - vec2<f32>(0.5)) * total);

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.local = local;
    out.radius = diameter * 0.5;
    out.radiusWithPadding = out.radius + padding * 0.5;
    out.fill = getScaled_fill(i);
    out.stroke = getScaled_stroke(i);
    out.opacity = getScaled_opacity(i);
    out.fillOpacity = getScaled_fillOpacity(i);
    out.strokeOpacity = strokeOpacity;
    out.halfStrokeWidth = strokeWidth * 0.5;
    out.gradientStrength = getScaled_gradientStrength(i);
    out.strokeAlign = getScaled_strokeAlign(i);
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

fn shade(in: VSOut) -> vec4<f32> {
    ${t?`let diameter = sqrt(getScaled_size(0u));
    let pixel = 1.0 / globals.dpr;
    // Match the vertex shader's one-device-pixel minimum for picking,
    // and add the same antialiasing padding to the reconstructed radius.
    let r = select(diameter, max(diameter, pixel), pickingEnabled) * 0.5;
    let radiusWithPadding = r + pixel * 0.5;`:`let r = in.radius;
    let radiusWithPadding = in.radiusWithPadding;`}
    let p = (in.local * 2.0 - vec2<f32>(1.0)) * radiusWithPadding;
    let d = circle(p, r);

    if (pickingEnabled) {
        if (d > in.halfStrokeWidth * select(1.0, 2.0, in.strokeAlign == 2u)) { discard; }
        return vec4<f32>(1.0);
    }

    var fillColor = in.fill;
    fillColor.a = fillColor.a * ${n(`fillOpacity`)};

    let gradientStrength = ${n(`gradientStrength`)};
    if (gradientStrength > 0.0) {
        fillColor = mix(fillColor, vec4<f32>(vec3<f32>(1.0), fillColor.a), -d * gradientStrength / max(r, 0.0001));
    }

    fillColor = premultiplyAlpha(fillColor);

    let fillCoverage = distanceToRatio(-d);
    var color = fillColor * fillCoverage;
    if (HAS_STROKE && in.halfStrokeWidth > 0.0) {
        var strokeColor = in.stroke;
        strokeColor.a = strokeColor.a * in.strokeOpacity;
        strokeColor = premultiplyAlpha(strokeColor);
        let outset = in.halfStrokeWidth * f32(in.strokeAlign);
        let inset = 2.0 * in.halfStrokeWidth - outset;
        let innerCoverage = distanceToRatio(-d - inset);
        let outerCoverage = distanceToRatio(outset - d);
        color = innerCoverage * fillColor
            + (fillCoverage - innerCoverage) * (strokeColor + (1.0 - strokeColor.a) * fillColor)
            + (outerCoverage - fillCoverage) * strokeColor;
    }

    if (color.a == 0.0) {
        discard;
    }
    return color;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in) * select(${n(`opacity`)}, 1.0, pickingEnabled);
}
`}var Si=class extends pi{get usesPickingEnabledInVertex(){return!0}get primitiveTopology(){return`triangle-strip`}get verticesPerInstance(){return 4}get channelSpecs(){return vi}get shaderBody(){let e=!bi(this._channels.strokeWidth)&&!bi(this._channels.strokeOpacity);return xi(e,!e&&yi(this._channels.size),e=>yi(this._channels[e])?`getScaled_${e}(0u)`:`in.${e}`)}getDefaultScaleRange(e){if(this.renderer?._globals){if(e===`x`)return[0,this.renderer._globals.width];if(e===`y`)return[0,this.renderer._globals.height]}}},Ci=Math.PI/180,wi=Math.PI/2,Ti=Math.PI*2;function Ei(e,t,n,r,i,a,o,s,c){let l=o*Ci,u=Math.sin(l),d=Math.cos(l);n=Math.abs(n),r=Math.abs(r);let f=(d*(s-e)+u*(c-t))*.5,p=(d*(c-t)-u*(s-e))*.5,m=f*f/(n*n)+p*p/(r*r);m>1&&(m=Math.sqrt(m),n*=m,r*=m);let h=d/n,g=u/n,_=-u/r,v=d/r,y=h*s+g*c,b=_*s+v*c,x=h*e+g*t,S=_*e+v*t,C=1/((x-y)**2+(S-b)**2)-.25;C<0&&(C=0);let w=Math.sqrt(C);a==i&&(w=-w);let T=.5*(y+x)-w*(S-b),E=.5*(b+S)+w*(x-y),D=Math.atan2(b-E,y-T),O=Math.atan2(S-E,x-T)-D;O<0&&a===1?O+=Ti:O>0&&a===0&&(O-=Ti);let k=Math.ceil(Math.abs(O/(wi+.001))),A=[];for(let e=0;e<k;e++)A.push([T,E,D+e*O/k,D+(e+1)*O/k,n,r,u,d]);return A}function Di(e){let[t,n,r,i,a,o,s,c]=e,l=c*a,u=-s*o,d=s*a,f=c*o,p=.5*(i-r),m=Math.sin(p*.5),h=8/3*m*m/Math.sin(p),g=Math.cos(r),_=Math.sin(r),v=Math.cos(i),y=Math.sin(i),b=t+g-h*_,x=n+_+h*g,S=t+v,C=n+y,w=S+h*y,T=C-h*v;return[l*b+u*x,d*b+f*x,l*w+u*T,d*w+f*T,l*S+u*C,d*S+f*C]}var Oi={m:2,l:2,h:1,v:1,z:0,c:6,s:4,q:4,t:2,a:7},ki=/[mlhvzcsqta]([^mlhvzcsqta]*)/gi,Ai=/^[+-]?(([0-9]*\.[0-9]+)|([0-9]+\.)|([0-9]+))([eE][+-]?[0-9]+)?/,ji=/^((\s+,?\s*)|(,\s*))/,Mi=/^[01]/;function Ni(e){let t=[],n=e.match(ki)||[];for(let e of n){let n=e[0],r=n.toLowerCase(),i=Oi[r],a=Pi(r,i,e.slice(1).trim()),o=a.length;if(o<i||o&&o%i!==0)throw Error(`Invalid SVG path, incorrect parameter count.`);if(t.push([n,...a.slice(0,i)]),o!==i){r===`m`&&(n=n===`M`?`L`:`l`);for(let e=i;e<o;e+=i)t.push([n,...a.slice(e,e+i)])}}if(t.length===0&&e.trim()!==``)throw Error(`Invalid SVG path, no commands found.`);return t}function Pi(e,t,n){let r=[];for(let i=0;t&&i<n.length;)for(let a=0;a<t;a++){let t=e===`a`&&(a===3||a===4)?Mi:Ai,o=n.slice(i).match(t);if(o===null)throw Error(`Invalid SVG path, incorrect parameter type.`);i+=o[0].length,r.push(+o[0]);let s=n.slice(i).match(ji);s!==null&&(i+=s[0].length)}return r}function Fi(e){let t=Ni(e),n=[],r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=``,f=1/0,p=1/0,m=-1/0,h=-1/0,g=(...e)=>{for(let t=0;t<e.length;t+=2)f=Math.min(f,e[t]),p=Math.min(p,e[t+1]),m=Math.max(m,e[t]),h=Math.max(h,e[t+1])};for(let e of t){let t=e[0],f=t===t.toLowerCase(),p=t.toUpperCase(),m=e=>f?r+e:e,h=e=>f?i+e:e;if(p===`M`)r=m(e[1]),i=h(e[2]),a=r,o=i,n.push({type:`M`,x:r,y:i}),g(r,i);else if(p===`L`)r=m(e[1]),i=h(e[2]),n.push({type:`L`,x:r,y:i}),g(r,i);else if(p===`H`)r=m(e[1]),n.push({type:`L`,x:r,y:i}),g(r,i);else if(p===`V`)i=h(e[1]),n.push({type:`L`,x:r,y:i}),g(r,i);else if(p===`C`){let t=m(e[1]),a=h(e[2]),o=m(e[3]),l=h(e[4]);r=m(e[5]),i=h(e[6]),n.push({type:`C`,x1:t,y1:a,x2:o,y2:l,x:r,y:i}),g(t,a,o,l,r,i),s=o,c=l}else if(p===`S`){let t=d===`C`||d===`S`,a=t?2*r-s:r,o=t?2*i-c:i,l=m(e[1]),u=h(e[2]);r=m(e[3]),i=h(e[4]),n.push({type:`C`,x1:a,y1:o,x2:l,y2:u,x:r,y:i}),g(a,o,l,u,r,i),s=l,c=u}else if(p===`Q`){let t=m(e[1]),a=h(e[2]);r=m(e[3]),i=h(e[4]),n.push({type:`Q`,x1:t,y1:a,x:r,y:i}),g(t,a,r,i),l=t,u=a}else if(p===`T`){let t=d===`Q`||d===`T`,a=t?2*r-l:r,o=t?2*i-u:i;r=m(e[1]),i=h(e[2]),n.push({type:`Q`,x1:a,y1:o,x:r,y:i}),g(a,o,r,i),l=a,u=o}else if(p===`A`){let t=m(e[6]),a=h(e[7]),o=e[1],l=e[2];if(o===0||l===0)n.push({type:`L`,x:t,y:a}),g(t,a);else{let u=Ei(t,a,o,l,e[4],e[5],e[3],r,i);for(let e of u){let[t,r,i,a,o,l]=Di(e);n.push({type:`C`,x1:t,y1:r,x2:i,y2:a,x:o,y:l}),g(t,r,i,a,o,l),s=i,c=a}}r=t,i=a}else if(p===`Z`)n.push({type:`Z`}),r=a,i=o;else throw Error(`Unsupported SVG path command: ${t}`);p!==`C`&&p!==`S`&&p!==`A`&&(s=r,c=i),p!==`Q`&&p!==`T`&&(l=r,u=i),d=p}return{commands:n,bounds:f===1/0?null:{xMin:f,yMin:p,xMax:m,yMax:h}}}var Ii=Object.freeze({tileSize:128,spread:32,shapePadding:40,gutter:1,cubicTolerance:.25}),Li=0,Ri=1,zi=Math.sin(3),Bi=12,Vi=4;function Hi(e,t){return Math.abs(e.x-t.x)<=1e-9&&Math.abs(e.y-t.y)<=1e-9}function Ui(e,t){return{x:(e.x+t.x)*.5,y:(e.y+t.y)*.5}}function Wi(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function H(e){let t=Math.hypot(e.x,e.y);return t<=1e-12?null:{x:e.x/t,y:e.y/t}}function Gi(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Ki(e,t){return e.x*t.y-e.y*t.x}function qi(e,t){return e.x*t.x+e.y*t.y}function Ji(e,t){return qi(e,t)<=0||Math.abs(Ki(e,t))>zi}function Yi(e,t){return{x:e.x+t.x,y:e.y+t.y}}function Xi(e){let t=[],n=null,r=null,i=null;for(let a of e.commands)if(a.type===`M`){if(n)throw Error(`Sparse path atlas requires closed contours.`);r={x:a.x,y:a.y},i=r,n=[]}else if(a.type===`L`){if(!n||!r)throw Error(`Sparse path atlas edge requires a move.`);let e={x:a.x,y:a.y};Hi(r,e)||n.push({kind:`line`,p0:r,p1:Ui(r,e),p2:e,colorMask:0,startPseudoMask:0,endPseudoMask:0,startPseudoDomain:{x:0,y:0},endPseudoDomain:{x:0,y:0}}),r=e}else if(a.type===`Q`){if(!n||!r)throw Error(`Sparse path atlas edge requires a move.`);let e={x:a.x,y:a.y};n.push({kind:`quadratic`,p0:r,p1:{x:a.x1,y:a.y1},p2:e,colorMask:0,startPseudoMask:0,endPseudoMask:0,startPseudoDomain:{x:0,y:0},endPseudoDomain:{x:0,y:0}}),r=e}else if(a.type===`C`){if(!n||!r)throw Error(`Sparse path atlas edge requires a move.`);let e={x:a.x,y:a.y};n.push({kind:`cubic`,p0:r,p1:{x:a.x1,y:a.y1},p2:{x:a.x2,y:a.y2},p3:e,colorMask:0,startPseudoMask:0,endPseudoMask:0,startPseudoDomain:{x:0,y:0},endPseudoDomain:{x:0,y:0}}),r=e}else if(a.type===`Z`){if(!n||!r||!i)throw Error(`Sparse path atlas close requires a contour.`);if(Hi(r,i)||n.push({kind:`line`,p0:r,p1:Ui(r,i),p2:i,colorMask:0,startPseudoMask:0,endPseudoMask:0,startPseudoDomain:{x:0,y:0},endPseudoDomain:{x:0,y:0}}),n.length===0)throw Error(`Sparse path atlas contours must contain visible edges.`);t.push(n),n=null,r=null,i=null}if(n)throw Error(`Sparse path atlas requires closed contours.`);if(t.length===0)throw Error(`Sparse path atlas requires visible contours.`);return t}function Zi(e){return H(Gi(e.p1,e.p0))??H(Gi(e.p2,e.p0))}function Qi(e){return e.kind===`cubic`?H(Gi(e.p3,e.p2))??H(Gi(e.p3,e.p0)):e.kind===`quadratic`?H(Gi(e.p2,e.p1))??H(Gi(e.p2,e.p0)):H(Gi(e.p2,e.p0))}function $i(e,t){return t>0?{x:e.y,y:-e.x}:{x:-e.y,y:e.x}}function ea(e,t,n){let r=e.bounds,i=r.xMax-r.xMin,a=r.yMax-r.yMin,o=n??Math.max(i,a),s=[-i/o/2,-a/o/2,i/o/2,a/o/2],c=[1,1,1,1];for(let e of t){let t=Math.sign(e.reduce((e,t)=>e+Ki(t.p0,t.p3??t.p2),0));if(t!==0)for(let n=0;n<e.length;n++){let r=e[(n+e.length-1)%e.length],i=e[n],a=Qi(r),o=Zi(i);if(!a||!o||!Ji(a,o)||Ki(a,o)*t<=1e-9)continue;let s=$i(a,t),l=$i(o,t),u=H(Yi(s,l)),d=u?qi(u,l):0;if(!(d>1e-9))continue;let f={x:Math.max(-4,Math.min(Vi,u.x/d)),y:Math.max(-4,Math.min(Vi,u.y/d))};c[0]=Math.max(c[0],-f.x),c[1]=Math.max(c[1],-f.y),c[2]=Math.max(c[2],f.x),c[3]=Math.max(c[3],f.y)}}return{localBounds:s,strokePadding:c}}function ta(e,t=0){let n=e&t;if(n===1||n===2||n===4)return n^7;let r=e<<1;return(r|r>>3)&7}function na(e,t){return Math.floor(3+2.875*e/(t-1)-1.4375+.5)-3}function ra(e,t){let n=e.map((t,n)=>{let r=e[(n+e.length-1)%e.length],i=Qi(r),a=Zi(t);return!i||!a||Ji(i,a)}),r=n.flatMap((e,t)=>e?[t]:[]);if(r.length===0){t.colorMask=ta(t.colorMask);for(let n of e)n.colorMask=t.colorMask;return n}if(r.length===1){t.colorMask=ta(t.colorMask);let i=[t.colorMask,7];t.colorMask=ta(t.colorMask),i.push(t.colorMask);let a=r[0];if(e.length<3)for(let t of e)t.colorMask=7;else for(let t=0;t<e.length;t++){let n=1+na(t,e.length);e[(a+t)%e.length].colorMask=i[n]}return n}t.colorMask=ta(t.colorMask);let i=t.colorMask,a=0,o=r[0];for(let n=0;n<e.length;n++){let s=(o+n)%e.length;if(a+1<r.length&&r[a+1]===s){a++;let e=a===r.length-1?i:0;t.colorMask=ta(t.colorMask,e)}e[s].colorMask=t.colorMask}return n}function ia(e,t){for(let n=0;n<e.length;n++){let r=e[(n+e.length-1)%e.length],i=e[n],a=e[(n+1)%e.length],o=Qi(r),s=Zi(i),c=Qi(i),l=Zi(a),u=t[n]&&o&&s?H(Yi(o,s)):null,d=t[(n+1)%e.length]&&c&&l?H(Yi(c,l)):null;i.startPseudoDomain=u??{x:0,y:0},i.endPseudoDomain=d??{x:0,y:0},i.startPseudoMask=u?i.colorMask:0,i.endPseudoMask=d?i.colorMask:0}}function aa(e,t,n,r){return{x:n+e.x*t,y:r+e.y*t}}function oa(e,t,n,r){let i=Ui(e,t),a=Ui(t,n),o=Ui(n,r),s=Ui(i,a),c=Ui(a,o),l=Ui(s,c);return[[e,i,s,l],[l,c,o,r]]}function sa(e,t,n,r){let i={x:(3*(t.x+n.x)-e.x-r.x)*.25,y:(3*(t.y+n.y)-e.y-r.y)*.25},a={x:(e.x+2*i.x)/3,y:(e.y+2*i.y)/3},o={x:(2*i.x+r.x)/3,y:(2*i.y+r.y)/3};return{control:i,error:Math.max(Wi(t,a),Wi(n,o))}}function ca(e,t,n,r,i,a,o,s=0){let c=sa(e,t,n,r);if(c.error<=i||s>=Bi){o.push({p0:e,p1:c.control,p2:r,kind:Ri,...a});return}let[l,u]=oa(e,t,n,r);ca(l[0],l[1],l[2],l[3],i,{...a,endPseudoMask:0,endPseudoDomain:{x:0,y:0}},o,s+1),ca(u[0],u[1],u[2],u[3],i,{...a,startPseudoMask:0,startPseudoDomain:{x:0,y:0}},o,s+1)}function la(e){let t=new ArrayBuffer(e.length*64),n=new DataView(t);for(let t=0;t<e.length;t++){let r=e[t],i=t*64;[r.p0.x,r.p0.y,r.p1.x,r.p1.y,r.p2.x,r.p2.y,0,0].forEach((e,t)=>{n.setFloat32(i+t*4,e,!0)}),n.setFloat32(i+32,r.startPseudoDomain.x,!0),n.setFloat32(i+36,r.startPseudoDomain.y,!0),n.setFloat32(i+40,r.endPseudoDomain.x,!0),n.setFloat32(i+44,r.endPseudoDomain.y,!0),n.setUint32(i+48,r.kind,!0),n.setUint32(i+52,r.colorMask,!0),n.setUint32(i+56,r.jobIndex,!0),n.setUint32(i+60,r.startPseudoMask|r.endPseudoMask<<3,!0)}return t}function ua(e){let t=new ArrayBuffer(e.length*32),n=new DataView(t);for(let t=0;t<e.length;t++){let r=e[t],i=t*32;[r.edgeOffset,r.edgeCount,r.slotX,r.slotY,r.slotWidth,r.slotHeight,r.gutter,0].forEach((e,t)=>n.setUint32(i+t*4,e,!0))}return t}function da(e,t){let n=e.reduce((e,t)=>e+t.slotWidth*t.slotHeight,0),r=Math.max(...e.map(e=>e.slotWidth)),i=t??Math.max(r,Math.ceil(Math.sqrt(n)));if(!Number.isInteger(i)||i<r)throw Error(`Invalid sparse path atlas packing width.`);let a=0,o=0,s=0,c=0;return{placements:e.map(e=>{a>0&&a+e.slotWidth>i&&(a=0,o+=s,s=0);let t={x:a,y:o};return a+=e.slotWidth,s=Math.max(s,e.slotHeight),c=Math.max(c,a),t}),get width(){return c},get height(){return o+s}}}function fa(e,t={}){if(!Array.isArray(e)||e.length===0)throw Error(`Sparse path atlas requires a non-empty paths array.`);let n=t.tileSize??Ii.tileSize,r=t.spread??Ii.spread,i=t.shapePadding??Ii.shapePadding,a=t.gutter??Ii.gutter,o=t.cubicTolerance??Ii.cubicTolerance,s=t.normalizationSpan,c=t.tightPacking??!1,l=n-i*2;if(!Number.isInteger(n)||n<=0||l<=0||r<=0||r>i||!Number.isInteger(a)||a<1||o<=0||s!==void 0&&!(s>0))throw Error(`Invalid sparse path atlas dimensions.`);for(let t of e)if(typeof t!=`string`||t.trim()===``)throw Error(`Sparse path atlas paths must be SVG strings.`);let u=Array.from(new Set(e)),d=n+a*2,f=Math.ceil(Math.sqrt(u.length)),p=u.map(e=>{let t=Fi(e);if(!t.bounds)throw Error(`Sparse path atlas path must have visible bounds.`);let r=t.bounds.xMax-t.bounds.xMin,o=t.bounds.yMax-t.bounds.yMin,u=Math.max(r,o);if(!(u>0))throw Error(`Sparse path atlas path must have non-zero bounds.`);let d=l/(s??u),f=c?Math.max(1,Math.ceil(r*d+i*2)):n,p=c?Math.max(1,Math.ceil(o*d+i*2)):n;return{pathString:e,path:t,pathWidth:r,pathHeight:o,scale:d,tileWidth:f,tileHeight:p,slotWidth:f+a*2,slotHeight:p+a*2}}),m=c?da(p,t.maxAtlasWidth):null,h=Math.ceil(u.length/f),g=m?.width??f*d,_=m?.height??h*d,v=[],y=[],b=new Map;for(let e=0;e<u.length;e++){let{pathString:t,path:n,pathWidth:r,pathHeight:i,scale:c,tileWidth:l,tileHeight:u,slotWidth:h,slotHeight:x}=p[e],S=e%f,C=Math.floor(e/f),w=m?.placements[e].x??S*d,T=m?.placements[e].y??C*d,E=w+a+(l-r*c)*.5-n.bounds.xMin*c,D=T+a+(u-i*c)*.5-n.bounds.yMin*c,O=v.length,k=Xi(n),A={colorMask:6};for(let t of k){ia(t,ra(t,A));for(let n of t){let t=aa(n.p0,c,E,D),r=aa(n.p1,c,E,D),i=aa(n.p2,c,E,D);n.kind===`cubic`?ca(t,r,i,aa(n.p3,c,E,D),o,{colorMask:n.colorMask,startPseudoMask:n.startPseudoMask,endPseudoMask:n.endPseudoMask,startPseudoDomain:n.startPseudoDomain,endPseudoDomain:n.endPseudoDomain,jobIndex:e},v):v.push({p0:t,p1:r,p2:i,kind:n.kind===`line`?Li:Ri,colorMask:n.colorMask,startPseudoMask:n.startPseudoMask,endPseudoMask:n.endPseudoMask,startPseudoDomain:n.startPseudoDomain,endPseudoDomain:n.endPseudoDomain,jobIndex:e})}}y.push({edgeOffset:O,edgeCount:v.length-O,slotX:w,slotY:T,slotWidth:h,slotHeight:x,tileWidth:l,tileHeight:u,gutter:a});let{localBounds:ee,strokePadding:te}=ea(n,k,s);b.set(t,[(w+a+.5)/g,(T+a+.5)/_,(w+a+l-.5)/g,(T+a+u-.5)/_,...ee,...te])}let x=new Float32Array(e.length*12);for(let t=0;t<e.length;t++)x.set(b.get(e[t]),t*12);return{width:g,height:_,tileSize:n,shapePixels:l,spread:r,gutter:a,slotSize:d,maxSlotWidth:Math.max(...y.map(e=>e.slotWidth)),maxSlotHeight:Math.max(...y.map(e=>e.slotHeight)),columns:f,pathCount:e.length,uniquePathCount:u.length,entries:x,segments:v,jobs:y,segmentData:la(v),jobData:ua(y)}}var pa=`
struct Segment {
    p0p1: vec4<f32>,
    p2pad: vec4<f32>,
    pseudoDomains: vec4<f32>,
    metadata: vec4<u32>,
};
`,ma=`
struct Job {
    edgeRange: vec4<u32>,
    tileInfo: vec4<u32>,
};

struct Params {
    atlasSize: vec2<u32>,
    maxSlotSize: vec2<u32>,
    spread: f32,
    minDeviationRatio: f32,
    jobCount: u32,
    passMode: u32,
};
`,ha=`
fn quadraticPoint(
    p0: vec2<f32>,
    p1: vec2<f32>,
    p2: vec2<f32>,
    t: f32
) -> vec2<f32> {
    return mix(mix(p0, p1, t), mix(p1, p2, t), t);
}
`,ga=`
${pa}
${ma}

struct VertexOut {
    @builtin(position) position: vec4<f32>,
    @location(0) @interpolate(flat) p0: vec2<f32>,
    @location(1) @interpolate(flat) p1: vec2<f32>,
    @location(2) @interpolate(flat) p2: vec2<f32>,
    @location(3) @interpolate(flat) kind: u32,
    @location(4) @interpolate(flat) colorMask: u32,
    @location(5) @interpolate(flat) pseudoMasks: u32,
    @location(6) @interpolate(flat) startPseudoDomain: vec2<f32>,
    @location(7) @interpolate(flat) endPseudoDomain: vec2<f32>,
};

@group(0) @binding(0) var<storage, read> segments: array<Segment>;
@group(0) @binding(1) var<storage, read> jobs: array<Job>;
@group(0) @binding(2) var<storage, read_write> scratch: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read_write> trueScratch: array<atomic<u32>>;
@group(0) @binding(4) var<uniform> params: Params;

@vertex
fn vs_main(
    @builtin(vertex_index) vertexIndex: u32,
    @builtin(instance_index) instanceIndex: u32
) -> VertexOut {
    let segment = segments[instanceIndex];
    let job = jobs[segment.metadata.z];
    let p0 = segment.p0p1.xy;
    let p1 = segment.p0p1.zw;
    let p2 = segment.p2pad.xy;
    let margin = vec2<f32>(params.spread + 1.0);
    let slotMin = vec2<f32>(job.edgeRange.zw);
    let slotMax = slotMin + vec2<f32>(job.tileInfo.xy);
    let boundsMin = max(floor(min(p0, min(p1, p2)) - margin), slotMin);
    let boundsMax = min(ceil(max(p0, max(p1, p2)) + margin), slotMax);
    var corners = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(1.0, 1.0)
    );
    let pixel = mix(boundsMin, boundsMax, corners[vertexIndex]);
    let clip = vec2<f32>(
        pixel.x / f32(params.atlasSize.x) * 2.0 - 1.0,
        1.0 - pixel.y / f32(params.atlasSize.y) * 2.0
    );
    var out: VertexOut;
    out.position = vec4<f32>(clip, 0.0, 1.0);
    out.p0 = p0;
    out.p1 = p1;
    out.p2 = p2;
    out.kind = segment.metadata.x;
    out.colorMask = segment.metadata.y;
    out.pseudoMasks = segment.metadata.w;
    out.startPseudoDomain = segment.pseudoDomains.xy;
    out.endPseudoDomain = segment.pseudoDomains.zw;
    return out;
}

struct DistanceSample {
    magnitude: f32,
    t: f32,
};

fn lineDistance(
    point: vec2<f32>,
    p0: vec2<f32>,
    p1: vec2<f32>
) -> DistanceSample {
    let edge = p1 - p0;
    let denominator = dot(edge, edge);
    if (denominator <= 1e-12) {
        return DistanceSample(distance(point, p0), 0.0);
    }
    let t = clamp(dot(point - p0, edge) / denominator, 0.0, 1.0);
    // Incident edges must measure a shared endpoint from identical coordinates.
    if (t == 0.0) { return DistanceSample(distance(point, p0), t); }
    if (t == 1.0) { return DistanceSample(distance(point, p1), t); }
    return DistanceSample(distance(point, p0 + edge * t), t);
}

${ha}

fn quadraticDistance(
    point: vec2<f32>,
    p0: vec2<f32>,
    p1: vec2<f32>,
    p2: vec2<f32>
) -> DistanceSample {
    var bestT = 0.0;
    var bestSquared = dot(point - p0, point - p0);
    for (var sample = 1u; sample <= 8u; sample++) {
        let t = f32(sample) / 8.0;
        let delta = point - quadraticPoint(p0, p1, p2, t);
        let squared = dot(delta, delta);
        if (squared < bestSquared) {
            bestSquared = squared;
            bestT = t;
        }
    }
    let secondDerivative = 2.0 * (p2 - 2.0 * p1 + p0);
    for (var iteration = 0u; iteration < 4u; iteration++) {
        let curve = quadraticPoint(p0, p1, p2, bestT);
        let derivative = 2.0 * (
            (1.0 - bestT) * (p1 - p0) + bestT * (p2 - p1)
        );
        let delta = curve - point;
        let numerator = dot(delta, derivative);
        let denominator = dot(derivative, derivative) +
            dot(delta, secondDerivative);
        if (abs(denominator) > 1e-8) {
            bestT = clamp(bestT - numerator / denominator, 0.0, 1.0);
        }
    }
    return DistanceSample(
        distance(point, quadraticPoint(p0, p1, p2, bestT)),
        bestT
    );
}

fn signedPerpendicularDistance(
    point: vec2<f32>,
    endpoint: vec2<f32>,
    direction: vec2<f32>,
    fallback: f32
) -> f32 {
    let lengthSquared = dot(direction, direction);
    if (lengthSquared <= 1e-12) {
        return fallback;
    }
    let delta = point - endpoint;
    let perpendicular =
        (delta.x * direction.y - delta.y * direction.x) /
        sqrt(lengthSquared);
    return select(fallback, perpendicular, abs(perpendicular) < abs(fallback));
}

fn channelDistance(
    base: f32,
    channel: u32,
    startMask: u32,
    endMask: u32,
    startDistance: f32,
    endDistance: f32
) -> f32 {
    var value = base;
    if ((startMask & channel) != 0u) {
        value = select(
            value,
            startDistance,
            abs(startDistance) < abs(value)
        );
    }
    if ((endMask & channel) != 0u) {
        value = select(value, endDistance, abs(endDistance) < abs(value));
    }
    return value;
}

// Finite nonnegative f32 magnitudes use 31 bits; shift their inverse rank to
// retain every magnitude bit and the existing positive-sign tie preference.
fn candidatePriority(value: f32) -> u32 {
    let rank = (0x7fffffffu - bitcast<u32>(abs(value))) << 1u;
    let positive = select(0u, 1u, value >= 0.0);
    return rank | positive;
}

fn alignmentPriority(alignment: f32, signedDistance: f32) -> u32 {
    // Alignment is finite in [0, 1], so its 31-bit rank leaves a final sign bit.
    let rank = (0x7fffffffu - bitcast<u32>(alignment)) << 1u;
    return rank | select(0u, 1u, signedDistance >= 0.0);
}

@fragment
fn fs_main(in: VertexOut) -> @location(0) vec4<f32> {
    let point = in.position.xy;
    var sample = lineDistance(point, in.p0, in.p2);
    if (in.kind == 1u) {
        sample = quadraticDistance(point, in.p0, in.p1, in.p2);
    }
    if (!(sample.magnitude >= 0.0)) {
        discard;
    }
    var direction = in.p2 - in.p0;
    var closestPoint = mix(in.p0, in.p2, sample.t);
    if (in.kind == 1u) {
        direction = 2.0 * (
            (1.0 - sample.t) * (in.p1 - in.p0) +
            sample.t * (in.p2 - in.p1)
        );
        closestPoint = quadraticPoint(in.p0, in.p1, in.p2, sample.t);
        if (dot(direction, direction) <= 1e-12) {
            direction = in.p2 - in.p0;
        }
    }
    if (sample.t == 0.0) { closestPoint = in.p0; }
    if (sample.t == 1.0) { closestPoint = in.p2; }
    let closestDelta = point - closestPoint;
    let edgeCross =
        closestDelta.x * direction.y - closestDelta.y * direction.x;
    let signedDistance = select(
        -sample.magnitude,
        sample.magnitude,
        edgeCross >= 0.0
    );
    let pixel = vec2<u32>(floor(point));
    let pixelIndex = pixel.y * params.atlasSize.x + pixel.x;
    if (params.passMode == 0u) {
        let priority = candidatePriority(signedDistance);
        if ((in.colorMask & 1u) != 0u) {
            atomicMax(&trueScratch[pixelIndex * 3u], priority);
        }
        if ((in.colorMask & 2u) != 0u) {
            atomicMax(&trueScratch[pixelIndex * 3u + 1u], priority);
        }
        if ((in.colorMask & 4u) != 0u) {
            atomicMax(&trueScratch[pixelIndex * 3u + 2u], priority);
        }
        return vec4<f32>(0.0);
    }
    let alignment = select(
        0.0,
        clamp(abs(dot(closestDelta, direction)) / max(sample.magnitude * length(direction), 1e-12), 0.0, 1.0),
        sample.t <= 0.0 || sample.t >= 1.0
    );
    let angleOffset = params.atlasSize.x * params.atlasSize.y * 3u;
    // Based on msdfgen's nearest-edge perpendicular-distance selector:
    // https://github.com/Chlumsky/msdfgen/blob/1874bcf7d9624ccc85b4bc9a85d78116f690f35b/core/edge-selectors.cpp
    // Compare magnitude, then alignment; sign only breaks a remaining geometric tie.
    let truePriority = candidatePriority(signedDistance);
    let anglePriority = alignmentPriority(alignment, signedDistance);
    if (params.passMode == 1u) {
        for (var channel = 0u; channel < 3u; channel++) {
            let index = pixelIndex * 3u + channel;
            if ((in.colorMask & (1u << channel)) != 0u &&
                (truePriority >> 1u) == (atomicLoad(&trueScratch[index]) >> 1u)) {
                atomicMax(&trueScratch[angleOffset + index], anglePriority);
            }
        }
        return vec4<f32>(0.0);
    }
    var startDirection = in.p2 - in.p0;
    var endDirection = startDirection;
    if (in.kind == 1u) {
        startDirection = in.p1 - in.p0;
        endDirection = in.p2 - in.p1;
        if (dot(startDirection, startDirection) <= 1e-12) {
            startDirection = in.p2 - in.p0;
        }
        if (dot(endDirection, endDirection) <= 1e-12) {
            endDirection = in.p2 - in.p0;
        }
    }
    var startDistance = signedDistance;
    var nearestStartDistance = signedDistance;
    if (
        sample.t <= 1e-5 &&
        dot(point - in.p0, startDirection) < 0.0
    ) {
        let candidate = signedPerpendicularDistance(
            point,
            in.p0,
            startDirection,
            signedDistance
        );
        nearestStartDistance = candidate;
        // Include the bisector itself so symmetric corners do not retain a
        // one-pixel radial seam.
        if (dot(point - in.p0, in.startPseudoDomain) >= 0.0) {
            startDistance = candidate;
        }
    }
    var endDistance = signedDistance;
    var nearestEndDistance = signedDistance;
    if (
        sample.t >= 1.0 - 1e-5 &&
        dot(point - in.p2, endDirection) > 0.0
    ) {
        let candidate = signedPerpendicularDistance(
            point,
            in.p2,
            endDirection,
            signedDistance
        );
        nearestEndDistance = candidate;
        if (dot(point - in.p2, in.endPseudoDomain) <= 0.0) {
            endDistance = candidate;
        }
    }
    let startMask = in.pseudoMasks & 7u;
    let endMask = (in.pseudoMasks >> 3u) & 7u;
    for (var channel = 0u; channel < 3u; channel++) {
        let mask = 1u << channel;
        if ((in.colorMask & mask) == 0u) { continue; }
        let nearestPriority = atomicLoad(&trueScratch[pixelIndex * 3u + channel]);
        let selectedAngle = atomicLoad(&trueScratch[angleOffset + pixelIndex * 3u + channel]);
        let nearest = (truePriority >> 1u) == (nearestPriority >> 1u) &&
            anglePriority == selectedAngle;
        var candidate = channelDistance(
            signedDistance,
            mask,
            startMask,
            endMask,
            startDistance,
            endDistance
        );
        if (nearest) {
            // The nearest edge converts independently of sharp-corner auxiliary masks.
            candidate = channelDistance(signedDistance, mask, mask, mask,
                nearestStartDistance, nearestEndDistance);
        }
        if (nearest || (
            abs(candidate) < sample.magnitude &&
            abs(candidate) <= params.spread &&
            (candidate >= 0.0) == ((selectedAngle & 1u) != 0u)
        )) {
            atomicMax(&scratch[pixelIndex * 3u + channel], candidatePriority(
                clamp(candidate, -params.spread, params.spread)));
        }
    }
    return vec4<f32>(0.0);
}
`,_a=`
${pa}
${ma}

@group(0) @binding(0) var<storage, read> segments: array<Segment>;
@group(0) @binding(1) var<storage, read> jobs: array<Job>;
@group(0) @binding(2) var<storage, read_write> scratch: array<atomic<u32>>;
@group(0) @binding(3) var rawOutput: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var<uniform> params: Params;
@group(0) @binding(5) var<storage, read> trueScratch: array<u32>;

${ha}

fn lineCrossesRay(point: vec2<f32>, p0: vec2<f32>, p1: vec2<f32>) -> bool {
    let straddles = (p0.y <= point.y && point.y < p1.y) ||
        (p1.y <= point.y && point.y < p0.y);
    if (!straddles) {
        return false;
    }
    let x = p0.x + (point.y - p0.y) * (p1.x - p0.x) / (p1.y - p0.y);
    return x > point.x;
}

// Apply the same lower-inclusive, upper-exclusive endpoint rule as line
// crossings. Whole quadratic roots cannot apply this rule consistently at a
// shared extremum and can leave a one-pixel sign streak across the tile.
fn monotonicQuadraticCrossesRay(
    point: vec2<f32>,
    p0: vec2<f32>,
    p1: vec2<f32>,
    p2: vec2<f32>
) -> bool {
    let straddles = (p0.y <= point.y && point.y < p2.y) ||
        (p2.y <= point.y && point.y < p0.y);
    if (!straddles) {
        return false;
    }
    let a = p0.y - 2.0 * p1.y + p2.y;
    let b = 2.0 * (p1.y - p0.y);
    let c = p0.y - point.y;
    var t = 0.0;
    if (abs(a) <= 1e-6) {
        if (abs(b) <= 1e-6) {
            return false;
        }
        t = -c / b;
    } else {
        let discriminant = max(b * b - 4.0 * a * c, 0.0);
        let root = sqrt(discriminant);
        let first = (-b - root) / (2.0 * a);
        let second = (-b + root) / (2.0 * a);
        t = select(second, first, first >= -1e-5 && first <= 1.0 + 1e-5);
    }
    return quadraticPoint(p0, p1, p2, clamp(t, 0.0, 1.0)).x > point.x;
}

fn quadraticCrossingParity(
    point: vec2<f32>,
    p0: vec2<f32>,
    p1: vec2<f32>,
    p2: vec2<f32>
) -> bool {
    let denominator = p0.y - 2.0 * p1.y + p2.y;
    if (abs(denominator) <= 1e-6) {
        return monotonicQuadraticCrossesRay(point, p0, p1, p2);
    }
    let extremum = (p0.y - p1.y) / denominator;
    if (extremum <= 1e-5 || extremum >= 1.0 - 1e-5) {
        return monotonicQuadraticCrossesRay(point, p0, p1, p2);
    }
    let p01 = mix(p0, p1, extremum);
    let p12 = mix(p1, p2, extremum);
    let split = mix(p01, p12, extremum);
    return monotonicQuadraticCrossesRay(point, p0, p01, split) !=
        monotonicQuadraticCrossesRay(point, split, p12, p2);
}

fn decodeDistance(priority: u32) -> f32 {
    if (priority == 0u) {
        return params.spread;
    }
    let orderedMagnitude = 0x7fffffffu - (priority >> 1u);
    let magnitude = min(bitcast<f32>(orderedMagnitude), params.spread);
    return select(-magnitude, magnitude, (priority & 1u) != 0u);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
    if (gid.z >= params.jobCount) {
        return;
    }
    let job = jobs[gid.z];
    if (gid.x >= job.tileInfo.x || gid.y >= job.tileInfo.y) {
        return;
    }
    let pixel = job.edgeRange.zw + gid.xy;
    let point = vec2<f32>(pixel) + vec2<f32>(0.5);
    var inside = false;
    let edgeEnd = job.edgeRange.x + job.edgeRange.y;
    for (var edgeIndex = job.edgeRange.x; edgeIndex < edgeEnd; edgeIndex++) {
        let segment = segments[edgeIndex];
        let p0 = segment.p0p1.xy;
        let p1 = segment.p0p1.zw;
        let p2 = segment.p2pad.xy;
        var crosses = lineCrossesRay(point, p0, p2);
        if (segment.metadata.x == 1u) {
            crosses = quadraticCrossingParity(point, p0, p1, p2);
        }
        if (crosses) {
            inside = !inside;
        }
    }
    let pixelIndex = pixel.y * params.atlasSize.x + pixel.x;
    let expectedSign = select(-1.0, 1.0, inside);
    var value = vec3<f32>(
        decodeDistance(atomicLoad(&scratch[pixelIndex * 3u])),
        decodeDistance(atomicLoad(&scratch[pixelIndex * 3u + 1u])),
        decodeDistance(atomicLoad(&scratch[pixelIndex * 3u + 2u]))
    );
    let rawMedian = max(
        min(value.r, value.g),
        min(max(value.r, value.g), value.b)
    );
    // Like msdfgen's sign correction, preserve the independently signed color
    // distances and only invert the triplet when its median disagrees with the
    // shape fill. This channel topology is what keeps acute corners sharp when
    // neighboring texels are filtered.
    if ((rawMedian >= 0.0) != inside) {
        value = -value;
    }
    // Preserve a regular signed distance beside the colored distances. Wide,
    // soft effects need the nearest edge regardless of its MSDF color.
    let trueDistance = min(
        abs(decodeDistance(trueScratch[pixelIndex * 3u])),
        min(
            abs(decodeDistance(trueScratch[pixelIndex * 3u + 1u])),
            abs(decodeDistance(trueScratch[pixelIndex * 3u + 2u]))
        )
    ) * expectedSign;
    textureStore(
        rawOutput,
        vec2<i32>(pixel),
        vec4<f32>(value, trueDistance)
    );
}
`,va=`
${ma}

@group(0) @binding(0) var rawInput: texture_2d<f32>;
@group(0) @binding(1) var finalOutput: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var<storage, read> jobs: array<Job>;

fn median3(value: vec3<f32>) -> f32 {
    return max(min(value.r, value.g), min(max(value.r, value.g), value.b));
}

fn interpolatedMedian(a: vec3<f32>, b: vec3<f32>, t: f32) -> f32 {
    return median3(mix(a, b, t));
}

// This is the unprotected linear-neighbor subset of msdfgen's interpolation
// artifact classifier. The focused regression matrix guards the sharp corners
// that canonical msdfgen protects with a separate stencil.
fn isInterpolationArtifact(
    a: vec3<f32>,
    b: vec3<f32>,
    am: f32,
    bm: f32,
    firstChannel: u32,
    secondChannel: u32,
    span: f32
) -> bool {
    let differenceA = a[firstChannel] - a[secondChannel];
    let differenceB = b[firstChannel] - b[secondChannel];
    let denominator = differenceA - differenceB;
    if (abs(denominator) <= 1e-6) {
        return false;
    }
    let t = differenceA / denominator;
    if (t <= 0.01 || t >= 0.99) {
        return false;
    }
    let interpolated = interpolatedMedian(a, b, t);
    let invertsInside = am > 0.0 && bm > 0.0 && interpolated <= 0.0;
    let invertsOutside = am < 0.0 && bm < 0.0 && interpolated >= 0.0;
    let leavesEndpointRange =
        interpolated < min(am, bm) || interpolated > max(am, bm);
    if (!invertsInside && !invertsOutside && !leavesEndpointRange) {
        return false;
    }
    let distanceFromA = t * span;
    let distanceFromB = (1.0 - t) * span;
    let withinExpectedRange =
        interpolated >= am - distanceFromA &&
        interpolated <= am + distanceFromA &&
        interpolated >= bm - distanceFromB &&
        interpolated <= bm + distanceFromB;
    return !withinExpectedRange;
}

fn hasLinearArtifact(a: vec3<f32>, b: vec3<f32>) -> bool {
    let am = median3(a);
    let bm = median3(b);
    // Correct only the texel farther from the contour to minimize collateral
    // changes to edge and corner reconstruction.
    if (abs(am) < abs(bm)) {
        return false;
    }
    let span = params.minDeviationRatio;
    return
        isInterpolationArtifact(a, b, am, bm, 0u, 1u, span) ||
        isInterpolationArtifact(a, b, am, bm, 1u, 2u, span) ||
        isInterpolationArtifact(a, b, am, bm, 2u, 0u, span);
}

fn diagonalRootIsArtifact(
    a: vec3<f32>,
    linear: vec3<f32>,
    quadratic: vec3<f32>,
    am: f32,
    dm: f32,
    t: f32
) -> bool {
    if (t <= 0.01 || t >= 0.99) {
        return false;
    }
    let interpolated = median3(a + t * linear + t * t * quadratic);
    let invertsInside = am > 0.0 && dm > 0.0 && interpolated <= 0.0;
    let invertsOutside = am < 0.0 && dm < 0.0 && interpolated >= 0.0;
    if (!invertsInside && !invertsOutside) {
        return false;
    }
    let span = params.minDeviationRatio * sqrt(2.0);
    let distanceFromA = t * span;
    let distanceFromD = (1.0 - t) * span;
    let withinExpectedRange =
        interpolated >= am - distanceFromA &&
        interpolated <= am + distanceFromA &&
        interpolated >= dm - distanceFromD &&
        interpolated <= dm + distanceFromD;
    return !withinExpectedRange;
}

fn diagonalChannelPairHasArtifact(
    a: vec3<f32>,
    linear: vec3<f32>,
    quadratic: vec3<f32>,
    am: f32,
    dm: f32,
    firstChannel: u32,
    secondChannel: u32
) -> bool {
    let constant = a[firstChannel] - a[secondChannel];
    let linearCoefficient =
        linear[firstChannel] - linear[secondChannel];
    let quadraticCoefficient =
        quadratic[firstChannel] - quadratic[secondChannel];
    if (abs(quadraticCoefficient) <= 1e-6) {
        if (abs(linearCoefficient) <= 1e-6) {
            return false;
        }
        return diagonalRootIsArtifact(
            a,
            linear,
            quadratic,
            am,
            dm,
            -constant / linearCoefficient
        );
    }
    let discriminant =
        linearCoefficient * linearCoefficient -
        4.0 * quadraticCoefficient * constant;
    if (discriminant < 0.0) {
        return false;
    }
    let rootOffset = sqrt(discriminant);
    let denominator = 2.0 * quadraticCoefficient;
    return
        diagonalRootIsArtifact(
            a,
            linear,
            quadratic,
            am,
            dm,
            (-linearCoefficient - rootOffset) / denominator
        ) ||
        diagonalRootIsArtifact(
            a,
            linear,
            quadratic,
            am,
            dm,
            (-linearCoefficient + rootOffset) / denominator
        );
}

// This is the inversion-only part of msdfgen's diagonal bilinear classifier.
// It removes false inside/outside crossings without applying the broader
// unprotected correction that can erase legitimate acute tips.
fn hasDiagonalArtifact(
    a: vec3<f32>,
    b: vec3<f32>,
    c: vec3<f32>,
    d: vec3<f32>
) -> bool {
    let am = median3(a);
    let dm = median3(d);
    if (abs(am) < abs(dm)) {
        return false;
    }
    let abc = a - b - c;
    let linear = -a - abc;
    let quadratic = d + abc;
    return
        diagonalChannelPairHasArtifact(
            a, linear, quadratic, am, dm, 0u, 1u
        ) ||
        diagonalChannelPairHasArtifact(
            a, linear, quadratic, am, dm, 1u, 2u
        ) ||
        diagonalChannelPairHasArtifact(
            a, linear, quadratic, am, dm, 2u, 0u
        );
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
    if (gid.z >= params.jobCount) {
        return;
    }
    let job = jobs[gid.z];
    if (gid.x >= job.tileInfo.x || gid.y >= job.tileInfo.y) {
        return;
    }
    let slotMin = vec2<i32>(job.edgeRange.zw);
    let slotMax = slotMin + vec2<i32>(job.tileInfo.xy);
    let coordinate = slotMin + vec2<i32>(gid.xy);
    let rawValue = textureLoad(rawInput, coordinate, 0);
    var value = rawValue.rgb;
    let trueDistance = rawValue.a;
    let offsets = array<vec2<i32>, 4>(
        vec2<i32>(-1, 0),
        vec2<i32>(1, 0),
        vec2<i32>(0, -1),
        vec2<i32>(0, 1)
    );
    var needsCorrection = false;
    for (var index = 0u; index < 4u; index++) {
        let neighbor = coordinate + offsets[index];
        if (
            neighbor.x < slotMin.x ||
            neighbor.y < slotMin.y ||
            neighbor.x >= slotMax.x ||
            neighbor.y >= slotMax.y
        ) {
            continue;
        }
        let neighborValue = textureLoad(rawInput, neighbor, 0).rgb;
        if (hasLinearArtifact(value, neighborValue)) {
            needsCorrection = true;
            break;
        }
    }
    let diagonalOffsets = array<vec2<i32>, 4>(
        vec2<i32>(-1, -1),
        vec2<i32>(1, -1),
        vec2<i32>(-1, 1),
        vec2<i32>(1, 1)
    );
    for (var index = 0u; index < 4u && !needsCorrection; index++) {
        let diagonalOffset = diagonalOffsets[index];
        let horizontal = coordinate + vec2<i32>(diagonalOffset.x, 0);
        let vertical = coordinate + vec2<i32>(0, diagonalOffset.y);
        let diagonal = coordinate + diagonalOffset;
        if (
            diagonal.x < slotMin.x ||
            diagonal.y < slotMin.y ||
            diagonal.x >= slotMax.x ||
            diagonal.y >= slotMax.y
        ) {
            continue;
        }
        let horizontalValue = textureLoad(rawInput, horizontal, 0).rgb;
        let verticalValue = textureLoad(rawInput, vertical, 0).rgb;
        let diagonalValue = textureLoad(rawInput, diagonal, 0).rgb;
        if (
            hasDiagonalArtifact(
                value,
                horizontalValue,
                verticalValue,
                diagonalValue
            )
        ) {
            needsCorrection = true;
        }
    }
    if (needsCorrection) {
        value = vec3<f32>(median3(value));
    }
    textureStore(finalOutput, coordinate, vec4<f32>(value, trueDistance));
}
`,ya=new WeakMap;function ba(e){let t=ya.get(e);if(!t){let n=e.createShaderModule({label:`sparse path edge raster shader`,code:ga}),r=e.createShaderModule({label:`sparse path raw distance shader`,code:_a}),i=e.createShaderModule({label:`sparse path correction shader`,code:va});t={edge:e.createRenderPipeline({label:`sparse path edge raster pipeline`,layout:`auto`,vertex:{module:n,entryPoint:`vs_main`},fragment:{module:n,entryPoint:`fs_main`,targets:[{format:`rgba16float`}]},primitive:{topology:`triangle-list`}}),raw:e.createComputePipeline({label:`sparse path raw distance pipeline`,layout:`auto`,compute:{module:r,entryPoint:`main`}}),correction:e.createComputePipeline({label:`sparse path correction pipeline`,layout:`auto`,compute:{module:i,entryPoint:`main`}})},ya.set(e,t)}return t}function xa(e,t){let n=new ArrayBuffer(32),r=new DataView(n);return r.setUint32(0,e.width,!0),r.setUint32(4,e.height,!0),r.setUint32(8,e.maxSlotWidth,!0),r.setUint32(12,e.maxSlotHeight,!0),r.setFloat32(16,e.spread,!0),r.setFloat32(20,1.1111112,!0),r.setUint32(24,e.uniquePathCount,!0),r.setUint32(28,t,!0),n}var Sa=44,Ca=67108864;function wa(e){return Math.max(4,Math.ceil(e/4)*4)}function Ta(e,t){return JSON.stringify([e,t.tileSize??null,t.spread??null,t.shapePadding??null,t.gutter??null,t.cubicTolerance??null,t.normalizationSpan??null,t.tightPacking??!1,t.maxAtlasWidth??null])}var Ea=class{#e;#t;#n=!1;#r=0;#i=0;#a;#o=null;#s=null;#c=null;#l=null;#u=null;#d=null;#f=new Map;constructor(e,t={}){if(this.#e=e,this.#t=t.maxScratchBytes??Ca,!Number.isSafeInteger(this.#t)||this.#t<Sa)throw Error(`MSDF scratch limit must be a positive integer.`);this.#a={segments:null,jobs:null}}#p(e){e&&this.#e.queue.onSubmittedWorkDone().then(()=>e.destroy(),()=>e.destroy())}#m(e,t){let n=this.#a[t];if(e<=(n?.size??0))return;let r=wa(e),i=Math.max(4,n?.size??0);for(;i<r;)i*=2;let a=this.#e.limits.maxStorageBufferBindingSize??1/0;if(i>a)throw Error(`MSDF ${t} exceed the device buffer limit.`);let o=n;this.#a[t]=this.#e.createBuffer({label:`MSDF reusable ${t}`,size:i,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.#p(o)}#h(e,t){let n=Math.max(e,this.#r),r=Math.max(t,this.#i);if(n===this.#r&&r===this.#i)return;let i=this.#e.limits.maxTextureDimension2D,a=n*r,o=a*Sa,s=a*3*4,c=this.#e.limits.maxStorageBufferBindingSize??1/0;if(n>i||r>i||o>this.#t||s*2>c||s*2>this.#e.limits.maxBufferSize)throw Error(`MSDF generation needs ${o} scratch bytes, exceeding its configured or device limit.`);let l=this.#l,u=this.#u,d=this.#d;this.#l=this.#e.createBuffer({label:`MSDF reusable atomic scratch`,size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.#u=this.#e.createBuffer({label:`MSDF reusable true-distance scratch`,size:s*2,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),this.#d=this.#e.createTexture({label:`MSDF reusable raw distances`,size:[n,r],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),this.#r=n,this.#i=r,this.#p(l),this.#p(u),this.#p(d)}#g(){this.#o||(this.#o=this.#e.createBuffer({label:`MSDF true-distance parameters`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#c=this.#e.createBuffer({label:`MSDF alignment parameters`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#s=this.#e.createBuffer({label:`MSDF pseudo-distance parameters`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}))}createAtlas(e,t={},n=`path atlas`){if(this.#n)throw Error(`MSDF atlas generator has been destroyed.`);let r=fa(e,t);this.#m(r.segmentData.byteLength,`segments`),this.#m(r.jobData.byteLength,`jobs`),this.#h(r.width,r.height),this.#g();let i=this.#a.segments,a=this.#a.jobs,o=this.#o,s=this.#c,c=this.#s,l=this.#l,u=this.#u,d=this.#d,f=ba(this.#e);this.#e.queue.writeBuffer(i,0,z(new Uint8Array(r.segmentData))),this.#e.queue.writeBuffer(a,0,z(new Uint8Array(r.jobData))),this.#e.queue.writeBuffer(o,0,z(new Uint8Array(xa(r,0)))),this.#e.queue.writeBuffer(s,0,z(new Uint8Array(xa(r,1)))),this.#e.queue.writeBuffer(c,0,z(new Uint8Array(xa(r,2))));let p=this.#e.createTexture({label:n,size:[r.width,r.height],format:`rgba16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),m=this.#e.createBuffer({label:P(n,`entries`),size:r.entries.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.#e.queue.writeBuffer(m,0,z(r.entries));let h=(e,t)=>this.#e.createBindGroup({label:P(n,e+` edge raster bindings`),layout:f.edge.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:{buffer:a}},{binding:2,resource:{buffer:l}},{binding:3,resource:{buffer:u}},{binding:4,resource:{buffer:t}}]}),g=h(`true-distance`,o),_=h(`alignment`,s),v=h(`pseudo-distance`,c),y=this.#e.createBindGroup({label:P(n,`raw distance bindings`),layout:f.raw.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:{buffer:a}},{binding:2,resource:{buffer:l}},{binding:3,resource:d.createView()},{binding:4,resource:{buffer:c}},{binding:5,resource:{buffer:u}}]}),b=this.#e.createBindGroup({label:P(n,`correction bindings`),layout:f.correction.getBindGroupLayout(0),entries:[{binding:0,resource:d.createView()},{binding:1,resource:p.createView()},{binding:2,resource:{buffer:c}},{binding:3,resource:{buffer:a}}]}),x=r.width*r.height*3*4,S=this.#e.createCommandEncoder({label:P(n,`generation commands`)}),C=(e,t,i)=>{let a=S.beginRenderPass({label:P(n,e+` edge raster pass`),colorAttachments:[i?{view:p.createView(),clearValue:[0,0,0,0],loadOp:`clear`,storeOp:`store`}:{view:p.createView(),loadOp:`load`,storeOp:`store`}]});a.setPipeline(f.edge),a.setBindGroup(0,t),a.draw(6,r.segments.length),a.end()},w=(e,t,i)=>{let a=S.beginComputePass({label:P(n,e+` pass`)});a.setPipeline(t),a.setBindGroup(0,i),a.dispatchWorkgroups(Math.ceil(r.maxSlotWidth/8),Math.ceil(r.maxSlotHeight/8),r.uniquePathCount),a.end()};S.clearBuffer(l,0,x),S.clearBuffer(u,0,x*2),C(`true-distance`,g,!0),C(`alignment`,_,!1),C(`pseudo-distance`,v,!1),w(`raw distance`,f.raw,y),w(`correction`,f.correction,b),this.#e.queue.submit([S.finish()]);let T=!1;return{...r,texture:p,entryBuffer:m,completion:this.#e.queue.onSubmittedWorkDone(),destroy:()=>{T||(T=!0,p.destroy(),m.destroy())}}}acquireAtlas(e,t={},n=`path atlas`){if(this.#n)throw Error(`MSDF atlas generator has been destroyed.`);let r=Ta(e,t),i=this.#f.get(r);return i||(i=this.createAtlas(e,t,n),this.#f.set(r,i),i.completion.catch(()=>{this.#f.get(r)===i&&(this.#f.delete(r),i.destroy())})),i}destroy(){if(!this.#n){this.#n=!0;for(let e of this.#f.values())e.destroy();this.#f.clear();for(let e of[this.#a.segments,this.#a.jobs,this.#o,this.#s,this.#c,this.#l,this.#u,this.#d])this.#p(e);this.#a.segments=null,this.#a.jobs=null,this.#o=null,this.#s=null,this.#c=null,this.#l=null,this.#u=null,this.#d=null}}},Da=new WeakMap;function Oa(e){let t=Da.get(e);return t||(t=e._ownResource(new Ea(e.device)),Da.set(e,t)),t}function ka(e){return`
${Nn}

const PI: f32 = 3.141592653589793;
const AA_COVERAGE_RADIUS_PIXELS: f32 = 0.5;
const FILL_RASTER_SAFETY_PIXELS: f32 = 0.5;
const STROKE_RASTER_SAFETY_PIXELS: f32 = 3.0;

struct PathAtlasEntry {
    uvBounds: vec4<f32>,
    localBounds: vec4<f32>,
    strokePadding: vec4<f32>,
};

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) uv: vec2<f32>,
    @location(1) fill: vec4<f32>,
    @location(6) @interpolate(flat) pickId: u32,
    @location(14) @interpolate(flat) atlasBounds: vec4<f32>,
    ${e?``:`@location(2) stroke: vec4<f32>,
    @location(3) fillOpacity: f32,
    @location(4) strokeOpacity: f32,
    @location(5) halfStrokeWidth: f32,
    @location(7) @interpolate(flat) devicePixelsPerAtlas: f32,
    @location(8) @interpolate(flat) strokeAlign: u32,
    @location(9) gradientStrength: f32,
    @location(10) @interpolate(flat) deviceRadius: f32,
    @location(13) opacity: f32,`}
};

fn culledPoint() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    return out;
}

fn pathDiameter(i: u32, clampForPicking: bool) -> f32 {
    let diameter = sqrt(max(getScaled_size(i), 0.0));
    return select(diameter, max(diameter, 1.0 / globals.dpr), pickingEnabled && clampForPicking);
}

fn pathPixelsPerAtlas(diameter: f32) -> f32 {
    return max(diameter * globals.dpr / params.uShapePixels, 1.0 / params.uSpread);
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledPoint();
    }

    let shape = u32(getScaled_shape(i));
    if (shape >= params.uPathCount) {
        return culledPoint();
    }

    var quad = array<vec2<f32>, 4>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 1.0)
    );

    let entry = pathAtlasEntries[shape];
    ${e?`let strokeWidth = 0.0;
    let strokeAlign = 0u;`:`var strokeWidth = max(getScaled_strokeWidth(i), 0.0);
    let strokeOpacity = getScaled_strokeOpacity(i);
    if (strokeOpacity <= 0.0) {
        strokeWidth = 0.0;
    }
    let strokeAlign = resolveStrokeAlign(i, shape);`}
    let diameter = pathDiameter(i, strokeWidth <= 0.0 || strokeAlign == 0u);
    if (diameter <= 0.0) {
        return culledPoint();
    }
    ${e?`let halfStrokeWidth = 0.0;`:`let devicePixelsPerAtlas = pathPixelsPerAtlas(diameter);
    // The generated field saturates at uSpread. Clamp effects before their AA
    // transition reaches that boundary; otherwise tiny marks with thick
    // strokes sample the saturated tile edge and produce malformed contours.
    let strokeDistanceMultiplier = max(f32(strokeAlign), 2.0 - f32(strokeAlign));
    let maxHalfStrokeWidth = max(
        params.uSpread * devicePixelsPerAtlas - AA_COVERAGE_RADIUS_PIXELS,
        0.0
    ) / (strokeDistanceMultiplier * globals.dpr);
    let halfStrokeWidth = min(strokeWidth * 0.5, maxHalfStrokeWidth);`}
    let outwardStroke = halfStrokeWidth > 0.0 && strokeAlign > 0u;
    // The antialiased outer contour is another offset curve, so its radius
    // must use the path-specific miter extent too. Keep the remaining
    // pixel-center and rasterization safety isotropic.
    let coverageRadius = halfStrokeWidth * f32(strokeAlign) +
        AA_COVERAGE_RADIUS_PIXELS / globals.dpr;
    let rasterSafety = select(
        FILL_RASTER_SAFETY_PIXELS,
        STROKE_RASTER_SAFETY_PIXELS,
        outwardStroke
    ) / globals.dpr;
    let localMin = entry.localBounds.xy * diameter -
        entry.strokePadding.xy * coverageRadius - rasterSafety;
    let localMax = entry.localBounds.zw * diameter +
        entry.strokePadding.zw * coverageRadius + rasterSafety;
    // WebGL enlarges the padded sprite while retaining its local silhouette.
    let paddedDiameter = diameter + strokeWidth * f32(strokeAlign) + 1.0 / globals.dpr;
    let pickingScale = select(1.0,
        max(1.0, getScaled_minPickingSize(i) / paddedDiameter), pickingEnabled);
    let center = projectClampedPosition(
        vec2<f32>(getScaled_x(i), getScaled_y(i)),
        vec2<f32>(getScaled_xOffset(i) + getScaled_dx(i), getScaled_yOffset(i) + getScaled_dy(i)), i);

    // The farthest quad corner bounds every rotation, including 45° for a square.
    if (any(globals.cullByVisibleRange.xy > vec2<f32>(0.5)) &&
        isOutsideVisibleRangePadded(center, length(max(abs(localMin), abs(localMax))) * pickingScale)) {
        return culledPoint();
    }

    let localScreen = mix(localMin, localMax, quad[v]);
    // Local point coordinates use screen-space axes, so positive angles rotate
    // clockwise, matching Canvas, SVG, and the WebGPU text mark.
    let angle = getScaled_angle(i) * PI / 180.0;
    let sinTheta = sin(angle);
    let cosTheta = cos(angle);
    let rot = mat2x2<f32>(cosTheta, sinTheta, -sinTheta, cosTheta);
    let clip = localPixelToClip(center + rot * localScreen * pickingScale);

    let atlasPixelsPerScreen = params.uShapePixels / max(diameter, 0.001);
    let tileCenter = vec2<f32>(params.uTileSize * 0.5);
    // Clamp at sampling: clamped quad corners would stretch the nominal shape.
    let tilePixel = tileCenter + localScreen * atlasPixelsPerScreen;
    let tileUnit = (tilePixel - vec2<f32>(0.5)) /
        max(params.uTileSize - 1.0, 1.0);

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.uv = mix(entry.uvBounds.xy, entry.uvBounds.zw, tileUnit);
    out.atlasBounds = entry.uvBounds;
    out.fill = getScaled_fill(i);
    ${e?``:`out.stroke = getScaled_stroke(i);
    out.opacity = getScaled_opacity(i);
    out.fillOpacity = getScaled_fillOpacity(i);
    out.strokeOpacity = strokeOpacity;
    out.halfStrokeWidth = halfStrokeWidth;
    out.devicePixelsPerAtlas = devicePixelsPerAtlas;
    out.strokeAlign = strokeAlign;
    out.gradientStrength = getScaled_gradientStrength(i);
    out.deviceRadius = diameter * globals.dpr * 0.5;`}
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

fn median3(value: vec3<f32>) -> f32 {
    return max(min(value.r, value.g), min(max(value.r, value.g), value.b));
}

fn signedDistanceInDevicePixels(
    uv: vec2<f32>,
    bounds: vec4<f32>,
    devicePixelsPerAtlas: f32
) -> f32 {
    let sampleUv = clamp(uv, bounds.xy, bounds.zw);
    let sample = textureSample(pathAtlas, pathAtlasSampler, sampleUv).rgb;
    let median = median3(sample);
    return median * devicePixelsPerAtlas;
}

fn shade(in: VSOut) -> vec4<f32> {
    ${e?`// Use the same one-device-pixel minimum as the picking vertices.
    let diameter = pathDiameter(0u, true);
    let devicePixelsPerAtlas = pathPixelsPerAtlas(diameter);
    let deviceRadius = diameter * globals.dpr * 0.5;
    let fillOpacity = getScaled_fillOpacity(0u);
    let gradientStrength = getScaled_gradientStrength(0u);`:`let devicePixelsPerAtlas = in.devicePixelsPerAtlas;
    let deviceRadius = in.deviceRadius;
    let fillOpacity = in.fillOpacity;
    let gradientStrength = in.gradientStrength;`}
    let distance = signedDistanceInDevicePixels(in.uv, in.atlasBounds, devicePixelsPerAtlas);
    if (pickingEnabled) {
        if (distance${e?``:` + in.halfStrokeWidth * globals.dpr * select(1.0, 2.0, in.strokeAlign == 2u)`} < 0.0) { discard; }
        return vec4<f32>(1.0);
    }
    let shapeCoverage = clamp(distance + 0.5, 0.0, 1.0);
    var fillColor = in.fill;
    fillColor.a *= fillOpacity;
    if (gradientStrength > 0.0) {
        let gradient = max(distance, 0.0) * gradientStrength /
            max(deviceRadius, 0.0001);
        fillColor = mix(fillColor, vec4<f32>(vec3<f32>(1.0), fillColor.a), gradient);
    }
    fillColor = premultiplyAlpha(fillColor);

    ${e?`let color = fillColor * shapeCoverage;`:`var color = fillColor * shapeCoverage;
    if (in.halfStrokeWidth > 0.0) {
        var strokeColor = in.stroke;
        strokeColor.a *= in.strokeOpacity;
        strokeColor = premultiplyAlpha(strokeColor);
        let width = in.halfStrokeWidth * globals.dpr;
        let outset = width * f32(in.strokeAlign);
        let inset = 2.0 * width - outset;
        let innerCoverage = clamp(distance - inset + 0.5, 0.0, 1.0);
        let outerCoverage = clamp(distance + outset + 0.5, 0.0, 1.0);
        color = innerCoverage * fillColor
            + (shapeCoverage - innerCoverage) * (strokeColor + (1.0 - strokeColor.a) * fillColor)
            + (outerCoverage - shapeCoverage) * strokeColor;
    }`}
    if (color.a <= 0.0) {
        discard;
    }
    return color;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in) * select(${e?`getScaled_opacity(0u)`:`in.opacity`}, 1.0, pickingEnabled);
}
`}var Aa=ka(!1),ja=ka(!0),Ma=class extends Si{get shaderBody(){if((bi(this._channels.strokeWidth)||bi(this._channels.strokeOpacity))&&[`size`,`opacity`,`fillOpacity`,`gradientStrength`].every(e=>yi(this._channels[e])))return ja;let e=this._markConfig.strokeOnlyShapes?.map(e=>`shape == ${e}u`).join(` || `);return`
fn resolveStrokeAlign(i: u32, shape: u32) -> u32 {
#if defined(strokeOnlyAlign_DEFINED)
    ${e?`if (${e}) { return getScaled_strokeOnlyAlign(i); }`:``}
#endif
    return getScaled_strokeAlign(i);
}
${Aa}
`}getExtraUniformLayout(){return[{name:`uTileSize`,type:`f32`,components:1},{name:`uShapePixels`,type:`f32`,components:1},{name:`uSpread`,type:`f32`,components:1},{name:`uPathCount`,type:`u32`,components:1}]}getExtraResourceDefs(){return[{name:`pathAtlasEntries`,role:`extraBuffer`,kind:`buffer`,bufferType:`read-only-storage`,visibility:`vertex`,wgslName:`pathAtlasEntries`,wgslType:`array<PathAtlasEntry>`},{name:`pathAtlas`,role:`extraTexture`,kind:`texture`,sampleType:`float`,dimension:`2d`,visibility:`fragment`,wgslName:`pathAtlas`},{name:`pathAtlas`,role:`extraSampler`,kind:`sampler`,samplerType:`filtering`,visibility:`fragment`,wgslName:`pathAtlasSampler`}]}_initializeExtraResources(){let e=this._markConfig.paths;if(!Array.isArray(e))throw Error(`PathPoint config requires a paths array.`);let t=this._markConfig.atlasOptions??{},n=Oa(this.renderer).acquireAtlas(e,t,P(this.label,`path atlas`));n.completion.catch(()=>{}),this._installPathAtlas(n,n.texture,n.entryBuffer,!0)}_installPathAtlas(e,t,n=null,r=!1,i=`rgba16float`){let a=this.device.createSampler({label:P(this.label,`path atlas sampler`),addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`nearest`}),o=n??this._createPathAtlasEntries(e.entries);this._extraBuffers.set(`pathAtlasEntries`,o),this._extraTextures.set(`pathAtlas`,{texture:t,sampler:a,width:e.width,height:e.height,format:i}),r&&(this._borrowedExtraBuffers.add(`pathAtlasEntries`),this._borrowedExtraTextures.add(`pathAtlas`)),this._setUniformValue(`uTileSize`,e.tileSize),this._setUniformValue(`uShapePixels`,e.shapePixels),this._setUniformValue(`uSpread`,e.spread),this._setUniformValue(`uPathCount`,e.pathCount)}_createPathAtlasEntries(e){let t=this.device.createBuffer({label:P(this.label,`path atlas entries`),size:e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(t,0,z(e)),t}},U=256,Na=1e5,Pa=Array.from({length:4},(e,t)=>({binding:t,visibility:4,buffer:{type:`storage`}})),Fa=e=>`
@group(2) @binding(0) var<storage, read_write> orderRanks: array<u32>;
@group(2) @binding(1) var<storage, read_write> orderGroups: array<vec2<u32>>;
@group(2) @binding(2) var<storage, read_write> orderOutput: array<u32>;
@group(2) @binding(3) var<storage, read_write> orderDraw: array<u32, 4>;
@group(2) @binding(4) var<storage, read> orderedRows: array<u32>;

var<workgroup> orderPrefix: array<vec2<u32>, ${U}>;

fn scanOrderCounts(lane: u32, width: u32, count: vec2<u32>) -> vec2<u32> {
    orderPrefix[lane] = count;
    workgroupBarrier();
    for (var distance = 1u; distance < width; distance *= 2u) {
        var previous = vec2<u32>(0u);
        if (lane >= distance) { previous = orderPrefix[lane - distance]; }
        workgroupBarrier();
        orderPrefix[lane] += previous;
        workgroupBarrier();
    }
    return orderPrefix[lane];
}

@compute @workgroup_size(${U})
fn classifyOrder(@builtin(global_invocation_id) global: vec3<u32>,
                 @builtin(workgroup_id) group: vec3<u32>,
                 @builtin(local_invocation_index) lane: u32) {
    let relative = global.x;
    let i = globals.firstInstance + relative;
    var bucket = 0u;
    // Keep a device pixel of headroom for rounding differences between stages.
    // The vertex shader still tests the quad for its specific pass.
    if (relative < arrayLength(&orderRanks) &&
        ${e?`isInstanceVisibleUnordered`:`isInstanceVisible`}(i) &&
        ((globals.cullByVisibleRange.x <= 0.5 && globals.cullByVisibleRange.y <= 0.5) ||
            !isOutsideVisibleRangePadded(pointCenter(i), pointCullRadius(i) + 1.0 / globals.dpr))) {
        bucket = 1u;
        ${e?`if (globals.orderPass != 0u) {
            let matches = isInstanceOrderMatch(i);
            bucket = select(2u, 1u, matches == (globals.orderPass == 1u));
        }`:``}
    }
    let count = vec2<u32>(u32(bucket == 1u), u32(bucket == 2u));
    let sum = scanOrderCounts(lane, ${U}u, count);
    if (lane == 255u) { orderGroups[group.x] = sum; }
    if (relative < arrayLength(&orderRanks)) {
        let rank = select(sum.x - count.x, sum.y - count.y, bucket == 2u);
        orderRanks[relative] = (bucket << 30u) | rank;
    }
}

@compute @workgroup_size(128)
fn scanOrderGroups(@builtin(local_invocation_index) lane: u32) {
    let groupsPerLane = (arrayLength(&orderGroups) + 127u) / 128u;
    let first = lane * groupsPerLane;
    let last = min(first + groupsPerLane, arrayLength(&orderGroups));
    var count = vec2<u32>(0u);
    // Each lane owns a disjoint slice and can replace counts with local offsets.
    for (var i = first; i < last; i++) {
        let groupCount = orderGroups[i];
        orderGroups[i] = count;
        count += groupCount;
    }
    let before = scanOrderCounts(lane, 128u, count) - count;
    let total = orderPrefix[127u];
    for (var i = first; i < last; i++) {
        orderGroups[i] += before + vec2<u32>(0u, total.x);
    }
    if (lane == 0u) {
        orderDraw = array<u32, 4>(4u, total.x + total.y, 0u, 0u);
    }
}

@compute @workgroup_size(${U})
fn scatterOrder(@builtin(global_invocation_id) global: vec3<u32>,
                @builtin(workgroup_id) group: vec3<u32>) {
    let i = global.x;
    if (i >= arrayLength(&orderRanks)) { return; }
    let rank = orderRanks[i];
    let bucket = rank >> 30u;
    if (bucket == 0u) { return; }
    let offsets = orderGroups[group.x];
    let offset = select(offsets.x, offsets.y, bucket == 2u);
    // The scan is relative to the draw. Vertex access uses retained row indices.
    orderOutput[offset + (rank & 0x3fffffffu)] = globals.firstInstance + i;
}

@vertex
fn vs_compacted(@builtin(vertex_index) v: u32, @builtin(instance_index) index: u32) -> VSOut {
    return pointVertex(v, orderedRows[index]);
}
`;function Ia(e,t){if(t.some(e=>!e.buffer))return!1;let n=t.filter(e=>e.buffer.type===`uniform`).length;return e.maxBindGroups>=3&&e.maxBindingsPerBindGroup>=5&&e.maxUniformBuffersPerShaderStage>=n+1&&e.maxStorageBuffersPerShaderStage>=t.length-n+4&&e.maxComputeInvocationsPerWorkgroup>=U&&e.maxComputeWorkgroupSizeX>=U&&e.maxComputeWorkgroupStorageSize>=U*8}function La(e,t,n,r,i){let a=e.createBindGroupLayout({entries:Pa}),o=e.createBindGroupLayout({entries:[{binding:4,visibility:1,buffer:{type:`read-only-storage`}}]}),s=e.createPipelineLayout({bindGroupLayouts:[...n,a]}),c=[`classifyOrder`,`scanOrderGroups`,`scatterOrder`].map(n=>e.createComputePipeline({label:P(t,n),layout:s,compute:{module:r.vertex.module,entryPoint:n}})),l=e.createPipelineLayout({bindGroupLayouts:[...n,o]}),u=e.createRenderPipeline({...r,label:P(t,`compacted order pipeline`),layout:l,vertex:{...r.vertex,entryPoint:`vs_compacted`}}),d;return{scratch:a,rows:o,compute:c,render:u,getPick:()=>d??=i(l,`vs_compacted`)}}function Ra(e){return[e*4,Math.ceil(e/U)*8,e*4,16]}var za=class{static shader=Fa;static supportsLayout=Ia;static createPipelines=La;#e=[];#t;#n;#r;#i=0;#a=!1;#o=new Uint32Array(24);constructor(e,t,n,r){this.device=e,this.label=t,this.getPipelines=n,this.getMarkBindGroup=r}supportsCount(e){let t=this.device.limits;return e>=Na&&e*4<=Math.min(t.maxBufferSize,t.maxStorageBufferBindingSize)&&Math.ceil(e/U)<=t.maxComputeWorkgroupsPerDimension}#s(e,t){if(this.#i===e)return;let{device:n,label:r}=this;this.#r??=this.getPipelines();let i=Ra(e),a=(this.#e[0]?.size??0)/4;if(e>a){let o=Math.min(t,a*2),s=o>e&&this.supportsCount(o)?Ra(o):i;this.destroy(),this.#e=s.map((e,t)=>n.createBuffer({label:P(r,[`order ranks`,`order groups`,`ordered rows`,`order draw arguments`][t]),size:e,usage:GPUBufferUsage.STORAGE|(t===3?GPUBufferUsage.INDIRECT:0)})),this.#n=n.createBindGroup({layout:this.#r.rows,entries:[{binding:4,resource:{buffer:this.#e[2]}}]})}this.#t=n.createBindGroup({layout:this.#r.scratch,entries:this.#e.map((e,t)=>({binding:t,resource:{buffer:e,size:i[t]}}))}),this.#i=e}needsEncode(e,t,n){return!this.#a||this.#i!==e||this.#o.some((e,r)=>e!==t[n/4+r])}encode(e,t,n,r,i,a){let o=Math.ceil(r/U);this.#s(r,i),this.invalidate(),this.#o.set(a.subarray(n/4,n/4+this.#o.length)),e.setBindGroup(0,t,[n]),e.setBindGroup(1,this.getMarkBindGroup()),e.setBindGroup(2,this.#t);for(let[t,n]of this.#r.compute.entries())e.setPipeline(n),e.dispatchWorkgroups(t===1?1:o)}commit(){this.#a=!0}invalidate(){this.#a=!1}draw(e,t,n){e.setPipeline(n?this.#r.getPick():this.#r.render),e.setBindGroup(1,this.getMarkBindGroup()),e.setBindGroup(2,this.#n),t.drawIndirect(this.#e[3],0)}destroy(){this.invalidate();for(let e of this.#e)e.destroy();this.#e=[],this.#i=0}};Object.freeze([`circle`,`square`,`cross`,`diamond`,`triangle-up`,`triangle-right`,`triangle-down`,`triangle-left`,`tick-up`,`tick-right`,`tick-down`,`tick-left`,`x`,`+`]);var Ba=new Map([[`circle`,`M0-1A1 1 0 1 1 0 1A1 1 0 1 1 0-1Z`],[`square`,`M-1-1H1V1H-1Z`],[`cross`,`M-.4-1H.4V-.4H1V.4H.4V1H-.4V.4H-1V-.4H-.4Z`],[`diamond`,`M0-1L1 0 0 1-1 0Z`],[`triangle-up`,`M0-.866025L1 .866025H-1Z`],[`triangle-right`,`M.866025 0L-.866025 1V-1Z`],[`triangle-down`,`M0 .866025L-1-.866025H1Z`],[`triangle-left`,`M-.866025 0L.866025-1V1Z`],[`tick-up`,`M-.15-1H.15V0H-.15Z`],[`tick-right`,`M0-.15H1V.15H0Z`],[`tick-down`,`M-.15 0H.15V1H-.15Z`],[`tick-left`,`M-1-.15H0V.15H-1Z`],[`x`,`M-.7071-1L0-.2929.7071-1 1-.7071.2929 0 1 .7071.7071 1 0 .2929-.7071 1-1 .7071-.2929 0-1-.7071Z`],[`+`,`M-.15-1H.15V-.15H1V.15H.15V1H-.15V.15H-1V-.15H-.15Z`]]);function Va(e){let t=Ba.get(e);if(t)return t;if(/^\s*[Mm]/.test(e))return e;throw Error(`Unknown point shape: ${e}`)}function Ha(e){let t=e.shape,n=e.shapes;if(t!==void 0&&n!==void 0)throw Error(`Point config cannot define both shape and shapes.`);if(t===void 0&&n===void 0||t===`circle`)return null;let r=n??[t],i=r.map(Va);return{...e,paths:i,strokeOnlyShapes:r.flatMap((e,t)=>e===`x`||e===`+`?[t]:[]),atlasOptions:{normalizationSpan:2},channels:{...e.channels,...t===void 0?{}:{shape:{value:0}}}}}var Ua=Object.freeze({type:`point`,getProgramKey(e){return e.shape===void 0?e.shapes===void 0?`legacy`:`shapes:${JSON.stringify(e.shapes)}`:`shape:${e.shape}`},createProgram(e,t,n){let r=Ha(t);return new(r?Ma:Si)(e,r??t,n,r?void 0:za)}}),Wa={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{type:`f32`,components:1,scale:V(),default:0},x2:{type:`f32`,components:1,scale:V(),default:10},y:{type:`f32`,components:1,scale:V(),default:0},y2:{type:`f32`,components:1,scale:V(),default:10},xOffset:{type:`f32`,components:1,default:0},x2Offset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},y2Offset:{type:`f32`,components:1,default:0},fill:{type:`f32`,components:4,default:[.27,.49,.8,1]},stroke:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1},fillOpacity:{type:`f32`,components:1,default:1},strokeOpacity:{type:`f32`,components:1,default:1},strokeWidth:{type:`f32`,components:1,default:1},strokeAlign:{type:`u32`,components:1,default:1},cornerRadiusTopRight:{type:`f32`,components:1,default:0},cornerRadiusBottomRight:{type:`f32`,components:1,default:0},cornerRadiusTopLeft:{type:`f32`,components:1,default:0},cornerRadiusBottomLeft:{type:`f32`,components:1,default:0},minWidth:{type:`f32`,components:1,default:0},minHeight:{type:`f32`,components:1,default:0},minOpacity:{type:`f32`,components:1,default:0},shadowOffsetX:{type:`f32`,components:1,default:0},shadowOffsetY:{type:`f32`,components:1,default:0},shadowBlur:{type:`f32`,components:1,default:0},shadowOpacity:{type:`f32`,components:1,default:0},shadowColor:{type:`f32`,components:4,default:[0,0,0,1]},hatchPattern:{type:`u32`,components:1,default:0}},Ga=[`strokeWidth`,`cornerRadiusTopRight`,`cornerRadiusBottomRight`,`cornerRadiusTopLeft`,`cornerRadiusBottomLeft`,`shadowOpacity`,`hatchPattern`];function Ka(e){for(let t of Ga){let n=e[t];if(!On(n)||n.dynamic||n.scale||n.conditions?.length)return`shader`}return Ga.every(t=>Number(e[t].value)===0)?`multisample`:`shader`}var qa=`
${Nn}

fn clampMinSize(pos: ptr<function, f32>, frac: f32, size: f32, minSize: f32) -> f32 {
    if (minSize > 0.0 && size < minSize) {
        (*pos) = (*pos) + (frac - 0.5) * (minSize - size);
        return size / minSize;
    }
    return 1.0;
}

fn sdRoundedBox(p: vec2<f32>, b: vec2<f32>, r: vec4<f32>) -> f32 {
    let pair = select(r.zw, r.xy, p.x > 0.0);
    // Screen-space Y grows downward; negative local Y selects the top radius.
    let radius = select(pair.y, pair.x, p.y < 0.0);
    let q = abs(p) - b + radius;
    return min(max(q.x, q.y), 0.0) + length(max(q, vec2<f32>(0.0))) - radius;
}

fn sdSharpBox(p: vec2<f32>, b: vec2<f32>) -> f32 {
    let q = abs(p) - b;
    return max(q.x, q.y);
}

fn distanceToRatio(d: f32) -> f32 {
    return clamp(d * globals.dpr + 0.5, 0.0, 1.0);
}

fn distanceToColor(d: f32, strokeDistance: f32, fill: vec4<f32>, stroke: vec4<f32>, background: vec4<f32>, strokeExtents: vec2<f32>, opacityFactor: f32) -> vec4<f32> {
    let cf = distanceToRatio(-d);
    var color = cf * fill;
    if (any(strokeExtents > vec2<f32>(0.0))) {
        let ci = distanceToRatio(-strokeDistance - strokeExtents.x);
        let co = distanceToRatio(-d + strokeExtents.y);
        color = ci * fill + (cf - ci) * (stroke + (1.0 - stroke.a) * fill)
            + (co - cf) * stroke;
    }
    color *= opacityFactor;
    return color + (1.0 - color.a) * background;
}

fn gaussian(x: f32, sigma: f32) -> f32 {
    let pi = 3.141592653589793;
    return exp(-(x * x) / (2.0 * sigma * sigma)) /
        (sqrt(2.0 * pi) * sigma);
}

fn erf(x: vec2<f32>) -> vec2<f32> {
    let s = sign(x);
    var a = abs(x);
    a = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
    a = a * a;
    return s - s / (a * a);
}

fn roundedBoxShadowX(
    x: f32,
    y: f32,
    sigma: f32,
    corner: f32,
    halfSize: vec2<f32>
) -> f32 {
    let delta = min(halfSize.y - corner - abs(y), 0.0);
    let curved = halfSize.x - corner +
        sqrt(max(0.0, corner * corner - delta * delta));
    let integral = 0.5 + 0.5 * erf((x + vec2<f32>(-curved, curved)) *
        (sqrt(0.5) / sigma));
    return integral.y - integral.x;
}

fn roundedBoxShadow(
    lower: vec2<f32>,
    upper: vec2<f32>,
    point: vec2<f32>,
    sigma: f32,
    corner: f32
) -> f32 {
    let center = (lower + upper) * 0.5;
    let halfSize = (upper - lower) * 0.5;
    let centeredPoint = point - center;
    let low = centeredPoint.y - halfSize.y;
    let high = centeredPoint.y + halfSize.y;
    let start = clamp(-3.0 * sigma, low, high);
    let end = clamp(3.0 * sigma, low, high);
    let sampleStep = (end - start) / 4.0;
    var y = start + sampleStep * 0.5;
    var value = 0.0;
    for (var i = 0; i < 4; i++) {
        value += roundedBoxShadowX(
            centeredPoint.x,
            centeredPoint.y - y,
            sigma,
            corner,
            halfSize
        ) * gaussian(y, sigma) * sampleStep;
        y += sampleStep;
    }
    return value;
}

fn modf(x: f32, y: f32) -> f32 {
    return x - y * floor(x / y);
}

fn diagonalPattern(uv: vec2<f32>, spacing: f32, halfStrokeWidth: f32) -> f32 {
    // Using 1.5 to approximate sqrt(2.0) to reduce aliasing artifacts.
    let divisor = spacing * halfStrokeWidth * 2.0 * 1.5;
    return abs(modf(uv.x - uv.y, divisor) - 0.5 * divisor) / 1.5;
}

fn verticalPattern(x: f32, spacing: f32, halfStrokeWidth: f32) -> f32 {
    let divisor = spacing * halfStrokeWidth * 2.0;
    // Distance to the periodic stripe centered at halfStrokeWidth; both repeat edges agree.
    return abs(modf(x - halfStrokeWidth + 0.5 * divisor, divisor) - 0.5 * divisor);
}

fn circle(p: vec2<f32>, r: f32) -> f32 {
    return length(p) - r;
}

fn masonryCirclePattern(uv: vec2<f32>, spacing: f32, radius: f32) -> f32 {
    let halfSpacing = 0.5 * spacing;
    let row = floor(uv.y / spacing);
    let shift = (row % 2.0) * halfSpacing;

    let shifted = vec2<f32>(uv.x + shift, uv.y + halfSpacing);
    let cell = vec2<f32>(
        modf(shifted.x + 0.5 * spacing, spacing),
        modf(shifted.y + 0.5 * spacing, spacing)
    ) - halfSpacing;

    return abs(circle(cell, radius));
}

fn hatchPattern(uv: vec2<f32>, halfStrokeWidth: f32, patternType: i32) -> f32 {
    let spacing = 4.0;

    if (patternType == 1) {
        return diagonalPattern(vec2<f32>(uv.x, -uv.y), spacing, halfStrokeWidth);
    }
    if (patternType == 2) {
        return diagonalPattern(uv, spacing, halfStrokeWidth);
    }
    if (patternType == 3) {
        return min(
            diagonalPattern(uv, spacing, halfStrokeWidth),
            diagonalPattern(vec2<f32>(uv.x, -uv.y), spacing, halfStrokeWidth)
        );
    }
    if (patternType == 4) {
        return verticalPattern(uv.x, spacing, halfStrokeWidth);
    }
    if (patternType == 5) {
        return verticalPattern(uv.y, spacing, halfStrokeWidth);
    }
    if (patternType == 6) {
        return min(
            verticalPattern(uv.x, spacing, halfStrokeWidth),
            verticalPattern(uv.y, spacing, halfStrokeWidth)
        );
    }
    if (patternType == 7 || patternType == 8 || patternType == 9) {
        let spacing = halfStrokeWidth * 14.0;
        let radius = spacing * select(0.07, select(0.2, 0.35, patternType == 9), patternType == 8);
        return masonryCirclePattern(uv, spacing, radius);
    }

    return 1.0e20;
}

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) local: vec2<f32>,
    @location(1) size: vec2<f32>,
    @location(2) fill: vec4<f32>,
    @location(3) stroke: vec4<f32>,
    @location(4) fillOpacity: f32,
    @location(5) strokeOpacity: f32,
    @location(6) strokeExtents: vec2<f32>,
    @location(7) cornerRadii: vec4<f32>,
    @location(8) shadowOffset: vec2<f32>,
    @location(9) shadowBlur: f32,
    @location(10) shadowOpacity: f32,
    @location(11) shadowColor: vec4<f32>,
    @location(12) @interpolate(flat) hatchPattern: u32,
    @location(13) @interpolate(flat) pickId: u32,
    @location(14) opacityFactors: vec2<f32>,
};

fn culledRect() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.local = vec2<f32>(0.0);
    out.size = vec2<f32>(0.0);
    out.fill = vec4<f32>(0.0);
    out.stroke = vec4<f32>(0.0);
    out.opacityFactors = vec2<f32>(0.0);
    out.fillOpacity = 0.0;
    out.strokeOpacity = 0.0;
    out.strokeExtents = vec2<f32>(0.0);
    out.cornerRadii = vec4<f32>(0.0);
    out.shadowOffset = vec2<f32>(0.0);
    out.shadowBlur = 0.0;
    out.shadowOpacity = 0.0;
    out.shadowColor = vec4<f32>(0.0);
    out.hatchPattern = 0u;
    out.pickId = 0u;
    return out;
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledRect();
    }

    var quad = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(1.0, 1.0)
    );

    let a = projectClampedPosition(vec2<f32>(getScaled_x(i), getScaled_y(i)),
        vec2<f32>(getScaled_xOffset(i), getScaled_yOffset(i)), i);
    let b = projectClampedPosition(vec2<f32>(getScaled_x2(i), getScaled_y2(i)),
        vec2<f32>(getScaled_x2Offset(i), getScaled_y2Offset(i)), i);
    var x = min(a.x, b.x);
    var x2 = max(a.x, b.x);
    let y = min(a.y, b.y);
    let y2 = max(a.y, b.y);
#if defined(xClampRange_DEFINED)
    if (x == x2) { return culledRect(); }
#endif
#if defined(yClampRange_DEFINED)
    if (y == y2) { return culledRect(); }
#endif
#if !defined(xClampRange_DEFINED)
    // Keep far-off endpoints close enough to avoid triangle precision loss.
    let left = -globals.viewportOrigin.x - 1.0;
    let right = globals.canvasSize.x - globals.viewportOrigin.x + 1.0;
    x = clamp(x, left, right);
    x2 = clamp(x2, left, right);
#endif

    var w = x2 - x;
    var h = y2 - y;

    let local = quad[v];
    var px = x + local.x * w;
    var py = y + local.y * h;

    let minW = getScaled_minWidth(i);
    let minH = getScaled_minHeight(i);
    let minOpacity = getScaled_minOpacity(i);
    var opaFactor = max(minOpacity,
        clampMinSize(&px, local.x, w, minW) *
        clampMinSize(&py, local.y, h, minH));

    w = max(w, minW);
    h = max(h, minH);

    let strokeWidth = getScaled_strokeWidth(i);
    let outset = strokeWidth * f32(getScaled_strokeAlign(i)) * 0.5;
    let shadowOffset = vec2<f32>(
        getScaled_shadowOffsetX(i),
        getScaled_shadowOffsetY(i)
    );
    let shadowBlur = getScaled_shadowBlur(i);
    let shadowOpacity = getScaled_shadowOpacity(i);
    let cornerRadii = vec4<f32>(
        getScaled_cornerRadiusTopRight(i),
        getScaled_cornerRadiusBottomRight(i),
        getScaled_cornerRadiusTopLeft(i),
        getScaled_cornerRadiusBottomLeft(i)
    );
    let hatchPattern = getScaled_hatchPattern(i);
    let hasDecoration = any(cornerRadii > vec4<f32>(0.0)) ||
        strokeWidth > 0.0 || shadowOpacity > 0.0;
    let shadowPadding = shadowBlur + max(abs(shadowOffset.x), abs(shadowOffset.y));
    var decorationPadding = 0.0;
    if (hasDecoration) {
        // Keep the SDF decoration outside the nominal rectangle. WebGL expands
        // decorated rects for stroke antialiasing and the shadow kernel's support.
        decorationPadding = outset * 2.0 + 1.0 / globals.dpr + shadowPadding * 2.0;
    }
    if (!USE_MULTISAMPLE_EDGE_COVERAGE) {
        // Shader coverage needs geometry on both sides of a currently plain
        // edge. The AA strategy is immutable even when decorations are dynamic.
        decorationPadding = max(decorationPadding, 2.0 / globals.dpr);
    }
    let centeredFrac = local - vec2<f32>(0.5);
    let expansion = centeredFrac * decorationPadding;
    px += expansion.x;
    py += expansion.y;

    let clip = localPixelToClip(vec2<f32>(px, py));

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.local = centeredFrac * vec2<f32>(w, h) + expansion;
    out.size = vec2<f32>(w, h);
    out.fill = getScaled_fill(i);
    out.stroke = getScaled_stroke(i);
    out.opacityFactors = vec2<f32>(opaFactor, getScaled_opacity(i));
    out.fillOpacity = getScaled_fillOpacity(i);
    out.strokeOpacity = getScaled_strokeOpacity(i);
    out.strokeExtents = vec2<f32>(strokeWidth - outset, outset);
    let halfMinSize = min(w, h) * 0.5;
    out.cornerRadii = min(cornerRadii, vec4<f32>(halfMinSize));
    out.shadowOffset = shadowOffset;
    out.shadowBlur = shadowBlur;
    out.shadowOpacity = shadowOpacity;
    out.shadowColor = getScaled_shadowColor(i);
    out.hatchPattern = hatchPattern;
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

fn shade(in: VSOut) -> vec4<f32> {
    var fillColor = in.fill;
    fillColor.a = fillColor.a * in.fillOpacity;
    fillColor = premultiplyAlpha(fillColor);

    // Adjacent plain rectangles must share an exact rasterized edge. Applying
    // SDF coverage here would introduce translucent seams in dense heatmaps.
    // This mode is selected only for statically undecorated rectangles.
    // The compile-time check lets the compiler drop the decoration varyings.
    if (USE_MULTISAMPLE_EDGE_COVERAGE) {
        return select(fillColor * in.opacityFactors.x, vec4<f32>(1.0), pickingEnabled);
    }

    let halfSize = in.size * 0.5;
    let centered = in.local;
    var d: f32;
    if (all(in.cornerRadii <= vec4<f32>(0.0))) {
        d = sdSharpBox(centered, halfSize);
    } else {
        d = sdRoundedBox(centered, halfSize, in.cornerRadii);
    }

    if (pickingEnabled) {
        if (d >= in.strokeExtents.y) { discard; }
        return vec4<f32>(1.0);
    }

    var strokeColor = in.stroke;
    strokeColor.a = strokeColor.a * in.strokeOpacity;
    strokeColor = premultiplyAlpha(strokeColor);

    var background = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    if (in.shadowOpacity > 0.0) {
        let maxCornerRadius = max(
            in.cornerRadii.x,
            max(in.cornerRadii.y, max(in.cornerRadii.z, in.cornerRadii.w))
        );
        let sigma = max(in.shadowBlur / 2.5, 0.25);
        if (d >= in.strokeExtents.y - 1.0) {
            let shadow = roundedBoxShadow(
                -halfSize - vec2<f32>(in.strokeExtents.y),
                halfSize + vec2<f32>(in.strokeExtents.y),
                centered - in.shadowOffset,
                sigma,
                maxCornerRadius + in.strokeExtents.y
            ) * in.shadowOpacity;
            background = vec4<f32>(in.shadowColor.rgb * shadow, shadow);
        }
    }

    let halfStrokeWidth = (in.strokeExtents.x + in.strokeExtents.y) * 0.5;
    // Hatches affect the stroke band, never the nominal fill beneath it.
    let fillDistance = d;
    let patternType = i32(in.hatchPattern);
    if (halfStrokeWidth > 0.0 && patternType > 0) {
        // Hatch coordinates in Core's GLSL rect shader use a bottom-left Y
        // axis, while WebGPU's pixel coordinates grow downward.
        d = max(
            d,
            halfStrokeWidth - in.strokeExtents.x - hatchPattern(
                vec2<f32>(centered.x, -centered.y),
                halfStrokeWidth,
                patternType
            )
        );
    }

    return distanceToColor(fillDistance, d, fillColor, strokeColor, background, in.strokeExtents, in.opacityFactors.x);
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in) * select(in.opacityFactors.y, 1.0, pickingEnabled);
}
`,Ja=class extends pi{_resolveAntialiasing(){return Ka(this._channels)}get channelSpecs(){return Wa}get shaderBody(){return`const USE_MULTISAMPLE_EDGE_COVERAGE = ${this.antialiasing===`multisample`};\n${qa}`}getDefaultScaleRange(e){if(this.renderer?._globals){if(e===`x`||e===`x2`)return[0,this.renderer._globals.width];if(e===`y`||e===`y2`)return[0,this.renderer._globals.height]}}},Ya=Object.freeze({type:`rect`,createProgram(e,t,n){return new Ja(e,t,n)}}),Xa=[[`x`,`x0`,`x`],[`x2`,`x1`,`x`],[`y`,`y0`,`y`],[`y2`,`y1`,`y`]];function Za(e){if(e instanceof Float32Array)return`f32`;if(e instanceof Uint32Array)return`u32`;throw Error(`Raster arrays must be Float32Array or Uint32Array.`)}function Qa(e){let{data:t,position:n}=e,r=Object.entries(t.cells),i=new Map(r.map(([e,t],n)=>{let i=Za(t),a=`rasterCells[i * ${r.length}u + ${n}u]`;return[e,{name:`cellField`+n,type:i,[Tn]:i===`f32`?`bitcast<f32>(${a})`:a}]}));if(n&&(`x2`in n||`y2`in n))throw Error(`Raster endpoints share one position scale per axis.`);return{fields:i,positions:Xa.map(([e,r,i])=>{let a=n?.[i];return{channel:e,edge:r,descriptor:a,type:Za(t.tiles[r]),components:a?.inputComponents??1}}),perTilePlacement:!!e.placementIndex&&`data`in e.placementIndex,picking:t.tiles.pickingIds!==void 0}}function $a(e,{tiles:t,cells:n,placementIndex:r},i){let{columns:a,rows:o,offsets:s,pickingIds:c}=t,l=a.length;if(i.perTilePlacement!==(r!==void 0)||i.picking!==(c!==void 0))throw Error(`Raster data replacement must keep its placement indices and picking IDs.`);let u={columns:a,rows:o,cellOffset:s};if(r!==void 0&&(u.__placementIndex=r),c!==void 0&&(u.tilePickingId=c),Object.values(u).some(e=>!(e instanceof Uint32Array)||e.length!==l))throw Error(`Raster tile metadata must use Uint32Array columns of equal length.`);for(let{channel:e,edge:n,type:r,components:a}of i.positions){let i=t[n];if(!i||Za(i)!==r||i.length!==l*a)throw Error(`Raster position "${n}" must keep its input type and match the tile count.`);u[e]=i}if(Object.keys(n).length!==i.fields.size)throw Error(`Raster data replacement must keep the original cell fields.`);let d=Array.from(i.fields,([e,{type:t}])=>{if(!Object.hasOwn(n,e)||Za(n[e])!==t)throw Error(`Raster cell field "${e}" must keep its original type.`);return n[e]}),f=d[0]?.length??0;if(d.some(e=>e.length!==f))throw Error(`Raster cell fields must have equal lengths.`);for(let e=0;e<l;e++){let t=s[e]+a[e]*o[e];if(!a[e]||!o[e]||!Number.isSafeInteger(t)||d.length&&t>f||t>4294967296)throw Error(`Raster tile ${e} has invalid dimensions or cell offset.`)}Kn(e,Math.max(4,f*d.length*4),`Raster cells`);let p=d.map(e=>new Uint32Array(e.buffer,e.byteOffset,e.length));if(p.length<=1)return{count:l,series:u,cells:p[0]??new Uint32Array};let m=new Uint32Array(f*p.length);for(let[e,t]of p.entries())for(let n=0;n<f;n++)m[n*p.length+e]=t[n];return{count:l,series:u,cells:m}}function eo(e,t,n){function r(e){if(`input`in e){let n=t.fields.get(e.input);if(!n)throw Error(`Unknown raster cell field "${e.input}".`);return{type:n.type,[Tn]:n[Tn],inputComponents:1,scale:e.scale}}return{value:e.value,dynamic:e.dynamic}}function i(e){return{...r(e),conditions:e.conditions?.map(e=>`channel`in e?{...e,channel:r(e.channel)}:e)}}let{channels:a,visibleWhen:o,order:s}=e,c=Object.fromEntries(Array.from(t.fields.values(),({name:e,...t})=>[e,t]));for(let e of[`columns`,`rows`,`cellOffset`])c[e]={data:n.series[e],type:`u32`};t.picking&&(c.tilePickingId={data:n.series.tilePickingId,type:`u32`});let l=a?.fill;return{count:n.count,picking:t.picking,projection:e.projection,initialCells:n.cells,inputs:c,cellPredicates:{fields:t.fields,position:e=>({value:`rasterCoordinate_${e}(0u)`,secondary:`rasterCoordinate_${e}(1u)`,readPackedBound:e=>`vec2<u32>(${e}.x, 2u * ${e}.y)`})},visibleWhen:o,order:s,placementIndex:e.placementIndex,channels:{...Object.fromEntries(t.positions.map(({channel:e,descriptor:t,type:r})=>[e,{...t,band:e.endsWith(`2`)?t?.bandEnd??t?.band:t?.band,type:r,data:n.series[e]}])),...l&&{fill:i(l)},...a?.opacity&&{opacity:i(a.opacity)}}}}var to={x:{type:`f32`,components:1,default:0},x2:{type:`f32`,components:1,default:1},y:{type:`f32`,components:1,default:0},y2:{type:`f32`,components:1,default:1},fill:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1}};function no(e,t,n=t){let r=e.find(({name:e})=>e===t);if(r.scaleType!==`index`||Re(r.channel.scale))return``;let{sharedScaleName:i,inputComponents:a}=r,o=e=>{let t=`read_${e}(i)`;return a===2?t:`rasterIndexKey(${t})`},s=n===`x`?`vec2<f32>(p, 0.0)`:`vec2<f32>(0.0, p)`;return`
fn anchor_${t}(i: u32, count: u32, anchor: u32, fallback: f32) -> f32 {
    let domain = ${xn(t,i)};
    let range = ${R(t,i)};
    if (domain.z < 1.0 || any(vec3<f32>(${Sn(t,i)}).xy != vec2<f32>(0.0))) {
        return fallback;
    }

    let p = projectRasterAnchor(${o(t)}, ${o(t+`2`)}, count, anchor,
        vec2<f32>(params.${Qt}${t}, params.${Qt}${t}2), domain, range);
    return rasterTargetPixel(applyPlacementPixel(${s}, i)).${n};
}
`}function ro(e,t,n,r){let i=t===`triangle-down`,a=t===`triangle`||i,o=no(e,`x`),s=no(e,`y`,a?`x`:`y`),c=[],l=[],u=[],d=[];for(let t of r){let n=`bounds_${t}`,r=e.find(e=>e.name===t),i=r.inputComponents===2,a=i?`vec2<u32>`:`f32`,o=i?`vec4<u32>`:`vec2<f32>`,s=i?r.rawValueExpr:`f32(${r.rawValueExpr})`,f=t===`x`?7:8;c.push(`@location(${f}) @interpolate(flat) ${n}: ${o},`),d.push(`raster_${n} = in.${n};`);let p=e.find(e=>e.name===t+`2`).rawValueExpr;l.push(`out.${n} = ${o}(${s}, ${i?p:`f32(${p})`});`);let m=`raster_${n}`,h=`rasterCell.${t} + edge`,g=`rasterShape.${t}`,_=i?`rasterGridKey(${m}.xy, ${m}.zw, ${g}, ${h})`:`mix(${m}.x, ${m}.y, f32(${h}) / f32(${g}))`;u.push(`
var<private> raster_${n}: ${o};
fn rasterCoordinate_${t}(edge: u32) -> ${a} {
    return ${_};
}
`)}let f=a?`
    let start = vec2<f32>(
        rasterHorizontal(i, getScaled_x(i)), rasterHorizontal(i, getScaled_y(i))
    );
    let end = vec2<f32>(
        rasterHorizontal(i, getScaled_x2(i)), rasterHorizontal(i, getScaled_y2(i))
    );
    let topLeft = rasterTargetPixel(applyPlacementPixel(vec2<f32>(0.0), i));
    let bottomRight = rasterTargetPixel(applyPlacementPixel(vec2<f32>(globals.width, globals.height), i));
    out.triangleClip = vec4<f32>(max(topLeft, vec2<f32>(0.0)), min(bottomRight, targetSize));
    if (any(out.triangleClip.xy >= out.triangleClip.zw)) {
        out.pos = vec4<f32>(2.0, 2.0, 0.0, 1.0);
        return out;
    }
    out.triangle = vec2<f32>(${i?`topLeft.y`:`bottomRight.y`},
        ${i?`-`:``}select(-1.0, 1.0, start.x < end.x));
    let vertical = (out.triangleClip.yw - out.triangle.x) * out.triangle.y;
    let lo = min(vertical.x, vertical.y);
    let hi = max(vertical.x, vertical.y);
    let sourceMin = out.triangleClip.x + vec2<f32>(lo, -hi);
    let sourceMax = out.triangleClip.z + vec2<f32>(hi, -lo);
`:`
    let start = rasterTargetPixel(applyPlacementPixel(vec2<f32>(getScaled_x(i), getScaled_y(i)), i));
    let end = rasterTargetPixel(applyPlacementPixel(vec2<f32>(getScaled_x2(i), getScaled_y2(i)), i));
`;return`
fn rasterTargetPixel(pixel: vec2<f32>) -> vec2<f32> {
    return (globals.viewportOrigin - globals.renderTargetOrigin + pixel) * globals.dpr;
}
${a?`
fn rasterHorizontal(i: u32, position: f32) -> f32 {
    return rasterTargetPixel(applyPlacementPixel(vec2<f32>(position, 0.0), i)).x;
}
`:``}

fn rasterIndexKey(value: u32) -> vec2<u32> {
    return vec2<u32>(value >> 12u, value & 4095u);
}
struct RasterGridEdge {
    high: u32,
    low: f32,
    selectionLow: u32,
};

// Interpolate the integer cell boundary in packed coordinates. Doing the
// coarse division before the multiplication keeps the residual local even for
// tiles wider than u32. The residual product is exact for common tile sizes.
fn rasterGridEdge(first: vec2<u32>, last: vec2<u32>, count: u32, anchor: u32) -> RasterGridEdge {
    let descending = first.x > last.x || (first.x == last.x && first.y > last.y);
    let start = select(first, last, descending);
    let end = select(last, first, descending);
    let cell = select(anchor, count - anchor, descending);
    let span = end.x - start.x;
    let remainder = span % count;
    let base = start.x + (span / count) * cell;
    if (count <= 65536u) {
        let residual = remainder * cell;
        let numerator = 4096u * (residual % count) + start.y * (count - cell) + end.y * cell;
        let whole = numerator / count;
        let fraction = numerator % count;
        let low = whole & 4095u;
        // Packed brush bounds are integers. A single extra bit distinguishes
        // fractional edges from the preceding integer without float rounding.
        return RasterGridEdge(
            base + residual / count + (whole >> 12u),
            f32(low) + f32(fraction) / f32(count),
            2u * low + select(0u, 1u, fraction != 0u)
        );
    }
    let t = f32(cell) / f32(count);
    let residual = f32(remainder) * t;
    let low = 4096.0 * fract(residual) + mix(f32(start.y), f32(end.y), t);
    let carry = u32(low) >> 12u;
    let local = low - f32(carry) * 4096.0;
    return RasterGridEdge(
        base + u32(residual) + carry,
        local,
        2u * u32(local) + select(0u, 1u, fract(local) != 0.0)
    );
}

fn projectRasterAnchor(first: vec2<u32>, last: vec2<u32>, count: u32, anchor: u32,
        band: vec2<f32>, domain: vec3<f32>, range: vec2<f32>) -> f32 {
    let edge = rasterGridEdge(first, last, count, anchor);
    let relative = stableSub(f32(edge.high) * 4096.0, domain.x) + stableSub(edge.low, domain.y);
    let edgeBand = mix(band.x, band.y, f32(anchor) / f32(count));
    let offset = select(edgeBand, 1.0 - edgeBand, range.y < range.x);
    return range.x + (relative + offset) * ((range.y - range.x) / domain.z);
}

${r.size?`
var<private> rasterCell: vec2<u32>;
var<private> rasterShape: vec2<u32>;

fn rasterGridKey(first: vec2<u32>, last: vec2<u32>, count: u32, index: u32) -> vec2<u32> {
    let edge = rasterGridEdge(first, last, count, index);
    return vec2<u32>(edge.high, edge.selectionLow);
}
${u.join(`
`)}
`:``}

${o}
${s}

struct VSOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) @interpolate(flat) anchorPixel: vec2<f32>,
    @location(4) @interpolate(flat) cellsPerPixel: vec2<f32>,
    @location(3) @interpolate(flat) anchor: vec2<u32>,
    @location(1) @interpolate(flat) grid: vec3<u32>,
    @location(2) @interpolate(flat) pickId: u32,
    ${c.join(`
    `)}
${a?`
    @location(5) @interpolate(flat) triangle: vec2<f32>,
    @location(6) @interpolate(flat) triangleClip: vec4<f32>,
`:``}
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
};

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    let vertices = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
        vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0)
    );
    var out: VSOut;
    if (!isPlacementVisible(i)) {
        out.pos = vec4<f32>(2.0, 2.0, 0.0, 1.0);
        return out;
    }
    out.grid = vec3<u32>(read_columns(i), read_rows(i), read_cellOffset(i));
    ${l.join(`
    `)}
    out.pickId = ${n?`read_tilePickingId(i) + 1u`:`0u`};
    let targetSize = globals.renderTargetSize * globals.dpr;
    ${f}
    let clipStart = clamp(start, ${a?`sourceMin, sourceMax`:`vec2<f32>(0.0), targetSize`});
    let clipEnd = clamp(end, ${a?`sourceMin, sourceMax`:`vec2<f32>(0.0), targetSize`});
    if (any(clipStart == clipEnd)) {
        out.pos = vec4<f32>(2.0, 2.0, 0.0, 1.0);
        return out;
    }

    let shape = vec2<f32>(out.grid.xy);
    let span = end - start;
    // The approximate projection only chooses a nearby cell. Reproject its
    // boundary with the original index scale before interpolating local offsets.
    let near = clamp((clipStart - start) / span, vec2<f32>(0.0), vec2<f32>(1.0));
    out.anchor = min(vec2<u32>(round(near * shape)), out.grid.xy);
    let approx = start + span * (vec2<f32>(out.anchor) / shape);
    out.anchorPixel = vec2<f32>(
        ${o?`anchor_x(i, out.grid.x, out.anchor.x, approx.x)`:`approx.x`},
        ${s?`anchor_y(i, out.grid.y, out.anchor.y, approx.y)`:`approx.y`}
    );
    out.cellsPerPixel = shape / span;
    let source = mix(clipStart, clipEnd, vertices[v]);
    let pixel = ${a?`vec2<f32>(0.5 * (source.x + source.y), out.triangle.x + 0.5 * out.triangle.y * (source.x - source.y))`:`source`};
    out.pos = vec4<f32>(pixel / targetSize * vec2<f32>(2.0, -2.0) + vec2<f32>(-1.0, 1.0), 0.0, 1.0);
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    return out;
}

struct AxisSamples {
    first: u32,
    second: u32,
    secondWeight: f32,
};

fn rasterCellIndex(anchor: u32, last: u32, offset: f32) -> u32 {
    // Keep taps inside the tile that covers the pixel center.
    let delta = floor(offset);
    let base = min(anchor - min(anchor, u32(max(-delta, 0.0))), last);
    return base + min(last - base, u32(max(delta, 0.0)));
}

fn rasterAxisSamples(center: f32, width: f32, anchor: u32, count: u32) -> AxisSamples {
    // Split the pixel footprint at the nearest grid line. Sample the midpoint
    // of each part and weight by its length. This is exact if the footprint
    // crosses at most one boundary, and bounds work for smaller cells.
    let weight = clamp(0.5 + (center - round(center)) / width, 0.0, 1.0);
    let halfWidth = width * 0.5;
    let last = count - 1u;
    let first = rasterCellIndex(anchor, last, center - halfWidth * weight);
    let second = rasterCellIndex(anchor, last, center + halfWidth * (1.0 - weight));
    if (weight == 1.0) { return AxisSamples(second, second, 0.0); }
    return AxisSamples(first, second, select(weight, 0.0, first == second));
}

// Filter after color mapping and premultiplication so categorical values
// and translucent cells blend as colors.
fn rasterCellColor(in: VSOut, cell: vec2<u32>) -> vec4<f32> {
    ${r.size?`rasterCell = cell;`:``}
    let i = in.grid.z + cell.x + cell.y * in.grid.x;
    if (!isInstanceVisible(i)) { return vec4<f32>(0.0); }
    let color = getScaled_fill(i);
    let opacity = getScaled_opacity(i);
    if ((bitcast<u32>(opacity) & 0x7fffffffu) > 0x7f800000u) { return vec4<f32>(0.0); }
    return premultiplyAlpha(vec4<f32>(color.rgb, color.a * clamp(opacity, 0.0, 1.0)));
}

fn rasterCenterColor(in: VSOut, center: vec2<f32>) -> vec4<f32> {
    let column = rasterCellIndex(in.anchor.x, in.grid.x - 1u, center.x);
    let row = rasterCellIndex(in.anchor.y, in.grid.y - 1u, center.y);
    return rasterCellColor(in, vec2<u32>(column, row));
}

fn rasterRowColor(in: VSOut, x: AxisSamples, row: u32) -> vec4<f32> {
    let first = rasterCellColor(in, vec2<u32>(x.first, row));
    if (x.secondWeight == 0.0) { return first; }
    return mix(first, rasterCellColor(in, vec2<u32>(x.second, row)), x.secondWeight);
}

fn shade(in: VSOut) -> vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    ${r.size?`rasterShape = in.grid.xy;
    ${d.join(`
    `)}`:``}
${a?`
    if (any(in.pos.xy < in.triangleClip.xy) || any(in.pos.xy >= in.triangleClip.zw)) { discard; }
    let separation = (in.pos.y - in.triangle.x) * in.triangle.y;
    let source = in.pos.x + vec2<f32>(separation, -separation);
    let center = (source - in.anchorPixel) * in.cellsPerPixel;
    return rasterCenterColor(in, center);
`:`
    let center = (in.pos.xy - in.anchorPixel) * in.cellsPerPixel;
    if (pickingEnabled) { return rasterCenterColor(in, center); }
    let width = abs(in.cellsPerPixel);
    let x = rasterAxisSamples(center.x, width.x, in.anchor.x, in.grid.x);
    let y = rasterAxisSamples(center.y, width.y, in.anchor.y, in.grid.y);
    let first = rasterRowColor(in, x, y.first);
    if (y.secondWeight == 0.0) { return first; }
    return mix(first, rasterRowColor(in, x, y.second), y.secondWeight);
`}
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
    return shade(in);
}
`}var io=class extends pi{constructor(e,t,n){let r=Qa(t),{placementIndex:i}=t,a=eo(t,r,$a(e.device,{...t.data,placementIndex:i&&`data`in i?i.data:void 0},r));super(e,a,n),this.schema=r,delete this._markConfig.initialCells}get channelSpecs(){return to}getSlotHandles(){let e=super.getSlotHandles(),{scales:t}=e;for(let n of[`x`,`y`]){let r=t[n+`2`]?.default;if(!r)continue;let i=t[n];for(let[t,n]of Object.entries(i.default))i[t]=i.default[t]=(...i)=>e.batchUpdates(()=>{Reflect.apply(n,void 0,i),Reflect.apply(r[t],void 0,i)});delete t[n+`2`]}return e}buildShaderBody(e,t){let n=new Set(t.flatMap(({projections:e})=>(e??[]).flatMap(e=>`position`in e?[e.position]:[])));return ro(e,this._markConfig.projection,!!this._markConfig.picking,n)}getExtraResourceDefs(){return[{name:`rasterCells`,kind:`buffer`,role:`extraBuffer`,visibility:`fragment`,wgslType:`array<u32>`}]}_initializeExtraResources(){this._writeExtraBuffer(`rasterCells`,this._markConfig.initialCells,4)}replaceSeries(e,t){let{count:n,series:r,cells:i}=$a(this.device,e,this.schema);if(t!==void 0&&n!==t)throw Error(`Raster series count must match the number of tiles.`);let a=this._seriesBuffers.prepareSeries(r,n);this._applyPreparedSeries(a,n,this._writeExtraBuffer(`rasterCells`,i,4))}},ao=Object.freeze({type:`raster`,getProgramKey(e){return JSON.stringify([e.projection,!!e.data.tiles.pickingIds,Object.entries(e.data.cells).map(([e,t])=>[e,t.constructor.name]),[`x0`,`x1`,`y0`,`y1`].map(t=>e.data.tiles[t]?.constructor.name),[`x`,`y`].map(t=>{let{inputComponents:n,bandEnd:r}=e.position?.[t]??{};return[n,r]}),e.placementIndex&&(`source`in e.placementIndex?`draw`:`series`)])},createProgram(e,t,n){return new io(e,t,n)}}),oo=`
// dashAtlas.js stores two biased, little-endian interval endpoints per texel.
fn decodeDashInterval(packed: vec4<u32>) -> vec2<f32> {
    return vec2<f32>(f32(packed.x + 256u * packed.y),
        f32(packed.z + 256u * packed.w)) - 256.0;
}
`,so=1025;function co(e){if(!e||e.length===0)return{data:new Uint8Array(4),width:1,height:1,patternCount:0};if(e.length>256)throw Error(`Dash pattern count (${e.length}) exceeds 256.`);let t=new Uint8Array(so*e.length*4);return e.forEach((e,n)=>{if(!Array.isArray(e)||e.length===0)throw Error(`Dash pattern at index ${n} must be a non-empty array.`);if(e.length%2!=0)throw Error(`Dash pattern at index ${n} must have an even number of segments.`);let r=0;for(let t of e){if(!Number.isFinite(t)||Math.round(t)!==t)throw Error(`Dash pattern at index ${n} must use integer segment lengths.`);if(t<0)throw Error(`Dash pattern at index ${n} must use segments >= 0.`);r+=t}if(r===0)throw Error(`Dash pattern at index ${n} must have a positive total length.`);if(r>256)throw Error(`Dash pattern at index ${n} has length ${r}, which exceeds 256.`);let i=n*so*4;t[i]=r&255,t[i+1]=r>>8;let a=[],o=0;for(let t=0;t<e.length;t++){let n=o+e[t];if(t%2==0){let e=a.at(-1);e&&e[1]===o?e[1]=n:a.push([o,n])}o=n}if(a.length===1&&a[0][1]-a[0][0]===r){t[i+2]=1;return}a.length>1&&a[0][0]===0&&a.at(-1)[1]===r&&(a[0][0]=a.pop()[0]-r);let s=a.filter(([e,t])=>e<t);t[i+3]=+(s.length===0);for(let[e,n]of[a,s].entries()){if(n.length===0)continue;let a=[-1,0,1].flatMap(e=>n.map(([t,n])=>[t+e*r,n+e*r]));for(let n=0;n<r;n++){let r=a.findLast(([e,t])=>e<n||e===n&&t===n),o=a.find(([,e])=>e>n);for(let[a,s]of[r,o].entries()){let r=i+(1+n*4+e*2+a)*4,o=s[0]-n+256,c=s[1]-n+256;t.set([o&255,o>>8,c&255,c>>8],r)}}}}),{data:t,width:so,height:e.length,patternCount:e.length}}var lo={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{type:`f32`,components:1},x2:{type:`f32`,components:1},y:{type:`f32`,components:1},y2:{type:`f32`,components:1},xOffset:{type:`f32`,components:1,default:0},x2Offset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},y2Offset:{type:`f32`,components:1,default:0},size:{type:`f32`,components:1,default:1},fill:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1},stroke:{type:`f32`,components:4,default:[0,0,0,1]},fillOpacity:{type:`f32`,components:1,default:1},strokeOpacity:{type:`f32`,components:1,default:1},strokeAlign:{type:`u32`,components:1,default:2},strokeWidth:{type:`f32`,components:1,default:0},minLength:{type:`f32`,components:1,default:0},strokeCap:{type:`u32`,components:1,default:0},strokeDash:{type:`u32`,components:1,default:0},strokeDashOffset:{components:1,default:0}},uo=`
${oo}

// Line caps and dashes are supported.
// Keep rule math in pixel coordinates to avoid unit-range indirection.

// Line caps
const BUTT: u32 = 0u;
const SQUARE: u32 = 1u;
const ROUND: u32 = 2u;

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) fill: vec4<f32>,
    @location(1) normalDistance: f32,
    @location(2) halfWidth: f32,
    @location(3) opacity: f32,
    @location(4) along: f32,
    @location(11) @interpolate(flat) span: f32,
    @location(5) @interpolate(flat) strokeCap: u32,
    @location(6) @interpolate(flat) dashIndex: u32,
    @location(7) @interpolate(flat) dashOffset: f32,
    @location(8) @interpolate(flat) pickId: u32,
    @location(9) @interpolate(flat) stroke: vec4<f32>,
    @location(10) @interpolate(flat) outset: f32,
    @location(12) @interpolate(flat) inset: f32,
    @location(13) @interpolate(flat) nominalWidth: f32,
};

fn culledRule() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.fill = vec4<f32>(0.0);
    out.normalDistance = 0.0;
    out.halfWidth = 0.0;
    out.opacity = 0.0;
    out.along = 0.0;
    out.span = 0.0;
    out.strokeCap = 0u;
    out.dashIndex = 0u;
    out.dashOffset = 0.0;
    out.stroke = vec4<f32>(0.0);
    out.outset = 0.0;
    out.inset = 0.0;
    out.nominalWidth = 0.0;
    out.pickId = 0u;
    return out;
}

// Preserve the line direction and interpolate around its center to avoid
// cancellation between large offscreen positions during close zooms.
fn clipRuleAxis(a: ptr<function, vec2<f32>>, b: ptr<function, vec2<f32>>,
    axis: u32, bounds: vec2<f32>) -> bool {
    let delta = (*b)[axis] - (*a)[axis];
    if (delta == 0.0) {
        return (*a)[axis] >= bounds.x && (*a)[axis] <= bounds.y;
    }
    if (max((*a)[axis], (*b)[axis]) < bounds.x ||
        min((*a)[axis], (*b)[axis]) > bounds.y) {
        return false;
    }
    let center = (*a + *b) * 0.5;
    let direction = (*b - *a) / delta;
    if ((*a)[axis] < bounds.x || (*a)[axis] > bounds.y) {
        let edge = clamp((*a)[axis], bounds.x, bounds.y);
        *a = center + direction * (edge - center[axis]);
        (*a)[axis] = edge;
    }
    if ((*b)[axis] < bounds.x || (*b)[axis] > bounds.y) {
        let edge = clamp((*b)[axis], bounds.x, bounds.y);
        *b = center + direction * (edge - center[axis]);
        (*b)[axis] = edge;
    }
    return true;
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledRule();
    }

    var quad = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(1.0, 1.0)
    );

    let local = quad[v];

    let pixelSize = 1.0 / globals.dpr;

    // Stroke width in pixels.
    var width = getScaled_size(i);
    if (width <= 0.0) { return culledRule(); }
    var borderWidth = max(getScaled_strokeWidth(i), 0.0);
    if (getScaled_stroke(i).a * getScaled_strokeOpacity(i) <= 0.0) { borderWidth = 0.0; }
    // Numeric alignment: inside=0, center=1, outside=2.
    let expansion = borderWidth * f32(getScaled_strokeAlign(i)) * 0.5;
    let nominalWidth = width;
    // Each boundary gets its own thin-width compensation in coverage space.
    // A thin body must not reduce the opacity of an independently opaque border.
    width = max(width, pixelSize);

    // Place the endpoints before extruding the stroke so that occurrence
    // scaling does not also scale pixel-sized widths, offsets, or line caps.
    var a = applyPlacementPixel(
        vec2<f32>(getScaled_x(i), getScaled_y(i)),
        i
    ) + vec2<f32>(getScaled_xOffset(i), getScaled_yOffset(i));
    var b = applyPlacementPixel(
        vec2<f32>(getScaled_x2(i), getScaled_y2(i)),
        i
    ) + vec2<f32>(getScaled_x2Offset(i), getScaled_y2Offset(i));

    let lower = -globals.viewportOrigin;
    let upper = lower + globals.canvasSize;
    // The overscan keeps artificial caps and thick strokes outside the image.
    let margin = max(globals.canvasSize, vec2<f32>(width + expansion + getScaled_minLength(i) + pixelSize));
    var xBounds = vec2<f32>(lower.x - margin.x, upper.x + margin.x);
    var yBounds = vec2<f32>(lower.y - margin.y, upper.y + margin.y);
#if defined(xClampRange_DEFINED)
    let xRange = getScaled_xClampRange(i);
    xBounds = vec2<f32>(applyPlacementPixel(vec2<f32>(xRange.x, 0.0), i).x,
        applyPlacementPixel(vec2<f32>(xRange.y, 0.0), i).x);
#endif
#if defined(yClampRange_DEFINED)
    let yRange = getScaled_yClampRange(i);
    yBounds = vec2<f32>(applyPlacementPixel(vec2<f32>(0.0, yRange.x), i).y,
        applyPlacementPixel(vec2<f32>(0.0, yRange.y), i).y);
#endif
    if (!clipRuleAxis(&a, &b, 0u, xBounds) ||
        !clipRuleAxis(&a, &b, 1u, yBounds) || all(a == b)) { return culledRule(); }

    let tangent = b - a;
    let len = length(tangent);
    let normal = normalize(vec2<f32>(-tangent.y, tangent.x));

    let strokeCap = u32(getScaled_strokeCap(i));
    let span = max(len, getScaled_minLength(i));
    let halfWidth = 0.5 * width;
    // Minimum raster width affects transverse coverage, not square-cap length.
    let capRadius = select(halfWidth, 0.5 * nominalWidth, strokeCap == SQUARE);
    let end = select(0.0, capRadius, strokeCap != BUTT);
    let padding = expansion + 0.5 * pixelSize;
    let along = mix(-end - padding, span + end + padding, local.x);
    let across = (local.y - 0.5) * (width + 2.0 * padding);
    let position = (a + b) * 0.5 + tangent / len * (along - span * 0.5) + normal * across;
    let clip = localPixelToClip(position);

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.fill = getScaled_fill(i);
    out.fill.a *= getScaled_fillOpacity(i);
    out.stroke = getScaled_stroke(i);
    out.stroke.a *= getScaled_strokeOpacity(i);
    out.outset = expansion;
    out.inset = borderWidth - expansion;
    out.normalDistance = across;
    out.halfWidth = halfWidth;
    out.opacity = getScaled_opacity(i);
    out.nominalWidth = nominalWidth;
    out.along = along;
    out.span = span;
    out.strokeCap = strokeCap;
    out.dashIndex = u32(getScaled_strokeDash(i));
    out.dashOffset = f32(getScaled_strokeDashOffset(i));
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

// Cap each clipped centerline interval, including zero-length round/square dashes.
fn intervalDistance(in: VSOut, interval: vec2<f32>, radius: f32) -> f32 {
    let along = max(interval.x - in.along, in.along - interval.y);
    if (in.strokeCap == ROUND) {
        return length(vec2<f32>(max(along, 0.0), in.normalDistance)) - radius;
    }
    let end = select(0.0, in.nominalWidth * 0.5, in.strokeCap == SQUARE);
    let q = vec2<f32>(along - end, abs(in.normalDistance) - radius);
    return length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
}

fn boundaryCoverage(in: VSOut, interval: vec2<f32>, offset: f32) -> f32 {
    let width = max(0.0, in.nominalWidth + 2.0 * offset);
    if (width == 0.0) { return 0.0; }
    let rasterWidth = max(width, 1.0 / globals.dpr);
    let radius = 0.5 * rasterWidth - offset;
    let distance = intervalDistance(in, interval, radius) - offset;
    return clamp(0.5 - distance * globals.dpr, 0.0, 1.0) * min(1.0, width * globals.dpr);
}

fn intervalCoverage(in: VSOut, interval: vec2<f32>) -> vec3<f32> {
    if (interval.x > interval.y ||
        (interval.x == interval.y && in.strokeCap == BUTT)) { return vec3<f32>(0.0); }
    let cf = boundaryCoverage(in, interval, 0.0);
    if (in.inset == 0.0 && in.outset == 0.0) { return vec3<f32>(cf); }
    var co = cf;
    if (in.outset > 0.0) { co = boundaryCoverage(in, interval, in.outset); }
    var ci = cf;
    if (in.inset > 0.0) {
        var maxInset = in.nominalWidth * 0.5;
        if (in.strokeCap != ROUND) {
            let end = select(0.0, in.nominalWidth * 0.5, in.strokeCap == SQUARE);
            maxInset = min(maxInset, (interval.y - interval.x) * 0.5 + end);
        }
        ci = select(boundaryCoverage(in, interval, -in.inset),
            0.0, in.inset >= maxInset);
    }
    return vec3<f32>(ci, cf, co);
}

fn ruleCoverage(in: VSOut) -> vec3<f32> {
    let bounds = vec2<f32>(0.0, in.span);
    if (params.uDashPatternCount == 0u || in.dashIndex >= params.uDashPatternCount) {
        return intervalCoverage(in, bounds);
    }
    let info = textureLoad(dashAtlas, vec2<i32>(0, i32(in.dashIndex)), 0);
    if (info.z == 1u) { return intervalCoverage(in, bounds); }
    if (info.w == 1u && in.strokeCap == BUTT) { return vec3<f32>(0.0); }
    let query = clamp(in.along, 0.0, in.span);
    let period = f32(info.x + 256u * info.y);
    let phase = fract((query + in.dashOffset) / period) * period;
    // A tiny negative phase can round fract() to one; wrap the lookup as well.
    let local = select(phase, 0.0, phase == period);
    var coverage = vec3<f32>(0.0);
    for (var side = 0u; side < 2u; side++) {
        let packed = textureLoad(dashAtlas,
            vec2<i32>(1 + i32(floor(local)) * 4 +
                select(0, 2, in.strokeCap == BUTT) + i32(side), i32(in.dashIndex)), 0);
        let interval = decodeDashInterval(packed) + query - fract(local);
        coverage = max(coverage, intervalCoverage(in,
            vec2<f32>(max(bounds.x, interval.x), min(bounds.y, interval.y))));
    }
    return coverage;
}

fn shade(in: VSOut) -> vec4<f32> {
    // WebGL picks the extruded rule quad, including dash gaps and cap corners.
    if (pickingEnabled) { return vec4<f32>(1.0); }
    let coverage = ruleCoverage(in);
    let ci = coverage.x;
    let cf = coverage.y;
    let co = coverage.z;
    let fill = premultiplyAlpha(in.fill);
    if (in.outset == 0.0 && in.inset == 0.0) { return cf * fill * in.opacity; }
    let stroke = premultiplyAlpha(in.stroke);
    return (ci * fill + (cf - ci) * (stroke + (1.0 - stroke.a) * fill) +
        (co - cf) * stroke) * in.opacity;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in);
}
`,fo=class extends pi{get channelSpecs(){return lo}get shaderBody(){return uo}getExtraUniformLayout(){return[{name:`uDashPatternCount`,type:`u32`,components:1}]}getExtraResourceDefs(){return[{name:`dashAtlas`,role:`extraTexture`,kind:`texture`,sampleType:`uint`,dimension:`2d`,visibility:`fragment`,wgslName:`dashAtlas`}]}_initializeExtraResources(){let e=co(this._markConfig?.dashPatterns??null);this._dashPatternCount=e.patternCount;let t=Un(this.device,{format:`rgba8uint`,width:e.width,height:e.height,data:e.data},void 0,P(this.label,`dash atlas`));this._extraTextures.set(`dashAtlas`,{texture:t,width:e.width,height:e.height,format:`rgba8uint`});let n=this._channels.strokeDash;if(e.patternCount>0&&n&&n.value!==void 0){let t=typeof n.value==`number`?n.value:n.value[0];typeof t==`number`&&t>=e.patternCount&&console.warn(`[webgpu-renderer] strokeDash value ${t} exceeds pattern count ${e.patternCount}.`)}}_initializeExtraUniforms(){this._setUniformValue(`uDashPatternCount`,this._dashPatternCount??0)}},po=Object.freeze({type:`rule`,createProgram(e,t,n){return new fo(e,t,n)}});function mo(e,t){let n=e.getSlotHandles().properties;for(let[r,i]of Object.entries(t)){if(i.uniform&&!e._uniformBufferState?.entries.has(i.uniform))throw Error(`Property slot "${r}" targets unavailable uniform "${i.uniform}".`);if(!i.uniform&&!i.set)throw Error(`Property slot "${r}" has no update target.`);let t=t=>{if(i.set)i.set(t);else{let n=i.encode?i.encode(t):t;if(typeof n!=`number`&&(!Array.isArray(n)||!n.every(e=>typeof e==`number`)))throw Error(`Property "${r}" must encode to numeric uniform data.`);e._setExtraUniformValue(i.uniform,n)}},a=e._markConfig[r];t(a===void 0?i.getDefault?i.getDefault():i.default:a),n[r]={set:n=>{e._assertAlive(),t(n),e._queueSlotUpdate(!1)}}}}var ho=[`arc`,`dome`,`diagonal`,`line`,`orthogonal`],go=[`vertical`,`horizontal`];function _o(e){let t=ho.indexOf(e);if(t<0)throw Error(`Unknown link shape: ${String(e)}`);return t}function vo(e){let t=go.indexOf(e);if(t<0)throw Error(`Unknown link orientation: ${String(e)}`);return t}var yo={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{type:`f32`,components:1},x2:{type:`f32`,components:1},y:{type:`f32`,components:1},y2:{type:`f32`,components:1},xOffset:{type:`f32`,components:1,default:0},x2Offset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},y2Offset:{type:`f32`,components:1,default:0},size:{type:`f32`,components:1,default:1},color:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1}},bo=`
${Nn}

const SHAPE_ARC: u32 = 0u;
const SHAPE_DOME: u32 = 1u;
const SHAPE_DIAGONAL: u32 = 2u;
const SHAPE_LINE: u32 = 3u;
const SHAPE_ORTHOGONAL: u32 = 4u;
const ORIENT_VERTICAL: u32 = 0u;
const ORIENT_HORIZONTAL: u32 = 1u;


fn orthogonalBounds(part: u32, a: vec2<f32>, b: vec2<f32>, h: f32) -> vec4<f32> {
    let c = select(vec2<f32>(b.x, a.y), vec2<f32>(a.x, b.y), params.uOrient == ORIENT_HORIZONTAL);
    let first = c - a;
    let second = b - c;
    if (part < 2u) {
        let start = select(c, a, part == 0u);
        let end = select(b, c, part == 0u);
        if (all(start == end)) { return vec4<f32>(c, c); }
        let pad = vec2<f32>(select(0.0, h, start.x == end.x), select(0.0, h, start.y == end.y));
        return vec4<f32>(min(start, end) - pad, max(start, end) + pad);
    }
    if (all(first == vec2<f32>(0.0)) || all(second == vec2<f32>(0.0))) { return vec4<f32>(c, c); }
    let t1 = sign(first);
    let t2 = sign(second);
    if (part == 2u) {
        let outer = c + (t1 - t2) * h;
        return vec4<f32>(min(c, outer), max(c, outer));
    }
    // This interior rectangle fills antialiasing seams without changing the union.
    let l1 = abs(first.x) + abs(first.y);
    let l2 = abs(second.x) + abs(second.y);
    let low = c - t1 * min(l1, h) - t2 * h;
    let high = c + t1 * h + t2 * min(l2, h);
    return vec4<f32>(min(low, high), max(low, high));
}

fn orthogonalDistance(p: vec2<f32>, bounds: vec4<f32>) -> f32 {
    if (any(bounds.zw <= bounds.xy)) { return 1e20; }
    let distance = max(bounds.xy - p, p - bounds.zw);
    return max(distance.x, distance.y);
}

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) color: vec4<f32>,
    // Signed distance from the line center along the normal, in pixels.
    @location(1) normalDistance: f32,
    // Stroke width in pixels (with AA padding baked in).
    @location(2) size: f32,
    @location(3) @interpolate(flat) pickId: u32,
    @location(4) fadeDistance: f32,
    @location(5) @interpolate(flat) orthogonalEndpoints: vec4<f32>,
    @location(6) orthogonalPosition: vec2<f32>,
    @location(7) @interpolate(flat) orthogonalPart: u32,
};

fn culledLink() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.color = vec4<f32>(0.0);
    out.normalDistance = 0.0;
    out.size = 0.0;
    out.pickId = 0u;
    out.fadeDistance = -1.0;
    out.orthogonalEndpoints = vec4<f32>(0.0);
    out.orthogonalPosition = vec2<f32>(0.0);
    out.orthogonalPart = 0u;
    return out;
}

fn distanceFromLine(a: vec2<f32>, b: vec2<f32>, p: vec2<f32>) -> f32 {
    let ap = p - a;
    let ab = b - a;
    let proj = dot(ap, ab) / dot(ab, ab) * ab;
    return length(ap - proj);
}

fn isNearCanvas(p: vec2<f32>) -> bool {
    let canvasPosition = globals.viewportOrigin + p;
    let margin = 2.0 * globals.canvasSize;
    return all(canvasPosition >= -margin) &&
        all(canvasPosition <= globals.canvasSize + margin);
}

fn inverseSmoothstep(t: f32) -> f32 {
    let clamped = clamp(t, 0.0, 1.0);
    return 0.5 - sin(asin(1.0 - 2.0 * clamped) / 3.0);
}

fn remapVisibleChordParameter(
    stripT: f32,
    chordStart: f32,
    chordEnd: f32,
    canvasBounds: vec2<f32>
) -> f32 {
    let chordMin = min(chordStart, chordEnd);
    let chordMax = max(chordStart, chordEnd);
    let chordSpan = chordMax - chordMin;
    if (chordSpan <= 0.0) {
        return 0.0;
    }

    let visibleChordMin = max(chordMin, canvasBounds.x);
    let visibleChordMax = min(chordMax, canvasBounds.y);
    if (visibleChordMax <= visibleChordMin) {
        return stripT;
    }

    let visibleTMin = inverseSmoothstep(
        (visibleChordMin - chordMin) / chordSpan
    );
    let visibleTMax = inverseSmoothstep(
        (visibleChordMax - chordMin) / chordSpan
    );
    let visibleTSpan = visibleTMax - visibleTMin;
    let offscreenTSpan = visibleTMin + (1.0 - visibleTMax);
    if (offscreenTSpan <= 0.0) {
        return stripT;
    }

    let visibleShare = clamp(0.75 + (1.0 - visibleTSpan) * 0.2, 0.75, 0.95);
    let offscreenShare = 1.0 - visibleShare;
    let leftShare = offscreenShare * visibleTMin / offscreenTSpan;
    let rightShare = offscreenShare * (1.0 - visibleTMax) / offscreenTSpan;

    if (stripT <= leftShare) {
        if (leftShare > 0.0) {
            return mix(0.0, visibleTMin, stripT / leftShare);
        }
        return visibleTMin;
    }

    let visibleStart = leftShare;
    let visibleEnd = visibleStart + visibleShare;
    if (stripT <= visibleEnd) {
        if (visibleShare > 0.0) {
            return mix(
                visibleTMin,
                visibleTMax,
                (stripT - visibleStart) / visibleShare
            );
        }
        return visibleTMin;
    }

    if (rightShare > 0.0) {
        return mix(visibleTMax, 1.0, (stripT - visibleEnd) / rightShare);
    }
    return visibleTMax;
}

fn clampChordLength(
    p1: ptr<function, vec2<f32>>,
    p4: ptr<function, vec2<f32>>,
    chordLength: ptr<function, f32>
) {
    if (*chordLength > params.uMaxChordLength) {
        let chordVector = *p4 - *p1;
        let unitChordVector = normalize(chordVector);
        if (isNearCanvas(*p1)) {
            (*chordLength) = params.uMaxChordLength;
            (*p4) = *p1 + unitChordVector * params.uMaxChordLength;
        } else if (isNearCanvas(*p4)) {
            (*chordLength) = params.uMaxChordLength;
            (*p1) = *p4 - unitChordVector * params.uMaxChordLength;
        }
    }
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledLink();
    }

    let segment = v / 2u;
    let side = f32(v % 2u) - 0.5;
    let segmentCount = max(1u, u32(params.uSegmentBreaks));
    let tRaw = f32(segment) / f32(segmentCount);
    var t = tRaw;

    let pixelSize = 1.0 / globals.dpr;
    var opacity = getScaled_opacity(i);

    // The bezier's control points.
    var p1: vec2<f32>;
    var p2: vec2<f32>;
    var p3: vec2<f32>;
    var p4: vec2<f32>;

    let a = projectClampedPosition(
        vec2<f32>(getScaled_x(i), getScaled_y(i)),
        vec2<f32>(getScaled_xOffset(i), getScaled_yOffset(i)), i);
    let b = projectClampedPosition(
        vec2<f32>(getScaled_x2(i), getScaled_y2(i)),
        vec2<f32>(getScaled_x2Offset(i), getScaled_y2Offset(i)), i);

    if (params.uShape == SHAPE_ORTHOGONAL && all(a == b)) { return culledLink(); }

#if defined(xClampRange_DEFINED) || defined(yClampRange_DEFINED)
    if (all(a == b)) { return culledLink(); }
#endif

    let canvasStart = -globals.viewportOrigin;
    let canvasEnd = canvasStart + globals.canvasSize;

    if (params.uShape <= SHAPE_DOME) {
        if (params.uShape == SHAPE_DOME) {
            var height = vec2<f32>(0.0, 0.0);
            if (params.uOrient == ORIENT_VERTICAL) {
                p1 = vec2<f32>(min(a.x, b.x), b.y);
                p4 = vec2<f32>(max(a.x, b.x), b.y);
                height = vec2<f32>(0.0, a.y - b.y);
            } else {
                p1 = vec2<f32>(b.x, min(a.y, b.y));
                p4 = vec2<f32>(b.x, max(a.y, b.y));
                height = vec2<f32>(a.x - b.x, 0.0);
            }

            var chordLength = length(p4 - p1);
            clampChordLength(&p1, &p4, &chordLength);
            if (params.uClampApex != 0u) {
                if (params.uOrient == ORIENT_VERTICAL) {
                    if (p4.x > canvasStart.x) {
                        p1.x = max(p1.x, 2.0 * canvasStart.x - p4.x);
                    }
                    if (p1.x < canvasEnd.x) {
                        p4.x = min(p4.x, 2.0 * canvasEnd.x - p1.x);
                    }
                } else {
                    if (p4.y > canvasStart.y) {
                        p1.y = max(p1.y, 2.0 * canvasStart.y - p4.y);
                    }
                    if (p1.y < canvasEnd.y) {
                        p4.y = min(p4.y, 2.0 * canvasEnd.y - p1.y);
                    }
                }
            }

            let controlOffset = height / 0.75;
            p2 = p1 + controlOffset;
            p3 = p4 + controlOffset;
        } else if (params.uShape == SHAPE_ARC) {
            p1 = a;
            p4 = b;

            var chordVector = p4 - p1;
            let unitChordVector = normalize(chordVector);
            // Core's WebGL link geometry is expressed in bottom-left
            // coordinates. WebGPU positions use top-left coordinates, so the
            // arc normal must be inverted to keep the bow on the same side.
            let chordNormal = vec2<f32>(unitChordVector.y, -unitChordVector.x);
            var chordLength = length(chordVector);

            clampChordLength(&p1, &p4, &chordLength);

            let height = max(chordLength / 2.0 * params.uArcHeightFactor, params.uMinArcHeight);
            let controlOffset = chordNormal * select(height, -height, params.uFlipArc != 0u) / 0.75;

            p2 = p1 + controlOffset;
            p3 = p4 + controlOffset;
        }
    } else if (params.uShape == SHAPE_DIAGONAL) {
        if (params.uOrient == ORIENT_VERTICAL) {
            p1 = a;
            p2 = vec2<f32>(a.x, (a.y + b.y) / 2.0);
            p3 = vec2<f32>(b.x, (a.y + b.y) / 2.0);
            p4 = b;
        } else {
            p1 = a;
            p2 = vec2<f32>((a.x + b.x) / 2.0, a.y);
            p3 = vec2<f32>((a.x + b.x) / 2.0, b.y);
            p4 = b;
        }
    } else if (params.uShape == SHAPE_LINE) {
        p1 = a;
        p2 = (a + b) / 2.0;
        p3 = p2;
        p4 = b;
    }

    if (params.uShape == SHAPE_DOME) {
        if (params.uOrient == ORIENT_VERTICAL) {
            t = remapVisibleChordParameter(tRaw, p1.x, p4.x, vec2<f32>(canvasStart.x, canvasEnd.x));
        } else {
            t = remapVisibleChordParameter(tRaw, p1.y, p4.y, vec2<f32>(canvasStart.y, canvasEnd.y));
        }
    } else if (params.uShape == SHAPE_ARC) {
        if (a.y == b.y) {
            t = remapVisibleChordParameter(tRaw, p1.x, p4.x, vec2<f32>(canvasStart.x, canvasEnd.x));
        } else if (a.x == b.x) {
            t = remapVisibleChordParameter(tRaw, p1.y, p4.y, vec2<f32>(canvasStart.y, canvasEnd.y));
        }
    }

    var p: vec2<f32>;
    var normal: vec2<f32>;
    if (params.uShape == SHAPE_ORTHOGONAL) {
        p = a;
        normal = vec2<f32>(0.0);
    } else {
        // Match Core's de Casteljau evaluation for stable long links.
        let q1 = mix(p1, p2, t);
        let q2 = mix(p2, p3, t);
        let q3 = mix(p3, p4, t);
        let r1 = mix(q1, q2, t);
        let r2 = mix(q2, q3, t);
        p = mix(r1, r2, t);
        let tangent = normalize(3.0 * (r2 - r1));
        normal = vec2<f32>(-tangent.y, tangent.x);
    }

    var size = getScaled_size(i);
    // Avoid artifacts in very thin lines by clamping the size and adjusting
    // opacity accordingly.
    if (size < pixelSize) {
        opacity *= size / pixelSize;
        size = pixelSize;
    }

    // Add AA padding to the stroke width.
    let paddedSize = select(size + pixelSize, max(size, params.uMinPickingSize), pickingEnabled);
    var normalDistance = side * paddedSize;

    var fadeDistance = -1.0;
    if ((params.uShape == SHAPE_ARC || params.uShape == SHAPE_DOME) &&
        params.uArcFadingDistance.x > 0.0 &&
        params.uArcFadingDistance.y > 0.0 &&
        (params.uNoFadingOnSecondPass == 0u || (globals.orderPass & 4u) == 0u))
    {
        fadeDistance = distanceFromLine(p1, p4, p);
        // Keep fully faded triangles collapsed to avoid fragment processing.
        if (1.0 - smoothstep(params.uArcFadingDistance.x, params.uArcFadingDistance.y, fadeDistance) <= 0.0) {
            normalDistance = 0.0;
        }
    }

    var orthogonalPart = 0u;
    let orthogonalWidth = select(size, max(size, params.uMinPickingSize), pickingEnabled);
    if (params.uShape == SHAPE_ORTHOGONAL) {
        // Three quads joined by degenerate triangles; fragment ownership
        // prevents overdraw while keeping fill proportional to stroke area.
        orthogonalPart = (v + 1u) / 6u;
        let corner = u32(clamp(i32((v + 1u) % 6u) - 1, 0, 3));
        var bounds = orthogonalBounds(orthogonalPart, a, b, orthogonalWidth * 0.5);
        if (all(bounds.zw > bounds.xy)) {
            bounds += vec4<f32>(-pixelSize, -pixelSize, pixelSize, pixelSize);
        }
        p = mix(bounds.xy, bounds.zw, vec2<f32>(f32(corner % 2u), f32(corner / 2u)));
    } else {
        p = p + normal * normalDistance;
    }

    let clip = localPixelToClip(p);

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    let color = getScaled_color(i);
    out.color = premultiplyAlpha(vec4<f32>(color.rgb, color.a * opacity));
    out.normalDistance = normalDistance;
    out.fadeDistance = fadeDistance;
    out.size = select(paddedSize, orthogonalWidth, params.uShape == SHAPE_ORTHOGONAL);
    out.orthogonalEndpoints = vec4<f32>(a, b);
    out.orthogonalPosition = p;
    out.orthogonalPart = orthogonalPart;
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

fn shade(in: VSOut) -> vec4<f32> {
    // Linear AA ramp based on distance from the line center.
    let distance = abs(in.normalDistance);
    var alpha = clamp(((in.size * 0.5 - distance) * globals.dpr), 0.0, 1.0);
    if (params.uShape == SHAPE_ORTHOGONAL) {
        var nearest = 1e20;
        var coverageDistance = 1e20;
        var owner = 0u;
        for (var part = 0u; part < 4u; part++) {
            let d = orthogonalDistance(in.orthogonalPosition,
                orthogonalBounds(part, in.orthogonalEndpoints.xy, in.orthogonalEndpoints.zw, in.size * 0.5));
            if (part < 3u && d < nearest) { nearest = d; owner = part; }
            coverageDistance = min(coverageDistance, d);
        }
        if (owner != in.orthogonalPart) { discard; }
        alpha = clamp(select(0.5, 0.0, pickingEnabled) - coverageDistance * globals.dpr, 0.0, 1.0);
    }
    if (in.fadeDistance >= 0.0) {
        alpha *= 1.0 - smoothstep(params.uArcFadingDistance.x, params.uArcFadingDistance.y, in.fadeDistance);
    }
    // Geometric coverage and arc fading affect hits; authored alpha does not.
    return select(in.color, vec4<f32>(1.0), pickingEnabled) * alpha;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in);
}
`,xo=class extends pi{get propertySlotDefinitions(){return{minPickingSize:{uniform:`uMinPickingSize`,default:3},arcFadingDistance:{uniform:`uArcFadingDistance`,default:[0,0]},noFadingOnSecondPass:{uniform:`uNoFadingOnSecondPass`,default:!1,encode:e=>+!!e},arcHeightFactor:{uniform:`uArcHeightFactor`,default:1},flipArc:{uniform:`uFlipArc`,default:!1,encode:e=>+!!e},minArcHeight:{uniform:`uMinArcHeight`,default:1.5},linkShape:{uniform:`uShape`,default:`arc`,encode:_o},orient:{uniform:`uOrient`,default:`vertical`,encode:vo},clampApex:{uniform:`uClampApex`,default:!1,encode:e=>+!!e},maxChordLength:{uniform:`uMaxChordLength`,default:5e4},segments:{uniform:`uSegmentBreaks`,default:101,encode:e=>Math.round(e)}}}_initializeExtraUniforms(){mo(this,this.propertySlotDefinitions)}_setExtraUniformValue(e,t){super._setExtraUniformValue(e,t),e==`uShape`&&(this._shape=Number(t)),e==`uSegmentBreaks`&&(this._segmentCount=Math.round(Number(t)))}get channelSpecs(){return yo}get shaderBody(){return bo}get usesPickingEnabledInVertex(){return!0}get primitiveTopology(){return`triangle-strip`}getExtraUniformLayout(){return[{name:`uMinPickingSize`,type:`f32`,components:1},{name:`uArcFadingDistance`,type:`f32`,components:2},{name:`uNoFadingOnSecondPass`,type:`u32`,components:1},{name:`uArcHeightFactor`,type:`f32`,components:1},{name:`uFlipArc`,type:`u32`,components:1},{name:`uMinArcHeight`,type:`f32`,components:1},{name:`uShape`,type:`u32`,components:1},{name:`uOrient`,type:`u32`,components:1},{name:`uClampApex`,type:`u32`,components:1},{name:`uMaxChordLength`,type:`f32`,components:1},{name:`uSegmentBreaks`,type:`f32`,components:1}]}draw(e,t){let n=Math.max(1,this._segmentCount??1),r=this._shape==ho.indexOf(`orthogonal`)?16:(n+1)*2;e.draw(r,t.instanceCount,0,t.firstInstance)}},So=Object.freeze({type:`link`,createProgram(e,t,n){return new xo(e,t,n)}}),Co=[`triangle`,`open`],wo=[`inside`,`outside`];function To(e){return 1/Math.max(Math.tan(Math.min(Math.max(e,1),90)*Math.PI/180),1e-6)}function Eo(e){let t=Co.indexOf(e);if(t<0)throw Error(`Unknown arrow head shape: ${String(e)}`);return t}function Do(e){let t=wo.indexOf(e);if(t<0)throw Error(`Unknown arrow head placement: ${String(e)}`);return t}var Oo={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{type:`f32`,components:1},x2:{type:`f32`,components:1},y:{type:`f32`,components:1},y2:{type:`f32`,components:1},xOffset:{type:`f32`,components:1,default:0},x2Offset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},y2Offset:{type:`f32`,components:1,default:0},fill:{type:`f32`,components:4,default:[0,0,0,1]},stroke:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1},fillOpacity:{type:`f32`,components:1,default:1},strokeOpacity:{type:`f32`,components:1,default:1},strokeWidth:{type:`f32`,components:1,default:1},strokeAlign:{type:`u32`,components:1,default:1},size:{type:`f32`,components:1,default:8},direction:{type:`u32`,components:1,default:0}},ko=`
${Nn}

const DIRECTION_FORWARD: u32 = 0u;
const DIRECTION_REVERSE: u32 = 1u;
const DIRECTION_BOTH: u32 = 2u;
const HEAD_TRIANGLE: u32 = 0u;
const HEAD_OPEN: u32 = 1u;
const PLACEMENT_INSIDE: u32 = 0u;

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) local: vec2<f32>,
    @location(1) @interpolate(flat) halfLength: f32,
    @location(2) @interpolate(flat) headHalfWidth: f32,
    @location(3) @interpolate(flat) stemHalfWidth: f32,
    @location(4) @interpolate(flat) headSlope: f32,
    @location(5) @interpolate(flat) notchSlope: f32,
    @location(6) @interpolate(flat) fill: vec4<f32>,
    @location(7) @interpolate(flat) stroke: vec4<f32>,
    @location(8) @interpolate(flat) strokeExtents: vec2<f32>,
    @location(9) @interpolate(flat) direction: u32,
    @location(10) @interpolate(flat) headSpacing: f32,
    @location(11) @interpolate(flat) pickId: u32,
    @location(12) @interpolate(flat) headStrokeWidth: f32,
    @location(13) @interpolate(flat) opacity: f32,
};

fn culledArrow() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.local = vec2<f32>(0.0);
    out.halfLength = 0.0;
    out.headHalfWidth = 0.0;
    out.stemHalfWidth = 0.0;
    out.headSlope = 0.0;
    out.notchSlope = 0.0;
    out.fill = vec4<f32>(0.0);
    out.stroke = vec4<f32>(0.0);
    out.strokeExtents = vec2<f32>(0.0);
    out.direction = 0u;
    out.headSpacing = 0.0;
    out.pickId = 0u;
    out.headStrokeWidth = 0.0;
    out.opacity = 0.0;
    return out;
}

fn distanceToRatio(d: f32) -> f32 {
    return clamp(d * globals.dpr + 0.5, 0.0, 1.0);
}

fn distanceToColor(d: f32, fill: vec4<f32>, stroke: vec4<f32>, strokeExtents: vec2<f32>) -> vec4<f32> {
    let fillColor = premultiplyAlpha(fill);
    let strokeColor = premultiplyAlpha(stroke);
    if (strokeExtents.x + strokeExtents.y > 0.0) {
        let ci = distanceToRatio(-d - strokeExtents.x);
        let cf = distanceToRatio(-d);
        let co = distanceToRatio(strokeExtents.y - d);
        return ci * fillColor
            + (cf - ci) * (strokeColor + (1.0 - strokeColor.a) * fillColor)
            + (co - cf) * strokeColor;
    }
    return fillColor * distanceToRatio(-d);
}

fn boxDistance(p: vec2<f32>, halfSize: vec2<f32>) -> f32 {
    let q = abs(p) - halfSize;
    return length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0);
}

fn stemDistance(
    p: vec2<f32>,
    halfLength: f32,
    halfWidth: f32,
    headSlope: f32,
    bidirectional: bool
) -> f32 {
    if (halfWidth <= 0.0) {
        return 1e20;
    }
    let headSideLength = halfWidth * headSlope;
    var startNotchLength = 0.0;
    if (params.uStartNotch != 0u) {
        startNotchLength = min(
            halfWidth * headSlope,
            max(2.0 * halfLength - params.uMinStemLength, 0.0)
        );
    }
    if (bidirectional) {
        return polygonDistance(
            p,
            array<vec2<f32>, 6>(
                vec2<f32>(halfLength, 0.0),
                vec2<f32>(halfLength - headSideLength, halfWidth),
                vec2<f32>(-halfLength + headSideLength, halfWidth),
                vec2<f32>(-halfLength, 0.0),
                vec2<f32>(-halfLength + headSideLength, -halfWidth),
                vec2<f32>(halfLength - headSideLength, -halfWidth)
            )
        );
    }
    return polygonDistance(
        p,
        array<vec2<f32>, 6>(
            vec2<f32>(halfLength, 0.0),
            vec2<f32>(halfLength - headSideLength, halfWidth),
            vec2<f32>(-halfLength, halfWidth),
            vec2<f32>(-halfLength + startNotchLength, 0.0),
            vec2<f32>(-halfLength, -halfWidth),
            vec2<f32>(halfLength - headSideLength, -halfWidth)
        )
    );
}

fn polygonDistance(p: vec2<f32>, vertices: array<vec2<f32>, 6>) -> f32 {
    var distance = length(p - vertices[0]);
    var inside = false;
    for (var i = 0u; i < 6u; i++) {
        let j = (i + 1u) % 6u;
        let a = vertices[i];
        let b = vertices[j];
        let edge = b - a;
        let projection = a + edge * clamp(dot(p - a, edge) / max(dot(edge, edge), 0.0001), 0.0, 1.0);
        distance = min(distance, length(p - projection));
        if ((a.y > p.y) != (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) {
            inside = !inside;
        }
    }
    return select(distance, -distance, inside);
}

fn headNotchOffset(
    halfWidth: f32,
    headSlope: f32,
    notchSlope: f32,
    strokeWidth: f32
) -> f32 {
    if (halfWidth <= 0.0) {
        return 0.0;
    }
    let headAxisLength = halfWidth * headSlope;
    let topOuter = vec2<f32>(headAxisLength, halfWidth);
    let normalOffset = strokeWidth * normalize(vec2<f32>(halfWidth, -headAxisLength));
    let topInner = topOuter + normalOffset;
    return topInner.x - topInner.y * notchSlope;
}

fn headDistance(
    p: vec2<f32>,
    tip: f32,
    halfWidth: f32,
    headSlope: f32,
    notchSlope: f32,
    strokeWidth: f32
) -> f32 {
    if (halfWidth <= 0.0) {
        return 1e20;
    }
    let headAxisLength = halfWidth * headSlope;
    let topOuter = vec2<f32>(headAxisLength, halfWidth);
    let bottomOuter = vec2<f32>(headAxisLength, -halfWidth);
    let normalOffset = strokeWidth * normalize(vec2<f32>(halfWidth, -headAxisLength));
    let topInner = topOuter + normalOffset;
    let bottomInner = bottomOuter + vec2<f32>(normalOffset.x, -normalOffset.y);
    let notch = headNotchOffset(
        halfWidth,
        headSlope,
        notchSlope,
        strokeWidth
    );
    let headPosition = vec2<f32>(tip - p.x, p.y);
    if (strokeWidth <= 0.0) {
        return polygonDistance(
            headPosition,
            array<vec2<f32>, 6>(
                vec2<f32>(0.0, 0.0),
                topOuter,
                vec2<f32>(notch, 0.0),
                bottomOuter,
                vec2<f32>(-0.0001, -0.0001),
                vec2<f32>(-0.0001, 0.0001)
            )
        );
    }
    return polygonDistance(
        headPosition,
        array<vec2<f32>, 6>(
            vec2<f32>(0.0, 0.0),
            topOuter,
            topInner,
            vec2<f32>(notch, 0.0),
            bottomInner,
            bottomOuter
        )
    );
}

fn triangleHeadStemJoinLength(
    stemHalfWidth: f32,
    headHalfWidth: f32,
    headSlope: f32,
    notchSlope: f32
) -> f32 {
    let clampedNotchSlope = min(notchSlope, headSlope);
    return headHalfWidth * headSlope
        - (headHalfWidth - stemHalfWidth) * clampedNotchSlope;
}

fn effectiveHeadSlope(
    halfLength: f32,
    headHalfWidth: f32,
    stemHalfWidth: f32,
    configuredHeadSlope: f32,
    configuredNotchSlope: f32,
    headRepeat: bool,
    bidirectional: bool
) -> f32 {
    if (headRepeat || stemHalfWidth < 0.0) {
        return configuredHeadSlope;
    }
    if (params.uHeadPlacement != PLACEMENT_INSIDE) {
        if (
            bidirectional
            || params.uStartNotch == 0u
            || stemHalfWidth <= 0.0
        ) {
            return configuredHeadSlope;
        }
        let maxStartNotchLength = max(
            halfLength * 2.0 - params.uMinStemLength,
            0.0
        );
        return min(configuredHeadSlope, maxStartNotchLength / stemHalfWidth);
    }
    if (params.uHeadShape != HEAD_TRIANGLE) {
        return configuredHeadSlope;
    }

    let availableJoinLength = max(
        halfLength * 2.0 - params.uMinStemLength,
        0.0
    );
    let maxJoinLength = select(
        availableJoinLength,
        availableJoinLength * 0.5,
        bidirectional
    );
    let configuredJoinLength = triangleHeadStemJoinLength(
        stemHalfWidth,
        headHalfWidth,
        configuredHeadSlope,
        configuredNotchSlope
    );
    if (configuredJoinLength <= maxJoinLength) {
        return configuredHeadSlope;
    }

    let boundaryJoinLength = stemHalfWidth * configuredNotchSlope;
    if (maxJoinLength < boundaryJoinLength) {
        return clamp(maxJoinLength / stemHalfWidth, 0.0, configuredHeadSlope);
    }
    return clamp(
        (maxJoinLength + (headHalfWidth - stemHalfWidth) * configuredNotchSlope)
            / headHalfWidth,
        0.0,
        configuredHeadSlope
    );
}

fn shade(in: VSOut) -> vec4<f32> {
    var p = in.local;
    let bidirectional = in.direction == DIRECTION_BOTH;
    if (in.direction == DIRECTION_REVERSE) {
        p.x = -p.x;
    }

    var stem = 1e20;
    if (in.stemHalfWidth > 0.0) {
        stem = stemDistance(
            p,
            in.halfLength,
            in.stemHalfWidth,
            in.headSlope,
            bidirectional
        );
    }

    var head = 1e20;
    if (in.headSpacing >= 0.0) {
        let headAxisLength = in.headHalfWidth * in.headSlope;
        let headStrokeLength = in.headStrokeWidth
            / length(vec2<f32>(in.headSlope, 1.0));
        let footprint = headAxisLength + headStrokeLength;
        let spacing = max(in.headSpacing, footprint);
        let lastHead = floor(max(in.halfLength * 2.0 - footprint, 0.0) / spacing);
        let distanceFromStart = in.halfLength - p.x;
        // Nominal footprints do not overlap. The two bracketing admitted heads
        // suffice; clamping also retains their borders beyond either endpoint.
        let index = clamp(floor((distanceFromStart - footprint * 0.5) / spacing), 0.0, lastHead);
        for (var neighbor = 0u; neighbor < 2u; neighbor++) {
            let headIndex = min(index + f32(neighbor), lastHead);
            head = min(head, headDistance(
                p,
                in.halfLength - headIndex * spacing,
                in.headHalfWidth,
                in.headSlope,
                in.notchSlope,
                in.headStrokeWidth
            ));
        }
    } else {
        head = headDistance(
            p,
            in.halfLength,
            in.headHalfWidth,
            in.headSlope,
            in.notchSlope,
            in.headStrokeWidth
        );
        if (bidirectional) {
            head = min(
                head,
                headDistance(
                    vec2<f32>(-p.x, p.y),
                    in.halfLength,
                    in.headHalfWidth,
                    in.headSlope,
                    in.notchSlope,
                    in.headStrokeWidth
                )
            );
        }
    }

    let d = min(stem, head);
    if (pickingEnabled) {
        if (d >= in.strokeExtents.y) { discard; }
        return vec4<f32>(1.0);
    }
    var fill = in.fill;
    var stroke = in.stroke;
    return distanceToColor(d, fill, stroke, in.strokeExtents);
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledArrow();
    }

    var quad = array<vec2<f32>, 6>(
        vec2<f32>(0, 0), vec2<f32>(1, 0), vec2<f32>(0, 1),
        vec2<f32>(0, 1), vec2<f32>(1, 0), vec2<f32>(1, 1)
    );
    let local = quad[v];
    let a = projectClampedPosition(vec2<f32>(getScaled_x(i), getScaled_y(i)),
        vec2<f32>(getScaled_xOffset(i), getScaled_yOffset(i)), i);
    let b = projectClampedPosition(vec2<f32>(getScaled_x2(i), getScaled_y2(i)),
        vec2<f32>(getScaled_x2Offset(i), getScaled_y2Offset(i)), i);
    var tangent = b - a;
    let lengthInPixels = length(tangent);
    if (lengthInPixels == 0.0) {
        return culledArrow();
    }
    let axis = normalize(tangent);
    let normal = vec2<f32>(-axis.y, axis.x);
    let arrowSize = max(getScaled_size(i), params.uMinSize);
    let headHalfWidth = max(params.uHeadWidth * arrowSize * 0.5, 0.0);
    let stemHalfWidth = select(-arrowSize * 0.5, arrowSize * 0.5, params.uStem != 0u);
    let direction = u32(getScaled_direction(i));
    let bidirectional = direction == DIRECTION_BOTH;
    let headRepeat = params.uHeadSpacing >= 0.0 && !bidirectional;
    let headSlope = effectiveHeadSlope(
        lengthInPixels * 0.5,
        headHalfWidth,
        stemHalfWidth,
        params.uHeadSlope,
        params.uHeadNotchSlope,
        headRepeat,
        bidirectional
    );
    let notchSlope = select(
        min(params.uHeadNotchSlope, headSlope),
        headSlope,
        params.uHeadShape == HEAD_OPEN
    );
    let headStrokeWidth = select(0.0, abs(stemHalfWidth) * 2.0, params.uHeadShape == HEAD_OPEN);
    let outsideHeadOffset = select(
        0.0,
        headNotchOffset(
            headHalfWidth,
            headSlope,
            notchSlope,
            headStrokeWidth
        ),
        params.uHeadPlacement != PLACEMENT_INSIDE
    );
    let strokeWidth = max(getScaled_strokeWidth(i), 0.0);
    let outset = strokeWidth * f32(getScaled_strokeAlign(i)) * 0.5;
    let padding = 1.0 / globals.dpr + outset + max(headHalfWidth, abs(stemHalfWidth));
    var startExpansion = 0.0;
    var endExpansion = 0.0;
    if (direction == DIRECTION_REVERSE) {
        startExpansion = outsideHeadOffset;
    } else if (direction == DIRECTION_FORWARD) {
        endExpansion = outsideHeadOffset;
    } else {
        startExpansion = outsideHeadOffset;
        endExpansion = outsideHeadOffset;
    }
    let geometryStart = -lengthInPixels * 0.5 - startExpansion;
    let geometryEnd = lengthInPixels * 0.5 + endExpansion;
    let geometryHalfLength = (geometryEnd - geometryStart) * 0.5;
    let geometryCenter = (geometryStart + geometryEnd) * 0.5;
    let quadHalfLength = geometryHalfLength + padding;
    let centre = (a + b) * 0.5;
    let axisPosition = geometryCenter + (local.x - 0.5) * (quadHalfLength * 2.0);
    let normalPosition = (local.y - 0.5) * (max(headHalfWidth, abs(stemHalfWidth)) * 2.0 + padding * 2.0);
    let position = centre + axis * axisPosition + normal * normalPosition;
    let clip = localPixelToClip(position);
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.local = vec2<f32>(axisPosition - geometryCenter, normalPosition);
    out.halfLength = geometryHalfLength;
    out.headHalfWidth = headHalfWidth;
    out.stemHalfWidth = stemHalfWidth;
    out.headSlope = headSlope;
    out.notchSlope = notchSlope;
    let fill = getScaled_fill(i);
    let stroke = getScaled_stroke(i);
    out.fill = vec4<f32>(fill.rgb, fill.a * getScaled_fillOpacity(i));
    out.stroke = vec4<f32>(stroke.rgb, stroke.a * getScaled_strokeOpacity(i));
    out.strokeExtents = vec2<f32>(strokeWidth - outset, outset);
    out.direction = direction;
    out.headSpacing = select(-1.0, params.uHeadSpacing * arrowSize, headRepeat);
    out.headStrokeWidth = headStrokeWidth;
    out.opacity = getScaled_opacity(i);
    out.pickId = 0u;
#if defined(uniqueId_DEFINED)
    out.pickId = getScaled_uniqueId(i) + 1u;
#endif
    return out;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shade(in) * select(in.opacity, 1.0, pickingEnabled);
}
`,Ao=class extends pi{get propertySlotDefinitions(){return{headAngle:{uniform:`uHeadSlope`,default:45,encode:To},headNotchAngle:{uniform:`uHeadNotchSlope`,default:90,encode:To},minSize:{uniform:`uMinSize`,default:1},headWidth:{uniform:`uHeadWidth`,default:3},startNotch:{uniform:`uStartNotch`,default:!1,encode:e=>+!!e},minStemLength:{uniform:`uMinStemLength`,default:0},headSpacing:{uniform:`uHeadSpacing`,default:null,encode:e=>e??-1},stem:{uniform:`uStem`,default:!0,encode:e=>e===!1?0:1},headShape:{uniform:`uHeadShape`,default:`triangle`,encode:Eo},headPlacement:{uniform:`uHeadPlacement`,default:`inside`,encode:Do}}}_initializeExtraUniforms(){mo(this,this.propertySlotDefinitions)}get channelSpecs(){return Oo}get shaderBody(){return ko}get primitiveTopology(){return`triangle-list`}getExtraUniformLayout(){return[{name:`uHeadSlope`,type:`f32`,components:1},{name:`uHeadNotchSlope`,type:`f32`,components:1},{name:`uMinSize`,type:`f32`,components:1},{name:`uHeadWidth`,type:`f32`,components:1},{name:`uStartNotch`,type:`u32`,components:1},{name:`uMinStemLength`,type:`f32`,components:1},{name:`uHeadSpacing`,type:`f32`,components:1},{name:`uStem`,type:`u32`,components:1},{name:`uHeadShape`,type:`u32`,components:1},{name:`uHeadPlacement`,type:`u32`,components:1}]}},jo=Object.freeze({forward:0,reverse:1,both:2}),Mo=Object.freeze({type:`arrow`,createProgram(e,t,n){return new Ao(e,t,n)}}),W=Object.freeze({tileSize:128,shapePadding:24,spread:24,gutter:1,tightPacking:!0}),No=256;function Po(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.getGlyph==`function`&&typeof t.getPairAdjustment==`function`&&typeof t.unitsPerEm==`number`}function Fo(e,t,n={}){let r=n.fontSize??12,i=n.lineHeight??1,a=n.letterSpacing??0,o=t.unitsPerEm,s=r/o,c=a/s,l=(t.ascender-t.descender+t.lineGap)*s*i,u=[],d=[],f=[],p=[],m=new Float32Array(e.length),h=new Float32Array(e.length),g=[],_=Array(t.glyphCount),v=(W.tileSize-W.shapePadding*2)/o,y=e.length>1?new Map:void 0,b=!1;for(let n=0;n<e.length;n++){let r=e[n],i=y?.get(r);if(i){b=!0;for(let e=i.start;e<i.end;e++)u.push(u[e]),d.push(n),f.push(f[e]),p.push(p[e]);m[n]=m[i.textIndex],h[n]=h[i.textIndex];continue}let o=u.length,x=r.split(`
`),S=0;for(let e=0;e<x.length;e++){let r=Array.from(x[e],e=>t.getGlyph(e)),i=r.map(()=>({placement:0,advance:0}));for(let e=0;e+1<r.length;e++){let n=t.getPairAdjustment(r[e].glyphId,r[e+1].glyphId);i[e].placement+=n.firstPlacement,i[e].advance+=n.firstAdvance,i[e+1].placement+=n.secondPlacement,i[e+1].advance+=n.secondAdvance}let o=0;for(let t=0;t<r.length;t++){let a=r[t],m=i[t];if(a.path!==null&&a.bounds!==null){let t=_[a.glyphId];if(t===void 0){let e=a.bounds.xMax-a.bounds.xMin,n=a.bounds.yMax-a.bounds.yMin,r=Math.max(1,Math.ceil(e*v+W.shapePadding*2)),i=Math.max(1,Math.ceil(n*v+W.shapePadding*2));t=g.length,g.push({glyphId:a.glyphId,path:a.path,bounds:a.bounds,tileWidth:r,tileHeight:i}),_[a.glyphId]=t}let r=g[t],i=(a.bounds.xMin+a.bounds.xMax)*.5-r.tileWidth/v*.5;u.push(t),d.push(n),f.push((o+m.placement+i)*s),p.push(-e*l)}o+=a.advanceWidth+m.advance+c}let m=r.length>0?o*s-a:0;S=Math.max(S,m)}m[n]=S,h[n]=Math.max(1,x.length)*l,y&&y.size<No&&(y.set(r,{start:o,end:u.length,textIndex:n}),!b&&y.size===No&&(y=void 0))}return{glyphIds:Uint32Array.from(u),stringIndex:Uint32Array.from(d),xOffset:Float32Array.from(f),yOffset:Float32Array.from(p),textWidth:m,textHeight:h,fontSize:r,lineAdvance:l,ascent:t.ascender*s,descent:-t.descender*s,outlineGlyphs:g}}var Io=class{#e;#t;#n;#r;#i=!1;#a=new Set;constructor(e,t){if(this.#t=e,this.#e=t.format??`rgba16float`,this.#n=t.label??`MSDF atlas`,this.#r=t.growthFactor??2,!(this.#r>1)||!Number.isFinite(this.#r))throw Error(`MSDF atlas growth factor must be greater than one.`);this.#o(t.width,t.height),this.width=t.width,this.height=t.height,this.version=1,this.texture=this.#s(this.width,this.height)}#o(e,t){let n=this.#t.limits.maxTextureDimension2D;if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0||e>n||t>n)throw Error(`Invalid MSDF atlas texture dimensions.`)}#s(e,t){return this.#t.createTexture({label:this.#n,size:[e,t],format:this.#e,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST})}#c(e){return this.#t.queue.onSubmittedWorkDone().then(()=>e.destroy(),()=>e.destroy())}subscribe(e){if(this.#i)throw Error(`MSDF atlas texture has been destroyed.`);return this.#a.add(e),()=>this.#a.delete(e)}grow(e,t){if(this.#i)throw Error(`MSDF atlas texture has been destroyed.`);if(this.#o(Math.max(this.width,e),Math.max(this.height,t)),e<=this.width&&t<=this.height)return!1;let n=this.width,r=this.height;for(;n<e;)n=Math.min(this.#t.limits.maxTextureDimension2D,Math.ceil(n*this.#r));for(;r<t;)r=Math.min(this.#t.limits.maxTextureDimension2D,Math.ceil(r*this.#r));this.#o(n,r);let i=this.texture,a=this.#s(n,r),o=this.#t.createCommandEncoder({label:P(this.#n,`growth copy`)});o.copyTextureToTexture({texture:i},{texture:a},[this.width,this.height]),this.#t.queue.submit([o.finish()]),this.texture=a,this.width=n,this.height=r,this.version++,this.#c(i);for(let e of this.#a)e(this);return!0}destroy(){this.#i||(this.#i=!0,this.#a.clear(),this.texture.destroy())}},Lo=512,Ro=128,zo=32,Bo=class{#e;#t;#n;#r;#i=new Map;#a=0;#o=0;#s=0;#c=!1;constructor(e,t){this.#e=e.device,this.#t=t,this.#n=Oa(e),this.#r=new Io(this.#e,{width:Lo,height:Ro,label:`outline font atlas`,growthFactor:1.5}),this.sampler=this.#e.createSampler({label:`outline font atlas sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,magFilter:`linear`,minFilter:`linear`})}get texture(){return this.#r.texture}get width(){return this.#r.width}get height(){return this.#r.height}get version(){return this.#r.version}get entryCount(){return this.#i.size}subscribe(e){return this.#r.subscribe(()=>e(this))}ensure(e){if(this.#c)throw Error(`Outline font atlas has been destroyed.`);let t=new Set,n=e.filter(e=>this.#i.has(e.path)||t.has(e.path)?!1:(t.add(e.path),!0));for(let e=0;e<n.length;e+=zo)this.#l(n.slice(e,e+zo));return e.map(e=>this.#i.get(e.path))}#l(e){let t=e.map(e=>e.path),n=this.#n.createAtlas(t,{...W,normalizationSpan:this.#t.unitsPerEm},`outline glyph batch`);n.completion.catch(()=>{});let r=this.#u(n.jobs),i=this.#e.createCommandEncoder({label:P(`outline font atlas`,`batch copy`)});for(let e=0;e<t.length;e++){let a=n.jobs[e],o=r[e];i.copyTextureToTexture({texture:n.texture,origin:[a.slotX,a.slotY,0]},{texture:this.texture,origin:[o.x,o.y,0]},[a.slotWidth,a.slotHeight,1]),this.#i.set(t[e],{x:o.x+a.gutter+.5,y:o.y+a.gutter+.5,width:a.tileWidth-1,height:a.tileHeight-1})}this.#e.queue.submit([i.finish()]),this.#e.queue.onSubmittedWorkDone().then(()=>n.destroy(),()=>n.destroy())}#u(e){let t=this.width;for(let n of e)for(;t<n.slotWidth;)t*=2;let n=this.#a,r=this.#o,i=this.#s,a=e.map(e=>{n>0&&n+e.slotWidth>t&&(n=0,r+=i,i=0);let a={x:n,y:r};return n+=e.slotWidth,i=Math.max(i,e.slotHeight),a}),o=r+i;return this.#r.grow(t,o),this.#a=n,this.#o=r,this.#s=i,a}destroy(){this.#c||(this.#c=!0,this.#i.clear(),this.#r.destroy())}},Vo=new WeakMap;function Ho(e,t){let n=Vo.get(e);n||(n=new WeakMap,Vo.set(e,n));let r=n.get(t);return r||(r=e._ownResource(new Bo(e,t)),n.set(t,r)),r}var Uo=`
const BASELINE_ALPHABETIC: u32 = 0u;
const BASELINE_MIDDLE: u32 = 1u;
const BASELINE_TOP: u32 = 2u;
const BASELINE_BOTTOM: u32 = 3u;

fn baselineOffset(
    baseline: u32,
    sdfPadding: f32,
    capHeight: f32,
    descent: f32
) -> f32 {
    var offset = -sdfPadding;
    if (baseline == BASELINE_TOP) {
        offset = offset + capHeight;
    } else if (baseline == BASELINE_MIDDLE) {
        offset = offset + capHeight * 0.5;
    } else if (baseline == BASELINE_BOTTOM) {
        offset = offset - descent;
    }
    return offset;
}

// Font y offsets and line offsets use a baseline-origin, y-up coordinate
// system. Convert them to top-origin pixel coordinates while positioning the
// atlas quad from top (vertexY = 0) to bottom (vertexY = 1).
fn glyphVertexY(
    vertexY: f32,
    lineYOffset: f32,
    glyphHeight: f32,
    glyphYOffset: f32,
    sizeScale: f32,
    sizeRatio: f32,
    baseline: u32,
    sdfPadding: f32,
    capHeight: f32,
    descent: f32
) -> f32 {
    let baselineY = baselineOffset(
        baseline,
        sdfPadding,
        capHeight,
        descent
    );
    return -lineYOffset * sizeRatio +
        (glyphYOffset + baselineY + vertexY * glyphHeight) * sizeScale;
}
`;function Wo(e,t,n){if(!e)return n(t);if(e.data!==void 0||`dynamic`in e&&e.dynamic||n(e.value??(`default`in e?e.default:void 0)??t))return!0;let r=`conditions`in e?e.conditions:[];for(let e of r??[])if(e.value!==void 0){if(n(e.value))return!0}else if(Wo(e.channel,t,n))return!0;return!1}function Go(e){return typeof e!=`number`||e>0}function Ko(e){return typeof e==`number`||e.length<4||e[3]>0}function qo(e){let t=Wo(e?.strokeWidth,0,Go)&&Wo(e?.strokeOpacity,1,Go)&&Wo(e?.stroke,[0,0,0,1],Ko),n=Wo(e?.shadowOpacity,0,Go)&&Wo(e?.shadowColor,[0,0,0,1],Ko);return t*1+n*2}function Jo(e){let t=qo(e),n=!!(t&1),r=!!(t&2);return{shadow:r,outline:n,enabled:r||n}}function Yo(e){let t=new Uint32Array(e.textWidth.length+1);for(let n of e.stringIndex)t[n+1]++;for(let e=1;e<t.length;e++)t[e]+=t[e-1];return t}function Xo(e,t){let n=Yo(e),r=1+ +t.shadow+ +t.outline,i=new Uint32Array(e.glyphIds.length*r*2),a=new Uint32Array(e.textWidth.length+1),o=0,s=(e,t,n)=>{for(let r=e;r<t;r++){let e=o*2;i[e]=r,i[e+1]=n,o++}};for(let r=0;r<e.textWidth.length;r++){let e=n[r],i=n[r+1];t.shadow&&s(e,i,0),t.outline&&s(e,i,1),s(e,i,2),a[r+1]=o}return{data:i,offsets:a}}var Zo={...Mn,uniqueId:{type:`u32`,components:1,optional:!0},x:{components:1,scale:V(),default:.5},x2:{components:1,scale:V(),optional:!0},y:{components:1,scale:V(),default:.5},y2:{components:1,scale:V(),optional:!0},xOffset:{type:`f32`,components:1,default:0},x2Offset:{type:`f32`,components:1,default:0},yOffset:{type:`f32`,components:1,default:0},y2Offset:{type:`f32`,components:1,default:0},text:{type:`u32`,components:1,default:0},size:{type:`f32`,components:1,default:12},angle:{type:`f32`,components:1,default:0},dx:{type:`f32`,components:1,default:0},dy:{type:`f32`,components:1,default:0},align:{type:`u32`,components:1,default:1},baseline:{type:`u32`,components:1,default:1},fill:{type:`f32`,components:4,default:[0,0,0,1]},stroke:{type:`f32`,components:4,default:[0,0,0,1]},opacity:{type:`f32`,components:1,default:1},fillOpacity:{type:`f32`,components:1,default:1},strokeOpacity:{type:`f32`,components:1,default:1},strokeWidth:{type:`f32`,components:1,default:0},shadowColor:{type:`f32`,components:4,optional:!0},shadowOpacity:{type:`f32`,components:1,optional:!0},shadowOffsetX:{type:`f32`,components:1,optional:!0},shadowOffsetY:{type:`f32`,components:1,optional:!0},shadowBlur:{type:`f32`,components:1,optional:!0}};function Qo(e){return`
${Nn}
struct GlyphInstance {
    stringIndex: u32,
    glyphId: u32,
    xOffset: f32,
    yOffset: f32,
};

struct RenderItem {
    glyphIndex: u32,
    layer: u32,
};

struct StringMetrics {
    width: f32,
    height: f32,
};

struct GlyphMetrics {
    texRect: vec4<f32>,
    metrics: vec4<f32>,
};

const ALIGN_LEFT: u32 = 0u;
const ALIGN_CENTER: u32 = 1u;
const ALIGN_RIGHT: u32 = 2u;

const ALIGN_AXIS_LEFT: i32 = -1;
const ALIGN_AXIS_CENTER: i32 = 0;
const ALIGN_AXIS_RIGHT: i32 = 1;

const TEXT_LAYER_SHADOW: u32 = 0u;
const TEXT_LAYER_OUTLINE: u32 = 1u;
const TEXT_LAYER_FILL: u32 = 2u;

${Uo}

struct VSOut {
#if defined(PLACEMENT_ENABLED)
    @location(15) @interpolate(flat) placementClip: vec4<f32>,
#endif
    @builtin(position) pos: vec4<f32>,
    @location(0) uv: vec2<f32>,
    @location(1) color: vec4<f32>,
    @location(2) opacity: f32,
    @location(3) @interpolate(flat) slope: f32,
    @location(4) @interpolate(flat) gamma: f32,
    @location(5) @interpolate(flat) pickId: u32,
    @location(6) edgeFadeOpacity: f32,
    @location(7) stroke: vec4<f32>,
    @location(8) strokeOpacity: f32,
    @location(9) halfStrokeWidth: f32,
    @location(10) @interpolate(flat) devicePixelsPerAtlas: f32,
    @location(11) tilePosition: vec2<f32>,
    @location(12) @interpolate(flat) shapeBounds: vec4<f32>,
    @location(13) @interpolate(flat) stemDarkening: f32,
    @location(14) @interpolate(flat) layer: u32,
};

fn culledText() -> VSOut {
    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = vec4<f32>(-1e9);
#endif
    out.pos = vec4<f32>(0.0);
    out.uv = vec2<f32>(0.0);
    out.color = vec4<f32>(0.0);
    out.opacity = 0.0;
    out.slope = 0.0;
    out.gamma = 1.0;
    out.pickId = 0u;
    out.edgeFadeOpacity = 0.0;
    out.stroke = vec4<f32>(0.0);
    out.strokeOpacity = 0.0;
    out.halfStrokeWidth = 0.0;
    out.devicePixelsPerAtlas = 0.0;
    out.tilePosition = vec2<f32>(0.0);
    out.shapeBounds = vec4<f32>(0.0);
    out.stemDarkening = 0.0;
    out.layer = TEXT_LAYER_FILL;
    return out;
}

fn minValue(v: vec4<f32>) -> f32 {
    return min(min(v.x, v.y), min(v.z, v.w));
}

fn maxValue(v: vec4<f32>) -> f32 {
    return max(max(v.x, v.y), max(v.z, v.w));
}

fn alignOffset(align: u32, width: f32) -> f32 {
    if (align == ALIGN_CENTER) {
        return -0.5 * width;
    }
    if (align == ALIGN_RIGHT) {
        return -width;
    }
    return 0.0;
}

// Linear ramp used for squeeze fading (smoothstep is too soft for SDFs).
fn linearstep(edge0: f32, edge1: f32, x: f32) -> f32 {
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

struct RangeResult {
    pos: f32,
    scale: f32,
}

// Range fitting in local pixel space: returns the adjusted anchor and scale.
fn positionInsideRange(
    a: f32,
    b: f32,
    width: f32,
    padding: f32,
    align: i32,
    flush: bool,
    viewportSpan: f32
) -> RangeResult {
    let paddedWidth = width + 2.0 * padding;

    // Text clearly outside the viewport.
    if (a > viewportSpan || b < 0.0) {
        return RangeResult(0.0, 0.0);
    }

    let span = b - a;

    // Extra room for keeping text inside the range.
    let extra = max(0.0, span - paddedWidth);
    var pos = 0.0;

    if (align == ALIGN_AXIS_CENTER) {
        // Centered: slide within the range if flush is enabled.
        var centre = a + b;
        if (flush) {
            let leftOver = max(0.0, paddedWidth - centre);
            centre = centre + min(leftOver, extra);

            let rightOver = max(0.0, paddedWidth + centre - 2.0 * viewportSpan);
            centre = centre - min(rightOver, extra);
        }
        pos = centre / 2.0;
    } else if (align == ALIGN_AXIS_LEFT) {
        // Left aligned.
        var edge = a;
        if (flush) {
            let over = max(0.0, -edge);
            edge = edge + min(over, extra);
        }
        pos = edge + padding;
    } else {
        // Right aligned.
        var edge = b;
        if (flush) {
            let over = max(0.0, edge - viewportSpan);
            edge = edge - min(over, extra);
        }
        pos = edge - padding;
    }

    let scale = clamp((span - padding) / paddedWidth, 0.0, 1.0);
    return RangeResult(pos, scale);
}

// Axis-aligned bounding box size after rotation.
fn calculateRotatedDimensions(size: vec2<f32>, rotationMatrix: mat2x2<f32>) -> vec2<f32> {
    let half = size * 0.5;
    let a = abs(rotationMatrix * vec2<f32>(half.x, half.y));
    let b = abs(rotationMatrix * vec2<f32>(-half.x, half.y));
    let c = abs(rotationMatrix * vec2<f32>(half.x, -half.y));
    let d = abs(rotationMatrix * vec2<f32>(-half.x, -half.y));
    return vec2<f32>(
        max(max(a.x, b.x), max(c.x, d.x)),
        max(max(a.y, b.y), max(c.y, d.y))
    ) * 2.0;
}

fn alignCodeToAxis(align: u32) -> i32 {
    if (align == ALIGN_LEFT) {
        return ALIGN_AXIS_LEFT;
    }
    if (align == ALIGN_RIGHT) {
        return ALIGN_AXIS_RIGHT;
    }
    return ALIGN_AXIS_CENTER;
}

fn baselineCodeToAxis(baseline: u32) -> i32 {
    if (baseline == BASELINE_TOP) {
        return ALIGN_AXIS_LEFT;
    }
    if (baseline == BASELINE_BOTTOM || baseline == BASELINE_ALPHABETIC) {
        return ALIGN_AXIS_RIGHT;
    }
    return ALIGN_AXIS_CENTER;
}

// Align adjustment for ranged text when rotated.
fn fixAlignForAngle(align: vec2<i32>, angleInDegrees: f32) -> vec2<i32> {
    let a = (angleInDegrees + 45.0) % 360.0;
    let x = align.x;
    let y = -align.y;

    if (a < 90.0) {
        return vec2<i32>(x, y);
    } else if (a < 180.0) {
        return vec2<i32>(y, -x);
    } else if (a < 270.0) {
        return vec2<i32>(-x, y);
    }
    return vec2<i32>(-y, x);
}

@vertex
fn vs_main(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> VSOut {
    if (!isInstanceVisible(i) || !isPlacementVisible(i)) {
        return culledText();
    }

    var quad = array<vec2<f32>, 6>(
        vec2<f32>(0.0, 0.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(0.0, 1.0),
        vec2<f32>(1.0, 0.0),
        vec2<f32>(1.0, 1.0)
    );

${e.enabled?`

    let renderItem = renderItems[i];
    let layer = renderItem.layer;
    let glyph = glyphs[renderItem.glyphIndex];`:`
    let layer = TEXT_LAYER_FILL;
    let glyph = glyphs[i];`}
    let textMetrics = stringMetrics[glyph.stringIndex];
    let metrics = glyphMetrics[glyph.glyphId];
    // Atlas entries span texel centers; geometry and UVs use the full tile bounds.
    let tileSize = metrics.texRect.zw + vec2<f32>(1.0);

    // Base font size before range fitting.
    var size = getScaled_size(i);
    var opacity = getScaled_opacity(i);
${e.enabled?`
    var layerColor = getScaled_fill(i);
    layerColor.a *= getScaled_fillOpacity(i);
    var layerOpacityMultiplier = 1.0;
    var layerExtent = 0.0;
    var effectOffset = vec2<f32>(0.0);
${e.outline?`    if (layer == TEXT_LAYER_OUTLINE) {
        layerColor = getScaled_stroke(i);
        layerOpacityMultiplier = getScaled_strokeOpacity(i);
        layerExtent = max(getScaled_strokeWidth(i), 0.0) * 0.5 * globals.dpr;
    }`:``}
${e.shadow?`    if (layer == TEXT_LAYER_SHADOW) {
        layerColor = getScaled_shadowColor(i);
        layerOpacityMultiplier = getScaled_shadowOpacity(i);
        layerExtent = max(getScaled_shadowBlur(i), 0.0) * globals.dpr;
        effectOffset = vec2<f32>(
            getScaled_shadowOffsetX(i),
            getScaled_shadowOffsetY(i)
        );
    }`:``}
    if (pickingEnabled && layer != TEXT_LAYER_FILL) {
        return culledText();
    }
    if (!pickingEnabled && (layerColor.a <= 0.0 || opacity * layerOpacityMultiplier <= 0.0 ||
            (layer == TEXT_LAYER_OUTLINE && layerExtent <= 0.0))) {
        return culledText();
    }`:`
    var layerColor = getScaled_fill(i);
    layerColor.a *= getScaled_fillOpacity(i);
    let layerOpacityMultiplier = 1.0;
    let layerExtent = getScaled_strokeWidth(i) * 0.5 * globals.dpr;
    let effectOffset = vec2<f32>(0.0);`}

    // Rotation is applied both to range fitting and glyph placement.
    let angleDegrees = getScaled_angle(i);
    let angle = angleDegrees * 3.14159265 / 180.0;
    let sinTheta = sin(angle);
    let cosTheta = cos(angle);
    let rot = mat2x2<f32>(cosTheta, sinTheta, -sinTheta, cosTheta);

    // Text dimensions at the layout font size, scaled to the current size.
    let sizeRatioBase = size / params.uLayoutFontSize;
    let textSize = vec2<f32>(textMetrics.width, textMetrics.height) * sizeRatioBase;
    let flushSize = calculateRotatedDimensions(textSize, rot);

    // Resolve alignment axes for ranged fitting.
    var alignAxis = vec2<i32>(
        alignCodeToAxis(u32(getScaled_align(i))),
        baselineCodeToAxis(u32(getScaled_baseline(i)))
    );

#if defined(x2_DEFINED) || defined(y2_DEFINED)
    alignAxis = fixAlignForAngle(alignAxis, angleDegrees);
#endif

    // Anchor and ranged endpoints are in the configuration rectangle's local
    // pixel space. Apply the per-instance placement before fitting so that
    // faceted text uses the actual sample-row range, like the WebGL mark.
    let anchorPosition = vec2<f32>(getScaled_x(i), getScaled_y(i));
    // Core's applyOffset subtracts yOffset because unit y points upward. This
    // shader uses local pixel coordinates, where y points downward, so the
    // equivalent offset is positive here.
    let positionOffset = vec2<f32>(
        getScaled_xOffset(i),
        getScaled_yOffset(i)
    );
    var anchor = clampPlacedPosition(applyPlacementPixel(anchorPosition, i) + positionOffset, i);
    var rangeScale = 1.0;
    var logoSize = vec2<f32>(size);

#if defined(x2_DEFINED)
    let x2 = clampPlacedPosition(applyPlacementPixel(vec2<f32>(getScaled_x2(i), anchorPosition.y), i) + vec2<f32>(getScaled_x2Offset(i), 0.0), i).x;
#if defined(xClampRange_DEFINED)
    if (anchor.x == x2) { return culledText(); }
#endif
    if (params.uLogoLetters != 0u) {
        logoSize.x = abs(x2 - anchor.x);
        anchor.x = (anchor.x + x2) * 0.5;
    } else {
        let xRange = positionInsideRange(
            min(anchor.x, x2),
            max(anchor.x, x2),
            flushSize.x * rangeScale,
            params.uPaddingX,
            alignAxis.x,
            params.uFlushX != 0u,
            params.uViewport.z - params.uViewport.x
        );
        anchor.x = xRange.pos;
        rangeScale = rangeScale * xRange.scale;
    }
#endif

#if defined(y2_DEFINED)
    let y2 = clampPlacedPosition(applyPlacementPixel(vec2<f32>(anchorPosition.x, getScaled_y2(i)), i) + vec2<f32>(0.0, getScaled_y2Offset(i)), i).y;
#if defined(yClampRange_DEFINED)
    if (anchor.y == y2) { return culledText(); }
#endif
    if (params.uLogoLetters != 0u) {
        logoSize.y = abs(y2 - anchor.y);
        anchor.y = (anchor.y + y2) * 0.5;
    } else {
        let yRange = positionInsideRange(
            min(anchor.y, y2),
            max(anchor.y, y2),
            flushSize.y * rangeScale,
            params.uPaddingY,
            alignAxis.y,
            params.uFlushY != 0u,
            params.uViewport.w - params.uViewport.y
        );
        anchor.y = yRange.pos;
        rangeScale = rangeScale * yRange.scale;
    }
#endif

    // Range fitting uses viewport-local pixels. Add the configuration
    // rectangle's origin only for final placement and visible-range culling.
    let localAnchor = anchor;
    anchor = params.uViewport.xy + anchor;

    if (isOutsideVisibleRange(anchor)) {
        return culledText();
    }

    // Optional squeeze: scale down text or drop it if it no longer fits.
    if (rangeScale < 1.0) {
        if (params.uSqueeze != 0u) {
            let scaleFadeExtent = vec2<f32>(3.0, 6.0) / vec2<f32>(size);
            if (rangeScale < scaleFadeExtent.x) {
                return culledText();
            }
            size = size * rangeScale;
            opacity = opacity * linearstep(
                scaleFadeExtent.x,
                scaleFadeExtent.y,
                rangeScale
            );
        } else {
            return culledText();
        }
    }

    // Recompute size-dependent scales after range fitting.
    let sizeScale = size / params.uFontBase;
    let sizeRatio = size / params.uLayoutFontSize;

    let local = quad[v];
    var width = tileSize.x * sizeScale;
    var height = tileSize.y * sizeScale;
    var x = alignOffset(u32(getScaled_align(i)), textMetrics.width * sizeRatio) +
        glyph.xOffset * sizeRatio;
    var y = glyphVertexY(
        local.y,
        glyph.yOffset,
        tileSize.y,
        metrics.metrics.x,
        sizeScale,
        sizeRatio,
        u32(getScaled_baseline(i)),
        0.0,
        params.uCapHeight,
        params.uDescent
    );
    if (params.uLogoLetters != 0u) {
        let logoAtlasScale = tileSize / metrics.metrics.yz;
        width = logoSize.x * logoAtlasScale.x;
        height = logoSize.y * logoAtlasScale.y;
        x = -0.5 * width;
        y = (local.y - 0.5) * height;
    }
    // Core encodes dy as a negative y-up glyph offset. Convert it to the
    // screen-pixel direction before applying the screen-space rotation.
    let localPos = vec2<f32>(
        x + local.x * width + getScaled_dx(i),
        y + getScaled_dy(i)
    );
    let rotated = rot * localPos;
    let localPixel = localAnchor + rotated + effectOffset;
    let pixel = anchor + rotated + effectOffset;

    var edgeFadeOpacity = 1.0;
    if (maxValue(params.uViewportEdgeFadeDistance) > -1e10) {
        let viewportSize = params.uViewport.zw - params.uViewport.xy;
        let localUnit = localPixel / viewportSize;
        edgeFadeOpacity = minValue(
            ((vec4<f32>(1.0, 1.0, 0.0, 0.0) +
                vec4<f32>(-1.0, -1.0, 1.0, 1.0) * localUnit.yxyx) *
                viewportSize.yxyx - params.uViewportEdgeFadeDistance) /
                params.uViewportEdgeFadeWidth
        );
    }

    let clip = localPixelToClip(pixel);

    var out: VSOut;
#if defined(PLACEMENT_ENABLED)
    out.placementClip = placementClipBounds(i);
#endif
    out.pos = vec4<f32>(clip, 0.0, 1.0);
    out.uv = (metrics.texRect.xy - vec2<f32>(0.5) + local * tileSize) *
        params.uAtlasScale;
    out.color = layerColor;
    out.opacity = opacity * layerOpacityMultiplier;
    out.slope = max(1.0, size / params.uSdfNumerator * globals.dpr);
    out.gamma = getGammaForColor(out.color.rgb);
    out.pickId = 0u;
    out.edgeFadeOpacity = edgeFadeOpacity;
    out.stroke = getScaled_stroke(i);
    out.strokeOpacity = getScaled_strokeOpacity(i);
    out.halfStrokeWidth = layerExtent;
    out.devicePixelsPerAtlas = max(
        size * globals.dpr / max(params.uShapePixels, 1.0),
        1.0 / max(params.uSpread, 1.0)
    );
    out.tilePosition = local * tileSize;
    out.shapeBounds = vec4<f32>(
        params.uSpread,
        params.uSpread,
        tileSize.x - params.uSpread,
        tileSize.y - params.uSpread
    );
    out.stemDarkening = freeTypeLikeStemDarkening(size * globals.dpr);
    out.layer = layer;
#if defined(uniqueId_DEFINED)
${e.enabled?`
    if (layer == TEXT_LAYER_FILL) {
        out.pickId = getScaled_uniqueId(i) + 1u;
    }`:`
    out.pickId = getScaled_uniqueId(i) + 1u;`}
#endif
    return out;
}

fn median(r: f32, g: f32, b: f32) -> f32 {
    return max(min(r, g), min(max(r, g), b));
}

fn sampleTrueDistance(uv: vec2<f32>) -> f32 {
    return textureSample(fontAtlas, fontSampler, uv).a;
}

fn freeTypeLikeStemDarkening(deviceFontSize: f32) -> f32 {
    // FreeType's auto-hinter estimates a 0.075 em standard stem when the font
    // provides no better value, then applies a piecewise darkening curve that
    // fades to zero for sufficiently wide stems. We do not analyze hinted stem
    // widths, so use the same fallback estimate and return half of FreeType's
    // width increase as a symmetric signed-distance contour outset.
    let estimatedStemWidth = deviceFontSize * 0.075;
    var widthIncrease: f32;
    if (estimatedStemWidth <= 0.5) {
        widthIncrease = 0.4;
    } else if (estimatedStemWidth < 1.0) {
        widthIncrease = mix(0.4, 0.275, (estimatedStemWidth - 0.5) / 0.5);
    } else if (estimatedStemWidth <= 1.667) {
        widthIncrease = 0.275;
    } else if (estimatedStemWidth < 2.333) {
        widthIncrease = mix(
            0.275,
            0.0,
            (estimatedStemWidth - 1.667) / (2.333 - 1.667)
        );
    } else {
        widthIncrease = 0.0;
    }
    return widthIncrease * 0.5;
}

fn sampleOutlineCoverage(
    uv: vec2<f32>,
    tilePosition: vec2<f32>,
    shapeBounds: vec4<f32>,
    devicePixelsPerAtlas: f32,
    halfStrokeWidth: f32,
    stemDarkening: f32
) -> vec2<f32> {
    let sample = textureSample(fontAtlas, fontSampler, uv).rgb;
    let distance = median(sample.r, sample.g, sample.b) * devicePixelsPerAtlas +
        stemDarkening;
    let aaAtlas = (0.5 + stemDarkening) / devicePixelsPerAtlas + 1.0;
    let fillMin = shapeBounds.xy - vec2<f32>(aaAtlas);
    let fillMax = shapeBounds.zw + vec2<f32>(aaAtlas);
    let strokeAtlas = halfStrokeWidth / devicePixelsPerAtlas;
    let strokeGuard = aaAtlas + 4.0 * strokeAtlas;
    let strokeMin = shapeBounds.xy - vec2<f32>(strokeGuard);
    let strokeMax = shapeBounds.zw + vec2<f32>(strokeGuard);
    let fillInside = all(tilePosition >= fillMin) && all(tilePosition <= fillMax);
    let strokeInside = all(tilePosition >= strokeMin) && all(tilePosition <= strokeMax);
    let fillCoverage = select(
        0.0,
        clamp(distance + 0.5, 0.0, 1.0),
        fillInside
    );
    let outerCoverage = select(
        0.0,
        clamp(distance + halfStrokeWidth + 0.5, 0.0, 1.0),
        strokeInside
    );
    // Use the same guard for both stroke contours so their difference is
    // exactly zero when the requested width is zero.
    return vec2<f32>(
        fillCoverage,
        max(outerCoverage - fillCoverage, 0.0)
    );
}

fn sampleSuperOutline(
    in: VSOut,
    uvDx: vec2<f32>,
    uvDy: vec2<f32>,
    tileDx: vec2<f32>,
    tileDy: vec2<f32>
) -> vec2<f32> {
    return (
        sampleOutlineCoverage(
            in.uv - 0.25 * uvDx - 0.25 * uvDy,
            in.tilePosition - 0.25 * tileDx - 0.25 * tileDy,
            in.shapeBounds,
            in.devicePixelsPerAtlas,
            in.halfStrokeWidth,
            in.stemDarkening
        ) +
        sampleOutlineCoverage(
            in.uv + 0.25 * uvDx - 0.25 * uvDy,
            in.tilePosition + 0.25 * tileDx - 0.25 * tileDy,
            in.shapeBounds,
            in.devicePixelsPerAtlas,
            in.halfStrokeWidth,
            in.stemDarkening
        ) +
        sampleOutlineCoverage(
            in.uv - 0.25 * uvDx + 0.25 * uvDy,
            in.tilePosition - 0.25 * tileDx + 0.25 * tileDy,
            in.shapeBounds,
            in.devicePixelsPerAtlas,
            in.halfStrokeWidth,
            in.stemDarkening
        ) +
        sampleOutlineCoverage(
            in.uv + 0.25 * uvDx + 0.25 * uvDy,
            in.tilePosition + 0.25 * tileDx + 0.25 * tileDy,
            in.shapeBounds,
            in.devicePixelsPerAtlas,
            in.halfStrokeWidth,
            in.stemDarkening
        )
    ) * 0.25;
}

fn shadowCoverageAt(in: VSOut, uv: vec2<f32>) -> f32 {
    // Supersampling must stay inside this glyph as the shared atlas grows.
    let tileSize = in.shapeBounds.zw + vec2<f32>(params.uSpread);
    let uvSize = (tileSize - vec2<f32>(1.0)) * params.uAtlasScale;
    let uvMin = in.uv + (vec2<f32>(0.5) - in.tilePosition) * params.uAtlasScale;
    let glyphUv = clamp(uv, uvMin, uvMin + uvSize);
    let distance = sampleTrueDistance(glyphUv) * in.devicePixelsPerAtlas +
        in.stemDarkening;
    let maxBlur = max(
        (params.uSpread - 1.0) * in.devicePixelsPerAtlas,
        0.0
    );
    let blur = min(in.halfStrokeWidth, maxBlur);
    if (blur <= 0.0) {
        return clamp(distance + 0.5, 0.0, 1.0);
    }
    return smoothstep(-blur, blur, distance);
}

fn sampleSuperShadow(
    in: VSOut,
    uvDx: vec2<f32>,
    uvDy: vec2<f32>
) -> f32 {
    return (
        shadowCoverageAt(in, in.uv - 0.25 * uvDx - 0.25 * uvDy) +
        shadowCoverageAt(in, in.uv + 0.25 * uvDx - 0.25 * uvDy) +
        shadowCoverageAt(in, in.uv - 0.25 * uvDx + 0.25 * uvDy) +
        shadowCoverageAt(in, in.uv + 0.25 * uvDx + 0.25 * uvDy)
    ) * 0.25;
}

fn getGammaForColor(rgb: vec3<f32>) -> f32 {
    return mix(
        1.25,
        0.75,
        smoothstep(0.0, 1.0, dot(rgb, vec3<f32>(0.299, 0.587, 0.114)))
    );
}

fn sourceOver(above: vec4<f32>, below: vec4<f32>) -> vec4<f32> {
    return above + below * (1.0 - above.a);
}

fn shadeBase(in: VSOut, edgeFadeOpacity: f32) -> vec4<f32> {
${e.enabled?`
        let uvDx = dpdx(in.uv);
        let uvDy = -dpdy(in.uv);
        let tileDx = dpdx(in.tilePosition);
        let tileDy = -dpdy(in.tilePosition);
        let outlineCoverage = sampleSuperOutline(
            in,
            uvDx,
            uvDy,
            tileDx,
            tileDy
        );
        var coverage = select(
            outlineCoverage.x,
            outlineCoverage.y,
            in.layer == TEXT_LAYER_OUTLINE
        );
${e.shadow?`        let shadowCoverage = sampleSuperShadow(in, uvDx, uvDy);
        coverage = select(
            coverage,
            shadowCoverage,
            in.layer == TEXT_LAYER_SHADOW
        );`:``}
        coverage = pow(coverage, getGammaForColor(in.color.rgb));
        let color = vec4<f32>(in.color.rgb, in.color.a * in.opacity);
        return premultiplyAlpha(color) * coverage * edgeFadeOpacity;`:`
        let uvDx = dpdx(in.uv);
        let uvDy = -dpdy(in.uv);
        let tileDx = dpdx(in.tilePosition);
        let tileDy = -dpdy(in.tilePosition);
        let coverage = sampleSuperOutline(
            in,
            uvDx,
            uvDy,
            tileDx,
            tileDy
        );
        var fillColor = in.color;
        var strokeColor = in.stroke;
        let fillCoverage = pow(
            coverage.x,
            getGammaForColor(fillColor.rgb)
        );
        let strokeCoverage = pow(
            coverage.y,
            getGammaForColor(strokeColor.rgb)
        );
        fillColor.a *= in.opacity;
        strokeColor.a *= in.opacity * in.strokeOpacity;
        fillColor = premultiplyAlpha(fillColor);
        strokeColor = premultiplyAlpha(strokeColor);
        let fillLayer = fillColor * fillCoverage;
        let strokeLayer = strokeColor * strokeCoverage;
        let color = sourceOver(strokeLayer, fillLayer);
        return color * edgeFadeOpacity;`}
}

// Picking intentionally ignores edge fading, like the WebGL renderer.
fn shade(in: VSOut) -> vec4<f32> {
    // Like WebGL, pick glyph quads, including counters and transparent paint.
    if (pickingEnabled) { return vec4<f32>(1.0); }
    return shadeBase(in, 1.0);
}

fn shadeText(in: VSOut) -> vec4<f32> {
    return shadeBase(in, clamp(in.edgeFadeOpacity, 0.0, 1.0));
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
#if defined(PLACEMENT_ENABLED)
    if (!isInsidePlacementClip(in.pos, in.placementClip)) { discard; }
#endif
    return shadeText(in);
}
`}function $o({channels:e={},count:t,font:n,fontSize:r,lineHeight:i,letterSpacing:a}={}){let o={...e},s=o.text;o.text={value:0,type:`u32`,components:1,scale:{type:`identity`}};let c=Jo(e);if(!Po(n))throw Error(`Text marks require a TrueType outline font.`);c.shadow&&(o.shadowColor??={value:[0,0,0,1]},o.shadowOpacity??={value:0},o.shadowOffsetX??={value:0},o.shadowOffsetY??={value:0},o.shadowBlur??={value:0});let l=c.enabled?`glyphs[renderItems[i].glyphIndex].stringIndex`:`glyphs[i].stringIndex`,u=ts(s,t),d=es(u,n,{fontSize:r,lineHeight:i,letterSpacing:a});return{normalized:{channels:o,count:u.length,seriesIndexExpression:l},textLayout:d,effects:c}}function es(e,t,n){return Fo(e,t,{fontSize:typeof n.fontSize==`number`?n.fontSize:12,lineHeight:typeof n.lineHeight==`number`?n.lineHeight:1,letterSpacing:typeof n.letterSpacing==`number`?n.letterSpacing:0})}function ts(e,t){if(e&&`data`in e&&e.data!==void 0){if(Array.isArray(e.data))return e.data;throw Error(`Text channel data must be a string array when no textLayout is provided.`)}if(e&&`value`in e&&e.value!==void 0){if(typeof e.value!=`string`)throw Error(`Text channel value must be a string when no textLayout is provided.`);let n=e.value;return Array.from({length:t??1},()=>n)}return Array.from({length:t??0},()=>``)}function ns(e){return{texture:e.texture,sampler:e.sampler,width:e.width,height:e.height,format:`rgba16float`}}var rs=class extends pi{get usesPickingEnabledInVertex(){return this._markConfig.effects.enabled}get propertySlotDefinitions(){return{viewport:{uniform:`uViewport`,getDefault:()=>[0,0,this.renderer._globals.width,this.renderer._globals.height]},viewportEdgeFadeWidth:{uniform:`uViewportEdgeFadeWidth`,default:[0,0,0,0]},viewportEdgeFadeDistance:{uniform:`uViewportEdgeFadeDistance`,default:[-1/0,-1/0,-1/0,-1/0]},paddingX:{uniform:`uPaddingX`,default:0},paddingY:{uniform:`uPaddingY`,default:0},flushX:{uniform:`uFlushX`,default:!0,encode:e=>+!!e},flushY:{uniform:`uFlushY`,default:!0,encode:e=>+!!e},squeeze:{uniform:`uSqueeze`,default:!0,encode:e=>+!!e},logoLetters:{default:!1,set:e=>{this._setUniformValue(`uLogoLetters`,+!!e),this._setUniformValue(`uSdfNumerator`,this._sdfNumeratorBase*(e?.5:1))}}}}_initializeExtraUniforms(){mo(this,this.propertySlotDefinitions)}constructor(e,t,n){let{normalized:r,textLayout:i,effects:a}=$o(t);super(e,{...t,...r,textLayout:i,effects:a},n);let o;try{o=this._seriesBuffers.inferCount()}catch(e){throw this.destroy(),e}if(o!==null&&o!==r.count)throw this.destroy(),Error(`Text series data count (${o}) does not match text count (${r.count}).`);delete this._markConfig.textLayout}get drawCount(){return this._drawOffsets.length-1}resolveDrawRange(e,t){let n=this._drawOffsets[e];return{firstInstance:n,instanceCount:this._drawOffsets[e+t]-n}}get channelSpecs(){return Zo}get shaderBody(){let e=this._markConfig?.effects;return Qo(e||{enabled:!1,shadow:!1,outline:!1})}getExtraUniformLayout(){return[{name:`uFontBase`,type:`f32`,components:1},{name:`uLayoutFontSize`,type:`f32`,components:1},{name:`uAtlasScale`,type:`f32`,components:2},{name:`uCapHeight`,type:`f32`,components:1},{name:`uDescent`,type:`f32`,components:1},{name:`uSdfNumerator`,type:`f32`,components:1},{name:`uShapePixels`,type:`f32`,components:1},{name:`uSpread`,type:`f32`,components:1},{name:`uPaddingX`,type:`f32`,components:1},{name:`uPaddingY`,type:`f32`,components:1},{name:`uFlushX`,type:`u32`,components:1},{name:`uFlushY`,type:`u32`,components:1},{name:`uSqueeze`,type:`u32`,components:1},{name:`uLogoLetters`,type:`u32`,components:1},{name:`uViewport`,type:`f32`,components:4},{name:`uViewportEdgeFadeWidth`,type:`f32`,components:4},{name:`uViewportEdgeFadeDistance`,type:`f32`,components:4}]}getExtraResourceDefs(){let e=[{name:`glyphs`,role:`extraBuffer`,kind:`buffer`,bufferType:`read-only-storage`,visibility:`vertex`,wgslName:`glyphs`,wgslType:`array<GlyphInstance>`},{name:`stringMetrics`,role:`extraBuffer`,kind:`buffer`,bufferType:`read-only-storage`,visibility:`vertex`,wgslName:`stringMetrics`,wgslType:`array<StringMetrics>`},{name:`glyphMetrics`,role:`extraBuffer`,kind:`buffer`,bufferType:`read-only-storage`,visibility:`vertex`,wgslName:`glyphMetrics`,wgslType:`array<GlyphMetrics>`},{name:`fontAtlas`,role:`extraTexture`,kind:`texture`,sampleType:`float`,dimension:`2d`,visibility:`fragment`,wgslName:`fontAtlas`},{name:`fontAtlas`,role:`extraSampler`,kind:`sampler`,samplerType:`filtering`,visibility:`fragment`,wgslName:`fontSampler`}];return this._markConfig.effects.enabled&&e.push({name:`renderItems`,role:`extraBuffer`,kind:`buffer`,bufferType:`read-only-storage`,visibility:`vertex`,wgslName:`renderItems`,wgslType:`array<RenderItem>`}),e}_initializeExtraResources(){let e=this._markConfig.textLayout;this._initializeOutlineFontResources(e,this._markConfig.font),this._setUniformValue(`uLayoutFontSize`,e.fontSize),this._updateTextLayoutBuffers(e)}_initializeOutlineFontResources(e,t){let n=Ho(this.renderer,t);this._updateOutlineGlyphMetrics(e,t,n);let r=W.tileSize-W.shapePadding*2,i=r/t.unitsPerEm;this._setUniformValue(`uFontBase`,r),this._setUniformValue(`uAtlasScale`,[1/n.width,1/n.height]),this._setUniformValue(`uCapHeight`,t.capHeight*i),this._setUniformValue(`uDescent`,-t.descender*i),this._setUniformValue(`uShapePixels`,r),this._setUniformValue(`uSpread`,W.spread),this._sdfNumeratorBase=r*.35,this._extraTextures.set(`fontAtlas`,ns(n)),this._borrowedExtraTextures.add(`fontAtlas`),this._outlineAtlas=n,this._outlineAtlasUnsubscribe=n.subscribe(e=>{this._setUniformValue(`uAtlasScale`,[1/e.width,1/e.height]),this._extraTextures.set(`fontAtlas`,ns(e)),this._writeUniforms(),this._rebuildBindGroup(),this.renderer._invalidate()})}_updateOutlineGlyphMetrics(e,t,n){let r=n.ensure(e.outlineGlyphs),i=(W.tileSize-W.shapePadding*2)/t.unitsPerEm,a=new Float32Array(e.outlineGlyphs.length*8);for(let t=0;t<e.outlineGlyphs.length;t++){let n=t*8,o=e.outlineGlyphs[t],s=r[t];a[n]=s.x,a[n+1]=s.y,a[n+2]=s.width,a[n+3]=s.height,a[n+4]=-(o.bounds.yMin+o.bounds.yMax)*.5*i-o.tileHeight*.5,a[n+5]=(o.bounds.xMax-o.bounds.xMin)*i,a[n+6]=(o.bounds.yMax-o.bounds.yMin)*i}return this._writeExtraBuffer(`glyphMetrics`,a,32)}_updateTextLayoutBuffers(e){let t=e.glyphIds.length,n=new ArrayBuffer(t*16),r=new Uint32Array(n),i=new Float32Array(n);for(let n=0;n<t;n++){let t=n*4;r[t]=e.stringIndex[n],r[t+1]=e.glyphIds[n],i[t+2]=e.xOffset[n],i[t+3]=e.yOffset?e.yOffset[n]:0}let a=this._writeExtraBuffer(`glyphs`,n,16),o=e.textWidth.length,s=new Float32Array(o*2);for(let t=0;t<o;t++){let n=t*2;s[n]=e.textWidth[t],s[n+1]=e.textHeight[t]}a=this._writeExtraBuffer(`stringMetrics`,s,8)||a;let c=this._markConfig.effects;if(c.enabled){let t=Xo(e,c);a=this._writeExtraBuffer(`renderItems`,t.data,8)||a,this._drawOffsets=t.offsets}else this._drawOffsets=Yo(e);return a}replaceSeries(e,t){let n=e.text,r;if(typeof n==`string`){if(t===void 0)throw Error(`Replacing a scalar text series requires an explicit count.`);r=Array.from({length:t},()=>n)}else if(Array.isArray(n)){if(r=n,t!==void 0&&t!==r.length)throw Error(`Text series count (${r.length}) does not match count (${t}).`)}else throw Error(`Text series replacement requires a string or string[] "text" channel.`);let i=es(r,this._markConfig.font,this._markConfig),a=this._resolveSeries(e),o=this._seriesBuffers.inferCount(a);if(o!==null&&o!==r.length)throw Error(`Text series data count (${o}) does not match text count (${r.length}).`);let s=this._updateTextLayoutBuffers(i);s=this._updateOutlineGlyphMetrics(i,this._markConfig.font,this._outlineAtlas)||s,this.updateSeries(a,r.length,s)}destroy(){this._outlineAtlasUnsubscribe?.(),super.destroy()}},is=new WeakMap;function as(e){if(!Po(e.font))throw TypeError(`Text marks require a TrueType outline font.`);let t=e.font,n=qo(e.channels);if(n===0)return t;let r=is.get(t);return r||(r=[{},{},{},{}],is.set(t,r)),r[n]}var os=Object.freeze({type:`text`,getProgramKey:as,createProgram(e,t,n){return new rs(e,t,n)}}),ss={type:`band`,sharedScaleLayout:`bounds`,input:`u32`,output:`f32`,params:[{prefix:Yt,defaultValue:0,prop:`paddingInner`},{prefix:Xt,defaultValue:0,prop:`paddingOuter`},{prefix:Zt,defaultValue:.5,prop:`align`},{prefix:Qt,defaultValue:.5,prop:`band`}],continuous:!1,vectorOutput:`never`,allowsU32InputOverride:!0,wgsl:`
// TODO: domainExtent should be uint
fn scaleBand(value: u32, domainExtent: vec2<f32>, range: vec2<f32>,
        paddingInner: f32, paddingOuter: f32,
        align: f32, band: f32) -> f32 {

    let reverse = range.y < range.x;
    var start = select(range.x, range.y, reverse);
    let stop = select(range.y, range.x, reverse);
    let rangeSpan = stop - start;

    let n = domainExtent.y - domainExtent.x;

    // Match Vega's band space, including singleton domains with padding.
    let space = n - paddingInner + paddingOuter * 2.0;
    let step = rangeSpan / select(1.0, space, space > 0.0);
    start += (rangeSpan - step * (n - paddingInner)) * align;
    let bandwidth = step * (1.0 - paddingInner);

    var offset = f32(value) - domainExtent.x;
    if (reverse) {
        offset = (n - 1.0) - offset;
    }
    return start + offset * step + bandwidth * band;
}
`,resources:{stopKind:`continuous`,needsDomainMap:!0,needsOrdinalRange:!1},normalizeDomainMap:us,validate:ls,emit:cs};Object.freeze(ss);function cs({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,domainMapName:i,scaleConfig:a,sharedScaleName:o}){let s=Cn(n,r),c=Ht+e,l=Re(a),{geometry:u,placement:d}=ze(e,a,o),f=l?`params.gapTable_${e}, ${u}, `:``;return`${yn(e,`f32`,t)} {
    var mapped = ${s};
    ${i?`
    if (params.${c} >= 0.0) {
        mapped = ${qr(i)}(mapped, params.${Rt}${e}.y);
        if (mapped == HASH_NOT_FOUND) { return bitcast<f32>(mapped | 0x7fc00000u); }
    }`:``}
    return ${l?`scaleBandGaps`:`scaleBand`}(
        mapped,
        ${bn(e,o)},
        ${R(e,o)},
        ${f}${Sn(e,o)},
        params.${Qt}${e}${l?`, ${d}`:``}
    );
}`}function ls({name:e,channel:t,inputComponents:n,needsDomainMap:r}){if(r){if(n!==1)return`Band scale on "${e}" requires scalar inputs when using an ordinal domain.`;if(On(t)&&typeof t.value==`number`&&!Number.isInteger(t.value))return`Band scale on "${e}" requires integer values when using an ordinal domain.`}return null}function us({name:e,domain:t}){let n=$e(e,`band`,t);return n?{domainMap:n,domainUniform:[0,n.length]}:null}var ds=ss;function fs(e={}){return B(ds,e)}var ps=$n;function ms(e={}){return B(ps,e)}var hs={type:`index`,sharedScaleLayout:`packed-index`,input:`u32`,output:`f32`,params:[{prefix:Yt,defaultValue:0,prop:`paddingInner`},{prefix:Xt,defaultValue:0,prop:`paddingOuter`},{prefix:Zt,defaultValue:.5,prop:`align`},{prefix:Qt,defaultValue:.5,prop:`band`}],continuous:!1,vectorOutput:`never`,allowsU32InputOverride:!0,allowsPackedScalarInput:!0,wgsl:`
const lowBits: i32 = 12;
const lowDivisor: f32 = pow(2.0, f32(lowBits));
const lowMask: u32 = u32(lowDivisor - 1.0);

fn scaleBandHp(value: u32, domainExtent: vec3<f32>, range: vec2<f32>,
        paddingInner: f32, paddingOuter: f32, align: f32, band: f32) -> f32 {
    let key = vec2<u32>(value >> u32(lowBits), value & lowMask);
    return scaleBandHpU(key, domainExtent, range, paddingInner, paddingOuter, align, band);
}

/**
 * High precision variant of scaleBand for the index scale where 32bit uints
 * are insufficient to address large indices.
 */
fn scaleBandHpU(value: vec2<u32>, domainExtent: vec3<f32>, range: vec2<f32>,
                paddingInner: f32, paddingOuter: f32,
                align: f32, band: f32) -> f32 {

    let reverse = range.y < range.x;
    var start = select(range.x, range.y, reverse);
    let stop = select(range.y, range.x, reverse);
    let rangeSpan = stop - start;

    let domainStart = domainExtent.xy;
    let n = domainExtent.z;

    // The following computation is identical for every vertex. Could be done on the JS side.
    let step = rangeSpan / max(1.0, n - paddingInner + paddingOuter * 2.0);
    start += (rangeSpan - step * (n - paddingInner)) * align;
    let bandwidth = step * (1.0 - paddingInner);

    // Split into to values with each having a reduced number of significant digits
    // to mitigate the lack of precision in float32 calculations.
    let splitValue = vec2<f32>(f32(value.x) * lowDivisor, f32(value.y));

    // Using max to prevent the shader compiler from wrecking the precision.
    // Otherwise the compiler could optimize the sum of the four terms into
    // some equivalent form that does premature rounding.
    let hi = stableSub(splitValue.x, domainStart.x);
    let lo = stableSub(splitValue.y, domainStart.y);

    if (reverse) {
        let reverseStart = start + (n - 1.0) * step;
        return dot(
            vec4<f32>(reverseStart, -hi, -lo, bandwidth),
            vec4<f32>(1.0, step, step, band)
        );
    } else {
        return dot(
            vec4<f32>(start, hi, lo, bandwidth),
            vec4<f32>(1.0, step, step, band)
        );
    }
}
`,resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},getStopLengths:()=>({domainLength:3,rangeLength:2}),normalizeDomain:_s,emit:gs};Object.freeze(hs);function gs({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,inputComponents:i,scaleConfig:a,sharedScaleName:o}){let s=i===2?n:Cn(n,r),c=i===2?`scaleBandHpU`:`scaleBandHp`,l=xn(e,o);if(Re(a)){let n=i===2?s:`vec2<u32>(${s} >> 12u, ${s} & 4095u)`,r=a.gapPeer?`gapKeyGreater(v, gapPeer_${a.gapPeer}(i, v))`:`${!!a.gapBefore}`,{geometry:c,placement:u}=ze(e,a,o);return`${yn(e,`f32`,t)} {
    let v = ${n};
    return scaleIndexGaps(v, ${l}, ${R(e,o)}, params.gapTable_${e}, ${c},
        ${Sn(e,o)}, params.${Qt}${e}, ${r}, ${u}, 1.0);
}`}return`${yn(e,`f32`,t)} {
    let v = ${s};
    return ${c}(
        v,
        ${l},
        ${R(e,o)},
        ${Sn(e,o)},
        params.${Qt}${e}
    );
}`}function _s({name:e,scale:t,domain:n}){if(!Array.isArray(n)&&!ArrayBuffer.isView(n))throw Error(`Scale on "${e}" expects a domain array.`);let r=n;if(r.length===3)return[r[0],r[1],r[2]];if(r.length===2)return st(r[0],r[1]);throw Error(`Scale domain for "${e}" must have 2 or 3 entries for "${t.type}" scales.`)}var vs=hs;function ys(e={}){return B(vs,e)}var bs={type:`log`,input:`numeric`,output:`f32`,params:[{prefix:Kt,defaultValue:10,prop:`base`}],continuous:!0,vectorOutput:`interpolated`,wgslDeps:[mi],wgsl:`
fn logTransform(value: f32, base: f32) -> f32 {
    return sign(value) * log(abs(value)) / log(base);
}

fn scaleLog(value: f32, domain: vec2<f32>, range: vec2<f32>, base: f32) -> f32 {
    if (value == 0.0 || sign(value) != sign(domain.x)) {
        return bitcast<f32>(bitcast<u32>(value) | 0x7fc00000u);
    }
    // y = m log(x) + b
    // TODO: Perf optimization: precalculate log domain in js.
    return scaleLinear(
        logTransform(value, base),
        vec2<f32>(
            logTransform(domain.x, base),
            logTransform(domain.y, base)
        ),
        range
    );
}
`,resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},emit:xs};Object.freeze(bs);function xs(e){return wn(e,({name:e,valueExpr:t})=>`scaleLog(${t}, ${bn(e)}, ${R(e)}, params.${Kt}${e})`)}var Ss=bs;function Cs(e={}){return B(Ss,e)}var ws={type:`ordinal`,input:`u32`,output:`f32`,params:[],continuous:!1,vectorOutput:`always`,allowsU32InputOverride:!0,resources:{stopKind:null,needsDomainMap:!0,needsOrdinalRange:!0},normalizeDomainMap:Ds,validate:Es,emit:Ts};Object.freeze(ws);function Ts({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,outputComponents:i,outputScalarType:a,domainMapName:o}){let s=i===1?a:`vec${i}<f32>`,c=i===1?a===`u32`?`0u`:a===`i32`?`0`:`0.0`:`vec4<f32>(0.0)`,l=Cn(n,r),u=Ht+e;if(o){let n=i===1&&a===`f32`?`bitcast<f32>(raw | 0x7fc00000u)`:c;return`${yn(e,s,t)} {
    let raw = ${l};
    var idx = raw;
    if (params.${u} >= 0.0) {
        idx = ${qr(o)}(raw, params.${Rt}${e}.y);
        if (idx == HASH_NOT_FOUND) { return ${n}; }
    }
    let count = u32(params.${Bt}${e});
    if (count == 0u) { return ${c}; }
    let slot = idx % count;
    return readRange_${e}(slot);
}`}return`${yn(e,s,t)} {
    let idx = ${l};
    let count = u32(params.${Bt}${e});
    if (count == 0u) { return ${c}; }
    let slot = idx % count;
    return readRange_${e}(slot);
}`}function Es({name:e,channel:t,outputComponents:n,inputComponents:r}){if(n!==1&&n!==4)return`Channel "${e}" uses ${n} components but ordinal scales only support scalars or vec4 outputs.`;let i=t.scale?.range;if(!Array.isArray(i)||i.length===0)return`Ordinal scale on "${e}" requires a non-empty range.`;if(r!==1)return`Ordinal scale on "${e}" requires scalar input values.`;if(On(t)){if(kn(t.value))return`Ordinal scale on "${e}" requires scalar integer values.`;if(typeof t.value==`number`&&!Number.isInteger(t.value))return`Ordinal scale on "${e}" requires integer values.`}return null}function Ds({name:e,domain:t}){let n=$e(e,`ordinal`,t);return n?{domainMap:n}:null}var Os=ws;function ks(e={}){return B(Os,e)}var As={type:`pow`,input:`numeric`,output:`f32`,params:[{prefix:qt,defaultValue:1,prop:`exponent`}],continuous:!0,vectorOutput:`interpolated`,wgslDeps:[mi],wgsl:`
fn scalePow(value: f32, domain: vec2<f32>, range: vec2<f32>, exponent: f32) -> f32 {
    // y = mx^k + b
    // TODO: Perf optimization: precalculate pow domain in js.
    // TODO: Reversed domain, etc
    return scaleLinear(
        pow(abs(value), exponent) * sign(value),
        pow(abs(domain), vec2<f32>(exponent)) * sign(domain),
        range
    );
}
`,resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},emit:js};Object.freeze(As);function js(e){return wn(e,({name:e,valueExpr:t})=>`scalePow(${t}, ${bn(e)}, ${R(e)}, params.${qt}${e})`)}var Ms=As;function Ns(e={}){return B(Ms,e)}var Ps={type:`quantize`,input:`numeric`,output:`same`,params:[],continuous:!1,vectorOutput:`always`,resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},getStopLengths:Ls,validate:Is,emit:Fs};Object.freeze(Ps);function Fs({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,outputComponents:i,outputScalarType:a,rangeLength:o}){if(o<1)throw Error(`Quantize scale on "${e}" must define at least one range entry.`);let s=i===1?a:`vec${i}<f32>`,c=[];return r!==`f32`&&c.push(fn(r)),c.push(vn({name:e,rangeLength:o,outputComponents:i,outputScalarType:a})),dn({name:e,functionName:t,rawValueExpr:n,steps:c,returnType:s})}function Is({name:e,channel:t,outputComponents:n,inputComponents:r}){if(n!==1&&n!==4)return`Channel "${e}" uses ${n} components but quantize scales only support scalars or vec4 outputs.`;if(r!==1)return`Quantize scale on "${e}" requires scalar input values.`;let i=t.scale?.domain;if(Array.isArray(i)&&i.length!==2)return`Quantize scale on "${e}" requires a domain with exactly two entries.`;let a=t.scale?.range;return a!==void 0&&!Array.isArray(a)?`Quantize scale on "${e}" requires an explicit array range.`:Array.isArray(a)&&a.length<1?`Quantize scale on "${e}" requires at least one range entry.`:null}function Ls({scale:e}){let t=Array.isArray(e.range)?e.range:[0,1];if(t.length<1)throw Error(`Quantize scale on "${e.type}" requires at least one range entry.`);return{domainLength:2,rangeLength:t.length}}var Rs=Ps;function zs(e={}){return B(Rs,e)}var Bs={type:`sqrt`,input:`numeric`,output:`f32`,params:[{prefix:qt,defaultValue:.5,prop:`exponent`}],continuous:!0,vectorOutput:`interpolated`,wgslDeps:[As],resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},emit:Vs};Object.freeze(Bs);function Vs(e){return wn(e,({name:e,valueExpr:t})=>`scalePow(${t}, ${bn(e)}, ${R(e)}, params.${qt}${e})`)}var Hs=Bs;function Us(e={}){return B(Hs,e)}var Ws={type:`symlog`,input:`numeric`,output:`f32`,params:[{prefix:Jt,defaultValue:1,prop:`constant`}],continuous:!0,vectorOutput:`interpolated`,wgslDeps:[mi],wgsl:`
fn log1pPositive(value: f32) -> f32 {
    // Avoid cancellation in log(1 + x) near zero. The first three Taylor terms
    // are more accurate than the rounded sum in this range.
    if (value < 0.01) {
        return value * (1.0 + value * (-0.5 + value / 3.0));
    }
    return log(value + 1.0);
}

fn symlog(value: f32, constant: f32) -> f32 {
    return sign(value) * log1pPositive(abs(value / constant));
}

fn scaleSymlog(value: f32, domain: vec2<f32>, range: vec2<f32>, constant: f32) -> f32 {
    return scaleLinear(
        symlog(value, constant),
        vec2<f32>(symlog(domain.x, constant), symlog(domain.y, constant)),
        range
    );
}
`,resources:{stopKind:`continuous`,needsDomainMap:!1,needsOrdinalRange:!1},emit:Gs};Object.freeze(Ws);function Gs(e){return wn(e,({name:e,valueExpr:t})=>`scaleSymlog(${t}, ${bn(e)}, ${R(e)}, params.${Jt}${e})`)}var Ks=Ws;function qs(e={}){return B(Ks,e)}var Js={type:`threshold`,input:`numeric`,output:`same`,params:[],continuous:!1,vectorOutput:`always`,allowsF32InputOverride:!0,resources:{stopKind:`threshold`,needsDomainMap:!1,needsOrdinalRange:!1},validate:Xs,emit:Ys};Object.freeze(Js);function Ys({name:e,functionName:t,rawValueExpr:n,inputScalarType:r,outputComponents:i,outputScalarType:a,domainLength:o,rangeLength:s}){if(o<1||s!==o+1)throw Error(`Threshold scale on "${e}" requires domain length N and range length N+1.`);let c=i===1?a:`vec${i}<f32>`,l=[];return r!==`f32`&&l.push(fn(r)),l.push(_n({name:e,domainLength:o,outputComponents:i,outputScalarType:a})),dn({name:e,functionName:t,rawValueExpr:n,steps:l,returnType:c})}function Xs({name:e,channel:t,outputComponents:n,inputComponents:r}){if(n!==1&&n!==4)return`Channel "${e}" uses ${n} components but threshold scales only support scalars or vec4 outputs.`;let i=t.scale?.domain,a=t.scale?.range;return!Array.isArray(i)||i.length===0?`Threshold scale on "${e}" requires a non-empty domain.`:!Array.isArray(a)||a.length<2?`Threshold scale on "${e}" requires at least two range entries.`:a.length===i.length+1?r===1?null:`Threshold scale on "${e}" requires scalar input values.`:`Threshold scale on "${e}" requires range length of ${i.length+1}, got ${a.length}.`}var Zs=Js;function Qs(e={}){return B(Zs,e)}var $s=2**-126;function ec(e){return e!==0&&Math.abs(e)<$s}var tc=new WeakMap;function nc(e){let t=tc.get(e);if(t!==void 0)return t;let n=e[0]>e.at(-1);t=n?-1:1;let r=e[0];for(let i of e){if(!Number.isFinite(i)||ec(i)||(n?i>r:i<r)){t=0;break}r=i}return tc.set(e,t),t}function rc(e,t,n){let r=nc(e),i=Math.fround(t);if(!r||Number.isNaN(i)||ec(i))return!1;let a=r===-1,o=0,s=e.length;for(;o<s;){let t=o+Math.floor((s-o)/2);e[t]>=i===a?o=t+1:s=t}return n[0]=a?0:o,n[1]=a?o:e.length,!0}var ic=new WeakMap,ac=new WeakMap,oc=new WeakMap;function sc(e){return oc.has(e)}function cc(e){return oc.get(e)}function lc(e,t){return ic.get(e)?.get(t)}function uc(e,t,n,r=!1){let i=ic.get(e);i||(i=new Map,ic.set(e,i));for(let[e,a]of i)if(a.param===t&&a.input===n)return a.membership||=r,e;let a=i.size,o;do o=`__categorySelection`+a++;while(e.unitView.paramRuntime.findConfiguredParam(o)||i.has(o));return i.set(o,{param:t,input:n,membership:r}),o}var dc=[`circle`,`square`,`cross`,`diamond`,`triangle-up`,`triangle-right`,`triangle-down`,`triangle-left`,`tick-up`,`tick-right`,`tick-down`,`tick-left`,`x`,`+`],fc=new Map([[`left`,0],[`center`,1],[`right`,2]]),pc=new Map([[`alphabetic`,0],[`baseline`,0],[`middle`,1],[`top`,2],[`bottom`,3]]),mc=new Map([[`inside`,0],[`center`,1],[`outside`,2]]),hc=new Map([[`butt`,0],[`square`,1],[`round`,2]]),gc=new Map(Object.entries(jo)),_c=new Map([`none`,`diagonal`,`antiDiagonal`,`cross`,`vertical`,`horizontal`,`grid`,`dots`,`rings`,`ringsLarge`].map((e,t)=>[e,t])),vc=[`viewportEdgeFadeWidthTop`,`viewportEdgeFadeWidthRight`,`viewportEdgeFadeWidthBottom`,`viewportEdgeFadeWidthLeft`],yc=[`viewportEdgeFadeDistanceTop`,`viewportEdgeFadeDistanceRight`,`viewportEdgeFadeDistanceBottom`,`viewportEdgeFadeDistanceLeft`],bc=new WeakMap;function xc(e,t,n,r){if(e.initializeRenderingRevisions([]),n.length==0)return;let i=e.getType(),a,o;if(e instanceof O)return{definition:ao,config:Mc(e,n,t,r),properties:{}};if(i==`rect`)a=Ya,o=Ac(e,n,t);else if(i==`point`)a=Ua,o=Pc(e,n,t);else if(i==`rule`||i==`tick`)a=po,o=Lc(e,n,t);else if(i==`text`)a=os,o=Rc(e,n,t);else if(i==`link`)a=So,o=zc(e,n,t);else if(i==`arrow`)a=Mo,o=Bc(e,n,t);else throw Q(e,`Mark type "${i}" is not supported.`);wc(o,r,e,t);let s=e.getOrder?.();s&&(o.order={when:Oc(e,s.predicate.selection),matching:s.passes[0]===`matching`?`first`:`last`});let c=new Map(Array.from(e.nonvisualInputs,e=>[e,e]));for(let{input:t,membership:n}of ic.get(e)?.values()??[]){if(!n)continue;let r=Dc(e,t);r&&c.set(r,t)}for(let[t,r]of c){let i=fl(e,r),a=v(i),{scale:s,categoryIndexer:c}=i;o.inputs??={},c?o.inputs[t]={data:_l(e,t,n,a,c,c),type:`u32`}:o.inputs[t]=s?{data:xl(e,r,n,a,s).values,type:`u32`}:{data:ml(e,r,n,a),type:`f32`}}let l=o.retainedProperties??{},u=o.pointVisibility;return delete o.retainedProperties,delete o.pointVisibility,{definition:a,config:o,properties:l,...u&&{pointVisibility:u}}}function Sc(e){return e.getRenderingRevision(`configuration`)}function Cc(e){return e.getRenderingRevision(`resources`)}function wc(e,t,n,r){t&&(e.placementIndex=t);for(let t of[`x`,`y`])if(y(n,t)){let n=t===`x`?r.width:r.height;e.channels[t+`ClampRange`]={value:[0,n],dynamic:!0}}}function Tc(e,t,n,r=!1){let i=fl(e,t),a=i.branches,o=a.at(-1);if(!o)throw Q(e,`Channel "${t}" has no fallback branch.`);let s=t=>{let r=Ec(e,i,t),a=n(r,t);return r.scale&&!m(r.channelDef)&&oc.set(a,r.scale.type===`null`?void 0:r.resolution),a},c=s(o);return a.length==1||(c.conditions=a.slice(0,-1).map(t=>{let n=s(t);return{when:Oc(e,t.predicate.selection,r),channel:n}})),c}function Ec(e,t,n){let r=n.accessor,i=r.scaleChannel?e.unitView.getScaleResolution(r.scaleChannel):void 0,a=r.scaleChannel?i?.getScale():t.scale;if(r.scaleChannel&&!a)throw Q(e,`Missing scale for conditional channel "${r.channel}".`);return Object.assign(e=>r(e),{constant:r.constant??t.constant,branches:[n],scale:a,resolution:i,channelDef:r.channelDef??t.channelDef})}function Dc(e,t){if(e instanceof O)return;let{branches:n}=fl(e,t);return n.length>1&&n.at(-1).accessor.constant?t+`Category`:void 0}function Oc(e,t,n=!1){if(`all`in t)return{all:t.all.map(t=>Oc(e,t,n))};if(`any`in t)return{any:t.any.map(t=>Oc(e,t,n))};if(`not`in t)return{not:Oc(e,t.not,n)};if(`selectionActive`in t){let{param:n,type:r,components:i}=t.selectionActive;if(r===`categories`){let t=_(e.selectionEncoding,i[0],t=>e.unitView.getScaleResolution(t).getScale()).input;return{selectionActive:{selection:uc(e,n,t),type:`multi`}}}return{selectionActive:r===`interval`?{selection:n,type:r,components:i}:{selection:n,type:r}}}if(t.type===`categories`){let n=t.projections[0].input;return{selection:uc(e,t.param,n,!0),type:`multi`,input:Dc(e,n)??(e.getType()===`text`&&n===`color`?`fill`:n),empty:t.empty}}return t.type===`interval`?{selection:t.param,type:`interval`,projections:t.projections.map(({component:e,input:t,secondaryInput:r,hitTest:i})=>n&&(t===`x`||t===`y`)?{component:e,position:t}:{component:e,input:t,secondaryInput:r,hitTest:i}),empty:t.empty}:{selection:t.param,type:t.type,empty:t.empty}}function kc(e,t,n){return{...ul(e,t),x:G(e,`x`,t,n),x2:G(e,`x2`,t,n),y:G(e,`y`,t,n),y2:G(e,`y2`,t,n),xOffset:K(e,`xOffset`,t),x2Offset:K(e,`x2Offset`,t),yOffset:K(e,`yOffset`,t),y2Offset:K(e,`y2Offset`,t)}}function Ac(e,t,n){return e.initializeRenderingRevisions([`cornerRadius`,`cornerRadiusTopRight`,`cornerRadiusBottomRight`,`cornerRadiusTopLeft`,`cornerRadiusBottomLeft`,`minWidth`,`minHeight`,`minOpacity`,`shadowOffsetX`,`shadowOffsetY`,`shadowBlur`,`shadowOpacity`,`shadowColor`,`hatch`]),{count:t.length,channels:{...kc(e,t,n),fill:Xc(e,`fill`,t),stroke:Xc(e,`stroke`,t),fillOpacity:K(e,`fillOpacity`,t),strokeOpacity:K(e,`strokeOpacity`,t),strokeWidth:K(e,`strokeWidth`,t),cornerRadiusTopRight:Dl(e,`cornerRadiusTopRight`),cornerRadiusBottomRight:Dl(e,`cornerRadiusBottomRight`),cornerRadiusTopLeft:Dl(e,`cornerRadiusTopLeft`),cornerRadiusBottomLeft:Dl(e,`cornerRadiusBottomLeft`),minWidth:X(e,`minWidth`),minHeight:X(e,`minHeight`),minOpacity:X(e,`minOpacity`),shadowOffsetX:X(e,`shadowOffsetX`,0),shadowOffsetY:X(e,`shadowOffsetY`,0),shadowBlur:X(e,`shadowBlur`,0),shadowOpacity:X(e,`shadowOpacity`,0),shadowColor:Al(e,[`shadowColor`],()=>Nl(e,Y(e,`shadowColor`)??`black`)),hatchPattern:Al(e,[`hatch`],()=>Ol(e,`hatch`,_c,`none`),`u32`)}}}var jc=new WeakMap;function Mc(e,t,n,r){let{channel:i,bandAxis:a,type:o}=e.getCellBinding(),s=e.validateRenderingScales()?.getScale(),c=i===`color`?s:void 0,l=o===`quantitative`?void 0:c,u=l&&Sl(e,`color`,l),d=Tc(e,`color`,n=>m(n.channelDef)?Zc(e,`color`,t,n):{input:`color`,scale:c?Qc(e,`color`,c,u?.readDomain):jn},!0),f=e.encoders.opacity&&Tc(e,`opacity`,n=>n.constant?qc(e,`opacity`,t,n):{input:`opacity`,scale:il(e,`opacity`,n.scale)},!0),p=jc.get(e);if(p?.data!==t||p.palette!==l){try{let n={},r=ic.get(e)?.values();for(let{input:i,membership:a}of r??[]){if(!a||i===`color`||Object.hasOwn(n,i))continue;let r=fl(e,i);n[i]=xl(e,i,t,r.branches[0].accessor,r.scale).values}p={data:t,palette:l,packed:Nc(e,t,u?.intern,n)}}catch(t){throw Q(e,t.message,t)}jc.set(e,p)}let{rowEdges:h,indexEndX:g,indexEndY:_}=p.packed,v=e.encoders.x.scale,y=e.encoders.y?.scale,b=a===`x`?void 0:+!!v.props.reverse,x=a===`y`||h?void 0:+!y.props.reverse,S=(r,i)=>G(e,r,t,n,i,!0),C={x:S(`x`,b),...h?{}:{y:S(`y`,x)}},w=Object.fromEntries(Object.entries(C).map(([e,t])=>{let{scale:n,inputComponents:r}=t,i={scale:n,inputComponents:r,bandEnd:e===a&&`band`in n?1-n.band:void 0};return oc.set(i,cc(t)),[e,i]}));h&&(w.y=w.x);let T={...p.packed.tiles,x0:C.x.data,y0:h?h.start:C.y.data,x1:a===`x`?C.x.data:g??S(`x2`,b).data,y1:h?h.end:a===`y`?C.y.data:_??S(`y2`,x).data};(!p.snapshot||Object.entries(T).some(([e,t])=>t!==p.snapshot.tiles[e]))&&(p.snapshot={tiles:T,cells:p.packed.cells});let E=e.triangleDirection;return{data:p.snapshot,projection:E?E===`down`?`triangle-down`:`triangle`:void 0,placementIndex:r,position:w,channels:{fill:d,...f&&{opacity:f}}}}function Nc(e,t,n,r){let{channel:i,direct:a,readTileData:o,bandAxis:s}=e.getCellBinding(),c=[];for(let e of t.blocks){let t=se(e,[`dimensions`]),n=se(e,[`fields`]);for(let r=0,i=ie(e);r<i;r++){let i=re(e,r);c.push(o(t(i),n(i)))}}let l=new Uint32Array(c.length),u=new Uint32Array(c.length),d=new Uint32Array(c.length),f=c.reduce((e,t)=>e+t.values.length,0),p=a||n?new Uint32Array(f):new Float32Array(f),m=n??S,h={[i]:p},g=0;for(let[e,{horizontal:t,vertical:r,values:i}]of c.entries()){if(l[e]=t.count,u[e]=r.count,d[e]=g,i instanceof Uint32Array||!n&&i instanceof Float32Array)p.set(i,g);else for(let e=0;e<i.length;e++)p[g+e]=m(i[e]);g+=i.length}for(let[e,t]of Object.entries(r)){let n=new Uint32Array(f);h[e]=n;for(let[e,r]of d.entries())n.fill(t[e],r,d[e+1]??f)}let _=(t,n)=>{if(!(e.isTriangle||s===t||e.encoders[t].scale.type!==`index`))return at(c.map(r=>{let{origin:i,step:a,count:o}=r[n];return yl(e,t+`2`,i+a*o)}))},v=e.encoders.x.scale.type===`linear`?e=>Float32Array.from(e):at;return{indexEndX:_(`x`,`horizontal`),indexEndY:_(`y`,`vertical`),rowEdges:e.isTriangle&&{start:v(c.map(({vertical:e})=>e.origin)),end:v(c.map(({vertical:e})=>e.origin+e.step*e.count))},cells:h,tiles:{columns:l,rows:u,offsets:d,pickingIds:e.isPickingParticipant()?gl(t,e.encoders.uniqueId.branches[0].accessor,t=>dl(e,`uniqueId`,t)):void 0}}}function Pc(e,t,n){let r=`strokeAlign`in e.properties&&e.properties.strokeAlign!=null,i=r?`strokeAlign`:`inwardStroke`;e.initializeRenderingRevisions([...r?[`strokeAlign`]:[],`fillGradientStrength`,`inwardStroke`,`minPickingSize`]);let a=Ic(e,t),o=Fc(e,t);return{...o.config,count:t.length,channels:{...ul(e,t),x:G(e,`x`,t,n),y:G(e,`y`,t,n),size:K(e,`size`,t),...o.channel,strokeWidth:K(e,`strokeWidth`,t),xOffset:K(e,`xOffset`,t),yOffset:K(e,`yOffset`,t),dx:tl(e,`x`,t),dy:tl(e,`y`,t),fill:Xc(e,`fill`,t),stroke:Xc(e,`stroke`,t),fillOpacity:K(e,`fillOpacity`,t),strokeOpacity:K(e,`strokeOpacity`,t),angle:K(e,`angle`,t),gradientStrength:X(e,`fillGradientStrength`),strokeAlign:Al(e,[i],()=>C(Y(e,i)),`u32`),...r&&{strokeOnlyAlign:Al(e,[`inwardStroke`],()=>C(Y(e,`inwardStroke`)),`u32`)},minPickingSize:X(e,`minPickingSize`,2)},...a}}function Fc(e,t){let n=e.encoders.shape;if(n.constant)return{config:{shape:String(hl(t,n))},channel:{}};let r=Array.from(dc),i=new Set(r),a=e=>{let t=String(e);i.has(t)||(i.add(t),r.push(t))};for(let e of n.branches)if(n.scale&&n.scale.type!==`null`)for(let e of n.scale.range())a(e);else t.visitValues(e.accessor,a);let o=new Map(r.map((e,t)=>[e,t]));return{config:{shapes:r},channel:{shape:Jc(e,`shape`,t,o)}}}function Ic(e,t){let n=e.encoders.semanticScore;if(!n||(pl(e,`semanticScore`,n),n.constant))return{};let r=n.branches[0].accessor,i=ml(e,`semanticScore`,t,r),a=e,o=s(e.encoders),c=u(o),l=(a.hasSemanticSelectionFraction?u(o,!0):c).map(t=>Oc(e,t)),d=Z(()=>a.getSemanticThreshold(),`f32`),p=a.hasSemanticSelectionFraction&&l.length?Z(()=>a.getSemanticThreshold(`selected`),`f32`):void 0,m={compare:`>=`,left:{input:`semanticScoreInput`},right:{slot:`semanticThreshold`}},h=p&&{all:[{...m,right:{slot:`selectedSemanticThreshold`}},{any:l}]},g=l.length?{any:h?[m,h]:[...l,m]}:m;return{inputs:{semanticScoreInput:{data:i,type:`f32`}},scalarSlots:{semanticThreshold:d,...p&&{selectedSemanticThreshold:p}},visibleWhen:g,pointVisibility:{resolveRange:t=>{let n=l.length>0&&c.some(t=>{if(!(`param`in t))return!0;let n=e.unitView.paramRuntime.findValue(t.param);return n==null||f(n)})?p?.value??-1/0:1/0;return n!==-1/0&&rc(i,Math.min(d.value,n),t)},isSparse:()=>a.getSemanticVisibleFraction()<=.5}}}function Lc(e,t,n){e.initializeRenderingRevisions([`strokeAlign`,`minLength`,`strokeCap`,`strokeDashOffset`]);let r=Y(e,`strokeDash`);return{count:t.length,channels:{...kc(e,t,n),size:K(e,`size`,t),fill:Xc(e,`fill`,t),...e.getType()===`rule`?{strokeAlign:Al(e,[`strokeAlign`],()=>mc.get(Y(e,`strokeAlign`))??2,`u32`),fillOpacity:K(e,`fillOpacity`,t),stroke:Xc(e,`stroke`,t),strokeWidth:K(e,`strokeWidth`,t),strokeOpacity:K(e,`strokeOpacity`,t)}:{},opacity:K(e,`opacity`,t),minLength:X(e,`minLength`),strokeCap:Al(e,[`strokeCap`],()=>Ol(e,`strokeCap`,hc),`u32`),strokeDashOffset:X(e,`strokeDashOffset`),strokeDash:{value:0,type:`u32`}},dashPatterns:r==null?null:[r]}}function Rc(e,t,n){let r=[0,0,n.width,n.height],i={viewport:{value:r},...Ml(e,`viewportEdgeFadeWidth`,vc,[0,0,0,0]),...Ml(e,`viewportEdgeFadeDistance`,yc,[-1/0,-1/0,-1/0,-1/0]),...jl(e,{paddingX:e=>e,paddingY:e=>e,flushX:e=>!!e,flushY:e=>!!e,squeeze:e=>!!e,logoLetters:e=>!!e})},a=e.encoders,o=e.unitView.context.textMetrics,s=e.properties,c=o.getPreparedFont(s);if(!c)throw Q(e,`Outline font is not prepared.`);return{count:t.length,channels:{...ul(e,t),x:G(e,`x`,t,n),...e.encoders.x2?{x2:G(e,`x2`,t,n)}:{},y:G(e,`y`,t,n),...e.encoders.y2?{y2:G(e,`y2`,t,n)}:{},text:el(e,t),size:K(e,`size`,t),angle:K(e,`angle`,t),xOffset:K(e,`xOffset`,t),yOffset:K(e,`yOffset`,t),dx:tl(e,`x`,t),dy:tl(e,`y`,t),...a.x2Offset?{x2Offset:K(e,`x2Offset`,t)}:{},...a.y2Offset?{y2Offset:K(e,`y2Offset`,t)}:{},align:{value:Ol(e,`align`,fc),type:`u32`},baseline:{value:Ol(e,`baseline`,pc),type:`u32`},fill:Xc(e,`fill`,t),opacity:K(e,`opacity`,t),fillOpacity:K(e,`fillOpacity`,t)},font:c,viewport:r,viewportEdgeFadeWidth:wl(e,vc,[0,0,0,0]),viewportEdgeFadeDistance:wl(e,yc,[-1/0,-1/0,-1/0,-1/0]),paddingX:J(e,`paddingX`),paddingY:J(e,`paddingY`),flushX:!!Y(e,`flushX`),flushY:!!Y(e,`flushY`),squeeze:!!Y(e,`squeeze`),logoLetters:!!Y(e,`logoLetters`),retainedProperties:i}}function zc(e,t,n){let r=jl(e,{arcFadingDistance:e=>e||[0,0],noFadingOnSecondPass:e=>!!e,arcHeightFactor:e=>e,minArcHeight:e=>e,linkShape:e=>e??`arc`,orient:e=>e??`vertical`,clampApex:e=>!!e,maxChordLength:e=>e,segments:e=>e,minPickingSize:e=>e});return{count:t.length,channels:{...kc(e,t,n),size:K(e,`size`,t),color:Xc(e,`color`,t),opacity:K(e,`opacity`,t)},minPickingSize:J(e,`minPickingSize`,3),linkShape:Y(e,`linkShape`)??`arc`,orient:Y(e,`orient`)??`vertical`,arcFadingDistance:El(e,`arcFadingDistance`),noFadingOnSecondPass:!!Y(e,`noFadingOnSecondPass`),arcHeightFactor:J(e,`arcHeightFactor`,1),flipArc:p(e.unitView)===`down`,minArcHeight:J(e,`minArcHeight`,1.5),clampApex:!!Y(e,`clampApex`),maxChordLength:J(e,`maxChordLength`,5e4),segments:J(e,`segments`,101),retainedProperties:r}}function Bc(e,t,n){let r=jl(e,{headAngle:e=>e,headNotchAngle:e=>e,minSize:e=>e,headWidth:e=>e,startNotch:e=>!!e,minStemLength:e=>e,headSpacing:e=>e,stem:e=>e!==!1,headShape:e=>e??`triangle`,headPlacement:e=>e??`inside`}),i=J(e,`headAngle`,45),a=J(e,`headNotchAngle`,90);return{count:t.length,channels:{...kc(e,t,n),fill:Xc(e,`fill`,t),stroke:Xc(e,`stroke`,t),fillOpacity:K(e,`fillOpacity`,t),strokeOpacity:K(e,`strokeOpacity`,t),strokeWidth:K(e,`strokeWidth`,t),size:K(e,`size`,t),direction:Jc(e,`direction`,t,gc)},headAngle:i,headNotchAngle:a,minSize:J(e,`minSize`,1),headWidth:J(e,`headWidth`,3),startNotch:!!Y(e,`startNotch`),minStemLength:J(e,`minStemLength`,0),headSpacing:Tl(e,`headSpacing`),stem:Y(e,`stem`)!==!1,headShape:Y(e,`headShape`)??`triangle`,headPlacement:Y(e,`headPlacement`)??`inside`,retainedProperties:r}}function G(e,t,n,r,i,a){return Tc(e,t,o=>Vc(e,t,n,r,o,i,a))}function Vc(e,t,n,i,a,o,s){let c=a.branches[0].accessor,l=m(a.channelDef)?void 0:a.scale,u=nl(t,i,l),d=o??a.channelDef.band??(x(a.channelDef)&&l&&r(l.props)?0:.5);if(l?.type==`band`||l?.type==`point`||l?.type==`ordinal`){let{intern:r,indexer:o,readDomain:s,readViewport:u}=Sl(e,t,l),f=a.constant?Z(()=>r(n.readFirst(c)),`u32`):{data:_l(e,t,n,c,r,o),type:`u32`};return Object.assign(f,{scale:l.type==`ordinal`?Uc(l,nl(t,i,void 0),s):Hc(l,nl(t,i,void 0),s,u,d,t)})}if(l?.type==`index`||l?.type==`locus`){let r=o===void 0&&u[0]>u[1]&&(t===`x`||t===`x2`)&&p(e.unitView)?1-d:d,i=s||b(l.domain().map(Number)),f=a.constant?bl(e,t,()=>n.readFirst(c),i):{data:vl(e,t,n,c,i),type:`u32`};return Object.assign(f,{...i?{inputComponents:2}:{},scale:Wc(l,u,r,t,x(a.channelDef))})}let f=a.constant?Z(()=>{let r=Number(n.readFirst(c));if(!Number.isFinite(r))throw Q(e,`Channel "${t}" is not finite.`);return r},`f32`):{data:ml(e,t,n,c),type:`f32`};return Object.assign(f,{scale:rl(e,t,l,u)})}function Hc(e,t,n,r,i,a){let o=e,s=t[1]<t[0],c=()=>e.range().map(e=>t[0]+Number(e)*(t[1]-t[0])),l=q(fs({domain:n(),range:c(),paddingInner:e.type==`point`?1:o.paddingInner(),paddingOuter:o.paddingOuter(),align:s?1-o.align():o.align(),band:s?1-i:i}),n,c);return ol(l,`viewport`,r),Gc(l,e,a)}function Uc(e,t,n){let r=()=>e.range().map(e=>t[0]+Number(e)*(t[1]-t[0]));return q(ks({domain:n(),range:r()}),n,r)}function Wc(e,t,n,r,i){let a=e;return Gc(q(ys({domain:e.domain().map(Number),range:t,paddingInner:a.paddingInner(),paddingOuter:a.paddingOuter(),align:a.align(),band:n}),()=>e.domain().map(Number)),e,r,i)}function Gc(e,t,n,i){let a=t,o=t.type===`band`||t.type===`index`?[`paddingInner`,`paddingOuter`]:[];e.gapEnabled=r(t.props),e.gapEnabled&&(Object.assign(e,{gapAxis:n[0]===`y`?`y`:`x`}),o.push(`gapPositions`,`gapWidth`),`gapDomain`in a&&(Object.assign(e,{gapPeer:i}),o.push(`gapDomain`)));for(let t of o)ol(e,t,()=>a[t]());return e}function K(e,t,n){return Tc(e,t,r=>Kc(r)?{value:Number(n.readFirst(r.branches[0].accessor))}:qc(e,t,n,r))}function Kc(e){let n=e.channelDef;return e.constant&&!e.scale&&(m(n)&&!t(n.value)||h(n)&&!t(n.datum))}function qc(e,t,n,r){if(r.constant)return Z(()=>Number(n.readFirst(r.branches[0].accessor)));let i=r.branches[0].accessor;if(r.scale?.type==`ordinal`||r.scale?.type==`band`||r.scale?.type==`point`){let{values:a,readDomain:o,readViewport:s}=xl(e,t,n,i,r.scale);return{data:a,type:`u32`,scale:r.scale.type==`ordinal`?il(e,t,r.scale,o):Hc(r.scale,[0,1],o,s,r.channelDef.band??.5,t)}}let a={data:ml(e,t,n,i),type:`f32`},o=il(e,t,r.scale);return o?{...a,scale:o}:a}function Jc(e,t,n,r){return Tc(e,t,i=>Yc(e,t,n,r,i))}function Yc(e,t,n,r,i){if(i.constant)return Z(()=>cl(e,t,r,n.readFirst(i.branches[0].accessor)),`u32`);let a=i.branches[0].accessor;if(i.scale?.type==`ordinal`){let{values:o,readDomain:s}=xl(e,t,n,a,i.scale);return{data:o,type:`u32`,scale:q(ks({domain:s(),range:i.scale.range().map(n=>cl(e,t,r,n))}),s,()=>i.scale.range().map(n=>cl(e,t,r,n)))}}return i.scale?.type==`threshold`?{data:ml(e,t,n,a),type:`f32`,scale:q(Qs({domain:i.scale.domain().map(Number),range:ll(e,t,r,i.scale)}),()=>i.scale.domain().map(Number),()=>ll(e,t,r,i.scale))}:{data:_l(e,t,n,a,n=>cl(e,t,r,n)),type:`u32`}}function Xc(e,t,n){return Tc(e,t,r=>Zc(e,t,n,r))}function Zc(e,t,n,r){if(Kc(r))return{value:Nl(e,n.readFirst(r.branches[0].accessor))};if(r.constant)return Z(()=>Nl(e,n.readFirst(r.branches[0].accessor)));let i=r.branches[0].accessor,a=r.scale;if(!a||a.type===`null`)return{data:Cl(e,t,n,i,()=>{try{return gl(n,i,_e)}catch(t){throw Q(e,t.message,t)}}),type:`u32`,scale:jn};if(a.type==`ordinal`){let{values:r,readDomain:o}=xl(e,t,n,i,a);return{data:r,type:`u32`,inputComponents:1,scale:Qc(e,t,a,o)}}return{data:ml(e,t,n,i),type:`f32`,inputComponents:1,scale:Qc(e,t,a)}}function Qc(e,t,n,r){let i=n;if(n.type==`ordinal`)return q(ks({domain:r?.(),range:n.range()}),r,()=>n.range());if(n.type==`sequential-linear`||n.type==`diverging-linear`)return q(V({domain:$c(n),range:i.interpolator(),clamp:i.clamp()}),()=>$c(n),()=>i.interpolator());if(n.type==`sequential-log`)return q(Cs({domain:$c(n),range:i.interpolator(),base:i.base(),clamp:i.clamp()}),()=>$c(n),()=>i.interpolator());if(n.type==`linear`)return q(V({domain:n.domain().map(Number),range:n.range(),interpolate:i.interpolate(),clamp:i.clamp()}),()=>n.domain().map(Number),()=>n.range());if(n.type==`threshold`)return q(Qs({domain:n.domain().map(Number),range:n.range()}),()=>n.domain().map(Number),()=>n.range());if(n.type==`quantize`)return q(zs({domain:n.domain().map(Number),range:n.range()}),()=>n.domain().map(Number),()=>n.range());throw Q(e,`Scale type "${n.type}" on channel "${t}" is not supported.`)}function $c(e){let t=e.domain().map(Number);return[t[0],t.at(-1)]}function el(t,n){let r=fl(t,`text`);pl(t,`text`,r);let i=r.channelDef,a=`format`in i?e(i.format):e=>e,o=r.branches[0].accessor,s=e=>{let t=a(e);return t==null?``:String(t)};return r.constant?{value:s(hl(n,r))}:{data:Cl(t,`text`,n,o,()=>{let e=Array(n.length);return n.visitValues(o,(t,n)=>{e[n]=s(r.scale?r.scale(t):t)}),e})}}function tl(e,t,n){let r=t==`x`?`dx`:`dy`,i=e.encoders[r];if(!i)return X(e,r);pl(e,r,i);let a=i.branches[0].accessor;return a.constant?Z(()=>Number(n.readFirst(a))):{data:n.writeSeries(a,new Float32Array(n.length),Number),type:`f32`}}function nl(e,t,n){let r=n?.props?.reverse;return e[0]==`x`?r?[t.width,0]:[0,t.width]:r?[0,t.height]:[t.height,0]}function rl(e,t,n,r){return!n||n.type==`null`?V({domain:[0,1],range:r}):al(e,t,n,r)}function il(e,t,n,r){if(n&&n.type!=`null`)return n.type==`identity`?ms():al(e,t,n,()=>n.range().map(Number),r)}function al(e,t,n,r,i){let a=n,o=typeof i==`function`?i:i?()=>i:()=>n.domain().map(Number),s=typeof r==`function`?r:()=>r,c={domain:o(),range:s(),clamp:sl(a,`clamp`,!1)};sl(a,`round`,n.props?.round??!1)&&(c.round=!0);let l;switch(n.type){case`linear`:case`sequential-linear`:case`diverging-linear`:l=V(c);break;case`log`:l=Cs({...c,base:sl(a,`base`,10)});break;case`pow`:l=Ns({...c,exponent:sl(a,`exponent`,1)});break;case`sqrt`:l=Us(c);break;case`symlog`:l=qs({...c,constant:sl(a,`constant`,1)});break;case`quantize`:l=zs(c);break;case`threshold`:l=Qs(c);break;case`ordinal`:l=ks(c);break;default:throw Q(e,`Scale type "${n.type}" on channel "${t}" is not supported.`)}return q(l,o,s)}function q(e,t,n){return t&&ol(e,`domain`,t),n&&ol(e,`range`,n),e}function ol(e,t,n){Object.defineProperty(e,t,{enumerable:!0,get:n})}function sl(e,t,n){let r=e[t];return typeof r==`function`?r():r??n}function cl(e,t,n,r){let i=n.get(String(r));if(i===void 0)throw Q(e,`Unsupported ${t}: ${String(r)}`);return i}function ll(e,t,n,r){let i=r.domain(),a=r.range().map(r=>cl(e,t,n,r));for(;a.length<i.length+1;)a.push(a.at(-1));return a}function ul(e,t){let n=e.encoders.uniqueId;if(!n)return{};if(pl(e,`uniqueId`,n),n.constant)return{uniqueId:Z(()=>dl(e,`uniqueId`,hl(t,n)),`u32`)};let r=n.branches[0].accessor;return{uniqueId:{data:Cl(e,`uniqueId`,t,r,()=>gl(t,r,t=>dl(e,`uniqueId`,t))),type:`u32`}}}function dl(e,t,n){let r=Number(n);if(!Number.isSafeInteger(r)||r<0||r>4294967295)throw Q(e,`Channel "${t}" must contain u32 integers.`);return r}function fl(e,t){let n=e.encoders[t];if(!n)throw Q(e,`Missing encoder for channel "${t}".`);return n}function pl(e,t,n){if(n.branches.length!=1)throw Q(e,`Conditional channel "${t}" is not supported.`)}function ml(e,t,n,r){return Cl(e,t,n,r,()=>n.writeSeries(r,new Float32Array(n.length),n=>{let r=Number(n);if(!Number.isFinite(r)&&!Number.isNaN(r))throw Q(e,`Channel "${t}" contains an infinite value.`);return r}))}function hl(e,t){let n=e.readFirst(t.branches[0].accessor);return t.scale?t.scale(n):n}function gl(e,t,n,r){return e.writeSeries(t,new Uint32Array(e.length),n,r)}function _l(e,t,n,r,i,a){return Cl(e,t,n,r,()=>{let o=gl(n,r,i,a);if(e instanceof O)return o;let s=ac.get(e);s||ac.set(e,s=new Map);let c=s.get(t)??1;if(c===4)return o;for(let e of o){if(e>65535){c=4;break}e>255&&(c=2)}return s.set(t,c),c===1?new Uint8Array(o):c===2?new Uint16Array(o):o})}function vl(e,t,n,r,i){let a=i?`large`:`regular`;return Cl(e,`${t}:${a}`,n,r,()=>{let a=n=>yl(e,t,n);return i?at(n.writeSeries(r,new Float64Array(n.length),a)):gl(n,r,a)},a)}function yl(e,t,n){let r=Math.floor(Number(n));if(!Number.isSafeInteger(r)||r<0)throw Q(e,`Channel "${t}" must contain finite non-negative values within the safe integer range.`);return r}function bl(e,t,n,r){if(!r)return Z(()=>yl(e,t,n()),`u32`);let i=[0],a=new Uint32Array(2);return Z(()=>(i[0]=yl(e,t,n()),ot(i,a),a),`u32`)}function xl(e,t,n,r,i){let{intern:a,indexer:o,readDomain:s,readViewport:c}=Sl(e,t,i);return{values:_l(e,t,n,r,a,o),readDomain:s,readViewport:c}}function Sl(e,t,n){let r=n.props?.domainIndexer,o=n=>dl(e,t,r?r(n):n),s=t,c=e.encoders[s].branches.find(e=>e.accessor.scaleChannel)?.accessor.scaleChannel??i(s);if(!a(c))throw Q(e,`Missing categorical scale channel.`);let l=e.unitView.getScaleResolution(c),u=l.getDomainRef(),d=l.getMappingRef(),f,p;return{intern:o,indexer:r,readDomain:()=>{let e=u.get();return e!==f&&(f=e,p=e.map(o),Object.freeze(p)),p},readViewport:()=>d.get()?.viewport??null}}function Cl(e,t,n,r,i,a){if(!(`field`in r.channelDef))return j(`seriesExtraction.`+t,i);let o=bc.get(e);(!o||o.data!==n)&&(o={data:n,channels:new Map},bc.set(e,o));let s=o.channels.get(t);if(s?.accessor===r)return s.series;let c=r.fieldBinding,l=(a&&c&&o.channels.values().find(e=>{let t=e.accessor.fieldBinding;return e.indexFormat===a&&t?.field===c.field&&t.normalize===c.normalize}))?.series??j(`seriesExtraction.`+t,i);return o.channels.set(t,{accessor:r,series:l,indexFormat:a}),l}function wl(e,t,n,r=n.slice(),i){for(let a=0;a<t.length;a++)r[a]=J(e,t[a],n[a],i?.[a]);return r}function J(e,t,n,r){let i=(r?r():Y(e,t))??n;if(typeof i!=`number`)throw Q(e,`Property "${t}" must be a number for the WebGPU renderer.`);return i}function Tl(e,t){let n=Y(e,t);if(n==null)return null;if(typeof n!=`number`)throw Q(e,`Property "${t}" must be a number for the WebGPU renderer.`);return n}function El(e,t){let n=Y(e,t);if(n==null||n===!1)return[0,0];if(!Array.isArray(n)||n.length!=2||!n.every(e=>typeof e==`number`))throw Q(e,`Property "${t}" must be a pair.`);return n}function Dl(e,t){if(e.properties[t]==null)return X(e,`cornerRadius`);let n=kl(e,`cornerRadius`),r=kl(e,t);return Al(e,[`cornerRadius`,t],()=>J(e,t,J(e,`cornerRadius`,void 0,n),r))}function Ol(e,t,n,r){let i=String(Y(e,t)??r),a=n.get(i);if(a===void 0)throw Q(e,`Unsupported ${t}: ${i}`);return a}function Y(e,n){let r=e.properties[n];return t(r)?e.getRenderingExpression(r)():r}function kl(e,n){let r=e.properties[n];return t(r)?e.getRenderingExpression(r):()=>r}function X(e,n,r){let i=e.properties[n];if(!t(i))return{value:J(e,n,r)};let a=e.getRenderingExpression(i);return Z(()=>J(e,n,r,a))}function Al(e,n,r,i){let a=e.properties;return n.some(e=>t(a[e]))?Z(r,i):{value:r(),...i?{type:i}:{}}}function Z(e,t){return{get value(){return e()},dynamic:!0,...t?{type:t}:{}}}function jl(e,n){e.initializeRenderingRevisions(Object.keys(n));let r={};for(let[i,a]of Object.entries(n)){let n=e.properties[i];if(!t(n))continue;let o=e.getRenderingExpression(n);r[i]=Z(()=>a(o()))}return r}function Ml(e,n,r,i){let a=e.properties,o=r.filter(e=>t(a[e]));if(e.initializeRenderingRevisions(o),o.length==0)return{};let s=i.slice(),c=r.map(t=>kl(e,t));return{[n]:Z(()=>wl(e,r,i,s,c))}}function Nl(e,t){if(t==null)return[0,0,0,0];try{return ve(String(t))}catch{throw Q(e,`Invalid color: ${String(t)}`)}}function Q(e,t,n){let r=Error(`${t} Mark: ${e.getType()}. View: ${e.unitView.getPathString()}`,{cause:n});return r.view=e.unitView,r}var Pl=0,Fl=Object.freeze({}),Il=new WeakMap;function Ll(e,t){let n=e.paramRuntime.getSpecLocation(t,[`expr`]),r=le(t.expr,r=>{let i={},a=A(r,i,{resolveScaleResolution:t=>e.getScaleResolution(t),specLocation:n,diagnosticSource:t.expr});return{globals:a.globals,createEvaluator:e=>a.createEvaluator({...i,...e})}});if(!r.readsDatum)return null;let i=r.parameters.map(n=>{let r=e.paramRuntime.getParamRef(n);if(!r)throw Error(`Unknown variable "${n}" in expression: ${t.expr}`);return[n,r]});return e=>r.bind(e,Object.fromEntries(i.map(([e,t])=>[e,t.get()])),void 0,n)}function Rl(){return Function(`column`,`selection`,`count`,`offset`,`target`,`convert`,`
            // WebGPU series ${Pl++}
            if (selection) {
                for (let i = 0; i < count; i++)
                    target[offset + i] = convert(column[selection[i]]);
            } else {
                for (let i = 0; i < count; i++)
                    target[offset + i] = convert(column[i]);
            }
        `)}var zl=class{constructor(e,t,n){this.blocks=e,this.length=t,this.view=n}readFirst(e){let t=this.blocks[0];return this.#e(t,e)(re(t,0))}#e(e,n){let r=n.channelDef,i=o(r)?r:m(r)?r.value:h(r)?r.datum:void 0;if(t(i)){let t=Il.get(n);if(t===void 0&&(t=Ll(this.view,i),Il.set(n,t)),t)return t(e)}return n.constant?()=>n(Fl):de(e,n,ce(e))}visitValues(e,t){let n=0;for(let r of this.blocks){let i=this.#e(r,e);for(let e=0,a=ie(r);e<a;e++)t(i(re(r,e)),n++)}}writeSeries(e,t,n,r){let i=e.fieldBinding,a=this.length>1e4&&i&&ae(i.field),o=i?.normalize,s=o?e=>n(o(e)):n,c,l=0;for(let i of this.blocks){let o=ie(i),u=i.selection,d=De(i,e,r),f=!d&&a&&a.length===1&&oe(i,a[0]);if(f)c??=Rl(),c(f,u,o,l,t,s);else{let r=d??this.#e(i,e);if(!u)for(let e=0;e<o;e++)t[l+e]=d?d(e):n(r(e));else if(d)for(let e=0;e<o;e++)t[l+e]=d(u[e]);else for(let e=0;e<o;e++)t[l+e]=n(r(u[e]))}l+=o}return t}},Bl=new WeakMap;function Vl(e,t){let n=e.unitView.getDataReadout();if(!(n instanceof ue))throw Error(`Cannot render a mark without a columnar readout. View: ${e.unitView.getPathString()}`);let r=t?.getSnapshot().topology,i=e.encoders?.x,a=e.encoders?.x2,o=Ce(e),s=o?.zoomExtent,c=Bl.get(e);if(c?.readout===n&&c.revision===n.dataRevision&&c.topology===r&&c.xEncoder===i&&c.x2Encoder===a&&c.xScaleResolution===o&&c.xIndexDomainStart===s?.[0]&&c.xIndexDomainEnd===s?.[1])return c;let l=new d(n.isPublicationReady()?n.snapshot.facets.map(({key:e,blocks:t})=>[e??void 0,t]):[],JSON.stringify),u=we(e),f=u?.xAccessor.fieldBinding&&(!u.x2Accessor||u.x2Accessor.fieldBinding)?u:void 0,p=l.get(void 0)?.some(e=>ie(e)),m=p?void 0:r,h=p?[void 0]:m?.facetIds??l.keys(),g=[],_=new d(void 0,JSON.stringify),v=m?[]:void 0,y=0;for(let e of h){let t=m&&e===void 0?void 0:l.get(e),n=0;for(let e of t??[]){let t=ie(e);t&&g.push(e),n+=t}let r=Hl(f,t,y,n);t&&_.set(e,r),v?.push(r),y+=n}let b=new zl(g,y,e.unitView),x={readout:n,revision:n.dataRevision,topology:r,xEncoder:i,x2Encoder:a,xScaleResolution:o,xIndexDomainStart:s?.[0],xIndexDomainEnd:s?.[1],xIndexSpec:f,data:b,ranges:_,placementRanges:v};return Bl.set(e,x),x}function Hl(e,t,n,r){let i={firstInstance:n,instanceCount:r};if(!e||!r)return i;M(`webgpuXIndexBuilds`);let a=Ul(e,t,n,r);return a?(i.xIndex=a,i):(M(`webgpuXIndexRejectedBuilds`),i)}function Ul(e,t,n,r){let i=e.xAccessor.fieldBinding,a=e.x2Accessor?.fieldBinding;if(t.length===1&&(!a||i.field===a.field&&i.normalize===a.normalize)){let i=e.scaleResolution.getScale();if(!(`clamp`in i&&i.clamp()))return Wl(t[0],e.xAccessor,n,r)}let o,s,c=Te(r,e.indexDomain,e=>o(e),e.x2Accessor&&(e=>s(e)));for(let r of t){let t=ie(r);if(!t)continue;let i=ce(r);o=de(r,e.xAccessor,i),s=e.x2Accessor&&de(r,e.x2Accessor,i);for(let e=0;e<t;e++,n++)c(re(r,e),n,n+1)}return c.getIndex()}function Wl(e,t,n,r){let i=de(e,t,ce(e)),{selection:a}=e,o=a?e=>i(a[e]):i,s=-1/0;for(let e=0;e<r;e++){let t=o(e);if(!Number.isFinite(t)||t<s)return;s=t}function c(e,t){let n=r;for(;t<n;){let r=Math.floor((t+n)/2);o(r)<e?t=r+1:n=r}return t}return(e,t,r=[0,0])=>{let i=c(e,0);return r[0]=n+i,r[1]=n+c(t,i),r}}function Gl(e,t){let n=e.placement?.index,r=n===void 0?void 0:t.placementRanges?.[n];if(r)return r;let i=t.ranges.get(void 0);return i?.instanceCount?i:t.ranges.get(e.facetId)??{firstInstance:0,instanceCount:0}}var Kl=class extends w{#e=[];#t=new Set;#n=new Map;#r=[];#i=[];#a=0;#o=!1;#s=Symbol();#c;#l;#u;constructor(e){if(super({applyViewOpacity:e.applyViewOpacity}),this.surface=e.surface,e.target)this.#l=e.target;else{let t=e.surface.getLogicalCanvasSize();this.#l={width:t.width,height:t.height,dpr:e.surface.getDevicePixelRatio()}}this.#c=e.markPredicate,this.#u=e.pixelOffset??.5}getDevicePixelRatio(){return this.#l.dpr}beginSampleFacetBatch(){if(this.#a)throw Error(`Nested sample facet batches are not supported.`);this.#a++,this.#r.push({type:`beginSampleFacetBatch`})}endSampleFacetBatch(){if(!this.#a)throw Error(`Unbalanced sample facet batch scope.`);this.#a--,this.#r.push({type:`endSampleFacetBatch`})}pushView(e,t){this.#t.add(e),this.#e.push({view:e,coords:t}),this.#r.push({type:`pushView`,view:e,coords:[t],localOpacity:!1,clipX:!1,clipY:!1,bounds:eu()})}popView(e){if(this.#e.pop()?.view!==e)throw Error(`Unbalanced WebGPU view rendering context stack.`);this.#r.push({type:`popView`})}renderMark(e,t){if(this.#o)throw Error(`Cannot collect WebGPU marks after finishing.`);if(this.#c&&!this.#c(e))return;let n=this.currentCoords,r=this.#u?n.translate(this.#u,this.#u):n,i=this.#n.get(e);i||(i={mark:e,occurrences:[],packed:void 0,semanticRange:[0,0],semanticRangeActive:!1,sparsePointVisibility:!1,source:void 0,generatedSource:!1,xQueryDomain:[0,0],xIndexedRange:[0,0],xQueryEnabled:!1,updated:!1,active:!1,ownerCoords:void 0,validatedTopologyRevision:void 0,translation:void 0,configBounds:void 0,configRevision:-1,resourceRevision:-1,resourcesDirty:!0,viewport:eu(),generatedRectangles:void 0},this.#n.set(e,i));let a={state:i,options:t,coords:n,markCoords:r,clip:ne(t),markClip:e.properties.clip,cull:e.properties.cullByVisibleRange,range:{firstInstance:0,instanceCount:0},placementIndex:i.occurrences.length,draw:void 0};i.occurrences.push(a),this.#r.push({type:`occurrence`,occurrence:a}),M(`markOccurrences`)}finish(){if(this.#o)throw Error(`The WebGPU rendering context is already finished.`);if(this.#e.length)throw Error(`Cannot finish with an open WebGPU view scope.`);if(this.#a)throw Error(`Cannot finish with an open sample facet batch.`);this.#o=!0;let e=E.create(0,0,this.#l.width,this.#l.height);for(let t of this.#n.values())this.#m(t,e);this.#i=ql(this.#r),this.#f()}render(){return this.#d(!1)}renderPicking(){return this.#d(!0)}#d(e){if(!this.#o)throw Error(`Cannot render an unfinished WebGPU frame plan.`);for(let e of this.#t)j(`onBeforeRender`,()=>e.onBeforeRender()),M(`viewsVisited`);e||this.#p();let t=this.#l;for(let n of this.#n.values())n.updated=!1,n.active=!1,this.#h(n,e,t);let n=[],r=[],i=n,a=0,o=0,s=0;for(let n of e?this.#r:this.#i)if(n.type===`occurrence`){let r=this.#_(n.occurrence,e,t,i);r!==void 0&&(a++,o+=+(r>0),s+=r)}else if(n.type===`pushView`){if(e)r.push(void 0);else{let e=$l(n);i.push(e),r.push(i),i=e.items}}else if(n.type===`popView`){let e=r.pop();e&&(i=e)}return M(`retainedMarkSyncChecks`,a),M(`retainedMarkSyncChanges`,o),M(`retainedResourceWrites`,s),this.surface.updateSharedScales(),n}#f(){let e,t=``;for(let n of this.#i)if(n.type===`pushView`){n.view!==e&&(e=n.view,t=n.view.getPathString()),n.label=t;let r=te(n.view);n.localOpacity=this.globalOptions.applyViewOpacity!==!1&&n.view.hasLocalOpacity(),n.clipX=r.clipX,n.clipY=r.clipY,n.coords.length>1&&(n.coords=Array.from(new Set(n.coords)))}}#p(){for(let e of this.#i)e.type===`pushView`&&cu(e,this.#l)}#m(e,t){let n=new Set(e.occurrences.map(e=>e.options.placement?.source).filter(Boolean));if(n.size>1)throw lu(e.mark,`One logical mark cannot use several placement sources.`);let r=n.values().next().value;if(e.generatedSource=!r&&e.occurrences.length>1,e.generatedSource){let n=e.generatedRectangles=new Float32Array(e.occurrences.length*4);au(e,t,n),e.source=this.surface.updateOccurrencePlacements(e.mark,n),e.ownerCoords=t}else e.source=r,e.ownerCoords=e.occurrences[0].markCoords;for(let t of e.occurrences)t.draw=tu(t,e);this.#g(e)}#h(e,t,n){if(e.generatedRectangles&&(au(e,n,e.generatedRectangles),this.surface.updateOccurrencePlacements(e.mark,e.generatedRectangles)),iu(e.viewport,e.ownerCoords),(this.globalOptions.applyViewOpacity===!1?1:e.mark.unitView.getEffectiveOpacity())<=0||t&&!e.mark.isPickingParticipant())return;this.#g(e);let r=Vl(e.mark,e.generatedSource?void 0:e.source);if(!r.data.length)return;e.xQueryEnabled=!!r.xIndexSpec&&Se(r.xIndexSpec,e.xQueryDomain),e.xQueryEnabled||M(`webgpuXIndexFallbackQueries`);let i=Sc(e.mark),a=Cc(e.mark),o=a!==e.resourceRevision,s=e.packed!==r,c=e.configRevision!==i,{width:l,height:u}=e.ownerCoords,d=e.configBounds,f=l!==d?.width||u!==d?.height,p=s||c||f;if(p&&(M(s?`markConfigurationPackedMiss`:c?`markConfigurationExpressionMiss`:`markConfigurationGeometryMiss`),e.translation=j(`markConfiguration`,()=>xc(e.mark,e.ownerCoords,r.data,nu(e))),e.packed=r,e.configRevision=i,e.configBounds={width:l,height:u}),s)for(let t of e.occurrences)t.range=Gl(t.options,r);let m=e.translation?.pointVisibility;e.semanticRangeActive=m?.resolveRange(e.semanticRange)??!1,e.sparsePointVisibility=!e.semanticRangeActive&&(m?.isSparse()??!1),e.resourcesDirty||=p||o,e.resourceRevision=a??-1,e.active=!!e.translation?.config}#g(e){if(!e.source||e.generatedSource)return;let t=e.source.getSnapshot().topology.revision;if(e.validatedTopologyRevision!==t){for(let n of e.occurrences){let r=n.options.placement?.topologyRevision;if(r!==void 0&&r!==t)throw lu(e.mark,`Placement topology changed after layout completion.`)}e.validatedTopologyRevision=t}}#_(e,t,n,r){let i=e.state,a=i.translation;if(!i.active||!a?.definition||!i.packed)return;let o=e.range;if(!o.instanceCount)return;let s=e.draw;if(!s)throw Error(`Occurrence draw has not been compiled.`);let c=i.generatedSource?e.placementIndex:e.options.placement?.index;if(i.source){if(c===void 0)throw lu(i.mark,`Draw-level placement requires a resolved placement index.`);if(!su(e,c,s.scissor,n))return}else s.scissor&&ou(e,s.scissor,n);let l=o.firstInstance,u=o.instanceCount;if(i.xQueryEnabled&&o.xIndex){if(o.xIndex(i.xQueryDomain[0],i.xQueryDomain[1],i.xIndexedRange),l=i.xIndexedRange[0],u=i.xIndexedRange[1]-l,M(`webgpuXIndexQueries`),M(`webgpuXIndexNativeItems`,o.instanceCount),M(`webgpuXIndexCandidateItems`,u),!u){M(`webgpuXIndexEmptyRanges`);return}}else i.xQueryEnabled&&M(`webgpuXIndexFallbackQueries`);if(i.semanticRangeActive){let e=Math.min(l+u,i.semanticRange[1]);if(l=Math.max(l,i.semanticRange[0]),u=e-l,u<=0)return}if(ru(e,i,s),i.mark.getType()===`point`&&!s.placement){let t=i.mark.unitView,{clip:n,markClip:r}=e,a=!!s.scissor&&(n?.clipX||r===!0||r===`x`),o=!!s.scissor&&(n?.clipY||r===!0||r===`y`),c=(a||s.visibleRange?.cullX===!0)&&(t.getScaleResolution(`x`)?.getZoomLevel()??1)>=2,d=(o||s.visibleRange?.cullY===!0)&&(t.getScaleResolution(`y`)?.getZoomLevel()??1)>=2;s.compactVisibility=a&&c||o&&d?`scissor`:l===0&&u===i.packed.data.length&&(i.sparsePointVisibility||c||d)}else s.compactVisibility&&=!1;let d;return i.updated||(i.updated=!0,i.resourcesDirty&&=(d=j(`retainedResourceSynchronization`,()=>this.surface.updateMark(i.mark,a.definition,a.config,a.properties??{},this.#s)),!1)),s.firstInstance=l,s.instanceCount=u,s.placement&&(s.placement.index=c),this.surface.prepareDraw(i.mark,s,i.source),r.push(s),M(`drawCommands`),d}get currentCoords(){let e=k(this.#e);if(!e)throw Error(`No current view in WebGPU rendering context.`);return e.coords}};function ql(e){let t=[],n,r=[];for(let i of e)i.type===`beginSampleFacetBatch`?n=Jl():i.type===`endSampleFacetBatch`?(Ql(n,t),n=void 0):n?i.type===`occurrence`?Xl(n,i.occurrence.state.mark,i):i.type===`pushView`?(r.push(n),n=Zl(n,i)):n=r.pop():t.push(i);return t}function Jl(){return{slots:new Map,ordered:[]}}function Yl(e,t){let n=e.slots.get(t);return n||(n={items:[]},e.slots.set(t,n),e.ordered.push(n)),n}function Xl(e,t,n){Yl(e,t).items.push(n)}function Zl(e,t){let n=Yl(e,t.view);return n.command?n.command.coords.push(...t.coords):(n.command=t,n.collector=Jl()),n.collector}function Ql(e,t){for(let n of e.ordered)n.command&&n.collector?(t.push(n.command),Ql(n.collector,t),t.push({type:`popView`})):t.push(...n.items)}function $l(e){let t={bounds:e.bounds,items:[],label:e.label};return e.localOpacity&&(t.opacity=e.view.getOpacity()),t}function eu(){return{x:0,y:0,width:0,height:0}}function tu(e,t){let n={mark:{markId:-1},viewport:t.viewport,firstInstance:0,instanceCount:0};return e.markClip!==`never`&&(e.clip||e.markClip)&&(n.scissor=eu()),e.cull&&(n.visibleRange={x1:0,y1:0,x2:0,y2:0,cullX:e.cull===!0||e.cull===`x`,cullY:e.cull===!0||e.cull===`y`}),t.source&&(n.placement={set:{placementSetId:-1},...e.options.placement?.clipToPlacement?{clipToPlacement:e.options.placement.clipToPlacement}:{}}),n}function nu(e){if(e.source)return{source:`draw`}}function ru(e,t,n){if(n.visibleRange){let r=e.clip,i=n.visibleRange.cullX&&r?.clipX?r.rect:e.coords,a=n.visibleRange.cullY&&r?.clipY?r.rect:e.coords,o=i.x,s=a.y;n.visibleRange.x1=(n.visibleRange.cullX?o:0)-t.viewport.x,n.visibleRange.x2=o+i.width-t.viewport.x,n.visibleRange.y1=(n.visibleRange.cullY?s:0)-t.viewport.y,n.visibleRange.y2=s+a.height-t.viewport.y}}function iu(e,t){e.x=t.x,e.y=t.y,e.width=t.width,e.height=t.height}function au(e,t,n){for(let r of e.occurrences){let e=r.markCoords,i=r.placementIndex*4;n[i]=e.x/t.width,n[i+1]=e.y/t.height,n[i+2]=Math.max(e.width,1)/t.width,n[i+3]=Math.max(e.height,1)/t.height}}function ou(e,t,n){let r=e.clip,i=e.markClip;if(t.x=r?.clipX?r.rect.x:0,t.y=r?.clipY?r.rect.y:0,t.width=r?.clipX?r.rect.width:n.width,t.height=r?.clipY?r.rect.height:n.height,i===!0||i===`x`){let n=e.coords.x,i=e.coords.width,a=r?.clipX?Math.max(t.x,n):n;t.width=r?.clipX?Math.min(t.x+t.width,n+i)-a:i,t.x=a}if(i===!0||i===`y`){let n=e.coords.y,i=e.coords.height,a=r?.clipY?Math.max(t.y,n):n;t.height=r?.clipY?Math.min(t.y+t.height,n+i)-a:i,t.y=a}}function su(e,t,n,r){let{source:i,viewport:a}=e.state,o=i.getSnapshot().rectangles,s=t*4;if(s+3>=o.length)return!1;let c=a.y+o[s+1]*a.height,l=o[s+3]*a.height;if(!(l>0&&c<r.height&&c+l>0))return!1;let u=a.x+o[s]*a.width,d=o[s+2]*a.width;if(!(d>0&&u<r.width&&u+d>0))return!1;if(!n)return r.width>0&&r.height>0;ou(e,n,r);let f=Math.max(0,n.x),p=Math.max(0,n.y),m=Math.min(r.width,n.x+n.width),h=Math.min(r.height,n.y+n.height);return f<m&&p<h&&u<m&&c<h&&u+d>f&&c+l>p}function cu(e,t){if(!e.clipX&&!e.clipY){e.bounds.width=t.width,e.bounds.height=t.height;return}let n=e.coords[0],r=n.x,i=n.y,a=r+n.width,o=i+n.height;for(let t=1;t<e.coords.length;t++){let n=e.coords[t];r=Math.min(r,n.x),i=Math.min(i,n.y),a=Math.max(a,n.x+n.width),o=Math.max(o,n.y+n.height)}e.bounds.x=e.clipX?r:0,e.bounds.y=e.clipY?i:0,e.bounds.width=e.clipX?Math.max(0,a-r):t.width,e.bounds.height=e.clipY?Math.max(0,o-i):t.height}function lu(e,t){let n=Error(`${t} Mark: ${e.getType()}. View: ${e.unitView.getPathString()}`);return n.view=e.unitView,n}var uu={r:0,g:0,b:0,a:0};function du(e){if(e==null)return uu;try{let[t,n,r,i]=ve(e);return{r:t,g:n,b:r,a:i}}catch{throw Error(`Invalid WebGPU canvas background color: ${e}`)}}var fu=class{#e=!0;#t;constructor(e){this.viewRoot=e.viewRoot,this.surface=e.surface,this.getBackground=e.getBackground,this.broadcast=e.broadcast,this.onLayoutComputed=e.onLayoutComputed}computeLayout(){this.broadcast(`layout`);let e=pe(this.viewRoot,this.surface,{profile:!0});e&&(this.#t=this.#n(e.layoutResult),this.#e=!0,this.onLayoutComputed(e.layoutResult),this.broadcast(`layoutComputed`))}renderAll(){let e=this.#t;if(!e)return;let t=fe();t?.beginFrame(`webgpu`);let n=j(`markTranslation`,()=>e.render());j(`surfaceRender`,()=>this.surface.render(n,du(this.getBackground()))),this.#e=!0,t?.endFrame()}renderPickingFramebuffer(){let e=this.#t;if(!e||!this.#e)return;let t=fe();t?.beginFrame(`webgpu`,`picking`);let n=j(`markTranslation`,()=>e.renderPicking());j(`surfaceRender`,()=>this.surface.renderPicking(n)),this.#e=!1,t?.endFrame()}#n(e){let t=new Kl({surface:this.surface});return j(`framePlanCompilation`,()=>{e.collectRenderCommands(t),t.finish()}),t}},pu=class{#e={revision:0,facetIds:[]};#t={topology:this.#e,geometryRevision:0,rectangles:new Float32Array,overlap:`disjoint`};#n=new Set;#r=!1;getSnapshot(){if(this.#r)throw Error(`Cannot read a disposed placement source.`);return this.#t}replaceTopology(e,t,n=`disjoint`){this.#i(),mu(t,e.length);let r=Object.freeze({revision:this.#e.revision+1,facetIds:Object.freeze(e.map(e=>e?Object.freeze(Array.from(e)):void 0))});this.#e=r,this.#t=Object.freeze({topology:r,geometryRevision:this.#t.geometryRevision+1,rectangles:j(`placementSourceSnapshot`,()=>(M(`placementSourceSnapshotBytes`,t.byteLength),new Float32Array(t))),overlap:n})}replaceGeometry(e,t=this.#t.overlap){this.#i(),mu(e,this.#e.facetIds.length),this.#t=Object.freeze({topology:this.#e,geometryRevision:this.#t.geometryRevision+1,rectangles:j(`placementSourceSnapshot`,()=>(M(`placementSourceSnapshotBytes`,e.byteLength),new Float32Array(e))),overlap:t})}onDispose(e){return this.#i(),this.#n.add(e),()=>this.#n.delete(e)}dispose(){if(!this.#r){this.#r=!0;for(let e of this.#n)e();this.#n.clear()}}#i(){if(this.#r)throw Error(`Placement source has been disposed.`)}};function mu(e,t){if(!(e instanceof Float32Array)||e.length!==t*4)throw Error(`Placement rectangles must contain four values per entry.`);for(let t=0;t<e.length;t+=4){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3];if(!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a)||i<0||a<0)throw Error(`Placement rectangles must contain finite coordinates and non-negative sizes.`)}}var hu=Object.freeze({}),gu=Symbol();function _u(e,t){return(typeof t!=`object`||!t)&&Object.is(e,t)}function vu(e,t){let n=yu(e?.scale),r=yu(t?.scale);return!!n?.gapEnabled!=!!r?.gapEnabled||(e?.band??n?.band)!==(t?.band??r?.band)||(e?.gapPeer??n?.gapPeer)!==(t?.gapPeer??r?.gapPeer)||(e?.conditions?.length??0)!==(t?.conditions?.length??0)||!!t?.conditions?.some((t,n)=>vu(e?.conditions?.[n]?.channel,t.channel))}function yu(e){return e&&`type`in e?e:void 0}function bu(e){return`${e.unitView.getPathString()} [${e.getType()}]`}var xu=class{#e;#t;#n=!1;#r=new Map;#i=new Map;#a=new WeakMap;#o=new Map;#s=new WeakSet;#c;constructor(e){this.options=e,this.canvas=document.createElement(`canvas`),e.container.appendChild(this.canvas),this.#e=new he(e.container,this.canvas,e.sizeSource,()=>{this.#l()&&e.onCanvasResize()}),this.#l()}async initialize(){this.#t=await Ct(this.canvas,{onInvalidate:()=>{this.#t&&this.options.onRenderInvalidated?.()},onDeviceLoss:e=>{if(!this.#n){let t=e.message?`: ${e.message}`:``;this.options.onError?.(Error(`WebGPU device was lost (${e.reason})${t}`))}}}),this.#u()}invalidateSize(){return this.#e.invalidate(),this.#l()}#l(){let e=this.getLogicalCanvasSize(),t=this.#e.getPhysicalCanvasSize(e);return this.#c?.logicalWidth==e.width&&this.#c.logicalHeight==e.height&&this.#c.physicalWidth==t.width&&this.#c.physicalHeight==t.height?!1:(this.canvas.style.width=`${e.width}px`,this.canvas.style.height=`${e.height}px`,this.canvas.width=t.width,this.canvas.height=t.height,this.#c={logicalWidth:e.width,logicalHeight:e.height,physicalWidth:t.width,physicalHeight:t.height},this.#u(),!0)}#u(){this.#t&&this.#c&&(this.#c.logicalWidth<=0||this.#c.logicalHeight<=0||this.#t.updateGlobals({width:this.#c.logicalWidth,height:this.#c.logicalHeight,dpr:this.getDevicePixelRatio()}))}getLogicalCanvasSize(){return this.#e.getLogicalCanvasSize()}getDevicePixelRatio(){return this.#e.getDevicePixelRatio()}createExportTarget(e,t,n){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);let r=document.createElement(`canvas`);return r.width=Math.ceil(e*n),r.height=Math.ceil(t*n),{handle:this.#t.createDetachedTarget(r,{width:e,height:t,dpr:n}),canvas:r,logicalWidth:e,logicalHeight:t,pixelRatio:n}}renderLayoutToTarget(e,t,n,r={}){let i=new Kl({surface:this,target:{width:t.logicalWidth,height:t.logicalHeight,dpr:t.pixelRatio},...r});e.collectRenderCommands(i),i.finish(),t.handle.render({items:i.render(),clearColor:n})}getPlacementSet(e){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);let t=e.getSnapshot(),n=this.#a.get(e);if(!n){let n=this.#t.createPlacementSet({rectangles:t.rectangles}),r={set:n,topologyRevision:t.topology.revision,geometryRevision:t.geometryRevision};return this.#a.set(e,r),e.onDispose(()=>{let t=this.#a.get(e);t&&(t.set.destroy(),this.#a.delete(e))}),n}return(n.topologyRevision!==t.topology.revision||n.geometryRevision!==t.geometryRevision)&&(n.set.replace({rectangles:t.rectangles}),n.topologyRevision=t.topology.revision,n.geometryRevision=t.geometryRevision),n.set}updateOccurrencePlacements(e,t){this.#p(e);let n=this.#o.get(e);if(!n)n=new pu,n.replaceTopology(Array.from({length:t.length/4},(e,t)=>[t]),t),this.#o.set(e,n);else{let e=n.getSnapshot();e.rectangles.length===t.length?Su(e.rectangles,t)||n.replaceGeometry(t):n.replaceTopology(Array.from({length:t.length/4},(e,t)=>[t]),t)}return n}updateMark(e,t,n,r=hu,i=gu){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);this.#p(e);let a=this.#r.get(e),o=a?.config!==n,s=o?ku(n):a.series,c=o?this.#d(e,n,i):a.sharedMappings,l=e.getRenderingRevision(`resourceExpressions`),u=a?.definition===t&&!o?a.programKey:t.getProgramKey?.(n);if(!a||a.definition!==t||!Object.is(a.programKey,u)||o&&Au(a.series,s)||o&&g.some(e=>a.sharedMappings.get(e)!==c.get(e)||vu((a.config.position??a.config.channels)?.[e],(`data`in n?n.position:n.channels)?.[e]))||!!a.config.placementIndex!=!!n.placementIndex||a.config.placementIndex?.source!==n.placementIndex?.source){let i=this.#t.createMark(t,Cu(n,c),{label:bu(e)});a&&this.#t.destroyMark(a.handle.markId);for(let e of c.values())e.users++;for(let e of a?.sharedMappings.values()??[])this.#f(e);a={definition:t,programKey:u,handle:i,config:n,sharedMappings:c,properties:r,bindings:wu(i,n,r),series:s,count:n.count,selections:new Map,resourceExpressionsRevision:void 0},this.#r.set(e,a)}let d=0;return a.handle.batchUpdates(()=>{let t=a.config!==n,i=!t&&a.properties===r&&l!==void 0&&a.resourceExpressionsRevision===l;t&&(n.data?n.data!==a.config.data||n.placementIndex?.data!==a.config.placementIndex?.data:n.count!==a.count||Object.entries(s).some(([e,t])=>t!==a.series[e]))&&(a.handle.series.replace(s,n.count),a.series=s,a.count=n.count,d++),(t||a.properties!==r)&&(a.bindings=wu(a.handle,n,r,a.bindings),a.config=n,a.properties=r),d+=Eu(i?a.bindings.scales:a.bindings.all),d+=Du(a,e),a.resourceExpressionsRevision=l}),d}#d(e,t,n){let r=new Map,i=`data`in t?t.position:t.channels;for(let t of g){let a=i?.[t],o=yu(a?.scale);if(!o||a.conditions?.length)continue;let s=cc(a);if(!s||!l(s.channel)||e.unitView.resolutions.scale[s.channel]===s)continue;let c=o.range,u=this.#i.get(s);if(!(u&&u.source.definition===o.definition&&u.source.clamp===o.clamp&&u.source.round===o.round&&!!u.source.gapEnabled==!!o.gapEnabled&&ee(u.range,c))){if(u?.layout===n&&!ee(u.range,c))continue;let e=this.#t.createSharedScale(o);if(!e)continue;u={resolution:s,layout:n,handle:e,source:o,range:c,users:0,mapping:s.getMappingRef(),previous:void 0},this.#i.set(s,u)}u.layout=n,r.set(t,u)}return r}updateSharedScales(){for(let e of this.#i.values()){let t=e.mapping.get();if(t===e.previous)continue;let{source:n,previous:r}=e;e.handle.update({...n.type!==`band`||t.domain!==r?.domain?{domain:n.domain}:{},...t.gapPositions===r?.gapPositions?{}:{gapPositions:n.gapPositions},range:n.range,viewport:n.viewport,gapWidth:n.gapWidth,gapDomain:n.gapDomain,paddingInner:n.paddingInner,paddingOuter:n.paddingOuter,align:n.align}),e.previous=t}}#f(e){--e.users||(this.#i.get(e.resolution)===e&&this.#i.delete(e.resolution),e.handle.destroy())}prepareDraw(e,t,n){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);let r=this.#r.get(e);if(!r)throw Error(`Cannot draw a WebGPU mark before updating it.`);if(t.mark=r.handle,n){if(!t.placement)throw Error(`Placement source requires a materialized draw placement.`);t.placement.set=this.getPlacementSet(n)}}render(e,t){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);this.#t.render({items:e,...t?{clearColor:t}:{}})}renderPicking(e){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);this.#t.renderPicking({draws:e})}pick(e,t){if(!this.#t)throw Error(`The WebGPU surface has not been initialized.`);return this.#t.pick(e,t)}finalize(){if(!this.#n){this.#n=!0;for(let e of this.#o.values())e.dispose();this.#t?.destroy(),this.#i.clear(),this.#t=void 0,this.#r.clear(),this.#a=new WeakMap,this.#o.clear(),this.#s=new WeakSet,this.#e.finalize(),this.canvas.remove()}}#p(e){this.#s.has(e)||(this.#s.add(e),e.unitView?.registerDisposer?.(()=>this.#m(e)))}#m(e){let t=this.#r.get(e);if(t){this.#t?.destroyMark(t.handle.markId),this.#r.delete(e);for(let e of t.sharedMappings.values())this.#f(e)}let n=this.#o.get(e);n&&(n.dispose(),this.#o.delete(e))}};function Su(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Cu(e,t){if(!t.size)return e;let n={...`data`in e?e.position:e.channels};for(let[e,{handle:r}]of t){let t=n[e],{band:i,gapAxis:a,gapPeer:o,gapBefore:s}=yu(t.scale);n[e]={...t,scale:r,band:i,gapAxis:a,gapPeer:o,gapBefore:s}}return`data`in e?{...e,position:n}:{...e,channels:n}}function wu(e,t,n,r={all:[],scales:[]}){let i=new Map(r.all.map(e=>[e.key,e.value])),a={all:[],scales:[]},o=(e,t,n,r=!1,o=!1)=>{let s=t(),c=i.get(e),l={key:e,read:t,write:n,value:i.has(e)&&!ee(c,s)?c:s,skipUndefined:r,equals:ee};return a.all.push(l),o&&a.scales.push(l),l};for(let[n,r]of Object.entries({...t.position,...t.channels})){Tu(o,`channel:${n}:default`,e.scales[n]?.default,e.values[n]?.default,r);for(let[t,i]of(r.conditions??[]).entries())i.channel&&Tu(o,`channel:${n}:condition:${t}`,e.scales[n]?.conditions?.[t],e.values[n]?.conditions?.[t],i.channel)}for(let[t,r]of Object.entries(n)){let n=e.properties?.[t];if(!n)throw Error(`Renderer mark has no property slot "${t}".`);let i=o(`property:${t}`,()=>r.value,n.set);r.dynamic&&(i.equals=_u)}for(let[n,r]of Object.entries(t.scalarSlots??{})){let t=e.scalarSlots?.[n];t&&(o(`scalar:${n}`,()=>r.value,e=>t.set(e),!1,!0).equals=_u)}return a}function Tu(e,t,n,r,i){if(n&&i.scale){let r=(t,n,r,i=!1)=>e(t,n,r,i,!0);if(Object.getOwnPropertyDescriptor(i.scale,`paddingInner`)?.get&&r(t+`:padding`,()=>[i.scale.paddingInner,i.scale.paddingOuter],([e,t])=>n.setPadding(e,t)),i.scale.gapEnabled&&i.scale.type===`index`?r(t+`:domain`,()=>[i.scale.domain,i.scale.gapDomain],([e,t])=>n.setDomain(e,t)):`domain`in i.scale&&r(t+`:domain`,()=>i.scale.domain,e=>n.setDomain(e),!0),`viewport`in i.scale){let e=r(t+`:viewport`,()=>i.scale.viewport,e=>n.setViewport(e));e.equals=Object.is}`range`in i.scale&&r(t+`:range`,()=>i.scale.range,e=>n.setRange(e),!0),i.scale.gapEnabled&&(r(t+`:gapPositions`,()=>i.scale.gapPositions,e=>n.setGapPositions(e)),r(t+`:gapWidth`,()=>i.scale.gapWidth,e=>n.setGapWidth(e)))}r&&`value`in i&&(e(t+`:value`,()=>i.value,e=>r.set(e),!0,sc(i)).equals=_u)}function Eu(e){let t=0;for(let n of e){let e=n.read();!(n.skipUndefined&&e===void 0)&&!n.equals(n.value,e)&&(n.write(e),n.value=e,t++)}return t}function Du(e,t){let n=t.unitView?.paramRuntime;if(!n)return 0;let r=0;for(let[i,a]of Object.entries(e.handle.selections??{})){let o=lc(t,i),s=n.findValue(o?.param??i);if(s){if(a.type==`single`){let t=s.uniqueId??0;e.selections.get(i)!==t&&(a.set(t),r++,e.selections.set(i,t))}else if(a.type==`multi`){let n=o&&t.encoders[o.input],c=n&&(n.categoryIndexer??n.scale.props.domainIndexer),l=e.selections.get(i);if(l?.value===s&&l.indexer===c)continue;let u=Uint32Array.from(o?s.values.values().map(c):s.data.keys());Ou(l?.ids,u)||(a.set(u),r++),e.selections.set(i,{value:s,indexer:c,ids:u})}else if(a.type==`interval`){let t=e.selections.get(i);if(t===s||(e.selections.set(i,s),a.components.every(e=>ee(t?.intervals[e]??null,s.intervals?.[e]??null))))continue;a.set(Object.fromEntries(a.components.map(e=>[e,s.intervals?.[e]??null]))),r++}}}return r}function Ou(e,t){return!(e instanceof Uint32Array)||e.length!=t.length?!1:e.every((e,n)=>e==t[n])}function ku(e){if(e.data){let t=e.placementIndex?.data;return t?{...e.data,placementIndex:t}:e.data}let t={};for(let[n,r]of Object.entries(e.channels)){let e=Mu(r);e!==void 0&&(t[n]=e)}for(let[n,r]of Object.entries(e.inputs??{}))t[n]=r.data;return e.placementIndex?.data&&(t.__placementIndex=e.placementIndex.data),t}function Au(e,t){let n=e=>e instanceof Uint8Array||e instanceof Uint16Array?e.BYTES_PER_ELEMENT:void 0;return Object.entries(t).some(([t,r])=>n(e[t])!==n(r))}function ju(e){if(e){if(ArrayBuffer.isView(e.data)||Array.isArray(e.data))return e.data;if(typeof e.value==`string`)return e.value}}function Mu(e){let t=ju(e);if(t!==void 0)return t;for(let t of e.conditions??[]){if(!t.channel)continue;let e=ju(t.channel);if(e!==void 0)return e}}async function Nu(e,t){let n=t.mimeType??`image/png`;if(n!=`image/png`)throw Error(`Unsupported raster export MIME type: ${n}`);let r=e.getLogicalCanvasSize(),i=t.logicalWidth??r.width,a=t.logicalHeight??r.height,o=t.pixelRatio??e.getDevicePixelRatio(),s=Fu(e,i,a,o);try{let r=T({viewRoot:t.viewRoot,logicalWidth:i,logicalHeight:a,pixelRatio:o});return e.renderLayoutToTarget(r,s,du(t.clearColor)),await s.handle.onSubmittedWorkDone(),Iu(s.canvas,n)}finally{s.handle.destroy()}}async function Pu(e,t){let n=Fu(e,t.logicalWidth,t.logicalHeight,t.pixelRatio);try{let r=document.createElement(`canvas`).getContext(`2d`);if(!r)throw new D(`Unable to initialize a WebGPU SVG crop context.`);let i=T(t);for(let a of t.runs)e.renderLayoutToTarget(i,n,uu,{markPredicate:e=>a.marks.has(e),applyViewOpacity:!1,pixelOffset:0}),await n.handle.onSubmittedWorkDone(),Ee(a,n.canvas,r,t.pixelRatio)}finally{n.handle.destroy()}}function Fu(e,t,n,r){try{return e.createExportTarget(t,n,r)}catch(e){throw new D(`Unable to initialize a detached WebGPU export target.`,{cause:e})}}function Iu(e,t){return new Promise((n,r)=>{e.toBlob(e=>{e?n(e):r(Error(`WebGPU could not encode the raster export.`))},t)})}var Lu=class e{constructor(e,t=0,n){if(e instanceof DataView)this._view=e;else if(e instanceof ArrayBuffer)this._view=new DataView(e);else if(ArrayBuffer.isView(e))this._view=new DataView(e.buffer,e.byteOffset,e.byteLength);else throw TypeError(`OpenType data must be an ArrayBuffer or view.`);let r=n??this._view.byteLength-t;if(!Number.isInteger(t)||!Number.isInteger(r)||t<0||r<0||t+r>this._view.byteLength)throw RangeError(`OpenType reader range is outside the buffer.`);this._start=t,this._length=r,this._position=0}get offset(){return this._position}get length(){return this._length}get remaining(){return this._length-this._position}_ensure(e){if(!Number.isInteger(e)||e<0||this._position+e>this._length)throw RangeError(`Unexpected end of OpenType data.`)}seek(e){if(!Number.isInteger(e)||e<0||e>this._length)throw RangeError(`OpenType seek is outside the table.`);this._position=e}skip(e){this._ensure(e),this._position+=e}slice(t,n){if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||n<0||t+n>this._length)throw RangeError(`OpenType table range is outside the buffer.`);return new e(this._view,this._start+t,n)}uint8(){return this._ensure(1),this._view.getUint8(this._start+this._position++)}int8(){return this._ensure(1),this._view.getInt8(this._start+this._position++)}uint16(){this._ensure(2);let e=this._view.getUint16(this._start+this._position,!1);return this._position+=2,e}int16(){this._ensure(2);let e=this._view.getInt16(this._start+this._position,!1);return this._position+=2,e}uint32(){this._ensure(4);let e=this._view.getUint32(this._start+this._position,!1);return this._position+=4,e}tag(){return String.fromCharCode(this.uint8(),this.uint8(),this.uint8(),this.uint8())}bytes(e){this._ensure(e);let t=new Uint8Array(this._view.buffer,this._view.byteOffset+this._start+this._position,e);return this._position+=e,t}},Ru=1,zu=2,Bu=4,Vu=8,Hu=16,Uu=32,Wu=64,Gu=128,Ku=2,qu=9;function Ju(){return{firstPlacement:0,firstAdvance:0,secondPlacement:0,secondAdvance:0}}function Yu(e,t){e.firstPlacement+=t.firstPlacement,e.firstAdvance+=t.firstAdvance,e.secondPlacement+=t.secondPlacement,e.secondAdvance+=t.secondAdvance}function $(e,t){return e.slice(t,e.length-t)}function Xu(e,t){let n={placement:0,advance:0};return t&Ru&&(n.placement=e.int16()),t&zu&&e.int16(),t&Bu&&(n.advance=e.int16()),t&Vu&&e.int16(),t&Hu&&e.uint16(),t&Uu&&e.uint16(),t&Wu&&e.uint16(),t&Gu&&e.uint16(),n}function Zu(e,t){return{firstPlacement:e.placement,firstAdvance:e.advance,secondPlacement:t.placement,secondAdvance:t.advance}}function Qu(e,t){let n=$(e,t),r=n.uint16();if(r===1){let e=Array.from({length:n.uint16()},()=>n.uint16());return{indexOf(t){let n=0,r=e.length-1;for(;n<=r;){let i=n+r>>>1,a=e[i];if(t<a)r=i-1;else if(t>a)n=i+1;else return i}return-1},glyphAt(t){return e[t]}}}if(r===2){let e=Array.from({length:n.uint16()},()=>({start:n.uint16(),end:n.uint16(),startIndex:n.uint16()}));return{indexOf(t){for(let n of e){if(t<n.start)return-1;if(t<=n.end)return n.startIndex+t-n.start}return-1},glyphAt(t){for(let n of e){let e=n.end-n.start+1;if(t>=n.startIndex&&t<n.startIndex+e)return n.start+t-n.startIndex}}}}throw Error(`Unsupported OpenType coverage format ${r}.`)}function $u(e,t){let n=$(e,t),r=n.uint16();if(r===1){let e=n.uint16(),t=Array.from({length:n.uint16()},()=>n.uint16());return n=>t[n-e]??0}if(r===2){let e=Array.from({length:n.uint16()},()=>({start:n.uint16(),end:n.uint16(),classId:n.uint16()}));return t=>{for(let n of e){if(t<n.start)return 0;if(t<=n.end)return n.classId}return 0}}throw Error(`Unsupported OpenType class definition format ${r}.`)}function ed(e){let t=e.uint16(),n=e.uint16(),r=e.uint16(),i=e.uint16(),a=Array.from({length:i},()=>e.uint16()),o=Qu(e,t),s=new Map;for(let t=0;t<i;t++){let i=o.glyphAt(t);if(i===void 0)throw Error(`GPOS pair set has no matching coverage glyph.`);let c=$(e,a[t]),l=new Map;for(let e=0,t=c.uint16();e<t;e++){let e=c.uint16(),t=Xu(c,n),i=Xu(c,r);l.set(e,Zu(t,i))}s.set(i,l)}return(e,t)=>s.get(e)?.get(t)??null}function td(e){let t=e.uint16(),n=e.uint16(),r=e.uint16(),i=e.uint16(),a=e.uint16(),o=e.uint16(),s=e.uint16(),c=o*s;if(!Number.isSafeInteger(c)||c>1e6)throw Error(`GPOS pair-class matrix is unreasonably large.`);let l=Array.from({length:c},()=>Zu(Xu(e,n),Xu(e,r))),u=Qu(e,t),d=$u(e,i),f=$u(e,a);return(e,t)=>{if(u.indexOf(e)<0)return null;let n=d(e),r=f(t);if(n>=o||r>=s)throw Error(`GPOS pair references an invalid glyph class.`);return l[n*s+r]}}function nd(e){let t=e.uint16();if(t===1)return ed(e);if(t===2)return td(e);throw Error(`Unsupported GPOS pair adjustment format ${t}.`)}function rd(e){let t=e.uint16(),n=Array.from({length:t},()=>({tag:e.tag(),offset:e.uint16()})),r=n.find(e=>e.tag===`latn`)??n.find(e=>e.tag===`DFLT`)??n[0];if(!r)return[];let i=$(e,r.offset),a=i.uint16(),o=i.uint16(),s=Array.from({length:o},()=>(i.tag(),i.uint16())),c=a||s[0];if(!c)return[];let l=$(i,c);l.uint16();let u=l.uint16(),d=Array.from({length:l.uint16()},()=>l.uint16());return u!==65535&&d.unshift(u),d}function id(e,t){let n=e.uint16(),r=Array.from({length:n},()=>({tag:e.tag(),offset:e.uint16()})),i=new Set(t),a=[];for(let t=0;t<r.length;t++){let n=r[t];if(n.tag!==`kern`||!i.has(t))continue;let o=$(e,n.offset);o.uint16();let s=o.uint16();for(let e=0;e<s;e++)a.push(o.uint16())}return a}function ad(e){let t=e.uint16(),n=e.uint16();if(t!==1||n!==0&&n!==1)throw Error(`Unsupported GPOS table version.`);let r=e.uint16(),i=e.uint16(),a=e.uint16();n===1&&e.uint32();let o=rd($(e,r)),s=id($(e,i),o);if(s.length===0)return null;let c=$(e,a),l=c.uint16(),u=Array.from({length:l},()=>c.uint16()),d=s.map(e=>{let t=u[e];if(t===void 0)throw Error(`GPOS kern feature references a missing lookup.`);let n=$(c,t),r=n.uint16();n.uint16();let i=Array.from({length:n.uint16()},()=>n.uint16()).map(e=>{let t=$(n,e);if(r===Ku)return nd(t);if(r===qu){let e=t.uint16(),n=t.uint16(),r=t.uint32();if(e!==1||n!==Ku)throw Error(`Unsupported GPOS extension positioning.`);return nd($(t,r))}throw Error(`Unsupported GPOS kern lookup type ${r}.`)});return(e,t)=>{for(let n of i){let r=n(e,t);if(r)return r}return null}});return(e,t)=>{let n=Ju();for(let r of d){let i=r(e,t);i&&Yu(n,i)}return n}}function od(e){if(e.uint16()!==0)return null;let t=e.uint16(),n=new Map;for(let r=0;r<t;r++){let t=e.offset;e.uint16();let r=e.uint16(),i=e.uint16(),a=i>>8,o=!!(i&1),s=!!(i&2),c=!!(i&4),l=!!(i&8);if(a===0&&o&&!s&&!c){let t=e.uint16();e.skip(6);for(let r=0;r<t;r++){let t=e.uint16(),r=e.uint16(),i=e.int16(),a=t*65536+r;n.set(a,l?i:(n.get(a)??0)+i)}}if(r<6||t+r>e.length)throw RangeError(`Legacy kern subtable exceeds its table.`);e.seek(t+r)}return n.size===0?null:(e,t)=>({firstPlacement:0,firstAdvance:n.get(e*65536+t)??0,secondPlacement:0,secondAdvance:0})}function sd(e,t){let n=t.get(`GPOS`);if(n){let t=ad(e.slice(n.offset,n.length));if(t)return t}let r=t.get(`kern`);if(r){let t=od(e.slice(r.offset,r.length));if(t)return t}return()=>Ju()}var cd=1,ld=2,ud=4,dd=8,fd=16,pd=32,md=1,hd=2,gd=4,_d=8,vd=32,yd=64,bd=128,xd=256,Sd=2048,Cd=4096;function wd(e){let t=e.uint32();if(t===1330926671)throw Error(`CFF OpenType fonts are not supported by this PoC.`);if(t!==65536&&t!==1953658213)throw Error(`Expected an SFNT TrueType font.`);let n=e.uint16();e.skip(6);let r=new Map;for(let t=0;t<n;t++){let t=e.tag();e.skip(4);let n=e.uint32(),i=e.uint32();r.set(t,{offset:n,length:i})}return r}function Td(e,t,n){let r=t.get(n);if(!r)throw Error(`TrueType font is missing the ${n} table.`);return e.slice(r.offset,r.length)}function Ed(e){e.uint16();let t=e.uint16(),n=[];for(let r=0;r<t;r++)n.push({platformId:e.uint16(),encodingId:e.uint16(),offset:e.uint32()});let r=new Map([[`3-10`,0],[`0-4`,1],[`3-1`,2],[`0-3`,3],[`0-6`,4]]);n.sort((e,t)=>(r.get(`${e.platformId}-${e.encodingId}`)??100)-(r.get(`${t.platformId}-${t.encodingId}`)??100));for(let t of n){if(t.offset+2>e.length)continue;let n=e.slice(t.offset,e.length-t.offset),r=n.uint16();if(r===4)return Dd(n);if(r===12)return Od(n)}throw Error(`TrueType font has no supported Unicode cmap table.`)}function Dd(e){let t=e.uint16();if(t>e.length)throw RangeError(`TrueType cmap format 4 exceeds its table.`);e.uint16();let n=e.uint16()/2;e.skip(6);let r=Array.from({length:n},()=>e.uint16());e.uint16();let i=Array.from({length:n},()=>e.uint16()),a=Array.from({length:n},()=>e.int16()),o=e.offset,s=Array.from({length:n},()=>e.uint16());return c=>{for(let l=0;l<n;l++){if(c>r[l])continue;if(c<i[l])return 0;if(s[l]===0)return c+a[l]&65535;let n=o+l*2+s[l]+(c-i[l])*2;if(n+2>t)throw RangeError(`TrueType cmap glyph index is out of range.`);let u=e.offset;e.seek(n);let d=e.uint16();return e.seek(u),d!==0&&(d=d+a[l]&65535),d}return 0}}function Od(e){if(e.uint16(),e.uint32()>e.length)throw RangeError(`TrueType cmap format 12 exceeds its table.`);e.uint32();let t=e.uint32(),n=Array.from({length:t},()=>({start:e.uint32(),end:e.uint32(),glyphId:e.uint32()}));return e=>{let t=0,r=n.length-1;for(;t<=r;){let i=t+r>>>1,a=n[i];if(e<a.start)r=i-1;else if(e>a.end)t=i+1;else return a.glyphId+e-a.start}return 0}}function kd(e,t){let n=Array.from({length:t},()=>e.uint16()),r=n.at(-1)+1;e.skip(e.uint16());let i=[];for(;i.length<r;){let t=e.uint8();if(i.push(t),t&dd){let n=e.uint8();for(let e=0;e<n;e++)i.push(t)}}if(i.length!==r)throw Error(`TrueType glyph flag repetition exceeds point count.`);let a=[],o=0;for(let t of i){if(t&ld){let n=e.uint8();o+=t&fd?n:-n}else t&fd||(o+=e.int16());a.push(o)}let s=[],c=0;for(let t of i){if(t&ud){let n=e.uint8();c+=t&pd?n:-n}else t&pd||(c+=e.int16());s.push(c)}let l=[],u=0;for(let e of n){let t=[];for(let n=u;n<=e;n++)t.push({x:a[n],y:s[n],onCurve:!!(i[n]&cd)});l.push(t),u=e+1}return l}function Ad(e){return e.flatMap(e=>e)}function jd(e,t,n,r){let[i,a,o,s]=t;return e.map(e=>e.map(e=>({x:Math.round(i*e.x+o*e.y+n),y:Math.round(a*e.x+s*e.y+r),onCurve:e.onCurve})))}function Md(e){let t=new Lu(e),n=wd(t),r=Td(t,n,`head`);r.skip(18);let i=r.uint16();r.skip(30);let a=r.int16();if(i<16||i>16384)throw Error(`TrueType unitsPerEm is outside the valid range.`);if(a!==0&&a!==1)throw Error(`Unsupported TrueType loca offset format.`);let o=Td(t,n,`maxp`);o.skip(4);let s=o.uint16(),c=Td(t,n,`hhea`);c.skip(4);let l=c.int16(),u=c.int16(),d=c.int16();c.skip(24);let f=c.uint16();if(f<1||f>s)throw Error(`Invalid TrueType horizontal metric count.`);let p=Td(t,n,`hmtx`),m=new Uint16Array(s),h=new Int16Array(s),g=0;for(let e=0;e<f;e++)g=p.uint16(),m[e]=g,h[e]=p.int16();for(let e=f;e<s;e++)m[e]=g,h[e]=p.int16();let _=Td(t,n,`loca`),v=new Uint32Array(s+1);for(let e=0;e<=s;e++)v[e]=a===0?_.uint16()*2:_.uint32();let y=Td(t,n,`glyf`);if(v[s]>y.length)throw RangeError(`TrueType glyph locations exceed the glyf table.`);let b=Ed(Td(t,n,`cmap`)),x=sd(t,n),S=new Map;function C(e,t=0){if(e>=s)throw RangeError(`TrueType cmap refers to a missing glyph.`);if(t>32)throw Error(`TrueType composite glyph nesting is too deep.`);let n=S.get(e);if(n)return n;let r=v[e],i=v[e+1]-r,a;if(i===0)a={glyphId:e,advanceWidth:m[e],leftSideBearing:h[e],bounds:null,contours:[]};else{let n=y.slice(r,i),o=n.int16(),s={xMin:n.int16(),yMin:n.int16(),xMax:n.int16(),yMax:n.int16()},c;if(o>=0)c=o===0?[]:kd(n,o);else{c=[];let e=[],r;do{r=n.uint16();let i=n.uint16(),a,o;r&md?r&hd?(a=n.int16(),o=n.int16()):(a=n.uint16(),o=n.uint16()):r&hd?(a=n.int8(),o=n.int8()):(a=n.uint8(),o=n.uint8());let s=[1,0,0,1];r&_d?(s[0]=n.int16()/16384,s[3]=s[0]):r&yd?(s[0]=n.int16()/16384,s[3]=n.int16()/16384):r&bd&&(s[0]=n.int16()/16384,s[1]=n.int16()/16384,s[2]=n.int16()/16384,s[3]=n.int16()/16384);let l=C(i,t+1),u=Ad(l.contours),d,f;if(r&hd)!(r&Cd)&&(r&Sd||s[0]!==1||s[1]!==0||s[2]!==0||s[3]!==1)?(d=s[0]*a+s[2]*o,f=s[1]*a+s[3]*o):(d=a,f=o),r&gd&&(d=Math.round(d),f=Math.round(f));else{let t=e[a],n=u[o];if(!t||!n)throw Error(`TrueType composite point attachment is invalid.`);let r=s[0]*n.x+s[2]*n.y,i=s[1]*n.x+s[3]*n.y;d=t.x-r,f=t.y-i}let p=jd(l.contours,s,d,f);c.push(...p),e.push(...Ad(p))}while(r&vd);r&xd&&n.skip(n.uint16())}a={glyphId:e,advanceWidth:m[e],leftSideBearing:h[e],bounds:s,contours:c}}return S.set(e,a),a}function w(e){return C(b(e))}return{unitsPerEm:i,ascender:l,descender:u,lineGap:d,glyphCount:s,getGlyph:w,getPairAdjustment:x}}function Nd(e,t,n){let r=e.getPairAdjustment(t,n);return r.firstAdvance+r.secondAdvance}function Pd(e,t,n,r=0){let i=0,a,o=0;for(let n of t){let t=e.getGlyph(n);i+=t.advanceWidth,a&&(i+=Nd(e,a.glyphId,t.glyphId)),a=t,o++}return i*n/e.unitsPerEm+Math.max(0,o-1)*r}function Fd(e,t){return{x:(e.x+t.x)*.5,y:(e.y+t.y)*.5,onCurve:!0}}function Id(e){return Object.is(e,-0)?`0`:String(e)}function Ld(e){return`${Id(e.x)} ${Id(-e.y)}`}function Rd(e){if(e.length===0)throw Error(`TrueType contours must contain points.`);let t=[];for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t.push(r),!r.onCurve&&!i.onCurve&&t.push(Fd(r,i))}let n=t.findIndex(e=>e.onCurve);if(n<0)throw Error(`TrueType contour has no implied on-curve point.`);let r=[`M${Ld(t[n])}`],i=1;for(;i<t.length;){let e=t[(n+i)%t.length];if(e.onCurve)r.push(`L${Ld(e)}`),i++;else{let a=t[(n+i+1)%t.length];if(!a.onCurve)throw Error(`TrueType off-curve point lacks an endpoint.`);r.push(`Q${Ld(e)} ${Ld(a)}`),i+=2}}return r.push(`Z`),r.join(``)}function zd(e){return e.contours.length===0?null:e.contours.map(Rd).join(``)}function Bd(e){let t=Md(e),n=Array(128),r=new Map,i=Array(t.glyphCount);function a(e){let n=t.getGlyph(e),r=i[n.glyphId];return r===void 0&&(r=zd(n),i[n.glyphId]=r),Object.freeze({codePoint:e,glyphId:n.glyphId,advanceWidth:n.advanceWidth,leftSideBearing:n.leftSideBearing,bounds:n.bounds?Object.freeze({...n.bounds}):null,path:r})}function o(e){let t=typeof e==`number`?e:e.codePointAt(0);if(t===void 0||!Number.isInteger(t))throw TypeError(`A glyph requires a Unicode character or code point.`);let i=t>=0&&t<128,o=i?n[t]:r.get(t);return o===void 0&&(o=a(t),i?n[t]=o:r.set(t,o)),o}let s=t.getGlyph(`H`.codePointAt(0)).bounds?.yMax??t.ascender;return Object.freeze({unitsPerEm:t.unitsPerEm,ascender:t.ascender,descender:t.descender,lineGap:t.lineGap,capHeight:s,glyphCount:t.glyphCount,getGlyph:o,getPairAdjustment:t.getPairAdjustment})}var Vd=new Map;function Hd(e){let t=String(e),n=Vd.get(t);return n||(n=fetch(e).then(async e=>{if(!e.ok)throw Error(`Could not load TrueType font ${t}: ${e.status}.`);return Bd(await e.arrayBuffer())}),Vd.set(t,n),n.catch(()=>Vd.delete(t))),n}function Ud(e,t,n){let r=0;for(let i of t.split(`
`))r=Math.max(r,Pd(e,i,n));return r}var Wd=new URL(new URL(`DefaultFont-DwM7drq1.ttf`,import.meta.url).href,``+import.meta.url);function Gd(){return Hd(Wd)}var Kd=`https://raw.githubusercontent.com/google/fonts/f6b2b7e8545e086ad3f821af21895d732b6485cf/ofl/`,qd=new Map([[`Indie Flower`,`normal`,400,`indieflower/v24/m8JVjfNVeKWVnh3QMuKkFcZlbkGA1dM.ttf`],[`Lato`,`normal`,400,Kd+`lato/Lato-Regular.ttf`],[`Lato`,`italic`,400,Kd+`lato/Lato-Italic.ttf`],[`Lato`,`normal`,600,Kd+`lato/Lato-SemiBold.ttf`],[`Lato`,`normal`,700,Kd+`lato/Lato-Bold.ttf`],[`Lato`,`italic`,700,Kd+`lato/Lato-BoldItalic.ttf`],[`Lato`,`normal`,900,Kd+`lato/Lato-Black.ttf`],[`Lobster`,`normal`,400,`lobster/v32/neILzCirqoswsqX9_oWsNKEy.ttf`],[`Oswald`,`normal`,400,`oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs1_FvgUFoYgaQ.ttf`],[`Oswald`,`normal`,700,`oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs1xZogUFoYgaQ.ttf`],[`Radley`,`normal`,400,`radley/v24/LYjDdGzinEIjCN19oAlCpVo.ttf`],[`Roboto Condensed`,`normal`,700,`robotocondensed/v31/ieVo2ZhZI2eCN5jzbjEETS9weq8-_d6T_POl0fRJeyVVpfBJ73tBKQ.ttf`],[`Source Sans Pro`,`normal`,400,`sourcesanspro/v23/6xK3dSBYKcSV-LCoeQqfX1RYOo3aP6TimDc.ttf`],[`Source Sans Pro`,`normal`,700,`sourcesanspro/v23/6xKydSBYKcSV-LCoeQqfX1RYOo3ig4vAkB1p_8E.ttf`],[`Teko`,`normal`,400,`teko/v23/LYjYdG7kmE0gV69VVPPdFl06VN8XG7Sy3TSEvw.ttf`]].map(([e,t,n,r])=>[Jd(String(e),String(t),Number(n)),String(r).startsWith(`https://`)?String(r):`https://fonts.gstatic.com/s/`+r]));function Jd(e,t,n){return JSON.stringify([e,t,n])}function Yd(e){let t=new Map;for(let n of e){if(typeof n.family!=`string`||n.family.trim()===``)throw Error(`Font catalog families must be non-empty strings.`);let e=n.style??`normal`;if(e!==`normal`&&e!==`italic`)throw Error(`Unsupported font catalog style for ${n.family}: ${e}.`);let r=n.weight??400;if(!Number.isInteger(r)||r<1||r>1e3)throw Error(`Font catalog weight for ${n.family} must be an integer from 1 to 1000.`);if(!(n.source instanceof URL||typeof n.source==`string`&&n.source.trim()!==``))throw Error(`Font catalog source for ${n.family} must be a non-empty URL.`);let i=Jd(n.family,e,r);if(t.has(i))throw Error(`Duplicate font catalog entry for ${n.family} ${e} ${r}.`);t.set(i,n.source)}return t}function Xd(e){if(e.implicitFamily&&e.style==`normal`&&e.weight==400)return;let t=e.implicitFamily?`Lato`:e.family,n=qd.get(Jd(String(t),e.style,e.weight));if(!n)throw Error(`No WebGPU TrueType font is available for ${t} ${e.style} ${e.weight}.`);return n}function Zd(e=[]){let t=Yd(e);return e=>{if(e.implicitFamily&&e.style===`normal`&&e.weight===400)return Gd();let n=e.implicitFamily?`Lato`:e.family,r=Jd(String(n),e.style,e.weight);return Hd(t.get(r)??Xd(e))}}var Qd=class{constructor(e,t){this.prepareFont=e,this.provisionalProvider=t,this.entries=new d([],JSON.stringify),this.pending=[]}requestFont(e){return this.#e(e).measurement}getPreparedFont(e){return this.entries.get($d(e))?.outlineFont}async waitUntilReady(){await Promise.all(this.pending)}#e(e){let t=$d(e),n=this.entries.get(t);if(!n){let r=this.provisionalProvider.requestFont(e);n={outlineFont:void 0,measurement:void 0};let i=n;n.measurement={measureWidth:(e,t)=>i.outlineFont?Ud(i.outlineFont,e,t):r.measureWidth(e,t),getHeight:e=>i.outlineFont?(i.outlineFont.capHeight-i.outlineFont.descender)/i.outlineFont.unitsPerEm*e:r.getHeight(e)},this.entries.set(t,n),this.pending.push(this.prepareFont(t).then(e=>{i.outlineFont=e}))}return n}};function $d(e){let t=e.font==null||e.font.toLowerCase()==`sans-serif`;return{family:t?void 0:e.font,style:e.fontStyle??`normal`,weight:be(e.fontWeight??`normal`),implicitFamily:t}}async function ef(e){let t=new xu(e);try{await t.initialize()}catch(e){throw t.finalize(),e}let n=Promise.resolve(),r=e=>{let t=n.then(e);return n=t.catch(()=>{}),t},i=Zd(e.fontCatalog),a,o=()=>(a??=xe(e.container.ownerDocument),a);return{surface:t,textMetrics:new Qd(i,{requestFont:e=>o().requestFont(e),waitUntilReady:()=>o().waitUntilReady()}),glHelper:void 0,createRenderCoordinator:e=>new fu({...e,surface:t}),createCellIndexResolver:e=>ye(e,(e,n,r)=>{let i=me(n,r,t.getDevicePixelRatio());return i.x-=ge,i.y-=ge,i}),readPickingId:(e,n)=>t.pick(e,n),exportCanvas:()=>{throw Error(`Synchronous canvas export is unavailable with WebGPU. Use imageExport.raster() instead.`)},exportRaster:e=>r(()=>Nu(t,e)),rasterizeSvgRuns:e=>r(()=>Pu(t,e))}}export{ef as createWebGpuRenderingBackend};