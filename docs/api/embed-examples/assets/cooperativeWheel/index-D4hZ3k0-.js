const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/blosc-Bw1wzziH.js","assets/chunk-INHXZS53-DAOLzMPX.js","assets/lz4-DnR4beKF.js","assets/zstd-CGD_7wnU.js","assets/figWigMetadataSourceAdapter-DtXsktGy.js","assets/url-CRk7ODOu.js","assets/tableMetadataSourceAdapter-CwF1u-2r.js","assets/dataUtils-CxvglcIr.js","assets/vega-time-D6clSglG.js","assets/dataSource-KgupIXO3.js","assets/deepEqual-DuOuvFTY.js","assets/dist-BIKKrTwm.js","assets/esm-wsjojbjc.js","assets/__vite-browser-external-TtGlo6oh.js","assets/rolldown-runtime-XKyaHtl9.js","assets/SharedReadCache-BrZ1JLec.js","assets/inflate-B3n3Ag5Y.js","assets/debug-FvpklI3o.js","assets/block-wVyH06lB.js","assets/triangleProjection-KcwfeEE0.js","assets/specError-pi4Nx1Gi.js","assets/viewSelectors-ZUNrPVNn.js","assets/clipOptions-DadVLVHq.js","assets/warning-1IfqR_SW.js","assets/containerView-CQ6e-amR.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"../rolldown-runtime-XKyaHtl9.js";/* empty css               */import{A as r,B as i,C as a,D as o,E as s,F as c,G as l,H as u,I as d,J as f,L as p,M as m,N as h,O as g,P as _,Q as v,R as y,S as b,T as x,V as S,X as C,Y as w,Z as T,_ as ee,a as te,at as E,b as D,ct as ne,d as re,f as ie,g as O,h as ae,i as oe,j as se,k as ce,l as le,lt as ue,m as de,n as fe,o as pe,ot as me,p as he,r as ge,rt as _e,st as ve,u as ye,ut as be,v as xe,w as Se,x as Ce,y as we,z as Te}from"../registerCoreLazySources-CtsbF42w.js";import{a as k,c as A,i as Ee,l as De,n as Oe,o as ke,r as j,s as Ae,t as M}from"../lit-Dxc_Clhk.js";import{G as je,H as Me,q as Ne}from"../vega-time-D6clSglG.js";import{$n as Pe,At as Fe,Ct as Ie,Dt as Le,Et as Re,Hn as ze,It as Be,Nt as Ve,Ot as He,Pt as Ue,St as We,Tt as Ge,Un as Ke,Wn as qe,Y as Je,Yn as Ye,_t as Xe,an as Ze,ar as Qe,bt as $e,cn as et,d as tt,fn as nt,fr as rt,gt as it,in as at,ir as ot,lr as st,m as ct,on as lt,or as ut,pn as dt,pt as ft,vn as pt,wt as mt,yt as ht}from"../triangleProjection-KcwfeEE0.js";import{m as gt,p as _t}from"../dataUtils-CxvglcIr.js";import{c as vt,l as yt}from"../scaleNull-ChHatE5R.js";import{b as bt,c as xt,u as St,v as Ct}from"../rasterization-LnQtzC8n.js";import{A as wt,F as Tt,N as Et,U as Dt,_ as Ot,a as kt,c as At,f as jt,g as Mt,h as Nt,i as Pt,j as Ft,m as It,n as Lt,p as Rt,r as zt,s as Bt,t as Vt,w as Ht,y as Ut}from"../viewSelectors-ZUNrPVNn.js";import{t as Wt}from"../dataSource-KgupIXO3.js";import{i as Gt,o as Kt,r as qt}from"../clipOptions-DadVLVHq.js";import{n as Jt,r as Yt,t as Xt}from"../url-CRk7ODOu.js";import{r as Zt,t as Qt}from"../containerView-CQ6e-amR.js";import{t as $t}from"../debounce-767m7zMq.js";import{n as en,t as tn}from"../coordinates-BMtvxqLW.js";import{t as nn}from"../search-C7jfE_Hn.js";import{t as rn}from"../src-BDL_UGKb.js";import{$ as an,A as on,B as sn,C as cn,D as ln,E as un,F as dn,G as fn,H as pn,I as mn,J as hn,K as gn,L as _n,M as vn,N as yn,O as N,P as bn,Q as xn,R as Sn,S as Cn,T as wn,U as Tn,V as En,W as Dn,X as On,Y as kn,Z as An,_ as jn,a as Mn,b as Nn,c as Pn,d as Fn,f as In,g as Ln,h as Rn,i as zn,j as Bn,k as Vn,m as Hn,n as P,o as Un,p as Wn,q as Gn,r as Kn,s as qn,t as Jn,u as Yn,v as Xn,w as Zn,x as Qn,y as $n,z as er}from"../fontawesome-svg-core-E4xgn3Ip.js";import{_ as tr,a as nr,c as rr,d as ir,f as ar,g as or,h as sr,i as cr,l as lr,m as ur,n as dr,o as fr,p as pr,r as mr,s as hr,t as gr,u as _r,v as vr,y as yr}from"../tableMetadataSourceAdapter-CwF1u-2r.js";import{t as br}from"../__vite-browser-external-TtGlo6oh.js";import{r as xr,t as Sr}from"../performanceProfiler-t6gLo5-8.js";var Cr=Array.prototype,wr=Cr.slice;Cr.map;function Tr(e){return()=>e}function Er(e,t,n){let r;for(;;){let i=je(e,t,n);if(i===r||i===0||!isFinite(i))return[e,t];i>0?(e=Math.floor(e/i)*i,t=Math.ceil(t/i)*i):i<0&&(e=Math.ceil(e*i)/i,t=Math.floor(t*i)/i),r=i}}function Dr(e){return Math.max(1,Math.ceil(Math.log(be(e))/Math.LN2)+1)}function Or(){var e=yt,t=ue,n=Dr;function r(r){Array.isArray(r)||(r=Array.from(r));var i,a=r.length,o,s,c=Array(a);for(i=0;i<a;++i)c[i]=e(r[i],i,r);var l=t(c),u=l[0],d=l[1],f=n(c,u,d);if(!Array.isArray(f)){let e=d,n=+f;if(t===ue&&([u,d]=Er(u,d,n)),f=Ne(u,d,n),f[0]<=u&&(s=je(u,d,n)),f[f.length-1]>=d){if(e>=d&&t===ue){let e=je(u,d,n);isFinite(e)&&(e>0?d=(Math.floor(d/e)+1)*e:e<0&&(d=(Math.ceil(d*-e)+1)/-e))}else f.pop()}}for(var p=f.length,m=0,h=p;f[m]<=u;)++m;for(;f[h-1]>d;)--h;(m||h<p)&&(f=f.slice(m,h),p=h-m);var g=Array(p+1),_;for(i=0;i<=p;++i)_=g[i]=[],_.x0=i>0?f[i-1]:u,_.x1=i<p?f[i]:d;if(isFinite(s)){if(s>0)for(i=0;i<a;++i)(o=c[i])!=null&&u<=o&&o<=d&&g[Math.min(p,Math.floor((o-u)/s))].push(r[i]);else if(s<0){for(i=0;i<a;++i)if((o=c[i])!=null&&u<=o&&o<=d){let e=Math.floor((u-o)*s);g[Math.min(p,e+(f[e]<=o))].push(r[i])}}}else for(i=0;i<a;++i)(o=c[i])!=null&&u<=o&&o<=d&&g[rt(f,o,0,p)].push(r[i]);return g}return r.value=function(t){return arguments.length?(e=typeof t==`function`?t:Tr(t),r):e},r.domain=function(e){return arguments.length?(t=typeof e==`function`?e:Tr([e[0],e[1]]),r):t},r.thresholds=function(e){return arguments.length?(n=typeof e==`function`?e:Tr(Array.isArray(e)?wr.call(e):e),r):n},r}function kr(e){return((e*=2)<=1?e*e:--e*(2-e)+1)/2}function Ar(e){return(2**(-10*e)-.0009765625)*1.0009775171065494}function jr(e){return 1-Ar(e)}var Mr=`data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%20fill-rule='evenodd'%20clip-rule='evenodd'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-miterlimit='1.5'%3e%3cpath%20d='M4.7%2021.2s.4%202.3%201.3%203.6C7%2026%209.8%2028%209.8%2028s3.4-2.6%206.4-8.5c0%200%201%20.1%201.9-.4.9-.6.8-.4%201-1.2%200%200%202.9.5%206.6%200%202.1-.3%204.3-1%206.2-2.5%200%200-1.1-1.7-2.5-5.1-.5-1.3-2-1.8-4.6-4.6l-8.2%208.6-11.9%206.9z'%20fill-opacity='.1'/%3e%3cpath%20d='M12.7%2014.8s-4-1.8-12%202.7c0%200%201%203.7%202.5%205.3%201.4%201.5%202.3%203.6%204.6%204.6%200%200%204.7-3%206.9-9.2l3-2s4.7%202.8%2012.6-1.6c0%200-.6-3.3-3-6-2.6-3-3.8-4.7-3.8-4.7s-4.1%202.3-7.5%209.3l-3.3%201.6z'%20fill='%237fbbdd'/%3e%3cpath%20d='M12.4%2015.5c-.7-.5-2.4-.8-4.4-.4-2%20.4-4%201.3-4.8%201.8-.5.3-1.2%201-1.2%201.4%200%20.7.3%201.8.8%202.4.3.3.7.5%201.4.6.8%200%202.5-1.4%203.5-2%201-.6%201.6-.8%202.7-1.2l-2.9%202.4c-1.3%201.2-2.2%201.5-2.4%202.3%200%20.5%200%201.4.5%201.8.4.5.6.8%201.6.8.6%200%201%200%202.6-1.5.9-.9%202.3-3%202.7-3.7.6-1.1%201-2.2.7-3-.2-1-.4-1.4-.8-1.7zM17.4%2014.2c-.3-.5-.9-1.2-.2-2.5l1.9-3c.5-.8%202-2.3%202.6-2.6.6-.4%201.5-.6%202-.2.6.4%201%201%201.3%201.5.4.6.7%201.3.2%202-.7%201-1.6.9-2.8%201.7-1.2.8-1.9%201.2-2.5%201.9l3.8-1.8c1.3-.6%202.7-1.1%203.4-.7.8.5.8.7%201%201.4.3%201-.2%201.9-.8%202.4-.5.6-1.5.9-2.6%201.2-1.4.4-4.5%201-5.8.5-1.3-.5-1.3-1.4-1.5-1.8z'%20fill='%23fff'/%3e%3cpath%20d='M12.7%2014.8s-4-1.8-12%202.7c0%200%201%203.7%202.5%205.3%201.4%201.5%202.3%203.6%204.6%204.6%200%200%204.7-3%206.9-9.2l3-2s4.7%202.8%2012.6-1.6c0%200-.6-3.3-3-6-2.6-3-3.8-4.7-3.8-4.7s-4.1%202.3-7.5%209.3l-3.3%201.6z'%20fill='none'%20stroke='%23000'%20stroke-width='.5'/%3e%3cpath%20d='M12.4%2014.9s2.1-2%203-2c1.1%200%202.3%202.7%202.3%203.5%200%20.8-2.1%202.4-3.1%202.3%200%200%200-1.2-.7-2.6-.8-1.3-1.5-1.2-1.5-1.2z'%20fill='%237fbbdd'/%3e%3cpath%20d='M13.8%2015.3c.9.8.6%202%201.4%201.8%201-.2%201.4-.8%201.3-1.5%200-.7%200-.8-.4-1.6-.3-.7-1-1.1-2-.5-.7.5-1.4%201.3-1.4%201.3s.2-.3%201.1.5z'%20fill='%23fff'/%3e%3cpath%20d='M12.4%2014.9s2.1-2%203-2c1.1%200%202.3%202.7%202.3%203.5%200%20.8-2.1%202.4-3.1%202.3%200%200%200-1.2-.7-2.6-.8-1.3-1.5-1.2-1.5-1.2z'%20fill='none'%20stroke='%23000'%20stroke-width='.5'/%3e%3c/svg%3e`,Nr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20style='fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5'%20viewBox='0%200%2064%2064'%3e%3cpath%20d='M208.6%20548.2s11.2%2046.2%2031.2%2071c20%2024.9%2079.3%2061.6%2079.3%2061.6S385.6%20623%20438%20498.3c0%200%2018.1%201%2036-11.9%2017.7-12.7%2016.3-7.9%2021-24.8%200%200%2057%206.3%20131-9.7%2041.7-9.1%2084.3-26.3%20121.5-58.8%200%200-25.4-32.9-58-101.7-12.4-26.1-41.9-34.3-98.7-88L438.1%20391.2%20208.6%20548.2Z'%20style='fill-opacity:.11'%20transform='matrix(.10221%20.00684%20-.00671%20.10035%20-8%20-13.2)'/%3e%3cg%20transform='rotate(-35.4%2034.2%2080.8)%20scale(.10057)'%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'%20style='fill:%237fbbdd'/%3e%3cclipPath%20id='a'%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'/%3e%3c/clipPath%3e%3cg%20clip-path='url(%23a)'%3e%3cpath%20d='M386.9%20397.2c-15.6-13.6-51.8-22.4-96.3-16.7-44.5%205.8-93.8%2021.8-111.8%2031.6-10.6%205.7-27.3%2017.3-28.1%2027.2-1.2%2014.2%202.9%2037.8%2015%2052%206%207.2%2014.2%2012.1%2028.1%2014.1%2017.9%202.6%2059-24.8%2081.6-36.2%2024-12%2038.6-14.6%2063-22.2%200%200-47%2031.6-68.2%2047.4-30.6%2022.9-51.6%2028-57.3%2045.5-3.1%209.4-.7%2027.9%207.5%2037.6%209%2011%2012.8%2017.6%2034.2%2020.1%2012.7%201.5%2022%201.2%2059.8-28.6%2021.7-17.2%2055.9-59.2%2067-74.4%2016.2-22%2023.8-43.1%2021.3-59.6-3.7-23.6-8.4-31.3-15.8-37.8Z'%20style='fill:%23fff'%20transform='scale(.88664)%20rotate(31.2%20485%20792.2)'/%3e%3cpath%20d='M484.7%20379c-5.4-11.1-17.6-28.5-.8-53.8a739%20739%200%200%201%2044.2-60.6c13.2-16.3%2046.7-46.2%2059.6-52%2013-6%2033.3-8.7%2044.2.2%2011%209.1%2016.5%2020.6%2023%2032.7%207.4%2013.8%2012.4%2029.3%201.6%2042.8-15.4%2019.2-34.3%2017-61.6%2031.5-27.7%2014.8-42.3%2023.1-55.7%2035.9%200%200%2052.2-21.6%2082-31.2%2029.8-9.7%2059.8-20%2074.8-8.5s14.6%2015.5%2018.4%2031.2c4.7%2019.4-7.2%2038-20.1%2048.6-13%2010.7-34.3%2016-57.4%2021-30.5%206.8-96.6%2015.1-124%202.6-27.5-12.6-24.4-32.8-28.2-40.5Z'%20style='fill:%23fff'%20transform='scale(.87906)%20rotate(31.2%20487.2%20893.5)'/%3e%3c/g%3e%3cpath%20d='M561.6%20349.2s-45.3-77.9-232.8-97.2c0%200-26.5%2073.2-21.1%20116%205.3%2043-4.7%2088.1%2021.4%20133.2%200%200%20114%205.5%20225.5-72.7l74.6%203.6S673.8%20534.4%20857%20554.4c0%200%2029.7-62.6%2022.2-137-8-78.7-7.5-124-7.5-124s-96.2-9.5-236.3%2068.4l-73.8-12.6Z'%20style='fill:none;stroke:%23000;stroke-width:16.57px'/%3e%3c/g%3e%3cg%20transform='rotate(-4.2%20-78%20211)%20scale(.10057)'%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'%20style='fill:%237fbbdd'/%3e%3cclipPath%20id='b'%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'/%3e%3c/clipPath%3e%3cg%20clip-path='url(%23b)'%3e%3cpath%20d='M413.3%20402.7c17.5%2018.9%2010%2045.7%2028.4%2043.4%2021.7-2.7%2030.9-15.7%2031.6-32.7.7-17-1-19.5-7.1-38-6.1-18.7-18.2-23.2-43.4-18.2-20.8%204.1-17.8%203-24%2010-6.4%207-14.5%2026-14.5%2026s8.4-12.7%2029%209.5Z'%20style='fill:%23fff'%20transform='matrix(.90907%200%200%20.85852%2037%2052.2)'/%3e%3c/g%3e%3cpath%20d='M385%20385.5s45.8-37.6%2065-35.4c21.7%202.5%2040.5%2057.6%2040.2%2074.3-.3%2016.7-47.3%2045.5-67.7%2041.8%200%200%203-24-10.4-52.9-13.4-28.8-27.2-27.8-27.2-27.8Z'%20style='fill:none;stroke:%23000;stroke-width:16.57px'/%3e%3c/g%3e%3c/svg%3e`;function Pr(e,t,n){return e.fields=t||[],e.fname=n,e}function Fr(e){return e.length===1?Ir(e[0]):Lr(e)}var Ir=e=>function(t){return t[e]},Lr=e=>{let t=e.length;return function(n){for(let r=0;r<t;++r)n=n[e[r]];return n}};function Rr(e){throw Error(e)}function zr(e){let t=[],n=e.length,r=null,i=0,a=``,o,s,c;e+=``;function l(){t.push(a+e.substring(o,s)),a=``,o=s+1}for(o=s=0;s<n;++s)if(c=e[s],c===`\\`)a+=e.substring(o,s++),o=s;else if(c===r)l(),r=null,i=-1;else if(r)continue;else o===i&&c===`"`||o===i&&c===`'`?(o=s+1,r=c):c===`.`&&!i?s>o?l():o=s+1:c===`[`?(s>o&&l(),i=o=s+1):c===`]`&&(i||Rr(`Access path missing open bracket: `+e),i>0&&l(),i=0,o=s+1);return i&&Rr(`Access path missing closing bracket: `+e),r&&Rr(`Access path missing closing quote: `+e),s>o&&(s++,l()),t}function Br(e,t,n){let r=zr(e);return e=r.length===1?r[0]:e,Pr((n&&n.get||Fr)(r),[e],t||e)}Br(`id`);var Vr=Pr(e=>e,[],`identity`);Pr(()=>0,[],`zero`),Pr(()=>1,[],`one`),Pr(()=>!0,[],`true`),Pr(()=>!1,[],`false`),[...Object.getOwnPropertyNames(Object.prototype).filter(e=>typeof Object.prototype[e]==`function`)],Array.isArray;function Hr(e){return e===Object(e)}function Ur(e){return e[e.length-1]}function Wr(e){return e==null||e===``?null:+e}function Gr(e,t,n,r,i){let a=r(e[0]),o=r(Ur(e)),s=t==null?(a+o)/2:r(t);return[i(s+(a-s)*n),i(s+(o-s)*n)]}function Kr(e,t,n){return Gr(e,t,n,Wr,Vr)}function qr(e){return typeof e==`number`}function Jr(e){return typeof e==`string`}var Yr=Te(class extends p{constructor(e){if(super(e),e.type!==y.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this._previousClasses===void 0){this._previousClasses=new Set,e.strings!==void 0&&(this._staticClasses=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this._staticClasses?.has(e)&&this._previousClasses.add(e);return this.render(t)}let n=e.element.classList;for(let e of this._previousClasses)e in t||(n.remove(e),this._previousClasses.delete(e));for(let e in t){let r=!!t[e];r!==this._previousClasses.has(e)&&!this._staticClasses?.has(e)&&(r?(n.add(e),this._previousClasses.add(e)):(n.remove(e),this._previousClasses.delete(e)))}return Ee}}),Xr=A`
    .svg-inline--fa {
        display: var(--fa-display, inline-block);
        height: 1em;
        overflow: visible;
        vertical-align: -0.125em;
        box-sizing: content-box;
    }
`;function Zr({prefix:e,iconName:t,icon:n}){let[r,i,,,a]=n;return Ae`<svg
        aria-hidden="true"
        focusable="false"
        data-prefix=${e}
        data-icon=${t}
        class=${`svg-inline--fa fa-`+t}
        role="img"
        viewBox=${`0 0 ${r} ${i}`}
    >
        ${typeof a==`string`?Ae`<path fill="currentColor" d=${a}></path>`:Ae`<g class="fa-duotone-group">
                      ${a.map((e,t)=>{let n=t===0?`secondary`:`primary`,r=t===0?.4:1;return Ae`<path
                              class=${`fa-`+n}
                              fill=${`var(--fa-${n}-color, currentColor)`}
                              opacity=${`var(--fa-${n}-opacity, ${r})`}
                              d=${e}
                          ></path>`})}
                  </g>`}
    </svg>`}var Qr=A`
    gs-dialog:has(> .gs-dialog-layout)::part(dialog) {
        min-inline-size: min(300px, calc(100% - 2rem));
        padding: 0;
    }

    :where(.gs-dialog-layout) > :is(header, section, footer) {
        padding: var(--gs-basic-spacing, 10px);
    }

    :where(.gs-dialog-layout) > header {
        font-weight: bold;
        padding-bottom: 0;

        > :where(h1, h2, h3, h4, h5, h6) {
            font: inherit;
            margin: 0;
        }
    }

    :where(.gs-dialog-layout) > section {
        > :first-child {
            margin-top: 0;
        }

        > :last-child {
            margin-bottom: 0;
        }
    }

    :where(.gs-dialog-layout) > footer {
        border-top: 1px solid
            var(--gs-dialog-stroke-color, var(--gs-divider-color, #d0d0d0));

        .btn.btn-primary {
            --gs-dialog-primary-bg: var(--gs-theme-primary, #51678d);
            background: var(
                --gs-primary-button-background,
                var(--gs-dialog-primary-bg)
            );
            border-color: oklch(
                from var(--gs-dialog-primary-bg) calc(l - 0.08) c h
            );
            color: var(--gs-theme-on-primary, #fff);

            &:hover:not(:disabled) {
                background: var(
                    --gs-primary-button-hover-background,
                    var(
                        --gs-primary-button-background,
                        oklch(
                            from var(--gs-dialog-primary-bg) calc(l - 0.05) c h
                        )
                    )
                );
            }

            &:disabled {
                background: var(
                    --gs-disabled-background,
                    oklch(from var(--gs-dialog-primary-bg) calc(l + 0.08) c h)
                );
                border-color: oklch(
                    from var(--gs-dialog-primary-bg) calc(l - 0.02) c h
                );
                color: var(
                    --gs-disabled-text,
                    oklch(from var(--gs-theme-on-primary, #fff) l c h / 0.6)
                );
            }
        }
    }

    :where(.gs-dialog-layout) > footer:where(:has(> .btn)),
    :where(.gs-dialog-layout) > footer > div {
        display: flex;
        justify-content: flex-end;
        gap: var(--gs-basic-spacing, 10px);
    }
`,$r=A`
    :host {
        --basic-spacing: var(--gs-basic-spacing, 10px);
        --form-control-color: var(--gs-control-text, #212529);
        --form-control-border-color: var(--gs-control-border, #ced4da);
        --form-control-border: 1px solid var(--form-control-border-color);
        --form-control-border-radius: var(--gs-control-radius, 0.25em);
    }

    .btn {
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 0.2em;

        &.reverse {
            flex-direction: row-reverse;
        }

        padding: 4px 12px;
        margin: 0;
        font-size: 1em;
        line-height: 20px;
        color: var(--gs-control-text, #333333);
        text-align: center;
        vertical-align: middle;
        background: var(--gs-button-background, #fff);
        border: 1px solid var(--gs-control-border, #b3b3b3);
        border-radius: var(--gs-control-radius, 4px);
        box-shadow: var(--gs-button-shadow, none);

        &:hover:not(:disabled) {
            background: var(
                --gs-button-hover-background,
                var(--gs-hover-background, var(--gs-button-background, #f0f2f4))
            );
        }

        &:active:not(:disabled),
        &.chosen:not(:disabled) {
            background: var(
                --gs-button-selected-background,
                var(--gs-selected-background, #dfe5eb)
            );
            box-shadow: var(--gs-button-selected-shadow, none);
        }

        &:disabled {
            color: var(--gs-disabled-text, #a0a0a0);
            background: var(--gs-disabled-background, #f4f4f4);
            box-shadow: none;
        }

        &:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: 2px;
        }

        &:not(:disabled) {
            cursor: pointer;
        }

        svg:first-child:not(:last-child) {
            font-size: 85%;
            margin-right: 0.3em;
        }

        svg:last-child:not(:first-child) {
            font-size: 85%;
            margin-left: 0.3em;
        }
    }

    .btn[type="color"] {
        padding: 2px;
    }

    .btn-group {
        display: flex;

        /* TODO: Extract to another class */
        font-size: 1.3em;

        .btn {
            flex-grow: 1;

            &:focus-visible {
                z-index: 1;
            }
        }

        .btn:not(:first-child) {
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
            margin-left: -1px;
        }
        .btn:not(:last-child) {
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
        }
    }

    .gs-form-group {
        > p:first-child {
            margin-top: 0;
        }

        &:not(:first-child) {
            margin-top: 0.5em;
        }

        &:not(:last-child) {
            margin-bottom: var(--basic-spacing);
        }

        label,
        div.label {
            display: inline-block;
            margin-bottom: 0.5em;
        }

        input[type="range"] {
            display: block;
            width: 100%;
        }

        input[type="text"],
        input[type="number"],
        select,
        textarea,
        .fake-input {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 0.375em 0.75em;
            font-size: 1em;
            font-family: var(--font-family);
            line-height: 1.5;
            color: var(--form-control-color);
            background-color: var(--gs-control-background, #fff);
            background-clip: padding-box;
            border: var(--form-control-border);
            border-radius: var(--form-control-border-radius);
            transition:
                border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;

            /*
        // Doesn't work reliably
        &:invalid:not(:focus) {
            border-color: red;
            box-shadow: 0 0 5px 0px red;
        }
        */

            &::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            &:focus-visible {
                outline-color: var(--gs-focus-color, revert);
            }
        }

        select {
            /* Copy-pasted from Bootstrap 5.1 */
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23343a40' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
            background-repeat: no-repeat;
            background-position: right 0.75rem center;
            background-size: 16px 12px;
            appearance: none;
        }

        :is(input, select, textarea, div, label) + small {
            display: block;
            margin-top: 0.3em;
            color: var(--gs-muted-text, #606060);
        }

        label + small {
            margin-top: -0.3em;
        }

        :is(input, select, textarea).is-invalid,
        .fake-input.is-invalid {
            border-color: var(--danger-color, #dc3545);
            box-shadow: 0 0 0 0.2rem rgb(220 53 69 / 25%);
        }

        .invalid-feedback {
            display: block;
            margin-top: 0.25em;
            color: var(--danger-color, #dc3545);
            font-size: 0.875em;
        }

        .threshold-flex {
            display: flex;
            gap: var(--basic-spacing);

            &:not(:last-child) {
                margin-bottom: var(--basic-spacing);
            }

            * {
                margin-bottom: 0 !important; /* TODO: without important */
            }

            > :first-child {
                width: 5em;
            }

            > :last-child {
                padding: 0 var(--basic-spacing);
            }
        }

        .input-group {
            display: flex;
            gap: var(--basic-spacing);
        }
    }

    .gs-alert {
        display: flex;
        align-items: center;

        position: relative;
        padding: var(--basic-spacing);
        margin-bottom: var(--basic-spacing);
        border: 1px solid transparent;
        border-radius: var(--form-control-border-radius);
        contain: inline-size;
        max-width: 100%;

        > svg:first-child {
            width: 2em;
            height: 2em;
            margin-right: var(--basic-spacing);
        }

        &.danger {
            color: #58151c;
            background-color: #f8d7da;
            border-color: #f1aeb5;
        }

        &.warning {
            color: #664d03;
            background-color: #fff3cd;
            border-color: #ffecb5;
        }

        &.info {
            color: #055160;
            background-color: #cff4fc;
            border-color: #b6effb;
        }

        > div,
        > span {
            flex: 1 1 auto;
            min-width: 0;
        }

        > div {
            > :first-child {
                margin-top: 0;
            }

            > :last-child {
                margin-bottom: 0;
            }
        }

        ul,
        ol {
            padding-inline-start: 2em;
        }
    }

    .badge {
        display: inline-block;
        padding: 0.25em 0.5em;
        font-size: 75%;
        font-weight: 700;
        line-height: 1;
        background-color: #d0d0d0;
        border-radius: 0.25rem;
    }
`,ei=new Set([`text`,`search`,`email`,`url`,`password`,`tel`,`number`,`date`,`time`,`datetime-local`,`month`,`week`]),F=class extends M{static properties={dialogTitle:{},dialogDescribedBy:{type:String,attribute:`dialog-described-by`},modal:{type:Boolean}};#e;#t;#n;openOnConnect=!0;static styles=[$r,Qr,Xr,A`
            dialog {
                font-family: var(--gs-font-family, sans-serif);
                font-size: var(--gs-font-size, 14px);
                padding: 0;

                box-shadow: 0px 3px 15px 0px rgba(0, 0, 0, 0.21);
                background: var(--gs-dialog-background, white);
                color: var(--gs-dialog-text, #212529);
                border-radius: var(--gs-dialog-radius, 3px);
                border: none;
                min-width: 300px;

                opacity: 1;
                transition: opacity 0.2s ease-in-out;

                @starting-style {
                    opacity: 0;
                }

                @media (prefers-reduced-motion: no-preference) {
                    transform: translateY(0);
                    transition-property: opacity, transform;

                    @starting-style {
                        transform: translateY(-15px);
                    }
                }
            }

            dialog.closing {
                opacity: 0;

                @media (prefers-reduced-motion: no-preference) {
                    transform: translateY(-15px);
                }
            }

            dialog:modal {
                overscroll-behavior: contain;
            }

            dialog::backdrop {
                background-color: var(
                    --gs-dialog-backdrop,
                    rgb(75 75 75 / 40%)
                );
                opacity: 1;
                overflow: hidden;
                overscroll-behavior: contain;
                transition: opacity 0.3s ease-in-out;

                @starting-style {
                    opacity: 0;
                }
            }

            dialog.closing::backdrop {
                opacity: 0;
                transition-duration: 0.2s;
            }

            @media (prefers-reduced-motion: reduce) {
                dialog,
                dialog::backdrop,
                dialog.closing::backdrop {
                    transition-duration: 0.1s;
                }
            }
        `];constructor(){super(),this.dialogTitle=null,this.dialogDescribedBy=null,this.modal=!0,this.addEventListener(`keydown`,e=>{this.#r(e),e.stopPropagation()})}#r(e){if(!e.defaultPrevented&&e.key==`Enter`&&!e.isComposing&&!e.altKey&&!e.ctrlKey&&!e.metaKey){let t=e.composedPath().find(e=>e instanceof HTMLElement);if(this.#i(t)){let t=this.#a();t&&(e.preventDefault(),t.click())}}}#i(e){let t=this.renderRoot instanceof ShadowRoot?this.renderRoot:null,n=e??t?.activeElement;if(!n)return!0;let r=n.closest(`input`);if(!r)return!1;let i=(r.type||`text`).toLowerCase();return ei.has(i)}#a(){return this.renderRoot.querySelector(`footer button[data-primary]:not(:disabled)`)}firstUpdated(){this.#e=this.renderRoot.querySelector(`dialog`);let e=this.#t??this.openOnConnect;this.#t=void 0,e&&this.openDialog()}disconnectedCallback(){super.disconnectedCallback(),this.#t=void 0,this.dialogOpen&&this.#u()}get dialogOpen(){return this.#e?.open??!1}openDialog(e=this.modal){!this.isConnected||this.dialogOpen||this.#t||(this.modal=e,this.#e?(this.#n=void 0,this.#e.classList.remove(`closing`),e?this.#e.showModal():this.#e.show(),this.#o(),this.dialogOpen&&(this.#s(),this.dispatchEvent(new Event(`gs-dialog-opened`)))):this.#t=!0)}#o(){this.toggleAttribute(`open`,this.dialogOpen)}#s(){let e=this.renderRoot.querySelector(`[autofocus]`);if(!e)return;let t=()=>{this.isConnected&&this.dialogOpen&&e.focus()};queueMicrotask(t),requestAnimationFrame(t)}finish(e){this.dispatchEvent(new CustomEvent(`gs-dialog-finished`,{detail:e,bubbles:!0,composed:!0}))}canCancel(){return!0}#c(e){e?.preventDefault(),this.#e.open&&!this.#e.classList.contains(`closing`)&&this.canCancel()&&(this.finish({ok:!1,reason:`cancel`}),this.triggerClose())}#l(){this.dialogOpen||(this.#o(),this.dispatchEvent(new CustomEvent(`gs-dialog-closed`,{bubbles:!0,composed:!0})))}#u(){this.#n=void 0,this.#e.close(),this.#o()}triggerClose(){let e=this.#e;if(!e){this.#t=!1;return}if(!e.open||e.classList.contains(`closing`))return;e.classList.add(`closing`);let t=e.getAnimations().find(e=>e instanceof CSSTransition&&e.transitionProperty===`opacity`);if(t){this.#n=t;let e=()=>{this.#n===t&&this.#u()};t.finished.then(e,e)}else this.#u()}onCloseButtonClick(){typeof this.#e.requestClose==`function`?this.#e.requestClose():this.#c()}renderHeader(){return j`${this.dialogTitle?j`<span id="dialog-title">${this.dialogTitle}</span>`:k}`}renderBody(){return j``}renderFooter(){let e=this.renderButtons();return e?.length?j`<div>${e}</div>`:k}renderButtons(){return[this.makeCloseButton()]}makeButton(e,t,n={}){let{iconDef:r,autofocus:i=!1,disabled:a=!1,preventMouseDown:o=!1,isPrimary:s=!1}=n,c=e==`Next`,l=[`btn`];return c&&l.push(`reverse`),s&&l.push(`btn-primary`),j`<button
            class=${l.join(` `)}
            part=${s?`button primary-button`:`button`}
            type="button"
            title=${e}
            ?autofocus=${i}
            ?disabled=${a}
            ?data-primary=${s}
            @mousedown=${o?e=>e.preventDefault():void 0}
            @click=${async()=>{await t()||this.triggerClose()}}
        >
            ${r?Zr(r):k} ${e}
        </button>`}makeCloseButton(e=`Close`,{autofocus:t=!1}={}){return this.makeButton(e,()=>(this.onCloseButtonClick(),!0),{autofocus:t,disabled:!this.canCancel(),preventMouseDown:!0})}renderDialogContent(){let e=this.renderHeader(),t=this.renderFooter();return j`
            ${e?j`<header part="header">${e}</header>`:k}
            <section part="body">${this.renderBody()}</section>
            ${t?j`<footer part="footer">${t}</footer>`:k}
        `}render(){return j`
            <dialog
                class="gs-dialog-layout"
                part="dialog"
                aria-labelledby=${this.dialogTitle?`dialog-title`:k}
                aria-label="GenomeSpy"
                aria-describedby=${this.dialogDescribedBy||k}
                closedby=${this.canCancel()?k:`none`}
                @cancel=${this.#c}
                @close=${this.#l}
            >
                ${this.renderDialogContent()}
            </dialog>
        `}};(class extends F{static properties={...F.properties,dialogTitle:{attribute:`dialog-title`},dismissDisabled:{type:Boolean,attribute:`dismiss-disabled`}};static styles=[...F.styles,A`
            :host {
                display: contents;
            }

            dialog {
                box-sizing: border-box;
                min-width: 0;
                padding: var(--gs-basic-spacing, 10px);
            }
        `];openOnConnect=!1;constructor(){super(),this.dismissDisabled=!1}get open(){return this.dialogOpen}showModal(){this.openDialog(!0)}show(){this.openDialog(!1)}close(){this.triggerClose()}canCancel(){return!this.dismissDisabled}renderDialogContent(){return j`<span id="dialog-title" hidden>${this.dialogTitle}</span
            ><slot @submit=${this.#e}></slot>`}#e(e){let t=e.target;this.open&&!e.defaultPrevented&&t instanceof HTMLFormElement&&(e.submitter?.getAttribute(`formmethod`)??t.getAttribute(`method`))?.toLowerCase()===`dialog`&&e.composedPath().find(t=>t===e.currentTarget||t instanceof HTMLDialogElement)===e.currentTarget&&(e.preventDefault(),this.close())}});async function ti(e,t,n){return ai(e,t,n,!0).promise}function ni(e,t,n,r){return ti(e,t,r).then(n)}function ri(e,t,n){return ni(e,t,e=>!!e.ok,n)}function ii(e,t,n){return ai(e,t,n)}function ai(e,t,{mount:n=document.body}={},r=!1){let i=n.ownerDocument.createElement(e);if(!(i instanceof F))throw TypeError(`Register "${e}" as a BaseDialog subclass before mounting it.`);let a=i;if(t?.(a),r&&!a.openOnConnect)throw TypeError(`"${e}" does not open on connect. Use showDialogWithElement() to open it manually.`);let o=new Promise(e=>{let t=n=>{n.composedPath()[0]===a&&(a.removeEventListener(`gs-dialog-finished`,t),e(n.detail))},n=r=>{r.composedPath()[0]===a&&(a.removeEventListener(`gs-dialog-finished`,t),a.removeEventListener(`gs-dialog-closed`,n),a.remove(),e({ok:!1,reason:`cancel`}))};a.addEventListener(`gs-dialog-finished`,t),a.addEventListener(`gs-dialog-closed`,n)});return n.appendChild(a),{element:a,promise:o}}var oi={warning:Qn,error:Gn,info:Bn},si=class extends F{static properties={...super.properties,message:{},type:{type:String},confirm:{type:Boolean}};static styles=[...super.styles,A`
            .message-flex {
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: calc(var(--gs-basic-spacing, 10px) * 2);
                padding: var(--gs-basic-spacing, 10px);
                box-sizing: border-box;
                max-width: 400px;
            }

            .icon svg {
                height: 3em;
            }
        `];constructor(){super(),this.message=``,this.type=`info`,this.confirm=!1}renderButtons(){return this.confirm?[this.makeCloseButton(`Cancel`),this.makeButton(`OK`,()=>{this.finish({ok:!0}),this.triggerClose()},{isPrimary:!0})]:super.renderButtons()}renderBody(){if(this.type){let e=oi[this.type];return j`<div class="message-flex">
                ${e?j`<div class="icon">${Zr(e)}</div>`:k}
                <div class="message">${this.message}</div>
            </div>`}return j`${this.message}`}};function ci(e=customElements){e.get(`gs-message-dialog`)||e.define(`gs-message-dialog`,si)}function li(e,t={}){return ci(t.mount?.ownerDocument.defaultView.customElements),ri(`gs-message-dialog`,n=>{n.message=e,n.dialogTitle=t.title,n.type=t.type,n.confirm=t.confirm},t)}ci();function ui(e){if(e?.mount)return e;let t=document.body.querySelector(`:scope > .gs-app-dialogs`);return t||(t=document.createElement(`div`),t.className=`gs-app-dialogs gs-app-theme`,document.body.append(t)),{...e,mount:t}}var I=(e,t)=>li(e,ui(t)),{_ChildPart:di}=Oe,fi=window.ShadyDOM?.inUse&&window.ShadyDOM?.noPatch===!0?window.ShadyDOM.wrap:e=>e,pi=e=>e.strings===void 0,mi=()=>document.createComment(``),hi=(e,t,n)=>{let r=fi(e._$startNode).parentNode,i=t===void 0?e._$endNode:t._$startNode;if(n===void 0)n=new di(fi(r).insertBefore(mi(),i),fi(r).insertBefore(mi(),i),e,e.options);else{let t=fi(n._$endNode).nextSibling,a=n._$parent,o=a!==e;if(o){n._$reparentDisconnectables?.(e),n._$parent=e;let t;n._$notifyConnectionChanged!==void 0&&(t=e._$isConnected)!==a._$isConnected&&n._$notifyConnectionChanged(t)}if(t!==i||o){let e=n._$startNode;for(;e!==t;){let t=fi(e).nextSibling;fi(r).insertBefore(e,i),e=t}}}return n},gi=(e,t,n=e)=>(e._$setValue(t,n),e),_i={},vi=(e,t=_i)=>e._$committedValue=t,yi=e=>e._$committedValue,bi=e=>{e._$clear(),e._$startNode.remove()},xi=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Si=Te(class extends p{constructor(e){if(super(e),e.type!==y.CHILD)throw Error(`repeat() can only be used in text expressions`)}_getValuesAndKeys(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this._getValuesAndKeys(e,t,n).values}update(e,[t,n,r]){let i=yi(e),{values:a,keys:o}=this._getValuesAndKeys(t,n,r);if(!Array.isArray(i))return this._itemKeys=o,a;let s=this._itemKeys??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=gi(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=gi(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=gi(i[d],a[m]),hi(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=gi(i[f],a[p]),hi(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=xi(o,p,m),u=xi(s,d,f)),!l.has(s[d]))bi(i[d]),d++;else if(!l.has(s[f]))bi(i[f]),f--;else{let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=hi(e,i[d]);gi(t,a[p]),c[p]=t}else c[p]=gi(n,a[p]),hi(e,i[d],n),i[t]=null;p++}for(;p<=m;){let t=hi(e,c[m+1]);gi(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&bi(e)}return this._itemKeys=o,vi(e,c),Ee}}),Ci=class extends M{static properties={items:{attribute:!1},selectedValues:{attribute:!1},placeholder:{type:String},selectedItemName:{type:String},itemMarker:{attribute:!1},search:{state:!0}};static styles=[Xr,$r,A`
            :host {
                display: flex;
                flex-direction: column;
                gap: var(--gs-basic-spacing, 0.5em);
            }

            /** Duplicates gs-form-group styles. TODO: Fix. */
            input[type="text"] {
                display: block;
                width: 100%;
                box-sizing: border-box;
                padding: 0.375em 0.75em;
                font-size: 1em;
                font-family: var(--font-family);
                line-height: 1.5;
                color: var(--form-control-color);
                background-color: var(--gs-control-background, #fff);
                background-clip: padding-box;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                transition:
                    border-color 0.15s ease-in-out,
                    box-shadow 0.15s ease-in-out;
            }

            input:focus-visible {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            input[type="text"]::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            .checkbox-list-wrapper {
                position: relative;
            }

            .search-note {
                position: absolute;
                inset: 0;
                display: grid;
                justify-content: center;
                align-content: center;

                color: var(--gs-muted-text, #808080);
                font-size: 85%;

                pointer-events: none;

                > * {
                    position: relative;
                    top: 0.7em;
                }
            }

            .checkbox-list {
                color: var(--form-control-color);
                background-color: var(--gs-control-background, transparent);
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                overflow: auto;
                max-height: 200px;
                box-sizing: border-box;

                padding: 0.375em 0.75em;

                margin: 0;
            }

            .color {
                display: inline-block;
                width: 0.5em;
                height: 1em;
                margin-right: 0.3em;
            }

            li {
                list-style: none;
            }

            input[type="checkbox"] {
                accent-color: var(--gs-theme-primary, auto);
            }

            label.checkbox {
                display: block;

                &:hover {
                    background-color: var(--gs-hover-background, #f4f4f4);
                }
            }

            small {
                display: block;
                color: var(--gs-muted-text, #606060);
                text-box-edge: cap alphabetic;
                text-box-trim: trim-both;
            }
        `];constructor(){super(),this.items=[],this.selectedValues=[],this.placeholder=`Type something to filter the list`,this.selectedItemName=`items`,this.itemMarker=()=>k,this.search=``}getFilteredItems(){return this.items.filter(e=>{let t=e.searchText??e.label.toLowerCase();return this.search.length===0||t.includes(this.search)})}#e(e){this.search=e.value.toLowerCase()}#t(e){let t=e.target,n=new Set(this.selectedValues),r=this.items[+t.value];t.checked?n.add(r.value):n.delete(r.value),this.selectedValues=this.items.map(e=>e.value).filter(e=>n.has(e)),this.dispatchEvent(new wi(this.selectedValues))}#n(e){if(e.key==`ArrowDown`)this.renderRoot.querySelector(`.checkbox-list li:first-child input[type='checkbox']`)?.focus(),e.preventDefault(),e.stopPropagation();else if(e.key==`Enter`){let t=this.getFilteredItems();if(t.length==1){let e=new Set(this.selectedValues);e.add(t[0].value),this.selectedValues=this.items.map(e=>e.value).filter(t=>e.has(t)),this.dispatchEvent(new wi(this.selectedValues))}e.stopPropagation()}}#r(e){let t=e.target;if(t.type==`checkbox`){if(e.key==`ArrowDown`)(t.closest(`li`).nextElementSibling?.querySelector(`input[type='checkbox']`))?.focus(),e.preventDefault();else if(e.key==`ArrowUp`){let n=t.closest(`li`).previousElementSibling?.querySelector(`input[type='checkbox']`);n?n.focus():this.#i(),e.preventDefault()}else e.key==`Esc`?(this.#i(),e.stopPropagation()):e.key==`Tab`&&!e.shiftKey?this.renderRoot.querySelector(`.checkbox-list li:last-child input`)?.focus():e.key==`Tab`&&e.shiftKey&&this.renderRoot.querySelector(`.checkbox-list li:first-child input`)?.focus()}}focus(e){this.#i(e)}#i(e){this.renderRoot.querySelector(`input[type='text']`)?.focus(e)}updated(){let e=this.renderRoot.querySelector(`.checkbox-list`);e&&(e.style.minHeight=`${e.offsetHeight}px`)}render(){let e=new Set(this.selectedValues),t=this.getFilteredItems();return j`
            <input
                autofocus
                part="input"
                type="text"
                placeholder=${this.placeholder}
                @keydown=${e=>this.#n(e)}
                @input=${e=>this.#e(e.currentTarget)}
            />
            <div class="checkbox-list-wrapper">
                <ul
                    class="checkbox-list"
                    part="list"
                    @input=${e=>this.#t(e)}
                    @keydown=${e=>this.#r(e)}
                >
                    ${Si(t,e=>e.value,t=>j`<li>
                                <label class="checkbox">
                                    ${this.itemMarker(t.value)}
                                    <input
                                        type="checkbox"
                                        .checked=${e.has(t.value)}
                                        .value=${String(this.items.indexOf(t))}
                                    />
                                    ${t.label}
                                </label>
                            </li>`)}
                </ul>
                ${t.length==0?j`<div class="search-note">
                              <div>Nothing found</div>
                          </div>`:t.length==1&&this.items.length>1?j`<div class="search-note">
                                <div>
                                    ${Zr(Mn)} Hit enter to select
                                    the exact match
                                </div>
                            </div>`:k}
            </div>
            <small>
                The number of selected ${this.selectedItemName}:
                <strong>${e.size}</strong>
            </small>
        `}},wi=class extends Event{values;constructor(e){super(`change`,{bubbles:!0,composed:!0}),this.values=e}};customElements.define(`gs-searchable-checkbox-list`,Ci);var Ti=Te(class extends p{constructor(e){if(super(e),e.type!==y.PROPERTY&&e.type!==y.ATTRIBUTE&&e.type!==y.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!pi(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ee||t===k)return t;let n=e.element,r=e.name;if(e.type===y.PROPERTY){if(t===n[r])return Ee}else if(e.type===y.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Ee}else if(e.type===y.ATTRIBUTE&&n.getAttribute(r)===String(t))return Ee;return vi(e),t}}),Ei=class extends M{static properties={label:{type:String},value:{type:String},options:{attribute:!1}};static styles=[$r,A`
            :host {
                display: block;
            }

            .btn-group {
                font-size: inherit;
            }

            label {
                position: relative;
            }

            input {
                position: absolute;
                width: 1px;
                height: 1px;
                clip-path: inset(50%);
            }

            label:has(input:focus-visible) {
                outline: 2px solid var(--gs-focus-color, #2563a6);
                outline-offset: 2px;
                z-index: 1;
            }

            @media (forced-colors: active) {
                label.chosen {
                    border-color: Highlight;
                }
            }
        `];constructor(){super(),this.label=``,this.value=``,this.options=[]}#e(e){e.stopPropagation(),this.value=e.currentTarget.value,this.dispatchEvent(new Di(this.value))}render(){return j`<div
            class="btn-group"
            role="radiogroup"
            aria-label=${this.label}
        >
            ${this.options.map(({value:e,label:t,ariaLabel:n})=>j`<label
                        class=${e===this.value?`btn chosen`:`btn`}
                        part="segment"
                        title=${n??k}
                    >
                        <input
                            type="radio"
                            name="option"
                            .value=${e}
                            .checked=${Ti(e===this.value)}
                            aria-label=${n??k}
                            @change=${this.#e}
                        />
                        ${t}
                    </label>`)}
        </div>`}},Di=class extends Event{constructor(e){super(`change`,{bubbles:!0,composed:!0}),this.value=e}};customElements.define(`gs-segmented-control`,Ei);var Oi=A`
    :host {
        display: block;
        font-size: inherit;
        font-family: inherit;
    }

    .histogram-widget {
        position: relative;

        --grid-color: var(--gs-divider-color, #333);
        --background-color: var(--gs-histogram-background, #f0f0f0);
    }

    .histogram-plot {
        position: relative;
    }

    .histogram-bars {
        position: relative;
        height: 4em;
        background-color: var(--background-color);

        border-top-left-radius: 0.25em;
        border-top-right-radius: 0.25em;
        overflow: hidden;

        > div {
            position: absolute;
            background-color: var(--gs-theme-primary, #808080);
        }
    }

    .histogram-thresholds {
        position: absolute;
        height: 100%;
        width: 100%;
        top: 0;
    }

    .histogram-threshold {
        position: absolute;
        width: 1px;
        height: 100%;
        background-color: var(--gs-control-text, black);
    }

    .histogram-knob {
        --size: 1.2em;
        position: absolute;
        top: calc(var(--size) * -0.5);
        left: calc(0.5px - var(--size) * 0.5);
        width: var(--size);
        height: var(--size);
        border-radius: var(--size);

        background: var(--gs-control-text, black);
        color: var(--gs-control-background, white);

        font-size: 80%;
        text-align: center;
        vertical-align: middle;

        cursor: col-resize;
    }

    .histogram-domain {
        position: absolute;
        width: 100%;

        height: 0.5em;

        border: 1px solid var(--grid-color);
        border-bottom-style: none;
    }

    .histogram-extent {
        display: flex;
        justify-content: space-between;

        font-size: 90%;

        > div {
            margin: 0.1em 0.3em;
            margin-bottom: 0;
        }
    }

    .histogram-hint {
        position: absolute;
        inset: 0;
        font-size: 85%;

        display: flex;
        align-items: center;
        justify-content: center;

        pointer-events: none;

        opacity: 0;
        transition: opacity 0.3s;

        &.visible {
            opacity: 1;
        }

        span {
            position: relative;
            top: -30%;

            background-color: color-mix(
                in srgb,
                var(--background-color) 70%,
                transparent
            );
            color: var(--gs-muted-text, #333);
            cursor: default;
        }
    }
`,ki=class extends M{static properties={values:{attribute:!1},thresholds:{attribute:!1},operators:{attribute:!1},colors:{attribute:!1},showThresholdNumbers:{type:Boolean},binCount:{type:Number,attribute:`bin-count`}};static styles=Oi;#e;#t;#n=0;constructor(){super(),this.values=[],this.thresholds=[],this.operators=[],this.colors=Pi,this.showThresholdNumbers=!1,this.binCount=40,this.#e=Or().thresholds(this.binCount),this.#t=this.#e([])}willUpdate(e){e.has(`binCount`)&&(this.#e=Or().thresholds(this.binCount)),(e.has(`values`)||e.has(`binCount`))&&(this.#t=this.#e(this.values))}get domain(){return[this.#t.at(0).x0,this.#t.at(-1).x1]}#r(e){if(performance.now()<this.#n+200)return;let t=e.target,n=e.clientX-t.getBoundingClientRect().left-t.clientLeft;this.#a(`add`,0,n/t.offsetWidth*100)}#i(e,t){let n=e.target.closest(`.histogram-threshold`),r=n.offsetLeft,i=n.offsetParent.offsetWidth;e.preventDefault(),e.stopPropagation(),this.style.cursor=`col-resize`,ji(e,(e,n)=>{this.#a(`adjust`,t,(r+e)/i*100)},()=>{this.#n=performance.now(),this.style.cursor=``})}#a(e,t,n){let r=Math.max(0,Math.min(100,n))/100,[i,a]=this.domain,o=i*(1-r)+a*r;this.dispatchEvent(new Ai(e,t,+o.toPrecision(3)))}#o(e){let t=this.#t,n=90/t.map(e=>e.length).reduce((e,t)=>Math.max(e,t),0),r=[],i=this.thresholds.length==1&&this.operators[0]==`eq`,a=[-1/0,...this.thresholds,1/0],o=[!1,...this.operators.map(e=>[`lte`,`gt`].includes(e)),!0],s=[`gt`,`gte`].includes(this.operators[0])?e=>a.length-e-2:e=>e;for(let c=0;c<t.length;c++){let l=t[c],u=e(l.x0),d=0;if(i)for(let e=0;e<=1;e++){let t=Ni(l,this.thresholds[0],e>0);t&&r.push({x:u,y:d*n,height:t*n,group:e}),d+=t}else if(this.thresholds.length)for(let e=0;e<a.length-1;e++){let t=s(e),i=Mi(l,a[t],a[t+1],!o[t],o[t+1]);i&&r.push({x:u,y:d*n,height:i*n,group:e}),d+=i}else{let e=l.length;e&&r.push({x:u,y:d,height:e*n,group:null})}}return r}render(){let e=this.domain.map(Number),[t,n]=e,r=n-t,i=e=>e==null||Number.isNaN(Number(e))?NaN:r===0?50:(e-t)/r*100,a=100/this.#t.length,o=this.#o(i).map(e=>j`<div
                    style=${d({width:a+.01+`%`,left:e.x+`%`,bottom:e.y+`%`,height:e.height+`%`,backgroundColor:typeof e.group==`number`?this.colors[e.group%this.colors.length]:void 0})}
                ></div>`);return j`<div class="histogram-widget">
            <div class="histogram-plot" part="plot">
                <div class="histogram-bars">${o}</div>
                <div class="histogram-thresholds" @click=${this.#r}>
                    ${this.thresholds.map((e,t)=>{let n=i(e);return n>=0&&n<=100?j`<div
                                  class="histogram-threshold"
                                  style=${d({left:n+`%`})}
                              >
                                  <div
                                      class="histogram-knob"
                                      @mousedown=${e=>this.#i(e,t)}
                                  >
                                      ${this.showThresholdNumbers?t+1:k}
                                  </div>
                              </div>`:k})}
                </div>
                <div
                    class=${Yr({"histogram-hint":!0,visible:!this.thresholds.length})}
                >
                    <span>Click here to add a threshold!</span>
                </div>
            </div>
            <div class="histogram-domain"></div>
            <div class="histogram-extent">
                ${e.map(e=>j`<div>${e}</div>`)}
            </div>
        </div>`}},Ai=class extends Event{constructor(e,t,n){super(e),this.index=t,this.value=n}};function ji(e,t,n){let r=e.clientX,i=e.clientY,a=function(e){t(e.clientX-r,e.clientY-i)},o=function(e){document.removeEventListener(`mousemove`,a),document.removeEventListener(`mouseup`,o),n?.(e.clientX-r,e.clientY-i)};document.addEventListener(`mousemove`,a),document.addEventListener(`mouseup`,o)}function Mi(e,t,n,r=!0,i=!1){let a=r?e=>e>=t:e=>e>t,o=i?e=>e<=n:e=>e<n,s=0;for(let t=0;t<e.length;t++){let n=e[t];a(n)&&o(n)&&s++}return s}function Ni(e,t,n=!1){let r=0;for(let n=0;n<e.length;n++)r+=+(e[n]==t);return n?e.length-r:r}var Pi=[`#1f77b4`,`#ff7f0e`,`#2ca02c`,`#d62728`,`#9467bd`,`#8c564b`];customElements.define(`gs-histogram`,ki);var Fi=[{value:`lt`,label:`<`,ariaLabel:`Less than`},{value:`lte`,label:`≤`,ariaLabel:`Less than or equal to`},{value:`eq`,label:`=`,ariaLabel:`Equal to`},{value:`gte`,label:`≥`,ariaLabel:`Greater than or equal to`},{value:`gt`,label:`>`,ariaLabel:`Greater than`}];function Ii(e){let t=e.trim();if(!t)return;let n=Number(t);return Number.isFinite(n)?n:void 0}function Li(e){return Vi(e)?[e]:[]}function Ri(e,t){return Vi(e)?e:t}var zi=class extends M{static properties={values:{attribute:!1},operator:{type:String},operand:{type:Number},autofocus:{type:Boolean,reflect:!0},label:{type:String,attribute:`aria-label`},placeholder:{type:String}};static styles=[$r,A`
            :host {
                display: block;
            }

            .operator {
                margin-bottom: 1em;
                font-size: 1.3em;
            }

            input {
                margin-top: 0.5em;
            }
        `];constructor(){super(),this.values=[],this.operator=`lt`,this.operand=void 0,this.autofocus=!1,this.label=`Threshold value`,this.placeholder=`... or enter a numeric value here`}get#e(){return this.values.filter(Vi)}#t(e){e.stopPropagation(),this.operator=e.value,this.#a()}#n(e){let t=e.target.value,n=Ii(t);(n!==void 0||t.trim()===``)&&(this.operand=n,this.#a())}#r(e){let t=Ri(this.operand,e.value);t!==this.operand&&(this.operand=t,this.#a())}#i(e){this.operand=e.value,this.#a()}#a(){this.dispatchEvent(new Bi(this.operator,this.operand))}focus(e){this.renderRoot.querySelector(`input`)?.focus(e)}render(){let e=this.#e;return j`
            <div class="gs-form-group">
                <gs-segmented-control
                    class="operator"
                    label="Comparison operator"
                    .options=${Fi}
                    .value=${this.operator}
                    @change=${e=>this.#t(e)}
                ></gs-segmented-control>

                ${e.length?j`<gs-histogram
                              .values=${e}
                              .thresholds=${Li(this.operand)}
                              .operators=${[this.operator]}
                              .colors=${[`var(--gs-theme-primary, #1f77b4)`,`var(--gs-control-border, #ddd)`]}
                              .showThresholdNumbers=${!1}
                              @add=${e=>this.#r(e)}
                              @adjust=${e=>this.#i(e)}
                          ></gs-histogram>`:k}

                <input
                    type="number"
                    part="input"
                    aria-label=${this.label||`Threshold value`}
                    placeholder=${this.placeholder}
                    .value=${Vi(this.operand)?String(this.operand):``}
                    @input=${e=>this.#n(e)}
                />
            </div>
        `}},Bi=class extends Event{operator;operand;constructor(e,t){super(`change`,{bubbles:!0,composed:!0}),this.operator=e,this.operand=t}};function Vi(e){return typeof e==`number`&&Number.isFinite(e)}customElements.define(`gs-threshold-comparison-input`,zi);var L=(e,t,n)=>ti(e,t,ui(n)),Hi=(e,t,n,r)=>ni(e,t,n,ui(r)),Ui=(e,t,n)=>ri(e,t,ui(n)),Wi=(e,t,n)=>ii(e,t,ui(n));function Gi(e){return t=>t.sampleIds.map(n=>e(n,t.sampleHierarchy))}function Ki(e,t,n,r={}){return e.valuesProvider({sampleIds:t,sampleHierarchy:n,interval:r.interval,aggregation:r.aggregation})}var qi=class extends F{static properties={...super.properties,categories:{},attributeInfo:{},sampleView:{},categoryToMarker:{}};constructor(){super(),this.categories=[],this.attributeInfo=null,this.sampleView=null,this.categoryToMarker=()=>k,this.selection=[]}willUpdate(e){e.has(`attributeInfo`)&&(this.dialogTitle=`Filter by ${this.attributeInfo.name}`)}renderBody(){return j`<div class="gs-form-group">
            <p>Select one or more categories and choose an action.</p>
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.categories}
                .selectedValues=${this.selection}
                .selectedItemName=${`categories`}
                .itemMarker=${this.categoryToMarker}
                @change=${e=>{this.selection=e.values}}
            ></gs-searchable-checkbox-list>
        </div>`}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Remove`,()=>this.#e(!0),{iconDef:kn}),this.makeButton(`Retain`,()=>this.#e(!1),{iconDef:N,isPrimary:!0})]}#e(e){this.sampleView.dispatchAttributeAction(this.sampleView.actions.filterByNominal({values:this.categories.map(e=>e.value).filter(e=>this.selection.includes(e)),attribute:this.attributeInfo.attribute,remove:e})),this.finish({ok:!0})}};customElements.define(`gs-discrete-attribute-filter-dialog`,qi);var Ji=class extends F{static properties={...super.properties,attributeInfo:{},sampleView:{},operator:{},operand:{}};constructor(){super(),this.attributeInfo=null,this.sampleView=null,this.operator=`lt`,this.operand=void 0}willUpdate(e){e.has(`attributeInfo`)&&(this.dialogTitle=`Filter by ${this.attributeInfo.name}`)}#e(e){this.operator=e.operator,this.operand=e.operand}renderBody(){let e=Ki(this.attributeInfo,this.sampleView.leafSamples,this.sampleView.sampleHierarchy);return j`<div class="gs-form-group">
            <label
                >Retain samples where
                <em>${this.attributeInfo.name}</em> is</label
            >
            <gs-threshold-comparison-input
                autofocus
                .values=${e}
                .operator=${this.operator}
                .operand=${this.operand}
                @change=${e=>this.#e(e)}
            ></gs-threshold-comparison-input>
        </div>`}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Retain`,()=>this.#t(),{iconDef:N,isPrimary:!0})]}#t(){this.sampleView.dispatchAttributeAction(this.sampleView.actions.filterByQuantitative({attribute:this.attributeInfo.attribute,operator:this.operator,operand:this.operand})),this.finish({ok:!0})}};customElements.define(`gs-quantitative-attribute-filter-dialog`,Ji);function Yi(e,t){let n=e.scale?.type;Ke(n)?Zi(e,t):ze(n)||qe(n)?$i(e,t):e.type===`identifier`?Xi(e,t):I(`Not implemented (yet).`)}function Xi(e,t){Qi(t.getSamples().map(e=>e.id),e,t)}function Zi(e,t){let n=e.scale;Qi(n.domain(),e,t,e=>j`<span
            class="color"
            style=${d({backgroundColor:n(e).toString()})}
        ></span>`)}function Qi(e,t,n,r=e=>k){let i=new Set(Ki(t,n.leafSamples,n.sampleHierarchy)),a=e.filter(e=>i.has(e)).map(e=>({value:e,label:`${e}`,searchText:`${e}`.toLowerCase()}));return L(`gs-discrete-attribute-filter-dialog`,e=>{e.categories=a,e.attributeInfo=t,e.sampleView=n,e.categoryToMarker=r})}function $i(e,t){return L(`gs-quantitative-attribute-filter-dialog`,n=>{n.attributeInfo=e,n.sampleView=t})}function R(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var ea=typeof Symbol==`function`&&Symbol.observable||`@@observable`,ta=()=>Math.random().toString(36).substring(7).split(``).join(`.`),na={INIT:`@@redux/INIT${ta()}`,REPLACE:`@@redux/REPLACE${ta()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${ta()}`};function ra(e){if(typeof e!=`object`||!e)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function ia(e,t,n){if(typeof e!=`function`)throw Error(R(2));if(typeof t==`function`&&typeof n==`function`||typeof n==`function`&&typeof arguments[3]==`function`)throw Error(R(0));if(typeof t==`function`&&n===void 0&&(n=t,t=void 0),n!==void 0){if(typeof n!=`function`)throw Error(R(1));return n(ia)(e,t)}let r=e,i=t,a=new Map,o=a,s=0,c=!1;function l(){o===a&&(o=new Map,a.forEach((e,t)=>{o.set(t,e)}))}function u(){if(c)throw Error(R(3));return i}function d(e){if(typeof e!=`function`)throw Error(R(4));if(c)throw Error(R(5));let t=!0;l();let n=s++;return o.set(n,e),function(){if(t){if(c)throw Error(R(6));t=!1,l(),o.delete(n),a=null}}}function f(e){if(!ra(e))throw Error(R(7));if(e.type===void 0)throw Error(R(8));if(typeof e.type!=`string`)throw Error(R(17));if(c)throw Error(R(9));try{c=!0,i=r(i,e)}finally{c=!1}return(a=o).forEach(e=>{e()}),e}function p(e){if(typeof e!=`function`)throw Error(R(10));r=e,f({type:na.REPLACE})}function m(){let e=d;return{subscribe(t){if(typeof t!=`object`||!t)throw Error(R(11));function n(){let e=t;e.next&&e.next(u())}return n(),{unsubscribe:e(n)}},[ea](){return this}}}return f({type:na.INIT}),{dispatch:f,subscribe:d,getState:u,replaceReducer:p,[ea]:m}}function aa(e){Object.keys(e).forEach(t=>{let n=e[t];if(n(void 0,{type:na.INIT})===void 0)throw Error(R(12));if(n(void 0,{type:na.PROBE_UNKNOWN_ACTION()})===void 0)throw Error(R(13))})}function oa(e){let t=Object.keys(e),n={};for(let r=0;r<t.length;r++){let i=t[r];typeof e[i]==`function`&&(n[i]=e[i])}let r=Object.keys(n),i;try{aa(n)}catch(e){i=e}return function(e={},t){if(i)throw i;let a=!1,o={};for(let i=0;i<r.length;i++){let s=r[i],c=n[s],l=e[s],u=c(l,t);if(u===void 0)throw t&&t.type,Error(R(14));o[s]=u,a||=u!==l}return a||=r.length!==Object.keys(e).length,a?o:e}}function sa(...e){return e.length===0?e=>e:e.length===1?e[0]:e.reduce((e,t)=>(...n)=>e(t(...n)))}function ca(...e){return t=>(n,r)=>{let i=t(n,r),a=()=>{throw Error(R(15))},o={getState:i.getState,dispatch:(e,...t)=>a(e,...t)};return a=sa(...e.map(e=>e(o)))(i.dispatch),{...i,dispatch:a}}}function la(e){return ra(e)&&`type`in e&&typeof e.type==`string`}var ua=Symbol.for(`immer-nothing`),da=Symbol.for(`immer-draftable`),z=Symbol.for(`immer-state`);function fa(e,...t){throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var pa=Object,ma=pa.getPrototypeOf,ha=`constructor`,ga=`prototype`,_a=`configurable`,va=`enumerable`,ya=`writable`,ba=`value`,xa=e=>!!e&&!!e[z];function Sa(e){return e?Ta(e)||Na(e)||!!e[da]||!!e[ha]?.[da]||Pa(e)||Fa(e):!1}var Ca=pa[ga][ha].toString(),wa=new WeakMap;function Ta(e){if(!e||!Ia(e))return!1;let t=ma(e);if(t===null||t===pa[ga])return!0;let n=pa.hasOwnProperty.call(t,ha)&&t[ha];if(n===Object)return!0;if(!La(n))return!1;let r=wa.get(n);return r===void 0&&(r=Function.toString.call(n),wa.set(n,r)),r===Ca}function Ea(e){return xa(e)||fa(15,e),e[z].base_}function Da(e,t,n=!0){Oa(e)===0?(n?Reflect.ownKeys(e):pa.keys(e)).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function Oa(e){let t=e[z];return t?t.type_:Na(e)?1:Pa(e)?2:Fa(e)?3:0}var ka=(e,t,n=Oa(e))=>n===2?e.has(t):pa[ga].hasOwnProperty.call(e,t),Aa=(e,t,n=Oa(e))=>n===2?e.get(t):e[t],ja=(e,t,n,r=Oa(e))=>{r===2?e.set(t,n):r===3?e.add(n):e[t]=n};function Ma(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t}var Na=Array.isArray,Pa=e=>e instanceof Map,Fa=e=>e instanceof Set,Ia=e=>typeof e==`object`,La=e=>typeof e==`function`,Ra=e=>typeof e==`boolean`;function za(e){let t=+e;return Number.isInteger(t)&&String(t)===e}var Ba=e=>e.copy_||e.base_,Va=e=>e.modified_?e.copy_:e.base_;function Ha(e,t){if(Pa(e))return new Map(e);if(Fa(e))return new Set(e);if(Na(e))return Array[ga].slice.call(e);let n=Ta(e);if(t===!0||t===`class_only`&&!n){let t=pa.getOwnPropertyDescriptors(e);delete t[z];let n=Reflect.ownKeys(t);for(let r=0;r<n.length;r++){let i=n[r],a=t[i];a[ya]===!1&&(a[ya]=!0,a[_a]=!0),(a.get||a.set)&&(t[i]={[_a]:!0,[ya]:!0,[va]:a[va],[ba]:e[i]})}return pa.create(ma(e),t)}{let t=ma(e);if(t!==null&&n)return{...e};let r=pa.create(t);return pa.assign(r,e)}}function Ua(e,t=!1){return Ka(e)||xa(e)||!Sa(e)||(Oa(e)>1&&pa.defineProperties(e,{set:Ga,add:Ga,clear:Ga,delete:Ga}),pa.freeze(e),t&&Da(e,(e,t)=>{Ua(t,!0)},!1)),e}function Wa(){fa(2)}var Ga={[ba]:Wa};function Ka(e){return e===null||!Ia(e)||pa.isFrozen(e)}var qa=`MapSet`,Ja=`Patches`,Ya=`ArrayMethods`,Xa={};function Za(e){let t=Xa[e];return t||fa(0,e),t}var Qa=e=>!!Xa[e],$a,eo=()=>$a,to=(e,t)=>({drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Qa(qa)?Za(qa):void 0,arrayMethodsPlugin_:Qa(Ya)?Za(Ya):void 0});function no(e,t){t&&(e.patchPlugin_=Za(Ja),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function ro(e){io(e),e.drafts_.forEach(oo),e.drafts_=null}function io(e){e===$a&&($a=e.parent_)}var ao=e=>$a=to($a,e);function oo(e){let t=e[z];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function so(e,t){t.unfinalizedDrafts_=t.drafts_.length;let n=t.drafts_[0];if(e!==void 0&&e!==n){n[z].modified_&&(ro(t),fa(4)),Sa(e)&&(e=co(t,e));let{patchPlugin_:r}=t;r&&r.generateReplacementPatches_(n[z].base_,e,t)}else e=co(t,n);return lo(t,e,!0),ro(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e===ua?void 0:e}function co(e,t){if(Ka(t))return t;let n=t[z];if(!n)return vo(t,e.handledSet_,e);if(!fo(n,e))return t;if(!n.modified_)return n.base_;if(!n.finalized_){let{callbacks_:t}=n;if(t)for(;t.length>0;)t.pop()(e);go(n,e)}return n.copy_}function lo(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&Ua(t,n)}function uo(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var fo=(e,t)=>e.scope_===t,po=[];function mo(e,t,n,r){let i=Ba(e),a=e.type_;if(r!==void 0&&Aa(i,r,a)===t){ja(i,r,n,a);return}if(!e.draftLocations_){let t=e.draftLocations_=new Map;Da(i,(e,n)=>{if(xa(n)){let r=t.get(n)||[];r.push(e),t.set(n,r)}})}let o=e.draftLocations_.get(t)??po;for(let e of o)ja(i,e,n,a)}function ho(e,t,n){e.callbacks_.push(function(r){let i=t;if(!i||!fo(i,r))return;r.mapSetPlugin_?.fixSetContents(i);let a=Va(i);mo(e,i.draft_??i,a,n),go(i,r)})}function go(e,t){if(e.modified_&&!e.finalized_&&(e.type_===3||e.type_===1&&e.allIndicesReassigned_||(e.assigned_?.size??0)>0)){let{patchPlugin_:n}=t;if(n){let r=n.getPath(e);r&&n.generatePatches_(e,r,t)}uo(e)}}function _o(e,t,n){let{scope_:r}=e;if(xa(n)){let i=n[z];fo(i,r)&&i.callbacks_.push(function(){Do(e),mo(e,n,Va(i),t)})}else Sa(n)&&e.callbacks_.push(function(){let i=Ba(e);e.type_===3?i.has(n)&&vo(n,r.handledSet_,r):Aa(i,t,e.type_)===n&&r.drafts_.length>1&&(e.assigned_.get(t)??!1)===!0&&e.copy_&&vo(Aa(e.copy_,t,e.type_),r.handledSet_,r)})}function vo(e,t,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||xa(e)||t.has(e)||!Sa(e)||Ka(e)||(t.add(e),Da(e,(r,i)=>{if(xa(i)){let t=i[z];fo(t,n)&&(ja(e,r,Va(t),e.type_),uo(t))}else Sa(i)&&vo(i,t,n)})),e}function yo(e,t){let n=Na(e),r={type_:+!!n,scope_:t?t.scope_:eo(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0},i=r,a=bo;n&&(i=[r],a=xo);let{revoke:o,proxy:s}=Proxy.revocable(i,a);return r.draft_=s,r.revoke_=o,[s,r]}var bo={get(e,t){if(t===z)return e;let n=e.scope_.arrayMethodsPlugin_,r=e.type_===1&&typeof t==`string`;if(r&&n?.isArrayOperationMethod(t))return n.createMethodInterceptor(e,t);let i=Ba(e);if(!ka(i,t,e.type_))return wo(e,i,t);let a=i[t];if(e.finalized_||!Sa(a)||r&&e.operationMethod&&n?.isMutatingArrayMethod(e.operationMethod)&&za(t))return a;if(a===So(e.base_,t)||Co(e,t,a)){Do(e);let n=e.type_===1?+t:t,r=ko(e.scope_,a,e,n);return e.copy_[n]=r}return a},has(e,t){return t in Ba(e)},ownKeys(e){return Reflect.ownKeys(Ba(e))},set(e,t,n){let r=To(Ba(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){let r=So(Ba(e),t),i=r?.[z];if(i&&i.base_===n)return e.copy_[t]=n,e.assigned_.set(t,!1),!0;if(Ma(n,r)&&(n!==void 0||ka(e.base_,t,e.type_)))return!0;Do(e),Eo(e)}return e.copy_[t]===n&&(n!==void 0||ka(e.copy_,t,e.type_))||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_.set(t,!0),_o(e,t,n)),!0},deleteProperty(e,t){return Do(e),So(e.base_,t)!==void 0||t in e.base_?(e.assigned_.set(t,!1),Eo(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){let n=Ba(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{[ya]:!0,[_a]:e.type_!==1||t!==`length`,[va]:r[va],[ba]:n[t]}},defineProperty(){fa(11)},getPrototypeOf(e){return ma(e.base_)},setPrototypeOf(){fa(12)}},xo={};for(let e in bo){let t=bo[e];xo[e]=function(){let e=arguments;return e[0]=e[0][0],t.apply(this,e)}}xo.deleteProperty=function(e,t){return xo.set.call(this,e,t,void 0)},xo.set=function(e,t,n){return bo.set.call(this,e[0],t,n,e[0])};function So(e,t){let n=e[z];return(n?Ba(n):e)[t]}function Co(e,t,n){return e.type_!==1||!e.allIndicesReassigned_||e.assigned_?.get(t)||!Sa(n)||n[z]?!1:e.baseRefs_.has(n)}function wo(e,t,n){let r=To(t,n);return r?ba in r?r[ba]:r.get?.call(e.draft_):void 0}function To(e,t){if(!(t in e))return;let n=ma(e);for(;n;){let e=Object.getOwnPropertyDescriptor(n,t);if(e)return e;n=ma(n)}}function Eo(e){e.modified_||(e.modified_=!0,e.parent_&&Eo(e.parent_))}function Do(e){e.copy_||=(e.assigned_=new Map,Ha(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var Oo=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,t,n)=>{if(La(e)&&!La(t)){let n=t;t=e;let r=this;return function(e=n,...i){return r.produce(e,e=>t.call(this,e,...i))}}La(t)||fa(6),n!==void 0&&!La(n)&&fa(7);let r;if(Sa(e)){let i=ao(this),a=ko(i,e,void 0),o=!0;try{r=t(a),o=!1}finally{o?ro(i):io(i)}return no(i,n),so(r,i)}if(!e||!Ia(e)){if(r=t(e),r===void 0&&(r=e),r===ua&&(r=void 0),this.autoFreeze_&&Ua(r,!0),n){let t=[],i=[];Za(Ja).generateReplacementPatches_(e,r,{patches_:t,inversePatches_:i}),n(t,i)}return r}fa(1,e)},this.produceWithPatches=(e,t)=>{if(La(e))return(t,...n)=>this.produceWithPatches(t,t=>e(t,...n));let n,r;return[this.produce(e,t,(e,t)=>{n=e,r=t}),n,r]},Ra(e?.autoFreeze)&&this.setAutoFreeze(e.autoFreeze),Ra(e?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),Ra(e?.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){Sa(e)||fa(8),xa(e)&&(e=Ao(e));let t=ao(this),n=ko(t,e,void 0);return n[z].isManual_=!0,io(t),n}finishDraft(e,t){let n=e&&e[z];(!n||!n.isManual_)&&fa(9);let{scope_:r}=n;return no(r,t),so(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){let r=t[n];if(r.path.length===0&&r.op===`replace`){e=r.value;break}}n>-1&&(t=t.slice(n+1));let r=Za(Ja).applyPatches_;return xa(e)?r(e,t):this.produce(e,e=>r(e,t))}};function ko(e,t,n,r){let[i,a]=Pa(t)?Za(qa).proxyMap_(t,n):Fa(t)?Za(qa).proxySet_(t,n):yo(t,n);return(n?.scope_??eo()).drafts_.push(i),a.callbacks_=n?.callbacks_??[],a.key_=r,n&&r!==void 0?ho(n,a,r):a.callbacks_.push(function(e){e.mapSetPlugin_?.fixSetContents(a);let{patchPlugin_:t}=e;a.modified_&&t&&t.generatePatches_(a,[],e)}),i}function Ao(e){return xa(e)||fa(10,e),jo(e)}function jo(e){if(!Sa(e)||Ka(e))return e;let t=e[z],n,r=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=Ha(e,t.scope_.immer_.useStrictShallowCopy_),r=t.scope_.immer_.shouldUseStrictIteration()}else n=Ha(e,!0);return Da(n,(e,t)=>{ja(n,e,jo(t))},r),t&&(t.finalized_=!1),n}globalThis.Iterator?.from;var Mo=new Oo().produce,No=class{constructor(e){this.value=e}deref(){return this.value}},Po=typeof WeakRef>`u`?No:WeakRef,Fo=0,Io=1;function Lo(){return{s:Fo,v:void 0,o:null,p:null}}function Ro(e){return e instanceof Po?e.deref():e}function zo(e,t={}){let n=Lo(),{resultEqualityCheck:r,maxSize:i}=t,a=i!==void 0;if(a&&(!Number.isInteger(i)||i<1))throw TypeError(`maxSize must be a positive integer, received: ${i}`);let o=null,s=0,c,l=0;function u(){s>=i&&(o=n,n=Lo(),s=0)}function d(){let t=n,{length:i}=arguments;for(let e=0,n=i;e<n;e++){let n=arguments[e];if(typeof n==`function`||typeof n==`object`&&n){let e=t.o;e===null&&(t.o=e=new WeakMap);let r=e.get(n);r===void 0?(t=Lo(),e.set(n,t)):t=r}else{let e=t.p;e===null&&(t.p=e=new Map);let r=e.get(n);r===void 0?(t=Lo(),e.set(n,t),s++):t=r}}if(t.s===Io)return t.v;if(o!==null){let e=o;for(let t=0,n=i;t<n;t++){let n=arguments[t],r;if(typeof n==`function`||typeof n==`object`&&n){let t=e.o;r=t===null?void 0:t.get(n)}else{let t=e.p;r=t===null?void 0:t.get(n)}if(r===void 0){e=null;break}e=r}if(e!==null&&e.s===Io){let n=t;return n.s=Io,n.v=e.v,u(),e.v}}let d=t,f=e.apply(null,arguments);if(l++,r){let e=Ro(c);e!=null&&r(e,f)&&(f=e,l!==0&&l--),c=typeof f==`object`&&f||typeof f==`function`?new Po(f):f}return d.s=Io,d.v=f,a&&u(),f}return d.clearCache=()=>{n=Lo(),o=null,s=0,d.resetResultsCount()},d.resultsCount=()=>l,d.resetResultsCount=()=>{l=0},d}function Bo(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!=`function`)throw TypeError(t)}function Vo(e,t=`expected all items to be functions, instead received the following types: `){if(!e.every(e=>typeof e==`function`)){let n=e.map(e=>typeof e==`function`?`function ${e.name||`unnamed`}()`:typeof e).join(`, `);throw TypeError(`${t}[${n}]`)}}var Ho=e=>Array.isArray(e)?e:[e];function Uo(e){let t=Array.isArray(e[0])?e[0]:e;return Vo(t,`createSelector expects all input-selectors to be functions, but received the following types: `),t}function Wo(e,...t){let n=typeof e==`function`?{memoize:e,memoizeOptions:t}:e,r=(...e)=>{let t=0,r=0,i,a={},o=e.pop();typeof o==`object`&&(a=o,o=e.pop()),Bo(o,`createSelector expects an output function after the inputs, but received: [${typeof o}]`);let{memoize:s,memoizeOptions:c=[],argsMemoize:l=zo,argsMemoizeOptions:u=[]}={...n,...a},d=Ho(c),f=Ho(u),p=Uo(e),m=s(function(){return t++,o.apply(null,arguments)},...d),h=l(function(){r++;let{length:e}=p,t=Array(e);for(let n=0;n<e;n++)t[n]=p[n].apply(null,arguments);return i=m.apply(null,t),i},...f);return Object.assign(h,{resultFunc:o,memoizedResultFunc:m,dependencies:p,dependencyRecomputations:()=>r,resetDependencyRecomputations:()=>{r=0},lastResult:()=>i,recomputations:()=>t,resetRecomputations:()=>{t=0},memoize:s,argsMemoize:l})};return Object.assign(r,{withTypes:()=>r}),r}var Go=Wo(zo);function Ko(e){return({dispatch:t,getState:n})=>r=>i=>typeof i==`function`?i(t,n,e):r(i)}var qo=Ko(),Jo=Ko,Yo=typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]==`object`?sa:sa.apply(null,arguments)};typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION__&&window.__REDUX_DEVTOOLS_EXTENSION__;function Xo(e,t){function n(...n){if(t){let r=t(...n);if(!r)throw Error(Cs(0));return{type:e,payload:r.payload,...`meta`in r&&{meta:r.meta},...`error`in r&&{error:r.error}}}return{type:e,payload:n[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=t=>la(t)&&t.type===e,n}var Zo=class e extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,e.prototype)}static get[Symbol.species](){return e}concat(...e){return super.concat.apply(this,e)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new e(...t[0].concat(this)):new e(...t.concat(this))}};function Qo(e){return Sa(e)?Mo(e,()=>{}):e}function $o(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function es(e){return typeof e==`boolean`}var ts=()=>function(e){let{thunk:t=!0,immutableCheck:n=!0,serializableCheck:r=!0,actionCreatorCheck:i=!0}=e??{},a=new Zo;return t&&(es(t)?a.push(qo):a.push(Jo(t.extraArgument))),a},ns=`RTK_autoBatch`,rs=e=>t=>{setTimeout(t,e)},is=(e,t)=>n=>{let r=!1,i,a,o=()=>{r||(r=!0,cancelAnimationFrame(i),clearTimeout(a),n())};i=e(o),a=setTimeout(o,t)},as=(e={type:`raf`})=>t=>(...n)=>{let r=t(...n),i=!0,a=!1,o=!1,s=new Set,c=e.type===`tick`?queueMicrotask:e.type===`raf`?typeof window<`u`&&window.requestAnimationFrame?is(window.requestAnimationFrame,100):rs(10):e.type===`callback`?e.queueNotification:rs(e.timeout),l=()=>{o=!1,a&&(a=!1,s.forEach(e=>e()))};return Object.assign({},r,{subscribe(e){let t=r.subscribe(()=>i&&e());return s.add(e),()=>{t(),s.delete(e)}},dispatch(e){try{return i=!e?.meta?.[ns],a=!i,a&&(o||(o=!0,c(l))),r.dispatch(e)}finally{i=!0}}})},os=e=>function(t){let{autoBatch:n=!0}=t??{},r=new Zo(e);return n&&r.push(as(typeof n==`object`?n:void 0)),r};function ss(e){let t=ts(),{reducer:n=void 0,middleware:r,devTools:i=!0,duplicateMiddlewareCheck:a=!0,preloadedState:o=void 0,enhancers:s=void 0}=e||{},c;if(typeof n==`function`)c=n;else if(ra(n))c=oa(n);else throw Error(Cs(1));let l;l=typeof r==`function`?r(t):t();let u=sa;i&&(u=Yo({trace:!1,...typeof i==`object`&&i}));let d=os(ca(...l)),f=typeof s==`function`?s(d):d(),p=u(...f);return ia(c,o,p)}function cs(e){let t={},n=[],r,i={addCase(e,n){let r=typeof e==`string`?e:e.type;if(!r)throw Error(Cs(28));if(r in t)throw Error(Cs(29));return t[r]=n,i},addAsyncThunk(e,r){return r.pending&&(t[e.pending.type]=r.pending),r.rejected&&(t[e.rejected.type]=r.rejected),r.fulfilled&&(t[e.fulfilled.type]=r.fulfilled),r.settled&&n.push({matcher:e.settled,reducer:r.settled}),i},addMatcher(e,t){return n.push({matcher:e,reducer:t}),i},addDefaultCase(e){return r=e,i}};return e(i),[t,n,r]}function ls(e){return typeof e==`function`}function us(e,t){let[n,r,i]=cs(t),a;if(ls(e))a=()=>Qo(e());else{let t=Qo(e);a=()=>t}function o(e=a(),t){let o=[n[t.type],...r.filter(({matcher:e})=>e(t)).map(({reducer:e})=>e)];return o.filter(e=>!!e).length===0&&(o=[i]),o.reduce((e,n)=>{if(n){if(xa(e)){let r=n(e,t);return r===void 0?e:r}if(Sa(e))return Mo(e,e=>n(e,t));{let r=n(e,t);if(r===void 0){if(e===null)return e;throw Error(Cs(9))}return r}}return e},e)}return o.getInitialState=a,o}var ds=Symbol.for(`rtk-slice-createasyncthunk`);function fs(e,t){return`${e}/${t}`}function ps({creators:e}={}){let t=e?.asyncThunk?.[ds];return function(e){let{name:n,reducerPath:r=n}=e;if(!n)throw Error(Cs(11));let i=(typeof e.reducers==`function`?e.reducers(gs()):e.reducers)||{},a=Object.keys(i),o={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},s={addCase(e,t){let n=typeof e==`string`?e:e.type;if(!n)throw Error(Cs(12));if(n in o.sliceCaseReducersByType)throw Error(Cs(13));return o.sliceCaseReducersByType[n]=t,s},addMatcher(e,t){return o.sliceMatchers.push({matcher:e,reducer:t}),s},exposeAction(e,t){return o.actionCreators[e]=t,s},exposeCaseReducer(e,t){return o.sliceCaseReducersByName[e]=t,s}};a.forEach(r=>{let a=i[r],o={reducerName:r,type:fs(n,r),createNotation:typeof e.reducers==`function`};vs(a)?bs(o,a,s,t):_s(o,a,s)});function c(){let[t={},n=[],r=void 0]=typeof e.extraReducers==`function`?cs(e.extraReducers):[e.extraReducers],i={...t,...o.sliceCaseReducersByType};return us(e.initialState,e=>{for(let t in i)e.addCase(t,i[t]);for(let t of o.sliceMatchers)e.addMatcher(t.matcher,t.reducer);for(let t of n)e.addMatcher(t.matcher,t.reducer);r&&e.addDefaultCase(r)})}let l=e=>e,u=new Map,d=new WeakMap,f;function p(e,t){return f||=c(),f(e,t)}function m(){return f||=c(),f.getInitialState()}function h(t,n=!1){function r(e){let i=e[t];return i===void 0&&n&&(i=$o(d,r,m)),i}function i(t=l){return $o($o(u,n,()=>new WeakMap),t,()=>{let r={};for(let[i,a]of Object.entries(e.selectors??{}))r[i]=ms(a,t,()=>$o(d,t,m),n);return r})}return{reducerPath:t,getSelectors:i,get selectors(){return i(r)},selectSlice:r}}let g={name:n,reducer:p,actions:o.actionCreators,caseReducers:o.sliceCaseReducersByName,getInitialState:m,...h(r),injectInto(e,{reducerPath:t,...n}={}){let i=t??r;return e.inject({reducerPath:i,reducer:p},n),{...g,...h(i,!0)}}};return g}}function ms(e,t,n,r){function i(i,...a){let o=t(i);return o===void 0&&r&&(o=n()),e(o,...a)}return i.unwrapped=e,i}var hs=ps();function gs(){function e(e,t){return{_reducerDefinitionType:`asyncThunk`,payloadCreator:e,...t}}return e.withTypes=()=>e,{reducer(e){return Object.assign({[e.name](...t){return e(...t)}}[e.name],{_reducerDefinitionType:`reducer`})},preparedReducer(e,t){return{_reducerDefinitionType:`reducerWithPrepare`,prepare:e,reducer:t}},asyncThunk:e}}function _s({type:e,reducerName:t,createNotation:n},r,i){let a,o;if(`reducer`in r){if(n&&!ys(r))throw Error(Cs(17));a=r.reducer,o=r.prepare}else a=r;i.addCase(e,a).exposeCaseReducer(t,a).exposeAction(t,o?Xo(e,o):Xo(e))}function vs(e){return e._reducerDefinitionType===`asyncThunk`}function ys(e){return e._reducerDefinitionType===`reducerWithPrepare`}function bs({type:e,reducerName:t},n,r,i){if(!i)throw Error(Cs(18));let{payloadCreator:a,fulfilled:o,pending:s,rejected:c,settled:l,options:u}=n,d=i(e,a,u);r.exposeAction(t,d),o&&r.addCase(d.fulfilled,o),s&&r.addCase(d.pending,s),c&&r.addCase(d.rejected,c),l&&r.addMatcher(d.settled,l),r.exposeCaseReducer(t,{fulfilled:o||xs,pending:s||xs,rejected:c||xs,settled:l||xs})}function xs(){}var{assign:Ss}=Object;function Cs(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}function ws(e,t){var n=e+``,r=t+``;return n<r?-1:n==r?0:1}function Ts(e){if(typeof e!=`function`)throw TypeError(e+` is not a function`)}function Es(e,t,n){Ts(t),n!==void 0&&Ts(n);var r,i=[],a=[],o=[];i.forEach.call(e,function(e,s,c){if(r=t(e,s,c),r===void 0)return void o.push(e);if(!n&&typeof r==`symbol`)throw TypeError(`Can't convert symbol to string`);i.push(s),a[s]=r}),n||=ws,i.sort(function(e,t){return n(a[e],a[t])});var s=i.map(function(t){return e[t]}).concat(o);return s.length!=e.length&&(s.length=e.length),s}var Ds={lt:(e,t)=>e<t,lte:(e,t)=>e<=t,eq:(e,t)=>e==t,gte:(e,t)=>e>=t,gt:(e,t)=>e>t};function Os(e,t){let n=Ds[e];return e=>n(e,t)}function ks(e,t){let n=e=>e.copy().range(ot(0,e.domain().length)).unknown(-1),r=e=>e??``;switch(t.type){case`quantitative`:r=e=>qr(e)&&!isNaN(e)?e:-1/0;break;case`ordinal`:r=n(t.scale);break;case`nominal`:r=e=>e||``}return t=>r(e(t))}function As(e,t){let n=new Set,r=e=>{let t=n.has(e);return n.add(e),t};return e.filter(e=>!r(t(e)))}function js(e,t,n){let r=new Set,i=e=>(r.size<n&&r.add(e),r.has(e));return e.filter(e=>i(t(e)))}function Ms(e,t,n,r){if(r.operator===`in`&&r.required===`all`)return Ns(e,t,n,r.values);let i=Ps(r),a=new Set;for(let r of e)i(n(r))&&a.add(t(r));return a}function Ns(e,t,n,r){if(r.length===0)return new Set;let i=new Set(r),a=new Map;for(let r of e){let e=n(r);if(!i.has(e))continue;let o=t(r),s=a.get(o);s||(s=new Set,a.set(o,s)),s.add(e)}let o=new Set;for(let[e,t]of a)r.every(e=>t.has(e))&&o.add(e);return o}function Ps(e){if(e.operator===`in`){let t=new Set(e.values);return e=>t.has(e)}return Os(e.operator,e.operand)}function Fs(e,t,n=!1){return Es(e,t,(e,t)=>(n&&([e,t]=[t,e]),e<t?-1:+(e>t)))}function Is(e,t,n,r){let i=Os(n,r);return e.filter(e=>i(t(e)))}function Ls(e,t,n,r){let i=new Set(r),a=e=>i.has(e),o=n==`remove`?e=>!a(e):a;return e.filter(e=>o(t(e)))}function Rs(e,t){let n=e=>e!=null;return e.filter(e=>n(t(e)))}function zs(e,t){let n=[];for(let r of e){let e=new Set;for(let n of r)e.add(t(n));e.size>0&&n.push(e)}if(!n.length)return[];let r=[];for(let e of n[0]){let t=!0;for(let r=1;r<n.length&&t;r++)t=n[r].has(e);t&&r.push(e)}return r}var Bs={UNDO:`@@redux-undo/UNDO`,REDO:`@@redux-undo/REDO`,JUMP_TO_FUTURE:`@@redux-undo/JUMP_TO_FUTURE`,JUMP_TO_PAST:`@@redux-undo/JUMP_TO_PAST`,JUMP:`@@redux-undo/JUMP`,CLEAR_HISTORY:`@@redux-undo/CLEAR_HISTORY`},Vs={undo(){return{type:Bs.UNDO}},redo(){return{type:Bs.REDO}},jumpToFuture(e){return{type:Bs.JUMP_TO_FUTURE,index:e}},jumpToPast(e){return{type:Bs.JUMP_TO_PAST,index:e}},jump(e){return{type:Bs.JUMP,index:e}},clearHistory(){return{type:Bs.CLEAR_HISTORY}}};function Hs(e,t=[]){return Array.isArray(e)?e:typeof e==`string`?[e]:t}function Us(e){return typeof e.present<`u`&&typeof e.future<`u`&&typeof e.past<`u`&&Array.isArray(e.future)&&Array.isArray(e.past)}function Ws(e,t,n,r=null){return{past:e,present:t,future:n,group:r,_latestUnfiltered:t,index:e.length,limit:e.length+n.length+1}}var Gs,Ks,qs={prevState:`#9E9E9E`,action:`#03A9F4`,nextState:`#4CAF50`};function Js(){Ks={header:[],prev:[],action:[],next:[],msgs:[]}}function Ys(){let{header:e,prev:t,next:n,action:r,msgs:i}=Ks;console.group?(console.groupCollapsed(...e),console.log(...t),console.log(...r),console.log(...n),console.log(...i),console.groupEnd()):(console.log(...e),console.log(...t),console.log(...r),console.log(...n),console.log(...i))}function Xs(e,t,n){return[`%c${e}`,`color: ${t}; font-weight: bold`,n]}function Zs(e,t){Js(),Gs&&(console.group?(Ks.header=[`%credux-undo`,`font-style: italic`,`action`,e.type],Ks.action=Xs(`action`,qs.action,e),Ks.prev=Xs(`prev history`,qs.prevState,t)):(Ks.header=[`redux-undo action`,e.type],Ks.action=[`action`,e],Ks.prev=[`prev history`,t]))}function Qs(e){Gs&&(console.group?Ks.next=Xs(`next history`,qs.nextState,e):Ks.next=[`next history`,e],Ys())}function B(...e){Gs&&(Ks.msgs=Ks.msgs.concat([...e,`
`]))}function $s(e){Gs=e}function ec(e,t){let n=Ws([],e,[]);return t&&(n._latestUnfiltered=null),n}function tc(e,t,n,r){let i=e.past.length+1;B(`inserting`,t),B(`new free: `,n-i);let{past:a,_latestUnfiltered:o}=e,s=n&&n<=i,c=a.slice(+!!s);return Ws(o==null?c:[...c,o],t,[],r)}function nc(e,t){if(t<0||t>=e.future.length)return e;let{past:n,future:r,_latestUnfiltered:i}=e,a=[...n,i,...r.slice(0,t)],o=r[t];return Ws(a,o,r.slice(t+1))}function rc(e,t){if(t<0||t>=e.past.length)return e;let{past:n,future:r,_latestUnfiltered:i}=e,a=n.slice(0,t),o=[...n.slice(t+1),i,...r],s=n[t];return Ws(a,s,o)}function ic(e,t){return t>0?nc(e,t-1):t<0?rc(e,e.past.length+t):e}function ac(e,t){return t.indexOf(e)>-1?e:!e}function oc(e,t={}){$s(t.debug);let n={limit:void 0,filter:()=>!0,groupBy:()=>null,undoType:Bs.UNDO,redoType:Bs.REDO,jumpToPastType:Bs.JUMP_TO_PAST,jumpToFutureType:Bs.JUMP_TO_FUTURE,jumpType:Bs.JUMP,neverSkipReducer:!1,ignoreInitialState:!1,syncFilter:!1,...t,initTypes:Hs(t.initTypes,[`@@redux-undo/INIT`]),clearHistoryType:Hs(t.clearHistoryType,[Bs.CLEAR_HISTORY])},r=n.neverSkipReducer?(t,n,...r)=>({...t,present:e(t.present,n,...r)}):e=>e,i;return(t=i,a={},...o)=>{Zs(a,t);let s=t;if(!i){if(B(`history is uninitialized`),t===void 0)return s=ec(e(t,{type:`@@redux-undo/CREATE_HISTORY`},...o),n.ignoreInitialState),B(`do not set initialState on probe actions`),Qs(s),s;Us(t)?(s=i=n.ignoreInitialState?t:Ws(t.past,t.present,t.future),B(`initialHistory initialized: initialState is a history`,i)):(s=i=ec(t,n.ignoreInitialState),B(`initialHistory initialized: initialState is not a history`,i))}let c;switch(a.type){case void 0:return s;case n.undoType:return c=ic(s,-1),B(`perform undo`),Qs(c),r(c,a,...o);case n.redoType:return c=ic(s,1),B(`perform redo`),Qs(c),r(c,a,...o);case n.jumpToPastType:return c=rc(s,a.index),B(`perform jumpToPast to ${a.index}`),Qs(c),r(c,a,...o);case n.jumpToFutureType:return c=nc(s,a.index),B(`perform jumpToFuture to ${a.index}`),Qs(c),r(c,a,...o);case n.jumpType:return c=ic(s,a.index),B(`perform jump to ${a.index}`),Qs(c),r(c,a,...o);case ac(a.type,n.clearHistoryType):return c=ec(s.present,n.ignoreInitialState),B(`perform clearHistory`),Qs(c),r(c,a,...o);default:if(c=e(s.present,a,...o),n.initTypes.some(e=>e===a.type))return B(`reset history due to init action`),Qs(i),i;if(s._latestUnfiltered===c)return s;if(typeof n.filter==`function`&&!n.filter(a,c,s)){let e=Ws(s.past,c,s.future,s.group);return n.syncFilter||(e._latestUnfiltered=s._latestUnfiltered),B(`filter ignored action, not storing it in past`),Qs(e),e}let t=n.groupBy(a,c,s);if(t!=null&&t===s.group){let e=Ws(s.past,c,s.future,s.group);return B(`groupBy grouped the action with the previous action`),Qs(e),e}return s=tc(s,c,n.limit,t),B(`inserted new state into history`),Qs(s),s}}}var sc=`_augmented`;function cc(e){return t=>(Array.isArray(e)?e:Object.keys(e)).some(e=>Jr(e)&&t.type.startsWith(e))}function lc(e){if(`payload`in e){let t=e.payload;if(typeof t==`object`&&`_augmented`in t){let{[sc]:n,...r}=t;return{...e,payload:r}}}return e}function uc(e){return(t,n)=>e(n)?lc(n):t??null}function dc(e,t={}){let n=cc(e),r=uc(n);return oc(oa({...e,lastAction:r}),{filter:n,ignoreInitialState:!0,...t})}function fc(e){return`aggregation`in e&&`interval`in e&&(pc(e.interval)||mc(e.interval))}function pc(e){return Array.isArray(e)}function mc(e){return typeof e==`object`&&!!e&&`type`in e&&e.type===`selection`&&`selector`in e}var hc=new Map([{op:`itemCount`,label:`Item count`,description:`Number of features in the interval`,preservesScaleDomain:!1},{op:`count`,label:`Count`,description:`Number of non-missing values in the interval`,preservesScaleDomain:!1},{op:`min`,label:`Min`,description:`Smallest value in the interval`,preservesScaleDomain:!0},{op:`max`,label:`Max`,description:`Largest value in the interval`,preservesScaleDomain:!0},{op:`weightedMean`,label:`Weighted mean`,description:`Mean weighted by clipped overlap length (or 1 for points)`,preservesScaleDomain:!0},{op:`variance`,label:`Variance`,description:`Population variance weighted by clipped overlap length`,preservesScaleDomain:!1}].map(e=>[e.op,e]));function gc(e){let t=hc.get(e);if(!t)throw Error(`Unknown aggregation op: `+e);return t}function _c(e){return gc(e).label.toLowerCase()}function vc(e){return e===`count`?`count`:_c(e)}function yc(e){return e.operator===`in`?e.field+` in {`+e.values.map(xc).join(`, `)+`}`:e.field+` `+bc(e.operator)+` `+xc(e.value)}function bc(e){switch(e){case`eq`:return`=`;case`lt`:return`<`;case`lte`:return`<=`;case`gt`:return`>`;case`gte`:return`>=`;case`in`:return`in`;default:throw Error(`Unknown feature filter operator: `+e)}}function xc(e){return e===null?`null`:String(e)}function Sc(e){let t=e.specifier;return!t||typeof t!=`object`||!fc(t)||gc(t.aggregation.op).preservesScaleDomain}function Cc(e,t,n){let r=n?` where `+yc(n):``;return e===`itemCount`?vc(e)+(n?`(`+r.trim()+`)`:``):e===`count`?vc(e)+`(`+t+r+`)`:_c(e)+`(`+t+r+`)`}function wc(e){return e??void 0}function Tc(e,t){let n=kc(e);if(n.length===0)return e.trim();let{prefix:r,restTokens:i}=Ec(n),a=r&&i.length>0?`_`:``,o=Math.max(0,t-r.length-a.length);if(i.length===0)return r.length>0?r:e.trim();let s=Oc(i,o,r.length>0),c=r+a+s;if(a&&c.length>t){let e=r+s;e.length<=t&&(c=e)}return c.length>t?c.slice(0,t):c}function Ec(e){let t=e.map(e=>e.toLowerCase());for(let n of[{match:[`weighted`,`mean`],prefix:`wMean`},{match:[`item`,`count`],prefix:`n`},{match:[`count`],prefix:`n`},{match:[`mean`],prefix:`mean`},{match:[`median`],prefix:`med`},{match:[`min`],prefix:`min`},{match:[`max`],prefix:`max`},{match:[`variance`],prefix:`var`},{match:[`stdev`],prefix:`sd`},{match:[`stddev`],prefix:`sd`},{match:[`sd`],prefix:`sd`},{match:[`sum`],prefix:`sum`}])if(Dc(t,n.match))return{prefix:n.prefix,restTokens:e.slice(n.match.length)};return{prefix:``,restTokens:e}}function Dc(e,t){if(e.length<t.length)return!1;for(let n=0;n<t.length;n+=1)if(e[n]!==t[n])return!1;return!0}function Oc(e,t,n){let r=[],i=jc(e,!1),a=jc(e,!0),o=n?[a,i]:[i,a];for(let e of o)e.length>0&&!r.includes(e)&&r.push(e);if(e.length>2){let t=jc([e[0],e[e.length-1]],!0);t!==a&&r.push(t)}for(let t=e.length-1;t>0;--t){let n=jc(e.slice(0,t),!0);r.includes(n)||r.push(n)}for(let e of r)if(e.length<=t)return e;return r[0].slice(0,t)}function kc(e){let t=e.trim();if(!t)return[];let n=t.replace(/([a-z0-9])([A-Z])/g,`$1 $2`).replace(/([A-Z])([A-Z][a-z])/g,`$1 $2`).replace(/([a-zA-Z])([0-9])/g,`$1 $2`).replace(/([0-9])([a-zA-Z])/g,`$1 $2`).replace(/[^a-zA-Z0-9]+/g,` `),r=new Set([`the`,`of`,`and`,`or`,`for`,`to`,`a`,`an`]);return n.split(` `).map(e=>e.trim()).filter(e=>e.length>0).filter(e=>!r.has(e.toLowerCase()))}function Ac(e,t,n){return/^[A-Z0-9]+$/.test(e)?e:n&&t===0?e[0].toLowerCase():e.length<=4?e:e.length<=8?e.slice(0,4):e.slice(0,3)}function jc(e,t){return Mc(e.map((e,n)=>Ac(e,n,t)))}function Mc(e){return e.map((e,t)=>t===0||e.length===0||/^[A-Z0-9]+$/.test(e)?e:e[0].toUpperCase()+e.slice(1)).join(``)}function Nc(e,t={}){if(!e)throw Error(`Attribute info is missing.`);let n=e.type;if(n===`nominal`||n===`ordinal`||n===`quantitative`)return n;if(t.strict===!1)return null;throw Error(`Unsupported data type: `+n)}function Pc(e,t,n,r){let i=e.trim();if(i.length===0)return`Attribute name is required.`;let a=Fc(i,t.trim(),Nc(r));return n.includes(a)?`Name already exists. Choose another name or group.`:null}function Fc(e,t,n){let r={[e]:{type:n}};if(t.length===0)return Object.keys(r)[0];let i=nr(r,t,`/`);return Object.keys(i)[0]}function Ic(e,t){let n=zc(t.scale);return{attribute:e,name:t.name,groupPath:wc(t.groupPath),...n?{scale:n}:t.scale===null?{scale:null}:{}}}function Lc(e,t){return e.scale===void 0?Rc(t):zc(e.scale)}function Rc(e){if(Sc(e.attribute))return zc(`scaleSpec`in e?e.scaleSpec:e.scale?.props)}function zc(e){if(!e)return;let t=structuredClone(e),n=t.range;return n&&(!Array.isArray(n)||!n.every(Bc))&&delete t.range,Object.keys(t).length>0?t:void 0}function Bc(e){return typeof e==`string`&&Pe(e)!=null}function Vc(e,t){let n=new Set(t),r=Hc(e)??(e.name&&e.name.length>0?e.name.trim():`Derived`),i=[],a=r.length>20,o=a?Tc(r,20):``;if(a&&o.length>0&&o!==r&&i.push(o),i.push(r),!a&&n.has(r)){let e=Tc(r,20);e.length>0&&e!==r&&i.push(e)}for(let e of i){let t=Kc(e,n);if(t)return t}throw Error(`Unable to generate a unique metadata attribute name.`)}function Hc(e){let t=e.attribute.specifier;if(!t||typeof t!=`object`||!fc(t)||!t.featureFilter)return null;let n=Uc(t.featureFilter);return t.aggregation.op===`count`||t.aggregation.op===`itemCount`?n+`_count`:Gc(t.aggregation.op)+`_`+n+`_`+t.field}function Uc(e){return e.operator===`eq`?Wc(xc(e.value)):e.operator===`in`?e.values.map(e=>Wc(xc(e))).join(`_`):Wc(e.field)+`_`+e.operator+`_`+Wc(xc(e.value))}function Wc(e){return e.replace(/[^a-zA-Z0-9]+/g,`_`).replace(/^_+|_+$/g,``)}function Gc(e){switch(e){case`itemCount`:return`count`;case`count`:return`count`;case`min`:return`min`;case`max`:return`max`;case`weightedMean`:return`wMean`;case`variance`:return`var`;default:throw Error(`Unknown aggregation op: `+e)}}function Kc(e,t){if(!t.has(e))return e;for(let n=2;n<2**53-1;n+=1){let r=qc(e,`-`+String(n));if(!t.has(r))return r}return null}function qc(e,t){if(e.length+t.length<=32)return e+t;let n=Math.max(1,32-t.length);return e.slice(0,n)+t}var Jc=`sampleView`;function Yc(){return{sampleData:void 0,sampleMetadata:{entities:{},attributeNames:[]},groupMetadata:[],rootGroup:{name:`ROOT`,title:`Root`,samples:[]}}}function Xc(e){let t=e.payload[sc]?.values;if(!t)throw Error(`No accessed values provided. Did you remember to use SampleView.dispatchAttributeAction()?`);return e=>t[e]}function Zc(e){let t=e.payload[sc],n=t?.values,r=t?.conditionValues;if(!n||!r)throw Error(`No accessed category and condition values provided. Did you remember to use SampleView.dispatchAttributeAction()?`);return{categoryAccessor:e=>n[e],conditionAccessor:e=>r[e]}}function Qc(e){if(!Number.isInteger(e)||e<1)throw Error(`Grouping level must be a positive integer.`);return e-1}function $c(e,t){let n={};for(let r of al(e))for(let e of r.samples)n[e]=t(e);return n}function el(e,t){if(!e.sampleData)throw Error(`Samples must be set before setting metadata!`);let n=t.columnarMetadata,r=Object.keys(n).filter(e=>e!==`sample`),i={entities:Object.fromEntries(vr(n).map(e=>{let{sample:t,...n}=e;return[String(t),n]})),attributeNames:r},a=_r(i,t.attributeDefs,`/`),o={...i,attributeDefs:a},s=Ea(e.sampleMetadata)??e.sampleMetadata,c=t.replace?o:lr(s,o);e.sampleMetadata=t.replace?Ua(o):Ua(c)}var tl=hs({name:Jc,initialState:Yc(),reducers:{setSamples:(e,t)=>{let n=t.payload.samples;if(e.sampleData)throw Error(`Samples have already been set!`);if(n.some(e=>e.id===void 0||e.id===null))throw Error(`The sample data contains missing sample ids or the "sample" column is missing!`);if(new Set(n.map(e=>e.id)).size!=n.length)throw Error(`The sample data contains duplicate sample ids!`);let r=n.map((e,t)=>({...e,indexNumber:t}));e.sampleData={ids:r.map(e=>e.id),entities:Object.fromEntries(r.map(e=>[e.id,e]))},e.rootGroup={name:`ROOT`,title:`Root`,samples:e.sampleData.ids}},addMetadata:(e,t)=>{el(e,t.payload)},deriveMetadata:(e,t)=>{let n=t.payload[sc]?.metadata;if(!n)throw Error(`Derived metadata payload is missing. Did you remember to use IntentExecutor.dispatch()?`);el(e,n)},addMetadataFromSource:(e,t)=>{let n=t.payload[sc]?.metadata;if(!n)throw Error(`Metadata source payload is missing. Did you remember to use IntentExecutor.dispatch()?`);el(e,n)},sortBy:(e,t)=>{rl(e,e=>Fs(e,Xc(t),nl(t.payload.order)))},retainFirstOfEach:(e,t)=>{rl(e,e=>As(e,Xc(t)))},retainFirstNCategories:(e,t)=>{rl(e,e=>js(e,Xc(t),t.payload.n))},filterByQuantitative:(e,t)=>{rl(e,e=>Is(e,Xc(t),t.payload.operator,t.payload.operand))},retainCategoriesByAttribute:(e,t)=>{let{categoryAccessor:n,conditionAccessor:r}=Zc(t),i=Ms(al(e).flatMap(e=>e.samples),n,r,t.payload.condition);rl(e,e=>e.filter(e=>i.has(n(e))))},filterByNominal:(e,t)=>{rl(e,e=>Ls(e,Xc(t),t.payload.remove?`remove`:`retain`,t.payload.values))},removeUndefined:(e,t)=>{rl(e,e=>Rs(e,Xc(t)))},groupCustomCategories:(e,t)=>{let n=Al(Xc(t),t.payload.groups);il(e,e=>pl(e,n,Object.keys(t.payload.groups))),e.groupMetadata.push({attribute:t.payload.attribute})},groupByNominal:(e,t)=>{il(e,e=>pl(e,Xc(t),t.payload[sc].domain)),e.groupMetadata.push({attribute:t.payload.attribute})},groupToQuartiles:(e,t)=>{il(e,e=>_l(e,Xc(t))),e.groupMetadata.push({attribute:t.payload.attribute})},groupByThresholds:(e,t)=>{il(e,e=>gl(e,Xc(t),t.payload.thresholds,t.payload.groupTitles)),e.groupMetadata.push({attribute:t.payload.attribute})},removeGroup:(e,t)=>{let n=e.rootGroup;if(cl(n))vl(n,t.payload.path);else throw Error(`Cannot remove sample groups before grouping.`)},retainGroupsByRank:(e,t)=>{let n=e.rootGroup;if(cl(n))yl(n,Qc(t.payload.level),t.payload.measure,t.payload.limit,t.payload.order);else throw Error(`Cannot retain sample groups before grouping.`)},retainGroupsBySize:(e,t)=>{let n=e.rootGroup;if(cl(n))bl(n,Qc(t.payload.level),t.payload.measure,t.payload.operator,t.payload.operand);else throw Error(`Cannot retain sample groups before grouping.`)},ungroup:(e,t)=>{let n=e.rootGroup;if(cl(n)){let r=Qc(t.payload.level);xl(n,r),e.groupMetadata.splice(r)}else throw Error(`Cannot ungroup samples before grouping.`)},retainMatched:(e,t)=>{let n=Xc(t),r=zs(al(e).map(e=>e.samples),n);rl(e,e=>Ls(e,n,`retain`,r))}}});function nl(e){let t=e??`descending`;if(t===`ascending`)return!1;if(t===`descending`)return!0;throw Error(`Invalid sort order: `+t)}function rl(e,t){for(let n of al(e))n.samples=t(n.samples)}function il(e,t){for(let n of al(e))t(n)}function al(e){return ol(e).map(e=>bt(e))}function ol(e){let t=[],n=[],r=e=>{if(t.push(e),cl(e))for(let t of e.groups)r(t);else n.push([...t]);t.pop()};return r(e.rootGroup),n}function sl(e){return ol(e).filter(e=>e.at(-1).samples.length>0)}function cl(e){return`groups`in e}function*ll(e){if(yield[e],cl(e))for(let t of e.groups)for(let n of ll(t))yield[e,...n]}var ul=Go(e=>e.sampleData?.entities,e=>e&&Object.values(e));function dl(e,t,n){if(!e.type.startsWith(`sampleView/`))return e;let r=e.type.split(`/`)[1];if(!(r in tl.actions))throw Error(`Invalid action type: ${r}`);if(!e.payload.attribute)return e;let i=n(e.payload.attribute);if(!i)throw Error(`Attribute info for attribute "${e.payload.attribute}" not found`);if(r===`deriveMetadata`)return fl(e,t,i);let a=i.accessor,o=r==`sortBy`?ks(e=>a(e,t),i):a,s={values:$c(t,e=>o(e,t))};if(r==`groupByNominal`&&(s.domain=i.scale?.domain()),r===`retainCategoriesByAttribute`){let r=n(e.payload.condition.attribute);s.conditionValues=$c(t,e=>r.accessor(e,t))}return{...e,payload:{...e.payload,[sc]:s}}}function fl(e,t,n){if(!t.sampleData)throw Error(`Sample data has not been initialized.`);let r=e.payload.name.trim();if(r.length===0)throw Error(`Derived metadata name is missing.`);let i=t.sampleData.ids,a=n.valuesProvider({sampleIds:i,sampleHierarchy:t});if(a.length!==i.length)throw Error(`Derived metadata values length does not match sample ids.`);let o={sample:i,[r]:a},s=Nc(n,{strict:!1}),c=Lc(e.payload,n),l={[r]:{type:wc(s),...c?{scale:c}:{}}},u=e.payload.groupPath?.trim()??``,d=u.length>0?{columnarMetadata:fr(o,u,`/`),attributeDefs:nr(l,u,`/`)}:{columnarMetadata:o,attributeDefs:l};return{...e,payload:{...e.payload,[sc]:{metadata:d}}}}function pl(e,t,n,r,i){if(r&&!n)throw Error(`Custom labels need explicit group order!`);let a=vt(e.samples,t),o=n?n.map((e,t)=>({name:e,title:r?r[t]:void 0,generatedTitle:i?i[t]:void 0,samples:a.get(e)})).filter(e=>e.samples):[...a].map(([e,t])=>({name:e,title:void 0,generatedTitle:void 0,samples:t})),s=e;s.groups=o.map(e=>({name:``+e.name,title:e.title??e.name,...e.generatedTitle?{generatedTitle:e.generatedTitle}:{},samples:e.samples})),delete e.samples}function ml(e,t){if(!e)return;if(e.length!==t)throw Error(`Expected ${t} threshold group titles, got ${e.length}.`);let n=e.map(e=>e.trim()),r=new Set;for(let e of n){if(!e)throw Error(`Threshold group titles must be non-empty.`);if(r.has(e))throw Error(`Duplicate threshold group title: "${e}".`);r.add(e)}return n}function hl(e,t,n,r){let i=e=>`Group ${e+1}`,a=ot(n.length-1).reverse(),o=ot(n.length-1).map(e=>kl(n[e],n[e+1])),s=ml(r,o.length),c=Tl(t,n.slice(1,n.length-1));pl(e,e=>i(c(e)),a.map(i),a.map(e=>s?.[e]??o[e]),a.map(e=>o[e]))}function gl(e,t,n,r){hl(e,t,[{operator:`lt`,operand:-1/0},...n,{operator:`lte`,operand:1/0}],r)}function _l(e,t){let n=Dl(El(e.samples,t,[0,.25,.5,.75,1]));n.length==1&&n.push(n[0]),hl(e,t,n.map((e,t,n)=>({operator:t==n.length-1?`lte`:`lt`,operand:e})))}function vl(e,t){if(t.length==0)throw Error(`Cannot remove the root sample group.`);let n=e.groups.findIndex(e=>e.name==t[0]);if(n<0)throw Error(`Sample group path not found: `+t.join(` / `));if(t.length==1)e.groups.splice(n,1);else if(t.length>1){let r=e.groups[n];if(cl(r))vl(r,t.slice(1));else throw Error(`Sample group path does not refer to a nested group: `+t.join(` / `))}}function yl(e,t,n,r,i){if(n!==`size`)throw Error(`Unsupported group measure: `+n);wl(e,t,e=>{let t=e.groups.map((e,t)=>({group:e,index:t,size:Cl(e)})).sort((e,t)=>e.size===t.size?e.index-t.index:i===`descending`?t.size-e.size:e.size-t.size).slice(0,r),n=new Set(t.map(e=>e.group));e.groups=e.groups.filter(e=>n.has(e))})}function bl(e,t,n,r,i){if(n!==`size`)throw Error(`Unsupported group measure: `+n);let a=Os(r,i);wl(e,t,e=>{e.groups=e.groups.filter(e=>a(Cl(e)))})}function xl(e,t){wl(e,t,e=>{let t=e;t.samples=e.groups.flatMap(e=>Sl(e)),delete e.groups})}function Sl(e){return cl(e)?e.groups.flatMap(e=>Sl(e)):e.samples}function Cl(e){return cl(e)?e.groups.reduce((e,t)=>e+Cl(t),0):e.samples.length}function wl(e,t,n){if(!Number.isInteger(t)||t<0)throw Error(`Grouping level must be a non-negative integer.`);let r=!1,i=(e,a)=>{if(a===t)r=!0,n(e);else for(let t of e.groups)cl(t)&&i(t,a+1)};if(i(e,0),!r)throw Error(`Grouping level not found: `+t)}function Tl(e,t){return n=>{let r=e(n);if(qr(r)&&!isNaN(r)){for(let e=0;e<t.length;e++)if(t[e].operator==`lt`){if(r<t[e].operand)return e}else if(r<=t[e].operand)return e;return t.length}}}function El(e,t,n){let r=st(e.map(t).filter(e=>qr(e)&&!isNaN(e)));return n.map(e=>ut(r,e))}function Dl(e){let t=[e[0]];for(let n=1;n<e.length;n++)e[n]!=e[n-1]&&t.push(e[n]);return t}var Ol=Me(`.3~r`),kl=(e,t)=>`${e.operator==`lt`?`[`:`(`}${Ol(e.operand)}, ${Ol(t.operand)}${t.operator==`lte`?`]`:`)`}`;function Al(e,t){let n=new Map;for(let[e,r]of Object.entries(t))for(let t of r)n.set(t,e);return t=>n.get(e(t))}var jl=class extends F{static properties={...super.properties,attributeInfo:{},sampleView:{},thresholds:{},groupTitles:{},validationError:{},values:{}};static styles=[...super.styles,A`
            .group-by-thresholds-form {
                width: 27em;
            }

            .group-color {
                display: inline-block;
                width: 0.7em;
                height: 0.7em;
            }

            .threshold-groups {
                margin-top: var(--gs-basic-spacing);

                text-align: left;
                font-size: 90%;

                :is(th, td) {
                    padding-right: 1em;

                    &:nth-child(2) {
                        min-width: 9em;
                    }
                }

                input[type="text"] {
                    width: 12em;
                    margin-bottom: 0;
                    padding-top: 0.2em;
                    padding-bottom: 0.2em;
                }
            }

            gs-histogram {
                margin-top: var(--gs-basic-spacing, 10px);
                margin-bottom: var(--gs-basic-spacing, 10px);
            }
        `];constructor(){super(),this.thresholds=[],this.groupTitles=[],this.validationError=void 0,this.attributeInfo=null,this.sampleView=null,this.values=[]}willUpdate(e){e.has(`attributeInfo`)&&this.attributeInfo&&(this.dialogTitle=`Group by threshold on ${this.attributeInfo.name}`)}#e(e,t){return t>0&&(e=Math.max(e,this.thresholds[t-1].operand)),t<this.thresholds.length-1&&(e=Math.min(e,this.thresholds[t+1].operand)),e}#t(){let e=this.thresholds.length+1;for(;this.groupTitles.length<e;)this.groupTitles.push(``);this.groupTitles.length>e&&(this.groupTitles.length=e)}#n(e){return this.groupTitles[e]??``}#r(){return Array.from({length:this.thresholds.length+1},(e,t)=>this.#n(t))}#i(e,t){let n=e.target.value;this.thresholds[t].operator=n,this.validationError=void 0,this.requestUpdate()}#a(e,t){let n=e.target.value;/^\d+(\.\d+)?$/.test(n)&&(this.thresholds[t].operand=this.#e(+n,t),this.validationError=void 0,this.requestUpdate())}#o(e,t){this.groupTitles[t]=e.target.value,this.validationError=void 0,this.requestUpdate()}#s(e){let t=this.thresholds.findIndex(t=>t.operand>e.value),n=t<0?this.thresholds.length:t;this.#t(),this.thresholds.splice(n,0,{operand:e.value,operator:`lt`}),this.groupTitles.splice(n+1,0,``),this.validationError=void 0,this.requestUpdate()}#c(e){this.thresholds[e.index].operand=this.#e(e.value,e.index),this.validationError=void 0,this.requestUpdate()}#l(e){this.#t(),this.thresholds.splice(e,1),this.groupTitles.splice(e+1,1),this.validationError=void 0,this.requestUpdate()}#u(){let e=this.#r().map(e=>e.trim());if(e.every(e=>!e))return;let t=e.findIndex(e=>!e);if(t>=0)throw Error(`Group ${t+1} is missing a title.`);let n=new Set;for(let t of e){if(n.has(t))throw Error(`Duplicate group title: "${t}".`);n.add(t)}return e}renderBody(){return j`<div class="gs-form-group group-by-thresholds-form">
            ${this.validationError?j`<div class="gs-alert danger">
                      ${P(Nn).node[0]}
                      <span>${this.validationError}</span>
                  </div>`:k}

            <label>Split into groups using the thresholds:</label>

            <gs-histogram
                .values=${this.values}
                .thresholds=${this.thresholds.map(e=>e.operand)}
                .operators=${this.thresholds.map(e=>e.operator)}
                .showThresholdNumbers=${!0}
                @add=${e=>this.#s(e)}
                @adjust=${e=>this.#c(e)}
            ></gs-histogram>

            ${this.thresholds.map((e,t)=>j` <div class="threshold-flex">
                        <select
                            .value=${e.operator}
                            @change=${e=>this.#i(e,t)}
                        >
                            <option value="lt">${`<`}</option>
                            <option value="lte">${`≤`}</option>
                        </select>
                        <input
                            .value=${``+e.operand}
                            type="text"
                            placeholder="Numeric value"
                            @input=${e=>this.#a(e,t)}
                            @blur=${e=>{e.target.value=``+this.thresholds[t].operand}}
                        />
                        <button
                            @click=${()=>this.#l(t)}
                            class="btn"
                            title="Remove"
                        >
                            ${P(hn).node[0]}
                        </button>
                    </div>`)}
            ${this.thresholds.length?j`<small>
                          The operator specifies whether the upper endpoint of
                          the interval (<em>i.e.</em>, the group) is exclusive
                          (&lt;) or inclusive(&le;).
                      </small>
                      ${(()=>{let e=[{operand:-1/0,operator:`lt`},...this.thresholds,{operand:1/0,operator:`lte`}],t=Tl(e=>e,e),n=Array(e.length-1).fill(0);for(let e of this.values)n[t(e)-1]++;let r=[];for(let t=1;t<e.length;t++)r.push({index:t-1,name:t,interval:kl(e[t-1],e[t]),n:n[t-1]});return j`<table class="threshold-groups">
                <thead>
                    <tr>
                        <th>Group</th>
                        <th>Interval</th>
                        <th>n</th>
                        <th>Custom title</th>
                    </tr>
                </thead>
                <tbody>
                    ${r.map(e=>j`
                            <tr>
                                <td>
                                    <span
                                        class="group-color"
                                        style="background-color: ${Pi[e.index]}"
                                    ></span>
                                    ${e.name}
                                </td>
                                <td>${e.interval}</td>
                                <td>${e.n}</td>
                                <td>
                                    <input
                                        .value=${this.#n(e.index)}
                                        type="text"
                                        placeholder="Defaults to interval"
                                        @input=${t=>this.#o(t,e.index)}
                                    />
                                </td>
                            </tr>
                        `)}
                </tbody>
            </table>`})()}`:k}
        </div>`}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Group`,()=>this.#d(),{iconDef:yn,isPrimary:!0})]}#d(){if(!this.thresholds.length)throw Error(`At least one threshold is required.`);let e;try{e=this.#u()}catch(e){return this.validationError=e.message,this.requestUpdate(),!0}this.sampleView.dispatchAttributeAction(this.sampleView.actions.groupByThresholds({attribute:this.attributeInfo.attribute,thresholds:this.thresholds,...e?{groupTitles:e}:{}})),this.finish({ok:!0})}};customElements.define(`gs-group-by-thresholds-dialog`,jl);function Ml(e,t){return L(`gs-group-by-thresholds-dialog`,n=>{n.thresholds=[],n.groupTitles=[``],n.validationError=void 0,n.attributeInfo=e,n.sampleView=t,n.values=Ki(e,t.leafSamples,t.sampleHierarchy)})}var Nl=class extends F{static properties={...super.properties,attributeInfo:{},sampleView:{},n:{type:Number}};constructor(){super(),this.attributeInfo=null,this.sampleView=null,this.n=5}firstUpdated(){super.firstUpdated?.();let e=this.attributeInfo?.title??`attribute`;this.dialogTitle=j`Retain first n categories of <em>${e}</em>`}renderBody(){let e=this.attributeInfo?.title??`attribute`;return j`
            <div class="gs-alert info">
                ${P(Bn).node[0]}
                <span>
                    Retain all samples from the first distinct
                    <em>${e}</em> values in the current sample order. Sort
                    samples first to control which values come first.
                </span>
            </div>
            <div class="gs-form-group">
                <label>Number of categories to retain:</label>
                <input
                    autofocus
                    type="number"
                    min="1"
                    .valueAsNumber=${this.n}
                    @change=${e=>{this.n=e.currentTarget.valueAsNumber}}
                />
            </div>
        `}renderButtons(){return[this.makeButton(`Cancel`,()=>{this.finish({ok:!1})}),this.makeButton(`Retain`,()=>this.#e(),{iconDef:N,isPrimary:!0})]}#e(){try{this.sampleView.dispatchAttributeAction(this.sampleView.actions.retainFirstNCategories({attribute:this.attributeInfo.attribute,n:this.n})),this.finish({ok:!0,data:{n:this.n}})}catch(e){console.warn(e),this.finish({ok:!1,reason:`error`})}}};customElements.define(`gs-retain-first-n-categories-dialog`,Nl);function Pl(e,t){return L(`gs-retain-first-n-categories-dialog`,n=>{n.attributeInfo=e,n.sampleView=t})}var Fl=class extends F{static properties={...super.properties,categoryAttributeInfo:{},conditionAttributeInfo:{},sampleView:{},operator:{},operand:{},values:{},required:{}};static styles=[...super.styles,A`
            .retain-categories-form {
                width: 25em;
            }

            .gs-form-group {
                .requirement-row {
                    margin-top: var(--gs-basic-spacing);
                    display: grid;
                    gap: 0.2em;

                    label {
                        margin-bottom: 0;
                    }
                }
            }
        `];constructor(){super(),this.categoryAttributeInfo=null,this.conditionAttributeInfo=null,this.sampleView=null,this.operator=`gt`,this.operand=void 0,this.values=[],this.required=`any`}willUpdate(e){(e.has(`categoryAttributeInfo`)||e.has(`conditionAttributeInfo`))&&(this.dialogTitle=`Retain categories by condition`)}#e(e){this.operator=e.operator,this.operand=e.operand}renderBody(){return j`<div class="gs-form-group retain-categories-form">
            <p>
                Retain all ${this.categoryAttributeInfo.title} categories where
                ${this.conditionAttributeInfo.type===`quantitative`?`at least one sample has`:`samples have`}
                ${this.conditionAttributeInfo.title} matching:
            </p>
            ${this.conditionAttributeInfo.type===`quantitative`?this.#t():this.#n()}
        </div>`}#t(){let e=Ki(this.conditionAttributeInfo,this.sampleView.leafSamples,this.sampleView.sampleHierarchy);return j`<gs-threshold-comparison-input
            autofocus
            .values=${e}
            .operator=${this.operator}
            .operand=${this.operand}
            @change=${e=>this.#e(e)}
        ></gs-threshold-comparison-input>`}#n(){return j`
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.#a()}
                .selectedValues=${this.values}
                .selectedItemName=${`values`}
                .itemMarker=${this.#o()}
                @change=${e=>{this.values=e.values}}
            ></gs-searchable-checkbox-list>
            <div class="requirement-row">
                <label>
                    <input
                        type="radio"
                        name="required"
                        value="any"
                        .checked=${this.required===`any`}
                        @change=${()=>{this.required=`any`}}
                    />
                    Any selected value exists
                </label>
                <label>
                    <input
                        type="radio"
                        name="required"
                        value="all"
                        .checked=${this.required===`all`}
                        @change=${()=>{this.required=`all`}}
                    />
                    All selected values exist
                </label>
            </div>
        `}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Retain`,()=>this.#i(),{iconDef:N,isPrimary:!0,disabled:this.#r()})]}#r(){return this.conditionAttributeInfo?.type===`quantitative`?!Vi(this.operand):this.values.length===0}#i(){let e;if(this.conditionAttributeInfo.type===`quantitative`){if(!Vi(this.operand))throw Error(`Quantitative category condition is missing a value.`);e={attribute:this.conditionAttributeInfo.attribute,operator:this.operator,operand:this.operand}}else e={attribute:this.conditionAttributeInfo.attribute,operator:`in`,values:this.values,required:this.required};this.sampleView.dispatchAttributeAction(this.sampleView.actions.retainCategoriesByAttribute({attribute:this.categoryAttributeInfo.attribute,condition:e})),this.finish({ok:!0})}#a(){return Ll(this.conditionAttributeInfo,this.sampleView).map(e=>({value:e,label:`${e}`,searchText:`${e}`.toLowerCase()}))}#o(){let e=this.conditionAttributeInfo.scale;return e?t=>j`<span
                class="color"
                style=${d({backgroundColor:e(t).toString()})}
            ></span>`:()=>k}};customElements.define(`gs-retain-categories-by-attribute-dialog`,Fl);function Il(e,t,n){return L(`gs-retain-categories-by-attribute-dialog`,r=>{r.categoryAttributeInfo=e,r.conditionAttributeInfo=t,r.sampleView=n,r.operator=`gt`,r.operand=void 0,r.values=[],r.required=`any`})}function Ll(e,t){let n=e.scale?.domain?.();return Array.isArray(n)?n.filter(n=>Rl(e,t).has(n)):Array.from(Rl(e,t))}function Rl(e,t){return new Set(Ki(e,t.leafSamples,t.sampleHierarchy))}function*zl(e,t){if(e!==void 0){let n=0;for(let r of e)yield t(r,n++)}}function*Bl(e,t){let n=typeof t==`function`;if(e!==void 0){let r=-1;for(let i of e)r>-1&&(yield n?t(r):t),r++,yield i}}function Vl(e){return e.shortTitle?j`<em class="attribute">${e.shortTitle}</em>`:e.emphasizedName}var Hl=Me(`.4`),Ul={lt:`<`,lte:`≤`,eq:`=`,gte:`≥`,gt:`>`};function Wl(e,t=!0){let n=Array.from(e,(e,t)=>j`${t>0?`, `:``}<strong>${e}</strong>`);return t?j`{${n}}`:j`${n}`}function Gl(e){let t=e.slice(0,3).map(e=>j`<em>${e}</em>`);return t.length===1?j`${t[0]}`:t.length===2?j`${t[0]} and ${t[1]}`:j`${t[0]}, ${t[1]}, and ${t[2]}`}var Kl={setSamples:({template:e})=>({...e,title:`Set samples`,icon:In}),addMetadata:({template:e,payload:t})=>({...e,title:t.replace?`Set metadata`:`Add metadata`,icon:gn}),deriveMetadata:({template:e,payload:t,attributeTitle:n})=>{let r=t.groupPath?t.groupPath+`/`+t.name:t.name,i=n??`attribute`;return{...e,title:`Add derived metadata`,provenanceTitle:j`Add derived metadata
                <strong>${r}</strong> from ${i}`,icon:gn}},addMetadataFromSource:({template:e,payload:t})=>{let n=Array.isArray(t.columnIds)?t.columnIds:[],r=t.sourceId?j` from <strong>${t.sourceId}</strong> source`:``,i=n.length===1?`attribute`:`attributes`,a=n.length>0&&n.length<=3?Gl(n):j`<strong>${n.length}</strong> ${i}`;return{...e,title:`Import metadata from source`,provenanceTitle:j`Import ${a}${r}`,icon:gn}},sortBy:({payload:e,template:t,attributeTitle:n})=>{let r=e.order??`descending`;return{...t,title:`Sort `+r,provenanceTitle:j` Sort by ${n}, ${r} `,icon:r===`ascending`?Tn:pn}},retainFirstOfEach:({template:e,attributeName:t,attributeTitle:n})=>({...e,title:j` Retain the first sample for each ${t} `,provenanceTitle:j`
            Retain the first sample for each ${n}
        `,icon:vn}),retainFirstNCategories:({payload:e,template:t,attributeName:n,attributeTitle:r})=>({...t,title:j`
            Retain first <strong>n</strong> categories of ${n}...
        `,provenanceTitle:j`
            Retain first <strong>${e.n}</strong> categories of
            ${r}
        `,icon:vn}),filterByNominal:({payload:e,template:t,attributeName:n,attributeTitle:r})=>{let i=e.values,a=t=>j`
            ${e.remove?`Remove`:`Retain`} samples having
            ${i[0]===void 0||i[0]===null?j` undefined ${t} `:j`${t}
                  ${i.length>1?j`in ${Wl(i)}`:j`<span class="operator">=</span>
                            <strong>${i[0]}</strong>`} `}
        `;return{...t,title:a(n),provenanceTitle:a(r),icon:e.remove?kn:N}},filterByQuantitative:({payload:e,template:t,attributeName:n,attributeTitle:r})=>{let i=t=>j`
            Retain samples having ${t}
            <span class="operator"
                >${Ul[e.operator]}</span
            >
            <strong>${Hl(e.operand)}</strong>
        `;return{...t,title:i(n),provenanceTitle:i(r),icon:N}},retainCategoriesByAttribute:({payload:e,template:t,attributeName:n,attributeTitle:r,conditionAttributeName:i,conditionAttributeTitle:a})=>{let o=e.condition,s;return s=o.operator===`in`&&o.required===`all`?(e,t)=>j`
                Retain ${e} values where samples include all ${t}
                values in ${Wl(o.values)}
            `:(e,t)=>j`
                Retain ${e} values where any sample has ${t}
                ${ql(o)}
            `,{...t,title:s(n,i),provenanceTitle:s(r,a),icon:N}},removeUndefined:({template:e,attributeTitle:t})=>({...e,title:`Remove samples having missing attribute`,provenanceTitle:j`
            Remove samples having missing ${t}
        `,icon:kn}),groupCustomCategories:({payload:e,template:t,attributeTitle:n})=>{let r=e.groups,i=j`Create custom groups based on
        ${n}.
        ${zl(Object.entries(r),([e,t],n)=>j`${n>0?`, `:``}<strong>${e}</strong> =
                    ${Wl(t)}`)}`;return{...t,title:`Group arbitrarily...`,provenanceTitle:i,icon:yn}},groupByNominal:({template:e,attributeTitle:t})=>({...e,title:`Group by`,provenanceTitle:j` Group by ${t} `,icon:yn}),groupToQuartiles:({template:e,attributeTitle:t})=>({...e,title:`Group by quartiles`,provenanceTitle:j` Group by quartiles on ${t} `,icon:yn}),groupByThresholds:({payload:e,template:t,attributeTitle:n})=>({...t,title:`Group by thresholds`,provenanceTitle:j`
            Group by thresholds
            ${Wl(e.thresholds.map(e=>`${Ul[e.operator]} ${e.operand}`))}
            ${e.groupTitles?j` as
                      ${Wl(e.groupTitles)}`:``}
            on ${n}
        `,icon:yn}),removeGroup:({payload:e})=>({title:`Remove group`,provenanceTitle:j`
            Remove group
            ${Bl(e.path.map(e=>j`<strong>${e}</strong>`),` / `)}
        `,icon:kn}),retainGroupsByRank:({payload:e})=>{let t=e.order===`descending`?`largest`:`smallest`;return{title:`Retain top/bottom-k groups by size`,provenanceTitle:j`
                Retain the
                <strong>${e.limit}</strong>
                <strong>${t}</strong>
                groups by size at level
                <strong>${e.level}</strong>
            `,icon:N}},retainGroupsBySize:({payload:e})=>({title:`Retain groups by size threshold`,provenanceTitle:j`
            Retain groups at level
            <strong>${e.level}</strong>
            where size
            <span class="operator"
                >${Ul[e.operator]}</span
            >
            <strong>${Hl(e.operand)}</strong>
        `,icon:N}),ungroup:({payload:e})=>({title:`Ungroup`,provenanceTitle:j`
            Ungroup from level
            <strong>${e.level}</strong>
        `,icon:yn}),retainMatched:({template:e,attributeName:t,attributeTitle:n})=>({...e,title:`Retain values present in all groups`,provenanceTitle:j`
            Retain ${n} values present in all groups
        `,icon:N})};function ql(e){return e.operator===`in`?j`in ${Wl(e.values)}`:j`
            <span class="operator">${Ul[e.operator]}</span>
            <strong>${Hl(e.operand)}</strong>
        `}function Jl(e,t){if(!e.type.startsWith(`sampleView`))return;let n=e.payload&&typeof e.payload==`object`?e.payload:{},r=e=>{if(!e)return{};try{let n=t(e),r=e&&typeof e==`object`&&`specifier`in e&&typeof e.specifier==`string`?j` <em>${e.specifier}</em> `:void 0,i=n?Vl(n):r;return{attributeInfo:n,attributeName:i,attributeTitle:n?.title??i}}catch{let t=e&&typeof e==`object`&&`specifier`in e&&typeof e.specifier==`string`?j` <em>${e.specifier}</em> `:void 0;return{attributeInfo:void 0,attributeName:t,attributeTitle:t}}},{attributeName:i,attributeTitle:a}=r(`attribute`in n&&n.attribute?n.attribute:null),{attributeName:o,attributeTitle:s}=r(`condition`in n&&n.condition&&typeof n.condition==`object`&&`attribute`in n.condition?n.condition.attribute:null),c={attributeName:i},l=e.type.substring(Jc.length+1),u=Kl[l];return u?u({payload:n,template:c,attributeName:i,attributeTitle:a,conditionAttributeName:o,conditionAttributeTitle:s}):{...c,title:l,provenanceTitle:l,icon:Hn}}var Yl=A`
    .group-arbitrarily-form {
        span.na {
            color: gray;
            font-style: italic;
            font-size: 90%;
        }

        span.color {
            display: inline-block;
            width: 0.7em;
            height: 1em;
            margin-right: 0.7em;
        }

        div.table {
            color: var(--form-control-color);
            border: var(--form-control-border);
            border-radius: var(--form-control-border-radius);
            overflow-x: auto;
            max-height: 20em;

            padding: 0.375em 0.75em;
            padding-top: 0;

            margin: 0;

            table {
                position: relative;
                border-collapse: collapse;
            }

            td:first-child {
                padding-right: 0.7em;
            }

            th {
                text-align: left;
                background: white;
                background: linear-gradient(
                    rgba(255, 255, 255, 1) 0%,
                    rgba(253, 253, 255, 1) 90%,
                    rgba(255, 255, 255, 0) 100%
                );

                position: sticky;
                top: 0;

                padding-top: 0.55em;
                padding-bottom: 0.375em;
            }
        }

        &.gs-form-group select {
            padding-top: 0.1em;
            padding-bottom: 0.1em;
        }
    }
`,Xl=class extends F{static properties={...super.properties,attributeInfo:{},sampleView:{},values:{},groups:{}};static styles=[...super.styles,Yl];constructor(){super(),this.attributeInfo=null,this.sampleView=null,this.values=[],this.groups={}}willUpdate(e){e.has(`attributeInfo`)&&this.attributeInfo&&(this.dialogTitle=j`Create custom groups using
                <em>${this.attributeInfo.name}</em>`)}#e(e,t){for(let[t,n]of Object.entries(this.groups))if(n.includes(e)){let r=n.indexOf(e);n.splice(r,1),n.length===0&&delete this.groups[t]}t&&(t in this.groups?this.groups[t].push(e):this.groups[t]=[e],this.requestUpdate())}#t(e,t){let n=``,r=e=>n=e.target.value;I(j`<div class="gs-form-group">
                <input
                    type="text"
                    id="group-name"
                    @change=${r}
                    @keydown=${r}
                />
            </div>`,{confirm:!0,title:`Group name`}).then(r=>{n=n.trim(),r&&n.length>0?this.#e(e,n):t&&(t.value=``),t?.focus()})}#n(e,t=``,n=``){let r=j` <p>
                Select a large number of ${e} by pasting them into the text
                area below. The ${e} should be separated by a newline.
            </p>
            <div class="gs-form-group">
                <label for="paste-group-name">Group name</label>
                <input
                    type="text"
                    id="paste-group-name"
                    placeholder="New or existing group name"
                    .value=${t}
                    required
                    @change=${e=>t=e.target.value}
                />

                <label for="paste-group-categories">${$l(e)}</label>
                <textarea
                    id="paste-group-categories"
                    placeholder="Type or paste ${e} here, one per line"
                    .value=${n}
                    required
                    rows="8"
                    @change=${e=>n=e.target.value}
                ></textarea>
            </div>`,i=async()=>{if(t.trim().length===0)return await I(`Please enter a group name.`,{title:`There's a problem`,type:`warning`}),!0;let r=n.split(/[\r\n]+/g).map(e=>e.trim()).filter(e=>e.length>0),i=new Set;for(let e of r)this.values.includes(e)||i.add(e);if(i.size>0)return await I(j`The following ${e} were not found:
                    ${Wl(i,!1)}`,{title:`There's a problem`,type:`warning`}),!0;for(let e of r)this.#e(e,t)};I(r,{title:`Paste ${e}`,confirm:!0}).then(async r=>{r&&await i()&&this.#n(e,t,n)})}#r(e,t){let n=t.target,r=n.value;r===`__newGroup__`?this.#t(e,n):this.#e(e,r)}renderBody(){let e=this.attributeInfo,t=e.type==`identifier`?`Identifier`:`Category`,n=e.scale,r=n?e=>j`<span
                      class="color"
                      style=${d({backgroundColor:n(e)?.toString()??`inherit`})}
                  ></span>`:()=>k,i=Al(e=>e,this.groups),a=Object.keys(this.groups);return j`
            <div class="gs-alert info">
                ${P(Bn).node[0]}
                <span>
                    Define custom groups by collecting multiple categories or
                    identifiers under a single label. Each category or
                    identifier you assign determines how samples are grouped.
                </span>
            </div>
            <div class="gs-form-group group-arbitrarily-form">
                <div class="table">
                    <table>
                        <tr>
                            <th>${t}</th>
                            <th>Group</th>
                        </tr>
                        ${zl(this.values,e=>{let t=i(e);return j`<tr>
                <td>
                    ${e==null?j`<span class="na">NA</span>`:j`${r(e)}${e}`}
                </td>
                <td>
                    <select
                        @change=${t=>this.#r(e,t)}
                        @keydown=${e=>e.stopPropagation()}
                    >
                        <option .selected=${!t} value="">
                            - No group -
                        </option>
                        ${zl(a,e=>j`<option
                                    .selected=${e===t}
                                    value=${e}
                                >
                                    ${e}
                                </option>`)}
                        <hr />
                        <option value="__newGroup__">Create new group</option>
                    </select>
                </td>
            </tr>`})}
                    </table>
                </div>
            </div>
        `}renderButtons(){let e=this.attributeInfo.type==`identifier`?`identifiers`:`categories`;return[this.makeButton(`Paste `+e,()=>(this.#n(e),!0),{iconDef:bn}),this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Group`,()=>this.#i(),{iconDef:yn,isPrimary:!0})]}#i(){this.sampleView.dispatchAttributeAction(this.sampleView.actions.groupCustomCategories({attribute:this.attributeInfo.attribute,groups:this.groups})),this.finish({ok:!0})}};customElements.define(`gs-create-custom-groups-dialog`,Xl);function Zl(e,t){return L(`gs-create-custom-groups-dialog`,n=>{n.attributeInfo=e,n.sampleView=t,n.values=Ql(e,t.leafSamples,t.sampleHierarchy),n.groups={}})}function Ql(e,t,n){let r=e.accessor,i=new Set(t.map(e=>r(e,n)));return Array.from(i).sort()}function $l(e){return e.charAt(0).toUpperCase()+e.slice(1)}var eu=Math.min,tu=Math.max,nu=Math.round,ru=Math.floor,iu=e=>({x:e,y:e}),au={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function ou(e,t,n){return tu(e,eu(t,n))}function su(e,t){return typeof e==`function`?e(t):e}function cu(e){return e.split(`-`)[0]}function lu(e){return e.split(`-`)[1]}function uu(e){return e===`x`?`y`:`x`}function du(e){return e===`y`?`height`:`width`}function fu(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function pu(e){return uu(fu(e))}function mu(e,t,n){n===void 0&&(n=!1);let r=lu(e),i=pu(e),a=du(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=Cu(o)),[o,Cu(o)]}function hu(e){let t=Cu(e);return[gu(e),t,gu(t)]}function gu(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var _u=[`left`,`right`],vu=[`right`,`left`],yu=[`top`,`bottom`],bu=[`bottom`,`top`];function xu(e,t,n){switch(e){case`top`:case`bottom`:return n?t?vu:_u:t?_u:vu;case`left`:case`right`:return t?yu:bu;default:return[]}}function Su(e,t,n,r){let i=lu(e),a=xu(cu(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(gu)))),a}function Cu(e){let t=cu(e);return au[t]+e.slice(t.length)}function wu(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function Tu(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:wu(e)}function Eu(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function Du(e,t,n){let{reference:r,floating:i}=e,a=fu(t),o=pu(t),s=du(o),c=cu(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=lu(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function Ou(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=su(t,e),p=Tu(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=Eu(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=Eu(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var ku=50,Au=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:Ou},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=Du(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<ku&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=Du(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},ju=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=su(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=cu(r),_=fu(o),v=cu(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[Cu(o)]:hu(o)),x=p!==`none`;!d&&x&&b.push(...Su(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=mu(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===fu(t)||T.every(e=>fu(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=fu(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},Mu=new Set([`left`,`top`]);async function Nu(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=cu(n),s=lu(n),c=fu(n)===`y`,l=Mu.has(o)?-1:1,u=a&&c?-1:1,d=su(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var Pu=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await Nu(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},Fu=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=su(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=fu(i),p=uu(f),m=u[p],h=u[f],g=(e,t)=>ou(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}};function Iu(){return typeof window<`u`}function Lu(e){return zu(e)?(e.nodeName||``).toLowerCase():`#document`}function V(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ru(e){return((zu(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function zu(e){return Iu()?e instanceof Node||e instanceof V(e).Node:!1}function Bu(e){return Iu()?e instanceof Element||e instanceof V(e).Element:!1}function Vu(e){return Iu()?e instanceof HTMLElement||e instanceof V(e).HTMLElement:!1}function Hu(e){return!Iu()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof V(e).ShadowRoot}function Uu(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=ed(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Wu(e){return/^(table|td|th)$/.test(Lu(e))}function Gu(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Ku=/transform|translate|scale|rotate|perspective|filter/,qu=/paint|layout|strict|content/,Ju=e=>!!e&&e!==`none`,Yu;function Xu(e){let t=Bu(e)?ed(e):e;return Ju(t.transform)||Ju(t.translate)||Ju(t.scale)||Ju(t.rotate)||Ju(t.perspective)||!Qu()&&(Ju(t.backdropFilter)||Ju(t.filter))||Ku.test(t.willChange||``)||qu.test(t.contain||``)}function Zu(e){let t=nd(e);for(;Vu(t)&&!$u(t);){if(Xu(t))return t;if(Gu(t))return null;t=nd(t)}return null}function Qu(){return Yu??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),Yu}function $u(e){return/^(html|body|#document)$/.test(Lu(e))}function ed(e){return V(e).getComputedStyle(e)}function td(e){return Bu(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function nd(e){if(Lu(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Hu(e)&&e.host||Ru(e);return Hu(t)?t.host:t}function rd(e){let t=nd(e);return $u(t)?(e.ownerDocument||e).body:Vu(t)&&Uu(t)?t:rd(t)}function id(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=rd(e),i=r===e.ownerDocument?.body,a=V(r);if(i){let e=ad(a);return t.concat(a,a.visualViewport||[],Uu(r)?r:[],e&&n?id(e):[])}return t.concat(r,id(r,[],n))}function ad(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function od(e){let t=ed(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=Vu(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=nu(n)!==a||nu(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function sd(e){return Bu(e)?e:e.contextElement}function cd(e){let t=sd(e);if(!Vu(t))return iu(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=od(t),o=(a?nu(n.width):n.width)/r,s=(a?nu(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var ld=iu(0);function ud(e){let t=V(e);return!Qu()||!t.visualViewport?ld:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function dd(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===V(e)}function fd(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=sd(e),o=iu(1);t&&(r?Bu(r)&&(o=cd(r)):o=cd(e));let s=dd(a,n,r)?ud(a):iu(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=V(a),t=Bu(r)?V(r):r,n=e,i=ad(n);for(;i&&t!==n;){let e=cd(i),t=i.getBoundingClientRect(),r=ed(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=V(i),i=ad(n)}}return Eu({width:u,height:d,x:c,y:l})}function pd(e,t){let n=td(e).scrollLeft;return t?t.left+n:fd(Ru(e)).left+n}function md(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-pd(e,n),y:n.top+t.scrollTop}}function hd(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=Ru(r),s=t?Gu(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=iu(1),u=iu(0),d=Vu(r);if((d||!a)&&((Lu(r)!==`body`||Uu(o))&&(c=td(r)),d)){let e=fd(r);l=cd(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?md(o,c):iu(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function gd(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function _d(e){let t=td(e),n=e.ownerDocument.body,r=tu(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=tu(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+pd(e),o=-t.scrollTop;return ed(n).direction===`rtl`&&(a+=tu(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var vd=25;function yd(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=V(e),a=Ru(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Qu()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(pd(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=vd&&(s-=o)}return{width:s,height:c,x:l,y:u}}function bd(e,t){let n=fd(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=cd(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function xd(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=yd(e,n,t);else if(t===`document`)r=_d(Ru(e));else if(Bu(t))r=bd(t,n);else{let n=ud(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Eu(r)}function Sd(e,t){let n=t.get(e);if(n)return n;let r=id(e,[],!1).filter(e=>Bu(e)&&Lu(e)!==`body`),i=null,a=ed(e).position===`fixed`,o=a?nd(e):e;for(;Bu(o)&&!$u(o);){let e=ed(o),t=Xu(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=nd(o)}return t.set(e,r),r}function Cd(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Gu(t)?[]:Sd(t,this._c):[].concat(n),r],o=xd(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=xd(t,a[e],i);s=tu(n.top,s),c=eu(n.right,c),l=eu(n.bottom,l),u=tu(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function wd(e){let{width:t,height:n}=od(e);return{width:t,height:n}}function Td(e,t,n){let r=Vu(t),i=Ru(t),a=n===`fixed`,o=fd(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=iu(0);if((r||!a)&&((Lu(t)!==`body`||Uu(i))&&(s=td(t)),r)){let e=fd(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=pd(i));let l=i&&!r&&!a?md(i,s):iu(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function Ed(e){return ed(e).position===`static`}function Dd(e,t){if(!Vu(e)||ed(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return Ru(e)===n&&(n=n.ownerDocument.body),n}function Od(e,t){let n=V(e);if(Gu(e))return n;if(!Vu(e)){let t=nd(e);for(;t&&!$u(t);){if(Bu(t)&&!Ed(t))return t;t=nd(t)}return n}let r=Dd(e,t);for(;r&&Wu(r)&&Ed(r);)r=Dd(r,t);return r&&$u(r)&&Ed(r)&&!Xu(r)?n:r||Zu(e)||n}var kd=async function(e){let t=this.getOffsetParent||Od,n=this.getDimensions,r=await n(e.floating);return{reference:Td(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function Ad(e){return ed(e).direction===`rtl`}var jd={convertOffsetParentRelativeRectToViewportRelativeRect:hd,getDocumentElement:Ru,getClippingRect:Cd,getOffsetParent:Od,getElementRects:kd,getClientRects:gd,getDimensions:wd,getScale:cd,isElement:Bu,isRTL:Ad};function Md(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Nd(e,t,n){let r=null,i,a=Ru(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=ru(d),h=ru(a.clientWidth-(u+f)),g=ru(a.clientHeight-(d+p)),_=ru(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:tu(0,eu(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!Md(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=V(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Pd(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=sd(e),u=i||a?[...l?id(l):[],...t?id(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Nd(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?fd(e):null;c&&g();function g(){let t=fd(e);h&&!Md(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Fd=Pu,Id=Fu,Ld=ju,Rd=(e,t,n)=>{let r=new Map,i=n??{},a={...jd,...i.platform,_c:r};return Au(e,t,{...i,platform:a})},zd={type:`divider`},Bd=0;function Vd({mount:e,onOpen:t,lightDismiss:n=!1}={}){let r,i,a=[],o=[],s=new WeakMap,c=null,l=null,u=null,d,f,p,m=new WeakMap;function h(e){clearTimeout(f),f=setTimeout(e,150)}function g(){return!!r}function _(e,t=!1){if(e?.type==`contextmenu`&&e.preventDefault(),r){clearTimeout(f),T(0),l?.setAttribute(`aria-expanded`,`false`),l?.removeAttribute(`aria-controls`),l=null,u=null,i.remove(),i=void 0,r.remove(),r=void 0,document.removeEventListener(`focusin`,v),document.removeEventListener(`keydown`,b),document.removeEventListener(`pointerdown`,y,!0),C=void 0,d=void 0;let e=p;p=void 0,typeof e==`function`&&e(),t&&c?.isConnected&&c.focus(),c=null}}function v(e){let t=e.composedPath();r&&!t.includes(l)&&!t.includes(u)&&!t.includes(i)&&_()}function y(e){let t=e.composedPath();!t.includes(l)&&!t.includes(i)&&_()}function b(e){e.key===`Escape`&&!e.defaultPrevented&&r&&!e.composedPath().includes(i)&&(e.preventDefault(),_(void 0,!0))}function x(e){return!!(r&&C===e)}function S(){_(void 0,!0)}let C;function w(){let a=e??document.body;p=t?.();let o=performance.now();r=document.createElement(`div`),r.classList.add(`gs-context-menu-backdrop`),n?(r.style.pointerEvents=`none`,document.addEventListener(`pointerdown`,y,!0)):(r.addEventListener(`click`,_),r.addEventListener(`contextmenu`,_),r.addEventListener(`mouseup`,()=>{performance.now()-o>500&&_()},{once:!0})),a.appendChild(r),i=document.createElement(`div`),i.className=`gs-context-menu-popup-layer`,i.addEventListener(`contextmenu`,e=>{e.target instanceof Element&&e.target.closest(`a[href]`)||_(e)}),a.appendChild(i),document.addEventListener(`focusin`,v),document.addEventListener(`keydown`,b)}function T(e){if(!(e>=a.length)){for(let t=e;t<a.length;t++){let e=a[t];e&&(m.get(e)?.(),m.delete(e),e.remove());let n=o[t];n&&(s.delete(n),n.setAttribute(`aria-expanded`,`false`),n.removeAttribute(`aria-controls`),n.closest(`li`)?.classList.remove(`active`))}a.length=e,o.length=e}}function ee(e,t,n,r){e.style.top=`0`,e.addEventListener(`mouseenter`,()=>clearTimeout(f)),e.addEventListener(`mouseup`,e=>e.stopPropagation()),e.addEventListener(`click`,e=>e.stopPropagation()),i.append(e);let a=!/^(top|bottom)/.test(r),o=n===0&&a?[Fd(2),Ld()]:[Ld()];a||o.push(Id({padding:4}));let s=()=>{Rd(t,e,{strategy:`fixed`,placement:r,middleware:o}).then(({x:t,y:n})=>{if(!e.isConnected)return;let r=e.querySelector(`li`);r&&a&&(n-=r.getBoundingClientRect().top-e.getBoundingClientRect().top+e.scrollTop),e.style.left=`${t}px`,e.style.top=`${n}px`})};t instanceof HTMLElement?m.set(e,Pd(t,e,s)):s()}function te(e){return Array.from(e.querySelectorAll(`[role='menuitem'], [role='menuitemradio'], [role='menuitemcheckbox']`))}function E(e){return e.getAttribute(`aria-label`)??e.querySelector(`.menu-item-label`)?.textContent?.trim()}function D(e,t=`first`){let n=te(e),r=t===`last`?n.at(-1):t===`checked`?n.find(e=>e.getAttribute(`aria-checked`)===`true`)??n[0]:n[0];r instanceof HTMLElement?r.focus():e.focus()}function ne(e,t){if(e.type===`divider`)return j`<li
                role="separator"
                aria-orientation="horizontal"
                class="menu-divider"
            ></li>`;if(e.type===`header`)return j`<li
                role="separator"
                aria-orientation="horizontal"
                aria-label=${typeof e.label==`string`?e.label:k}
                class="menu-header"
            >
                ${e.label||`-`}
            </li>`;if(e.type===`group`){if(typeof e.label!=`string`||!Array.isArray(e.items))throw TypeError(`A menu group requires a text label and an items array.`);return j`
                <li role="none" class="menu-group">
                    <div class="menu-header" aria-hidden="true">
                        ${e.label}
                    </div>
                    <ul role="group" aria-label=${e.label}>
                        ${e.items.map(e=>ne(e,t))}
                    </ul>
                </li>
            `}let n=e.label||`-`,r=!!e.submenu,i=e.type===`radio`||e.type===`checkbox`,o=i&&e.checked?j`<span class="menu-check">✓</span>`:e.icon?Zr(e.icon):k,s=j`
            <span>
                ${i||e.icon?j`<span
                              class="menu-item-leading"
                              aria-hidden="true"
                              >${o}</span
                          >`:k}
                <span class="menu-item-label">${n}</span>
            </span>
        `;if(e.type===`link`)return j`
                <li role="none" class="menu-item-row">
                    <a
                        class=${e.disabled?`disabled-item`:`choice-item`}
                        role="menuitem"
                        tabindex="-1"
                        data-menu-key=${e.key??k}
                        href=${e.disabled?k:e.href}
                        target=${e.target??k}
                        rel=${e.target===`_blank`?`noopener`:k}
                        aria-disabled=${e.disabled?`true`:k}
                        @click=${re}
                        @auxclick=${re}
                        >${s}</a
                    >
                </li>
            `;let c=e.disabled||!r&&!e.callback;return j`
            <li role="none" class="menu-item-row">
                <button
                    type="button"
                    role=${i?`menuitem`+e.type:`menuitem`}
                    class=${r?`submenu-item`:c?`disabled-item`:`choice-item`}
                    tabindex="-1"
                    data-menu-key=${e.key??k}
                    aria-haspopup=${r?`menu`:k}
                    aria-expanded=${r?`false`:k}
                    aria-disabled=${c?`true`:k}
                    aria-checked=${i?String(!!e.checked):k}
                    aria-current=${e.current?`step`:k}
                    @mouseenter=${r&&!c?n=>{let r=n.currentTarget;h(()=>{O(e,r,t+1,!1)})}:k}
                    @mouseleave=${r?()=>h(()=>{a[t+1]?.contains(document.activeElement)||T(t+1)}):k}
                    @click=${n=>{c||(r?O(e,n.currentTarget,t+1,!0):(_(void 0,!0),e.callback()))}}
                >
                    ${s}
                    ${e.shortcut?j`<span class="kbd-shortcut" aria-hidden="true"
                                  >${e.shortcut}</span
                              >`:k}
                </button>
                ${e.ellipsisSubmenu&&!e.disabled?j`<button
                              type="button"
                              role="menuitem"
                              tabindex="-1"
                              class="menu-ellipsis"
                              aria-label=${`Actions for ${n}`}
                              aria-haspopup="menu"
                              aria-expanded="false"
                              @click=${r=>{O({label:`Actions for ${n}`,submenu:e.ellipsisSubmenu},r.currentTarget,t+1,!0)}}
                          >
                              <span aria-hidden="true"
                                  >${Zr(Xn)}</span
                              >
                          </button>`:k}
            </li>
        `}function re(e){let t=e.currentTarget;if(e.button>1||!t.hasAttribute(`href`))return;let n=i;setTimeout(()=>{i===n&&_(void 0,!0)},0)}function ie(e,t,n,r,i,o){T(n);let s=document.createElement(`ul`);return s.className=`gs-context-menu`,s.id=`gs-command-menu-${++Bd}`,s.setAttribute(`role`,`menu`),s.setAttribute(`aria-label`,r),s.tabIndex=-1,s.addEventListener(`keydown`,e=>ae(e,n)),ke(e.map(e=>ne(e,n)),s),ee(s,t,n,i),a[n]=s,o&&D(s,o),s}async function O(e,t,n,r){if(!t.isConnected||t.matches(`:disabled, [aria-disabled="true"]`))return;let i=d===`command`,c=i?D:se;if(o[n]===t&&a[n]){r&&c(a[n]);return}let l=Symbol();s.set(t,l);let u=i?E(t)?.replace(/\s+/g,` `)||`Submenu`:String(e.label||`Settings`),f=[{label:i?`Could not open submenu.`:`Could not open settings.`}],p=e=>i?ie(e,t,n,u,`right-start`,r?`first`:!1):ue(e,t,n,u,`right-start`,r),m,h;try{m=typeof e.submenu==`function`?e.submenu():e.submenu,h=p(m instanceof Promise?[{label:`Loading...`}]:m)}catch{m=f,h=p(f)}if(o[n]=t,t.setAttribute(`aria-expanded`,`true`),t.setAttribute(`aria-controls`,h.id),t.closest(`li`)?.classList.add(`active`),!(m instanceof Promise))return;let g=await m.catch(()=>f);if(s.get(t)!==l||!h.isConnected)return;let _=e=>i?e.map(e=>ne(e,n)):le(e,n),v=h.contains(document.activeElement);try{ke(_(g),h)}catch{ke(_(f),h)}v&&c(h)}function ae(e,t){let n=a[t],r=te(n),i=r.indexOf(document.activeElement),s=r[i];if(e.key===`Tab`){oe(e);return}if(e.key===`Escape`||e.key===`ArrowLeft`&&t>0){if(e.preventDefault(),t>0){let e=o[t];T(t),e.focus()}else _(void 0,!0);return}let c;e.key===`ArrowDown`&&(c=(i+1)%r.length),e.key===`ArrowUp`&&(c=(i-1+r.length)%r.length),e.key===`Home`&&(c=0),e.key===`End`&&(c=r.length-1),c===void 0?e.key===`ArrowRight`&&s?.hasAttribute(`aria-haspopup`)?(e.preventDefault(),s.click()):(e.key===` `||e.key===`Enter`&&!(s instanceof HTMLAnchorElement))&&(e.preventDefault(),s?.click()):(e.preventDefault(),r[c]?.focus())}function oe(e){let t=l??c;if(t?.getRootNode()instanceof ShadowRoot){_(void 0,!0);return}e.preventDefault();let n=e.shiftKey,r=Array.from(document.querySelectorAll(`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex='0']`)).filter(e=>{if(e.closest(`.gs-context-menu-popup-layer`))return!1;for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t);if(t.hasAttribute(`inert`)||e.display===`none`||e.visibility===`hidden`)return!1}return!0}),i=r.indexOf(t),a=r[i===-1?n?r.length-1:0:(i+(n?-1:1)+r.length)%r.length]??t;_(),a instanceof HTMLElement&&a.focus()}function se(e){(e.querySelector(`ul input:not([disabled]), ul select:not([disabled]), ul textarea:not([disabled]), ul button:not([disabled])`)??e).focus()}function ce(e,t){if(e.type===`divider`)return j`<li class="menu-divider" aria-hidden="true"></li>`;if(e.type===`header`)return j`<li class="menu-header">${e.label||`-`}</li>`;if(e.type!==void 0)throw TypeError(`Menu item type "${e.type}" requires command mode.`);let n=!!e.submenu,r=!n&&!e.callback&&!e.customContent,i=n?j`<button
                  type="button"
                  class=${e.customContent?`settings-submenu-button`:`submenu-item`}
                  data-control-key=${e.key?`${e.key}:settings`:k}
                  aria-label=${e.customContent?`Settings for ${e.label}`:k}
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  ?disabled=${e.disabled}
                  @click=${n=>{e.disabled||O(e,n.currentTarget,t+1,!0)}}
              >
                  ${e.customContent?k:e.label}
              </button>`:k;return j`<li
            class=${n?`control-submenu-row`:k}
            @mouseenter=${n&&!e.disabled?n=>{let r=n.currentTarget.querySelector(`button[aria-haspopup='dialog']`);h(()=>{O(e,r,t+1,!1)})}:k}
            @mouseleave=${n?()=>h(()=>{a[t+1]?.contains(document.activeElement)||T(t+1)}):k}
        >
            ${e.customContent?e.customContent:e.callback?j`<button
                            type="button"
                            class="choice-item"
                            data-control-key=${e.key??k}
                            ?disabled=${e.disabled}
                            @click=${()=>{e.disabled||(_(void 0,!0),e.callback())}}
                        >
                            ${e.icon?j`<span
                                          class="menu-item-icon"
                                          aria-hidden="true"
                                          >${Zr(e.icon)}</span
                                      >`:k}
                            ${e.label}
                        </button>`:r?j`<span class="disabled-item"
                              >${e.label||`-`}</span
                          >`:k}
            ${i}
        </li>`}function le(e,t){return j`<ul>
            ${e.map(e=>ce(e,t))}
        </ul>`}function ue(e,t,n,r,i,o){T(n);let s=document.createElement(`div`);return s.className=`gs-context-menu gs-controls-popup`,s.id=`gs-controls-popup-${++Bd}`,s.setAttribute(`role`,`dialog`),s.setAttribute(`aria-label`,r),s.tabIndex=-1,s.addEventListener(`keydown`,e=>de(e,n)),ke(le(e,n),s),ee(s,t,n,i),a[n]=s,o&&se(s),s}function de(e,t){if(e.key===`Escape`){if(e.preventDefault(),e.stopPropagation(),t>0){let e=o[t];T(t),e.focus()}else _(void 0,!0)}else if(e.key===`Tab`){let t=Array.from(i.querySelectorAll(`.gs-controls-popup button:not([disabled]), .gs-controls-popup input:not([disabled]), .gs-controls-popup select:not([disabled]), .gs-controls-popup textarea:not([disabled])`)),n=new Map;for(let e of t)e instanceof HTMLInputElement&&e.type===`radio`&&e.name&&(e.checked||!n.has(e.name))&&n.set(e.name,e);let r=t.filter(e=>!(e instanceof HTMLInputElement)||e.type!==`radio`||!e.name||n.get(e.name)===e),a=r.indexOf(document.activeElement);(a===-1||e.shiftKey&&a===0||!e.shiftKey&&a===r.length-1)&&oe(e)}}function fe(e,t,n){n??=`bottom-start`;let i=e.mode??`controls`;if(r&&(C!==t||d!==i)&&_(),C=t,r){if(clearTimeout(f),u=e.interactionBoundary??null,e.label&&a[0].setAttribute(`aria-label`,e.label),i===`command`){let t=a[0].contains(document.activeElement),n=a.slice(1).some(e=>e.contains(document.activeElement)),r=t?document.activeElement:null,i=r?.getAttribute(`data-menu-key`),o=r?E(r):void 0;T(1),ke(e.items.map(e=>ne(e,0)),a[0]);let s=te(a[0]).find(e=>i==null?o!==void 0&&E(e)===o:e.getAttribute(`data-menu-key`)===i);(t||n)&&(s instanceof HTMLElement?s.focus():D(a[0],e.initialFocus))}else{let t=document.activeElement instanceof HTMLElement?document.activeElement.dataset.controlKey:void 0,n=a[0];if(T(1),ke(le(e.items,0),n),t){let e=Array.from(n.querySelectorAll(`[data-control-key]`)).find(e=>e.dataset.controlKey===t);e instanceof HTMLElement&&!e.matches(`:disabled`)?e.focus():se(n)}}}else{d=i,u=e.interactionBoundary??null,c=t instanceof HTMLElement?t:document.activeElement instanceof HTMLElement?document.activeElement:null;try{w(),t instanceof HTMLElement&&(l=t,l.setAttribute(`aria-haspopup`,i===`command`?`menu`:`dialog`),l.setAttribute(`aria-expanded`,`true`));let r=i===`command`?ie(e.items,t,0,e.label??l?.getAttribute(`aria-label`)??l?.getAttribute(`title`)??l?.textContent?.trim()??`Context menu`,n,e.initialFocus??`first`):ue(e.items,t,0,e.label??`Settings`,n,!0);l?.getRootNode()===r.getRootNode()&&l.setAttribute(`aria-controls`,r.id)}catch(e){throw _(void 0,!0),e}}}function pe(e,t){fe({...e,mode:`command`,label:e.label??`Context menu`},Hd(t),`right-start`),t.preventDefault()}return{contextMenu:pe,dropdownMenu:fe,isContextMenuOpen:g,isDropdownOpenFor:x,dismissDropdownMenu:S}}function Hd(e){return{getBoundingClientRect(){return{width:0,height:0,x:e.clientX,y:e.clientY,top:e.clientY,left:e.clientX,right:e.clientX,bottom:e.clientY,toJSON:void 0}}}}var{contextMenu:Ud,dropdownMenu:Wd,isContextMenuOpen:Gd,isDropdownOpenFor:Kd,dismissDropdownMenu:qd}=Vd({onOpen(){let{classList:e}=document.body,t=[S,i].filter(t=>!e.contains(t));return e.add(...t),()=>e.remove(...t)}}),Jd=`SAMPLE_ATTRIBUTE`,Yd=20;function Xd(e,t,n,r){let i=tl.actions,a=t.attribute,o=r.sampleHierarchy,s=t?.type??`identifier`,c=[];e&&c.push({label:e,type:`header`});let l=(e,t,n,i)=>{let a=r.provenance.getActionInfo(e);return{label:i??a.title,icon:a.icon,callback:t?void 0:n??(()=>r.dispatchAttributeAction(e))}};return c.push({icon:Kn,label:`Sort`,submenu:[l(i.sortBy({attribute:a,order:`ascending`}),!1,void 0,`Ascending`),l(i.sortBy({attribute:a,order:`descending`}),!1,void 0,`Descending`)]}),c.push({icon:N,label:`Filter`,submenu:(()=>{let e=[];if(s===`quantitative`){let r=Number(n);if(lf(n)&&Number.isFinite(r)){for(let{operator:o,label:s}of Zd)e.push(l(i.filterByQuantitative({attribute:a,operator:o,operand:r}),!1,void 0,j`${Vl(t)}
                            ${s} ${n}`));e.push(zd)}}else lf(n)&&e.push(l(i.filterByNominal({attribute:a,values:[n]}),!1,void 0,j`Retain <strong>${n}</strong>`),l(i.filterByNominal({attribute:a,remove:!0,values:[n]}),!1,void 0,j`Remove <strong>${n}</strong>`),zd);if(e.push(l(i.removeUndefined({attribute:a}),!1,void 0,`Remove missing values`)),s!=`quantitative`&&s!=`identifier`){let n=Qd(t,r);n.length&&e.push({icon:N,label:`Retain values based on another attribute`,submenu:n})}return e.push({icon:N,label:`Advanced filter...`,callback:()=>Yi(t,r)}),e})()}),c.push({icon:yn,label:`Group`,submenu:(()=>{let e=[];return s==`quantitative`?e.push(l(i.groupToQuartiles({attribute:a}),!1,void 0,`By quartiles`),{icon:yn,label:`By thresholds...`,callback:()=>Ml(t,r)}):(s!=`identifier`&&e.push(l(i.groupByNominal({attribute:a}),!1,void 0,j`By ${Vl(t)}`)),e.push({icon:yn,label:`By custom categories...`,callback:()=>Zl(t,r)})),e})()}),s!=`quantitative`&&s!=`identifier`&&c.push({icon:vn,label:`Retain`,submenu:[{label:`By current order`,type:`header`},l(i.retainFirstOfEach({attribute:a}),!1,void 0,j`First sample for each
                        ${Vl(t)}`),l(i.retainFirstNCategories({attribute:a,n:void 0}),!1,()=>Pl(t,r),j`First
                            <strong>n</strong> ${Vl(t)}
                            values...`),zd,l(i.retainMatched({attribute:a}),!o.groupMetadata.length,void 0,`Values present in all groups`)]}),c}var Zd=[{operator:`lt`,label:`<`},{operator:`lte`,label:`≤`},{operator:`eq`,label:`=`},{operator:`gte`,label:`≥`},{operator:`gt`,label:`>`}];function Qd(e,t){let n=e.attribute;if(n.type!==Jd||typeof n.specifier!=`string`)return[];let r=(t.metadataView?.getVisibleAttributeNames()??t.sampleHierarchy.sampleMetadata.attributeNames).filter(e=>e!==n.specifier).map(e=>{let n=t.compositeAttributeInfoSource.getAttributeInfo({type:Jd,specifier:e});if(sf(n))return n}).filter(e=>e);return[{label:j`Select
            ${Vl(e)} using...`,type:`header`},...$d(e,r,t)]}function $d(e,t,n){let r=new Map(t.map(e=>[e.name,e])),i=hr(t.map(e=>e.name),`/`);return Array.from(i.children.values()).map(t=>ef(e,r,t,n))}function ef(e,t,n,r){if(n.children.size>0)return{label:n.part,submenu:()=>Array.from(n.children.values()).map(n=>ef(e,t,n,r))};let i=t.get(n.path);if(!i)throw Error(`No attribute info for menu leaf: `+n.path);return{icon:of(i),label:n.part,submenu:()=>tf(e,i,r)}}function tf(e,t,n){return[{label:j`Retain
            ${Vl(e)} values where any
            sample has ${Vl(t)}
            matching:`,type:`header`},...nf(e,t,n)]}function nf(e,t,n){if(t.type===`quantitative`){let r=rf(t).map(({label:t,condition:r})=>af(e,n,t,r));return r.push({label:`Choose custom threshold...`,callback:()=>Il(e,t,n)}),r}{let{values:r,availableCount:i,unavailableCount:a}=cf(t,n),o=r.map(r=>af(e,n,`= `+String(r),{attribute:t.attribute,operator:`in`,values:[r]}));return a>0&&o.push({label:`${a} unavailable omitted`,type:`header`}),i>r.length&&o.push({label:`${r.length} of ${i} shown`,type:`header`}),o.push({label:`Choose custom values...`,callback:()=>Il(e,t,n)}),o}}function rf(e){let t=e.attribute;return[{label:`= 0`,condition:{attribute:t,operator:`eq`,operand:0}},{label:`> 0`,condition:{attribute:t,operator:`gt`,operand:0}},{label:`>= 1`,condition:{attribute:t,operator:`gte`,operand:1}}]}function af(e,t,n,r){return{label:n,callback:()=>t.dispatchAttributeAction(t.actions.retainCategoriesByAttribute({attribute:e.attribute,condition:r}))}}function of(e){return e.type===`quantitative`?on:Vn}function sf(e){return e.type===`quantitative`||e.type===`nominal`||e.type===`ordinal`}function cf(e,t){let n=new Set(Ki(e,t.leafSamples,t.sampleHierarchy)),r=e.scale?.domain?.();if(Array.isArray(r)){let e=r.filter(e=>n.has(e));return{values:e.slice(0,Yd),availableCount:e.length,unavailableCount:r.length-e.length}}let i=Array.from(n);return{values:i.slice(0,Yd),availableCount:i.length,unavailableCount:0}}function lf(e){return e!=null&&e!==``&&!(typeof e==`number`&&isNaN(e))}async function uf(e,t,n,r=`.chart-container`){if(!t)throw Error(`Chart is not ready for export.`);let i=e.querySelector(r);if(!i)throw Error(`Cannot find chart container.`);let{blob:a}=await t.imageExport.raster({logicalWidth:i.clientWidth,logicalHeight:i.clientHeight,pixelRatio:3,background:`white`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=n,document.body.appendChild(s);try{s.click()}finally{s.remove(),URL.revokeObjectURL(o)}}async function df(e,t){let n=t.namedData.length>0?{...t.spec,datasets:{...t.spec.datasets,...Object.fromEntries(t.namedData.map(e=>[e.name,e.rows]))}}:t.spec;return rn(e,n)}var ff=class{constructor(e){this._host=e,this._fields=new Map,this._errors=new Map,e.addController(this)}hostConnected(){}hostDisconnected(){}defineField(e,t){if(this._fields.has(e))throw Error(`Field already defined: `+e);this._fields.set(e,t)}getValue(e){let t=this.#e(e);return this._host[t.valueKey]}setValue(e,t){let n=this.#e(e);this._host[n.valueKey]=t}validateField(e){return this.#e(e).validate(this.getValue(e))}error(e){return this._errors.get(e)||null}revalidate(e){let t=this.validateField(e);this.#t(e,t)}getAffectedFields(e){let t=this.#e(e);return t.affects?t.affects:[]}validateAll(){let e=new Map;for(let t of this._fields.keys()){let n=this.validateField(t);n&&e.set(t,n)}return this._errors=e,this._host.requestUpdate(),e.size>0}hasErrors(){for(let e of this._fields.keys())if(this.validateField(e))return!0;return!1}reset(){this._errors=new Map,this._host.requestUpdate()}feedback(e){let t=this.error(e);return t?j`<div class="invalid-feedback">${t}</div>`:k}#e(e){let t=this._fields.get(e);if(t)return t;throw Error(`Unknown field: `+e)}#t(e,t){let n=new Map(this._errors);t?n.set(e,t):n.delete(e),this._errors=n,this._host.requestUpdate()}},pf=Te(class extends p{constructor(e){if(super(e),e.type!==y.ELEMENT)throw Error(`formField must be used on an element part.`);this._abortController=null}render(e,t,n){return k}update(e,t){let[n,r,i]=t,a=i?.validateOnInput===`always`?`always`:`onError`,o=e.element;if(!(o instanceof HTMLInputElement||o instanceof HTMLTextAreaElement||o instanceof HTMLSelectElement))throw Error(`formField requires an input, textarea, or select element.`);let s=n.getValue(r);o.value!==s&&(o.value=s);let c=()=>{n.error(r)?(o.classList.add(`is-invalid`),o.setAttribute(`aria-invalid`,`true`)):(o.classList.remove(`is-invalid`),o.setAttribute(`aria-invalid`,`false`))};return this._abortController&&this._abortController.abort(),this._abortController=new AbortController,o.addEventListener(`input`,e=>{let t=e.currentTarget;n.setValue(r,t.value),(a===`always`||n.error(r))&&n.revalidate(r);for(let e of n.getAffectedFields(r))n.error(e)&&n.revalidate(e);c()},{signal:this._abortController.signal}),o.addEventListener(`blur`,()=>{n.revalidate(r);for(let e of n.getAffectedFields(r))n.revalidate(e);c()},{signal:this._abortController.signal}),c(),k}});function mf(e){if(e!=null){let t=String(e).trim();if(t.length)return t}}var hf=class extends F{static properties={...super.properties,bookmarkDatabase:{},bookmark:{},mode:{type:String},originalName:{},bookmarkName:{state:!0},bookmarkNotes:{state:!0}};static styles=[...super.styles,A`
            dialog {
                width: 500px;
            }
        `];constructor(){super(),this.bookmarkDatabase=null,this.bookmark=null,this.mode=`add`,this.originalName=void 0,this.bookmarkName=``,this.bookmarkNotes=``,this.dialogTitle=``,this._form=new ff(this),this._form.defineField(`name`,{valueKey:`bookmarkName`,validate:()=>this.#t()}),this._form.defineField(`notes`,{valueKey:`bookmarkNotes`,validate:()=>null})}willUpdate(e){e.has(`mode`)&&(this.dialogTitle={add:`Add bookmark`,edit:`Edit bookmark`,share:`Share the current view state as a bookmark`}[this.mode]??`Bookmark`)}renderBody(){let e=this.mode;return j`
            ${e==`edit`?j`<div class="gs-alert warning">
                      ${P(Nn).node[0]} The current
                      visualization state will be updated to the bookmark you
                      are editing.
                  </div>`:void 0}
            ${e==`share`?j`<div class="gs-alert info">
                      ${P(Bn).node[0]}<span
                          >You can add an optional title and notes, which will
                          be shown to the recipient when the bookmark link is
                          opened.</span
                      >
                  </div>`:void 0}

            <div class="gs-form-group">
                <label for="bookmark-title">Title</label>
                <input
                    autofocus
                    id="bookmark-title"
                    type="text"
                    ${pf(this._form,`name`)}
                    .placeholder=${e==`share`?`Add an optional title`:``}
                />
                ${this._form.feedback(`name`)}
            </div>

            <div class="gs-form-group">
                <label for="bookmark-notes">Notes (optional)</label>
                <textarea
                    id="bookmark-notes"
                    rows="4"
                    ${pf(this._form,`notes`)}
                    .placeholder=${e==`share`?`... and notes`:``}
                ></textarea>
                <small
                    >Notes will be shown when the bookmark is loaded. You can
                    use
                    <a
                        href="https://www.markdownguide.org/basic-syntax/"
                        target="_blank"
                        rel="noopener"
                        >markdown</a
                    >
                    for formatting.</small
                >
            </div>
        `}renderButtons(){let e=this._form.hasErrors();return[this.makeCloseButton(`Cancel`),this.mode==`share`?this.makeButton(`Make a link`,()=>this.#e(),{iconDef:sn,disabled:e,isPrimary:!0}):this.makeButton(`Save`,()=>this.#e(),{disabled:e,isPrimary:!0})]}async#e(){let e=this.bookmark,t=this.mode;if(this._form.validateAll())return!0;if(!e)throw Error(`Bookmark data is missing.`);e.name=mf(this.bookmarkName),e.notes=mf(this.bookmarkNotes);let n=!0;try{this.bookmarkDatabase&&!(t&&e.name==this.originalName)&&await this.bookmarkDatabase.get(e.name)&&(n=await I(j`A bookmark with the name
                        <em>${e.name}</em> already exists. It will be
                        overwritten.`,{title:`Bookmark already exists`,confirm:!0,type:`warning`}))}catch(e){console.warn(e)}if(n)this.finish({ok:!0});else return!0}#t(){return this.mode==`share`?null:this.bookmarkName.trim().length===0?`Name is required.`:null}};customElements.define(`gs-enter-bookmark-dialog`,hf);function gf(e,t,n){return Ui(`gs-enter-bookmark-dialog`,r=>{r.bookmarkDatabase=e,r.bookmark=t,r.mode=n,r.originalName=t.name,r.bookmarkName=t.name??``,r.bookmarkNotes=t.notes??``,r._form.reset()})}var _f=class extends M{static properties={label:{type:String},tabs:{attribute:!1},value:{type:String}};static styles=A`
        :host {
            display: block;
            --tab-border: var(--gs-control-border, #ced4da);
        }

        :host([hidden]) {
            display: none;
        }

        [role="tablist"] {
            display: flex;
            margin-block-end: var(--gs-basic-spacing, 10px);

            &::after {
                content: "";
                flex: 1;
                border-block-end: 1px solid
                    var(--gs-divider-color, var(--tab-border));
            }
        }

        [role="tab"] {
            padding: 0.6em var(--gs-basic-spacing, 10px);
            border: 1px solid transparent;
            border-block-end-color: var(--gs-divider-color, var(--tab-border));
            border-radius: var(--gs-control-radius, 5px)
                var(--gs-control-radius, 5px) 0 0;
            background: var(--gs-control-background, transparent);
            color: var(--gs-control-text, inherit);
            font: inherit;
            cursor: pointer;

            &:hover {
                background: var(
                    --gs-hover-background,
                    var(--gs-control-background, #f0f2f4)
                );
            }

            &[aria-selected="true"] {
                border-color: var(--tab-border);
                border-block-end-color: transparent;
                background: var(
                    --gs-selected-background,
                    var(--gs-control-background, transparent)
                );
                font-weight: 600;
            }

            &:focus-visible {
                z-index: 1;
            }
        }

        [role]:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: 2px;
        }

        @media (forced-colors: active) {
            [role="tab"][aria-selected="true"] {
                border-color: Highlight;
            }
        }
    `;constructor(){super(),this.label=`Tabs`,this.tabs=[],this.value=``}willUpdate(){this.tabs.length&&!this.tabs.some(e=>e.value===this.value)&&(this.value=this.tabs[0].value)}#e(e){let t=this.tabs[e].value;this.renderRoot.querySelector(`#tab-`+e).focus(),t!==this.value&&(this.value=t,this.dispatchEvent(new vf(t)))}#t(e,t){if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let n=this.tabs.length,r;switch(e.key){case`ArrowLeft`:case`ArrowRight`:{let i=getComputedStyle(this).direction===`rtl`;r=(t+(e.key===`ArrowRight`===i?-1:1)+n)%n;break}case`Home`:r=0;break;case`End`:r=n-1;break;default:return}e.preventDefault(),this.#e(r)}render(){return j`
            <div part="tablist" role="tablist" aria-label=${this.label}>
                ${Si(this.tabs,e=>e.value,({value:e,label:t},n)=>j`
                        <button
                            type="button"
                            part="tab"
                            role="tab"
                            id=${`tab-`+n}
                            aria-controls=${`panel-`+n}
                            aria-selected=${String(this.value===e)}
                            tabindex=${this.value===e?0:-1}
                            @click=${()=>this.#e(n)}
                            @keydown=${e=>this.#t(e,n)}
                        >
                            ${t}
                        </button>
                    `)}
            </div>
            ${Si(this.tabs,e=>e.value,({value:e},t)=>j`
                    <div
                        part="panel"
                        role="tabpanel"
                        id=${`panel-`+t}
                        aria-labelledby=${`tab-`+t}
                        tabindex="0"
                        ?hidden=${this.value!==e}
                    >
                        <slot name=${e}></slot>
                    </div>
                `)}
        `}},vf=class extends Event{constructor(e){super(`gs-tab-change`,{bubbles:!0,composed:!0}),this.value=e}};customElements.define(`gs-tabs`,_f);var yf=n(((e,t)=>{var n=(function(){var e=String.fromCharCode,t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,n=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$`,r={};function i(e,t){if(!r[e]){r[e]={};for(var n=0;n<e.length;n++)r[e][e.charAt(n)]=n}return r[e][t]}var a={compressToBase64:function(e){if(e==null)return``;var n=a._compress(e,6,function(e){return t.charAt(e)});switch(n.length%4){default:case 0:return n;case 1:return n+`===`;case 2:return n+`==`;case 3:return n+`=`}},decompressFromBase64:function(e){return e==null?``:e==``?null:a._decompress(e.length,32,function(n){return i(t,e.charAt(n))})},compressToUTF16:function(t){return t==null?``:a._compress(t,15,function(t){return e(t+32)})+` `},decompressFromUTF16:function(e){return e==null?``:e==``?null:a._decompress(e.length,16384,function(t){return e.charCodeAt(t)-32})},compressToUint8Array:function(e){for(var t=a.compress(e),n=new Uint8Array(t.length*2),r=0,i=t.length;r<i;r++){var o=t.charCodeAt(r);n[r*2]=o>>>8,n[r*2+1]=o%256}return n},decompressFromUint8Array:function(t){if(t==null)return a.decompress(t);for(var n=Array(t.length/2),r=0,i=n.length;r<i;r++)n[r]=t[r*2]*256+t[r*2+1];var o=[];return n.forEach(function(t){o.push(e(t))}),a.decompress(o.join(``))},compressToEncodedURIComponent:function(e){return e==null?``:a._compress(e,6,function(e){return n.charAt(e)})},decompressFromEncodedURIComponent:function(e){return e==null?``:e==``?null:(e=e.replace(/ /g,`+`),a._decompress(e.length,32,function(t){return i(n,e.charAt(t))}))},compress:function(t){return a._compress(t,16,function(t){return e(t)})},_compress:function(e,t,n){if(e==null)return``;for(var r,i,a={},o={},s=``,c=``,l=``,u=2,d=3,f=2,p=[],m=0,h=0,g=0;g<e.length;g+=1)if(s=e.charAt(g),Object.prototype.hasOwnProperty.call(a,s)||(a[s]=d++,o[s]=!0),c=l+s,Object.prototype.hasOwnProperty.call(a,c))l=c;else{if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++),a[c]=d++,l=String(s)}if(l!==``){if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++)}for(i=2,r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;for(;;){if(m<<=1,h==t-1){p.push(n(m));break}h++}return p.join(``)},decompress:function(e){return e==null?``:e==``?null:a._decompress(e.length,32768,function(t){return e.charCodeAt(t)})},_decompress:function(t,n,r){var i=[],a=4,o=4,s=3,c=``,l=[],u,d,f,p,m,h,g,_={val:r(0),position:n,index:1};for(u=0;u<3;u+=1)i[u]=u;for(f=0,m=4,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;switch(f){case 0:for(f=0,m=256,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;g=e(f);break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;g=e(f);break;case 2:return``}for(i[3]=g,d=g,l.push(g);;){if(_.index>t)return``;for(f=0,m=2**s,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;switch(g=f){case 0:for(f=0,m=256,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=+(p>0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 2:return l.join(``)}if(a==0&&(a=2**s,s++),i[g])c=i[g];else if(g===o)c=d+d.charAt(0);else return null;l.push(c),i[o++]=d+c.charAt(0),a--,d=c,a==0&&(a=2**s,s++)}}};return a})();typeof define==`function`&&define.amd?define(function(){return n}):t!==void 0&&t!=null?t.exports=n:typeof angular<`u`&&angular!=null&&angular.module(`LZString`,[]).factory(`LZString`,function(){return n})}))();function bf(){return typeof process<`u`?new(br()).TextEncoder:new TextEncoder}var xf;function Sf(){let e,t=[];for(let n=0;n<256;n++){e=n;for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;t[n]=e}return t}function Cf(e){xf??=Sf();let t=-1,n=bf().encode(e);for(let e=0;e<n.length;e++)t=t>>>8^xf[(t^n[e])&255];return(t^-1)>>>0}function wf(e){return(`00000000`+Cf(e).toString(16)).slice(-8)}function Tf(e){let t=(0,yf.compressToEncodedURIComponent)(JSON.stringify(e));return`#`+t+wf(t)}function Ef(e){if(!e||e.length<10)throw Error(`The state string in the URL is too short.`);let t=e.slice(1,-8),n=e.slice(-8);if(wf(t)!==n)throw Error(`The state string in the URL is corrupted.`);return JSON.parse((0,yf.decompressFromEncodedURIComponent)(t))}var Df=[{value:`url`,label:`URL`},{value:`json`,label:`JSON`}],Of=class extends F{static properties={...super.properties,bookmark:{},global:{type:Boolean}};static styles=[...super.styles,A`
            .copy-url {
                position: relative;

                button {
                    --color: rgb(66, 127, 240);
                    position: absolute;

                    --pad: 0.4em;
                    right: var(--pad);
                    top: var(--pad);
                    bottom: var(--pad);

                    box-shadow: 0 0 var(--pad) * 0.5 var(--pad) * 0.5 white;
                    border: 1px solid var(--color);
                    border-radius: 3px;
                    color: var(--color);
                    background-color: white;

                    &:hover {
                        color: white;
                        background-color: var(--color);
                    }
                }
            }
        `];constructor(){super(),this.bookmark=null,this.global=!1,this.dialogTitle=`Share Bookmark`}renderBody(){let e=this.bookmark??{name:``},t=JSON.stringify(e,void 0,2),n=window.location,r=n.origin+n.pathname+n.search+(this.global?`#bookmark:`+e.name.replaceAll(` `,`-`):Tf(e));return j`
            <gs-tabs
                label="Bookmark format"
                .tabs=${Df}
                style="width: 600px; max-width: 100%"
            >
                <div slot="url" class="gs-form-group">
                    <label for="bookmark-url">Here's a link for you:</label>
                    <div class="copy-url">
                        <input id="bookmark-url" type="text" .value=${r} />
                        <button type="button" @click=${async()=>{try{await navigator.clipboard.writeText(r),this.finish({ok:!0}),this.triggerClose()}catch{}}}>
                            Copy
                        </button>
                    </div>
                    <small>
                        The bookmark URL contains all the bookmarked data,
                        including the possible notes, which will be shown when
                        the link is opened.
                    </small>
                </div>
                <div slot="json" class="gs-form-group">
                    <textarea
                        id="bookmark-json"
                        aria-label="Bookmark JSON"
                        style="height: 250px"
                    >
${t}</textarea>
                    <small>
                        The JSON-formatted bookmark is currently available for
                        development purposes.
                    </small>
                </div>
            </gs-tabs>
        `}};customElements.define(`gs-share-bookmark-dialog`,Of);function kf(e,t){return L(`gs-share-bookmark-dialog`,n=>{n.bookmark=e,n.global=!!t})}function Af(e){return{kind:`sample_attribute_plot`,definition:e.request}}async function jf(e,t){let n=e.getLocalBookmarkDatabase();if(!n)return;let r=e.createBookmark([Af(t)]);if(await gf(n,r,`add`))try{await e.saveLocalBookmark(r)}catch(e){I(`${e}`,{title:`Cannot save the bookmark!`})}}async function Mf(e,t){let n=e.createBookmark([Af(t)]);await gf(void 0,n,`share`)&&kf(n,!1)}var Nf=class extends F{static properties={...super.properties,plot:{},bookmarkContext:{}};static styles=[...super.styles,A`
            .plot-shell {
                inline-size: min(70vw, 700px);
                block-size: min(60vh, 450px);
                display: flex;
            }

            .chart-container {
                flex: 1;
                min-width: 0;
                min-height: 0;
            }
        `];constructor(){super(),this.plot=null,this.bookmarkContext=void 0,this._api=null}connectedCallback(){super.connectedCallback(),this.addEventListener(`gs-dialog-closed`,()=>{this._api?.finalize(),this._api=null},{once:!0})}firstUpdated(){super.firstUpdated?.(),this.#e()}renderBody(){return this.plot?j`<div class="plot-shell">
            <div class="chart-container"></div>
        </div>`:j``}renderButtons(){return this.plot?[this.makeButton(`Add bookmark`,()=>(this.#t(),!0),{iconDef:qn,disabled:!this.bookmarkContext?.getLocalBookmarkDatabase()}),this.makeButton(`Share`,()=>(this.#n(),!0),{iconDef:sn,disabled:!this.bookmarkContext}),this.makeButton(`Save PNG`,async()=>(await uf(this.renderRoot,this._api,this.plot.filename),!0),{iconDef:Ln}),this.makeCloseButton()]:[this.makeCloseButton()]}async#e(){if(!this.plot)throw Error(`Plot dialog requires a plot.`);let e=this.renderRoot.querySelector(`.chart-container`);if(!e)throw Error(`Cannot find chart container.`);this._api=await df(e,this.plot)}async#t(){this.bookmarkContext&&this.plot&&await jf(this.bookmarkContext,this.plot)}async#n(){this.bookmarkContext&&this.plot&&await Mf(this.bookmarkContext,this.plot)}};customElements.define(`gs-sample-attribute-plot-dialog`,Nf);function Pf(e,t={}){return L(`gs-sample-attribute-plot-dialog`,n=>{let r=n;r.plot=e,r.bookmarkContext=t.bookmarkContext,r.dialogTitle=e.title})}var Ff=Object.freeze({statsName:`boxplot_stats`,outliersName:`boxplot_outliers`,groupField:`group`,valueField:`value`,sampleField:`sample`,groupType:`nominal`,bandPadding:.3,groupTitle:void 0,valueTitle:void 0,width:void 0,height:void 0,embedOptions:void 0,coef:void 0,dropNaN:void 0});function If(e={}){let t={...Ff,...e};return t.groupTitle===void 0&&(t.groupTitle=t.groupField),t.valueTitle===void 0&&(t.valueTitle=t.valueField),t}function Lf(e){let t=e.groupField,n=e.valueField,r=e.valueTitle,i={data:{name:e.statsName},encoding:{x:{field:t,type:e.groupType,scale:{padding:e.bandPadding},title:e.groupTitle}},layer:[]};e.width!=null&&(i.width=e.width),e.height!=null&&(i.height=e.height);let a={name:`outliers`,data:{name:e.outliersName},mark:{type:`point`,filled:!1,size:30,stroke:`black`,opacity:.5},encoding:{y:{field:n,type:`quantitative`}}},o={name:`whiskers`,transform:[{type:`formula`,expr:`datum.q1`,as:`lowerQuantile`},{type:`formula`,expr:`datum.q3`,as:`upperQuantile`},{type:`regexFold`,columnRegex:[`^(.*)Quantile$`,`^(.*)Whisker$`],asValue:[`quantile`,`whisker`],asKey:`which`}],mark:{type:`rule`,tooltip:null},encoding:{y:{field:`quantile`,type:`quantitative`},y2:{field:`whisker`}}},s={name:`box`,mark:{type:`rect`,stroke:`black`,strokeWidth:1,fill:`#ccd5ae`,tooltip:null},encoding:{y:{field:`q3`,type:`quantitative`,axis:{title:r}},y2:{field:`q1`}}},c={name:`median`,mark:{type:`rule`,color:`black`,size:2,strokeCap:`butt`,tooltip:null},encoding:{y:{field:`median`,type:`quantitative`},x:{field:t,type:e.groupType,band:0,title:e.groupTitle,axis:{labelAngle:0}},x2:{field:t,band:1}}};return i.layer.push(a,o,s,c),i}function Rf(e={}){return Lf(If(e))}function zf(e){if(typeof document<`u`&&document.createElement){let t=document.createElement(`div`);return ke(e,t),Vf(t.textContent??``)}return Vf(Hf(Bf(e)))}function Bf(e){if(e==null)return``;if(typeof e==`string`||typeof e==`number`||typeof e==`boolean`)return String(e);if(Array.isArray(e))return e.map(e=>Bf(e)).join(``);if(typeof e==`object`&&`strings`in e&&`values`in e&&Array.isArray(e.strings)&&Array.isArray(e.values)){let t=e.strings[0]??``;for(let n=0;n<e.values.length;n++)t+=Bf(e.values[n])+(e.strings[n+1]??``);return t}return typeof e==`object`&&Symbol.iterator in e&&typeof e[Symbol.iterator]==`function`?Array.from(e,e=>Bf(e)).join(``):``}function Vf(e){return e.replace(/\s+/g,` `).trim()}function Hf(e){return e.replace(/<[^>]*>/g,``)}function Uf(e){let t=e.attribute.specifier;return!t||typeof t!=`object`?{}:fc(t)&&pc(t.interval)?{interval:t.interval,aggregation:t.aggregation}:{}}function Wf(e,t){let n=e[e.length-1];return(e.length>1?e.slice(1).map(e=>e.title||e.name):[n.title||n.name]).join(t)}function Gf(e){let t=e[e.length-1];if(!(`samples`in t))throw Error(`Expected a sample group leaf node.`);return t.samples}function Kf(e){return e.replaceAll(`\\`,`\\\\`).replaceAll(`.`,`\\.`).replaceAll(`[`,`\\[`).replaceAll(`]`,`\\]`)}function qf(e,t,n=` / `){return t.length===0?null:t.map(t=>zf(e.getAttributeInfo(t.attribute).title)).join(n)}var Jf=Object.freeze({categoryField:`category`,groupField:`group`,countField:`Count`,groupLabelSeparator:` / `,grouped:void 0});function Yf(e,t,n={}){if(!e.sampleData)throw Error(`Sample data has not been initialized.`);if(t.type!==`nominal`&&t.type!==`ordinal`)throw Error(`Bar plot requires a categorical attribute.`);let r={...Jf,grouped:e.groupMetadata.length>0||`groups`in e.rootGroup,...n},i=[],a=[],o=new Set,s=[],c=[],l=Uf(t),u=0,d=0,f=0;for(let n of ol(e)){let p=Wf(n,r.groupLabelSeparator),m=Gf(n);u+=m.length;let h=Ki(t,m,e,l);if(h.length!==m.length)throw Error(`Attribute values length does not match sample ids.`);let g=new Map,_=0,v=0;for(let e of h){if(e==null){f++,v++;continue}let t=e;d++,_++,g.set(t,(g.get(t)??0)+1),o.has(t)||(o.add(t),a.push(t))}if(g.size!==0){c.push({title:p,sampleCount:m.length,nonMissingCount:_,missingCount:v,counts:g}),r.grouped&&s.push(p);for(let[e,t]of g)i.push({[r.categoryField]:e,[r.countField]:t,...r.grouped?{[r.groupField]:p}:{}})}}return{rows:i,categoryDomain:a,groupDomain:s,grouped:r.grouped,sampleCount:u,nonMissingCount:d,missingCount:f,groupSummaries:c}}function Xf(e,t,n={}){let{coef:r=1.5,dropNaN:i=!0}=n,a=[];for(let n of e){let e=t(n),r=typeof e==`number`?e:Number(e);(!i||Number.isFinite(r))&&a.push({obj:n,v:r})}if(a.length===0)return{statistics:null,outliers:[]};a.sort((e,t)=>e.v-t.v);let o=a.map(e=>e.v),s=Qe(o,.25),c=Qe(o,.5),l=Qe(o,.75);if(s==null||c==null||l==null)return{statistics:null,outliers:[]};let u=l-s,d=s-r*u,f=l+r*u,p=o[0],m=o[o.length-1],h,g,_=[];if(r===0)h=p,g=m;else{let e=0;for(;e<o.length&&o[e]<d;)e++;h=o[Math.min(e,o.length-1)];let t=o.length-1;for(;t>=0&&o[t]>f;)t--;g=o[Math.max(t,0)];for(let e of a)(e.v<d||e.v>f)&&_.push(e.obj)}return{statistics:{n:e.length,nValid:a.length,q1:s,median:c,q3:l,iqr:u,lowerFence:d,upperFence:f,lowerWhisker:h,upperWhisker:g,min:p,max:m},outliers:_}}var Zf=Object.freeze({groupField:`group`,valueField:`value`,sampleField:`sample`,groupLabelSeparator:` / `,coef:void 0,dropNaN:void 0});function Qf(e,t,n={}){if(!e.sampleData)throw Error(`Sample data has not been initialized.`);if(t.type!==`quantitative`)throw Error(`Boxplot requires a quantitative attribute.`);let r=t.attribute.specifier;if(typeof r==`string`&&!e.sampleMetadata.attributeNames.includes(r))throw Error(`Unknown metadata attribute: `+String(r));let i={...Zf,...n},a=[],o=[],s=[],c=[],l=Uf(t),u=0,d=0,f=0;for(let n of ol(e)){let r=Wf(n,i.groupLabelSeparator),p=Gf(n);u+=p.length;let m=Ki(t,p,e,l);if(m.length!==p.length)throw Error(`Attribute values length does not match sample ids.`);let h=p.map((e,t)=>({[i.sampleField]:e,[i.valueField]:m[t]}));if(h.length===0)continue;let{statistics:g,outliers:_}=Xf(h,e=>e[i.valueField],{coef:i.coef,dropNaN:i.dropNaN});g?(d+=g.nValid,f+=g.n-g.nValid,a.push({[i.groupField]:r,...g}),s.push(r),c.push({title:r,sampleCount:g.n,nonMissingCount:g.nValid,missingCount:g.n-g.nValid,min:g.min,q1:g.q1,median:g.median,q3:g.q3,max:g.max,iqr:g.iqr,outlierCount:_.length})):f+=h.length;for(let e of _)o.push({[i.groupField]:r,[i.sampleField]:e[i.sampleField],[i.valueField]:e[i.valueField]})}return{statsRows:a,outlierRows:o,groupDomain:s,sampleCount:u,nonMissingCount:d,missingCount:f,groupSummaries:c}}var $f=Object.freeze({groupField:`group`,xField:`x`,yField:`y`,sampleField:`sample`,groupLabelSeparator:` / `});function ep(e,t,n,r={}){if(!e.sampleData)throw Error(`Sample data has not been initialized.`);if(t.type!==`quantitative`||n.type!==`quantitative`)throw Error(`Scatterplot requires quantitative attributes.`);let i={...$f,...r},a=[],o=[],s=[],c=Uf(t),l=Uf(n),u=0,d=0;for(let r of ol(e)){let f=Wf(r,i.groupLabelSeparator),p=Gf(r);u+=p.length;let m=Ki(t,p,e,c),h=Ki(n,p,e,l);if(m.length!==p.length)throw Error(`X attribute values length does not match sample ids.`);if(h.length!==p.length)throw Error(`Y attribute values length does not match sample ids.`);let g=!1,_=0;for(let e=0;e<p.length;e+=1){let t=m[e],n=h[e];if(t==null||n==null){d++;continue}let r=typeof t==`number`?t:Number(t),o=typeof n==`number`?n:Number(n);!Number.isFinite(r)||!Number.isFinite(o)?d++:(a.push({[i.sampleField]:p[e],[i.xField]:r,[i.yField]:o,[i.groupField]:f}),g=!0,_++)}g&&(o.push(f),s.push({title:f,plottedPointCount:_}))}return{rows:a,groupDomain:o,sampleCount:u,missingPairCount:d,groupSummaries:s}}var tp=15,np=new Intl.Collator(`en`,{numeric:!0,sensitivity:`base`});function rp(e,t,n,r=tp){let i=Array.from(e.entries()).sort(ap),a=i.slice(0,r).map(([e,n])=>({value:e,count:n,share:t>0?n/t:0})),o=i.slice(r).reduce((e,[,t])=>e+t,0),s=e.size>r;return{nonMissingCount:t,missingCount:n,distinctCount:e.size,categories:a,truncated:s,...s?{otherCount:o,otherShare:t>0?o/t:0}:{}}}function ip(e,t){let n=Array.from(e.entries()).sort(ap)[0];return n?{value:n[0],count:n[1],share:t>0?n[1]/t:0}:void 0}function ap(e,t){return t[1]===e[1]?np.compare(String(e[0]),String(t[0])):t[1]-e[1]}function op(e){let t=e;if(!t||typeof t.domain!=`function`||typeof t.range!=`function`)return;let n=t.domain(),r=t.range();if(Array.isArray(n)&&Array.isArray(r)&&r.every(e=>typeof e==`string`))return{domain:n,range:r}}function sp(e,t,n,r){let i=cp(n,r);return i?e.map(e=>{let n=i.get(t(e));return n===void 0?e:{...e,color:n}}):e}function cp(e,t){if(!Array.isArray(e)||!Array.isArray(t)||!t.every(e=>typeof e==`string`))return;let n=new Map;return e.forEach((e,r)=>{let i=t[r];typeof i==`string`&&n.set(e,i)}),n}var lp=`hierarchy_barplot`,up=`hierarchy_boxplot_stats`,dp=`hierarchy_boxplot_outliers`,fp=`hierarchy_scatterplot_points`;function pp(e){let t=e.attributeInfoSource.getAttributeInfo(e.attributeInfo.attribute),n=zf(t.title),r=zf(t.emphasizedName),i=t.type,a=qf(e.attributeInfoSource,e.sampleHierarchy.groupMetadata)??`Group`,o=`Count`,{rows:s,categoryDomain:c,groupDomain:l,grouped:u,sampleCount:d,nonMissingCount:f,missingCount:p,groupSummaries:m}=Yf(e.sampleHierarchy,e.attributeInfo,{categoryField:n,groupField:a,countField:o}),h=Cp(t,c),g=u?a:n,_=u?a:r,v=u?l:c,y=u?`nominal`:i,b={data:{name:lp},mark:{type:`rect`},encoding:{x:{field:Kf(g),type:y,band:.8,title:_,axis:{labelAngle:0}},y:u?{field:`y0`,type:`quantitative`,title:`Count`}:{field:Kf(o),type:`quantitative`,title:`Count`},...u?{y2:{field:`y1`}}:{},color:{field:Kf(n),type:i,title:r,scale:h,legend:u?{}:null}},...u?{transform:[{type:`stack`,field:Kf(o),groupby:[Kf(g)],as:[`y0`,`y1`]}]}:{}},x=b.encoding.x;return x.scale={...x.scale??{},domain:v},{kind:`sample_attribute_plot`,plotType:`barplot`,request:{plotType:`barplot`,attribute:e.attributeInfo.attribute},title:`Bar plot of ${zf(t.title)}`,spec:b,namedData:[{name:lp,rows:s}],filename:`genomespy-barplot.png`,summary:{groupCount:l.length>0?l.length:1,sampleCount:d,plottedCount:f},characterization:gp({rows:s,categoryFieldName:n,xTitle:_,colorTitle:u?r:void 0,countFieldName:o,colorScale:h,nonMissingCount:f,missingCount:p,groupSummaries:m,grouped:u})}}function mp(e){let t=e.attributeInfoSource.getAttributeInfo(e.attributeInfo.attribute),n=qf(e.attributeInfoSource,e.sampleHierarchy.groupMetadata),r=zf(t.emphasizedName),i=n??`Group`,a=zf(t.title),{statsRows:o,outlierRows:s,groupDomain:c,sampleCount:l,nonMissingCount:u,groupSummaries:d}=Qf(e.sampleHierarchy,e.attributeInfo,{groupField:i,valueField:a,sampleField:`sample`}),f=Rf({statsName:up,outliersName:dp,groupField:Kf(i),valueField:Kf(a),sampleField:`sample`,groupTitle:n??`Group`,valueTitle:r}),p=f.encoding.x;return p.scale={...p.scale??{},domain:c.slice().reverse()},{kind:`sample_attribute_plot`,plotType:`boxplot`,request:{plotType:`boxplot`,attribute:e.attributeInfo.attribute},title:`Boxplot of ${zf(t.title)}`,spec:f,namedData:[{name:up,rows:o},{name:dp,rows:s}],filename:`genomespy-boxplot.png`,summary:{groupCount:c.length>0?c.length:1,sampleCount:l,plottedCount:u},characterization:_p(d)}}function hp(e){let t=e.attributeInfoSource.getAttributeInfo(e.xAttributeInfo.attribute),n=e.attributeInfoSource.getAttributeInfo(e.yAttributeInfo.attribute),r=zf(t.title),i=zf(n.title),a=zf(t.emphasizedName),o=zf(n.emphasizedName),s=qf(e.attributeInfoSource,e.sampleHierarchy.groupMetadata),c=s??`Group`,{rows:l,groupDomain:u,sampleCount:d,missingPairCount:f,groupSummaries:p}=ep(e.sampleHierarchy,e.xAttributeInfo,e.yAttributeInfo,{groupField:c,xField:r,yField:i,sampleField:`sample`}),m={x:{field:Kf(r),type:`quantitative`,title:a},y:{field:Kf(i),type:`quantitative`,title:o}},h=e.colorScaleDomain??u,g=wp(u,c,s??`Group`,h,e.colorScaleRange),_={data:{name:fp},mark:{type:`point`,filled:!1,size:30,opacity:.7},encoding:{...m,...g?{color:g}:{}}};return{kind:`sample_attribute_plot`,plotType:`scatterplot`,request:{plotType:`scatterplot`,xAttribute:e.xAttributeInfo.attribute,yAttribute:e.yAttributeInfo.attribute},title:`Scatterplot of ${r} vs ${i}`,spec:_,namedData:[{name:fp,rows:l}],filename:`genomespy-scatterplot.png`,summary:{groupCount:u.length>0?u.length:1,sampleCount:d,plottedCount:l.length},characterization:vp({rows:l,xFieldName:r,yFieldName:i,xAxisTitle:a,yAxisTitle:o,missingPairCount:f,groupSummaries:p,colorScaleDomain:h,colorScaleRange:e.colorScaleRange})}}function gp(e){let t=new Map;for(let n of e.rows){let r=n[e.categoryFieldName],i=Number(n[e.countFieldName]);t.set(r,(t.get(r)??0)+i)}let n=rp(t,e.nonMissingCount,e.missingCount),r=sp(n.categories,e=>e.value,e.colorScale.domain,e.colorScale.range);return{kind:`category_counts`,encoding:{x:{role:e.grouped?`current_sample_groups`:`plotted_attribute`,title:e.xTitle},y:{role:`count`,title:`count`},...e.colorTitle?{color:{role:`plotted_attribute`,title:e.colorTitle}}:{}},...n,categories:r,...e.grouped?{groups:e.groupSummaries.map(e=>({title:e.title,sampleCount:e.sampleCount,nonMissingCount:e.nonMissingCount,missingCount:e.missingCount,...yp(e.counts,e.nonMissingCount)}))}:{}}}function _p(e){let t=e.map(e=>({...e})),n=t.filter(e=>e.nonMissingCount>0).slice().sort((e,t)=>e.median-t.median),r=n[0],i=n[n.length-1];return{kind:`quantitative_distribution`,groups:t,...i?{highestMedianGroup:i.title}:{},...r?{lowestMedianGroup:r.title}:{},...i&&r?{largestMedianDifference:i.median-r.median}:{}}}function vp(e){let t=e.rows.map(t=>Number(t[e.xFieldName])),n=e.rows.map(t=>Number(t[e.yFieldName])),r=xp(t,n);return{kind:`quantitative_relationship`,axisMapping:[{axis:`x`,attributeIndex:0,title:e.xAxisTitle},{axis:`y`,attributeIndex:1,title:e.yAxisTitle}],missingPairCount:e.missingPairCount,x:bp(t),y:bp(n),...r===void 0?{}:{correlation:Sp(r)},...e.groupSummaries.length>1?{groups:sp(e.groupSummaries,e=>e.title,e.colorScaleDomain,e.colorScaleRange)}:{}}}function yp(e,t){let n=ip(e,t);return n?{topCategory:n}:{}}function bp(e){let t=e.filter(e=>Number.isFinite(e));return t.length===0?{}:{min:Math.min(...t),max:Math.max(...t)}}function xp(e,t){if(e.length!==t.length||e.length<3)return;let n=e.reduce((e,t)=>e+t,0)/e.length,r=t.reduce((e,t)=>e+t,0)/t.length,i=0,a=0,o=0;for(let s=0;s<e.length;s+=1){let c=e[s]-n,l=t[s]-r;i+=c*c,a+=l*l,o+=c*l}if(i!==0&&a!==0)return o/Math.sqrt(i*a)}function Sp(e){return{method:`pearson`,r:e}}function Cp(e,t){let n=e.scale,r=n&&typeof n.domain==`function`?n.domain():t,i=n&&typeof n.range==`function`?n.range():void 0;return{domain:r,...i?{range:i}:{}}}function wp(e,t,n,r,i){if(e.length!==0)return{field:Kf(t),type:`nominal`,title:n,scale:{domain:r??e,...i?{range:i}:{}}}}function Tp(e){if(e.sampleHierarchy.groupMetadata.length!==1)return;let t=e.sampleHierarchy.groupMetadata[0].attribute;if(t.type!==`SAMPLE_ATTRIBUTE`)return;let n=e.compositeAttributeInfoSource.getAttributeInfo(t);if(n.type===`quantitative`)return;let r=op(n.scale);if(r)return{domain:r.domain.map(String),range:r.range}}var Ep=`SAMPLE_ATTRIBUTE`;function Dp(e,t,n,r={}){let{includeDivider:i=!0}=r,a=t.type===`nominal`||t.type===`ordinal`,o=t.type===`quantitative`;if(!a&&!o)return;if(i&&e.push(zd),a){e.push({label:`Show bar plot...`,callback:()=>Pf(pp({attributeInfo:t,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:n.compositeAttributeInfoSource}),{bookmarkContext:n.plotBookmarkContext})});return}if(!o)return;let s=n.sampleHierarchy.sampleMetadata.attributeNames.map(e=>n.compositeAttributeInfoSource.getAttributeInfo({type:Ep,specifier:e})).filter(e=>e.type===`quantitative`),c=Tp(n);e.push({label:`Show boxplot...`,callback:()=>Pf(mp({attributeInfo:t,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:n.compositeAttributeInfoSource}),{bookmarkContext:n.plotBookmarkContext})}),s.length!==0&&e.push({label:`Create scatterplot against...`,submenu:[{label:`Choose the secondary attribute`,type:`header`},...s.map(e=>({label:Vl(e),callback:()=>Pf(hp({xAttributeInfo:t,yAttributeInfo:e,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:n.compositeAttributeInfoSource,colorScaleDomain:c?.domain,colorScaleRange:c?.range}),{bookmarkContext:n.plotBookmarkContext})}))]})}function Op(e,t,n,r=(e,t)=>e===t){let i=t(e.getState());return e.subscribe(()=>{let a=t(e.getState());if(!r(i,a)){let e=i;i=a,n(a,e)}})}function kp(e){let t=!1,n,r,i=()=>{t=!1,e(n,r),r=void 0};return(e,a)=>{n=e,r??=a,t||(t=!0,queueMicrotask(i))}}var Ap=class extends Error{constructor(e){super(e),this.name=`UnknownAttributeInfoError`}};function jp(){let e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function Mp(){return{promise:Promise.resolve(),resolve:()=>void 0,reject:()=>void 0}}function Np(e,t,n,r){return n?new Promise((i,a)=>{let o=()=>{r&&r(),a(Error(t))};n.aborted?o():(n.addEventListener(`abort`,o,{once:!0}),e.then(e=>{n.removeEventListener(`abort`,o),i(e)},e=>{n.removeEventListener(`abort`,o),a(e)}))}):e}var Pp=class{#e;#t=Mp();constructor(e){this.#e=e}reset(){let e=jp();return this.#t=e,e}wait(e){return Np(this.#t.promise,this.#e,e)}};function Fp(e){let t=!1;return n=>{t||(t=!0,n?e.reject(n):e.resolve())}}var Ip=class{#e=new Set;#t;constructor(e){this.#t=e}wait(e,t){let n,r=new Promise(e=>{n=e}),i={predicate:e,resolve:n};return this.#e.add(i),Np(r,this.#t,t,()=>{this.#e.delete(i)})}resolveMatching(e){if(this.#e.size)for(let t of this.#e)t.predicate(e)&&(this.#e.delete(t),t.resolve())}},Lp=`SAMPLE_ATTRIBUTE`,Rp=class extends re{#e;#t;#n=new Map;#r=0;#i=!1;#a=Promise.resolve();#o=new Pp(`Metadata readiness was aborted.`);#s=new WeakMap;#c;constructor(e,t){let n=e.spec.metadata??{},r={name:`sample-metadata`,title:typeof n.title==`string`?{text:n.title}:n.title===void 0?{text:`Sample metadata`,orient:`none`}:n.title,configurableVisibility:!0,datasets:{metadata:[]},data:{name:`metadata`},hconcat:[],spacing:n.spacing??1,resolve:{scale:{default:`independent`,y:`shared`},axis:{default:`independent`}}};super(r,e.context,t,t,`sample-metadata`),this.#e=e,this._attributeHighlighState={backgroundOpacity:1,currentAttribute:void 0,abortController:new AbortController},this.#c=e=>this.getAttributeInfo(e.specifier),this.#e.compositeAttributeInfoSource.addAttributeInfoSource(Lp,this.#c),this.registerDisposer(Op(this.#e.provenance.store,e=>e.provenance.present.sampleView.sampleMetadata,e=>{this.#f(e)})),this.addInteractionListener(`contextmenu`,this.handleContextMenu.bind(this)),this.addInteractionListener(`mousemove`,e=>{let t=e.target,n=this.#e.findSampleForMouseEvent(e),r=this.#g(t)?.attribute.specifier;if(n&&e.mouseEvent.buttons===0){let e=JSON.stringify([n.id,r]);this.context.updateTooltip(e,e=>{let[t,n]=JSON.parse(e);return Promise.resolve(this.#_(t,n))})}r&&this.#l(r)}),this.addInteractionListener(`mouseleave`,()=>{this.#l(void 0)})}getEncoding(){return{}}arrange(e,t,n={}){if(!this.isConfiguredVisible())return;let r=t.shrink(this.getOverhang());super.arrange(e,t,{...n,clipRect:this.#e.locationManager.clipBySummary(r)})}#l(e){let t=this._attributeHighlighState;if(e!=t.currentAttribute){if(e){let n=!t.currentAttribute;t.currentAttribute=e,n&&this.#u(.1,{duration:1e3,delay:t.backgroundOpacity<1?0:500}),this.context.animator.requestRender()}else t.currentAttribute&&(t.currentAttribute=void 0,this.#u(1,{duration:200,delay:0}),this.context.animator.requestRender())}}#u(e,t){let n=this._attributeHighlighState;n.abortController.abort(),n.abortController=new AbortController,this.context.animator.transition({from:n.backgroundOpacity,to:e,...t,onUpdate:e=>{n.backgroundOpacity=e},easingFunction:kr,signal:n.abortController.signal}).catch(e=>{})}#d(e){let t=this._attributeHighlighState;return e==t.currentAttribute?1:t.backgroundOpacity}handleContextMenu(e){let t=this.#e.findSampleForMouseEvent(e);if(!t){e.mouseEvent.preventDefault();return}let n=this.#e.sampleHierarchy.sampleMetadata.entities[t.id],r=[this.#e.makePeekMenuItem(e.point.y-this.#e.childCoords.y,t.id),zd],i=this.#g(e.target);if(i){let e=i.attribute.specifier,t=n?.[e];r.push(...Xd(j`Attribute: <strong>${e}</strong>`,i,t,this.#e)),Dp(r,i,this.#e)}Ud({items:r},e.mouseEvent)}async#f(e){if(this.#i)return;this.#t=e.entities;let t=new Set(e.attributeNames);for(let n of Object.values(e.entities))for(let e of Object.keys(n))t.add(e);let n=`_sampleId`;for(;t.has(n);)n=`_`+n;let r=++this.#r,i=Fp(this.#o.reset()),a=this.#a,{promise:s,resolve:c}=Promise.withResolvers();this.#a=s,await a;try{if(this.#p(r)||(await this.#h(r,n),this.#p(r))||(await this.syncGuideViews(),this.#p(r))||(o(this),pe(this,`metadata`,this.#m(e,n)),this.#e.onMetadataViewsChanged?.(this),await u(this),await this.paramRuntime.whenPropagated(),this.#p(r)))return;this.context.requestLayoutReflow()}catch(e){if(!this.#i)throw i(e instanceof Error?e:Error(String(e))),e}finally{c(),i()}}#p(e){return this.#i||e!==this.#r}#m(e,t){let n=this.#e.sampleHierarchy.sampleData.entities,r=Object.entries(e.entities).map(([e,n])=>({...n,[t]:e}));return Object.keys(e.entities).some(e=>!Object.hasOwn(n,e))&&console.warn(`Some metadata entries do not match any sample data`),r}awaitMetadataReady(e){return this.#o.wait(e)}async whenMetadataSettled(){let e;do e=this.#a,await e;while(e!==this.#a)}async#h(e,t){this.setChildren([]),this.#n.clear();let n=this.getScaleResolution(`y`),r=new Map;n?.isScaleInitialized()&&r.set(n,[]);let i=hr(this.getAttributeNames(),`/`),a=this.#e.sampleHierarchy.sampleMetadata.attributeDefs,o=async(n,i,s)=>{for(let c of n.children.values()){if(this.#p(e))return;if(c.children.size==0){let n=c.path,o={...s,title:c.part,...a?.[n]??{}},l=await this.context.createOrImportView(zp(n,o,t,this.#e.spec.metadata),i,i,`attribute-${n}`,void 0,{deferredScaleRegistrations:r});if(this.#p(e)){l.disposeSubtree();return}let u=l.findDescendantByName(Hp(n));if(!(u instanceof w))throw Error(`Cannot find metadata foreground view for `+n);l.opacityFunction=e=>e*this.#d(n),i.appendChild(l),this.#n.set(n,u);for(let e of l.getDescendants())this.#s.set(e,n)}else{let e=a?.[c.path]??{},t=`attributeGroup-${c.path}`,n={name:t,hconcat:[],configurableVisibility:!0,title:{text:e.title??c.part,orient:`none`},visible:e.visible??!0,spacing:this.#e.spec.metadata?.spacing??1,resolve:{scale:{default:`independent`,y:`shared`},axis:{default:`independent`}}},r=new re(n,this.context,i,i,t);i.appendChild(r),await o(c,r,{...s,...e,visible:void 0,title:void 0})}}};if(await o(i,this,{}),!this.#p(e)){for(let e of this.getDescendants())e instanceof w&&e.name.startsWith(`title`)&&(e.mark.properties.clip=`never`);se(this),C.registerInBatch(r,!0)}}getAttributeNames(){return this.#e.sampleHierarchy.sampleMetadata.attributeNames}getVisibleAttributeNames(){return Array.from(this.#n.entries()).filter(([,e])=>e.isVisible()).map(([e])=>e)}#g(e){let t=this.#s.get(e);if(t)return this.getAttributeInfo(t)}getAttributeInfo(e){let t=this.#n.get(e);if(!t)throw new Ap(`No such attribute: `+e);let n=this.#e.sampleHierarchy.sampleMetadata.attributeDefs[e]??{},r=t.getScaleResolution(`color`);return{name:e,attribute:{type:Lp,specifier:e},accessor:(t,n)=>n.sampleMetadata.entities[t]?.[e],valuesProvider:Gi((t,n)=>n.sampleMetadata.entities[t]?.[e]),type:r.type,scale:r.getScale(),title:j`<em class="attribute">${e}</em>`,shortTitle:n.title??ir(e),emphasizedName:e,description:t.spec.description}}#_(e,t){let n=this.#n,i=(e,t)=>Gp(t)?this.getAttributeInfo(e).scale(t):`transparent`,a=this.#t[e],o=j`
            <div class="autoscroll-container">
                <table class="attributes">
                    ${Object.entries(a).filter(([e])=>n.get(e).isVisible()).map(([e,n])=>j`
                                <tr
                                    class=${Yr({hovered:e==t})}
                                >
                                    <th>${Wp(e)}</th>
                                    <td>${r(n)}</td>
                                    <td
                                        class="color"
                                        style="background-color: ${i(e,n)}"
                                    ></td>
                                </tr>
                            `)}
                </table>
            </div>
        `;return j`
            <div class="title">
                <strong>${e}</strong>
            </div>
            ${o}
        `}getDefaultResolution(e,t){return t==`legend`?`excluded`:`independent`}handleVerboseCommand(e){let t=e,n=Object.values(this.#e.sampleHierarchy.sampleMetadata.entities);for(let e of this.getAttributeNames()){let r=this.getAttributeInfo(e);if((r.type==`ordinal`||r.type==`nominal`)&&n.find(e=>e[r.attribute.specifier]==t)){let n=this.#e.actions.filterByNominal({attribute:{type:Lp,specifier:e},values:[t]}),r=this.#e.provenance.getPresentState().lastAction,i=this.#e.actions.filterByNominal.match(r)&&!r.payload.remove&&r.payload.attribute.type==Lp&&r.payload.attribute.specifier==e&&r.payload.values.length==1,a=this.#e.provenance.store;return this.#e.runCohortOperation(()=>{i&&a.dispatch(Vs.undo()),this.#e.intentExecutor.dispatch(n)}),!0}}return!1}isPickingSupported(){return!1}dispose(){this.#i=!0,super.dispose(),this.#e.compositeAttributeInfoSource.removeAttributeInfoSource(Lp,this.#c),this._attributeHighlighState.abortController.abort()}};function zp(e,t,n,r){if(!t)throw Error(`No attribute definition for `+e);let i=r?.titleReserve??!1,a=Up(e),o=`datum[${JSON.stringify(e)}]`,s={name:Hp(e),transform:[{type:`filter`,expr:`${o} != null`}],mark:{type:`rect`,xOffset:-.5,yOffset:0,y2Offset:0},encoding:{y:{field:n,type:`nominal`,axis:null},color:{field:a,type:t.type,scale:t.scale,legend:null}},opacity:{expr:`_sampleRowStep > 0 ? 1 : 0`}};t.barScale&&t.type==`quantitative`&&(s.encoding.x={field:a,type:t.type,scale:t.barScale,axis:null});let c={overhang:{bottom:i},name:`attribute-${e}`,title:{text:t.title??e,orient:`bottom`,align:`right`,baseline:`middle`,offset:5,reserve:i,angle:r?.labelAngle??-90,dy:-.5,font:r?.labelFont,fontSize:r?.labelFontSize??11,fontStyle:r?.labelFontStyle,fontWeight:r?.labelFontWeight},description:t.description,visible:t.visible??!0,width:t.width??r?.attributeWidth??10,layer:[s]},l=Bp(t,r);return l!==null&&c.layer.unshift({name:Vp(e),opacity:{expr:`_sampleRowStep > 0 ? 1 : 0`},mark:{type:`rect`,xOffset:-.5,yOffset:0,y2Offset:0},encoding:{y:{field:n,type:`nominal`,axis:null},fill:{value:l},fillOpacity:{value:1},stroke:{value:null}}}),c}function Bp(e,t){return e.missingValueColor===void 0?t?.missingValueColor===void 0?e.barScale?null:`#f0f0f0`:t.missingValueColor:e.missingValueColor}function Vp(e){return`attribute-${e}-missing-background`}function Hp(e){return`attribute-${e}-value`}function Up(e){return e.replaceAll(`\\`,`\\\\`).replaceAll(`.`,`\\.`).replaceAll(`[`,`\\[`).replaceAll(`]`,`\\]`)}function Wp(e){let t=yr(e,`/`);return j`${t.map((e,t)=>j`${t>0?j` <span style="color: gray;">&rsaquo;</span> `:``}${e}`)}`}function Gp(e){return e!==``&&!(typeof e==`number`&&isNaN(e))&&e!==null}function Kp(e,t,n,r={}){return t!==void 0&&n!==void 0&&(r={...r,headers:{...r.headers,Range:`bytes=${t}-${t+n-1}`}}),fetch(e,r)}function qp(e,t){return{...e,...t,headers:{...e.headers,...t.headers}}}function Jp(e,t){let n=typeof e==`string`?new URL(e):e;n.pathname.endsWith(`/`)||(n.pathname+=`/`);let r=new URL(t.slice(1),n);return r.search=n.search,r}async function Yp(e){if(e.status!==404){if(e.status===200||e.status===206)return new Uint8Array(await e.arrayBuffer());throw Error(`Unexpected response status ${e.status} ${e.statusText}`)}}async function Xp(e,t,n,r){if(r)return fetch(e,{...n,headers:{...n.headers,Range:`bytes=-${t}`}});let i=await fetch(e,{...n,method:`HEAD`});if(!i.ok)return i;let a=i.headers.get(`Content-Length`),o=Number(a);return Kp(e,o-t,o,n)}var Zp=class{url;#e;#t;constructor(e,t={}){this.url=e,this.#e=t.overrides??{},this.#t=t.useSuffixRequest??!1}#n(e){return qp(this.#e,e)}async get(e,t={}){let n=Jp(this.url,e).href;return Yp(await fetch(n,this.#n(t)))}async getRange(e,t,n={}){let r=Jp(this.url,e),i=this.#n(n),a;return a=`suffixLength`in t?await Xp(r,t.suffixLength,i,this.#t):await Kp(r,t.offset,t.length,i),Yp(a)}},Qp=class{#e;constructor(e,t,n){this.#e=typeof e==`number`?new Uint8Array(e):e instanceof ArrayBuffer?new Uint8Array(e,t,n):new Uint8Array(Array.from(e,e=>+!!e))}get BYTES_PER_ELEMENT(){return 1}get byteOffset(){return this.#e.byteOffset}get byteLength(){return this.#e.byteLength}get buffer(){return this.#e.buffer}get length(){return this.#e.length}get(e){let t=this.#e[e];return typeof t==`number`?t!==0:t}set(e,t){this.#e[e]=+!!t}fill(e){this.#e.fill(+!!e)}*[Symbol.iterator](){for(let e=0;e<this.length;e++)yield this.get(e)}},$p=class{_data;chars;#e;constructor(e,t,n,r){if(this.chars=e,this.#e=new TextEncoder,typeof t==`number`)this._data=new Uint8Array(t*e);else if(t instanceof ArrayBuffer)r&&(r*=e),this._data=new Uint8Array(t,n,r);else{let n=Array.from(t);this._data=new Uint8Array(n.length*e);for(let e=0;e<n.length;e++)this.set(e,n[e])}}get BYTES_PER_ELEMENT(){return this.chars}get byteOffset(){return this._data.byteOffset}get byteLength(){return this._data.byteLength}get buffer(){return this._data.buffer}get length(){return this.byteLength/this.BYTES_PER_ELEMENT}get(e){let t=new Uint8Array(this.buffer,this.byteOffset+this.chars*e,this.chars);return new TextDecoder().decode(t).replace(/\x00/g,``)}set(e,t){let n=new Uint8Array(this.buffer,this.byteOffset+this.chars*e,this.chars);n.fill(0),n.set(this.#e.encode(t))}fill(e){let t=this.#e.encode(e);for(let e=0;e<this.length;e++)this._data.set(t,e*this.chars)}*[Symbol.iterator](){for(let e=0;e<this.length;e++)yield this.get(e)}},em=class e{#e;chars;constructor(t,n,r,i){if(this.chars=t,typeof n==`number`)this.#e=new Int32Array(n*t);else if(n instanceof ArrayBuffer)i&&(i*=t),this.#e=new Int32Array(n,r,i);else{let r=n,i=new e(t,1);this.#e=new Int32Array((function*(){for(let e of r)i.set(0,e),yield*i.#e})())}}get BYTES_PER_ELEMENT(){return this.#e.BYTES_PER_ELEMENT*this.chars}get byteLength(){return this.#e.byteLength}get byteOffset(){return this.#e.byteOffset}get buffer(){return this.#e.buffer}get length(){return this.#e.length/this.chars}get(e){let t=this.chars*e,n=``;for(let e=0;e<this.chars;e++)n+=String.fromCodePoint(this.#e[t+e]);return n.replace(/\u0000/g,``)}set(e,t){let n=this.chars*e,r=this.#e.subarray(n,n+this.chars);r.fill(0);for(let e=0;e<this.chars;e++)r[e]=t.codePointAt(e)??0}fill(e){this.set(0,e);let t=this.#e.subarray(0,this.chars);for(let e=1;e<this.length;e++)this.#e.set(t,e*this.chars)}*[Symbol.iterator](){for(let e=0;e<this.length;e++)yield this.get(e)}};function tm(e){let t=new TextDecoder().decode(e);return JSON.parse(t)}function nm(e,t){let n=t/2,r=t-1,i=0;for(let a=0;a<e.length;a+=t)for(let t=0;t<n;t+=1)i=e[a+t],e[a+t]=e[a+r-t],e[a+r-t]=i}function rm(e){if(e===`v2:object`)return globalThis.Array;let t=e.match(/v2:([US])(\d+)/);if(t){let[,e,n]=t;return(e===`U`?em:$p).bind(null,Number(n))}if(e===`string`)return globalThis.Array;let n={int8:Int8Array,int16:Int16Array,int32:Int32Array,int64:globalThis.BigInt64Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array,uint64:globalThis.BigUint64Array,float16:globalThis.Float16Array,float32:Float32Array,float64:Float64Array,bool:Qp}[e];return H(n,`Unknown or unsupported data_type: ${e}`),n}function im(e,t){let n=e.length;typeof t==`string`&&(t=t===`C`?Array.from({length:n},(e,t)=>t):Array.from({length:n},(e,t)=>n-1-t)),H(n===t.length,`Order length must match the number of dimensions.`);let r=1,i=Array(n);for(let n=t.length-1;n>=0;n--)i[t[n]]=r,r*=e[t[n]];return i}function am({name:e,configuration:t}){if(e==="default"){let e=t?.separator??`/`;return t=>[`c`,...t].join(e)}if(e===`v2`){let e=t?.separator??`.`;return t=>t.join(e)||`0`}throw Error(`Unknown chunk key encoding: ${e}`)}function om(e){if(e===`|O`)return{data_type:`v2:object`};let t=e.match(/^([<|>])(.*)$/);H(t,`Invalid dtype: ${e}`);let[,n,r]=t,i={b1:`bool`,i1:`int8`,u1:`uint8`,i2:`int16`,u2:`uint16`,i4:`int32`,u4:`uint32`,i8:`int64`,u8:`uint64`,f2:`float16`,f4:`float32`,f8:`float64`}[r]??(r.startsWith(`S`)||r.startsWith(`U`)?`v2:${r}`:void 0);return H(i,`Unsupported or unknown dtype: ${e}`),n===`|`?{data_type:i}:{data_type:i,endian:n===`<`?`little`:`big`}}function sm(e,t={}){let n=[],r=om(e.dtype);e.order===`F`&&n.push({name:`transpose`,configuration:{order:`F`}}),`endian`in r&&r.endian===`big`&&n.push({name:`bytes`,configuration:{endian:`big`}});for(let{id:t,...r}of e.filters??[])n.push({name:t,configuration:r});if(e.compressor){let{id:t,...r}=e.compressor;n.push({name:t,configuration:r})}return{zarr_format:3,node_type:`array`,shape:e.shape,data_type:r.data_type,chunk_grid:{name:`regular`,configuration:{chunk_shape:e.chunks}},chunk_key_encoding:{name:`v2`,configuration:{separator:e.dimension_separator??`.`}},codecs:n,fill_value:e.fill_value,attributes:t}}function cm(e,t={}){return{zarr_format:3,node_type:`group`,attributes:t}}function lm(e,t){if(t!==`number`&&t!==`bigint`&&t!==`boolean`&&t!==`object`&&t!==`string`)return e===t;let n=e===`bool`;if(t===`boolean`)return n;let r=e.startsWith(`v2:U`)||e.startsWith(`v2:S`)||e===`string`;if(t===`string`)return r;let i=e===`int64`||e===`uint64`;if(t===`bigint`)return i;let a=e===`v2:object`;return t===`object`?a:!r&&!i&&!n&&!a}function um(e){return e?.name===`sharding_indexed`}function dm(e){return(e.data_type===`uint64`||e.data_type===`int64`)&&e.fill_value!=null?BigInt(e.fill_value):e.fill_value}function fm(e,...t){if(!t.some(t=>e instanceof t))throw e}function H(e,t=``){if(!e)throw Error(t)}async function pm(e,{format:t,signal:n}){let r=e instanceof Response?e:new Response(e);H(r.body,`Response does not contain body.`);try{return await new Response(r.body.pipeThrough(new DecompressionStream(t),{signal:n})).arrayBuffer()}catch{throw n?.throwIfAborted(),Error(`Failed to decode ${t}`)}}var mm=class e{kind=`array_to_array`;constructor(e,t){H(e.keepbits>=0,`keepbits must be zero or positive`)}static fromConfig(t,n){return new e(t,n)}encode(e){throw Error("`BitroundCodec.encode` is not implemented. Please open an issue at https://github.com/manzt/zarrita.js/issues.")}decode(e){return e}},hm=gm();function gm(){let e=new Uint32Array([305419896]);return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)[0]!==18}function _m(e){return`BYTES_PER_ELEMENT`in e?e.BYTES_PER_ELEMENT:4}var vm=class e{kind=`array_to_bytes`;#e;#t;#n;#r;#i;constructor(e,t){this.#i=e?.endian,this.#t=rm(t.data_type),this.#r=t.shape,this.#e=im(t.shape,`C`);let n=new this.#t(0);this.#n=n.BYTES_PER_ELEMENT}static fromConfig(t,n){return new e(t,n)}encode(e){let t=new Uint8Array(e.data.buffer);return hm&&this.#i===`big`&&nm(t,_m(this.#t)),t}decode(e){return hm&&this.#i===`big`&&nm(e,_m(this.#t)),{data:new this.#t(e.buffer,e.byteOffset,e.byteLength/this.#n),shape:this.#r,stride:this.#e}}},ym=class e{kind=`bytes_to_bytes`;static fromConfig(){return new e}encode(e){throw Error(`Not implemented`)}decode(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength-4)}},bm=class e{kind=`bytes_to_bytes`;static fromConfig(t){return new e}encode(e){throw Error("Gzip encoding is not enabled by default. Please register a custom codec with `numcodecs/gzip`.")}async decode(e){let t=await pm(e,{format:`gzip`});return new Uint8Array(t)}};function xm(e,t){return H(!Number.isNaN(t),`JsonCodec allow_nan is false but NaN was encountered during encoding.`),H(t!==1/0,`JsonCodec allow_nan is false but Infinity was encountered during encoding.`),H(t!==-1/0,`JsonCodec allow_nan is false but -Infinity was encountered during encoding.`),t}function Sm(e,t){return t instanceof Object&&!Array.isArray(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t}var Cm=class e{configuration;kind=`array_to_bytes`;#e;#t;constructor(e={}){this.configuration=e;let{encoding:t=`utf-8`,skipkeys:n=!1,ensure_ascii:r=!0,check_circular:i=!0,allow_nan:a=!0,sort_keys:o=!0,indent:s,strict:c=!0}=e,l=e.separators;l||=s?[`, `,`: `]:[`,`,`:`],this.#e={encoding:t,skipkeys:n,ensure_ascii:r,check_circular:i,allow_nan:a,indent:s,separators:l,sort_keys:o},this.#t={strict:c}}static fromConfig(t){return new e(t)}encode(e){let{indent:t,encoding:n,ensure_ascii:r,check_circular:i,allow_nan:a,sort_keys:o}=this.#e;H(n===`utf-8`,`JsonCodec does not yet support non-utf-8 encoding.`);let s=[];H(i,`JsonCodec does not yet support skipping the check for circular references during encoding.`),a||s.push(xm),o&&s.push(Sm);let c=Array.from(e.data);c.push(`|O`),c.push(e.shape);let l;s.length&&(l=(e,t)=>{let n=t;for(let t of s)n=t(e,n);return n});let u=JSON.stringify(c,l,t);return r&&(u=u.replace(/[\u007F-\uFFFF]/g,e=>{let t=`0000${e.charCodeAt(0).toString(16)}`;return`\\u${t.substring(t.length-4)}`})),new TextEncoder().encode(u)}decode(e){let{strict:t}=this.#t;H(t,`JsonCodec does not yet support non-strict decoding.`);let n=tm(e),r=n.pop();return n.pop(),H(r,`0D not implemented for JsonCodec.`),{data:n,shape:r,stride:im(r,`C`)}}};function wm(e){return e instanceof Qp||e instanceof $p||e instanceof em?new Proxy(e,{get(e,t){return e.get(Number(t))},set(e,t,n){return e.set(Number(t),n),!0}}):e}function Tm(e,t){let n;return n=e.data instanceof $p||e.data instanceof em?new e.constructor(e.data.length,e.data.chars):new e.constructor(e.data.length),{data:n,shape:e.shape,stride:im(e.shape,t)}}function Em(e,t){let n=Tm(e,t),r=e.shape.length,i=e.data.length,a=Array(r).fill(0),o=wm(e.data),s=wm(n.data);for(let t=0;t<i;t++){let i=0;for(let e=0;e<r;e++)i+=a[e]*n.stride[e];s[i]=o[t],a[0]+=1;for(let t=0;t<r;t++)if(a[t]===e.shape[t]){if(t+1===r)break;a[t]=0,a[t+1]+=1}}return n}function Dm(e){let t=e.shape.length;return H(t===e.stride.length,`Shape and stride must have the same length.`),e.stride.map((e,t)=>({stride:e,index:t})).sort((e,t)=>t.stride-e.stride).map(e=>e.index)}function Om(e,t){let n=Dm(e);return H(n.length===t.length,`Orders must match`),n.every((e,n)=>e===t[n])}var km=class e{kind=`array_to_array`;#e;#t;constructor(e,t){let n=e.order??`C`,r=t.shape.length,i=Array(r),a=Array(r);if(n===`C`)for(let e=0;e<r;++e)i[e]=e,a[e]=e;else if(n===`F`)for(let e=0;e<r;++e)i[e]=r-e-1,a[e]=r-e-1;else i=n,i.forEach((e,t)=>{H(a[e]===void 0,`Invalid permutation: ${JSON.stringify(n)}`),a[e]=t});this.#e=i,this.#t=a}static fromConfig(t,n){return new e(t,n)}encode(e){return Om(e,this.#t)?e:Em(e,this.#t)}decode(e){return{data:e.data,shape:e.shape,stride:im(e.shape,this.#e)}}},Am=class e{kind=`array_to_bytes`;#e;#t;constructor(e){this.#e=e,this.#t=im(e,`C`)}static fromConfig(t,n){return new e(n.shape)}encode(e){throw Error(`Method not implemented.`)}decode(e){let t=new TextDecoder,n=new DataView(e.buffer),r=Array(n.getUint32(0,!0)),i=4;for(let a=0;a<r.length;a++){let o=n.getUint32(i,!0);i+=4,r[a]=t.decode(e.buffer.slice(i,i+o)),i+=o}return{data:r,shape:this.#e,stride:this.#t}}},jm=class e{kind=`bytes_to_bytes`;static fromConfig(t){return new e}encode(e){throw Error("Zlib encoding is not enabled by default. Please register a codec with `numcodecs/zlib`.")}async decode(e){let t=await pm(e,{format:`deflate`});return new Uint8Array(t)}};function Mm(){return new Map().set(`blosc`,()=>ye(()=>import(`../blosc-Bw1wzziH.js`).then(e=>e.default),__vite__mapDeps([0,1]))).set(`lz4`,()=>ye(()=>import(`../lz4-DnR4beKF.js`).then(e=>e.default),__vite__mapDeps([2,1]))).set(`zstd`,()=>ye(()=>import(`../zstd-CGD_7wnU.js`).then(e=>e.default),__vite__mapDeps([3,1]))).set(`gzip`,()=>bm).set(`zlib`,()=>jm).set(`transpose`,()=>km).set(`bytes`,()=>vm).set(`crc32c`,()=>ym).set(`vlen-utf8`,()=>Am).set(`json2`,()=>Cm).set(`bitround`,()=>mm)}var Nm=Mm();function Pm(e){let t;return{async encode(n){t||=await Fm(e);for(let e of t.array_to_array)n=await e.encode(n);let r=await t.array_to_bytes.encode(n);for(let e of t.bytes_to_bytes)r=await e.encode(r);return r},async decode(n){t||=await Fm(e);for(let e=t.bytes_to_bytes.length-1;e>=0;e--)n=await t.bytes_to_bytes[e].decode(n);let r=await t.array_to_bytes.decode(n);for(let e=t.array_to_array.length-1;e>=0;e--)r=await t.array_to_array[e].decode(r);return r}}}async function Fm(e){let t=e.codecs.map(async e=>{let t=await Nm.get(e.name)?.();return H(t,`Unknown codec: ${e.name}`),{Codec:t,meta:e}}),n=[],r,i=[];for await(let{Codec:a,meta:o}of t){let t=a.fromConfig(o.configuration,e);switch(t.kind){case`array_to_array`:n.push(t);break;case`array_to_bytes`:r=t;break;default:i.push(t)}}return r||=(H(Im(e),`Cannot encode ${e.data_type} to bytes without a codec`),vm.fromConfig({endian:`little`},e)),{array_to_array:n,array_to_bytes:r,bytes_to_bytes:i}}function Im(e){return e.data_type!==`v2:object`&&e.data_type!==`string`}var Lm=class extends Error{constructor(e,t={}){super(`Node not found: ${e}`,t),this.name=`NodeNotFoundError`}},Rm=class extends Error{constructor(e){super(`Missing key: ${e}`),this.name=`KeyError`}},zm=18446744073709551615n;function Bm(e,t,n,r){H(e.store.getRange,`Store does not support range requests`);let i=e.store.getRange.bind(e.store),a=t.map((e,t)=>e/r.chunk_shape[t]),o=Pm({data_type:`uint64`,shape:[...a,2],codecs:r.index_codecs}),s=16*a.reduce((e,t)=>e*t,1),c={};return async(t,r)=>{let l=t.map((e,t)=>Math.floor(e/a[t])),u=e.resolve(n(l)).path;u in c||(c[u]=(async()=>{let e=await i(u,{suffixLength:s+4},r);return e?await o.decode(e):null})().catch(e=>{throw delete c[u],e}));let d=await c[u];if(d===null)return;let{data:f,shape:p,stride:m}=d,h=t.map((e,t)=>e%p[t]).reduce((e,t,n)=>e+t*m[n],0),g=f[h],_=f[h+1];if(g!==zm||_!==zm)return i(u,{offset:Number(g),length:Number(_)},r)}}var Vm=class e{store;path;constructor(e,t=`/`){this.store=e,this.path=t}resolve(t){let n=new URL(`file://${this.path.endsWith(`/`)?this.path:`${this.path}/`}`);return new e(this.store,decodeURIComponent(new URL(t,n).pathname))}};function Hm(e){return new Vm(e??new Map)}var Um=class extends Vm{kind=`group`;#e;constructor(e,t,n){super(e,t),this.#e=n}get attrs(){return this.#e.attributes}};function Wm(e){return e.find(e=>e.name===`transpose`)?.configuration?.order??`C`}var Gm=Symbol(`zarrita.context`);function Km(e){return e[Gm]}function qm(e,t){let{configuration:n}=t.codecs.find(um)??{},r={encode_chunk_key:am(t.chunk_key_encoding),TypedArray:rm(t.data_type),fill_value:t.fill_value};if(n){let i=Wm(n.codecs);return{...r,kind:`sharded`,chunk_shape:n.chunk_shape,codec:Pm({data_type:t.data_type,shape:n.chunk_shape,codecs:n.codecs}),get_strides(e){return im(e,i)},get_chunk_bytes:Bm(e,t.chunk_grid.configuration.chunk_shape,r.encode_chunk_key,n)}}let i=Wm(t.codecs);return{...r,kind:`regular`,chunk_shape:t.chunk_grid.configuration.chunk_shape,codec:Pm({data_type:t.data_type,shape:t.chunk_grid.configuration.chunk_shape,codecs:t.codecs}),get_strides(e){return im(e,i)},async get_chunk_bytes(t,n){let i=r.encode_chunk_key(t),a=e.resolve(i).path;return e.store.get(a,n)}}}var Jm=class extends Vm{kind=`array`;#e;[Gm];constructor(e,t,n){super(e,t),this.#e={...n,fill_value:dm(n)},this[Gm]=qm(this,this.#e)}get attrs(){return this.#e.attributes}get shape(){return this.#e.shape}get chunks(){return this[Gm].chunk_shape}get dtype(){return this.#e.data_type}async getChunk(e,t){let n=this[Gm],r=await n.get_chunk_bytes(e,t);if(!r){let e=n.chunk_shape.reduce((e,t)=>e*t,1),t=new n.TypedArray(e);return t.fill(n.fill_value),{data:t,shape:n.chunk_shape,stride:n.get_strides(n.chunk_shape)}}return n.codec.decode(r)}is(e){return lm(this.dtype,e)}};function*Ym(e,t,n=1){t===void 0&&(t=e,e=0);for(let r=e;r<t;r+=n)yield r}function*Xm(...e){if(e.length===0)return;let t=e.map(e=>e[Symbol.iterator]()),n=t.map(e=>e.next());if(n.some(e=>e.done))throw Error(`Input contains an empty iterator.`);for(let r=0;;){if(n[r].done){if(t[r]=e[r][Symbol.iterator](),n[r]=t[r].next(),++r>=t.length)return}else yield n.map(({value:e})=>e),r=0;n[r]=t[r].next()}}function Zm({start:e,stop:t,step:n},r){if(n===0)throw Error(`slice step cannot be zero`);n??=1;let i=n<0,[a,o]=i?[-1,r-1]:[0,r];return e===null?e=i?o:a:e<0?(e+=r,e<a&&(e=a)):e>o&&(e=o),t===null?t=i?a:o:t<0?(t+=r,t<a&&(t=a)):t>o&&(t=o),[e,t,n]}function Qm(e,t,n=null){return t===void 0&&(t=e,e=null),{start:e,stop:t,step:n}}function $m(){let e=[];return{add:t=>e.push(t()),onIdle:()=>Promise.all(e)}}var eh=class extends Error{constructor(e){super(e),this.name=`IndexError`}};function th(e,t){throw new eh(`too many indicies for array; expected ${t.length}, got ${e.length}`)}function nh(e){throw new eh(`index out of bounds for dimension with length ${e}`)}function rh(){throw new eh(`only slices with step >= 1 are supported`)}function ih(e,t){e.length>t.length&&th(e,t)}function ah(e,t){return e=Math.trunc(e),e<0&&(e=t+e),(e>=t||e<0)&&nh(t),e}var oh=class{dim_sel;dim_len;dim_chunk_len;nitems;constructor({dim_sel:e,dim_len:t,dim_chunk_len:n}){e=ah(e,t),this.dim_sel=e,this.dim_len=t,this.dim_chunk_len=n,this.nitems=1}*[Symbol.iterator](){let e=Math.floor(this.dim_sel/this.dim_chunk_len),t=e*this.dim_chunk_len;yield{dim_chunk_ix:e,dim_chunk_sel:this.dim_sel-t}}},sh=class{start;stop;step;dim_len;dim_chunk_len;nitems;nchunks;constructor({dim_sel:e,dim_len:t,dim_chunk_len:n}){let[r,i,a]=Zm(e,t);this.start=r,this.stop=i,this.step=a,this.step<1&&rh(),this.dim_len=t,this.dim_chunk_len=n,this.nitems=Math.max(0,Math.ceil((this.stop-this.start)/this.step)),this.nchunks=Math.ceil(this.dim_len/this.dim_chunk_len)}*[Symbol.iterator](){let e=Math.floor(this.start/this.dim_chunk_len),t=Math.ceil(this.stop/this.dim_chunk_len);for(let n of Ym(e,t)){let e=n*this.dim_chunk_len,t=Math.min(this.dim_len,(n+1)*this.dim_chunk_len),r=t-e,i=0,a=0;if(this.start<e){let t=(e-this.start)%this.step;t&&(a+=this.step-t),i=Math.ceil((e-this.start)/this.step)}else a=this.start-e;let o=this.stop>t?r:this.stop-e,s=[a,o,this.step],c=Math.ceil((o-a)/this.step);yield{dim_chunk_ix:n,dim_chunk_sel:s,dim_out_sel:[i,i+c,1]}}}};function ch(e,t){let n=[];return e===null?n=t.map(e=>Qm(null)):Array.isArray(e)&&(n=e.map(e=>e??Qm(null))),ih(n,t),n}var lh=class{dim_indexers;shape;constructor({selection:e,shape:t,chunk_shape:n}){this.dim_indexers=ch(e,t).map((e,r)=>new(typeof e==`number`?oh:sh)({dim_sel:e,dim_len:t[r],dim_chunk_len:n[r]})),this.shape=this.dim_indexers.filter(e=>e instanceof sh).map(e=>e.nitems)}*[Symbol.iterator](){for(let e of Xm(...this.dim_indexers))yield{chunk_coords:e.map(e=>e.dim_chunk_ix),mapping:e.map(e=>`dim_out_sel`in e?{from:e.dim_chunk_sel,to:e.dim_out_sel}:{from:e.dim_chunk_sel,to:null})}}};function uh(e,t){return`get`in e?e.get(t):e[t]}async function dh(e,t,n,r){let i=Km(e),a=new lh({selection:t,shape:e.shape,chunk_shape:e.chunks}),o=r.prepare(new i.TypedArray(a.shape.reduce((e,t)=>e*t,1)),a.shape,i.get_strides(a.shape)),s=n.create_queue?.()??$m();for(let{chunk_coords:t,mapping:i}of a)s.add(async()=>{let{data:a,shape:s,stride:c}=await e.getChunk(t,n.opts),l=r.prepare(a,s,c);r.set_from_chunk(o,l,i)});return await s.onIdle(),a.shape.length===0?uh(o.data,0):o}function fh(e,t=0,n){let r=n??e.length-t;return{length:r,subarray(n,i=r){return fh(e,t+n,i-n)},set(n,r=0){for(let i=0;i<n.length;i++)e[t+r+i]=n.get(i)},get(n){return e[t+n]}}}function ph(e){return globalThis.Array.isArray(e.data)?{data:fh(e.data),stride:e.stride,bytes_per_element:1}:{data:new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength),stride:e.stride,bytes_per_element:e.data.BYTES_PER_ELEMENT}}function mh(e){return`chars`in e?e.constructor.bind(null,e.chars):e.constructor}function hh(e,t){if(globalThis.Array.isArray(e.data))return fh([t]);let n=new(mh(e.data))([t]);return new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}var gh={prepare(e,t,n){return{data:e,shape:t,stride:n}},set_scalar(e,t,n){let r=ph(e);yh(r,t,hh(e,n),r.bytes_per_element)},set_from_chunk(e,t,n){let r=ph(e);bh(r,ph(t),r.bytes_per_element,n)}};async function _h(e,t=null,n={}){return dh(e,t,n,gh)}function vh(e,t,n){return n<0&&t<e?Math.floor((e-t-1)/-n)+1:e<t?Math.floor((t-e-1)/n)+1:0}function yh(e,t,n,r){if(t.length===0){e.data.set(n,0);return}let[i,...a]=t,[o,...s]=e.stride;if(typeof i==`number`){yh({data:e.data.subarray(o*i*r),stride:s},a,n,r);return}let[c,l,u]=i,d=vh(c,l,u);if(a.length===0)for(let t=0;t<d;t++)e.data.set(n,o*(c+u*t)*r);else for(let t=0;t<d;t++)yh({data:e.data.subarray(o*(c+u*t)*r),stride:s},a,n,r)}function bh(e,t,n,r){let[i,...a]=r,[o,...s]=e.stride,[c,...l]=t.stride;if(i.from===null){if(a.length===0){e.data.set(t.data.subarray(0,n),i.to*n);return}bh({data:e.data.subarray(o*i.to*n),stride:s},t,n,a);return}if(i.to===null){if(a.length===0){let r=i.from*n;e.data.set(t.data.subarray(r,r+n),0);return}bh(e,{data:t.data.subarray(c*i.from*n),stride:l},n,a);return}let[u,d,f]=i.to,[p,m,h]=i.from,g=vh(u,d,f);if(a.length===0){if(f===1&&h===1&&o===1&&c===1){let r=p*n,i=g*n;e.data.set(t.data.subarray(r,r+i),u*n);return}for(let r=0;r<g;r++){let i=c*(p+h*r)*n;e.data.set(t.data.subarray(i,i+n),o*(u+f*r)*n)}}else for(let r=0;r<g;r++)bh({data:e.data.subarray(o*(u+r*f)*n),stride:s},{data:t.data.subarray(c*(p+r*h)*n),stride:l},n,a)}var xh=Sh();function Sh(){let e=new WeakMap;function t(t){let n=e.get(t)??{v2:0,v3:0};return e.set(t,n),n}return{increment(e,n){t(e)[n]+=1},version_max(e){let n=t(e);return n.v3>n.v2?`v3`:`v2`}}}async function Ch(e){let t=await e.store.get(e.resolve(`.zattrs`).path);return t?tm(t):{}}async function wh(e,t={}){let n=`store`in e?e:new Vm(e),r={};return(t.attrs??!0)&&(r=await Ch(n)),t.kind===`array`?Th(n,r):t.kind===`group`?Eh(n,r):Th(n,r).catch(e=>(fm(e,Lm),Eh(n,r)))}async function Th(e,t){let{path:n}=e.resolve(`.zarray`),r=await e.store.get(n);if(!r)throw new Lm(`v2 array`,{cause:new Rm(n)});return xh.increment(e.store,`v2`),new Jm(e.store,e.path,sm(tm(r),t))}async function Eh(e,t){let{path:n}=e.resolve(`.zgroup`),r=await e.store.get(n);if(!r)throw new Lm(`v2 group`,{cause:new Rm(n)});return xh.increment(e.store,`v2`),new Um(e.store,e.path,cm(tm(r),t))}async function Dh(e){let{store:t,path:n}=e.resolve(`zarr.json`),r=await e.store.get(n);if(!r)throw new Lm(`v3 array or group`,{cause:new Rm(n)});let i=tm(r);return i.node_type===`array`&&(i.fill_value=dm(i)),i.node_type===`array`?new Jm(t,e.path,i):new Um(t,e.path,i)}async function Oh(e,t={}){let n=`store`in e?e:new Vm(e),r=await Dh(n);if(xh.increment(n.store,`v3`),t.kind===void 0||t.kind===`array`&&r instanceof Jm||t.kind===`group`&&r instanceof Um)return r;let i=r instanceof Jm?`array`:`group`;throw Error(`Expected node of kind ${t.kind}, found ${i}.`)}async function kh(e,t={}){let n=`store`in e?e.store:e,r=xh.version_max(n),i=r===`v2`?kh.v2:kh.v3,a=r===`v2`?kh.v3:kh.v2;return i(e,t).catch(n=>(fm(n,Lm),a(e,t)))}kh.v2=wh,kh.v3=Oh;function Ah(e){return e.startsWith(`/`)?e.slice(1):e}function jh(e){if(e.shape.length!==1)throw Error(`Expected a one-dimensional Zarr selection result.`);let t=e.shape[0],n=e.stride[0],r=[];for(let i=0;i<t;i++){let t=i*n;typeof e.data?.get==`function`?r.push(e.data.get(t)):r.push(e.data[t])}return r}function Mh(e,t,n,r={}){let i=String(t??``).trim();if(i.length===0)return;let a=new Set([i,i.toLowerCase()]);if(r.stripVersionSuffix){let e=i.replace(/\.\d+$/,``);a.add(e),a.add(e.toLowerCase())}for(let t of a){let r=e.get(t);r||(r=new Set,e.set(t,r)),r.add(n)}}var Nh=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e,t={}){this.#e=e,this.#t=e.backend,this.#n=new Zp(Xt(t.baseUrl,this.#t.url)),this.#s=new Set(e.excludeColumns??[])}async listColumns(e){return(await this.#l(e)).filter(e=>!this.#g(e)).map(e=>({id:e}))}async listSampleIds(e){return this.#u(e)}async listSamples(e={},t){if(e.displayNameField)throw Error(`Zarr metadata sources do not support displayNameField; sample labels use row IDs.`);return(await this.#u(t)).map(e=>({id:e,displayName:e}))}async listIdentifierExamples(e,t){let n=this.#t.identifiers??[{name:`column`,path:this.#t.matrix?.columnIdsPath??`var_names`,primary:!0}];return Promise.all(n.map(async n=>{let r=await this.#h(n.path,t),i=dr(r,e);return Ph({name:n.name,primary:n.primary,caseInsensitive:n.caseInsensitive,stripVersionSuffix:n.stripVersionSuffix,examples:i})}))}async resolveColumns(e,t){let n=await this.#f(t),r=await this.#l(t),i=[],a=new Set,o=new Set;for(let t of e){let e=String(t).trim(),s=n.get(e)??n.get(e.toLowerCase());if(!s||s.size===0){a.add(t);continue}if(s.size>1){o.add(t);continue}let c=r[Array.from(s)[0]];i.includes(c)||i.push(c)}return{columnIds:i,missing:Array.from(a),ambiguous:Array.from(o)}}async fetchColumns(e,t){let n=await this.#c(),r=await this.#u(t),i=await this.#d(t),a=new Map(r.map((e,t)=>[e,t])),o=e.sampleIds.filter(e=>a.has(e));if(o.length===0)throw Error(`Metadata source rows do not match any sample ids in the current view.`);for(let t of e.columnIds)if(this.#g(t))throw Error(`Column "`+t+`" is excluded by metadata source configuration.`);let s=o.map(e=>({sample:e}));for(let r of e.columnIds){let e=i.get(r);if(e===void 0)throw Error(`Column "`+r+`" was not found in Zarr metadata source.`);let c=jh(await _h(n,[Qm(null),e],t?{opts:{signal:t}}:void 0));for(let e=0;e<o.length;e++){let t=a.get(o[e]);s[e][r]=c[t]}}let c=cr(e.sampleIds,s);if(`error`in c){let e=c.error[0];throw Error(`Invalid metadata source payload: `+String(e.message))}let l=mr(this.#e,e.columnIds),u=e.groupPath??this.#e.groupPath,d=tr(s,l,this.#e.attributeGroupSeparator,u);return e.replace!==void 0&&(d.replace=e.replace),d}async#c(){let e=Ah(this.#t.matrix?.valuesPath??`X`);return kh(Hm(this.#n).resolve(e),{kind:`array`})}async#l(e){return this.#r||=this.#h(this.#t.matrix?.columnIdsPath??`var_names`,e),this.#r}async#u(e){return this.#i||=this.#m(this.#t.matrix?.rowIdsPath??`obs_names`,e).then(e=>e.map(e=>String(e??``))),this.#i}async#d(e){return this.#a||=this.#l(e).then(e=>new Map(e.map((e,t)=>[e,t]))),this.#a}async#f(e){return this.#o||=this.#p(e),this.#o}async#p(e){let t=await this.#l(e),n=new Map;for(let e=0;e<t.length;e++)this.#g(t[e])||Mh(n,t[e],e);for(let r of this.#t.identifiers??[]){let i=await this.#m(r.path,e);if(i.length!==t.length)throw Error(`Identifier array "`+r.path+`" does not match the number of matrix columns.`);for(let e=0;e<i.length;e++)this.#g(t[e])||Mh(n,i[e],e,{stripVersionSuffix:r.stripVersionSuffix})}return n}async#m(e,t){return jh(await _h(await kh(Hm(this.#n).resolve(Ah(e)),{kind:`array`}),[Qm(null)],t?{opts:{signal:t}}:void 0))}async#h(e,t){return(await this.#m(e,t)).map(e=>String(e))}#g(e){return this.#s.has(e)}};function Ph(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}async function Fh(e,t){try{return await _(e,{signal:t})}catch(t){if(t instanceof h&&t.kind===`json`)throw Error(`Invalid JSON in metadata source import `+e+`: `+t.message,{cause:t});let n=t instanceof Error?t.message:String(t);throw Error(`Could not load metadata source import from `+e+`: `+n,{cause:t})}}function Ih(e){if(`columnDefs`in e){let t=e.id??e.name??`(unnamed source)`;throw Error(`Metadata source "`+t+`" uses removed property "columnDefs". Use "attributes" instead.`)}if(e.backend.backend===`zarr`&&`synonymIndex`in e.backend){let t=e.id??e.name??`(unnamed source)`;throw Error(`Metadata source "`+t+`" uses removed property "backend.synonymIndex". Use "backend.identifiers" instead.`)}}function Lh(e,t){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`Metadata source import `+t+` must resolve to a single source object.`);if(`import`in e)throw Error(`Nested metadata source imports are not supported: `+t);if(`backend`in e)return e;throw Error(`Metadata source import "`+t+`" is missing required property "backend".`)}function Rh(e,t){if(e.backend.backend===`data`){let n=e.backend.data;return n&&typeof n==`object`&&!Array.isArray(n)&&`url`in n&&typeof n.url==`string`?{...e,backend:{...e.backend,data:{...n,url:Yt(t,n.url)}}}:e}return`url`in e.backend&&typeof e.backend.url==`string`?{...e,backend:{...e.backend,url:Yt(t,e.backend.url)}}:e}async function zh(e,t={}){let n=e?.sources??[],r=t.loadJson??Fh;return Promise.all(n.map(async e=>{if(!(`import`in e))return Ih(e),e;let n=Yt(t.baseUrl,e.import.url),i=Rh(Lh(await r(n,t.signal),n),n);return Ih(i),i}))}function Bh(e,t){if(e.length===0)throw Error(`No metadata sources are configured.`);if(t!==void 0){let n=e.filter(e=>e.id===t);if(n.length===0)throw Error(`Metadata source "`+t+`" was not found.`);if(n.length>1)throw Error(`Metadata source id "`+t+`" is not unique.`);return n[0]}if(e.length!==1)throw Error(`Metadata source id is required when multiple sources are configured.`);return e[0]}async function Vh(e,t={}){if(e.backend.backend===`data`)return new gr(e,t);if(e.backend.backend===`figwig`){let{default:n}=await ye(async()=>{let{default:e}=await import(`../figWigMetadataSourceAdapter-DtXsktGy.js`);return{default:e}},__vite__mapDeps([4,5,6,7,8,9,10,11,12,13,14,15,16]));return new n(e,t)}if(e.backend.backend===`zarr`)return new Nh(e,t);throw Error(`Metadata backend "`+e.backend.backend+`" is not implemented yet.`)}function Hh(e){return e.initialLoad===void 0?e.backend.backend===`data`&&`*`:e.initialLoad}async function Uh(e,t,n){let r=Hh(e);return r===!1?[]:r===`*`?(await t.listColumns(n)).map(e=>e.id):(await t.resolveColumns(r,n)).columnIds}function Wh(e){let t=[];for(let n=0;n<e.length;n+=100)t.push(e.slice(n,n+100));return t}var Gh=3;async function Kh(e,t={}){let n=e.filter(e=>Hh(e)===!1);return(await Promise.allSettled(n.map(e=>qh(e,t)))).map(e=>{if(e.status===`rejected`)throw e.reason;return e.value})}async function qh(e,t){if(!t.getAdapter)throw Error(`Metadata source summary adapter is required.`);let n=await(await t.getAdapter(e)).listIdentifierExamples(t.maxExamples??Gh,t.signal);return Yh({sourceId:e.id,name:e.name,description:e.description,attributeDefaults:Jh(e),identifiers:n})}function Jh(e){let t=e.attributes?.[``];if(t)return Yh({dataType:t.type,description:t.description})}function Yh(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}var Xh=new WeakMap,Zh=class{#e;#t;#n;#r=new Map;#i;constructor(e,t={}){this.#e=e,this.#t=t}getSources(){if(!this.#n){let e={...this.#t};delete e.signal,this.#n=zh(this.#e.spec.metadata,{...e,baseUrl:this.#t.baseUrl??this.#e.getBaseUrl()}).catch(e=>{throw this.#n=void 0,e})}return this.#n}async getSource(e){return Bh(await this.getSources(),e)}getAdapter(e){let t=this.#r.get(e);return t||(t=Vh(e,{baseUrl:this.#t.baseUrl??this.#e.getBaseUrl()}).catch(t=>{throw this.#r.delete(e),t}),this.#r.set(e,t)),t}getAgentSummaries(e){return this.#i||=this.getSources().then(t=>Kh(t,{getAdapter:e=>this.getAdapter(e),signal:e})).catch(e=>{throw this.#i=void 0,e}),this.#i}};function Qh(e,t){return new Zh(e,t)}function $h(e){let t=Xh.get(e);return t||(t=Qh(e),Xh.set(e,t)),t}var eg=class extends Wt{#e;#t;#n=new AbortController;constructor(e,t){super(t),this.#e=t,this.#t=e,this.registerDisposer(()=>this.#n.abort())}get label(){return`metadataIdentitySource`}async load(){if(this.disposed)return;let e=this.#n.signal;this.setLoadingStatus(`loading`);try{let t=$h(this.#e),n=await t.getSource(this.#t.metadataSource);e.throwIfAborted();let r=await t.getAdapter(n);e.throwIfAborted();let i=await r.listSamples({displayNameField:this.#t.displayNameField},e);if(e.throwIfAborted(),i.some(e=>e.id===``))throw Error(`Sample identity contains an empty sample id.`);if(new Set(i.map(({id:e})=>e)).size!==i.length)throw Error(`The sample data contains duplicate sample ids!`);this.reset(),this.publishFileRows({type:`file`},[i]),this.complete(),this.setLoadingStatus(`complete`)}catch(e){throw this.disposed||this.setLoadingStatus(`error`,String(e)),e}}},tg=class extends F{static properties={...super.properties,sampleView:{},level:{type:Number},limit:{type:Number},order:{}};constructor(){super(),this.sampleView=null,this.level=1,this.limit=5,this.order=`descending`}firstUpdated(){super.firstUpdated?.(),this.dialogTitle=this.sampleView.sampleHierarchy.groupMetadata.length>1?`Retain ranked groups by size at this level`:`Retain ranked groups by size`}renderBody(){return j`
            <div class="gs-form-group">
                <p>
                    Keep the selected number of groups separately within each
                    ancestor group.
                </p>
                <label>Rank order:</label>
                <select
                    .value=${this.order}
                    @change=${e=>{let t=e.currentTarget;this.order=t.value}}
                >
                    <option value="descending">Largest groups</option>
                    <option value="ascending">Smallest groups</option>
                </select>
            </div>
            <div class="gs-form-group">
                <label>Number of groups to retain:</label>
                <input
                    autofocus
                    type="number"
                    min="1"
                    .valueAsNumber=${this.limit}
                    @change=${e=>{this.limit=e.currentTarget.valueAsNumber}}
                />
            </div>
        `}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Retain`,()=>this.#e(),{iconDef:N,isPrimary:!0,disabled:!Number.isFinite(this.limit)||this.limit<1})]}#e(){this.sampleView.provenance.store.dispatch(this.sampleView.actions.retainGroupsByRank({level:this.level,measure:`size`,limit:this.limit,order:this.order})),this.finish({ok:!0})}};customElements.define(`gs-retain-groups-by-rank-dialog`,tg);function ng(e,t){return L(`gs-retain-groups-by-rank-dialog`,n=>{n.sampleView=e,n.level=t,n.limit=5,n.order=`descending`})}var rg=class extends F{static properties={...super.properties,sampleView:{},level:{type:Number},operator:{},operand:{}};constructor(){super(),this.sampleView=null,this.level=1,this.operator=`gte`,this.operand=void 0}firstUpdated(){super.firstUpdated?.(),this.dialogTitle=this.sampleView.sampleHierarchy.groupMetadata.length>1?`Retain groups by size at this level`:`Retain groups by size`}#e(e){this.operator=e.operator,this.operand=e.operand}renderBody(){return j`
            <div class="gs-form-group">
                <p>Keep groups where size matches:</p>
                <gs-threshold-comparison-input
                    autofocus
                    .operator=${this.operator}
                    .operand=${this.operand}
                    .placeholder=${`Enter sample-count threshold`}
                    @change=${e=>this.#e(e)}
                ></gs-threshold-comparison-input>
            </div>
        `}renderButtons(){return[this.makeButton(`Cancel`,()=>this.finish({ok:!1})),this.makeButton(`Retain`,()=>this.#t(),{iconDef:N,isPrimary:!0,disabled:!Vi(this.operand)})]}#t(){if(!Vi(this.operand))throw Error(`Group size threshold is missing.`);this.sampleView.provenance.store.dispatch(this.sampleView.actions.retainGroupsBySize({level:this.level,measure:`size`,operator:this.operator,operand:this.operand})),this.finish({ok:!0})}};customElements.define(`gs-retain-groups-by-size-dialog`,rg);function ig(e,t){return L(`gs-retain-groups-by-size-dialog`,n=>{n.sampleView=e,n.level=t,n.operator=`gte`,n.operand=void 0})}var ag={step:24},og=class extends s{#e=!0;constructor(e,t){super({name:`sample-groups`,title:{text:`Groups`,orient:`none`},configurableVisibility:!0,width:ag,datasets:{groups:[]},data:{name:`groups`},transform:[{type:`filter`,expr:`datum._depth > 0`},{type:`formula`,as:`_title`,expr:`datum.title || datum.name`},{type:`formula`,as:`_NA`,expr:`datum._title === null`},{type:`formula`,as:`_title`,expr:`datum._title !== null ? datum._title: 'NA'`}],encoding:{y:{value:{expr:`_sampleRowAnchor`}},y2:{value:{expr:`_sampleRowAnchor`}},yOffset:{expr:`datum.startRank * _sampleRowStep + datum.firstLeaf * _sampleRowGap - _sampleRowSummaryHeight`,type:`quantitative`,scale:null},y2Offset:{expr:`datum.endRank * _sampleRowStep + datum.lastLeaf * _sampleRowGap`},x:{field:`_depth`,type:`ordinal`,scale:{align:0,paddingInner:.2272727,paddingOuter:0},axis:null}},layer:[{title:`Group`,mark:{type:`rect`,clip:!0,color:`#e8e8e8`,cornerRadiusBottomLeft:14,cornerRadiusTopLeft:14}},{mark:{type:`text`,clip:!0,angle:-90,paddingY:5,tooltip:null},encoding:{text:{field:`_title`},opacity:{field:`_NA`,type:`nominal`,scale:{type:`ordinal`,domain:[!1,!0],range:[1,.3]}}}}]},e.context,t,t,`sample-groups`),this.sampleView=e,this.addInteractionListener(`contextmenu`,this.#t.bind(this))}#t(e){let t=this.#n(),n=t?.length??this.#r(e.point);n?Ud({items:this.#i(n,t)},e.mouseEvent):e.mouseEvent.preventDefault()}#n(){let e=this.context.getCurrentHover();if(!e?.datum._rawGroup)return;let t=e.datum._rawGroup;for(let e of ll(this.sampleView.sampleHierarchy.rootGroup))if(e.at(-1)===t)return e.slice(1)}#r(e){let t=this.sampleView.sampleHierarchy.groupMetadata.length;return sg(e.x-this.coords.x,this.coords.width,t)}#i(e,t){let n=this.sampleView,r=n.provenance.store,i=n.sampleHierarchy.groupMetadata.length,a=i>1,o=(e,t)=>{let i=n.provenance.getActionInfo(e);return{label:t??i.title,icon:i.icon,callback:()=>r.dispatch(e)}},s=[{label:cg(this.#o()[e],e,i),type:`header`}];if(t){let e=t.at(-1),r=n.actions.removeGroup({path:t.map(e=>e.name)});s.push(o(r,lg(e.title??e.name)))}return s.push({icon:N,label:`Retain groups`,submenu:[{icon:N,label:a?`Ranked groups by size at this level...`:`Ranked groups by size...`,callback:()=>ng(n,e)},{icon:N,label:a?`Groups by size threshold at this level...`:`Groups by size threshold...`,callback:()=>ig(n,e)}]},{...o(n.actions.ungroup({level:e}),ug(i)),icon:yn}),s}async initializeChildren(){await super.initializeChildren(),this.registerSizeInvalidation()}isConfiguredVisible(){return this.#e&&super.isConfiguredVisible()}updateGroups(){let e=this.sampleView.locationManager.getLocations()?.groups??[],t=e.some(e=>e.key.depth>0);this.#a(t);let n=this.#o(),r=e.map(e=>({...this.sampleView.locationManager.getGroupSampleBounds(e.key.group),_depth:e.key.depth,_rawGroup:e.key.group,attribute:n[e.key.depth],name:e.key.group.name,title:e.key.group.title,...e.key.group.generatedTitle?{interval:e.key.group.generatedTitle}:{},n:e.key.n}));pe(this,`groups`,r)}#a(e){this.#e!==e&&(this.#e=e,this.invalidateSizeCache(),this.context.requestVisibilityRefresh?.())}#o(){let e=document.createElement(`div`);return[null,...this.sampleView.sampleHierarchy.groupMetadata].map(t=>{if(!t)return`unknown`;let n=this.sampleView.compositeAttributeInfoSource.getAttributeInfo(t.attribute).title;return n?Jr(n)?n:(ke(n,e),e.textContent.replace(/\s+/g,` `).trim()):`unknown`})}};function sg(e,t,n){if(!(n<1||t<=0||e<0||e>=t))return Math.floor(e/t*n)+1}function cg(e,t,n){return n>1?`${e} (level ${t})`:e}function lg(e){return`Remove group ${e}`}function ug(e){return e>1?`Ungroup from this level`:`Ungroup`}var dg=`/__baseline__`;function fg(e){return!!e&&e.type.endsWith(`/__baseline__`)}function pg(e,t){e.dispatch(Vs.clearHistory()),e.dispatch({type:t+dg})}var mg=class{constructor(){this.attributeInfoSourcesByType={}}addAttributeInfoSource(e,t){this.attributeInfoSourcesByType[e]=t}removeAttributeInfoSource(e,t){t&&this.attributeInfoSourcesByType[e]!==t||delete this.attributeInfoSourcesByType[e]}getAttributeInfo(e){let t=this.attributeInfoSourcesByType[e.type];if(!t)throw new Ap(`Cannot find attribute info source for: `+JSON.stringify(e));let n=t(e);if(n)return n;throw new Ap(`Unknown attribute: `+JSON.stringify(e))}},hg=class{#e={revision:0,facetIds:[]};#t={topology:this.#e,geometryRevision:0,rectangles:new Float32Array,overlap:`disjoint`};#n=new Set;#r=!1;getSnapshot(){if(this.#r)throw Error(`Cannot read a disposed placement source.`);return this.#t}replaceTopology(e,t,n=`disjoint`){this.#i(),gg(t,e.length);let r=Object.freeze({revision:this.#e.revision+1,facetIds:Object.freeze(e.map(e=>e?Object.freeze(Array.from(e)):void 0))});this.#e=r,this.#t=Object.freeze({topology:r,geometryRevision:this.#t.geometryRevision+1,rectangles:xr(`placementSourceSnapshot`,()=>(Sr(`placementSourceSnapshotBytes`,t.byteLength),new Float32Array(t))),overlap:n})}replaceGeometry(e,t=this.#t.overlap){this.#i(),gg(e,this.#e.facetIds.length),this.#t=Object.freeze({topology:this.#e,geometryRevision:this.#t.geometryRevision+1,rectangles:xr(`placementSourceSnapshot`,()=>(Sr(`placementSourceSnapshotBytes`,e.byteLength),new Float32Array(e))),overlap:t})}onDispose(e){return this.#i(),this.#n.add(e),()=>this.#n.delete(e)}dispose(){if(!this.#r){this.#r=!0;for(let e of this.#n)e();this.#n.clear()}}#i(){if(this.#r)throw Error(`Placement source has been disposed.`)}};function gg(e,t){if(!(e instanceof Float32Array)||e.length!==t*4)throw Error(`Placement rectangles must contain four values per entry.`);for(let t=0;t<e.length;t+=4){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3];if(!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a)||i<0||a<0)throw Error(`Placement rectangles must contain finite coordinates and non-negative sizes.`)}}var _g=35,vg=5,yg=15,bg=.2,xg=[],Sg=class{#e=0;#t=wt();#n;#r=0;#i=0;#a=new hg;#o=new Map;#s=xg;#c=new WeakMap;#l=-1;#u=new Float32Array;#d=void 0;#f;#p=0;#m=0;#h={step:0,inset:0,gap:0,origin:0,summary:0};#g=0;#_;#v={height:0,summaryHeight:0,sampleHierarchy:void 0};#y=!0;#b=0;#x={peekState:0,scrollOffset:0,baseVersion:-1};#S={baseVersion:-1,height:0,peekState:0,scrollOffset:0,sampleCount:0};constructor(e){this.#_=e}dispose(){this.#t.canceled=!0,this.#n&&(this.#_.viewContext.animator.cancelTransition(this.#n),this.#n(performance.now())),this.#a.dispose()}isCloseup(){return this.#e===1}resetLocations(){this.#y=!0,this.#d=void 0,this.#b+=1,this.#x.baseVersion=-1}reset(){this.#e=0,this.resetLocations()}getPeekState(){return this.#e}getOverviewSampleHeight(){if(!this.#w())return 0;let e=this.#_.sampleLayout?.sampleSpacingFactor??bg;return this.#p-2*Cg(this.#p,e)}getScrollOffset(){return this.#r}setScrollOffset(e){let t=Math.max(0,this.#i-this.#_.getHeight());this.#r=at(e,0,t),this.#T()}getScrollableHeight(){return this.#i}getScrollMetrics(e,t=0){return kg({viewportHeight:e,summaryHeight:t,scrollableHeight:this.#i,scrollOffset:this.#r,peekState:this.#e})}getScrollbarLayout(e,t=0){let{effectiveViewportHeight:n,contentHeight:r,effectiveScrollOffset:i}=this.getScrollMetrics(e.height,t),a=t?e.modify({y:()=>e.y+t,height:()=>n}):e.modify({height:()=>n});return{viewportCoords:a,contentCoords:a.modify({height:()=>r}),effectiveScrollOffset:i}}canScroll(e){return e<0&&this.#r>0||e>0&&this.#r<this.#i-this.#_.getHeight()}togglePeek(e,t,n){if(this.#t.canceled||this.#e>0&&this.#e<1||e!==void 0&&e==!!this.#e||!this.getLocations())return Promise.resolve();let r=this.#_.viewContext,i=this.#_.getHeight(),a={requestAnimationFrame:e=>{this.#n=t=>{this.#n=void 0,e(t)},r.animator.requestTransition(this.#n)},cancelToken:this.#t,onUpdate:e=>{this.#e=e**2,this.#T(),r.animator.requestRender()},from:this.#e};if(this.#e==0){let e,r=this.#v.summaryHeight,o=r+(this.#_.sampleLayout?.peekGroupSpacing??yg);if(n){let t=this.#f.sampleIds.indexOf(n),i=this.#f.sampleLeaves[t];e=ve(r,this.#m,o,t+.5,i)}else{let n=this.getSummaryAt(t);if(n){let r=this.#f.leaves[n.index];e=ve(0,this.#m,o,r.start,n.index)-(n.location.locSize.location-t)}}if(this.#r=e?e-t:(this.#i-i)/2,this.#i>i)return Ft({...a,to:1,duration:500,easingFunction:jr});{let e=e=>(1-(e*2-1)**2)*.5;return Ft({...a,from:0,to:1,duration:300,easingFunction:e})}}return Ft({...a,to:0,duration:400,easingFunction:ne})}getLocations(){if(this.#T())return this.#d}getGroupBackgroundRects(e){let t=this.getLocations();if(!t)return[];let n=t.groups,r=n.map(e=>e.key.depth).reduce((e,t)=>Math.max(e,t),0),i=n.filter(e=>e.key.depth==r),a=this.#_.getSummaryHeight();e=e.flatten();let o=this.#_.isStickySummaries()&&a>0?e.shrink(new Et(a,0,0,0)):e;return[...i.values()].map(t=>({coords:e.modify({y:()=>{let n=t.locSize.location;return e.y+n+a},height:()=>t.locSize.size-a}).intersect(o),clipRect:o}))}#C(){let e=this.#_.getSampleHierarchy().sampleData?.ids??xg,t=e.length,n=t*4,r=this.#s!==e;(this.#u.length!==n||r)&&(this.#u=new Float32Array(n),this.#o=new Map(e.map((e,t)=>[e,t])),this.#a.replaceTopology(e.map(e=>[e]),this.#u),this.#s=e);let i=this.#_.getHeight(),a=this.#T();if(a&&(this.#l!==this.#b||r)){for(let e of this.#d.samples){let t=this.#o.get(e.key);t!==void 0&&this.#c.set(e,t)}this.#l=this.#b}(r||this.#S.baseVersion!==this.#b||this.#S.height!==i||this.#S.peekState!==this.#e||this.#S.scrollOffset!==this.#r||this.#S.sampleCount!==t)&&(xr(`placementComputation`,()=>{let e=this.#u;Sr(`placementComputationSamples`,t),Sr(`placementComputationBytes`,e.byteLength),e.fill(0);for(let n=0;n<t;n++)e[n*4+2]=1;if(a&&Number.isFinite(i)&&i>0){let t=this.#d.samples;for(let n of t){let t=this.#c.get(n);t!==void 0&&(e[t*4]=0,e[t*4+1]=n.locSize.location/i,e[t*4+2]=1,e[t*4+3]=n.locSize.size/i)}}this.#a.replaceGeometry(e)}),this.#S.baseVersion=this.#b,this.#S.height=i,this.#S.peekState=this.#e,this.#S.scrollOffset=this.#r,this.#S.sampleCount=t)}getPlacementSource(){return this.#C(),this.#a}getPlacementIndex(e){return this.#C(),this.#o.get(e)}getSummaryAt(e){let t=this.getLocations().summaries,n=t.findIndex(t=>Ag(t.locSize,e));return n>=0?{index:n,location:t[n]}:void 0}clipBySummary(e){if(this.#_.isStickySummaries()){let t=this.#_.getSummaryHeight();if(t>0)return e.modify({y:()=>e.y+t,height:()=>e.height-t})}return e}getBandLayout(){if(!this.#T())return;let{step:e,inset:t,gap:n,origin:r,summary:i}=this.#h;return{sampleIds:this.#f.sampleIds,cuts:this.#f.cuts,cutRanks:this.#f.cutRanks,gap:n,inset:t,step:e,summaryHeight:i,origin:r,revision:this.#g}}getGroupSampleBounds(e){this.#T();let t=this.#f.groupBounds.get(e);return{startRank:t.start,endRank:t.end,firstLeaf:t.firstLeaf,lastLeaf:t.lastLeaf}}#w(){let e=this.#_.getHeight();if(!(e>0))return!1;let t=this.#_.getSampleHierarchy(),n=this.#_.getSummaryHeight();if(!this.#y&&this.#v.height===e&&this.#v.summaryHeight===n&&this.#v.sampleHierarchy===t)return!0;(this.#y||this.#v.sampleHierarchy?.rootGroup!==t.rootGroup)&&(this.#f=wg(sl(t),this.#h)),this.#d=this.#f.locations;let r=this.#_.sampleLayout??{},i=this.#f.sampleIds.length,a=this.#f.leaves.length,o=r.groupSpacing??vg,s=r.peekGroupSpacing??yg;return this.#p=i?Math.max(0,e-a*n-Math.max(0,a-1)*o)/i:0,this.#m=r.sampleHeight??_g,this.#i=i*this.#m+a*n+Math.max(0,a-1)*s,this.#r=at(this.#r,0,Math.max(0,this.#i-e)),this.#v={height:e,summaryHeight:n,sampleHierarchy:t},this.#y=!1,this.#b+=1,!0}#T(){if(!this.#w())return!1;let e=this.#e;if(this.#x.baseVersion===this.#b&&this.#x.peekState===e&&this.#x.scrollOffset===this.#r)return!0;let t=this.#_.sampleLayout??{},n=this.#v.summaryHeight,r=t.sampleSpacingFactor??bg,i=this.#h;return i.step=this.#p*(1-e)+this.#m*e,i.inset=Cg(this.#p,r)*(1-e)+Cg(this.#m,r)*e,i.gap=n+(t.groupSpacing??vg)*(1-e)+(t.peekGroupSpacing??yg)*e,i.origin=n-e*this.#r,i.summary=n,this.#x={peekState:e,scrollOffset:this.#r,baseVersion:this.#b},this.#g+=1,this.#_.onLocationUpdate({sampleHeight:i.step-2*i.inset}),!0}};function Cg(e,t){return e*at(t)*.5*Ze(15,22,e)}function wg(e,t){let n={samples:[],summaries:[],groups:[]},r=[],i=[],a=[],o=[],s=[],c=new Map;for(let l of e){let e=l.at(-1).samples,u=s.length,d=r.length,f=d+e.length;u&&(a.push(e[0]),o.push(d));let p=Tg(d,f,u,t);s.push(p),n.summaries.push({key:l,locSize:p.locSize});for(let a of e){let e=r.length;r.push(a),i.push(u),n.samples.push({key:a,locSize:{get location(){return ve(t.origin,t.step,t.gap,e,u)+t.inset},get size(){return t.step-2*t.inset}}})}l.forEach((e,n)=>{let r=c.get(e);r||(r=Object.assign(Tg(d,f,u,t),{group:e,depth:n}),c.set(e,r)),r.end=f,r.lastLeaf=u})}return Array.from(c.values()).sort((e,t)=>e.depth-t.depth).forEach((e,t)=>{n.groups.push({key:{index:t,group:e.group,depth:e.depth,n:e.end-e.start},locSize:e.locSize})}),{locations:n,sampleIds:r,sampleLeaves:i,cuts:a,cutRanks:o,leaves:s,groupBounds:c}}function Tg(e,t,n,r){let i={start:e,end:t,firstLeaf:n,lastLeaf:n,locSize:{get location(){return ve(r.origin,r.step,r.gap,i.start,i.firstLeaf)-r.summary},get size(){return ve(0,r.step,r.gap,i.end-i.start,i.lastLeaf-i.firstLeaf)+r.summary}}};return i}function Eg(e,t){let n=t[Og(e,t)];return n&&Ag(n.locSize,e)?n:void 0}function Dg(e,t,n=0){if(!t?.length||!Number.isFinite(e))return;let r=Og(e-n,t),i=t[Math.max(0,r)],a=t[Math.min(t.length-1,r+1)],o=jg(e,i.locSize)<=jg(e,a.locSize)+n?i:a;return o.locSize.size===0?t[Og(o.locSize.location,t,!0)+1]:o}function Og(e,t,n=!1){let r=0,i=t.length;for(;r<i;){let a=r+i>>>1,o=t[a].locSize.location;o<e||!n&&o===e?r=a+1:i=a}return r-1}function kg({viewportHeight:e,scrollableHeight:t,scrollOffset:n,peekState:r,summaryHeight:i=0}){let a=Math.max(0,e-i),o=t||a;return{peekState:r,summaryHeight:i,effectiveViewportHeight:a,effectiveScrollableHeight:o,contentHeight:a+(o-a)*r,effectiveScrollOffset:n*r}}function Ag(e,t){return t>=e.location&&t<e.location+e.size}function jg(e,t){return Ag(t,e)?0:e<t.location?t.location-e:e-(t.location+t.size)}function Mg(e){return`samples`in e&&Hr(e.samples)&&`spec`in e&&Hr(e.spec)}function Ng(e){return e&&(ct(e)||tt(e))&&`aggregateSamples`in e}function Pg(e,t=e.getDataReadout()){let n=e.getDataAccessor(`x`),r=e.getDataAccessor(`x2`),i=e.getScaleResolution(`x`)?.getScale()?.type,a=!(i&&Ke(i))&&!!r;return!t||!n?()=>void 0:(e,i)=>{let o=t.getFacetRows(Ct(e));if(o)return Iterator.from(o).find(a?e=>i>=n(e)&&i<r(e):e=>i==n(e))}}function Fg(e,t){if(pc(t))return t;if(!mc(t))throw Error(`Unsupported interval reference.`);if(!e)throw Error(`Cannot resolve selection-backed interval because the root view is unavailable.`);let n=jt(e,t.selector);if(!n)throw Error(`Cannot resolve interval source selection "${t.selector.param}" in import scope ${JSON.stringify(t.selector.scope)}.`);let r=n.view.paramRuntime.getValue(t.selector.param);if(!r||!Ge(r)||!We(r))throw Error(`Interval source selection "${t.selector.param}" is empty. Create a brush selection before running this action.`);let i=r.intervals.x;if(!i||i.length!==2||typeof i[0]!=`number`||typeof i[1]!=`number`)throw Error(`Interval source selection "${t.selector.param}" must provide a numeric x interval.`);return[i[0],i[1]]}function Ig(e){let t=e.field;if(e.operator===`eq`)return n=>n[t]===e.value;if(e.operator===`in`){let n=new Set(e.values);return e=>n.has(e[t])}{let n=Os(e.operator,e.value);return e=>n(e[t])}}function Lg(e){let t=e[0];for(let n=1;n<e.length;n++){let r=e[n];r<t&&(t=r)}return t}function Rg(e){let t=e[0];for(let n=1;n<e.length;n++){let r=e[n];r>t&&(t=r)}return t}function zg(e,t){let n=0,r=0;for(let i=0;i<e.length;i++){let a=t[i];n+=e[i]*a,r+=a}if(r!==0)return n/r}function Bg(e,t){let n=0,r=0;for(let i=0;i<e.length;i++){let a=t[i];n+=e[i]*a,r+=a}if(r===0)return;let i=n/r,a=0;for(let n=0;n<e.length;n++){let r=e[n]-i;a+=t[n]*r*r}return a/r}function Vg(e){return e.length}function Hg(e,t,n,r,i,a,o,s){let c=n.equals(r)?void 0:r;e.visitMatchingFacetRows(t,n,c,(e,t)=>{let n=e;if(!c)return n>=a&&n<=o?1:void 0;let r=Ug(n,t,a,o,i);return r>0?r:void 0},s)}function Ug(e,t,n,r,i){return i===`endpoints`?+(e>=n&&e<=r||t>=n&&t<=r):i===`encloses`?e>=n&&t<=r?t-e:0:Math.max(0,Math.min(t,r)-Math.max(e,n))}function Wg(e,t){if(!_e(t))return t;let n=e.getScale(),r=`genome`in n?n.genome():void 0;if(!r)throw Error(`Encountered a chromosomal locus but no genome is available.`);return r.toContinuous(t.chrom,t.pos)}function Gg(e,t,n){let r=Wg(e,t[0]),i=Wg(e,t[1]);if(typeof r!=`number`||typeof i!=`number`)throw Error(n);return r<=i?[r,i]:[i,r]}function Kg(e,t,n){if(`interval`in t){let r=Fg(n,t.interval);return[Wg(e,r[0]),Wg(e,r[1])]}if(`locus`in t){let n=Wg(e,t.locus);return[n,n]}throw Error(`Unsupported view attribute specifier.`)}function qg(e,t){let n=e.getEncoding()?.x?.type;if(`aggregation`in t&&(!n||![`quantitative`,`index`,`locus`].includes(n)))throw Error(`Interval aggregation requires an x encoding of type quantitative, index, or locus!`);let r=e.getScaleResolution(`x`),i=e.getLayoutAncestors().at(-1),a=e.getDataReadout(),o=e.getDataAccessor(`x`),s=e.mark?.defaultHitTestMode??`intersects`,c=e.getDataAccessor(`x2`);if(!a||!o)return()=>void 0;let l,u=()=>(l||=Kg(r,t,i),l);if(!(`aggregation`in t)){let n=Pg(e,a);return e=>{let r=u();return n(e,r[0])?.[t.field]}}let d=e=>e[t.field],f=t.featureFilter?Ig(t.featureFilter):()=>!0,p,m=()=>{if(!p){let e=u();if(typeof e[0]!=`number`||typeof e[1]!=`number`)throw Error(`Interval aggregation requires numeric coordinates!`);p=e[0]<=e[1]?e:[e[1],e[0]]}return p},h=t.aggregation.op,g=h===`weightedMean`||h===`variance`,_=(e,t,n,r)=>{let i=d(e);i!=null&&(n.push(i),g&&r.push(t))};return e=>{let[t,n]=m(),r=[],i=[],l=0;switch(Hg(a,Ct(e),o,c,s,t,n,(e,t)=>{f(e)&&(l+=1,_(e,t,r,i))}),h){case`itemCount`:return l;case`count`:return Vg(r);case`min`:return Lg(r);case`max`:return Rg(r);case`weightedMean`:return zg(r,i);case`variance`:return Bg(r,i);default:throw Error(`Unknown aggregation op: `+h)}}}function Jg(e,t){let n=e.getScaleResolution(`x`)?.getScale(),r=`genome`in n?n.genome():void 0;if(r){let e=t.every(_e)?r.toContinuousInterval(t):t;return r.formatInterval(e)}return E(t[0])+` – `+E(t[1])}function Yg(e){if(!e.explicitName)throw Error(`Cannot create a view reference without an explicit view name.`);return kt(e)}function Xg(e,t){return typeof t==`string`?t_(e,t):e_(e,t)}function Zg(e){if(!e.explicitName)return;let t=kt(e);return JSON.stringify({s:t.scope,v:t.view})}function Qg(e){let t=new Map;Mt(e,e=>{let n=Zg(e);n&&t.set(n,(t.get(n)??0)+1)});let n=new Set;for(let[e,r]of t)r===1&&n.add(e);return n}function $g(e){return typeof e==`string`?e:JSON.stringify(e)}function e_(e,t){let n=Rt(e,t);if(!n)throw Error(`Cannot resolve view selector: `+$g(t));return n}function t_(e,t){let n=[];if(Mt(e,e=>{e.explicitName===t&&n.push(e)}),n.length===1)return n[0];throw n.length===0?Error(`Cannot find view: `+t):Error(`Multiple views named "`+t+`" found. Name imports or use a selector object.`)}function n_(e,t,n){if(!i_(e,t))return n;let r=o_(t);return r.length?r.join(`/`)+`/`+n:n}function r_(e,t){return!a_(e,t.param)||!Array.isArray(t.scope)||t.scope.length===0?t.param:t.scope.join(`/`)+`/`+t.param}function i_(e,t){if(!e||typeof e.visit!=`function`)return!1;let n=t.explicitName;if(typeof n!=`string`||n.length===0)return!1;let r=0;return Mt(e,e=>{e.explicitName===n&&(r+=1)}),r>1}function a_(e,t){if(!e||typeof e.visit!=`function`)return!1;let n=0;for(let r of Vt(e))r.selector.param===t&&(n+=1);return n>1}function o_(e){try{return Pt(e)}catch{return[]}}function s_(e,t){let n=t.specifier,r=Xg(e,n.view),i=n_(e,r,String(r.getTitleText()??r.name)),a=`aggregation`in n?Cc(n.aggregation.op,n.field,n.featureFilter):n.field,o=`aggregation`in n?c_(n.aggregation.op,n.field,n.featureFilter):j`<em class="attribute">${n.field}</em>`,s=`aggregation`in n?c_(n.aggregation.op,n.field,n.featureFilter):j`<em class="attribute">${n.field}</em>`,c=qg(r,n),l=Gi(c),u=e=>{if(!e.interval)return l(e);if(!e.aggregation)throw Error(`Interval values require an aggregation specification!`);let t={view:n.view,field:n.field,interval:e.interval,aggregation:e.aggregation},i=qg(r,t);return e.sampleIds.map(t=>i(t,e.sampleHierarchy))},d=Object.entries(r.getEncoding()).find(([e,t])=>`field`in t&&t.field==n.field),f=d?.[0],p=d?.[1];if(!p&&!(`aggregation`in n))throw Error(`Cannot resolve field '${n.field}' in view '${r.name}'`);if(!p&&`aggregation`in n&&n.aggregation.op!==`count`&&n.aggregation.op!==`itemCount`)throw Error(`Aggregation '${n.aggregation.op}' requires a field definition for '${n.field}' in view '${r.name}'`);let m=f&&Je(f)?r.getScaleResolution(f).getScale():void 0,h=p&&`scale`in p&&p.scale&&typeof p.scale==`object`?p.scale:void 0,g=p&&`type`in p?p.type:void 0,_=`aggregation`in n?`quantitative`:g,v,y;if(`ensureViewAttributeAvailability`in e){let t=e;v=e=>t.ensureViewAttributeAvailability(n,e),y=e=>t.awaitViewAttributeProcessed(n,e)}let b=(()=>{if(fc(n)){if(pc(n.interval))return j`in
                    <span class="interval"
                        >${Jg(r,n.interval)}</span
                    >`;if(mc(n.interval)){let t=r_(e,n.interval.selector);return j`in
                    <span class="interval"
                        >selection <strong>${t}</strong></span
                    >`}throw Error(`Unsupported interval reference.`)}if(`locus`in n)return j`at
                <span class="locus"
                    >${u_(n.locus)}</span
                >`;throw Error(`Unsupported view attribute specifier.`)})();return{name:a,attribute:t,title:j`${s}
            <span class="viewTitle">(${i})</span>
            ${b}`,accessor:c,valuesProvider:u,type:_,ensureAvailability:v,awaitProcessed:y,scale:m,scaleSpec:h,emphasizedName:o,description:p?.description}}function c_(e,t,n){if(e===`itemCount`){let t=n?j`(where ${l_(n)})`:``;return j`${vc(e)}${t}`}if(e===`count`){let r=n?j` where ${l_(n)}`:``;return j`${vc(e)}(<em class="attribute"
                >${t}</em
            >${r})`}let r=n?j` where ${l_(n)}`:``;return j`${_c(e)}(<em class="attribute">${t}</em
        >${r})`}function l_(e){return e.operator===`in`?j`<em class="attribute">${e.field}</em> in
            {${zl(e.values,(e,t)=>j`${t>0?`, `:``}<strong
                            >${xc(e)}</strong
                        >`)}}`:j`<em class="attribute">${e.field}</em>
        ${bc(e.operator)}
        ${xc(e.value)}`}function u_(e){return _e(e)||typeof e==`number`?E(e):String(e)}var d_=`app:sample-label`;function f_(e=g){return(t,n,r,i)=>{let a=i?.tooltipRows??ce(t);return e(t,n,r,{...i,tooltipRows:a.map(e=>{let t=e.sourceField??e.key;return typeof e.value==`string`&&(t===`id`||t===`displayName`)?{...e,formatted:!0}:e})})}}var p_=`SAMPLE_NAME`,m_=`_labelWidth`,h_=`_labelTitle`,g_=`_labelTitleWidth`,__=Object.freeze({name:`sample`,title:j`<em class="attribute">Sample</em>`,emphasizedName:j`<em class="attribute">Sample</em>`,attribute:{type:p_},accessor:e=>e,valuesProvider:Gi(e=>e),type:`identifier`,scale:void 0}),v_=class extends w{#e;#t;#n;constructor(e,t){super(y_(e.spec.samples,e.spec.metadata),e.context,t,t,`metadata-sample-label`),this.#e=e,this.#t=e.spec.samples.labelLength==null,this.#n=()=>__,e.compositeAttributeInfoSource.addAttributeInfoSource(p_,this.#n),this.addInteractionListener(`contextmenu`,this.handleContextMenu.bind(this)),this.registerDisposer(Op(e.provenance.store,e=>e.provenance.present.sampleView.sampleData,e=>{this.#r(Object.values(e?.entities??{}))})),this.registerDisposer(this._addBroadcastHandler(`subtreeDataReady`,()=>this.#i()))}#r(e){let t=x_(this.#e.spec.samples)??``;pe(this,`samples`,e.map(e=>({id:e.id,displayName:e.displayName??e.id,[h_]:t}))),this.#i()}arrange(e,t,n={}){if(!this.isConfiguredVisible())return;let r=Gt(this.#e.locationManager.clipBySummary(t),!0,!0),i=qt(Kt(n),r);super.arrange(e,t,{...n,clip:i})}#i(){let e=this.getDataReadout();if(!this.#t||!e?.isPublicationReady())return;let t=b_(e);this.spec.width!==t&&(this.spec.width=t,this.invalidateSizeCache(),this.context.requestLayoutReflow())}handleContextMenu(e){let t=this.#e.findSampleForMouseEvent(e);if(!t){e.mouseEvent.preventDefault();return}let n=[this.#e.makePeekMenuItem(e.point.y-this.#e.childCoords.y,t.id),zd];n.push(...Xd(j`Sample: <strong>${t.displayName}</strong>`,__,t.id,this.#e)),Ud({items:n},e.mouseEvent)}dispose(){super.dispose(),this.#e.compositeAttributeInfoSource.removeAttributeInfoSource(p_,this.#n)}};function y_(e,t){let n=x_(e),{labelLength:r,labelOverflow:i=`squeeze`}=e,a=i===`fade`,o=i===`ellipsis`&&r!=null,s=o?`_sidebarLabel`:`displayName`,c=e.labelAlign??`left`,l={fontSize:e.labelFontSize??11,font:e.labelFont,fontStyle:e.labelFontStyle,fontWeight:e.labelFontWeight},u=[{type:`measureText`,field:s,as:m_,...l},{type:`measureText`,field:h_,as:g_,fontSize:t?.labelFontSize??11,font:t?.labelFont,fontStyle:t?.labelFontStyle,fontWeight:t?.labelFontWeight}];o&&u.unshift({type:`truncateText`,field:`displayName`,as:s,limit:r,...l});let d={name:`sample-labels`,datasets:{samples:[]},data:{name:`samples`},width:r??0,configurableVisibility:!0,transform:u,mark:{type:`text`,baseline:`middle`,font:l.font,size:l.fontSize,fontStyle:l.fontStyle,fontWeight:l.fontWeight,align:c,fitToBand:!0,flushY:!1,yOffset:0,y2Offset:0,...a&&{squeeze:!0,viewportEdgeFadeWidthRight:12,viewportEdgeFadeDistanceRight:0},...i!==`squeeze`&&{tooltip:{handler:`app:sample-label`}}},opacity:{expr:`_sampleRowStep > 0 ? 1 : 0`},encoding:{x:{value:a?{left:0,center:.5,right:1}[c]:0},x2:a?null:{value:1},y:{field:`id`,type:`nominal`,axis:null},text:{field:s}}};return n!==null&&(d.title={text:n,orient:`bottom`,anchor:`start`,offset:5,font:t?.labelFont,fontSize:t?.labelFontSize??11,fontStyle:t?.labelFontStyle,fontWeight:t?.labelFontWeight}),d}function b_(e){let t=0;return e.visitData(e=>{t=Math.max(t,Number(e[m_])||0,Number(e[g_])||0)}),Math.ceil(t)}function x_(e){return e.labelTitle===void 0?`Sample`:e.labelTitle}var S_=`samples.data, samples.attributeGroupSeparator, and samples.attributes`,C_=`The `+S_+` properties are deprecated. Use metadata.sources instead.`,w_=`samples.metadataSources is deprecated. Use metadata.sources instead.`,T_=`Metadata layout properties under samples are deprecated. Use metadata layout properties instead.`,E_=`samples.labelTitleText is deprecated. Use samples.labelTitle instead.`;function D_(e){return typeof e==`object`&&!!e&&(`url`in e||`values`in e)}function O_(e){return e.data!==void 0||e.attributeGroupSeparator!==void 0||e.attributes!==void 0}function k_(e){let t={};return e.attributeSize!==void 0&&(t.attributeWidth=e.attributeSize),e.attributeSpacing!==void 0&&(t.spacing=e.attributeSpacing),e.attributeLabelFont!==void 0&&(t.labelFont=e.attributeLabelFont),e.attributeLabelFontSize!==void 0&&(t.labelFontSize=e.attributeLabelFontSize),e.attributeLabelFontStyle!==void 0&&(t.labelFontStyle=e.attributeLabelFontStyle),e.attributeLabelFontWeight!==void 0&&(t.labelFontWeight=e.attributeLabelFontWeight),e.attributeLabelAngle!==void 0&&(t.labelAngle=-90+e.attributeLabelAngle),t}function A_(e){let t=e.data;if(!D_(t))throw Error(`Legacy samples.data must be UrlData or InlineData when mapping to metadata.sources.`);let n={initialLoad:`*`,excludeColumns:[`displayName`],backend:{backend:`data`,data:t,sampleIdField:`sample`}};return e.attributeGroupSeparator!==void 0&&(n.attributeGroupSeparator=e.attributeGroupSeparator),e.attributes!==void 0&&(n.attributes=e.attributes),n}function j_(e){for(let t of[`viewportWidth`,`viewportHeight`]){let n=e[t];if(n&&typeof n==`object`&&`anchor`in n)throw Error(t+` anchors are not supported on sample views.`)}let t=e.samples??{},n=e.metadata??{},r=[],i=n.sources!==void 0,a=t.metadataSources!==void 0,o=O_(t);if(i&&a)throw Error(`Cannot combine metadata.sources with samples.metadataSources. Use metadata.sources only.`);if(i&&o)throw Error(`Cannot combine metadata.sources with legacy sample metadata fields (`+S_+`). Use metadata.sources only.`);if(a&&o)throw Error(`Cannot combine samples.metadataSources with legacy sample metadata fields (`+S_+`). Use metadata.sources only.`);let s=k_(t),c=Object.keys(s).length>0,l={...t},u={...n},d=!1;return t.labelTitleText!==void 0&&t.labelTitle===void 0&&(l.labelTitle=t.labelTitleText,d=!0,r.push(E_)),o?(l.identity=t.identity??{data:t.data,idField:`sample`,displayNameField:`displayName`},u.sources=[A_(t)],d=!0,r.push(C_)):a&&(u.sources=t.metadataSources,d=!0,r.push(w_)),c&&(Object.assign(u,s,n),d=!0,r.push(T_)),d?{spec:{...e,samples:l,metadata:u},warnings:r}:{spec:e,warnings:r}}var M_={visibilities:{}},N_=hs({name:`viewSettings`,initialState:M_,reducers:{setVisibility:(e,t)=>{e.visibilities[t.payload.key]=t.payload.visibility},setViewSettings:(e,t)=>({...M_,...t.payload?t.payload:{}})}});function P_(e){return e.spec.configurableVisibility}function F_(e){let t=P_(e);if(t&&typeof t==`object`&&typeof t.group==`string`&&t.group.length)return t.group}function I_(e){if(e.visibilityIsExpression)return!1;let t=P_(e);return t===void 0?!(e.layoutParent&&e.layoutParent.spec&&`layer`in e.layoutParent.spec):t!==!1}function L_(e){return P_(e)!==void 0}function R_(e){return`v:`+JSON.stringify({scope:e.scope,view:e.view})}function z_(e){if(typeof e!=`string`||!e.startsWith(`v:`))return;let t=e.slice(2),n;try{n=JSON.parse(t)}catch{return}if(n&&Array.isArray(n.scope)&&typeof n.view==`string`)return{scope:n.scope,view:n.view}}function B_(e){if(e.explicitName)return R_(kt(e))}function V_(e,t){let{visibilities:n}=e??{},r=Object.fromEntries(Array.isArray(n)?n.filter(e=>e&&Array.isArray(e.scope)&&typeof e.view==`string`&&typeof e.visible==`boolean`).map(e=>[R_(e),e.visible]):Object.entries(n??{}).filter(([,e])=>typeof e==`boolean`));return{visibilities:t?H_(t,r):r}}function H_(e,t){let n={},r=new Set;for(let[e,i]of Object.entries(t)){let t=z_(e);t||r.add(e),n[t?R_(t):e]=i}if(e&&Object.keys(t).length){let i=new Set;Mt(e,e=>{let a=e.explicitName,o=B_(e);if(!o)return;let s=r.has(a);s&&delete n[a],e.visibilityIsExpression?delete n[o]:s&&(i.has(a)&&console.warn(`Legacy visibility key "${a}" matches multiple views. Applying to all matches.`),i.add(a),n[o]??=t[a])})}return n}function U_(e,t){let n=Object.entries(H_(e,t.visibilities)).flatMap(([e,t])=>{let n=z_(e);return n?[{...n,visible:t}]:[]});return n.length?{visibilities:n}:void 0}function W_(e){let t=new Map;return Mt(e,n=>{if(!n.explicitName||n.visibilityIsExpression)return;let r=kt(n);!r.scope.includes(``)&&Rt(e,r,!0)===n&&t.set(n,R_(r))}),t}function G_(e){let t=new Map,n=new Map;for(let[r,i]of e){if(!I_(r))continue;let e=F_(r);if(!e)continue;let a=kt(r),o=Lt(r)?.name&&a.scope.length?a.scope.slice(0,a.scope.length-1):a.scope,s=JSON.stringify({scope:o,group:e}),c=t.get(s)??{groupKey:s,members:[]};c.members.push({view:r,selectorKey:i}),t.set(s,c),n.set(i,c)}return n}function K_(e,t){let n=new Set;for(let{members:r}of new Set(e.values())){let e=!1;for(let{view:i,selectorKey:a}of r)(t[a]??i.isVisibleInSpec())&&(e&&n.add(i),e=!0)}return n}var q_=De(Jn.css()),J_=`blues.greens.greys.oranges.purples.reds.blueGreen.bluePurple.greenBlue.orangeRed.purpleBlue.purpleBlueGreen.purpleRed.redPurple.yellowGreen.yellowOrangeBrown.yellowOrangeRed.blueOrange.brownBlueGreen.purpleGreen.purpleOrange.redBlue.redGrey.yellowGreenBlue.redYellowBlue.redYellowGreen.pinkYellowGreen.spectral.viridis.magma.inferno.plasma.cividis.rainbow.sinebow.turbo.browns.tealBlues.teals.warmGreys.goldGreen.goldOrange.goldRed.lightGreyRed.lightGreyTeal.lightMulti.lightOrange.lightTealBlue.darkBlue.darkGold.darkGreen.darkMulti.darkRed.accent.category10.category20.category20b.category20c.dark2.observable10.paired.pastel1.pastel2.set1.set2.set3.tableau10.tableau20`.split(`.`);function Y_(e){let t=document.createElement(`canvas`);t.width=120,t.height=14;let n=t.getContext(`2d`),r=Ye(e);if(!r)throw Error(`Unknown scheme name: ${e}`);if(typeof r==`function`){let e=r,i=t.width/20;for(let r=0;r<20;r++)n.fillStyle=e(r/19),n.fillRect(Math.floor(r*i),0,Math.ceil(i),t.height)}else if(Array.isArray(r)){let e=r,i=e.length,a=t.width/i;for(let r=0;r<i;r++)n.fillStyle=e[r],n.fillRect(Math.floor(r*a),0,Math.ceil(a),t.height)}else throw Error(`Unknown scheme format for scheme: ${e}`);return t.toDataURL()}function X_(e,t){if(e===`quantitative`){let e=1/0,n=-1/0;for(let r of t){let t=Number(r);Number.isFinite(t)&&(t<e&&(e=t),t>n&&(n=t))}return e===1/0?[]:[e,n]}let n=new Set;for(let e of t)e!=null&&n.add(String(e));return Array.from(n)}var Z_=class extends M{static properties={options:{type:Array},value:{},label:{type:String,attribute:`aria-label`},disabled:{type:Boolean},renderOption:{attribute:!1},getValue:{attribute:!1},getLabel:{attribute:!1},_activeIndex:{state:!0},_open:{state:!0}};_popoverId;_cleanupAutoUpdate;constructor(){super(),this.options=[],this.value=null,this.label=`Choose an option`,this.disabled=!1,this.renderOption=null,this.getValue=e=>e&&typeof e==`object`&&`value`in e?e.value:e,this.getLabel=e=>e&&typeof e==`object`&&`label`in e?String(e.label):String(e),this._activeIndex=-1,this._open=!1,this._popoverId=`gs-select-${Math.random().toString(36).slice(2)}`,this._cleanupAutoUpdate=null,this.addEventListener(`keydown`,e=>{e.stopPropagation()})}disconnectedCallback(){super.disconnectedCallback(),this.#d(),this.#u()}static styles=[$r,A`
            :host {
                display: inline-block;
                font-size: inherit;
                font-family: inherit;
            }

            .container {
                position: relative;
                display: block;
                min-width: 12em;
            }

            .trigger.btn {
                width: 100%;
                justify-content: flex-start;
                gap: 0.5em;
            }

            .selected-content {
                display: inline-flex;
                align-items: center;
                gap: 0.5em;
                line-height: 1.4;
            }

            .trigger:focus-visible,
            .panel:focus-visible {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            .panel {
                background: var(--gs-control-background, #fff);
                border: 1px solid var(--form-control-border-color);
                border-radius: var(--form-control-border-radius);
                box-shadow: 0px 8px 18px rgba(0, 0, 0, 0.12);
                padding: 0.35em 0.35em;
                max-height: 300px;
                overflow: auto;
                min-width: 100%;
                /* Avoid default focus ring on the container when keyboard-opening */
                outline: none;
            }

            .panel:focus,
            .panel:focus-visible {
                outline: none;
            }

            /* Popover positioned with floating-ui */
            .panel[popover] {
                position: absolute;
                margin: 0;
                inset: unset;
                border: 1px solid var(--form-control-border-color);
            }

            .option {
                display: flex;
                align-items: center;
                gap: 0.5em;
                padding: 0.35em 0.5em;
                border-radius: 0.3em;
                cursor: pointer;
                user-select: none;
            }

            .option:hover {
                background-color: var(--gs-hover-background, #f3f4f6);
            }

            .option[aria-selected="true"] {
                background-color: var(--gs-selected-background, #e9ecef);
            }

            .option.active {
                background-color: var(--gs-selected-background, #eef3ff);
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: -2px;
            }
        `];#e(){return this.renderRoot.querySelector(`#${this._popoverId}`)}#t(){return this.renderRoot.querySelector(`.trigger`)}#n(){let e=this.value;return this.options.findIndex(t=>this.getValue(t)===e)}#r(){let e=this.#n();return e>=0?this.options[e]:null}#i(e){let t=this.getValue(e);this.dispatchEvent(new Q_(t,e))}#a(){this._open=!0;let e=this.#n();this._activeIndex=e>=0?e:0,this.updateComplete.then(()=>{let e=this.#e();e&&(e.showPopover(),this.#l(),this.#s(),e.focus())})}#o(){this._open=!1,this.#u();let e=this.#e();e&&e.hidePopover()}#s(){(this.#e()?.querySelector(`[data-index="${this._activeIndex}"]`))?.scrollIntoView({block:`nearest`})}#c(){let e=this.#t(),t=this.#e();if(!e||!t)return;let n=e.getBoundingClientRect();t.style.minWidth=`${n.width}px`,Rd(e,t,{placement:`bottom-start`,middleware:[Fd(4),Ld()]}).then(({x:e,y:n})=>{this._open&&(t.style.left=`${e}px`,t.style.top=`${n}px`)})}#l(){let e=this.#t(),t=this.#e();e&&t&&(this.#u(),this.#c(),this._cleanupAutoUpdate=Pd(e,t,()=>this.#c()))}#u(){this._cleanupAutoUpdate&&=(this._cleanupAutoUpdate(),null)}#d(){}#f(e){e.preventDefault(),!this.disabled&&(this._open?this.#o():this.#a())}#p(e){this.disabled||(e.key===`ArrowDown`||e.key===`ArrowUp`||e.key===` `||e.key===`Enter`)&&(e.preventDefault(),this.#a())}#m(e){if(e.key===`Escape`)e.preventDefault(),this.#o(),this.renderRoot.querySelector(`.trigger`)?.focus();else if(e.key===`Enter`){e.preventDefault();let t=this._activeIndex;if(t>=0&&t<this.options.length){let e=this.options[t];this.value=this.getValue(e),this.#i(e),this.#o(),this.renderRoot.querySelector(`.trigger`)?.focus()}}else if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=e.key===`ArrowDown`?1:-1,n=Math.max(0,Math.min(this.options.length-1,this._activeIndex+t));this._activeIndex=n,this.#s()}}#h(e){if(this.renderOption&&e)return j`<span class="selected-content"
                >${this.renderOption(e)}</span
            >`;let t=e?this.getLabel(e):``;return j`<span class="selected-content">${t}</span>`}#g(e,t){let n=this.getValue(e)===this.value,r=t===this._activeIndex,i=`${this._popoverId}-opt-${t}`;return j`
            <div
                id=${i}
                class=${r?`option active`:`option`}
                part="option"
                role="option"
                aria-selected=${n?`true`:`false`}
                tabindex="-1"
                data-index=${t}
                @click=${()=>{this.value=this.getValue(e),this.#i(e),this.#o(),this.renderRoot.querySelector(`.trigger`)?.focus()}}
                @mousemove=${()=>{this._activeIndex=t}}
            >
                ${this.renderOption?this.renderOption(e):j`${this.getLabel(e)}`}
            </div>
        `}render(){let e=this.#r(),t=this.label||`Choose an option`,n=e==null?t:`${t}: ${this.getLabel(e)}`,r=this._activeIndex>=0?`${this._popoverId}-opt-${this._activeIndex}`:void 0;return j`
            <div class="container">
                <button
                    class="trigger btn"
                    part="trigger"
                    type="button"
                    popovertarget=${this._popoverId}
                    aria-haspopup="listbox"
                    aria-label=${n}
                    aria-expanded=${this._open}
                    ?disabled=${this.disabled}
                    @click=${e=>this.#f(e)}
                    @keydown=${e=>this.#p(e)}
                >
                    ${this.#h(e)}
                </button>

                <div
                    id=${this._popoverId}
                    class="panel"
                    part="panel"
                    popover="auto"
                    role="listbox"
                    aria-label=${t}
                    tabindex="0"
                    aria-activedescendant=${r}
                    @keydown=${e=>this.#m(e)}
                    @toggle=${e=>{e.newState===`closed`&&this._open&&this.#o()}}
                >
                    ${this.options.map((e,t)=>this.#g(e,t))}
                </div>
            </div>
        `}},Q_=class extends Event{value;option;constructor(e,t){super(`change`,{bubbles:!0,composed:!0}),this.value=e,this.option=t}};customElements.define(`gs-custom-select`,Z_);var $_=`#808080`;function ev(e){return e==null?2:3}function tv(e){return e===`nominal`||e===`ordinal`}function nv(e,t,n,r){let i=tv(t),a={dataType:t,colorMode:`scheme`,domainMode:`observed`,scaleType:r.scaleType,scheme:r.scheme,quantDomain:[],quantRange:[],domainMid:null,domainPairs:[],thresholds:[],thresholdRange:[],unsupportedPiecewise:!1};if(!e)return i&&n.length>0?a.domainPairs=n.map(e=>({domain:String(e),range:$_})):!i&&n.length===2&&(a.quantDomain=n),a;if(!i&&e.type&&(a.scaleType=e.type),e.scheme&&(a.scheme=e.scheme),e.domainMid!=null&&(a.domainMid=e.domainMid),e.range&&(a.colorMode=`manual`),e.domain&&(a.domainMode=`explicit`),!i&&e.type===`threshold`)return a.colorMode=`manual`,a.domainMode=`explicit`,a.thresholds=e.domain??[],a.thresholdRange=e.range??[],a;if(!i&&Array.isArray(e.domain)&&e.domain.length>2){let t=e.domain,n=Array.isArray(e.range)?e.range:null,r=e.range==null||n?.length===t.length;return t.length===3&&r?(a.domainMid=t[1],a.quantDomain=[t[0],t[2]],n&&(a.quantRange=n)):(a.unsupportedPiecewise=!0,a.quantDomain=t,n&&(a.quantRange=n)),a}if(i){let t=Array.isArray(e.domain)?e.domain.map(e=>String(e)):[];if(a.colorMode===`manual`){let n=e.range??[];a.domainPairs=t.length>0?t.map((e,t)=>({domain:e,range:n[t]??`#808080`})):n.map(e=>({domain:``,range:e}))}else a.domainPairs=t.map(e=>({domain:e,range:$_}));return a}return Array.isArray(e.domain)?a.quantDomain=e.domain:n.length===2&&(a.quantDomain=n),e.range&&(a.quantRange=e.range),a}function rv(e,t,n,r){let i=n.length===2,a=i?Number(n[0]):0,o=i?Number(n[1]):1,s=Array.isArray(e)?[...e]:[];s.length===0?s.push(a,o):s.length===1&&s.push(o);let c=[s[0]??a,s[s.length-1]??o],l=ev(r),u=Array.isArray(t)?[...t]:[];if(u.length<l){let e=u[u.length-1]??`#808080`;for(;u.length<l;)u.push(e)}else u.length>l&&(u=u.slice(0,l));return{quantDomain:c,quantRange:u}}function iv(e,t){let n=Math.max(0,e.length+1),r=[...t];if(r.length<n){let e=r[r.length-1]??`#808080`;for(;r.length<n;)r.push(e)}else r.length>n&&(r=r.slice(0,n));return{thresholds:[...e],thresholdRange:r}}function av(e){if(e.dataType===`quantitative`){if(e.scaleType===`threshold`)return e.colorMode===`manual`?e.domainMode===`explicit`?e.thresholds.length===0?`Add at least one threshold.`:e.thresholdRange.length===e.thresholds.length+1?null:`Threshold scales require one more color than thresholds.`:`Threshold scales require an explicit domain.`:`Threshold scales require manual colors.`;if(e.unsupportedPiecewise)return`Piecewise quantitative scales support up to three domain stops.`;if(e.domainMode===`explicit`&&e.quantDomain.length!==2)return`Explicit quantitative domains require min and max values.`;if(e.colorMode===`manual`){let t=ev(e.domainMid);if(e.quantRange.length!==t)return`Manual quantitative ranges must match the domain stops.`}return null}if(e.colorMode===`manual`&&e.domainMode!==`explicit`)return`Manual colors require an explicit domain.`;if(e.domainMode===`explicit`){if(e.domainPairs.length===0)return`Add at least one domain value.`;if(e.domainPairs.some(e=>e.domain.trim()===``))return`All domain values must be filled.`}return null}function ov(e){let t={};if(e.unsupportedPiecewise)return null;if(e.scaleType===`threshold`)return t.type=`threshold`,e.colorMode!==`manual`||e.domainMode!==`explicit`||e.thresholds.length===0||e.thresholdRange.length!==e.thresholds.length+1?null:(t.domain=e.thresholds,t.range=e.thresholdRange,t);if(e.scaleType&&(t.type=e.scaleType),e.domainMid!=null&&(t.domainMid=e.domainMid),e.colorMode===`scheme`)return e.scheme&&(t.scheme=e.scheme),e.domainMode===`explicit`&&(t.domain=e.quantDomain),cv(t);let n=ev(e.domainMid);if(e.quantRange.length!==n)return null;if(e.domainMode===`explicit`){if(e.quantDomain.length!==2)return null;t.domain=e.quantDomain}return t.range=e.quantRange,cv(t)}function sv(e){let t={};return e.colorMode===`scheme`?(e.scheme&&(t.scheme=e.scheme),e.domainMode===`explicit`&&(t.domain=e.domainPairs.map(e=>e.domain)),cv(t)):e.domainMode===`explicit`?(t.domain=e.domainPairs.map(e=>e.domain),t.range=e.domainPairs.map(e=>e.range),cv(t)):null}function cv(e){return Object.keys(e).length>0?e:void 0}var lv=class extends F{static properties={...super.properties,dataType:{type:String},observedDomain:{type:Array},scale:{type:Object},colorMode:{type:String,state:!0},domainMode:{type:String,state:!0},scheme:{type:String,state:!0},scaleType:{type:String,state:!0},domainPairs:{type:Array,state:!0},quantDomain:{type:Array,state:!0},quantRange:{type:Array,state:!0},domainMid:{type:Number,state:!0},thresholds:{type:Array,state:!0},thresholdRange:{type:Array,state:!0},unsupportedPiecewise:{type:Boolean,state:!0}};constructor(){super(),this.dataType=`quantitative`,this.observedDomain=[],this.scale=null,this.dialogTitle=`Configure Scale`,this.colorMode=`scheme`,this.domainMode=`observed`,this.scheme=``,this.scaleType=``,this.domainPairs=[],this.quantDomain=[],this.quantRange=[],this.domainMid=null,this.thresholds=[],this.thresholdRange=[],this.unsupportedPiecewise=!1}connectedCallback(){super.connectedCallback(),this.#e()}#e(){let e=nv(this.scale,this.dataType,this.observedDomain,{scheme:this.scheme,scaleType:this.scaleType});this.colorMode=e.colorMode,this.domainMode=e.domainMode,this.scheme=e.scheme,this.scaleType=e.scaleType,this.quantDomain=e.quantDomain,this.quantRange=e.quantRange,this.domainMid=e.domainMid,this.domainPairs=e.domainPairs,this.thresholds=e.thresholds,this.thresholdRange=e.thresholdRange,this.unsupportedPiecewise=e.unsupportedPiecewise,this.scaleType===`threshold`&&this.#u()}static styles=[...super.styles,A`
            .gs-form-section {
                margin-bottom: var(--gs-basic-spacing, 10px);
            }

            .gs-form-section-title {
                font-weight: bold;
                margin-bottom: 0.5em;
            }

            .radio-group {
                display: flex;
                flex-direction: column;
            }

            .radio-group label {
                display: flex;
                align-items: center;
                gap: 0.3em;
            }

            .domain-range-list {
                display: flex;
                flex-direction: column;
                gap: 0.5em;
            }

            .domain-range-row {
                display: flex;
                align-items: center;
                gap: 0.5em;
            }

            .domain-range-row input[type="text"] {
                flex: 1;
            }

            .domain-range-row input[type="color"] {
                width: 50px;
                height: 30px;
            }

            .range-color-pickers {
                display: flex;
                gap: 0.75em;
                flex-wrap: wrap;
                align-items: center;
            }

            .range-color-btn {
                display: inline-flex;
                flex-direction: row;
                align-items: center;
                gap: 0.35em;
                padding: 0.35em 0.9em;
                border-radius: var(--form-control-border-radius);
                background: #f0f0f0;
                white-space: nowrap;
            }

            .range-color-label {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.15em;
            }

            .range-color-label code {
                font-size: 0.8em;
                color: var(--text-muted, #666);
            }

            .icon-btn {
                background: none;
                border: 1px solid var(--form-control-border-color);
                border-radius: var(--form-control-border-radius);
                padding: 0.3em 0.5em;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }

            .icon-btn:hover {
                background-color: var(--button-hover-bg, #f0f0f0);
            }

            .icon-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }

            .domain-inputs {
                display: flex;
                gap: 0.5em;
                align-items: center;
            }

            .domain-inputs input {
                width: 100px;
            }

            .error-msg {
                color: var(--danger-color, #dc3545);
                font-size: 0.85em;
                margin-top: 0.25em;
            }

            .form-input {
                display: block;
                width: 100%;
            }
        `];#t(){this.domainPairs=[...this.domainPairs,{domain:``,range:$_}]}#n(e){this.domainPairs=this.domainPairs.filter((t,n)=>n!==e)}#r(e,t,n){this.domainPairs=this.domainPairs.map((r,i)=>i===e?{...r,[t]:n}:r)}#i(e,t){this.quantRange=this.quantRange.map((n,r)=>r===e?t:n)}#a(e,t){this.thresholds=this.thresholds.map((n,r)=>r===e?t:n)}#o(e,t){this.thresholdRange=this.thresholdRange.map((n,r)=>r===e?t:n)}#s(){let e=this.thresholds[this.thresholds.length-1]??0;this.thresholds=[...this.thresholds,e],this.#u()}#c(e){this.thresholds=this.thresholds.filter((t,n)=>n!==e),this.#u()}#l(){if(this.unsupportedPiecewise)return;let e=rv(this.quantDomain,this.quantRange,this.observedDomain,this.domainMid);(this.quantDomain.length!==e.quantDomain.length||e.quantDomain.some((e,t)=>e!==this.quantDomain[t]))&&(this.quantDomain=e.quantDomain),(this.quantRange.length!==e.quantRange.length||e.quantRange.some((e,t)=>e!==this.quantRange[t]))&&(this.quantRange=e.quantRange)}#u(){let e=iv(this.thresholds,this.thresholdRange);(this.thresholds.length!==e.thresholds.length||e.thresholds.some((e,t)=>e!==this.thresholds[t]))&&(this.thresholds=e.thresholds),(this.thresholdRange.length!==e.thresholdRange.length||e.thresholdRange.some((e,t)=>e!==this.thresholdRange[t]))&&(this.thresholdRange=e.thresholdRange)}async#d(){let e=av(this.#p());if(e){await I(e,{title:`Warning`,type:`warning`});return}let t=this.#f();t===null?await I(`Unable to build scale from the current settings.`,{title:`Warning`,type:`warning`}):(this.finish({ok:!0,data:t}),this.triggerClose())}#f(){return this.dataType===`quantitative`?this.#m():this.#h()}#p(){return{dataType:this.dataType,colorMode:this.colorMode,domainMode:this.domainMode,scaleType:this.scaleType,scheme:this.scheme,quantDomain:this.quantDomain,quantRange:this.quantRange,domainMid:this.domainMid,domainPairs:this.domainPairs,thresholds:this.thresholds,thresholdRange:this.thresholdRange,unsupportedPiecewise:this.unsupportedPiecewise}}#m(){return ov(this.#p())}#h(){return sv(this.#p())}#g(){return this.scaleType===`threshold`?j``:j`
            <div class="gs-form-group">
                <label for="schemeColorModeRadio">Color Mapping</label>
                <div class="radio-group">
                    ${this.#_(`scheme`,`Use Color Scheme`,`schemeColorModeRadio`)}
                    ${this.#_(`manual`,`Manual Colors`,`manualColorModeRadio`)}
                </div>
            </div>
        `}#_(e,t,n){return j`
            <label>
                <input
                    type="radio"
                    id=${n}
                    name="colorMode"
                    value=${e}
                    ?checked=${this.colorMode===e}
                    @change=${()=>this.colorMode=e}
                />
                ${t}
            </label>
        `}#v(){return j`
            <div class="gs-form-group">
                <label>Color Scheme</label>
                <gs-custom-select
                    class="form-input"
                    .options=${[``,...J_]}
                    .value=${this.scheme}
                    .getLabel=${e=>e||`Auto`}
                    .renderOption=${e=>e?j`<img src=${Y_(e)} />
                                  <span>${e}</span>`:j`<span>Auto</span>`}
                    @change=${e=>{this.scheme=e.target.value}}
                >
                </gs-custom-select>
            </div>
        `}#y(){this.domainMode=`observed`,this.dataType===`quantitative`&&this.observedDomain.length===2&&(this.quantDomain=this.observedDomain)}#b(){if(this.domainMode=`explicit`,this.dataType===`quantitative`&&this.quantDomain.length<2){let e=this.observedDomain.length===2?this.observedDomain:[0,1];this.quantDomain=[...e]}}#x(){let e=this.observedDomain.slice(0,5),t=this.observedDomain.length>5;return j`<span>
            Observed (${this.observedDomain.length}):
            ${e.map(e=>j`<code>${String(e)}</code> `)}
            ${t?j`...`:``}
        </span>`}#S(){let e=this.scaleType===`threshold`;return j`
            <div class="gs-form-group">
                <label for="observedDomainRadio">Domain Source</label>
                <div class="radio-group">
                    <label class="checkbox">
                        <input
                            id="observedDomainRadio"
                            type="radio"
                            name="domainMode"
                            value="observed"
                            ?checked=${this.domainMode===`observed`}
                            ?disabled=${e}
                            @change=${()=>this.#y()}
                        />
                        Use observed values (updates with data)
                    </label>
                    <label class="checkbox">
                        <input
                            type="radio"
                            name="domainMode"
                            value="explicit"
                            ?checked=${this.domainMode===`explicit`}
                            ?disabled=${e}
                            @change=${()=>this.#b()}
                        />
                        Explicit domain (fixed)
                    </label>
                </div>
                ${this.domainMode===`observed`&&this.dataType!==`quantitative`?j`<div
                          style="margin-top: 0.35em; font-size: 0.9em; color: #555;"
                      >
                          ${this.#x()}
                      </div>`:``}
            </div>
        `}#C(e){return j`
            <div class="gs-form-group">
                <label>Domain and Range</label>
                <div class="domain-range-list">
                    ${this.domainPairs.map((t,n)=>j`
                            <div class="domain-range-row">
                                <input
                                    type="text"
                                    placeholder="Domain value"
                                    .value=${t.domain}
                                    @input=${e=>this.#r(n,`domain`,e.target.value)}
                                />
                                ${e?j`
                                          <input
                                              class="btn"
                                              type="color"
                                              .value=${t.range}
                                              @input=${e=>this.#r(n,`range`,e.target.value)}
                                          />
                                      `:``}
                                <button
                                    class="icon-btn"
                                    @click=${()=>this.#n(n)}
                                    ?disabled=${this.domainPairs.length<=1}
                                >
                                    ${P(hn).node[0]}
                                </button>
                            </div>
                        `)}
                    <button
                        class="icon-btn"
                        @click=${()=>this.#t()}
                    >
                        ${P(_n).node[0]} Add Value
                    </button>
                </div>
            </div>
        `}#w(){return j` ${this.#v()} `}#T(e=!1){return j`
            <div class="domain-inputs">
                <label style="display:flex;align-items:center;gap:0.4em;">
                    <span>Min</span>
                    <input
                        type="number"
                        .value=${String(this.quantDomain[0]??this.observedDomain[0]??0)}
                        ?disabled=${e}
                        @input=${e=>{let t=Number(e.target.value),n=[...this.quantDomain];n[0]=t,n.length<2&&(n[1]=t),this.quantDomain=n}}
                    />
                </label>
                <label style="display:flex;align-items:center;gap:0.4em;">
                    <span>Max</span>
                    <input
                        type="number"
                        .value=${String(this.quantDomain[1]??this.observedDomain[1]??this.quantDomain[0]??this.observedDomain[0]??1)}
                        ?disabled=${e}
                        @input=${e=>{let t=Number(e.target.value),n=[...this.quantDomain];n[1]=t,n.length<2&&(n[0]=t),this.quantDomain=n}}
                    />
                </label>
            </div>
        `}#E(){return j`
            <div class="gs-form-group">
                <label>Domain Midpoint</label>
                <input
                    type="number"
                    placeholder="Optional: midpoint for diverging scales"
                    .value=${this.domainMid==null?``:String(this.domainMid)}
                    @input=${e=>{let t=e.target.value;this.domainMid=t===``?null:Number(t)}}
                />
            </div>
        `}#D(){return j`
            <div class="gs-form-group">
                <label for="scaleTypeSelect">Scale Type</label>
                <select
                    id="scaleTypeSelect"
                    .value=${this.scaleType}
                    @change=${e=>{let t=e.target.value;this.scaleType=t,this.scaleType===`threshold`&&(this.colorMode=`manual`,this.domainMode=`explicit`,this.thresholds.length===0&&(this.thresholds=[0]),this.#u())}}
                >
                    ${[[``,`Auto`],`linear`,`log`,`sqrt`,`pow`,`symlog`,`threshold`].map(e=>{let t=Array.isArray(e)?e[0]:e,n=Array.isArray(e)?e[1]:e;return j` <option value=${t}>${n}</option> `})}
                </select>
            </div>
        `}#O(){return this.scaleType===`threshold`?this.#k():this.colorMode===`scheme`?this.#w():(this.#l(),this.#A())}#k(){return j`
            <div class="gs-form-group">
                <label>Thresholds</label>
                <div class="domain-range-list">
                    ${this.thresholds.map((e,t)=>j`
                            <div class="domain-range-row">
                                <input
                                    type="number"
                                    .value=${String(e)}
                                    @input=${e=>{let n=Number(e.target.value);this.#a(t,n)}}
                                />
                                <button
                                    class="icon-btn"
                                    @click=${()=>this.#c(t)}
                                    ?disabled=${this.thresholds.length<=1}
                                >
                                    ${P(hn).node[0]}
                                </button>
                            </div>
                        `)}
                    <button
                        class="icon-btn"
                        @click=${()=>this.#s()}
                    >
                        ${P(_n).node[0]} Add Threshold
                    </button>
                </div>
            </div>
            <div class="gs-form-group">
                <label>Range colors</label>
                <div class="range-color-pickers">
                    ${this.thresholdRange.map((e,t)=>j`
                            <label class="range-color-btn">
                                <span class="range-color-label">
                                    <strong>
                                        ${t===0?`Below`:t===this.thresholdRange.length-1?`Above`:`Between`}
                                    </strong>
                                </span>
                                <input
                                    class="btn"
                                    type="color"
                                    .value=${e}
                                    @input=${e=>this.#o(t,e.target.value)}
                                />
                            </label>
                        `)}
                </div>
            </div>
        `}#A(){let e=this.quantDomain[0]??this.observedDomain[0]??0,t=this.quantDomain[1]??this.observedDomain[1]??this.quantDomain[0]??1,n=this.domainMid!=null,r=n?[e,this.domainMid,t]:[e,t],i=n?[`Min`,`Mid`,`Max`]:[`Min`,`Max`];return j`
            <div class="gs-form-group">
                <label>Range colors</label>
                <div class="range-color-pickers">
                    ${r.map((e,t)=>{let n=i[t]??``,r=e==null?``:String(e);return j`
                            <label class="range-color-btn">
                                <span class="range-color-label">
                                    <strong>${n}</strong>
                                    ${r?j`<code>${r}</code>`:``}
                                </span>
                                <input
                                    class="btn"
                                    type="color"
                                    .value=${this.quantRange[t]??`#808080`}
                                    @input=${e=>this.#i(t,e.target.value)}
                                />
                            </label>
                        `})}
                </div>
            </div>
        `}#j(){return tv(this.dataType)}#M(){let e=this.domainMode===`explicit`;return this.colorMode===`scheme`?j`
                ${this.#v()}
                ${e?this.#C(!1):``}
            `:e?this.#C(!0):j`<div class="gs-alert info">
                Manual colors require an explicit domain.
            </div>`}renderBody(){if(this.#j())return j`
                ${this.#S()} ${this.#g()}
                ${this.#M()}
            `;{let e=this.scaleType===`threshold`;return j`
                ${this.#D()} ${this.#S()}
                ${this.unsupportedPiecewise?j`
                          <div class="gs-alert info">
                              This dialog supports up to three domain stops for
                              quantitative piecewise scales. Edit the spec
                              manually to use more.
                          </div>
                      `:``}
                ${e?``:this.#T(this.domainMode===`observed`)}
                ${e?``:this.#E()}
                ${this.#g()}
                ${this.#O()}
            `}}renderFooter(){return j`<div>
            ${this.makeButton(`Cancel`,()=>this.triggerClose())}
            ${this.makeButton(`Apply`,()=>this.#d(),{disabled:this.unsupportedPiecewise,isPrimary:!0})}
        </div>`}};customElements.define(`gs-configure-scale-dialog`,lv);var uv=class extends M{static properties={attributeInfo:{attribute:!1},values:{attribute:!1},existingAttributeNames:{attribute:!1},attributeName:{state:!0},groupPath:{state:!0},_scale:{state:!0},_scaleConfigured:{state:!0}};static styles=[q_,$r,A`
            :host {
                display: block;
            }

            .scale-summary {
                display: flex;
                gap: var(--gs-basic-spacing);
                color: var(--gs-muted-color, #666);

                img {
                    display: block;
                }
            }
        `];constructor(){super(),this.attributeInfo=null,this.values=null,this.existingAttributeNames=[],this.attributeName=``,this.groupPath=``,this._scale=null,this._scaleConfigured=!1,this._form=new ff(this),this._form.defineField(`name`,{valueKey:`attributeName`,validate:()=>this.#n()}),this._form.defineField(`group`,{valueKey:`groupPath`,validate:()=>null,affects:[`name`]}),this._observedDomain=null}willUpdate(e){e.has(`attributeInfo`)&&this.attributeInfo&&(this._scale=Rc(this.attributeInfo)??null,this._scaleConfigured=!1,this._observedDomain=null,this._form.reset())}updated(e){(e.has(`attributeInfo`)||e.has(`attributeName`)||e.has(`groupPath`)||e.has(`_scale`)||e.has(`_scaleConfigured`))&&this.dispatchEvent(new CustomEvent(`metadata-config-validity-change`,{detail:{hasErrors:this.hasErrors()},bubbles:!0,composed:!0}))}render(){if(!this.attributeInfo||!this.values)throw Error(`Derived metadata configurator is missing data.`);let e=Nc(this.attributeInfo),t=this._scaleConfigured&&this._scale?dv(this._scale):`Auto`;return j`
            <div class="gs-alert info">
                ${P(Nn).node[0]}
                <div>
                    <p>
                        You are creating a new metadata attribute derived
                        from:<br />
                        ${this.attributeInfo.title}.
                    </p>
                    <p>Data type: ${e}</p>
                </div>
            </div>

            <div class="gs-form-group">
                <label for="derivedAttributeName">Derived attribute name</label>
                <input
                    id="derivedAttributeName"
                    type="text"
                    ${pf(this._form,`name`)}
                />
                ${this._form.feedback(`name`)}
                <small>Keep names concise (around 20 characters).</small>
            </div>

            <div class="gs-form-group">
                <label for="derivedAttributeGroup">Group (optional)</label>
                <input
                    id="derivedAttributeGroup"
                    type="text"
                    placeholder="A new or existing metadata group path"
                    ${pf(this._form,`group`)}
                />
                <small
                    >Use ${`/`} to create hierarchy
                    levels.</small
                >
            </div>

            <div class="gs-form-group">
                <label>Scale</label>
                <div class="input-group">
                    <div class="fake-input">${t}</div>
                    <button
                        class="btn"
                        type="button"
                        title="Configure scale"
                        @click=${()=>this.#e()}
                    >
                        ${P(mn).node[0]} Configure
                    </button>
                </div>
            </div>
        `}hasErrors(){return this._form.hasErrors()}getConfig(){return this._form.validateAll()?null:{name:this.attributeName.trim(),groupPath:this.groupPath.trim(),...this._scaleConfigured?this._scale&&fv(this._scale)?{scale:this._scale}:{scale:null}:{}}}async#e(){if(!this.attributeInfo||!this.values)throw Error(`Scale configuration requires attribute data.`);let e=Nc(this.attributeInfo),t=this.#t(),n=await L(`gs-configure-scale-dialog`,n=>{n.dataType=e,n.observedDomain=t,this._scale&&(n.scale=this._scale)});if(n.ok){let e=zc(n.data);this._scale=e??null,this._scaleConfigured=!0}}#t(){if(!this.attributeInfo||!this.values)throw Error(`Observed domain requires attribute values.`);return this._observedDomain||=X_(Nc(this.attributeInfo),this.values),this._observedDomain}#n(){return Pc(this.attributeName,this.groupPath,this.existingAttributeNames,this.attributeInfo)}};customElements.define(`gs-derived-metadata-configurator`,uv);function dv(e){if(!e)return j`Auto`;let t=[],n=e.scheme,r=typeof n==`string`?n:n&&`name`in n&&n.name;return typeof r==`string`&&t.push(j`<img
                src=${Y_(r)}
                alt=${r}
                title=${r}
            />`),e.type&&t.push(j`<div class="badge">${e.type}</div>`),t.length===0&&t.push(j`Auto`),j`<div class="scale-summary">${t}</div>`}function fv(e){return Object.keys(e).length>0}var pv=class extends F{static properties={...super.properties,attributeInfo:{},values:{},existingAttributeNames:{},attributeName:{state:!0},_configHasErrors:{state:!0}};static styles=[...super.styles,A`
            dialog {
                width: 520px;
            }
        `];constructor(){super(),this.attributeInfo=null,this.values=null,this.existingAttributeNames=[],this.attributeName=``,this._configHasErrors=!1,this.dialogTitle=`Add to metadata`}renderBody(){if(!this.attributeInfo||!this.values)throw Error(`Derived metadata dialog is missing required data.`);return j`
            <gs-derived-metadata-configurator
                .attributeInfo=${this.attributeInfo}
                .values=${this.values}
                .existingAttributeNames=${this.existingAttributeNames}
                .attributeName=${this.attributeName}
                @metadata-config-validity-change=${e=>{this._configHasErrors=e.detail.hasErrors}}
            ></gs-derived-metadata-configurator>
        `}renderButtons(){return[this.makeCloseButton(),this.makeButton(`Add`,()=>this.#e(),{iconDef:_n,disabled:this._configHasErrors,isPrimary:!0})]}#e(){let e=this.#t()?.getConfig();return!e||(this.finish({ok:!0,data:e}),!1)}#t(){return this.renderRoot.querySelector(`gs-derived-metadata-configurator`)}};customElements.define(`gs-derived-metadata-dialog`,pv);function mv({attributeInfo:e,values:t,existingAttributeNames:n,defaultName:r}){return L(`gs-derived-metadata-dialog`,i=>{i.attributeInfo=e,i.values=t,i.existingAttributeNames=n,i.attributeName=r,i._configHasErrors=!1})}async function hv(e,t,n){if(!t.sampleData)throw Error(`Sample data has not been initialized.`);let r=Vc(e,t.sampleMetadata.attributeNames),i=t.sampleData.ids,a=e.valuesProvider({sampleIds:i,sampleHierarchy:t});if(a.length!==i.length)throw Error(`Derived metadata values length does not match sample ids.`);let o=await mv({attributeInfo:e,values:a,existingAttributeNames:t.sampleMetadata.attributeNames,defaultName:r});if(o.ok){let t=o.data;n.intentExecutor.dispatch(n.actions.deriveMetadata(Ic(e.attribute,t)))}}var gv=class{constructor(e,t){this.host=e,this.pages=t,e.addController(this)}hostConnected(){}hostDisconnected(){}get currentPage(){let e=this.pages[this.host._page];if(!e)throw Error(`Invalid wizard page.`);return e}get isFirstPage(){return this.host._page===0}get isLastPage(){return this.host._page===this.pages.length-1}reset(){this.host._page=0}canAdvance(){return this.currentPage.canAdvance?.()??!0}advance(e){if(e>0&&!(this.currentPage.onAdvance?.()??!0))return!1;let t=this.host._page+e;return t<0||t>=this.pages.length||(this.host._page=t),!0}};function _v(e,t,n){return vv(e,{type:`selection`,selector:t},n)}function vv(e,t,n){let r=e.getDataReadout(),i=e.getDataAccessor(`x`);if(!r||!i)return;let a=Fg(e.getLayoutAncestors().at(-1),t),[o,s]=Gg(e.getScaleResolution(`x`),a,`Selection feature summaries require numeric intervals.`),c=e.getDataAccessor(`x2`),l=e.mark?.defaultHitTestMode??`intersects`,u=[];for(let e of r.getFacetIds())Hg(r,e,i,c,l,o,s,e=>{u.push(e[n])});return u}var yv=class extends F{static properties={...super.properties,fieldInfo:{},aggregationFieldInfos:{},selectionIntervalComplex:{},selectionIntervalSource:{},aggregation:{state:!0},aggregationField:{state:!0},filterField:{state:!0},operator:{state:!0},operand:{state:!0},selectedValues:{state:!0},_filterFieldValues:{state:!0},_page:{state:!0},_attributeInfo:{state:!0},_values:{state:!0},_attributeName:{state:!0},_metadataConfigHasErrors:{state:!0}};static styles=[...super.styles,A`
            dialog {
                width: 560px;
            }

            .expression-summary {
                margin-top: var(--gs-basic-spacing, 10px);
                padding: 0.5em 0.75em;
                background-color: #f6f6f6;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
            }

            .expression-summary code {
                white-space: normal;
                overflow-wrap: anywhere;
            }
        `];#e;constructor(){super(),this.fieldInfo=null,this.aggregationFieldInfos=[],this.selectionIntervalComplex=null,this.selectionIntervalSource=null,this.aggregation=`count`,this.aggregationField=``,this.filterField=``,this.operator=`in`,this.operand=void 0,this.selectedValues=[],this._filterFieldValues=[],this.sampleHierarchy=null,this.attributeInfoSource=null,this.attributeType=null,this.sampleView=null,this._page=0,this._attributeInfo=null,this._values=null,this._attributeName=``,this._metadataConfigHasErrors=!1,this.dialogTitle=`Create sample metadata from features`,this.#e=new gv(this,[{render:()=>this.#t(),canAdvance:()=>this.#v(),onAdvance:()=>this.#b()},{render:()=>this.#n(),canAdvance:()=>!this._metadataConfigHasErrors,onAdvance:()=>this.#x()}])}willUpdate(e){e.has(`fieldInfo`)&&this.fieldInfo&&(this.dialogTitle=`Create sample metadata from features`,this.aggregationField=this.fieldInfo.field,this.#_(),this.filterField=this.fieldInfo.filterableFields[0]?.field??``,this.operator=this.#f()?`gt`:`in`,this.operand=void 0,this.selectedValues=[]),(e.has(`fieldInfo`)||e.has(`filterField`)||e.has(`selectionIntervalComplex`)||e.has(`selectionIntervalSource`))&&(this._filterFieldValues=this.#w())}renderBody(){return this.#e.currentPage.render()}#t(){if(!this.fieldInfo)throw Error(`Feature-filtered aggregation dialog is missing field info.`);return j`
            ${this.#c()}

            <div class="gs-form-group">
                <label for="featureFilterField">Filter field</label>
                <select
                    id="featureFilterField"
                    .value=${this.filterField}
                    @change=${e=>this.#i(e)}
                >
                    ${this.fieldInfo.filterableFields.map(e=>j`
                            <option value=${e.field}>
                                ${e.field} (${e.type})
                            </option>
                        `)}
                </select>
            </div>

            <div class="gs-form-group">
                <label>Filter condition</label>
                ${this.#f()?this.#o():this.#s()}
            </div>

            <div class="gs-form-group">
                <label for="featureAggregationField">Aggregation field</label>
                <select
                    id="featureAggregationField"
                    .value=${this.aggregationField}
                    @change=${e=>{this.#r(e)}}
                >
                    ${this.#m().map(e=>j`
                            <option value=${e.field}>
                                ${e.field} (${e.type})
                            </option>
                        `)}
                </select>
            </div>

            <div class="gs-form-group">
                <label for="featureAggregation">Aggregation operation</label>
                <select
                    id="featureAggregation"
                    .value=${this.aggregation}
                    @change=${e=>{this.aggregation=e.target.value}}
                >
                    ${this.#g().map(e=>j`
                            <option value=${e}>
                                ${gc(e).label}
                            </option>
                        `)}
                </select>
                ${this.aggregation===`itemCount`?``:j`<small>Only non-null values are considered.</small>`}
            </div>

            ${this.#l()}
        `}#n(){if(!this._attributeInfo||!this._values||!this.sampleHierarchy)throw Error(`Feature-filtered metadata page is missing data.`);return j`
            <gs-derived-metadata-configurator
                .attributeInfo=${this._attributeInfo}
                .values=${this._values}
                .existingAttributeNames=${this.sampleHierarchy.sampleMetadata.attributeNames}
                .attributeName=${this._attributeName}
                @metadata-config-validity-change=${e=>{this._metadataConfigHasErrors=e.detail.hasErrors}}
            ></gs-derived-metadata-configurator>
        `}renderButtons(){let e=this.#e.isLastPage;return[this.makeCloseButton(`Cancel`),this.makeButton(`Previous`,()=>this.#e.advance(-1),{iconDef:Yn,disabled:this.#e.isFirstPage}),this.makeButton(e?`Finish`:`Next`,()=>this.#e.advance(1),{iconDef:e?_n:Fn,isPrimary:!0,disabled:!this.#e.canAdvance()})]}#r(e){this.aggregationField=e.target.value,this.#_()}#i(e){this.filterField=e.target.value,this.operator=this.#f()?`gt`:`in`,this.operand=void 0,this.selectedValues=[],this._filterFieldValues=this.#w()}#a(e){this.operator=e.operator,this.operand=e.operand}#o(){return j`<gs-threshold-comparison-input
            autofocus
            placeholder="value"
            .values=${this._filterFieldValues}
            .operator=${this.operator}
            .operand=${this.operand}
            @change=${e=>this.#a(e)}
        ></gs-threshold-comparison-input>`}#s(){return j`
            <gs-searchable-checkbox-list
                autofocus
                .items=${this.#C()}
                .selectedValues=${this.selectedValues}
                .selectedItemName=${`values`}
                @change=${e=>{this.selectedValues=e.values}}
            ></gs-searchable-checkbox-list>
            <small>
                A feature matches when ${this.filterField} is any selected
                value.
            </small>
        `}#c(){return j`
            <div class="gs-alert info">
                ${P(Bn).node[0]}
                <div>
                    <p>
                        Create a new sample metadata attribute by filtering
                        features in the selected interval and aggregating the
                        result separately for each sample.
                    </p>
                </div>
            </div>
        `}#l(){return j`
            <div class="expression-summary">
                Result:
                <code>${this.#u()}</code>
                per sample
            </div>
        `}#u(){if(!this.fieldInfo)return``;let e=this.#d(),t=this.aggregationField;return this.aggregation===`itemCount`?`${vc(this.aggregation)}(where ${e})`:this.aggregation===`count`?`${vc(this.aggregation)}(${t} where ${e})`:`${_c(this.aggregation)}(${t} where ${e})`}#d(){return this.#f()?this.filterField+` `+bc(this.operator)+` `+(Vi(this.operand)?String(this.operand):`...`):this.selectedValues.length===0?this.filterField+` in {...}`:this.filterField+` in {`+this.selectedValues.map(String).join(`, `)+`}`}#f(){return this.#p()?.type===`quantitative`}#p(){return this.fieldInfo?.filterableFields.find(e=>e.field===this.filterField)}#m(){return this.aggregationFieldInfos.length>0?this.aggregationFieldInfos:this.fieldInfo?[this.fieldInfo]:[]}#h(){return this.#m().find(e=>e.field===this.aggregationField)}#g(){return this.#h()?.supportedAggregations??[]}#_(){let e=this.#g();e.includes(this.aggregation)||(this.aggregation=e.includes(`count`)?`count`:e[0])}#v(){return!this.filterField||!this.aggregationField?!1:this.#f()?Vi(this.operand):this.selectedValues.length>0}#y(){if(!this.#f())return{field:this.filterField,operator:`in`,values:this.selectedValues};if(!Vi(this.operand))throw Error(`Quantitative feature filter is missing a value.`);return{field:this.filterField,operator:this.operator,value:this.operand}}#b(){if(!this.fieldInfo||!this.sampleHierarchy||!this.attributeInfoSource||!this.attributeType)throw Error(`Feature-filtered aggregation wizard is missing required data.`);if(!this.sampleHierarchy.sampleData)throw Error(`Sample data has not been initialized.`);let e={view:this.fieldInfo.viewSelector,field:this.aggregationField,interval:this.selectionIntervalSource??this.selectionIntervalComplex,aggregation:{op:this.aggregation},featureFilter:this.#y()},t=this.attributeInfoSource.getAttributeInfo({type:this.attributeType,specifier:e}),n=this.sampleHierarchy.sampleData.ids,r=t.valuesProvider({sampleIds:n,sampleHierarchy:this.sampleHierarchy});if(r.length!==n.length)throw Error(`Derived metadata values length does not match sample ids.`);return this._attributeInfo=t,this._values=r,this._attributeName=Vc(t,this.sampleHierarchy.sampleMetadata.attributeNames),this._metadataConfigHasErrors=!1,!0}#x(){if(!this._attributeInfo||!this.sampleView)throw Error(`Feature-filtered aggregation wizard is missing derived data.`);let e=this.#S()?.getConfig();return!e||(this.sampleView.intentExecutor.dispatch(this.sampleView.actions.deriveMetadata(Ic(this._attributeInfo.attribute,e))),this.finish({ok:!0}),!1)}#S(){return this.renderRoot.querySelector(`gs-derived-metadata-configurator`)}#C(){if(!this.fieldInfo||!this.selectionIntervalComplex)return[];let e=this._filterFieldValues;return Array.from(new Set(e.filter(xv))).map(e=>({value:e,label:`${e}`,searchText:`${e}`.toLowerCase()}))}resetWizard(){this.#e.reset(),this._attributeInfo=null,this._values=null,this._attributeName=``,this._metadataConfigHasErrors=!1}#w(){return!this.fieldInfo||!this.selectionIntervalComplex?[]:vv(this.fieldInfo.view,this.selectionIntervalSource??this.selectionIntervalComplex,this.filterField)??[]}};customElements.define(`gs-feature-filtered-aggregation-dialog`,yv);async function bv({fieldInfo:e,aggregationFieldInfos:t,selectionIntervalComplex:n,selectionIntervalSource:r,sampleHierarchy:i,attributeInfoSource:a,attributeType:o,sampleView:s}){await L(`gs-feature-filtered-aggregation-dialog`,c=>{c.fieldInfo=e,c.aggregationFieldInfos=t,c.selectionIntervalComplex=n,c.selectionIntervalSource=r??null,c.sampleHierarchy=i,c.attributeInfoSource=a,c.attributeType=o,c.sampleView=s,c.operand=void 0,c.selectedValues=[],c.resetWizard()})}function xv(e){return e===null||typeof e==`string`||typeof e==`number`||typeof e==`boolean`}var Sv=[`count`],Cv=[`itemCount`],wv=[`count`,`min`,`max`,`weightedMean`,`variance`];function Tv(e,t,n){let r=Qg(t),i=kv(e).filter(e=>Mv(e.view,r));if(n)try{let t=[];e.visit(e=>{e instanceof w&&e.isVisible()&&Mv(e,r)&&t.push(e)});for(let e of t){let t=e.getEncoding(),n=t?.x&&`field`in t.x,r=Object.entries(t).some(([e,t])=>![`sample`,`x`,`x2`].includes(e)&&t&&`field`in t);n&&!r&&i.push({view:e,viewSelector:Yg(e),viewTitle:String(e.getTitleText?.()??e.name),channel:`x`,field:`Items`,type:`nominal`,description:void 0,supportedAggregations:Cv,candidateId:Lv(Yg(e),`Items`)})}}catch{}return n||(i=i.filter(Nv)),Fv(i.map(e=>{let t=e.viewSelector??Yg(e.view);return{view:e.view,viewSelector:t,viewTitle:e.viewTitle??String(e.view.getTitleText?.()??e.view.name),channel:e.channel,field:e.field,type:e.type,description:e.description,supportedAggregations:e.supportedAggregations??Pv(e.type),candidateId:e.candidateId??Lv(t,e.field),filterableFields:e.filterableFields??Dv(e.view)}}))}var Ev=Tv;function Dv(e){return Iv(kv(e).map(e=>({channel:e.channel,field:e.field,type:e.type,description:e.description})))}function Ov(e,t){let n=Qg(t);return Array.from(new Set(kv(e).filter(e=>!Mv(e.view,n)).filter(Nv).map(e=>e.view)))}function kv(e){try{return m(e).filter(e=>![`sample`,`x`,`x2`].includes(e.channel)).filter(e=>e.view.isVisible()).map(e=>({...e,description:jv(e.view,e.channel,e.field)}))}catch{return Av(e)}}function Av(e){let t=e.getEncoding?.();if(!t||typeof t!=`object`)return[];let n=[];for(let[r,i]of Object.entries(t))![`sample`,`x`,`x2`].includes(r)&&i&&typeof i==`object`&&`field`in i&&typeof i.field==`string`&&n.push({view:e,channel:r,field:i.field,type:`type`in i&&typeof i.type==`string`?i.type:`nominal`,description:jv(e,r,i.field)});return n}function jv(e,t,n){let r=e.getEncoding();if(!r||typeof r!=`object`)return;let i=r[t];if(i&&typeof i==`object`&&`description`in i)return i.description;for(let e of Object.values(r))if(e&&typeof e==`object`&&`field`in e&&e.field===n)return e.description}function Mv(e,t){let n=Zg(e);return!!n&&t.has(n)}function Nv(e){if(e.view.getEncoding()?.x2)return!0;let t=e.view.getScaleResolution(`x`)?.getScale()?.type;return t?Ke(t):!1}function Pv(e){return e===`quantitative`?wv:Sv}function Fv(e){return Array.from(new Map(e.map(e=>[JSON.stringify([e.viewSelector,e.field]),e])).values())}function Iv(e){return Array.from(new Map(e.map(e=>[e.field,e])).values())}function Lv(e,t){return(e.scope.length>0?e.scope.join(`/`)+`/`:``)+e.view+`:`+t}var Rv=`SAMPLE_ATTRIBUTE`;function zv(e,t,n){let r=e.getAxisResolution(`x`)?.getTitle();return t.type===`locus`?`Locus: `+(_e(n)||typeof n==`number`?E(n):String(n)):(r?r+`: `:``)+n}function Bv(e,t){if(!e||!t||e.selection.intervals.x?.length!==2||!Ue(e.selection,t))return{};let n=e.selection.intervals.x,r=e.view.getScaleResolution(`x`)?.type===`locus`?[e.view.getScaleResolution(`x`).toComplex(n[0]),e.view.getScaleResolution(`x`).toComplex(n[1])]:n;return{selectionInterval:n,selectionIntervalComplex:r,selectionIntervalLabel:Jg(e.view,r)}}function Vv({fieldInfo:e,aggregationFieldInfos:t,selectionIntervalComplex:n,selectionIntervalSource:r,sample:i,sampleHierarchy:a,attributeInfoSource:o,attributeType:s,sampleView:c}){let l=e.filterableFields.length>0?[{type:`divider`},{type:`header`,label:`Advanced interval aggregation`},{label:`Filter features and aggregate...`,callback:()=>{bv({fieldInfo:e,aggregationFieldInfos:t,selectionIntervalComplex:n,selectionIntervalSource:r,sampleHierarchy:a,attributeInfoSource:o,attributeType:s,sampleView:c})}}]:[];return[{label:`Interval aggregation`,type:`header`},...e.supportedAggregations.map(t=>{let l=gc(t),u=t===`itemCount`?j`Using ${l.label.toLowerCase()} over interval...`:j`Using ${l.label.toLowerCase()}(<em
                              class="attribute"
                              >${e.field}</em
                          >) over interval...`,d=r?{view:e.viewSelector,field:e.field,interval:r,aggregation:{op:t}}:{view:e.viewSelector,field:e.field,interval:n,aggregation:{op:t}},f=o.getAttributeInfo({type:s,specifier:d}),p=Xd(u,f,i?f.accessor(i.id,a):void 0,c);return Wv(p,f,a,c),{label:l.label,submenu:p}}),...l]}function Hv({fieldInfo:e,complexX:t,sample:n,sampleHierarchy:r,attributeInfoSource:i,attributeType:a,sampleView:o}){let s={view:e.viewSelector,field:e.field,locus:t},c=i.getAttributeInfo({type:a,specifier:s}),l=Xd(null,c,n?c.accessor(n.id,r):void 0,o);return Wv(l,c,r,o),l}function Uv(e,t,n,r){if(!n.sampleData)throw Error(`Sample data has not been initialized.`);t.attribute.type!==Rv&&e.push({label:`Add to sample metadata...`,callback:()=>{hv(t,n,r)}})}function Wv(e,t,n,r){let i=t.attribute.type!==Rv,a=t.type===`quantitative`||t.type===`nominal`||t.type===`ordinal`;(i||a)&&(e.push(zd),Uv(e,t,n,r),Dp(e,t,r,{includeDivider:!1}))}var Gv=`multiplePointSelectionParams`;function Kv(e,t){if(!t||!t.datum||!t.mark?.unitView)return{status:`unavailable`};let n=t.mark.unitView,r=t.datum,i=[];for(let[e,t]of n.paramRuntime.paramConfigs){if(!(`select`in t)||t.persist===!1)continue;let n=ft(t.select);He(n)&&!n.encodings&&n.toggle&&i.push(e)}if(i.length===0)return{status:`unavailable`};if(i.length>1)return{status:`disabled`,reason:Gv};let a;try{a=Zt(n.getEncoding())}catch{return{status:`unavailable`}}if(!a||a.length===0)return{status:`unavailable`};let o=a.map(e=>lt(e)(r));if(o.some(e=>e==null))return{status:`unavailable`};let s=i[0],c=zt(n,s);try{jt(e,c)}catch{return{status:`unavailable`}}let l;try{l=kt(n)}catch{return{status:`unavailable`}}let u,d=`this scope`,f=n.getEncoding().sample;return f&&!Array.isArray(f)&&typeof f.field==`string`&&(u=[f.field],d=`this sample`),{status:`available`,context:{hoveredView:n,hoveredDatum:r,selector:c,originViewSelector:l,originKeyFields:a,originKeyTuple:o,defaultPartitionBy:u,defaultScopeLabel:d}}}function qv(e){let{hoveredView:t,hoveredDatum:n,selector:r,originViewSelector:i,originKeyFields:a,originKeyTuple:o,defaultPartitionBy:s,defaultScopeLabel:c}=e,l=new Set([...a,...s??[]]),u=Jv(t),d=Yv(t,n,l),f=Xv(n,l).filter(e=>!u.has(e)),p=[...d];for(let e of f)p.includes(e)||p.push(e);let m=[];for(let e of p){let t=n[e],a=Qv(t),l=$v(c),u=ey(c),d=[];d.push({label:`In `+l,payload:{selector:r,operation:`replace`,rule:{kind:`sameFieldValue`,field:e},partitionBy:s,origin:{view:i,keyTuple:o}}}),s?.length&&d.push({label:u.charAt(0).toUpperCase()+u.slice(1),payload:{selector:r,operation:`replace`,rule:{kind:`sameFieldValue`,field:e},origin:{view:i,keyTuple:o}}}),m.push({fieldName:e,valueLabel:a,operations:d})}return m}function Jv(e){let t=e.getEncoding(),n=new Set,r=e=>{if(!e||typeof e!=`object`||Array.isArray(e))return;let t=e;if(typeof t.field==`string`&&n.add(t.field),typeof t.chrom==`string`&&n.add(t.chrom),typeof t.pos==`string`&&n.add(t.pos),`condition`in t){let{condition:e}=t;if(Array.isArray(e))for(let t of e)r(t);else r(e)}};for(let e of Object.values(t))r(e);return n}function Yv(e,t,n){let r=e.getEncoding(),i=[],a=new Set,o=e=>{if(!e||typeof e!=`object`||Array.isArray(e))return;let r=e;if(typeof r.field==`string`&&(r.type===`nominal`||r.type===`ordinal`)&&!a.has(r.field)&&Zv(r.field,t,n)&&(a.add(r.field),i.push(r.field)),`condition`in r){let{condition:e}=r;if(Array.isArray(e))for(let t of e)o(t);else o(e)}};for(let e of Object.values(r))o(e);return i}function Xv(e,t){return Object.keys(e).filter(n=>Zv(n,e,t))}function Zv(e,t,n){if(n.has(e)||e.startsWith(`_`))return!1;let r=t[e];return typeof r==`boolean`||typeof r==`string`&&r.trim().length>0}function Qv(e){let t=String(e);return t.length>20?t.slice(0,17)+`...`:t}function $v(e){return e.startsWith(`this `)?`current `+e.slice(5):e}function ey(e){return e===`this sample`?`across all samples`:e===`this patient`?`across all patients`:e===`this scope`?`across all scopes`:`across all`}var ty=hs({name:`paramProvenance`,initialState:{entries:{}},reducers:{paramChange:(e,t)=>{let n=Bt(t.payload.selector);e.entries[n]=t.payload},expandPointSelection:(e,t)=>{let n=t.payload,r=Bt(n.selector),i;if(`rule`in n&&n.rule)i={rule:n.rule};else if(`predicate`in n&&n.predicate)i={predicate:n.predicate};else throw Error(`expandPointSelection requires either 'rule' or 'predicate'.`);e.entries[r]={selector:n.selector,value:{type:`pointExpand`,operation:n.operation,partitionBy:n.partitionBy,origin:n.origin,...i}}}}});function ny(e){if(ty.actions.expandPointSelection.match(e)||!ty.actions.paramChange.match(e))return null;let t=e.payload,n=t?.selector;return!n||!Array.isArray(n.scope)||!n.param||t?.value?.type===`pointExpand`?null:Bt(n)}function ry(e,t){return{label:`Select related items`,submenu:()=>iy(e,t)}}function iy(e,t){let n=qv(e);if(n.length===0)return[{label:`No suitable fields available.`}];let r=[{type:`header`,label:`Match values from clicked item`},zd];for(let e of n){let n=ay(e.fieldName,e.valueLabel);if(e.operations.length===1){let i=e.operations[0];r.push({label:n,callback:()=>t(ty.actions.expandPointSelection(i.payload))})}else r.push({label:n,submenu:()=>{let r=[{type:`header`,label:n},zd];for(let n of e.operations)r.push({label:n.label,callback:()=>t(ty.actions.expandPointSelection(n.payload))});return r}})}return r}function ay(e,t){return j`<em>${e}</em>
        <span class="operator">=</span>
        <strong>${t}</strong>`}var oy=60,sy=`all`,cy=1e-6,ly=class{#e;#t;#n;#r;constructor(e={}){this.#e=e.sampleYAxis,this.#t=e.getActiveAxisCandidate??(()=>void 0),this.#n=e.getPeekState??(()=>0),this.#r=e.getOverviewSampleHeight}getLeftReserve(e){return this.#i(`left`,e)}getRightReserve(e){return this.#i(`right`,e)}getHorizontalReserve(e){return new Et(0,this.getRightReserve(e),0,this.getLeftReserve(e))}getPlotCoords(e,t){let n=this.getLeftReserve(t),r=this.getRightReserve(t);return!n&&!r?e:e.modify({x:()=>e.x+n,width:()=>e.width-n-r})}arrangeVerticalAxes(e,t,n,r={}){if(!this.#o(n)||this.#n()!==0)return;let i=Kt(r),a=i?{...r,clip:Gt(i.rect,!1,!0)}:r;for(let r of[`left`,`right`]){let i=this.#a(r);if(i)for(let o of this.#s(n)){let n=t.modify({y:()=>t.y+o.locSize.location,height:o.locSize.size});i.arrange(e,ie(n,r,i),a)}}}#i(e,t){if(!this.#o(t))return 0;let n=this.#a(e);return!n||n.axisProps.placement===`inside`?0:n.getPerpendicularSize()+(n.axisProps.offset??0)}#a(e){return this.#t(e)?.axisView}#o(e){if(this.#e===null)return!1;let t=this.#e?.minSampleHeight??oy,n=e?.samples[0];return n!==void 0&&(this.#r?.()??n.locSize.size)>=t}#s(e){let t=e.samples;switch(this.#e?.mode??sy){case`all`:return t;case`top`:return t.slice(0,1);case`middle`:{let e=t[0],n=t.at(-1);return[Dg((e.locSize.location+n.locSize.location+n.locSize.size)/2,t,cy)]}case`bottom`:return t.slice(-1);default:throw Error(`Invalid sampleYAxis mode: ${this.#e?.mode}`)}}},uy=`VALUE_AT_LOCUS`,dy=class extends Qt{disposed=!1;runCohortOperation=e=>e();onMetadataViewsChanged;childCoords;sidebarCoords;locationManager;#e=0;#t;#n=[];#r;#i;#a;#o;#s;#c=-1;#l=-1;#u=!1;#d=new Ip(`Subtree data readiness was aborted.`);#f;#p;#m=[];#h;#g;#_=[];#v;#y=0;#b=-1;#x=!1;#S={};constructor(e,t,n,r,i,a,o,s=void 0){let c=j_(e);super(e,t,n,r,i),this.provenance=a,this.plotBookmarkContext=s;for(let e of c.warnings)console.warn(e);this.spec=c.spec,this.#u=e.stickySummaries??!0;try{this.#M(),this.#w(),this.#A(),this.#C(),this.#N(o),this.#P(),this.#p=this.paramRuntime.allocateSetter(`visibleSamples`,[]),this.#h=this.paramRuntime.allocateSetter(`visibleSampleMetadata`,my(this.sampleHierarchy,[])),this.getSamples=()=>ul(this.sampleHierarchy),this.spec.samples.identity&&this.#R()}catch(e){throw this.disposed=!0,super.dispose(),e}}#C(){let e=tl;this.compositeAttributeInfoSource.addAttributeInfoSource(uy,e=>s_(this,e));let t=e=>this.compositeAttributeInfoSource.getAttributeInfo(e);this.registerDisposer(this.provenance.addActionInfoSource(e=>Jl(e,t))),this.actions=e.actions}#w(){this._addBroadcastHandler(`subtreeDataReady`,e=>{if(!e.payload||!(`subtreeRoot`in e.payload))return;let t=e.payload.subtreeRoot;this.#t?.view&&(this.#T(t),(t===this.#t.view||this.#t.view.getDataAncestors().includes(t))&&this.#L())}),this._addBroadcastHandler(`layout`,()=>{this.locationManager.resetLocations()})}#T(e){this.#d.resolveMatching(e)}#E(e,t,n){if(n)return T(this.context,e,n,t);let r=e.getDataAncestors();return this.#d.wait(t=>t===e||r.includes(t),t)}#D(e){return Xg(this,e.view)}#O(e){let t=e.getLayoutAncestors(),n=t.find(e=>e.visibilityIsExpression&&!e.isVisibleInSpec());if(n)throw Error(`Cannot reveal "${e.name}" because "${n.name}" is hidden by its visibility expression.`);for(let e of t){if(e.visibilityIsExpression)continue;let t=B_(e);t&&this.provenance.store.dispatch(N_.actions.setVisibility({key:t,visibility:!0}))}}#k(e){let t,n=`domainAtActionTime`in e?e.domainAtActionTime:void 0;if(n)t=n;else if(`interval`in e)t=Fg(this,e.interval);else if(`locus`in e)t=[e.locus,e.locus];else throw Error(`Unsupported view attribute specifier.`);if(typeof t[0]==`string`||typeof t[1]==`string`||typeof t[0]==`boolean`||typeof t[1]==`boolean`)throw Error(`Cannot zoom x scale using a non-numeric or non-locus domain.`);return t}async awaitViewAttributeProcessed(e,t={}){let n=this.#D(e);await this.#E(n,t.signal,v(n,[`x`]))}awaitMetadataReady(e){return this.metadataView?.awaitMetadataReady(e)??Promise.resolve()}async ensureViewAttributeAvailability(e,t={}){let n=this.#D(e),r=n.getScaleResolution(`x`);if(!r)throw Error(`No x scale resolution found for view: ${n.name}`);let{type:i}=r.getScale();if(ze(i)&&!Ke(i)){let t=this.#k(e);await r.zoomTo(t)}this.#O(n),await Promise.resolve(),await this.#E(n,t.signal,v(n,[`x`]))}#A(){let e=this.context;this.addInteractionListener(`mousemove`,e=>{this.#l=e.point.y-this.childCoords.y}),this.addInteractionListener(`mouseleave`,()=>{this.#l=-1}),this.addInteractionListener(`wheel`,e=>{let t=e.wheelEvent;this.locationManager.isCloseup()&&!t.ctrlKey&&(this.#j(b(t,this.childCoords.height)),e.setWheelDeltas(Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:0,0))},!0),this.registerDisposer(e.addKeyboardListener(`keydown`,e=>{e.code==`KeyE`&&!e.repeat&&this.#K()})),this.registerDisposer(e.addKeyboardListener(`keyup`,e=>{e.code==`KeyE`&&this.#q(!1)}))}#j(e){Ce(this.context.animator),this.locationManager.setScrollOffset(this.locationManager.getScrollOffset()+e),this.#t.scrollbars.vertical?.setViewportOffset(this.locationManager.getScrollOffset(),{notify:!1,syncSmoother:!0}),this.context.animator.requestRender()}#M(){this.compositeAttributeInfoSource=new mg,this.childCoords=xt.ZERO,this.sidebarCoords=xt.ZERO,this.locationManager=new Sg({getSampleHierarchy:()=>this.sampleHierarchy,getHeight:()=>this.#e||this.childCoords.height,getSummaryHeight:()=>this.#t?.summaryViews.getSize().height.px,onLocationUpdate:({sampleHeight:e})=>{this.#f?.(e),this.#H()},viewContext:this.context,isStickySummaries:()=>this.#u,sampleLayout:this.spec.sampleLayout}),this.registerDisposer(()=>this.locationManager.dispose())}#N(e){this.intentExecutor=e;let t=e=>{let t=this.compositeAttributeInfoSource.getAttributeInfo.bind(this.compositeAttributeInfoSource);return dl(e,this.sampleHierarchy,t)};e.addActionAugmenter(t),this.registerDisposer(()=>e.removeActionAugmenter(t))}#P(){this.registerDisposer(Op(this.provenance.store,()=>this.sampleHierarchy.rootGroup,kp(()=>{this.disposed||(this.locationManager.reset(),this.#a?.set(this.#ee()),this.invalidateSizeCache(),this.sampleGroupView?.updateGroups(),this.#B(),this.#V(),this.context.requestLayoutReflow())}))),this.registerDisposer(Op(this.provenance.store,()=>this.sampleHierarchy.sampleMetadata,kp(()=>{this.disposed||this.#V()})))}async initializeChildren(){let e=structuredClone(this.spec.spec);e.params??=[],e.params.push({name:`height`,value:0});let t=await this.context.createOrImportView({configurableVisibility:!1,resolve:{axis:{x:`shared`},scale:{x:`shared`}},spacing:0,vconcat:[]},this,this,`sampleSummaries`);this.#n.push(t),t.setLegendFilter(e=>ae(e));let n=await this.context.createOrImportView(e,this,this,`sample-facets`,void 0,{inheritEncoding:!0});this.#n.push(n),this.#t=new fy(n,this,0,t,this.spec.view),this.#n.length=0,this.#f=e=>{this.#t.view.paramRuntime.setValue(`height`,e)},this.#B(),this.#o=await this.context.createOrImportView({name:`sample-sidebar`,title:`Sidebar`,configurableVisibility:!0,params:[{name:`_sampleRowIds`,value:[]},{name:`_sampleRowCuts`,value:[]},{name:`_sampleRowGap`,value:0},{name:`_sampleRowPadding`,value:0},{name:`_sampleRowStep`,value:0},{name:`_sampleRowSummaryHeight`,value:0},{name:`_sampleRowAnchor`,value:1}],scales:{y:{type:`band`,domain:{expr:`_sampleRowIds`},gapPositions:{expr:`_sampleRowCuts`},gapWidth:{expr:`_sampleRowGap`},paddingInner:{expr:`_sampleRowPadding`},paddingOuter:{expr:`_sampleRowPadding / 2`},reverse:!0}},resolve:{scale:{default:`independent`,y:`shared`},axis:{default:`independent`}},encoding:{y:null},hconcat:[],spacing:8,padding:{right:8}},this,this,`sample-sidebar`),At(this.#o,{skipSubtree:!0}),this.sampleGroupView=new og(this,this.#o),this.#o.appendChild(this.sampleGroupView),this.sampleLabelView=new v_(this,this.#o),this.#o.appendChild(this.sampleLabelView),this.metadataView=new Rp(this,this.#o),this.#o.appendChild(this.metadataView);let r=e=>{(e.type!==`mousedown`||e.mouseEvent.button===0)&&e.stopPropagation()};this.#o.addInteractionListener(`wheel`,r,!0),this.#o.addInteractionListener(`mousedown`,r,!0),this.#o.addInteractionListener(`touchgesture`,r,!0),this.#t.scrollbars.vertical=new we(this.#t,`vertical`,{onViewportOffsetChange:e=>{this.locationManager.setScrollOffset(e),this.context.animator.requestRender()}}),this.#g=e=>{this.#t.scrollbars.vertical.paramRuntime.setValue(`scrollbarOpacity`,e)},await this.#ne(),await this.sampleGroupView.initializeChildren(),await this.metadataView.initializeChildren(),this.#t.view.addInteractionListener(`contextmenu`,this.#Z.bind(this))}syncGuideViews(){return this.#t.syncGuideViews()}getOverhang(){let e=this.#F().px??0,t=this.locationManager.getLocations(),n=this.#t.sampleChromeLayout.getHorizontalReserve(t).add(new Et(0,0,0,e)),r=this.#I();return n.add(r.sampleOverhang.getHorizontal()).add(r.sharedVerticalOverhang)}prepareLayoutSize(e,t){let n=this.locationManager.getLocations(),r=this.#t.sampleChromeLayout,i=r.getLeftReserve(n),a=r.getRightReserve(n);this.#e=t;let o=this.locationManager.getLocations(),s=i!==r.getLeftReserve(o)||a!==r.getRightReserve(o),c=this.#t.prepareLegendLayoutSize(e,t);return s||c}#F(){return this.#o.isConfiguredVisible()?this.#o.getSize().addPadding(this.#o.getPadding()).width:{px:0}}#I(){let e=this.#t.getOverhangWithoutYAxes(),t=this.#o.isConfiguredVisible()?this.#o.getOverhang().getVertical():Et.zero();return{sampleOverhang:e,sidebarVerticalOverhang:t,sharedVerticalOverhang:e.getVertical().union(t)}}getSize(){return this._cache(`size/size2`,()=>{let e=super.getSize(),t=(e=>e.getSize().addPadding(e.getOverhang()).addPadding(e.getPadding()))(this.#t.view).width;return new Tt(t,e.height)})}*[Symbol.iterator](){this.#o&&(yield this.#o),this.#t?yield*this.#t.getChildren():yield*this.#n}#L(){if(this.spec.samples.identity||this.getSamples())return;let e=new Set,t=!1;if(Ot(this.#t.view,n=>{if(!(n instanceof w)||!n.mark.encoding.sample||(t=!0,!n.isVisible()||!n.isDataInitialized()||n.isDomainInert()))return;let r=n.getDataAccessor(`sample`);if(r)for(let t of n.getDataReadout().getDomain(`nominal`,r))e.add(t)}),!t)throw Error(`No explicit sample data nor sample channels found!`);let n=Array.from(e,(e,t)=>({id:e,displayName:e,indexNumber:t}));this.provenance.store.dispatch(this.actions.setSamples({samples:n})),pg(this.provenance.store,Jc)}#R(){let e=this.spec.samples.identity,t=typeof e==`object`&&`data`in e?l(e.data,this):new eg(e===`metadata`?{}:e,this);this.#r=t,this.registerDisposer(()=>t.dispose())}prepareData(){if(this.#r)return this.ensureSampleIdentity()}async ensureSampleIdentity(){this.#r&&!this.sampleHierarchy.sampleData&&await(this.#i??=this.#z())}async#z(){let e=this.spec.samples.identity,t=typeof e==`object`&&`data`in e,n=t?e.idField??`sample`:`id`,r=t?e.displayNameField:`displayName`,i=await f(this.#r);if(this.disposed)throw new DOMException(`The sample view was disposed.`,`AbortError`);let a=i.map((e,t)=>{let i=String(e[n]);return{id:i,displayName:String((r?e[r]:void 0)??i),indexNumber:t}});this.provenance.store.dispatch(this.actions.setSamples({samples:a})),pg(this.provenance.store,Jc)}get sampleHierarchy(){return this.provenance.getPresentState()[Jc]}get leafSamples(){return ol(this.sampleHierarchy).map(e=>e.at(-1)).map(e=>e.samples).flat()}#B(){let e=this.sampleHierarchy.sampleData;if(!this.#p||!e)return;let t=new Set(this.leafSamples),n=e.ids.filter(e=>t.has(e));py(n,this.#m)||(this.#m=n,this.#p(n))}#V(){this.#h&&this.#h(my(this.sampleHierarchy,this.leafSamples))}getSampleAt(e){let t=Eg(e,this.locationManager.getLocations().samples);if(t)return this.sampleHierarchy.sampleData.entities[t.key]}#H(){if(!this.#s)return;let e=this.locationManager.getBandLayout();if(!e||e.revision===this.#c)return;this.#c=e.revision;let t=this.#e||this.childCoords.height,n=e.step>0?2*e.inset/e.step:0,r=this.#o.paramRuntime;if(r.runInTransaction(()=>{r.setValue(`_sampleRowIds`,e.sampleIds),r.setValue(`_sampleRowCuts`,e.cuts),r.setValue(`_sampleRowGap`,e.gap),r.setValue(`_sampleRowPadding`,n),r.setValue(`_sampleRowStep`,e.step),r.setValue(`_sampleRowSummaryHeight`,e.summaryHeight),r.setValue(`_sampleRowAnchor`,1-e.origin/t)}),r.flushNow({afterTransaction:!0}),e.step>0){let n=this.#s.getScale(),r=me(e.cutRanks,-e.origin,e.step,e.gap),i=me(e.cutRanks,t-e.origin,e.step,e.gap);n.viewport({interval:[r.value,i.value],gapRanks:[r.rank,i.rank]})}}#U(e,t){let n=this.locationManager.getPlacementSource(),r=n.getSnapshot().topology.revision;if(this.#v===e&&this.#y===t&&this.#b===r)return this.#_;let i=1/t;return this.#_=e.map(e=>({sampleFacetRenderingOptions:{locSize:e.locSize,pixelToUnit:i},placement:{source:n,index:this.locationManager.getPlacementIndex(e.key),topologyRevision:r},facetId:[e.key]})),this.#v=e,this.#y=t,this.#b=r,this.#_}#W(e,t,n={}){let r=this.#t,i=n,a=()=>{O(r.legends,r.axes,t,e,i,(e,t,n)=>n(),0),r.arrangeTitle(e,t,i)},o=r.groupBackground||Object.values(r.axes).length?this.locationManager.getGroupBackgroundRects(this.childCoords):[];for(let{coords:t,clipRect:i}of o){r.groupBackground?.arrange(e,t,n);for(let a of Object.values(r.gridLines))a.arrange(e,t,{...n,clipRect:i})}let s=this.locationManager.clipBySummary(t),c=Gt(s,!0,!0),l=this.locationManager.getLocations();if(!l){a();return}let u=this.#U(l.samples,t.height);u.length||(r.view.visit(e=>{e.facetCoords.clear()}),r.background?.facetCoords.clear(),r.backgroundStroke?.facetCoords.clear()),Sr(`sampleArrangementRows`,u.length);let d={...n};delete d.facetId,delete d.firstFacet,delete d.sampleFacetRenderingOptions,delete d.clipRect,delete d.clip;let f=Object.keys(d).length>0;e.beginSampleFacetBatch();try{for(let[n,i]of u.entries())i.firstFacet=n===0,f&&Object.assign(i,d),i.clip=c,r.background?.arrange(e,t,i),r.view.arrange(e,t,i),r.backgroundStroke?.arrange(e,t,i)}finally{e.endSampleFacetBatch()}for(let{coords:t}of o)r.groupBackgroundStroke?.arrange(e,t,n);for(let[n,i]of Object.entries(r.axes))n!==`left`&&n!==`right`&&i.arrange(e,ie(t,n,i));r.sampleChromeLayout.arrangeVerticalAxes(e,t,l,{...n,clip:c});let p=r.summaryViews,m=p.getOverhang().getHorizontal();n={...n,clip:Gt(t.expand(m),!0,!0)};let h=p.getSize().height.px;for(let[r,i]of l.summaries.entries()){let a=t.modify({y:()=>{let e=i.locSize.location,n=t.y+e;return this.#u?n+at(-e,0,i.locSize.size-h):n},height:h}).expand(m);p.arrange(e,a,{...n,facetId:[r],firstFacet:r==0})}a(),r.selectionRect?.view.arrange(e,t,n)}arrange(e,t,n={}){if(!this.isConfiguredVisible())return;super.arrange(e,t,n),this.layoutParent||(t=t.shrink(this.getPadding()));let r=this.#I();t=t.shrink(r.sampleOverhang.getHorizontal().add(r.sharedVerticalOverhang)),e.pushView(this,t);let i=Dt([this.#F(),{grow:1}],t.width),a=e=>t.modify({x:e.location+t.x,width:e.size});this.sidebarCoords=a(i[0]);let o=a(i[1]);this.childCoords=o;let s=this.locationManager.getLocations();this.childCoords=this.#t.sampleChromeLayout.getPlotCoords(o,s),this.#s=this.#o.getScaleResolution(`y`),this.#H(),this.#o.arrange(e,this.sidebarCoords.expand(r.sidebarVerticalOverhang),n),this.#W(e,this.childCoords,n);let c=this.#t.scrollbars.vertical;c&&c.arrange(e,t,n),e.popView(this)}onBeforeRender(){this.locationManager.getPlacementSource();let e=this.#t?.scrollbars.vertical;if(!e||!this.childCoords.isDefined())return;let t=this.#u?this.#t.summaryViews.getSize().height.px:0,{viewportCoords:n,contentCoords:r,effectiveScrollOffset:i}=this.locationManager.getScrollbarLayout(this.childCoords,t);e.updateScrollbar(n,r),e.setViewportOffset(i,{notify:!1,syncSmoother:!0}),this.#g(this.locationManager.getPeekState())}usesSampleFacetRendering(){return!0}makePeekMenuItem(e=this.#l,t=this.#G(e)?.id){return{...this.locationManager.isCloseup()?{label:`Close closeup`,callback:()=>this.#q(!1),icon:an}:{label:`Open closeup`,callback:()=>this.#K(e,t),icon:Un},shortcut:`E`}}findSampleForMouseEvent(e){return this.getSampleAt(e.point.y-this.childCoords.y)}#G(e){if(!Number.isFinite(e)||e<0||e>this.childCoords.height)return;let t=this.locationManager.getLocations().samples,n=Dg(e,t);return n?this.sampleHierarchy.sampleData.entities[n.key]:void 0}#K(e=this.#l,t=this.#G(e)?.id){this.#q(void 0,e,t)}#q(e,t,n){this.#S={};let r=this.#J();Promise.resolve(this.locationManager.togglePeek(e,t,n)).finally(r)}#J(){if(!this.#t)return()=>void 0;let e=Object.values(this.#t.legends).flatMap(e=>Array.from(e,e=>e.suspendLayoutDataUpdates()));return()=>{for(let t of e)t()}}#Y(){let e=this.#t.view.getLayoutAncestors();for(let t of e)for(let[e,n]of t.paramRuntime.paramConfigs){if(!(`select`in n))continue;let r=ft(n.select);if(!Re(r)||!r.encodings?.includes(`x`))continue;let i=t.paramRuntime.getValue(e);if(i&&We(i))return{selection:i,view:t,paramName:e,bookmarkable:n.persist!==!1}}}#X(e,t){let n=this.childCoords.normalizePoint(t.point.x,t.point.y),r={};for(let t of[`x`,`y`]){let i=e.getScaleResolution(t)?.getScale();if(!i||!(`invert`in i))continue;let a=t===`x`?n.x:n.y;r[t]=St(i,a,t===`x`?this.childCoords.width:this.childCoords.height)}return r}#Z(e){let t=e.uiEvent,n=this.getLayoutAncestors().at(-1),r=this.childCoords.normalizePoint(e.point.x,e.point.y).x,i=this.findSampleForMouseEvent(e),a=this.#t.view,o=a.getScaleResolution(`x`),s=o.invertToComplex(r),c=this.#Y(),{selectionInterval:l,selectionIntervalComplex:u,selectionIntervalLabel:d}=Bv(c,c?this.#X(c.view,e):void 0),f;if(c&&c.bookmarkable)try{let e=zt(c.view,c.paramName);jt(this,e),f={type:`selection`,selector:e}}catch{f=void 0}let p=Ev(a,n,!!l),m=l?[]:Ov(a,n),h=[this.makePeekMenuItem(e.point.y-this.childCoords.y,i?.id),zd,{label:d?`Interval: ${d}`:zv(a,o,s),type:`header`},zd],g=Kv(this,this.context.getCurrentHover()),_;g.status===`disabled`&&g.reason===`multiplePointSelectionParams`?this.#x||=(console.warn(`Selection expansion is disabled because multiple multi-point selection parameters are configured in the same UnitView.`),!0):g.status===`available`&&(_=g.context);let v=uy,y={sample:i,sampleHierarchy:this.sampleHierarchy,attributeInfoSource:this.compositeAttributeInfoSource,attributeType:v,sampleView:this},b=``,x=!1,S=e=>e.getTitleText()??e.spec.name??e.explicitName??e.name??`View`;for(let[e,t]of p.entries()){let n=S(t.view);if(n!=b&&(e>0&&h.push({type:`divider`}),h.push({label:n,type:`header`}),b=n),l){h.push({label:t.field,submenu:Vv({fieldInfo:t,aggregationFieldInfos:p.filter(e=>e.view===t.view),selectionIntervalComplex:u,selectionIntervalSource:f,...y})});continue}h.push({label:t.field,submenu:Hv({fieldInfo:t,complexX:s,...y})});let r=p[e+1];_&&!x&&t.view===_.hoveredView&&(!r||r.view!==t.view)&&(h.push(ry(_,e=>this.runCohortOperation(()=>this.intentExecutor.dispatch(e)))),x=!0)}_&&!x&&(h.at(-1)?.type!==`divider`&&h.push(zd),h.push({label:S(_.hoveredView),type:`header`}),h.push(ry(_,e=>this.runCohortOperation(()=>this.intentExecutor.dispatch(e)))));for(let e of m)h.at(-1)?.type!==`divider`&&h.push(zd),h.push({label:S(e),type:`header`}),h.push({label:j`Actions unavailable.<br />
                    Add a unique explicit "name" to this view.`});Ud({items:h},t)}getKeyboardZoomAnchorX(e){if(this.childCoords.containsPoint(e.x,e.y))return this.childCoords.normalizePoint(e.x,e.y).x}#Q(){let e=this.childCoords.y,t=this.childCoords.y2;for(let n of Object.values(this.#t.axes)){let r=n.coords;r&&(n.axisProps.orient===`top`||n.axisProps.orient===`bottom`)&&(e=Math.min(e,r.y),t=Math.max(t,r.y2))}return this.childCoords.modify({y:e,height:t-e})}propagateInteraction(e){a(this,e,()=>{for(let t of Object.values(this.#t.legends))if(t.isActive()&&t.coords.containsPoint(e.point.x,e.point.y)){t.propagateInteraction(e);return}let t=this.#Q(),n=this.#t.view.isConfiguredVisible(),r=n&&this.childCoords.containsPoint(e.point.x,e.point.y),i=n&&t.containsPoint(e.point.x,e.point.y),a=this.sidebarCoords.containsPoint(e.point.x,e.point.y);if(`activeEvent`in e.uiEvent&&i&&this.#t.view.getScaleResolution(`x`)?.isZoomable()&&(e.uiEvent.panAvailable=!0),e.type===`wheelclaimprobe`){let t=e.wheelEvent,n=this.#t.view.getScaleResolution(`x`),o=i&&n?.isZoomable(),s=Math.abs(t.deltaY)>=Math.abs(t.deltaX);if(e.wheelIntent===`scroll`&&r&&(this.#t.view.propagateInteraction(e),e.wheelClaimed))return;if(e.wheelIntent!==`chart`&&!t.ctrlKey&&this.locationManager.isCloseup()&&(i||a)&&(s||!o)){let n=b(t,this.childCoords.height);n!==0&&e.wheelIntent==="default"?e.claimWheel(this,{smooth:!1}):this.locationManager.canScroll(n)&&e.claimWheel(this,{scroll:()=>this.#j(n)});return}if(e.wheelIntent===`scroll`)return;if(r&&(this.#t.view.propagateInteraction(e),e.wheelClaimed)){e.claimWheel(this.#S,{smooth:e.wheelSmooth});return}o&&e.claimWheel(this.#S)}else{for(let t of Object.values(this.#t.scrollbars))if(Se(e,()=>t.coords.containsPoint(e.point.x,e.point.y),()=>t.propagateInteraction(e)),e.stopped)return;r?Se(e,()=>!0,()=>this.#t.view.propagateInteraction(e),()=>D(e,t,e=>this.#$(t,this.#t.view,e),this.context.getCurrentHover(),this.context.animator)):i&&D(e,t,e=>this.#$(t,this.#t.view,e),this.context.getCurrentHover(),this.context.animator),!e.stopped&&Se(e,()=>a,()=>this.#o.propagateInteraction(e))}})}#$(e,t,n){let r=this.#t.view.getScaleResolution(`x`);if(!r||!r.isZoomable())return!1;let i=e.normalizePoint(n.x,n.y),a=e.normalizePoint(n.x+n.xDelta,n.y+n.yDelta);return r.zoom(2**n.zDelta,i.x,a.x-i.x,e.width)&&this.context.animator.requestRender(),!0}#ee(){return sl(this.sampleHierarchy).map((e,t)=>({key:[t],members:e.at(-1).samples.map(e=>[e])}))}#te(){return this.#a??=this.paramRuntime.signal(`sample group membership`,this.#ee())}async#ne(){let e=[];for(let t of this.#t.view.getDescendants()){let n=t.spec;if(Ng(n))for(let r of n.aggregateSamples){r.transform=[{type:`mergeFacets`},...r.transform??[]],r.encoding={...r.encoding??{},sample:null};let n=await this.context.createOrImportView(r,this.#t.summaryViews,t,`summaryView`,void 0,{axisLabelClipPolicy:{y:`anchor`},inheritEncoding:!0,facetMerge:{groupby:t.getFacetFields(),membership:()=>this.#te()}});n.getFacetFields=e=>void 0,e.push(n)}}this.#t.summaryViews.setChildren(e)}getDefaultResolution(e,t){if(t==`axis`)return`independent`;switch(e){case`x`:return`shared`;default:return`independent`}}getParentGridChromePolicy(){return{axes:!1,background:!1}}dispatchAttributeAction(e){if(this.disposed)throw Error(`SampleView has been disposed.`);this.runCohortOperation(()=>this.intentExecutor.dispatch(e))}dispose(){this.disposed||(this.disposed=!0,super.dispose())}},fy=class extends he{constructor(e,t,n,r,i){super(e,t,n),this.groupBackground=void 0,this.groupBackgroundStroke=void 0,this.sampleChromeLayout=new ly({sampleYAxis:t.spec.sampleYAxis,getActiveAxisCandidate:e=>this.getActiveAxisCandidate(e),getPeekState:()=>t.locationManager.getPeekState(),getOverviewSampleHeight:()=>t.locationManager.getOverviewSampleHeight()});let a=ee(i);a&&(this.groupBackground=new w(a,t.context,t,e,`sample-group-background-`+n,{chrome:!0}));let o=xe(i);o&&(this.groupBackgroundStroke=new w(o,t.context,t,e,`sample-group-background-stroke-`+n,{chrome:!0})),this.summaryViews=r}allowDuplicateAxes(){return!0}async syncGuideViews(){let e=de(this.summaryViews),t=new Set(e);if(await super.syncGuideViews({legendOwners:[...de(this.view),...e],legendFilter:(e,n)=>!t.has(n)||!ae(e)}),this.legends.left)throw Error(`SampleView child legends do not support left orientation because the sidebar owns the left side.`)}getAxisLabelClipPolicy(e,t){return e===`y`?`anchor`:super.getAxisLabelClipPolicy(e,t)}getOverhangWithoutYAxes(){let e=e=>x(this.axes[e]),t=new Et(0,e(`right`),0,e(`left`));return this.getOverhang().subtract(t)}*getChildren(){this.groupBackground&&(yield this.groupBackground),this.groupBackgroundStroke&&(yield this.groupBackgroundStroke),yield this.summaryViews,yield*super.getChildren()}};function py(e,t){return e.length==t.length&&e.every((e,n)=>e==t[n])}function my(e,t,n=``,r=new Map){let i=e.sampleMetadata.attributeNames,a=e.sampleMetadata.entities,o=e=>i.some(t=>t.startsWith(e+`/`)),s=e=>{if(r.has(e))return r.get(e);let n=[];for(let r of t){let t=a[r]?.[e];t!=null&&t!==``&&n.push(t)}return r.set(e,n),n};return new Proxy({},{get(a,c){if(typeof c!=`string`)return;let l=n?n+`/`+c:c;return i.includes(l)?s(l):o(l)?my(e,t,l,r):hy}})}var hy=new Proxy([],{get(e,t,n){return t in e||typeof t!=`string`?Reflect.get(e,t,n):hy}}),gy=(e,t)=>t.some(t=>e instanceof t),_y,vy;function yy(){return _y||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function by(){return vy||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var xy=new WeakMap,Sy=new WeakMap,Cy=new WeakMap,wy=new WeakMap,Ty=new WeakMap;function Ey(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(My(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return t.then(t=>{t instanceof IDBCursor&&xy.set(t,e)}).catch(()=>{}),Ty.set(t,e),t}function Dy(e){if(Sy.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});Sy.set(e,t)}var Oy={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return Sy.get(e);if(t===`objectStoreNames`)return e.objectStoreNames||Cy.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return My(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function ky(e){Oy=e(Oy)}function Ay(e){return e===IDBDatabase.prototype.transaction&&!(`objectStoreNames`in IDBTransaction.prototype)?function(t,...n){let r=e.call(Ny(this),t,...n);return Cy.set(r,t.sort?t.sort():[t]),My(r)}:by().includes(e)?function(...t){return e.apply(Ny(this),t),My(xy.get(this))}:function(...t){return My(e.apply(Ny(this),t))}}function jy(e){return typeof e==`function`?Ay(e):(e instanceof IDBTransaction&&Dy(e),gy(e,yy())?new Proxy(e,Oy):e)}function My(e){if(e instanceof IDBRequest)return Ey(e);if(wy.has(e))return wy.get(e);let t=jy(e);return t!==e&&(wy.set(e,t),Ty.set(t,e)),t}var Ny=e=>Ty.get(e);function Py(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=My(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(My(o.result),e.oldVersion,e.newVersion,My(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var Fy=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],Iy=[`put`,`add`,`delete`,`clear`],Ly=new Map;function Ry(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(Ly.get(t))return Ly.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=Iy.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Fy.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return Ly.set(t,a),a}ky(e=>({...e,get:(t,n,r)=>Ry(t,n)||e.get(t,n,r),has:(t,n)=>!!Ry(t,n)||e.has(t,n)}));var zy=class{constructor(){this.baseUrl=void 0}isReadonly(){return!0}async put(e,t){this._checkReadonly()}async delete(e){this._checkReadonly()}async getNames(){return[]}async get(e){}_checkReadonly(){if(this.isReadonly())throw Error(`This bookmark`)}},By=`bookmarks`,Vy=class extends zy{constructor(e){super(),this.specId=e,this._db=void 0}async _getDB(){if(!this._db){let e=`GenomeSpy: ${this.specId}`;this._db=Py(e,1,{upgrade(e,t,n,r){e.createObjectStore(By,{keyPath:`name`})},blocked(){},blocking(){},terminated(){}})}return this._db}async close(){this._db&&(await this._db).close()}isReadonly(){return!1}async put(e,t){let n=(await this._getDB()).transaction(By,`readwrite`);try{t&&await n.store.delete(t),await n.store.put(e),await n.done}catch(e){throw n.abort(),e}}async delete(e){(await this._getDB()).delete(By,e)}async getNames(){return(await this._getDB()).getAllKeys(By)}async get(e){return(await this._getDB()).get(By,e)}},Hy=Te(class extends p{constructor(){super(...arguments),this.key=k}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(vi(e),this.key=t),n}}),Uy=(e,t)=>{let n=e._$disconnectableChildren;if(n===void 0)return!1;for(let e of n)e._$notifyDirectiveConnectionChanged?.(t,!1),Uy(e,t);return!0},Wy=e=>{let t,n;do{if((t=e._$parent)===void 0)break;n=t._$disconnectableChildren,n.delete(e),e=t}while(n?.size===0)},Gy=e=>{for(let t;t=e._$parent;e=t){let n=t._$disconnectableChildren;if(n===void 0)t._$disconnectableChildren=n=new Set;else if(n.has(e))break;n.add(e),Jy(t)}};function Ky(e){this._$disconnectableChildren===void 0?this._$parent=e:(Wy(this),this._$parent=e,Gy(this))}function qy(e,t=!1,n=0){let r=this._$committedValue,i=this._$disconnectableChildren;if(i!==void 0&&i.size!==0){if(t){if(Array.isArray(r))for(let e=n;e<r.length;e++)Uy(r[e],!1),Wy(r[e]);else r!=null&&(Uy(r,!1),Wy(r))}else Uy(this,e)}}var Jy=e=>{e.type==y.CHILD&&(e._$notifyConnectionChanged??=qy,e._$reparentDisconnectables??=Ky)},Yy=class extends p{constructor(){super(...arguments),this._$disconnectableChildren=void 0}_$initialize(e,t,n){super._$initialize(e,t,n),Gy(this),this.isConnected=e._$isConnected}_$notifyDirectiveConnectionChanged(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Uy(this,e),Wy(this))}setValue(e){if(pi(this.__part))this.__part._$setValue(e,this);else{if(this.__attributeIndex===void 0)throw Error(`Expected this.__attributeIndex to be a number`);let t=[...this.__part._$committedValue];t[this.__attributeIndex]=e,this.__part._$setValue(t,this,0)}}disconnected(){}reconnected(){}},Xy=()=>new Zy,Zy=class{},Qy=new WeakMap,$y=Te(class extends Yy{render(e){return k}update(e,[t]){let n=t!==this._ref;return n&&this._updateRefValue(void 0),(n||this._lastElementForRef!==this._element)&&(this._ref=t,this._context=e.options?.host,this._updateRefValue(this._element=e.element)),k}_updateRefValue(e){if(this._ref!==void 0){if(this.isConnected||(e=void 0),typeof this._ref==`function`){let t=this._context??globalThis,n=Qy.get(t);n===void 0&&(n=new WeakMap,Qy.set(t,n)),n.get(this._ref)!==void 0&&this._ref.call(this._context,void 0),n.set(this._ref,e),e!==void 0&&this._ref.call(this._context,e)}else this._ref.value=e}}get _lastElementForRef(){return typeof this._ref==`function`?Qy.get(this._context??globalThis)?.get(this._ref):this._ref?.value}disconnected(){this._lastElementForRef===this._element&&this._updateRefValue(void 0)}reconnected(){this._updateRefValue(this._element)}}),eb={},tb=Te(class extends p{constructor(){super(...arguments),this._previousValue=eb}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this._previousValue)&&this._previousValue.length===t.length&&t.every((e,t)=>e===this._previousValue[t]))return Ee}else if(this._previousValue===t)return Ee;return this._previousValue=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),nb=class{#e;#t=new Set;constructor(e){this.#e=e,this.#e.addController(this)}addUnsubscribeCallback(e){this.#t.add(e)}hostConnected(){}hostDisconnected(){this.#t.forEach(e=>e()),this.#t.clear()}hostUpdate(){}hostUpdated(){}},rb=class extends M{constructor(){super(),this.inputRef=Xy(),this.app=void 0,this._focused=!1,this._subscriptions=new nb(this),this.hierarchyRevision=0}_genomeResolution;get _inputField(){return this.inputRef.value}static get properties(){return{app:{type:Object},_focused:{state:!0},hierarchyRevision:{type:Number}}}connectedCallback(){super.connectedCallback(),this._initializeGenome();let e=e=>{e.target!==this._inputField&&this._inputField?.blur()};document.addEventListener(`click`,e),this._subscriptions.addUnsubscribeCallback(()=>document.removeEventListener(`click`,e))}createRenderRoot(){return this}shouldUpdate(){return this.isConnected}focusInput(){this._inputField?.focus()}_initializeGenome(){let e=ab(this.app.genomeSpy.viewRoot);if(!e)throw Error(`The search field requires a zoomable locus scale.`);this._genomeResolution=e;let t,n=()=>{clearTimeout(t),t=setTimeout(()=>this.requestUpdate(),60)};e.addEventListener(`domain`,n),this._subscriptions.addUnsubscribeCallback(()=>{e.removeEventListener(`domain`,n),clearTimeout(t)})}getDefaultValue(){let[e,t]=this._genomeResolution.getComplexDomain();return t.pos++,tn([e,t])}async search(e){let t=en(e,this._genomeResolution.getAssembly());if(t.kind===`invalid-coordinate`)throw Error(t.message);if(t.kind===`coordinate`){let[e,n]=t.interval;n.pos--,await this._genomeResolution.zoomTo([e,n])}else{let{matches:t}=this.app.datumSearch.findDatums(e,{limit:1,target:`zoomable`}),n=t[0]?.targets.find(e=>e.zoomable);if(n){let e=Kr(n.interval,null,1.2);if(n.kind===`locus`){let t=n.scale.getAssembly().contigs.reduce((e,t)=>e+t.size,0);e[0]=Math.max(0,e[0]),e[1]=Math.min(t,e[1])-1}await n.scale.zoomTo(e)}else this.app.genomeSpy.viewRoot.visit(t=>{t instanceof Rp&&t.handleVerboseCommand(e)})}this._inputField.value=this.getDefaultValue(),this.requestUpdate()}_onSearchHelpClicked(e){let t=e.target;t.tagName==`LI`&&this._doExampleSearch(t.innerText)}_onSearchFocused(e){let t=e.target;switch(e.type){case`focus`:this._focused=!0,t.select();break;case`blur`:this._focused=!1}}_onSearchKeyDown(e){let t=e.target;e.code==`Enter`?(e.preventDefault(),this.search(t.value).then(()=>{t.focus(),t.select()}).catch(e=>{console.log(e),alert(e)})):e.code==`Escape`?t.blur():e.stopPropagation()}_doExampleSearch(e){let t=this.hierarchyRevision;ib(e,this._inputField).then(()=>{this.isConnected&&t===this.hierarchyRevision&&(this._inputField.blur(),this.search(e))})}_getSearchHelp(){let e=[j`
                <p>Focus to a specific range. Examples:</p>
                <ul>
                    <li>chr8</li>
                    <li>chr8:21,445,873</li>
                    <li>chr8:21,445,873-24,623,697</li>
                    <li>chr4:166,014,727-chr15:23,731,397</li>
                </ul>
            `];for(let{title:t,fields:n}of this.app.datumSearch.listSearchableViews({exampleLimit:3}))for(let{field:r,examples:i}of n)e.push(j`
                    <p>Search <em>${t}</em> (${r}). Examples:</p>
                    <ul>
                        ${i.map(e=>j`<li>${e}</li>`)}
                    </ul>
                `);let t=this.app.getSampleView()?.metadataView;if(t){let n=t.getAttributeNames().map(e=>t.getAttributeInfo(e)).filter(e=>e.type==`nominal`||e.type==`ordinal`).sort(()=>.5-Math.random()).map(e=>[...e.scale?.domain()??[]].sort(()=>.5-Math.random())[0]).filter(e=>e!==void 0).slice(0,3);n.length&&e.push(j` <p>
                            Filter samples by categorical attributes. Examples:
                        </p>
                        <ul>
                            ${n.map(e=>j`<li>${e}</li>`)}
                        </ul>`)}return j`
            <div class="search-help" @click=${this._onSearchHelpClicked}>
                ${e}
            </div>
        `}updated(e){this._focused&&this._inputField.select()}render(){return j`
            <div class="search">
                <input
                    type="text"
                    class="search-input"
                    .value=${this.getDefaultValue()}
                    @mousedown=${e=>{this._focused||(this._inputField.focus(),e.preventDefault(),e.stopPropagation())}}
                    @keydown=${this._onSearchKeyDown.bind(this)}
                    @focus=${this._onSearchFocused}
                    @blur=${this._onSearchFocused}
                    ${$y(this.inputRef)}
                />
                ${tb([this.hierarchyRevision,...this.app.datumSearch.listSearchableViews({exampleLimit:0}).flatMap(({view:e,source:t})=>[e.id,t.dataRevision,t.readiness])],()=>this._getSearchHelp())}
            </div>
        `}};customElements.define(`genome-spy-search-field`,rb);function ib(e,t){return new Promise(n=>{let r=0,i=700/e.length+30;function a(){t.value=e.substring(0,r),r>=e.length?setTimeout(n,500):(r++,setTimeout(a,Math.random()*i*2))}a()})}function ab(e){let t;return e.visit(e=>{for(let n of[`x`,`y`]){let r=e.resolutions.scale[n];if(r&&r.type==`locus`&&r.isZoomable())return t=r,Ut}}),t}var ob={name:`@genome-spy/app`,description:`GenomeSpy-based visualization tool for analyzing multiple biological samples.`,author:{name:`Kari Lavikka`,email:`kari.lavikka@helsinki.fi`},contributors:[],license:`MIT`,homepage:`https://genomespy.app/`,version:`1.4.0`,main:`dist/index.js`,module:`dist/app.es.js`,type:`module`,types:`src/index.d.ts`,exports:{".":{types:`./src/index.d.ts`,development:`./src/index.js`,import:`./dist/app.es.js`,default:`./dist/index.js`},"./agentApi":{types:`./src/agentApi/index.d.ts`,development:`./src/agentApi/index.js`,import:`./dist/agentApi.es.js`,default:`./dist/agentApi.es.js`},"./agentShared":{types:`./src/agentShared/index.d.ts`,development:`./src/agentShared/index.js`,import:`./dist/agentShared.es.js`,default:`./dist/agentShared.es.js`},"./browser":{import:`./dist/index.es.js`,default:`./dist/index.js`},"./dialog":{types:`./src/dialog/index.d.ts`,development:`./src/dialog/index.js`,import:`./dist/dialog.es.js`,default:`./dist/dialog.es.js`},"./schema.json":`./dist/schema.json`,"./style.css":`./dist/style.css`},files:[`dist/`,`src/**/*.d.ts`],repository:{type:`git`,url:`git+https://github.com/genome-spy/genome-spy.git`,directory:`packages/app`},scripts:{dev:`node dev-server.mjs`,build:`rm -rf dist && mkdir -p dist && vite build && vite build --config vite.agent-subpaths.config.js && npm run build:schema && node scripts/verifyProductionBundle.mjs`,"build:schema":`mkdir -p dist && node ../../scripts/generateSpecSchema.mjs app > dist/schema.json`,"test:tsc":`npm run test:tsc:src && npm run test:tsc:tests && npm run test:tsc:public`,"test:tsc:src":`tsc -p tsconfig.json --noEmit`,"test:tsc:tests":`tsc -p tsconfig.tests.json --noEmit`,"test:tsc:public":`tsc -p tsconfig.public.json --noEmit`,"smoke:examples:webgpu":`node ../core/scripts/runWebGpuExamples.mjs --scope app --all --compare-webgl`,storybook:`storybook dev -p 6006`,"build-storybook":`storybook build`},dependencies:{"@fortawesome/fontawesome-free":`^6.4.2`,"@fortawesome/fontawesome-svg-core":`^6.4.2`,"@fortawesome/free-solid-svg-icons":`^6.4.2`,"@genome-spy/core":`^1.4.0`,"@genome-spy/figwig":`^0.4.0`,"@genome-spy/ui-components":`^0.2.0`,"@reduxjs/toolkit":`^2.11.0`,"d3-color":`^3.1.0`,idb:`^7.1.1`,lit:`^3.3.0`,"lz-string":`^1.4.4`,mapsort:`^1.0.5`,micromark:`^4.0.0`,"redux-undo":`^1.0.1`,"vega-util":`2.1.0`,zarrita:`^0.6.1`},devDependencies:{"@genome-spy/app-agent":`^1.4.0`,"@genome-spy/inspector":`^1.4.0`}};function sb(e){return j`<a
        href="https://github.com/genome-spy/genome-spy/releases/tag/v${e}"
        target="_blank"
        >v${e}</a
    >`}function cb(e,t){return new CustomEvent(`query-dependency`,{detail:{name:e,setter:t},bubbles:!0})}function lb(e){if(!e?.length)throw Error(`Can't nest an empty array!`);let t=ub(null);for(let n of e){if(!n?.length)throw Error(`Cannot nest, element has no path!`);let e=t;for(let t of n){let n=e.children.find(e=>e.item===t);n||(n=ub(t),e.children.push(n)),e=n}}return t.children[0]}var ub=e=>({item:e,children:[]}),db=class extends M{static properties={items:{type:Array},label:{type:String,attribute:`aria-label`},rowHeight:{type:Number},buffer:{type:Number},blockMultiplier:{type:Number}};#e=0;#t=0;#n=null;#r=null;#i=null;#a=new ResizeObserver(()=>this.#c());constructor(){super(),this.items=[],this.label=`Data preview`,this.rowHeight=32,this.buffer=5,this.blockMultiplier=3}static styles=A`
        :host {
            display: block;
            position: relative;

            font-size: inherit;
            font-family: inherit;

            --dg-border: var(
                --gs-control-border,
                var(--form-control-border-color, #ccc)
            );
        }

        .grid-root {
            background-color: var(--gs-control-background, transparent);
            color: var(--gs-control-text, inherit);
            border: 1px solid var(--dg-border);
            border-radius: var(
                --gs-control-radius,
                var(--form-control-border-radius, 4px)
            );
            display: flex;
            overflow: hidden;
            position: absolute;
            inset: 0;
        }

        .grid-body {
            flex: 1;
            min-width: 0;
            overflow: auto;
        }

        .grid-body:focus-visible {
            outline: 2px solid var(--gs-focus-color, #2563a6);
            outline-offset: -2px;
        }

        table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            table-layout: fixed;
        }

        th {
            position: sticky;
            top: 0;
            z-index: 1;
            background-color: var(--gs-control-background, Canvas);
            text-align: left;
            height: var(--_row-height);
            border-bottom: 1px solid var(--gs-divider-color, var(--dg-border));
            font-weight: 600;
        }

        tbody tr:not(.spacer) {
            height: var(--_row-height);
        }

        td.cell {
            border-bottom: 1px solid
                var(--gs-divider-color, rgba(0, 0, 0, 0.03));
        }

        .spacer td {
            padding: 0;
            border: 0;
        }

        .cell.numeric {
            text-align: right;
            font-variant-numeric: tabular-nums;
        }

        .cell {
            padding: 0 0.5rem;
            box-sizing: border-box;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    `;connectedCallback(){super.connectedCallback(),this.#a.observe(this)}disconnectedCallback(){this.#a.disconnect(),super.disconnectedCallback()}firstUpdated(){this.#r=this.renderRoot.querySelector(`.grid-body`),this.#c()}#o(e){if(e==null)return 0;if(!this.#i){let e=document.createElement(`canvas`);this.#i=e.getContext(`2d`)}let t=getComputedStyle(this),n=t.fontSize??`14px`,r=t.fontFamily??`sans-serif`,i=t.fontWeight??`400`;this.#i.font=`${i} ${n} ${r}`;try{return this.#i.measureText(String(e)).width??0}catch{return String(e).length*(parseFloat(n)??14)*.6}}#s(){let e=this.items??[],t=e.length?Object.keys(e[0]):[],n=getComputedStyle(this),r=parseFloat(n.fontSize)||14,i=3*r,a=20*r,o=Math.min(100,e.length),s=t.map(t=>{let n=this.#o(t??``);for(let r=0;r<o;r++){let i=e[r]?e[r][t]:``,a=this.#o(i==null?``:String(i));a>n&&(n=a)}return Math.ceil(Math.min(a,Math.max(i,n+24)))}),c=t.map(t=>{let n=0,r=0;for(let i=0;i<o;i++){let a=e[i]?e[i][t]:null;if(a!=null&&a!==``){if(r++,typeof a==`number`)n++;else if(typeof a==`string`){let e=a.trim();if(e===``)continue;let t=Number(e.replace(/[, ]+/g,``));isFinite(t)&&n++}}}return r!==0&&n/r>=.8}),l=t.map((e,t)=>({key:e,label:e,width:s[t],isNumeric:c[t]}));this.#n=l}#c(){if(!this.#r)return;let e=this.rowHeight,t=this.items?.length??0,n=Math.max(1,Math.ceil((this.#r.clientHeight-e)/e)),r=Math.min(Math.floor(this.#r.scrollTop/e),Math.max(0,t-n)),i=this.blockMultiplier??1,a=Math.max(1,Math.ceil(n*i)),o=Math.floor(r/a)*a,s=this.buffer??0,c=Math.max(0,o-s),l=Math.max(o+a,r+n)+s,u=Math.max(0,Math.min(t,l)-c),d=this.#e!==c||this.#t!==u;this.#e=c,this.#t=u,d&&this.requestUpdate()}willUpdate(e){e.has(`items`)&&this.#s(),(e.has(`items`)||e.has(`rowHeight`)||e.has(`buffer`)||e.has(`blockMultiplier`))&&this.#c()}#l(e){return j`${e.map(e=>j`<th
                    scope="col"
                    class="cell ${e.isNumeric?`numeric`:``}"
                >
                    ${e.label}
                </th>`)}`}#u(e,t){return j`${t.map(t=>j`<td class="cell ${t.isNumeric?`numeric`:``}">
                    ${this.#d(e[t.key])}
                </td>`)}`}#d(e){return e==null?j``:typeof e==`object`?j`${JSON.stringify(e)}`:j`${String(e)}`}render(){let e=this.items??[],t=e.length?Object.keys(e[0]):[],n=e.length*this.rowHeight,r=this.#e??0,i=e.slice(r,r+this.#t),a=this.#n||t.map(e=>({key:e,label:e,width:null,isNumeric:!1})),o=j`<colgroup>
            ${a.map(e=>e.width?j`<col style="width:${e.width}px" />`:j`<col />`)}
        </colgroup>`,s=r*this.rowHeight,c=i.length*this.rowHeight,l=Math.max(0,n-s-c),u=this.#n&&this.#n.reduce((e,t)=>e+(t.width??0),0)||null;return j`
            <div class="grid-root" part="grid">
                <div
                    class="grid-body"
                    part="body"
                    role="region"
                    aria-label=${this.label||`Data preview`}
                    tabindex="0"
                    @scroll=${this.#c}
                >
                    <table
                        aria-rowcount=${e.length+1}
                        style="--_row-height:${this.rowHeight}px;min-width:${u?u+`px`:`100%`}"
                    >
                        ${o}
                        <thead>
                            <tr aria-rowindex="1">
                                ${this.#l(a)}
                            </tr>
                        </thead>
                        <tbody>
                            ${this.#f(s,a.length)}
                            ${i.map((e,t)=>j`<tr aria-rowindex=${r+t+2}>
                                        ${this.#u(e,a)}
                                    </tr>`)}
                            ${this.#f(l,a.length)}
                        </tbody>
                    </table>
                </div>
            </div>
        `}#f(e,t){return e>0?j`<tr
                  class="spacer"
                  aria-hidden="true"
                  style="height:${e}px"
              >
                  <td colspan=${t}></td>
              </tr>`:k}};customElements.define(`gs-data-grid`,db);var fb=class extends M{static properties={accept:{type:String},multiple:{type:Boolean}};static styles=A`
        button {
            font: inherit;
            color: var(--gs-control-text, inherit);
            padding: var(--gs-file-picker-padding, 4px 12px);
            border: 1px solid var(--gs-control-border, #b3b3b3);
            border-radius: var(--gs-control-radius, 4px);
            background: var(
                --gs-file-picker-background,
                var(--gs-button-background, #fff)
            );
            box-shadow: var(--gs-button-shadow, none);
            cursor: pointer;
        }

        button:hover {
            background: var(
                --gs-file-picker-hover,
                var(
                    --gs-button-hover-background,
                    var(
                        --gs-hover-background,
                        var(
                            --gs-file-picker-background,
                            var(--gs-button-background, #f0f2f4)
                        )
                    )
                )
            );
        }

        button:active {
            background: var(
                --gs-button-selected-background,
                var(--gs-selected-background, #dfe5eb)
            );
            box-shadow: var(--gs-button-selected-shadow, none);
        }

        button:focus-visible {
            outline: 2px solid var(--gs-focus-color, currentColor);
            outline-offset: 2px;
        }
    `;constructor(){super(),this.accept=``,this.multiple=!1}openPicker(){this.renderRoot.querySelector(`input`).click()}focus(e){this.renderRoot.querySelector(`button`).focus(e)}#e(e){let t=e.currentTarget;t.files.length&&this.dispatchEvent(new CustomEvent(`gs-files-chosen`,{detail:{files:t.files},bubbles:!0,composed:!0})),t.value=``}render(){return j`
            <button type="button" part="button" @click=${this.openPicker}>
                <slot>Choose files</slot>
            </button>
            <input
                id="file-input"
                type="file"
                hidden
                accept=${this.accept}
                ?multiple=${this.multiple}
                @change=${this.#e}
            />
        `}};customElements.define(`gs-file-picker`,fb);var pb=class extends M{static properties={accept:{type:String},multiple:{type:Boolean},dropText:{type:String},_dragOver:{state:!0}};constructor(){super(),this.accept=``,this.multiple=!1,this.dropText=`Drop a file here or`,this._dragOver=!1}static styles=[Xr,A`
            :host {
                display: block;
                font-size: inherit;
                font-family: inherit;
            }

            .drop-zone {
                border: 2px dashed var(--gs-control-border, #ced4da);
                border-radius: var(--gs-drop-zone-radius, 8px);
                padding: 1.25rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition:
                    box-shadow 0.15s ease,
                    transform 0.12s ease,
                    background-color 0.12s ease;
            }

            .drop-zone.drop-over {
                background-color: var(
                    --gs-drop-zone-active-background,
                    rgba(106, 160, 255, 0.06)
                );
                border-color: var(
                    --gs-accent-color,
                    var(--gs-theme-primary, #6aa0ff)
                );
                box-shadow: 0 8px 24px rgba(106, 160, 255, 0.08);
            }

            .drop-inner {
                display: flex;
                gap: 1rem;
                align-items: center;
            }

            .drop-icon {
                font-size: 2rem;
            }
        `];render(){return j`
            <div
                part="drop-zone"
                class=${this._dragOver?`drop-zone drop-over`:`drop-zone`}
                @dragover=${e=>this.#e(e)}
                @dragleave=${e=>this.#t(e)}
                @drop=${e=>this.#n(e)}
            >
                <slot name="picker">
                    <div class="drop-inner">
                        <div class="drop-icon">${Zr(An)}</div>
                        <div class="drop-text">${this.dropText}</div>
                        <gs-file-picker
                            .accept=${this.accept}
                            .multiple=${this.multiple}
                            exportparts="button: picker-button"
                            >Choose file</gs-file-picker
                        >
                    </div>
                </slot>
            </div>
        `}#e(e){e.preventDefault(),e.dataTransfer.dropEffect=`copy`,this._dragOver=!0}#t(e){e.preventDefault(),this._dragOver=!1}#n(e){e.preventDefault(),this._dragOver=!1;let t=e.dataTransfer;if(t.files.length){let e=t.files;this.#r(e)}}#r(e){let t=new CustomEvent(`gs-files-chosen`,{detail:{files:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}};customElements.define(`gs-upload-drop-zone`,pb);var mb=`sample`,hb=class extends M{static properties={_pathRoot:{state:!0},metadataRecords:{},addUnderGroup:{state:!0},separator:{type:String}};constructor(){super(),this.metadataRecords=[],this.addUnderGroup=``,this.separator=``,this._pathRoot=null,this._separatorManuallySet=!1,this._columns=[],this._scales=new Map,this._metadataNodeTypes=new Map}static styles=[$r,A`
            :host {
                display: block;
            }

            .gs-form-group {
                margin-bottom: 12px;
            }

            .table-wrapper {
                border: 1px solid var(--form-control-border-color, #ccc);
                border-radius: var(--form-control-border-radius, 4px);
                overflow: hidden;
                margin-top: 0.5em;
            }

            table {
                width: 100%;
                border-collapse: collapse;

                .btn {
                    padding: 4px 8px;
                    margin-top: -2px;
                    margin-bottom: -2px;
                }
            }

            th,
            td {
                text-align: left;
                padding: 0.4em 0.6em;
                box-sizing: border-box;
                border-bottom: 1px solid rgba(0, 0, 0, 0.03);
            }

            th {
                font-weight: 600;
                border-bottom-color: var(--form-control-border-color, #ccc);
            }

            td {
                font-size: 90%;
            }

            .scheme-preview img {
                height: 16px;
                vertical-align: middle;
                margin-right: 6px;
            }

            .btn svg {
                width: 1em;
            }

            span.unset {
                text-decoration: line-through;
            }

            select.invalid {
                color: var(--danger-color, #dc3545);
                border-color: var(--danger-color, #dc3545);
            }
        `];#e(){let e=new Set;for(let t of this.metadataRecords||[])for(let n of Object.keys(t))e.add(n);this._columns=Array.from(e).filter(e=>e!==mb)}#t(){this._rawTypes=new Map;for(let e of sr(this._pathRoot))if(e.path){let t=this.metadataRecords.map(t=>t[e.attribute]).filter(e=>e!=null),n=pr(t);this._rawTypes.set(e.attribute,n)}}#n(){let e=ur(this._rawTypes,this._pathRoot);for(let[t,n]of e.entries())this._metadataNodeTypes.has(t)||this._metadataNodeTypes.set(t,n)}firstUpdated(){this.#e();let e=this._columns;if(e.length>0&&!this._separatorManuallySet){let t=ar(e);t&&t!==this.separator&&(this.separator=t)}this._pathRoot=hr(e,this.separator),this.#t(),this.#n(),this.#c()}updated(e){super.updated(e),e.has(`metadataRecords`)&&(this.#e(),this.#t()),e.has(`separator`)&&(this._pathRoot=hr(this._columns,this.separator),this.#n(),this.#c())}#r(e){this.addUnderGroup=e.target.value.trim(),this.#c()}#i(e){this.separator=e.target.value,this._separatorManuallySet=!0,this.#c()}async#a(e){let t=(e=>{for(let t of[e,...or(e)]){let e=this._metadataNodeTypes.get(t.path);if(e&&e!==`unset`&&e!==`inherit`)return e}return`nominal`})(e),n=[];for(let t of sr(e))if(t.attribute)for(let e of this.metadataRecords){let r=e[t.attribute];r!=null&&n.push(r)}let r=n.length>0?X_(t,n):[],i=this._scales.get(e.path),a=await L(`gs-configure-scale-dialog`,e=>{e.observedDomain=r,e.dataType=t,i&&(e.scale=i)});if(a.ok){let t=a.data;t&&Object.keys(t).length>0?this._scales.set(e.path,t):this._scales.delete(e.path),this.requestUpdate(),this.#c()}}#o(){let e=e=>{let t=e.target,n=t.dataset.path,r=t.value;this._metadataNodeTypes.set(n,r),this.requestUpdate(),this.#c()},t=this.#s();return zl(sr(this._pathRoot),n=>{let r=e=>{let t=0,n=e.parent;for(;n;)t++,n=n.parent;return t},i=n.path,a=n.children.size===0,o=this._scales.get(i),s=o?.type??``,c=o?.domain?JSON.stringify(o.domain):``,l=o?.range?JSON.stringify(o.range):``,u=o?.scheme??null,f=this._metadataNodeTypes.get(n.path)??`unset`,p=n.parent===null,m=p&&this.addUnderGroup?this.addUnderGroup:n.part,h={marginLeft:`${r(n)*20}px`};p&&!this.addUnderGroup&&(h.color=`gray`);let g={unset:a&&f===`unset`},_={invalid:t.has(n.path)};return j`<tr>
                <td>
                    <span
                        style=${d(h)}
                        class=${Yr(g)}
                        >${m}</span
                    >
                </td>
                <td>
                    <select
                        data-path="${n.path}"
                        class=${Yr(_)}
                        @change=${e}
                    >
                        ${[`nominal`,`ordinal`,`quantitative`,`unset`,`inherit`].map(e=>j`<option
                                    value="${e}"
                                    ?selected=${f===e}
                                >
                                    ${e}
                                </option>`)}
                    </select>
                </td>
                <td>${s}</td>
                <td>${c}</td>
                <td>
                    ${l||(u?j`<span class="scheme-preview"
                                ><img
                                    src="${Y_(u)}"
                                    alt="${u}"
                                    title="${u}"
                                />${u}</span
                            >`:``)}
                </td>
                <td style="text-align: right;">
                    <button
                        class="btn"
                        @click=${()=>this.#a(n)}
                        title="Configure scale"
                        ?disabled=${f===`unset`||f===`inherit`}
                    >
                        ${P(mn).node[0]}
                    </button>
                </td>
            </tr>`})}#s(){let e=new Set,t=e=>e===`nominal`||e===`ordinal`||e===`quantitative`,n=this._metadataNodeTypes.get(``),r=t(n)?n:null,i=(n,r)=>{let a=this._metadataNodeTypes.get(n.path),o=r;t(a)?o=a:a===`inherit`&&!o&&n.children.size===0&&e.add(n.path);for(let e of n.children.values())i(e,o)};return this._pathRoot&&i(this._pathRoot,r),e}render(){return j`
            <div class="gs-form-group">
                <label for="group-name">Root group name</label>
                <input
                    id="group-name"
                    type="text"
                    .value=${this.addUnderGroup??``}
                    placeholder="(optional) Group name under which to add new metadata"
                    @input=${this.#r}
                />
            </div>

            <div class="gs-form-group">
                <label for="separator">Hierarchy-level separator</label>
                <input
                    id="separator"
                    type="text"
                    .value=${this.separator??``}
                    placeholder="(optional) Separator character for possible hierarchical groups (e.g. .)"
                    @input=${this.#i}
                />
            </div>

            <div>
                <label>Attributes</label>
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Data type</th>
                                <th>Scale</th>
                                <th>Domain</th>
                                <th>Range</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.#o()}
                        </tbody>
                    </table>
                </div>
            </div>
        `}getConfig(){let e=[...this.#s()];return{separator:this.separator?this.separator:null,addUnderGroup:this.addUnderGroup?this.addUnderGroup:null,scales:new Map(this._scales.entries().map(([e,t])=>[e,structuredClone(t)])),metadataNodeTypes:new Map(this._metadataNodeTypes),invalidInheritLeafNodes:e}}#c(){this.dispatchEvent(new CustomEvent(`metadata-config-change`,{detail:this.getConfig(),bubbles:!0,composed:!0}))}};customElements.define(`gs-metadata-hierarchy-configurator`,hb);function gb(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error??Error(`Could not read file.`)),r.readAsText(e)})}function _b(e,t){return/\.json$/i.test(t)?`json`:e.indexOf(`	`)>=0?`tsv`:`csv`}var vb=class extends F{static properties={...super.properties,existingSampleIds:{},_fileName:{state:!0},_parsedItems:{state:!0},_page:{state:!0}};#e;#t;#n;constructor(){super(),this.existingSampleIds=new Set,this.dialogTitle=`Load Custom Metadata`,this._parsedItems=null,this._fileName=null,this._page=0,this.#n=new gv(this,[{render:()=>this.#o(),canAdvance:()=>this._parsedItems!=null},{render:()=>this.#c(),canAdvance:()=>this.#e?.statistics?.samplesInBoth?.size>0},{render:()=>this.#l(),onAdvance:()=>this.#r()}])}static styles=[...super.styles,A`
            dialog {
                width: 600px;
            }

            .upload-stats {
                margin-top: var(--gs-basic-spacing, 10px);
                font-size: 90%;
            }
        `];#r(){let e=this.#t;if(!e)throw Error(`Metadata configuration is missing`);if(e.invalidInheritLeafNodes.length>0)return I(`Some leaf attributes are set to inherit a type, but no ancestor defines one. Select a concrete type for those leaves or define a type higher in the hierarchy.`,{title:`Warning`,type:`warning`,mount:this.parentElement}),!1;let t=rr(this._parsedItems,this.existingSampleIds,e);return this.finish({ok:!0,data:t}),this.triggerClose(),!1}async#i(e){let t=await gb(e),n=_b(t,e.name);this._parsedItems=gt(t,{type:n,parse:`auto`}),this._fileName=e.name,this.#e=cr(this.existingSampleIds,this._parsedItems),this.#n.advance(1)}async#a(e){let t=e.detail.files[0];await this.#i(t)}#o(){return j`${yb}

            <gs-upload-drop-zone
                accept=".csv,.tsv,.json"
                @gs-files-chosen=${e=>this.#a(e)}
            ></gs-upload-drop-zone>`}#s(){if(this.#e.error)return j`<div class="gs-alert danger">
                ${P(Gn).node[0]}
                <div>
                    <p>Errors found in metadata:</p>
                    <ul>
                        ${this.#e.error.map(e=>j`<li>${Sb(e)}</li>`)}
                    </ul>
                    <p>Please fix the errors and try again.</p>
                </div>
            </div>`;if(this.#e.statistics){let e=this.#e.statistics,t=e.unknownSamples.size>0||e.notCoveredSamples.size>0;return j`<div
                class="${t?`gs-alert warning`:`gs-alert info`}"
            >
                ${P(t?Nn:Bn).node[0]}
                <div>
                    <p>
                        ${t?`Metadata loaded (with caveats)!`:`Metadata loaded successfully!`}
                    </p>
                    <ul>
                        <li>
                            Unknown samples to be ignored:
                            <span>${e.unknownSamples.size}</span
                            >${xb(e.unknownSamples)}
                        </li>
                        <li>
                            Existing samples not covered by loaded metadata:
                            <span>${e.notCoveredSamples.size}</span
                            >${xb(e.notCoveredSamples)}
                        </li>
                        <li>
                            Matching samples:
                            <span>${e.samplesInBoth.size}</span>
                        </li>
                    </ul>
                </div>
            </div>`}}#c(){return j`
            ${this.#s()}

            <p>Data preview (<code>${this._fileName}</code>):</p>

            <div style="margin-top: var(--gs-basic-spacing, 10px)">
                <gs-data-grid
                    .items=${this._parsedItems}
                    style="height: 240px"
                ></gs-data-grid>
            </div>
        `}#l(){return j`<gs-metadata-hierarchy-configurator
            .metadataRecords=${this._parsedItems}
            @metadata-config-change=${e=>{this.#t=e.detail}}
        ></gs-metadata-hierarchy-configurator>`}renderBody(){return this.#n.currentPage.render()}renderButtons(){let e=this.#n.isLastPage?{label:`Finish`,icon:null}:{label:`Next`,icon:Fn};return[this.makeCloseButton(`Cancel`),this.makeButton(`Previous`,()=>this.#n.advance(-1),{iconDef:Yn,disabled:this.#n.isFirstPage}),this.makeButton(e.label,()=>this.#n.advance(1),{iconDef:e.icon??void 0,disabled:!this.#n.canAdvance(),isPrimary:!0})]}resetWizard(){this.#n.reset(),this._parsedItems=null,this._fileName=null}};customElements.define(`gs-upload-metadata-dialog`,vb);var yb=j`<p>
        This wizard helps you load custom metadata for samples in the current
        visualization.
    </p>

    <p>
        Select a metadata file (CSV, TSV, or JSON). The file must include a
        header row and a <em>sample</em> column that uniquely identifies each
        sample. Additional columns will be added as new metadata fields.
    </p>

    <p>
        After upload, you can preview the rows, configure attribute types and
        scales, and only samples that match existing IDs will be kept.
    </p>`;function bb(e,t){return e.disposed?Promise.resolve(!1):Hi(`gs-upload-metadata-dialog`,t=>{t.existingSampleIds=new Set(e.sampleHierarchy.sampleData.ids),t.resetWizard()},t=>{if(!t.ok||e.disposed)return!1;let n=t.data;return e.runCohortOperation(()=>(e.intentExecutor.dispatch(e.actions.addMetadata(n)),!0))},{mount:t})}function xb(e,t=3){let n=Array.from(e),r=(e,t=`, `)=>e.map((e,n)=>j`${n>0?t:``}<code>${e}</code>`);if(n.length===0)return``;if(n.length<=t)return j` (e.g., ${r(n)})`;{let e=n.slice(0,t);return j` (e.g., ${r(e)} and
        ${n.length-t} more)`}}function Sb(e){return e.cases.length>0?j`${e.message}${xb(e.cases)}`:e.count>1?j`${e.message} (occurred ${e.count} times)`:e.message}var Cb=0,wb=new Intl.NumberFormat().format,Tb=globalThis.CSS?.supports(`(anchor-name: --gs-multi-select-control) and (position-anchor: --gs-multi-select-control) and (inset-block-start: calc(anchor(end) + 4px)) and (min-inline-size: anchor-size(inline)) and (position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline)`)??!1;function Eb(e){return Array.isArray(e)?{options:e}:e}function Db(e){return typeof e==`string`?{id:e,label:e}:{id:e.id,label:e.label??e.id,detail:e.detail}}function Ob(e){let t=new Set,n=[];for(let r of e){let e=String(r).trim();e.length===0||t.has(e)||(t.add(e),n.push(e))}return n}function kb(e){return Ob(e.split(/\r?\n/g))}var Ab=class extends M{static properties={selectedValues:{attribute:!1},selectedLabels:{attribute:!1},search:{attribute:!1},commitDelimiters:{attribute:!1},label:{type:String,attribute:`aria-label`},placeholder:{type:String},disabled:{type:Boolean},allowUnknown:{type:Boolean,attribute:`allow-unknown`},keepQueryOnSelect:{type:Boolean,attribute:`keep-query-on-select`},debounceMs:{type:Number,attribute:`debounce-ms`},maxSuggestions:{type:Number,attribute:`max-suggestions`},_query:{state:!0},_loading:{state:!0},_searchFailed:{state:!0},_open:{state:!0},_activeIndex:{state:!0},_suggestions:{state:!0},_inputHasFocus:{state:!0}};static styles=[$r,A`
            :host {
                display: block;
            }

            .control {
                anchor-name: --gs-multi-select-control;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.2em;
                width: 100%;
                box-sizing: border-box;
                padding: 0.3em 0.5em;
                font-size: 1em;
                line-height: 1.5;
                color: var(--form-control-color);
                background-color: var(--gs-control-background, #fff);
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                transition:
                    border-color 0.15s ease-in-out,
                    box-shadow 0.15s ease-in-out;
                cursor: text;
            }

            .control:focus-within {
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: 2px;
            }

            :host(.is-invalid) .control {
                border-color: var(--danger-color, #dc3545);
                box-shadow: 0 0 0 0.2rem rgb(220 53 69 / 25%);
            }

            .pill {
                display: inline-flex;
                align-items: center;
                gap: 0.35em;
                max-width: 100%;
                background: var(--gs-selected-background, #edf2f7);
                border: 1px solid var(--gs-control-border, #d4dce4);
                border-radius: 999px;
                padding: 0.1em 0.55em;
                font-size: 0.93em;
                line-height: 1.4;
            }

            .pill-label {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 18em;
            }

            .pill-remove {
                border: 0;
                background: transparent;
                color: var(--gs-muted-text, #495057);
                font-size: 1.1em;
                line-height: 1;
                padding: 0;
                margin: 0;
                cursor: pointer;
            }

            .query {
                flex: 1;
                min-width: 8em;
                border: 0;
                outline: 0;
                padding: 0.1em 0.25em;
                margin: 0;
                background: transparent;
                font: inherit;
                color: inherit;
            }

            .query::placeholder {
                color: var(--gs-muted-text, #a0a0a0);
            }

            .dropdown {
                position: fixed;
                margin: 0;
                inset: auto;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                background: var(--gs-control-background, #fff);
                box-shadow: 0 6px 16px rgb(0 0 0 / 12%);
                padding: 0.2em 0;
            }

            .dropdown:not([data-positioned]) {
                visibility: hidden;
            }

            .dropdown.anchored {
                position-anchor: --gs-multi-select-control;
                inset-block-start: calc(anchor(end) + 4px);
                inset-inline-start: anchor(start);
                box-sizing: border-box;
                min-inline-size: anchor-size(inline);
                position-try-fallbacks:
                    flip-block,
                    flip-inline,
                    flip-block flip-inline;
            }

            .listbox {
                max-height: 16rem;
                overflow: auto;
            }

            .option {
                display: flex;
                align-items: baseline;
                justify-content: space-between;
                gap: 0.75em;
                overflow-wrap: anywhere;
                padding: 0.35em 0.75em;
                cursor: pointer;
                background: transparent;
            }

            .option-detail {
                color: var(--gs-muted-text, #606060);
            }

            .option.active {
                background: var(--gs-selected-background, #eef3ff);
                outline: 2px solid var(--gs-focus-color, #c6dbff);
                outline-offset: -2px;
            }

            .status {
                padding: 0.35em 0.75em;
                color: var(--gs-muted-text, #6c757d);
                font-size: 0.92em;
            }

            .summary {
                border-top: var(--form-control-border);
            }

            .control.disabled {
                background-color: var(--gs-disabled-background, #f4f4f4);
                color: var(--gs-disabled-text, var(--form-control-color));
                cursor: default;
            }

            .control.disabled .pill-remove,
            .control.disabled .query {
                cursor: default;
            }
        `];#e;#t;#n;#r=[];#i={};#a=new Map;#o;#s=0;constructor(){super(),this.selectedValues=[],this.selectedLabels={},this.search=null,this.commitDelimiters=[],this.label=`Choose options`,this.placeholder=`Type to search`,this.disabled=!1,this.allowUnknown=!1,this.keepQueryOnSelect=!1,this.debounceMs=180,this.maxSuggestions=50,this._query=``,this._loading=!1,this._searchFailed=!1,this._open=!1,this._activeIndex=-1,this._suggestions=[],this._inputHasFocus=!1,this.#e=`gs-multiselect-listbox-`+String(Cb++),this.#t=null,this.#n=0,this.#o=null}disconnectedCallback(){super.disconnectedCallback(),this._inputHasFocus=!1,this.#d(),this.#b()}willUpdate(e){e.has(`selectedValues`)&&(this.selectedValues=Ob(Array.from(this.selectedValues,e=>String(e)))),(e.has(`selectedValues`)||e.has(`maxSuggestions`))&&this.#S(),e.has(`disabled`)&&this.disabled&&(this._inputHasFocus=!1,this.#d())}updated(e){e.has(`_open`)&&this.#x(),e.has(`_activeIndex`)&&this.#_(),!Tb&&this._open&&(e.has(`_suggestions`)||e.has(`_loading`))&&this.#v()}get value(){return this.selectedValues}set value(e){this.selectedValues=Ob(e)}focus(){this.#p()}refreshSuggestions(){this.search&&!this.disabled&&this.#c()}#c(){if(this.#l(),this.#r=[],this.#i={},this._suggestions=[],this._activeIndex=-1,this._searchFailed=!1,!this.search||this.disabled||!this.isConnected)return;let e=this._query,t=this.#n;this._loading=!0,this.#t=window.setTimeout(()=>{this.#t=null,this.#f(e,t)},this.debounceMs)}#l(){this.#n++,this._loading=!1,this.#t!==null&&(window.clearTimeout(this.#t),this.#t=null)}#u(){this._inputHasFocus&&!this.disabled&&this.search&&this.#c()}#d(){this._open=!1,this._activeIndex=-1,this.#l()}async#f(e,t){if(!this.search)this._loading=!1,this._open=!1;else try{let n=await this.search(e);if(t!==this.#n||this.disabled||!this.isConnected)return;let{options:r,totalMatches:i,totalItems:a}=Eb(n);this.#r=r.map(Db),this.#i={totalMatches:i,totalItems:a},this.#S(),this._open=this._inputHasFocus&&(this._suggestions.length>0||e.trim().length>0),this._activeIndex=this._open&&this._suggestions.length>0?0:-1}catch{t===this.#n&&(this._searchFailed=!0,this._open=this._inputHasFocus)}finally{t===this.#n&&(this._loading=!1)}}#p(){this.renderRoot.querySelector(`input.query`)?.focus()}#m(){return this.renderRoot.querySelector(`.control`)}#h(){return this.renderRoot.querySelector(`.dropdown`)}#g(e){return this.#e+`-opt-`+e}#_(){this._activeIndex<0||!this.#h()?.hasAttribute(`data-positioned`)||this.renderRoot.querySelector(`#`+this.#g(String(this._activeIndex)))?.scrollIntoView({block:`nearest`})}#v(){let e=this.#m(),t=this.#h();if(!e||!t||!this._open)return;let n=e.getBoundingClientRect().width;t.style.minWidth=String(n)+`px`;let r=++this.#s;Rd(e,t,{placement:`bottom-start`,strategy:`fixed`,middleware:[Fd(4),Ld()]}).then(({x:e,y:n})=>{this._open&&r===this.#s&&(t.style.left=String(e)+`px`,t.style.top=String(n)+`px`,t.hasAttribute(`data-positioned`)||(t.setAttribute(`data-positioned`,``),this.#_()))})}#y(){let e=this.#m(),t=this.#h();e&&t&&(this.#b(),this.#o=Pd(e,t,()=>this.#v()))}#b(){this.#s++,this.#h()?.removeAttribute(`data-positioned`),this.#o&&=(this.#o(),null)}#x(){let e=this.#h();if(!e)return;let t=typeof e.showPopover==`function`&&typeof e.hidePopover==`function`;this._open?(t&&!e.matches(`:popover-open`)&&e.showPopover(),Tb?e.setAttribute(`data-positioned`,``):this.#y()):(this.#b(),t&&e.matches(`:popover-open`)&&e.hidePopover())}#S(){let e=new Set(this.selectedValues);for(let t of this.#a.keys())e.has(t)||this.#a.delete(t);this._suggestions=this.#r.filter(t=>!e.has(t.id)).slice(0,Math.max(0,this.maxSuggestions)),this._suggestions.length===0?this._activeIndex=-1:this._activeIndex>=this._suggestions.length&&(this._activeIndex=this._suggestions.length-1)}#C(){this.dispatchEvent(new jb(Array.from(this.selectedValues)))}#w(e){let t=new Set(this.selectedValues),n=[];for(let r of e){let{id:e,label:i}=Db(r),a=e.trim();a.length===0||t.has(a)||(t.add(a),n.push(a),i&&i!==e&&this.#a.set(a,i))}return n.length!==0&&(this.selectedValues=[...this.selectedValues,...n],this.#C(),!0)}#T(e){this.#w([e]),this.keepQueryOnSelect||(this._query=``,this.#u()),this.#p()}#E(e){let t=this.selectedValues.filter(t=>t!==e);t.length!==this.selectedValues.length&&(this.selectedValues=t,this.#C())}#D(){this.selectedValues.length!==0&&(this.selectedValues=this.selectedValues.slice(0,this.selectedValues.length-1),this.#C())}#O(e){let t=e.toLowerCase();return this._suggestions.find(e=>e.id.toLowerCase()===t)??null}#k(e,t){let n=(e+t).toLowerCase();return this._suggestions.some(e=>e.id.toLowerCase().startsWith(n))}#A(e){let t=this._query.trim();if(!this._open||t.length===0)return!1;let n=this.#O(t);return!n||this.#k(t,e)?!1:(this.#T(n),!0)}#j(){if(this._loading&&!this.allowUnknown)return;let e=this._query.trim(),t=this._open?this._suggestions[this._activeIndex]??this.#O(e):null;t?this.#T(t):this.allowUnknown&&e&&(this.#w([e]),this._query=``,this.#u())}#M(e){this.disabled||e.target instanceof HTMLElement&&e.target.closest(`input, button`)||(e.preventDefault(),this.#p())}#N(e){let t=e.currentTarget;t&&(this._query=t.value,e.isComposing?this.#d():this.#u())}#P(){this._inputHasFocus=!0,this.#u()}#F(){let e=(this._open||this._loading)&&!this.disabled;this._inputHasFocus=!1,this.#d(),e&&this.#I()}async#I(){let e=this._query.trim();if(e.length===0)return;let t=this.#n,n=this.#O(e);if(!n&&this.search)try{let{options:t}=Eb(await this.search(e)),r=e.toLowerCase();n=t.map(e=>Db(e)).find(e=>e.id.toLowerCase()===r)??null}catch{return}n&&t===this.#n&&!this.disabled&&this.isConnected&&!this._inputHasFocus&&(this.#w([n]),this._query=``)}#L(e){if(!this.allowUnknown||this.disabled)return;let t=e.clipboardData?.getData(`text/plain`)??``;if(!t.includes(`
`))return;let n=kb(t);n.length!==0&&(e.preventDefault(),this.#w(n),this._query=``,this.#d())}#R(e){if(!(this.disabled||e.isComposing)){if(this.commitDelimiters.includes(e.key))this.#A(e.key)&&(e.preventDefault(),e.stopPropagation());else if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(!this.search)return;if(e.preventDefault(),e.stopPropagation(),!this._open){this._loading||this.#u();return}if(this._suggestions.length===0)return;if(this._activeIndex<0){this._activeIndex=0;return}let t=e.key===`ArrowDown`?1:-1,n=Math.max(0,Math.min(this._suggestions.length-1,this._activeIndex+t));this._activeIndex=n}else if(e.key===`Enter`){if(!this._open&&!this._loading&&!(this.allowUnknown&&this._query.trim()))return;e.preventDefault(),e.stopPropagation(),this.#j()}else e.key===`Backspace`&&this._query.length===0?(e.stopPropagation(),this.#D()):e.key===`Escape`&&(this._open||this._loading)&&(e.preventDefault(),e.stopPropagation(),this._query=``,this.#d())}}#z(e){let t=this._suggestions[e];t&&this._open&&!this.disabled&&this.#T(t)}#B(){if(this._loading)return`Loading...`;if(this._searchFailed)return`Search failed. Edit the query to retry.`;let e=this._suggestions.length,{totalMatches:t,totalItems:n}=this.#i,r=``;return e===0?r=(t??0)>0?`No additional matches`:`No matches`:this._query.trim()&&t!==void 0?r=t>e?`Showing ${wb(e)} of ${wb(t)} matches`:`${wb(e)} ${e===1?`match`:`matches`}`:(t!==void 0||n!==void 0)&&(r=`${wb(e)} ${e===1?`suggestion`:`suggestions`}`),n===void 0?r:`${r} · ${wb(n)} in catalogue`}render(){let e=this.label||`Choose options`,t=this.selectedLabels??{},n=this.#B(),r=this._open&&this._activeIndex>=0?this.#g(String(this._activeIndex)):k;return j`
            <div
                class="control ${this.disabled?`disabled`:``}"
                part="control"
                @mousedown=${e=>this.#M(e)}
            >
                ${this.selectedValues.map(e=>{let n=Object.hasOwn(t,e)?t[e]:this.#a.get(e)??e,r=n===e?n:`${n} (${e})`;return j`<span
                        class="pill"
                        part="chip"
                        title=${r}
                    >
                        <span class="pill-label">${n}</span>
                        <button
                            class="pill-remove"
                            part="remove-button"
                            type="button"
                            aria-label=${`Remove `+r}
                            ?disabled=${this.disabled}
                            @click=${()=>{this.#E(e),this.#p()}}
                        >
                            ×
                        </button>
                    </span>`})}

                <input
                    class="query"
                    part="input"
                    type="text"
                    role="combobox"
                    aria-label=${e}
                    aria-controls=${this.#e}
                    aria-expanded=${this._open?`true`:`false`}
                    aria-busy=${this._loading?`true`:k}
                    aria-autocomplete="list"
                    aria-activedescendant=${r}
                    placeholder=${this.placeholder}
                    .value=${this._query}
                    ?disabled=${this.disabled}
                    @focus=${()=>this.#P()}
                    @blur=${()=>this.#F()}
                    @paste=${e=>this.#L(e)}
                    @input=${e=>this.#N(e)}
                    @compositionend=${()=>this.#u()}
                    @keydown=${e=>this.#R(e)}
                />
            </div>

            <div
                class=${Tb?`dropdown anchored`:`dropdown`}
                part="panel"
                popover="auto"
                ?hidden=${!this._open}
                @toggle=${e=>{e.newState===`closed`&&this._open&&!e.currentTarget.matches(`:popover-open`)&&this.#d()}}
            >
                <div
                    id=${this.#e}
                    class="listbox"
                    role="listbox"
                    aria-label=${e}
                >
                    ${this._suggestions.map((e,t)=>j`<div
                                id=${this.#g(String(t))}
                                class="option ${t===this._activeIndex?`active`:``}"
                                role="option"
                                part="option"
                                aria-selected=${t===this._activeIndex?`true`:`false`}
                                @mousedown=${e=>e.preventDefault()}
                                @mouseenter=${()=>{this._activeIndex=t}}
                                @click=${()=>this.#z(t)}
                            >
                                <span
                                    >${e.label??e.id}</span
                                >
                                ${e.detail?j`<small class="option-detail"
                                              >${e.detail}</small
                                          >`:k}
                            </div>`)}
                </div>
                ${n?j`<div
                              class="status ${this._suggestions.length?`summary`:``}"
                              role="status"
                          >
                              ${n}
                          </div>`:k}
            </div>
        `}},jb=class extends Event{values;constructor(e){super(`change`,{bubbles:!0,composed:!0}),this.values=e}};customElements.define(`gs-multi-select`,Ab);function Mb(e){let t=[];for(let n of e.split(/\r?\n/g)){let e=n.trim();e&&(t.includes(e)||t.push(e))}return t}function Nb({queries:e,resolved:t}){let n=t.ambiguous??[],r=t.columnIds.length>100,i=t.columnIds.length>0;return{queries:e,resolved:t,warnings:{missing:t.missing,ambiguous:n},blocking:{emptyInput:e.length===0,noResolvableColumns:!i,overLimit:r}}}var Pb=class{#e;#t;constructor(e,t){this.#e=t,this.#t=[],this.replace(e)}replace(e){this.#t=e.map((e,t)=>{let n=String(this.#e(e));return{item:e,key:n,normalizedKey:n.toLowerCase(),insertionOrder:t}}).sort((e,t)=>{let n=e.normalizedKey.localeCompare(t.normalizedKey);if(n!==0)return n;let r=e.key.localeCompare(t.key);return r===0?e.insertionOrder-t.insertionOrder:r})}*searchByPrefix(e){let t=this.#t;if(t.length===0)return;let n=String(e).toLowerCase(),r=n.length===0?0:this.#n(t,n);for(let e=r;e<t.length;e++){let r=t[e];if(n.length>0&&!r.normalizedKey.startsWith(n))break;yield r.item}}#n(e,t){let n=0,r=e.length;for(;n<r;){let i=n+(r-n>>1);e[i].normalizedKey.localeCompare(t)<0?n=i+1:r=i}return n}},Fb=`Type to search or paste one id per line`,Ib=100,Lb=[`,`,` `];function Rb(e,t){if(`error`in e){let t=e.error[0],n=typeof t?.message==`string`?t.message:`Invalid sample ids in metadata source.`;return{severity:`error`,summary:`Sample-id alignment check failed: `+String(n)}}let n=e.statistics,r=n.unknownSamples.size,i=n.notCoveredSamples.size;if(n.samplesInBoth.size===0)return{severity:`error`,summary:`No matching sample IDs. Import cannot continue.`,details:(r>0?` source-only IDs: `+String(r)+t(n.unknownSamples):``).trim()};if(r>0||i>0){let e=[];return r>0&&e.push(String(r)+` source sample IDs are not in the loaded sample set`+t(n.unknownSamples)),i>0&&e.push(String(i)+` loaded sample-set IDs are not in the source`+t(n.notCoveredSamples)),{severity:`warning`,summary:`Some sample IDs do not match. Import can continue: values will be added only to matched samples.`,details:e.join(`; `)}}return null}var zb=class extends F{static properties={...super.properties,sampleView:{},intentPipeline:{},source:{},columnInput:{state:!0},groupPath:{state:!0},_loading:{state:!0},_error:{state:!0},_preview:{state:!0},_columnPlaceholder:{state:!0},_availableColumnCount:{state:!0},_alignmentIssue:{state:!0},_showAlignmentDetails:{state:!0}};static styles=[...super.styles,A`
            dialog {
                width: min(680px, calc(100vw - 2rem));
            }

            .stack {
                display: block;
            }

            .stack > .gs-form-group {
                margin-top: 0;
                margin-bottom: 0;
            }

            .stack > .gs-form-group + .gs-form-group {
                margin-top: var(--gs-basic-spacing, 10px);
            }

            .inline-link {
                appearance: none;
                background: none;
                border: 0;
                color: inherit;
                cursor: pointer;
                font: inherit;
                padding: 0;
                text-decoration: underline;
            }
        `];constructor(){super(),this.sampleView=null,this.intentPipeline=null,this.source=null,this.columnInput=``,this.groupPath=``,this._loading=!1,this._error=``,this._preview=null,this._columnPlaceholder=Fb,this._availableColumnCount=void 0,this._columnSearchIndex=new Pb([],e=>e.id),this._previewVersion=0,this._sourceContextVersion=0,this._previewQueryKey=``,this._alignmentIssue=null,this._showAlignmentDetails=!1,this._columnValidationEnabled=!1,this._form=new ff(this),this._form.defineField(`columns`,{valueKey:`columnInput`,validate:()=>this.#m()}),this._form.defineField(`group`,{valueKey:`groupPath`,validate:()=>null}),this.dialogTitle=`Import metadata from source`}willUpdate(e){this.sampleView&&this.source&&(e.has(`sampleView`)||e.has(`source`))&&this.#e()}renderBody(){if(!this.sampleView||!this.source)throw Error(`Import metadata dialog requires SampleView and a metadata source.`);let e=this._preview?.readiness?.blocking,t=this._alignmentIssue,n=typeof this._availableColumnCount==`number`?`Columns to import (`+String(this._availableColumnCount)+` available)`:`Columns to import`;return j`
            <div class="stack">
                <div class="gs-alert info">
                    ${P(Bn).node[0]}
                    <div>
                        Import one or more metadata columns by searching,
                        selecting, or pasting column ids.
                    </div>
                </div>

                ${t?j`<div
                              class="gs-alert ${t.severity===`error`?`danger`:t.severity}"
                          >
                              ${P(t.severity===`info`?Bn:t.severity===`warning`?Nn:Gn).node[0]}
                              <span>
                                  ${t.summary}${t.details?this._showAlignmentDetails?j` ${t.details}`:j` <button
                                                    class="inline-link"
                                                    type="button"
                                                    @click=${e=>this.#d(e)}
                                                >
                                                    Show the problems
                                                </button>`:k}
                              </span>
                          </div>`:k}
                ${this._error?j`<div class="gs-alert danger">
                              ${P(Gn).node[0]}
                              <span>${this._error}</span>
                          </div>`:k}

                <div class="gs-form-group">
                    <div class="label">${n}</div>
                    <gs-multi-select
                        id="columnInput"
                        autofocus
                        class=${this._form.error(`columns`)?`is-invalid`:``}
                        .debounceMs=${50}
                        .selectedValues=${Mb(this.columnInput)}
                        .placeholder=${this._columnPlaceholder}
                        .search=${e=>this.#o(e)}
                        .allowUnknown=${!0}
                        .commitDelimiters=${Lb}
                        .maxSuggestions=${Ib}
                        aria-invalid=${this._form.error(`columns`)?`true`:`false`}
                        @focusin=${()=>this.#n()}
                        @change=${e=>this.#r(e)}
                    ></gs-multi-select>
                    ${this._form.feedback(`columns`)}
                </div>

                <div class="gs-form-group">
                    <label for="groupPath">Group path (optional)</label>
                    <input
                        id="groupPath"
                        type="text"
                        ${pf(this._form,`group`)}
                    />
                </div>

                ${e?.overLimit?j`<div class="gs-alert danger">
                              Import exceeds the hard limit of 100 columns.
                          </div>`:k}
            </div>
        `}renderButtons(){let e=this.#f();return[this.makeCloseButton(`Cancel`),this.makeButton(`Import`,()=>this.#p(),{iconDef:un,isPrimary:!0,disabled:!e})]}async#e(){if(!this.sampleView||!this.source)throw Error(`Import metadata dialog requires SampleView and a metadata source.`);this._previewVersion++,this._error=``,this._preview=null,this._alignmentIssue=null,this._showAlignmentDetails=!1,this._columnValidationEnabled=!1,this._columnSearchIndex.replace([]);let e=this.source.name??this.source.id??`source`;this.dialogTitle=j`Import metadata from
            <em>${e}</em> source`,this.groupPath=this.source.groupPath??``;try{await this.sampleView.runCohortOperation(()=>Promise.all([this.#c(),this.#s()]))}catch(e){this._error=String(e)}}#t(){if(!this.sampleView||!this.source)throw Error(`Import metadata dialog requires SampleView and a metadata source.`);return $h(this.sampleView).getAdapter(this.source)}#n(){this._columnValidationEnabled=!0}#r(e){let t=e;this.#i(t.values)}async#i(e){let t=Mb(e.join(`
`));this.columnInput=t.join(`
`);try{await this.sampleView.runCohortOperation(()=>this.#s())}catch(e){this._error=String(e)}}#a(){(this._columnValidationEnabled||this._form.error(`columns`))&&this._form.revalidate(`columns`)}async#o(e){let t=e.trim();return Array.from(this._columnSearchIndex.searchByPrefix(t),e=>e.id)}async#s(){if(!this.sampleView||!this.source)return;let e=++this._previewVersion,t=Mb(this.columnInput),n=this.#g(t);if(t.length===0){let e=Nb({queries:t,resolved:{columnIds:[],missing:[],ambiguous:[]}});this._preview={readiness:e},this._previewQueryKey=n,this._error=``,this.#a()}else try{let r=await(await this.#t()).resolveColumns(t);if(e!==this._previewVersion)return;let i=Nb({queries:t,resolved:r});this._preview={readiness:i},this._previewQueryKey=n,this._error=``,this.#a()}catch(t){if(e!==this._previewVersion)return;this._error=String(t),this._preview=null,this._previewQueryKey=``,this.#a()}}#c(){if(!this.sampleView||!this.source)return;let e=++this._sourceContextVersion,t=this.#t(),n=t.then(e=>e.listColumns()).then(t=>{e===this._sourceContextVersion&&this.#l(t)}).catch(()=>{e===this._sourceContextVersion&&(this._columnPlaceholder=Fb,this._availableColumnCount=void 0,this._columnSearchIndex.replace([]))}),r=t.then(e=>e.listSampleIds()).then(t=>{e===this._sourceContextVersion&&(this.#u(t),this._showAlignmentDetails=!1)}).catch(t=>{e===this._sourceContextVersion&&(this._alignmentIssue={severity:`error`,summary:`Could not validate sample-id alignment: `+String(t)},this._showAlignmentDetails=!1)});return Promise.all([n,r])}#l(e){this._columnSearchIndex.replace(e),this._availableColumnCount=e.length,this._columnPlaceholder=Fb,this.updateComplete.then(()=>{this.renderRoot.querySelector(`#columnInput`)?.refreshSuggestions()})}#u(e){if(!this.sampleView)return;let t=this.sampleView.sampleHierarchy.sampleData?.ids;if(!t){this._alignmentIssue={severity:`error`,summary:`Could not validate sample-id alignment: Sample data has not been initialized.`};return}let n=cr(t,e.map(e=>({sample:e})));this._alignmentIssue=Rb(n,e=>this.#v(e))}#d(e){e.preventDefault(),this._showAlignmentDetails=!0}#f(){if(this._loading||this._form.hasErrors()||this._alignmentIssue?.severity===`error`)return!1;let e=Mb(this.columnInput);if(e.length===0||!this.source)return!1;if(this.#h(e)&&this._preview){let e=this._preview.readiness.blocking;if(e.noResolvableColumns||e.overLimit)return!1}return!0}async#p(){if(!this.sampleView||!this.intentPipeline)throw Error(`Import metadata dialog requires SampleView and IntentPipeline.`);try{return await this.sampleView.runCohortOperation(async()=>{if(this._columnValidationEnabled=!0,await this.#s(),this._form.validateAll()||!this.#f()||!this.source)return!0;this._loading=!0,this._error=``;let e={columnIds:this._preview.readiness.resolved.columnIds};return this.source.id&&(e.sourceId=this.source.id),e.groupPath=this.groupPath.trim(),await this.intentPipeline.submit(this.sampleView.actions.addMetadataFromSource(e)),this.finish({ok:!0}),!1})}catch(e){return this._error=String(e),this._loading=!1,!0}}#m(){let e=Mb(this.columnInput);if(e.length===0)return this._columnValidationEnabled?`Enter at least one column id.`:null;let t=this._preview?.readiness;if(!t||!this.#h(e))return null;let n=t.blocking;if(n.overLimit)return`Import exceeds the hard limit of 100 columns.`;if(n.noResolvableColumns)return`No matching columns were found.`;let r=[...t.warnings.missing,...t.warnings.ambiguous];return r.length>0?`Columns not found: `+this.#_(r)+`. Fix the list before importing.`:null}#h(e){return this._previewQueryKey===this.#g(e)}#g(e){return e.join(`
`)}#_(e){let t=Array.from(new Set(e));return t.length<=8?t.join(`, `):t.slice(0,8).join(`, `)+` and `+String(t.length-8)+` more`}#v(e,t=3){let n=Array.from(e);return n.length===0?``:n.length<=t?` (e.g. `+n.join(`, `)+`)`:` (e.g. `+n.slice(0,t).join(`, `)+` and `+String(n.length-t)+` more)`}};customElements.define(`gs-import-metadata-source-dialog`,zb);function Bb(e,t,n){if(e.disposed)return Promise.resolve({ok:!1});if(!n)throw Error(`Import metadata dialog requires a metadata source.`);return L(`gs-import-metadata-source-dialog`,r=>{r.sampleView=e,r.intentPipeline=t,r.source=n,r._columnValidationEnabled=!1,r._form.reset()})}var Vb=class{async createImportMenuItem(e,t){if(!e||!t)return;let n;try{n=await this.#e(e)}catch(t){if(e.disposed)return;I(`Could not load metadata sources: `+String(t),{title:`Warning`,type:`warning`});return}if(!(e.disposed||n.length===0)){if(n.length===1){let r=n[0];return{label:j`Import metadata from
                    <em>${r.label}</em> source`,icon:Rn,callback:()=>Bb(e,t,r.source)}}return{label:`Import metadata from source`,icon:Rn,submenu:n.map(n=>({label:n.label,callback:()=>{n.source.id?Bb(e,t,n.source):I(`Metadata source "`+n.label+`" is missing "id". Source ids are required when multiple metadata sources are configured.`,{title:`Warning`,type:`warning`})}}))}}}async#e(e){return(await $h(e).getSources()).filter(e=>e.backend.backend!==`data`||Hh(e)!==`*`).map((e,t)=>({source:e,label:e.name??e.id??`Source `+String(t+1)}))}},Hb=class extends M{#e;#t;#n=null;#r=Xy();#i=new Vb;constructor(){super(),this.subscriptionController=new nb(this),this.style.display=`none`}connectedCallback(){super.connectedCallback(),this.dispatchEvent(cb(`app`,e=>{this.#e=e})),this.subscriptionController.addUnsubscribeCallback(Op(this.#e.store,e=>e.lifecycle,()=>this.#a())),this.subscriptionController.addUnsubscribeCallback(Op(this.#e.store,e=>e.viewSettings,()=>this.requestUpdate())),this.#a()}disconnectedCallback(){this.#o(),super.disconnectedCallback()}createRenderRoot(){return this}#a(){let{appInitialized:e}=this.#e.store.getState().lifecycle;this.#o(),e&&(this.#u(),this.requestUpdate(),this.style.display=this.#t?`block`:`none`)}#o(){Kd(this.#r.value)&&qd(),this.#n&&this.#c()}#s(e,t,n){let r=e.target.checked;e.stopPropagation(),(!n||r)&&(this.#e.viewVisibility.setOverride(t,n||r!==t.isVisibleInSpec()?r:void 0),this.#c(),this.requestUpdate(),this.#f())}#c(){this.#n=null,this.#e.genomeSpy.viewRoot.context.highlightView(null)}#l(){this.#e.viewVisibility.restoreChoices(void 0),this.#f()}#u(){let e=this.#e.genomeSpy.viewRoot;if(!e)return;let t=[];Mt(e,e=>{t.push(e)});let n=t.filter(Gb).map(t=>[...t.getDataAncestors()].filter(t=>t===e||Gb(t)).reverse());this.#t=n.length?lb(n):void 0}#d(){let e=this.#e.genomeSpy.viewRoot;if(!e||!this.#t)return[];let{keys:t,radioGroups:n}=this.#e.viewVisibility,r=[],i=(a,o=-1)=>{let s=a.item,c=s.visibilityIsExpression||s.isLocallyVisible(),l=t.get(s),u=n.get(l),d=!!(u&&u.members.length>1),f=[];s!==e&&Ub(s)&&f.push(...Wb(s,!0)),s instanceof Rp&&(f.length&&f.push({type:`divider`}),f.push({label:`Sample metadata`,type:`header`},{type:`divider`},{label:`Upload custom metadata`,icon:ln,callback:()=>this.#h()}));let p;if(s instanceof Rp){let e=f.slice();p=async()=>{let t=await this.#i.createImportMenuItem(this.#e.getSampleView(),this.#e.intentPipeline);return t?[...e,t]:e}}else f.length&&(p=()=>f);if(o>=0){let e=s.getTitleText()??s.name??``,t=!c&&a.children.length>0?e+`...`:e,n=s.visibilityIsExpression?void 0:j` <label
                          class="checkbox"
                          @mouseover=${e=>this.#m(e,s)}
                          @mouseout=${e=>this.#m(e,s)}
                      >
                          <input
                              data-control-key=${`${l??e}:visibility`}
                              style=${`margin-left: ${o*1.5}em;`}
                              type=${d?`radio`:`checkbox`}
                              name=${d?u.groupKey:k}
                              ?disabled=${!l||!I_(s)}
                              .checked=${Ti(c)}
                              @change=${e=>this.#s(e,s,d)}
                          />${t}
                      </label>`;r.push({label:e,key:l??e,customContent:n,submenu:p})}if(c){o++;for(let e of a.children)i(e,o)}},a=this.#t.children.length||!this.#t.item.explicitName?-1:0;return i(this.#t,a),r}#f(){this.#u();let e=this.#e.genomeSpy.viewRoot,t=this.#d(),n=[];e&&Ub(e)&&n.push({label:`Parameters`,submenu:()=>Wb(e,!1)}),t.length&&(n.length&&n.push({type:`divider`}),n.push({label:`View visibility`,type:`header`},{label:`Restore defaults`,callback:this.#e.viewVisibility.hasChoices?()=>this.#l():void 0},{type:`divider`},...t)),Wd({items:n,mode:`controls`,label:`View settings`},this.#r.value,`bottom-start`)}#p(){Kd(this.#r.value)?qd():this.#f()}render(){return j`
            <div class="dropdown bookmark-dropdown">
                <button
                    ${$y(this.#r)}
                    class="tool-btn"
                    title="View settings"
                    aria-haspopup="dialog"
                    aria-expanded="false"
                    @click=${this.#p.bind(this)}
                >
                    ${P(En).node[0]}
                </button>
            </div>
        `}#m(e,t){e.type==`mouseover`?(this.#n=t,this.#e.genomeSpy.viewRoot.context.highlightView(t)):(this.#n===t&&(this.#n=null),this.#e.genomeSpy.viewRoot.context.highlightView(null))}#h(){let e=this.#e.getSampleView();if(e)bb(e,this.closest(`.genome-spy-app`));else throw Error(`Cannot upload metadata without SampleView`)}},Ub=e=>[...e.paramRuntime.paramConfigs.values()].some(e=>dt(e)&&e.bind),Wb=(e,t)=>{let n=[];return t&&n.push({label:`Parameters`,type:`header`},{type:`divider`}),n.push({customContent:j`<div class="gs-input-binding">
            ${c(e.paramRuntime)}
        </div>`}),n},Gb=e=>I_(e)&&!!e.explicitName||Ub(e)||e instanceof Rp;customElements.define(`genome-spy-view-visibility`,Hb);var Kb=class extends M{constructor(){super(),this.provenance=void 0,this._subscriptions=new nb(this)}connectedCallback(){super.connectedCallback();let e=this.provenance.store.subscribe(()=>{let e=document.activeElement;this.requestUpdate();let t=this.querySelector(`button[title='Provenance']`);t instanceof HTMLElement&&Kd(t)&&(this.#t(t),e instanceof HTMLButtonElement&&this.contains(e)&&this.updateComplete.then(()=>{e.disabled&&(document.activeElement===e||document.activeElement===document.body)&&Kd(t)&&t.focus()}))});this._subscriptions.addUnsubscribeCallback(e)}createRenderRoot(){return this}#e(){let e=[];return this.provenance.getFullActionHistory().forEach((t,n)=>{if(!t)return;let r=fg(t),i=r?void 0:this.provenance.getActionInfo(t);(r||i)&&e.push({label:r?`Initial state`:i.provenanceTitle??i.title,icon:r?In:i.icon??Hn,current:n===this.provenance.getCurrentIndex(),callback:()=>this.provenance.activateState(t.provenanceId)})}),e}#t(e){Wd({items:this.#e(),mode:`command`,label:`Provenance`,interactionBoundary:this},e)}render(){return j`
            <div
                class="btn-group"
                @click=${e=>e.stopPropagation()}
            >
                <button
                    class="tool-btn"
                    title="Undo (Z)"
                    ?disabled=${!this.provenance.isUndoable()}
                    @click=${()=>this.provenance.undo()}
                >
                    ${P(On).node[0]}
                </button>
                ${j`
            <div class="provenance-dropdown">
                <button
                    class="tool-btn"
                    title="Provenance"
                    ?disabled=${this.provenance.isEmpty()}
                    aria-haspopup="menu"
                    aria-expanded="false"
                    @click=${e=>{let t=e.currentTarget;Kd(t)?qd():this.#t(t)}}
                >
                    ${P(jn).node[0]}
                </button>
            </div>
        `}
                <button
                    class="tool-btn"
                    title="Redo"
                    ?disabled=${!this.provenance.isRedoable()}
                    @click=${()=>this.provenance.redo()}
                >
                    ${P(er).node[0]}
                </button>
            </div>
        `}};customElements.define(`genome-spy-provenance-buttons`,Kb);var qb={AElig:`Æ`,AMP:`&`,Aacute:`Á`,Abreve:`Ă`,Acirc:`Â`,Acy:`А`,Afr:`𝔄`,Agrave:`À`,Alpha:`Α`,Amacr:`Ā`,And:`⩓`,Aogon:`Ą`,Aopf:`𝔸`,ApplyFunction:`⁡`,Aring:`Å`,Ascr:`𝒜`,Assign:`≔`,Atilde:`Ã`,Auml:`Ä`,Backslash:`∖`,Barv:`⫧`,Barwed:`⌆`,Bcy:`Б`,Because:`∵`,Bernoullis:`ℬ`,Beta:`Β`,Bfr:`𝔅`,Bopf:`𝔹`,Breve:`˘`,Bscr:`ℬ`,Bumpeq:`≎`,CHcy:`Ч`,COPY:`©`,Cacute:`Ć`,Cap:`⋒`,CapitalDifferentialD:`ⅅ`,Cayleys:`ℭ`,Ccaron:`Č`,Ccedil:`Ç`,Ccirc:`Ĉ`,Cconint:`∰`,Cdot:`Ċ`,Cedilla:`¸`,CenterDot:`·`,Cfr:`ℭ`,Chi:`Χ`,CircleDot:`⊙`,CircleMinus:`⊖`,CirclePlus:`⊕`,CircleTimes:`⊗`,ClockwiseContourIntegral:`∲`,CloseCurlyDoubleQuote:`”`,CloseCurlyQuote:`’`,Colon:`∷`,Colone:`⩴`,Congruent:`≡`,Conint:`∯`,ContourIntegral:`∮`,Copf:`ℂ`,Coproduct:`∐`,CounterClockwiseContourIntegral:`∳`,Cross:`⨯`,Cscr:`𝒞`,Cup:`⋓`,CupCap:`≍`,DD:`ⅅ`,DDotrahd:`⤑`,DJcy:`Ђ`,DScy:`Ѕ`,DZcy:`Џ`,Dagger:`‡`,Darr:`↡`,Dashv:`⫤`,Dcaron:`Ď`,Dcy:`Д`,Del:`∇`,Delta:`Δ`,Dfr:`𝔇`,DiacriticalAcute:`´`,DiacriticalDot:`˙`,DiacriticalDoubleAcute:`˝`,DiacriticalGrave:"`",DiacriticalTilde:`˜`,Diamond:`⋄`,DifferentialD:`ⅆ`,Dopf:`𝔻`,Dot:`¨`,DotDot:`⃜`,DotEqual:`≐`,DoubleContourIntegral:`∯`,DoubleDot:`¨`,DoubleDownArrow:`⇓`,DoubleLeftArrow:`⇐`,DoubleLeftRightArrow:`⇔`,DoubleLeftTee:`⫤`,DoubleLongLeftArrow:`⟸`,DoubleLongLeftRightArrow:`⟺`,DoubleLongRightArrow:`⟹`,DoubleRightArrow:`⇒`,DoubleRightTee:`⊨`,DoubleUpArrow:`⇑`,DoubleUpDownArrow:`⇕`,DoubleVerticalBar:`∥`,DownArrow:`↓`,DownArrowBar:`⤓`,DownArrowUpArrow:`⇵`,DownBreve:`̑`,DownLeftRightVector:`⥐`,DownLeftTeeVector:`⥞`,DownLeftVector:`↽`,DownLeftVectorBar:`⥖`,DownRightTeeVector:`⥟`,DownRightVector:`⇁`,DownRightVectorBar:`⥗`,DownTee:`⊤`,DownTeeArrow:`↧`,Downarrow:`⇓`,Dscr:`𝒟`,Dstrok:`Đ`,ENG:`Ŋ`,ETH:`Ð`,Eacute:`É`,Ecaron:`Ě`,Ecirc:`Ê`,Ecy:`Э`,Edot:`Ė`,Efr:`𝔈`,Egrave:`È`,Element:`∈`,Emacr:`Ē`,EmptySmallSquare:`◻`,EmptyVerySmallSquare:`▫`,Eogon:`Ę`,Eopf:`𝔼`,Epsilon:`Ε`,Equal:`⩵`,EqualTilde:`≂`,Equilibrium:`⇌`,Escr:`ℰ`,Esim:`⩳`,Eta:`Η`,Euml:`Ë`,Exists:`∃`,ExponentialE:`ⅇ`,Fcy:`Ф`,Ffr:`𝔉`,FilledSmallSquare:`◼`,FilledVerySmallSquare:`▪`,Fopf:`𝔽`,ForAll:`∀`,Fouriertrf:`ℱ`,Fscr:`ℱ`,GJcy:`Ѓ`,GT:`>`,Gamma:`Γ`,Gammad:`Ϝ`,Gbreve:`Ğ`,Gcedil:`Ģ`,Gcirc:`Ĝ`,Gcy:`Г`,Gdot:`Ġ`,Gfr:`𝔊`,Gg:`⋙`,Gopf:`𝔾`,GreaterEqual:`≥`,GreaterEqualLess:`⋛`,GreaterFullEqual:`≧`,GreaterGreater:`⪢`,GreaterLess:`≷`,GreaterSlantEqual:`⩾`,GreaterTilde:`≳`,Gscr:`𝒢`,Gt:`≫`,HARDcy:`Ъ`,Hacek:`ˇ`,Hat:`^`,Hcirc:`Ĥ`,Hfr:`ℌ`,HilbertSpace:`ℋ`,Hopf:`ℍ`,HorizontalLine:`─`,Hscr:`ℋ`,Hstrok:`Ħ`,HumpDownHump:`≎`,HumpEqual:`≏`,IEcy:`Е`,IJlig:`Ĳ`,IOcy:`Ё`,Iacute:`Í`,Icirc:`Î`,Icy:`И`,Idot:`İ`,Ifr:`ℑ`,Igrave:`Ì`,Im:`ℑ`,Imacr:`Ī`,ImaginaryI:`ⅈ`,Implies:`⇒`,Int:`∬`,Integral:`∫`,Intersection:`⋂`,InvisibleComma:`⁣`,InvisibleTimes:`⁢`,Iogon:`Į`,Iopf:`𝕀`,Iota:`Ι`,Iscr:`ℐ`,Itilde:`Ĩ`,Iukcy:`І`,Iuml:`Ï`,Jcirc:`Ĵ`,Jcy:`Й`,Jfr:`𝔍`,Jopf:`𝕁`,Jscr:`𝒥`,Jsercy:`Ј`,Jukcy:`Є`,KHcy:`Х`,KJcy:`Ќ`,Kappa:`Κ`,Kcedil:`Ķ`,Kcy:`К`,Kfr:`𝔎`,Kopf:`𝕂`,Kscr:`𝒦`,LJcy:`Љ`,LT:`<`,Lacute:`Ĺ`,Lambda:`Λ`,Lang:`⟪`,Laplacetrf:`ℒ`,Larr:`↞`,Lcaron:`Ľ`,Lcedil:`Ļ`,Lcy:`Л`,LeftAngleBracket:`⟨`,LeftArrow:`←`,LeftArrowBar:`⇤`,LeftArrowRightArrow:`⇆`,LeftCeiling:`⌈`,LeftDoubleBracket:`⟦`,LeftDownTeeVector:`⥡`,LeftDownVector:`⇃`,LeftDownVectorBar:`⥙`,LeftFloor:`⌊`,LeftRightArrow:`↔`,LeftRightVector:`⥎`,LeftTee:`⊣`,LeftTeeArrow:`↤`,LeftTeeVector:`⥚`,LeftTriangle:`⊲`,LeftTriangleBar:`⧏`,LeftTriangleEqual:`⊴`,LeftUpDownVector:`⥑`,LeftUpTeeVector:`⥠`,LeftUpVector:`↿`,LeftUpVectorBar:`⥘`,LeftVector:`↼`,LeftVectorBar:`⥒`,Leftarrow:`⇐`,Leftrightarrow:`⇔`,LessEqualGreater:`⋚`,LessFullEqual:`≦`,LessGreater:`≶`,LessLess:`⪡`,LessSlantEqual:`⩽`,LessTilde:`≲`,Lfr:`𝔏`,Ll:`⋘`,Lleftarrow:`⇚`,Lmidot:`Ŀ`,LongLeftArrow:`⟵`,LongLeftRightArrow:`⟷`,LongRightArrow:`⟶`,Longleftarrow:`⟸`,Longleftrightarrow:`⟺`,Longrightarrow:`⟹`,Lopf:`𝕃`,LowerLeftArrow:`↙`,LowerRightArrow:`↘`,Lscr:`ℒ`,Lsh:`↰`,Lstrok:`Ł`,Lt:`≪`,Map:`⤅`,Mcy:`М`,MediumSpace:` `,Mellintrf:`ℳ`,Mfr:`𝔐`,MinusPlus:`∓`,Mopf:`𝕄`,Mscr:`ℳ`,Mu:`Μ`,NJcy:`Њ`,Nacute:`Ń`,Ncaron:`Ň`,Ncedil:`Ņ`,Ncy:`Н`,NegativeMediumSpace:`​`,NegativeThickSpace:`​`,NegativeThinSpace:`​`,NegativeVeryThinSpace:`​`,NestedGreaterGreater:`≫`,NestedLessLess:`≪`,NewLine:`
`,Nfr:`𝔑`,NoBreak:`⁠`,NonBreakingSpace:`\xA0`,Nopf:`ℕ`,Not:`⫬`,NotCongruent:`≢`,NotCupCap:`≭`,NotDoubleVerticalBar:`∦`,NotElement:`∉`,NotEqual:`≠`,NotEqualTilde:`≂̸`,NotExists:`∄`,NotGreater:`≯`,NotGreaterEqual:`≱`,NotGreaterFullEqual:`≧̸`,NotGreaterGreater:`≫̸`,NotGreaterLess:`≹`,NotGreaterSlantEqual:`⩾̸`,NotGreaterTilde:`≵`,NotHumpDownHump:`≎̸`,NotHumpEqual:`≏̸`,NotLeftTriangle:`⋪`,NotLeftTriangleBar:`⧏̸`,NotLeftTriangleEqual:`⋬`,NotLess:`≮`,NotLessEqual:`≰`,NotLessGreater:`≸`,NotLessLess:`≪̸`,NotLessSlantEqual:`⩽̸`,NotLessTilde:`≴`,NotNestedGreaterGreater:`⪢̸`,NotNestedLessLess:`⪡̸`,NotPrecedes:`⊀`,NotPrecedesEqual:`⪯̸`,NotPrecedesSlantEqual:`⋠`,NotReverseElement:`∌`,NotRightTriangle:`⋫`,NotRightTriangleBar:`⧐̸`,NotRightTriangleEqual:`⋭`,NotSquareSubset:`⊏̸`,NotSquareSubsetEqual:`⋢`,NotSquareSuperset:`⊐̸`,NotSquareSupersetEqual:`⋣`,NotSubset:`⊂⃒`,NotSubsetEqual:`⊈`,NotSucceeds:`⊁`,NotSucceedsEqual:`⪰̸`,NotSucceedsSlantEqual:`⋡`,NotSucceedsTilde:`≿̸`,NotSuperset:`⊃⃒`,NotSupersetEqual:`⊉`,NotTilde:`≁`,NotTildeEqual:`≄`,NotTildeFullEqual:`≇`,NotTildeTilde:`≉`,NotVerticalBar:`∤`,Nscr:`𝒩`,Ntilde:`Ñ`,Nu:`Ν`,OElig:`Œ`,Oacute:`Ó`,Ocirc:`Ô`,Ocy:`О`,Odblac:`Ő`,Ofr:`𝔒`,Ograve:`Ò`,Omacr:`Ō`,Omega:`Ω`,Omicron:`Ο`,Oopf:`𝕆`,OpenCurlyDoubleQuote:`“`,OpenCurlyQuote:`‘`,Or:`⩔`,Oscr:`𝒪`,Oslash:`Ø`,Otilde:`Õ`,Otimes:`⨷`,Ouml:`Ö`,OverBar:`‾`,OverBrace:`⏞`,OverBracket:`⎴`,OverParenthesis:`⏜`,PartialD:`∂`,Pcy:`П`,Pfr:`𝔓`,Phi:`Φ`,Pi:`Π`,PlusMinus:`±`,Poincareplane:`ℌ`,Popf:`ℙ`,Pr:`⪻`,Precedes:`≺`,PrecedesEqual:`⪯`,PrecedesSlantEqual:`≼`,PrecedesTilde:`≾`,Prime:`″`,Product:`∏`,Proportion:`∷`,Proportional:`∝`,Pscr:`𝒫`,Psi:`Ψ`,QUOT:`"`,Qfr:`𝔔`,Qopf:`ℚ`,Qscr:`𝒬`,RBarr:`⤐`,REG:`®`,Racute:`Ŕ`,Rang:`⟫`,Rarr:`↠`,Rarrtl:`⤖`,Rcaron:`Ř`,Rcedil:`Ŗ`,Rcy:`Р`,Re:`ℜ`,ReverseElement:`∋`,ReverseEquilibrium:`⇋`,ReverseUpEquilibrium:`⥯`,Rfr:`ℜ`,Rho:`Ρ`,RightAngleBracket:`⟩`,RightArrow:`→`,RightArrowBar:`⇥`,RightArrowLeftArrow:`⇄`,RightCeiling:`⌉`,RightDoubleBracket:`⟧`,RightDownTeeVector:`⥝`,RightDownVector:`⇂`,RightDownVectorBar:`⥕`,RightFloor:`⌋`,RightTee:`⊢`,RightTeeArrow:`↦`,RightTeeVector:`⥛`,RightTriangle:`⊳`,RightTriangleBar:`⧐`,RightTriangleEqual:`⊵`,RightUpDownVector:`⥏`,RightUpTeeVector:`⥜`,RightUpVector:`↾`,RightUpVectorBar:`⥔`,RightVector:`⇀`,RightVectorBar:`⥓`,Rightarrow:`⇒`,Ropf:`ℝ`,RoundImplies:`⥰`,Rrightarrow:`⇛`,Rscr:`ℛ`,Rsh:`↱`,RuleDelayed:`⧴`,SHCHcy:`Щ`,SHcy:`Ш`,SOFTcy:`Ь`,Sacute:`Ś`,Sc:`⪼`,Scaron:`Š`,Scedil:`Ş`,Scirc:`Ŝ`,Scy:`С`,Sfr:`𝔖`,ShortDownArrow:`↓`,ShortLeftArrow:`←`,ShortRightArrow:`→`,ShortUpArrow:`↑`,Sigma:`Σ`,SmallCircle:`∘`,Sopf:`𝕊`,Sqrt:`√`,Square:`□`,SquareIntersection:`⊓`,SquareSubset:`⊏`,SquareSubsetEqual:`⊑`,SquareSuperset:`⊐`,SquareSupersetEqual:`⊒`,SquareUnion:`⊔`,Sscr:`𝒮`,Star:`⋆`,Sub:`⋐`,Subset:`⋐`,SubsetEqual:`⊆`,Succeeds:`≻`,SucceedsEqual:`⪰`,SucceedsSlantEqual:`≽`,SucceedsTilde:`≿`,SuchThat:`∋`,Sum:`∑`,Sup:`⋑`,Superset:`⊃`,SupersetEqual:`⊇`,Supset:`⋑`,THORN:`Þ`,TRADE:`™`,TSHcy:`Ћ`,TScy:`Ц`,Tab:`	`,Tau:`Τ`,Tcaron:`Ť`,Tcedil:`Ţ`,Tcy:`Т`,Tfr:`𝔗`,Therefore:`∴`,Theta:`Θ`,ThickSpace:`  `,ThinSpace:` `,Tilde:`∼`,TildeEqual:`≃`,TildeFullEqual:`≅`,TildeTilde:`≈`,Topf:`𝕋`,TripleDot:`⃛`,Tscr:`𝒯`,Tstrok:`Ŧ`,Uacute:`Ú`,Uarr:`↟`,Uarrocir:`⥉`,Ubrcy:`Ў`,Ubreve:`Ŭ`,Ucirc:`Û`,Ucy:`У`,Udblac:`Ű`,Ufr:`𝔘`,Ugrave:`Ù`,Umacr:`Ū`,UnderBar:`_`,UnderBrace:`⏟`,UnderBracket:`⎵`,UnderParenthesis:`⏝`,Union:`⋃`,UnionPlus:`⊎`,Uogon:`Ų`,Uopf:`𝕌`,UpArrow:`↑`,UpArrowBar:`⤒`,UpArrowDownArrow:`⇅`,UpDownArrow:`↕`,UpEquilibrium:`⥮`,UpTee:`⊥`,UpTeeArrow:`↥`,Uparrow:`⇑`,Updownarrow:`⇕`,UpperLeftArrow:`↖`,UpperRightArrow:`↗`,Upsi:`ϒ`,Upsilon:`Υ`,Uring:`Ů`,Uscr:`𝒰`,Utilde:`Ũ`,Uuml:`Ü`,VDash:`⊫`,Vbar:`⫫`,Vcy:`В`,Vdash:`⊩`,Vdashl:`⫦`,Vee:`⋁`,Verbar:`‖`,Vert:`‖`,VerticalBar:`∣`,VerticalLine:`|`,VerticalSeparator:`❘`,VerticalTilde:`≀`,VeryThinSpace:` `,Vfr:`𝔙`,Vopf:`𝕍`,Vscr:`𝒱`,Vvdash:`⊪`,Wcirc:`Ŵ`,Wedge:`⋀`,Wfr:`𝔚`,Wopf:`𝕎`,Wscr:`𝒲`,Xfr:`𝔛`,Xi:`Ξ`,Xopf:`𝕏`,Xscr:`𝒳`,YAcy:`Я`,YIcy:`Ї`,YUcy:`Ю`,Yacute:`Ý`,Ycirc:`Ŷ`,Ycy:`Ы`,Yfr:`𝔜`,Yopf:`𝕐`,Yscr:`𝒴`,Yuml:`Ÿ`,ZHcy:`Ж`,Zacute:`Ź`,Zcaron:`Ž`,Zcy:`З`,Zdot:`Ż`,ZeroWidthSpace:`​`,Zeta:`Ζ`,Zfr:`ℨ`,Zopf:`ℤ`,Zscr:`𝒵`,aacute:`á`,abreve:`ă`,ac:`∾`,acE:`∾̳`,acd:`∿`,acirc:`â`,acute:`´`,acy:`а`,aelig:`æ`,af:`⁡`,afr:`𝔞`,agrave:`à`,alefsym:`ℵ`,aleph:`ℵ`,alpha:`α`,amacr:`ā`,amalg:`⨿`,amp:`&`,and:`∧`,andand:`⩕`,andd:`⩜`,andslope:`⩘`,andv:`⩚`,ang:`∠`,ange:`⦤`,angle:`∠`,angmsd:`∡`,angmsdaa:`⦨`,angmsdab:`⦩`,angmsdac:`⦪`,angmsdad:`⦫`,angmsdae:`⦬`,angmsdaf:`⦭`,angmsdag:`⦮`,angmsdah:`⦯`,angrt:`∟`,angrtvb:`⊾`,angrtvbd:`⦝`,angsph:`∢`,angst:`Å`,angzarr:`⍼`,aogon:`ą`,aopf:`𝕒`,ap:`≈`,apE:`⩰`,apacir:`⩯`,ape:`≊`,apid:`≋`,apos:`'`,approx:`≈`,approxeq:`≊`,aring:`å`,ascr:`𝒶`,ast:`*`,asymp:`≈`,asympeq:`≍`,atilde:`ã`,auml:`ä`,awconint:`∳`,awint:`⨑`,bNot:`⫭`,backcong:`≌`,backepsilon:`϶`,backprime:`‵`,backsim:`∽`,backsimeq:`⋍`,barvee:`⊽`,barwed:`⌅`,barwedge:`⌅`,bbrk:`⎵`,bbrktbrk:`⎶`,bcong:`≌`,bcy:`б`,bdquo:`„`,becaus:`∵`,because:`∵`,bemptyv:`⦰`,bepsi:`϶`,bernou:`ℬ`,beta:`β`,beth:`ℶ`,between:`≬`,bfr:`𝔟`,bigcap:`⋂`,bigcirc:`◯`,bigcup:`⋃`,bigodot:`⨀`,bigoplus:`⨁`,bigotimes:`⨂`,bigsqcup:`⨆`,bigstar:`★`,bigtriangledown:`▽`,bigtriangleup:`△`,biguplus:`⨄`,bigvee:`⋁`,bigwedge:`⋀`,bkarow:`⤍`,blacklozenge:`⧫`,blacksquare:`▪`,blacktriangle:`▴`,blacktriangledown:`▾`,blacktriangleleft:`◂`,blacktriangleright:`▸`,blank:`␣`,blk12:`▒`,blk14:`░`,blk34:`▓`,block:`█`,bne:`=⃥`,bnequiv:`≡⃥`,bnot:`⌐`,bopf:`𝕓`,bot:`⊥`,bottom:`⊥`,bowtie:`⋈`,boxDL:`╗`,boxDR:`╔`,boxDl:`╖`,boxDr:`╓`,boxH:`═`,boxHD:`╦`,boxHU:`╩`,boxHd:`╤`,boxHu:`╧`,boxUL:`╝`,boxUR:`╚`,boxUl:`╜`,boxUr:`╙`,boxV:`║`,boxVH:`╬`,boxVL:`╣`,boxVR:`╠`,boxVh:`╫`,boxVl:`╢`,boxVr:`╟`,boxbox:`⧉`,boxdL:`╕`,boxdR:`╒`,boxdl:`┐`,boxdr:`┌`,boxh:`─`,boxhD:`╥`,boxhU:`╨`,boxhd:`┬`,boxhu:`┴`,boxminus:`⊟`,boxplus:`⊞`,boxtimes:`⊠`,boxuL:`╛`,boxuR:`╘`,boxul:`┘`,boxur:`└`,boxv:`│`,boxvH:`╪`,boxvL:`╡`,boxvR:`╞`,boxvh:`┼`,boxvl:`┤`,boxvr:`├`,bprime:`‵`,breve:`˘`,brvbar:`¦`,bscr:`𝒷`,bsemi:`⁏`,bsim:`∽`,bsime:`⋍`,bsol:`\\`,bsolb:`⧅`,bsolhsub:`⟈`,bull:`•`,bullet:`•`,bump:`≎`,bumpE:`⪮`,bumpe:`≏`,bumpeq:`≏`,cacute:`ć`,cap:`∩`,capand:`⩄`,capbrcup:`⩉`,capcap:`⩋`,capcup:`⩇`,capdot:`⩀`,caps:`∩︀`,caret:`⁁`,caron:`ˇ`,ccaps:`⩍`,ccaron:`č`,ccedil:`ç`,ccirc:`ĉ`,ccups:`⩌`,ccupssm:`⩐`,cdot:`ċ`,cedil:`¸`,cemptyv:`⦲`,cent:`¢`,centerdot:`·`,cfr:`𝔠`,chcy:`ч`,check:`✓`,checkmark:`✓`,chi:`χ`,cir:`○`,cirE:`⧃`,circ:`ˆ`,circeq:`≗`,circlearrowleft:`↺`,circlearrowright:`↻`,circledR:`®`,circledS:`Ⓢ`,circledast:`⊛`,circledcirc:`⊚`,circleddash:`⊝`,cire:`≗`,cirfnint:`⨐`,cirmid:`⫯`,cirscir:`⧂`,clubs:`♣`,clubsuit:`♣`,colon:`:`,colone:`≔`,coloneq:`≔`,comma:`,`,commat:`@`,comp:`∁`,compfn:`∘`,complement:`∁`,complexes:`ℂ`,cong:`≅`,congdot:`⩭`,conint:`∮`,copf:`𝕔`,coprod:`∐`,copy:`©`,copysr:`℗`,crarr:`↵`,cross:`✗`,cscr:`𝒸`,csub:`⫏`,csube:`⫑`,csup:`⫐`,csupe:`⫒`,ctdot:`⋯`,cudarrl:`⤸`,cudarrr:`⤵`,cuepr:`⋞`,cuesc:`⋟`,cularr:`↶`,cularrp:`⤽`,cup:`∪`,cupbrcap:`⩈`,cupcap:`⩆`,cupcup:`⩊`,cupdot:`⊍`,cupor:`⩅`,cups:`∪︀`,curarr:`↷`,curarrm:`⤼`,curlyeqprec:`⋞`,curlyeqsucc:`⋟`,curlyvee:`⋎`,curlywedge:`⋏`,curren:`¤`,curvearrowleft:`↶`,curvearrowright:`↷`,cuvee:`⋎`,cuwed:`⋏`,cwconint:`∲`,cwint:`∱`,cylcty:`⌭`,dArr:`⇓`,dHar:`⥥`,dagger:`†`,daleth:`ℸ`,darr:`↓`,dash:`‐`,dashv:`⊣`,dbkarow:`⤏`,dblac:`˝`,dcaron:`ď`,dcy:`д`,dd:`ⅆ`,ddagger:`‡`,ddarr:`⇊`,ddotseq:`⩷`,deg:`°`,delta:`δ`,demptyv:`⦱`,dfisht:`⥿`,dfr:`𝔡`,dharl:`⇃`,dharr:`⇂`,diam:`⋄`,diamond:`⋄`,diamondsuit:`♦`,diams:`♦`,die:`¨`,digamma:`ϝ`,disin:`⋲`,div:`÷`,divide:`÷`,divideontimes:`⋇`,divonx:`⋇`,djcy:`ђ`,dlcorn:`⌞`,dlcrop:`⌍`,dollar:`$`,dopf:`𝕕`,dot:`˙`,doteq:`≐`,doteqdot:`≑`,dotminus:`∸`,dotplus:`∔`,dotsquare:`⊡`,doublebarwedge:`⌆`,downarrow:`↓`,downdownarrows:`⇊`,downharpoonleft:`⇃`,downharpoonright:`⇂`,drbkarow:`⤐`,drcorn:`⌟`,drcrop:`⌌`,dscr:`𝒹`,dscy:`ѕ`,dsol:`⧶`,dstrok:`đ`,dtdot:`⋱`,dtri:`▿`,dtrif:`▾`,duarr:`⇵`,duhar:`⥯`,dwangle:`⦦`,dzcy:`џ`,dzigrarr:`⟿`,eDDot:`⩷`,eDot:`≑`,eacute:`é`,easter:`⩮`,ecaron:`ě`,ecir:`≖`,ecirc:`ê`,ecolon:`≕`,ecy:`э`,edot:`ė`,ee:`ⅇ`,efDot:`≒`,efr:`𝔢`,eg:`⪚`,egrave:`è`,egs:`⪖`,egsdot:`⪘`,el:`⪙`,elinters:`⏧`,ell:`ℓ`,els:`⪕`,elsdot:`⪗`,emacr:`ē`,empty:`∅`,emptyset:`∅`,emptyv:`∅`,emsp13:` `,emsp14:` `,emsp:` `,eng:`ŋ`,ensp:` `,eogon:`ę`,eopf:`𝕖`,epar:`⋕`,eparsl:`⧣`,eplus:`⩱`,epsi:`ε`,epsilon:`ε`,epsiv:`ϵ`,eqcirc:`≖`,eqcolon:`≕`,eqsim:`≂`,eqslantgtr:`⪖`,eqslantless:`⪕`,equals:`=`,equest:`≟`,equiv:`≡`,equivDD:`⩸`,eqvparsl:`⧥`,erDot:`≓`,erarr:`⥱`,escr:`ℯ`,esdot:`≐`,esim:`≂`,eta:`η`,eth:`ð`,euml:`ë`,euro:`€`,excl:`!`,exist:`∃`,expectation:`ℰ`,exponentiale:`ⅇ`,fallingdotseq:`≒`,fcy:`ф`,female:`♀`,ffilig:`ﬃ`,fflig:`ﬀ`,ffllig:`ﬄ`,ffr:`𝔣`,filig:`ﬁ`,fjlig:`fj`,flat:`♭`,fllig:`ﬂ`,fltns:`▱`,fnof:`ƒ`,fopf:`𝕗`,forall:`∀`,fork:`⋔`,forkv:`⫙`,fpartint:`⨍`,frac12:`½`,frac13:`⅓`,frac14:`¼`,frac15:`⅕`,frac16:`⅙`,frac18:`⅛`,frac23:`⅔`,frac25:`⅖`,frac34:`¾`,frac35:`⅗`,frac38:`⅜`,frac45:`⅘`,frac56:`⅚`,frac58:`⅝`,frac78:`⅞`,frasl:`⁄`,frown:`⌢`,fscr:`𝒻`,gE:`≧`,gEl:`⪌`,gacute:`ǵ`,gamma:`γ`,gammad:`ϝ`,gap:`⪆`,gbreve:`ğ`,gcirc:`ĝ`,gcy:`г`,gdot:`ġ`,ge:`≥`,gel:`⋛`,geq:`≥`,geqq:`≧`,geqslant:`⩾`,ges:`⩾`,gescc:`⪩`,gesdot:`⪀`,gesdoto:`⪂`,gesdotol:`⪄`,gesl:`⋛︀`,gesles:`⪔`,gfr:`𝔤`,gg:`≫`,ggg:`⋙`,gimel:`ℷ`,gjcy:`ѓ`,gl:`≷`,glE:`⪒`,gla:`⪥`,glj:`⪤`,gnE:`≩`,gnap:`⪊`,gnapprox:`⪊`,gne:`⪈`,gneq:`⪈`,gneqq:`≩`,gnsim:`⋧`,gopf:`𝕘`,grave:"`",gscr:`ℊ`,gsim:`≳`,gsime:`⪎`,gsiml:`⪐`,gt:`>`,gtcc:`⪧`,gtcir:`⩺`,gtdot:`⋗`,gtlPar:`⦕`,gtquest:`⩼`,gtrapprox:`⪆`,gtrarr:`⥸`,gtrdot:`⋗`,gtreqless:`⋛`,gtreqqless:`⪌`,gtrless:`≷`,gtrsim:`≳`,gvertneqq:`≩︀`,gvnE:`≩︀`,hArr:`⇔`,hairsp:` `,half:`½`,hamilt:`ℋ`,hardcy:`ъ`,harr:`↔`,harrcir:`⥈`,harrw:`↭`,hbar:`ℏ`,hcirc:`ĥ`,hearts:`♥`,heartsuit:`♥`,hellip:`…`,hercon:`⊹`,hfr:`𝔥`,hksearow:`⤥`,hkswarow:`⤦`,hoarr:`⇿`,homtht:`∻`,hookleftarrow:`↩`,hookrightarrow:`↪`,hopf:`𝕙`,horbar:`―`,hscr:`𝒽`,hslash:`ℏ`,hstrok:`ħ`,hybull:`⁃`,hyphen:`‐`,iacute:`í`,ic:`⁣`,icirc:`î`,icy:`и`,iecy:`е`,iexcl:`¡`,iff:`⇔`,ifr:`𝔦`,igrave:`ì`,ii:`ⅈ`,iiiint:`⨌`,iiint:`∭`,iinfin:`⧜`,iiota:`℩`,ijlig:`ĳ`,imacr:`ī`,image:`ℑ`,imagline:`ℐ`,imagpart:`ℑ`,imath:`ı`,imof:`⊷`,imped:`Ƶ`,in:`∈`,incare:`℅`,infin:`∞`,infintie:`⧝`,inodot:`ı`,int:`∫`,intcal:`⊺`,integers:`ℤ`,intercal:`⊺`,intlarhk:`⨗`,intprod:`⨼`,iocy:`ё`,iogon:`į`,iopf:`𝕚`,iota:`ι`,iprod:`⨼`,iquest:`¿`,iscr:`𝒾`,isin:`∈`,isinE:`⋹`,isindot:`⋵`,isins:`⋴`,isinsv:`⋳`,isinv:`∈`,it:`⁢`,itilde:`ĩ`,iukcy:`і`,iuml:`ï`,jcirc:`ĵ`,jcy:`й`,jfr:`𝔧`,jmath:`ȷ`,jopf:`𝕛`,jscr:`𝒿`,jsercy:`ј`,jukcy:`є`,kappa:`κ`,kappav:`ϰ`,kcedil:`ķ`,kcy:`к`,kfr:`𝔨`,kgreen:`ĸ`,khcy:`х`,kjcy:`ќ`,kopf:`𝕜`,kscr:`𝓀`,lAarr:`⇚`,lArr:`⇐`,lAtail:`⤛`,lBarr:`⤎`,lE:`≦`,lEg:`⪋`,lHar:`⥢`,lacute:`ĺ`,laemptyv:`⦴`,lagran:`ℒ`,lambda:`λ`,lang:`⟨`,langd:`⦑`,langle:`⟨`,lap:`⪅`,laquo:`«`,larr:`←`,larrb:`⇤`,larrbfs:`⤟`,larrfs:`⤝`,larrhk:`↩`,larrlp:`↫`,larrpl:`⤹`,larrsim:`⥳`,larrtl:`↢`,lat:`⪫`,latail:`⤙`,late:`⪭`,lates:`⪭︀`,lbarr:`⤌`,lbbrk:`❲`,lbrace:`{`,lbrack:`[`,lbrke:`⦋`,lbrksld:`⦏`,lbrkslu:`⦍`,lcaron:`ľ`,lcedil:`ļ`,lceil:`⌈`,lcub:`{`,lcy:`л`,ldca:`⤶`,ldquo:`“`,ldquor:`„`,ldrdhar:`⥧`,ldrushar:`⥋`,ldsh:`↲`,le:`≤`,leftarrow:`←`,leftarrowtail:`↢`,leftharpoondown:`↽`,leftharpoonup:`↼`,leftleftarrows:`⇇`,leftrightarrow:`↔`,leftrightarrows:`⇆`,leftrightharpoons:`⇋`,leftrightsquigarrow:`↭`,leftthreetimes:`⋋`,leg:`⋚`,leq:`≤`,leqq:`≦`,leqslant:`⩽`,les:`⩽`,lescc:`⪨`,lesdot:`⩿`,lesdoto:`⪁`,lesdotor:`⪃`,lesg:`⋚︀`,lesges:`⪓`,lessapprox:`⪅`,lessdot:`⋖`,lesseqgtr:`⋚`,lesseqqgtr:`⪋`,lessgtr:`≶`,lesssim:`≲`,lfisht:`⥼`,lfloor:`⌊`,lfr:`𝔩`,lg:`≶`,lgE:`⪑`,lhard:`↽`,lharu:`↼`,lharul:`⥪`,lhblk:`▄`,ljcy:`љ`,ll:`≪`,llarr:`⇇`,llcorner:`⌞`,llhard:`⥫`,lltri:`◺`,lmidot:`ŀ`,lmoust:`⎰`,lmoustache:`⎰`,lnE:`≨`,lnap:`⪉`,lnapprox:`⪉`,lne:`⪇`,lneq:`⪇`,lneqq:`≨`,lnsim:`⋦`,loang:`⟬`,loarr:`⇽`,lobrk:`⟦`,longleftarrow:`⟵`,longleftrightarrow:`⟷`,longmapsto:`⟼`,longrightarrow:`⟶`,looparrowleft:`↫`,looparrowright:`↬`,lopar:`⦅`,lopf:`𝕝`,loplus:`⨭`,lotimes:`⨴`,lowast:`∗`,lowbar:`_`,loz:`◊`,lozenge:`◊`,lozf:`⧫`,lpar:`(`,lparlt:`⦓`,lrarr:`⇆`,lrcorner:`⌟`,lrhar:`⇋`,lrhard:`⥭`,lrm:`‎`,lrtri:`⊿`,lsaquo:`‹`,lscr:`𝓁`,lsh:`↰`,lsim:`≲`,lsime:`⪍`,lsimg:`⪏`,lsqb:`[`,lsquo:`‘`,lsquor:`‚`,lstrok:`ł`,lt:`<`,ltcc:`⪦`,ltcir:`⩹`,ltdot:`⋖`,lthree:`⋋`,ltimes:`⋉`,ltlarr:`⥶`,ltquest:`⩻`,ltrPar:`⦖`,ltri:`◃`,ltrie:`⊴`,ltrif:`◂`,lurdshar:`⥊`,luruhar:`⥦`,lvertneqq:`≨︀`,lvnE:`≨︀`,mDDot:`∺`,macr:`¯`,male:`♂`,malt:`✠`,maltese:`✠`,map:`↦`,mapsto:`↦`,mapstodown:`↧`,mapstoleft:`↤`,mapstoup:`↥`,marker:`▮`,mcomma:`⨩`,mcy:`м`,mdash:`—`,measuredangle:`∡`,mfr:`𝔪`,mho:`℧`,micro:`µ`,mid:`∣`,midast:`*`,midcir:`⫰`,middot:`·`,minus:`−`,minusb:`⊟`,minusd:`∸`,minusdu:`⨪`,mlcp:`⫛`,mldr:`…`,mnplus:`∓`,models:`⊧`,mopf:`𝕞`,mp:`∓`,mscr:`𝓂`,mstpos:`∾`,mu:`μ`,multimap:`⊸`,mumap:`⊸`,nGg:`⋙̸`,nGt:`≫⃒`,nGtv:`≫̸`,nLeftarrow:`⇍`,nLeftrightarrow:`⇎`,nLl:`⋘̸`,nLt:`≪⃒`,nLtv:`≪̸`,nRightarrow:`⇏`,nVDash:`⊯`,nVdash:`⊮`,nabla:`∇`,nacute:`ń`,nang:`∠⃒`,nap:`≉`,napE:`⩰̸`,napid:`≋̸`,napos:`ŉ`,napprox:`≉`,natur:`♮`,natural:`♮`,naturals:`ℕ`,nbsp:`\xA0`,nbump:`≎̸`,nbumpe:`≏̸`,ncap:`⩃`,ncaron:`ň`,ncedil:`ņ`,ncong:`≇`,ncongdot:`⩭̸`,ncup:`⩂`,ncy:`н`,ndash:`–`,ne:`≠`,neArr:`⇗`,nearhk:`⤤`,nearr:`↗`,nearrow:`↗`,nedot:`≐̸`,nequiv:`≢`,nesear:`⤨`,nesim:`≂̸`,nexist:`∄`,nexists:`∄`,nfr:`𝔫`,ngE:`≧̸`,nge:`≱`,ngeq:`≱`,ngeqq:`≧̸`,ngeqslant:`⩾̸`,nges:`⩾̸`,ngsim:`≵`,ngt:`≯`,ngtr:`≯`,nhArr:`⇎`,nharr:`↮`,nhpar:`⫲`,ni:`∋`,nis:`⋼`,nisd:`⋺`,niv:`∋`,njcy:`њ`,nlArr:`⇍`,nlE:`≦̸`,nlarr:`↚`,nldr:`‥`,nle:`≰`,nleftarrow:`↚`,nleftrightarrow:`↮`,nleq:`≰`,nleqq:`≦̸`,nleqslant:`⩽̸`,nles:`⩽̸`,nless:`≮`,nlsim:`≴`,nlt:`≮`,nltri:`⋪`,nltrie:`⋬`,nmid:`∤`,nopf:`𝕟`,not:`¬`,notin:`∉`,notinE:`⋹̸`,notindot:`⋵̸`,notinva:`∉`,notinvb:`⋷`,notinvc:`⋶`,notni:`∌`,notniva:`∌`,notnivb:`⋾`,notnivc:`⋽`,npar:`∦`,nparallel:`∦`,nparsl:`⫽⃥`,npart:`∂̸`,npolint:`⨔`,npr:`⊀`,nprcue:`⋠`,npre:`⪯̸`,nprec:`⊀`,npreceq:`⪯̸`,nrArr:`⇏`,nrarr:`↛`,nrarrc:`⤳̸`,nrarrw:`↝̸`,nrightarrow:`↛`,nrtri:`⋫`,nrtrie:`⋭`,nsc:`⊁`,nsccue:`⋡`,nsce:`⪰̸`,nscr:`𝓃`,nshortmid:`∤`,nshortparallel:`∦`,nsim:`≁`,nsime:`≄`,nsimeq:`≄`,nsmid:`∤`,nspar:`∦`,nsqsube:`⋢`,nsqsupe:`⋣`,nsub:`⊄`,nsubE:`⫅̸`,nsube:`⊈`,nsubset:`⊂⃒`,nsubseteq:`⊈`,nsubseteqq:`⫅̸`,nsucc:`⊁`,nsucceq:`⪰̸`,nsup:`⊅`,nsupE:`⫆̸`,nsupe:`⊉`,nsupset:`⊃⃒`,nsupseteq:`⊉`,nsupseteqq:`⫆̸`,ntgl:`≹`,ntilde:`ñ`,ntlg:`≸`,ntriangleleft:`⋪`,ntrianglelefteq:`⋬`,ntriangleright:`⋫`,ntrianglerighteq:`⋭`,nu:`ν`,num:`#`,numero:`№`,numsp:` `,nvDash:`⊭`,nvHarr:`⤄`,nvap:`≍⃒`,nvdash:`⊬`,nvge:`≥⃒`,nvgt:`>⃒`,nvinfin:`⧞`,nvlArr:`⤂`,nvle:`≤⃒`,nvlt:`<⃒`,nvltrie:`⊴⃒`,nvrArr:`⤃`,nvrtrie:`⊵⃒`,nvsim:`∼⃒`,nwArr:`⇖`,nwarhk:`⤣`,nwarr:`↖`,nwarrow:`↖`,nwnear:`⤧`,oS:`Ⓢ`,oacute:`ó`,oast:`⊛`,ocir:`⊚`,ocirc:`ô`,ocy:`о`,odash:`⊝`,odblac:`ő`,odiv:`⨸`,odot:`⊙`,odsold:`⦼`,oelig:`œ`,ofcir:`⦿`,ofr:`𝔬`,ogon:`˛`,ograve:`ò`,ogt:`⧁`,ohbar:`⦵`,ohm:`Ω`,oint:`∮`,olarr:`↺`,olcir:`⦾`,olcross:`⦻`,oline:`‾`,olt:`⧀`,omacr:`ō`,omega:`ω`,omicron:`ο`,omid:`⦶`,ominus:`⊖`,oopf:`𝕠`,opar:`⦷`,operp:`⦹`,oplus:`⊕`,or:`∨`,orarr:`↻`,ord:`⩝`,order:`ℴ`,orderof:`ℴ`,ordf:`ª`,ordm:`º`,origof:`⊶`,oror:`⩖`,orslope:`⩗`,orv:`⩛`,oscr:`ℴ`,oslash:`ø`,osol:`⊘`,otilde:`õ`,otimes:`⊗`,otimesas:`⨶`,ouml:`ö`,ovbar:`⌽`,par:`∥`,para:`¶`,parallel:`∥`,parsim:`⫳`,parsl:`⫽`,part:`∂`,pcy:`п`,percnt:`%`,period:`.`,permil:`‰`,perp:`⊥`,pertenk:`‱`,pfr:`𝔭`,phi:`φ`,phiv:`ϕ`,phmmat:`ℳ`,phone:`☎`,pi:`π`,pitchfork:`⋔`,piv:`ϖ`,planck:`ℏ`,planckh:`ℎ`,plankv:`ℏ`,plus:`+`,plusacir:`⨣`,plusb:`⊞`,pluscir:`⨢`,plusdo:`∔`,plusdu:`⨥`,pluse:`⩲`,plusmn:`±`,plussim:`⨦`,plustwo:`⨧`,pm:`±`,pointint:`⨕`,popf:`𝕡`,pound:`£`,pr:`≺`,prE:`⪳`,prap:`⪷`,prcue:`≼`,pre:`⪯`,prec:`≺`,precapprox:`⪷`,preccurlyeq:`≼`,preceq:`⪯`,precnapprox:`⪹`,precneqq:`⪵`,precnsim:`⋨`,precsim:`≾`,prime:`′`,primes:`ℙ`,prnE:`⪵`,prnap:`⪹`,prnsim:`⋨`,prod:`∏`,profalar:`⌮`,profline:`⌒`,profsurf:`⌓`,prop:`∝`,propto:`∝`,prsim:`≾`,prurel:`⊰`,pscr:`𝓅`,psi:`ψ`,puncsp:` `,qfr:`𝔮`,qint:`⨌`,qopf:`𝕢`,qprime:`⁗`,qscr:`𝓆`,quaternions:`ℍ`,quatint:`⨖`,quest:`?`,questeq:`≟`,quot:`"`,rAarr:`⇛`,rArr:`⇒`,rAtail:`⤜`,rBarr:`⤏`,rHar:`⥤`,race:`∽̱`,racute:`ŕ`,radic:`√`,raemptyv:`⦳`,rang:`⟩`,rangd:`⦒`,range:`⦥`,rangle:`⟩`,raquo:`»`,rarr:`→`,rarrap:`⥵`,rarrb:`⇥`,rarrbfs:`⤠`,rarrc:`⤳`,rarrfs:`⤞`,rarrhk:`↪`,rarrlp:`↬`,rarrpl:`⥅`,rarrsim:`⥴`,rarrtl:`↣`,rarrw:`↝`,ratail:`⤚`,ratio:`∶`,rationals:`ℚ`,rbarr:`⤍`,rbbrk:`❳`,rbrace:`}`,rbrack:`]`,rbrke:`⦌`,rbrksld:`⦎`,rbrkslu:`⦐`,rcaron:`ř`,rcedil:`ŗ`,rceil:`⌉`,rcub:`}`,rcy:`р`,rdca:`⤷`,rdldhar:`⥩`,rdquo:`”`,rdquor:`”`,rdsh:`↳`,real:`ℜ`,realine:`ℛ`,realpart:`ℜ`,reals:`ℝ`,rect:`▭`,reg:`®`,rfisht:`⥽`,rfloor:`⌋`,rfr:`𝔯`,rhard:`⇁`,rharu:`⇀`,rharul:`⥬`,rho:`ρ`,rhov:`ϱ`,rightarrow:`→`,rightarrowtail:`↣`,rightharpoondown:`⇁`,rightharpoonup:`⇀`,rightleftarrows:`⇄`,rightleftharpoons:`⇌`,rightrightarrows:`⇉`,rightsquigarrow:`↝`,rightthreetimes:`⋌`,ring:`˚`,risingdotseq:`≓`,rlarr:`⇄`,rlhar:`⇌`,rlm:`‏`,rmoust:`⎱`,rmoustache:`⎱`,rnmid:`⫮`,roang:`⟭`,roarr:`⇾`,robrk:`⟧`,ropar:`⦆`,ropf:`𝕣`,roplus:`⨮`,rotimes:`⨵`,rpar:`)`,rpargt:`⦔`,rppolint:`⨒`,rrarr:`⇉`,rsaquo:`›`,rscr:`𝓇`,rsh:`↱`,rsqb:`]`,rsquo:`’`,rsquor:`’`,rthree:`⋌`,rtimes:`⋊`,rtri:`▹`,rtrie:`⊵`,rtrif:`▸`,rtriltri:`⧎`,ruluhar:`⥨`,rx:`℞`,sacute:`ś`,sbquo:`‚`,sc:`≻`,scE:`⪴`,scap:`⪸`,scaron:`š`,sccue:`≽`,sce:`⪰`,scedil:`ş`,scirc:`ŝ`,scnE:`⪶`,scnap:`⪺`,scnsim:`⋩`,scpolint:`⨓`,scsim:`≿`,scy:`с`,sdot:`⋅`,sdotb:`⊡`,sdote:`⩦`,seArr:`⇘`,searhk:`⤥`,searr:`↘`,searrow:`↘`,sect:`§`,semi:`;`,seswar:`⤩`,setminus:`∖`,setmn:`∖`,sext:`✶`,sfr:`𝔰`,sfrown:`⌢`,sharp:`♯`,shchcy:`щ`,shcy:`ш`,shortmid:`∣`,shortparallel:`∥`,shy:`­`,sigma:`σ`,sigmaf:`ς`,sigmav:`ς`,sim:`∼`,simdot:`⩪`,sime:`≃`,simeq:`≃`,simg:`⪞`,simgE:`⪠`,siml:`⪝`,simlE:`⪟`,simne:`≆`,simplus:`⨤`,simrarr:`⥲`,slarr:`←`,smallsetminus:`∖`,smashp:`⨳`,smeparsl:`⧤`,smid:`∣`,smile:`⌣`,smt:`⪪`,smte:`⪬`,smtes:`⪬︀`,softcy:`ь`,sol:`/`,solb:`⧄`,solbar:`⌿`,sopf:`𝕤`,spades:`♠`,spadesuit:`♠`,spar:`∥`,sqcap:`⊓`,sqcaps:`⊓︀`,sqcup:`⊔`,sqcups:`⊔︀`,sqsub:`⊏`,sqsube:`⊑`,sqsubset:`⊏`,sqsubseteq:`⊑`,sqsup:`⊐`,sqsupe:`⊒`,sqsupset:`⊐`,sqsupseteq:`⊒`,squ:`□`,square:`□`,squarf:`▪`,squf:`▪`,srarr:`→`,sscr:`𝓈`,ssetmn:`∖`,ssmile:`⌣`,sstarf:`⋆`,star:`☆`,starf:`★`,straightepsilon:`ϵ`,straightphi:`ϕ`,strns:`¯`,sub:`⊂`,subE:`⫅`,subdot:`⪽`,sube:`⊆`,subedot:`⫃`,submult:`⫁`,subnE:`⫋`,subne:`⊊`,subplus:`⪿`,subrarr:`⥹`,subset:`⊂`,subseteq:`⊆`,subseteqq:`⫅`,subsetneq:`⊊`,subsetneqq:`⫋`,subsim:`⫇`,subsub:`⫕`,subsup:`⫓`,succ:`≻`,succapprox:`⪸`,succcurlyeq:`≽`,succeq:`⪰`,succnapprox:`⪺`,succneqq:`⪶`,succnsim:`⋩`,succsim:`≿`,sum:`∑`,sung:`♪`,sup1:`¹`,sup2:`²`,sup3:`³`,sup:`⊃`,supE:`⫆`,supdot:`⪾`,supdsub:`⫘`,supe:`⊇`,supedot:`⫄`,suphsol:`⟉`,suphsub:`⫗`,suplarr:`⥻`,supmult:`⫂`,supnE:`⫌`,supne:`⊋`,supplus:`⫀`,supset:`⊃`,supseteq:`⊇`,supseteqq:`⫆`,supsetneq:`⊋`,supsetneqq:`⫌`,supsim:`⫈`,supsub:`⫔`,supsup:`⫖`,swArr:`⇙`,swarhk:`⤦`,swarr:`↙`,swarrow:`↙`,swnwar:`⤪`,szlig:`ß`,target:`⌖`,tau:`τ`,tbrk:`⎴`,tcaron:`ť`,tcedil:`ţ`,tcy:`т`,tdot:`⃛`,telrec:`⌕`,tfr:`𝔱`,there4:`∴`,therefore:`∴`,theta:`θ`,thetasym:`ϑ`,thetav:`ϑ`,thickapprox:`≈`,thicksim:`∼`,thinsp:` `,thkap:`≈`,thksim:`∼`,thorn:`þ`,tilde:`˜`,times:`×`,timesb:`⊠`,timesbar:`⨱`,timesd:`⨰`,tint:`∭`,toea:`⤨`,top:`⊤`,topbot:`⌶`,topcir:`⫱`,topf:`𝕥`,topfork:`⫚`,tosa:`⤩`,tprime:`‴`,trade:`™`,triangle:`▵`,triangledown:`▿`,triangleleft:`◃`,trianglelefteq:`⊴`,triangleq:`≜`,triangleright:`▹`,trianglerighteq:`⊵`,tridot:`◬`,trie:`≜`,triminus:`⨺`,triplus:`⨹`,trisb:`⧍`,tritime:`⨻`,trpezium:`⏢`,tscr:`𝓉`,tscy:`ц`,tshcy:`ћ`,tstrok:`ŧ`,twixt:`≬`,twoheadleftarrow:`↞`,twoheadrightarrow:`↠`,uArr:`⇑`,uHar:`⥣`,uacute:`ú`,uarr:`↑`,ubrcy:`ў`,ubreve:`ŭ`,ucirc:`û`,ucy:`у`,udarr:`⇅`,udblac:`ű`,udhar:`⥮`,ufisht:`⥾`,ufr:`𝔲`,ugrave:`ù`,uharl:`↿`,uharr:`↾`,uhblk:`▀`,ulcorn:`⌜`,ulcorner:`⌜`,ulcrop:`⌏`,ultri:`◸`,umacr:`ū`,uml:`¨`,uogon:`ų`,uopf:`𝕦`,uparrow:`↑`,updownarrow:`↕`,upharpoonleft:`↿`,upharpoonright:`↾`,uplus:`⊎`,upsi:`υ`,upsih:`ϒ`,upsilon:`υ`,upuparrows:`⇈`,urcorn:`⌝`,urcorner:`⌝`,urcrop:`⌎`,uring:`ů`,urtri:`◹`,uscr:`𝓊`,utdot:`⋰`,utilde:`ũ`,utri:`▵`,utrif:`▴`,uuarr:`⇈`,uuml:`ü`,uwangle:`⦧`,vArr:`⇕`,vBar:`⫨`,vBarv:`⫩`,vDash:`⊨`,vangrt:`⦜`,varepsilon:`ϵ`,varkappa:`ϰ`,varnothing:`∅`,varphi:`ϕ`,varpi:`ϖ`,varpropto:`∝`,varr:`↕`,varrho:`ϱ`,varsigma:`ς`,varsubsetneq:`⊊︀`,varsubsetneqq:`⫋︀`,varsupsetneq:`⊋︀`,varsupsetneqq:`⫌︀`,vartheta:`ϑ`,vartriangleleft:`⊲`,vartriangleright:`⊳`,vcy:`в`,vdash:`⊢`,vee:`∨`,veebar:`⊻`,veeeq:`≚`,vellip:`⋮`,verbar:`|`,vert:`|`,vfr:`𝔳`,vltri:`⊲`,vnsub:`⊂⃒`,vnsup:`⊃⃒`,vopf:`𝕧`,vprop:`∝`,vrtri:`⊳`,vscr:`𝓋`,vsubnE:`⫋︀`,vsubne:`⊊︀`,vsupnE:`⫌︀`,vsupne:`⊋︀`,vzigzag:`⦚`,wcirc:`ŵ`,wedbar:`⩟`,wedge:`∧`,wedgeq:`≙`,weierp:`℘`,wfr:`𝔴`,wopf:`𝕨`,wp:`℘`,wr:`≀`,wreath:`≀`,wscr:`𝓌`,xcap:`⋂`,xcirc:`◯`,xcup:`⋃`,xdtri:`▽`,xfr:`𝔵`,xhArr:`⟺`,xharr:`⟷`,xi:`ξ`,xlArr:`⟸`,xlarr:`⟵`,xmap:`⟼`,xnis:`⋻`,xodot:`⨀`,xopf:`𝕩`,xoplus:`⨁`,xotime:`⨂`,xrArr:`⟹`,xrarr:`⟶`,xscr:`𝓍`,xsqcup:`⨆`,xuplus:`⨄`,xutri:`△`,xvee:`⋁`,xwedge:`⋀`,yacute:`ý`,yacy:`я`,ycirc:`ŷ`,ycy:`ы`,yen:`¥`,yfr:`𝔶`,yicy:`ї`,yopf:`𝕪`,yscr:`𝓎`,yucy:`ю`,yuml:`ÿ`,zacute:`ź`,zcaron:`ž`,zcy:`з`,zdot:`ż`,zeetrf:`ℨ`,zeta:`ζ`,zfr:`𝔷`,zhcy:`ж`,zigrarr:`⇝`,zopf:`𝕫`,zscr:`𝓏`,zwj:`‍`,zwnj:`‌`},Jb={}.hasOwnProperty;function Yb(e){return Jb.call(qb,e)?qb[e]:!1}var Xb=class extends Error{name=`Assertion`;code=`ERR_ASSERTION`;constructor(e,t,n,r,i){super(e),Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor),this.actual=t,this.expected=n,this.generated=i,this.operator=r}};function U(e,t){Zb(!!e,!1,!0,`ok`,`Expected value to be truthy`,t)}function Zb(e,t,n,r,i,a){if(!e)throw a instanceof Error?a:new Xb(a||i,t,n,r,!a)}var W={carriageReturn:-5,lineFeed:-4,carriageReturnLineFeed:-3,horizontalTab:-2,virtualSpace:-1,eof:null,nul:0,soh:1,stx:2,etx:3,eot:4,enq:5,ack:6,bel:7,bs:8,ht:9,lf:10,vt:11,ff:12,cr:13,so:14,si:15,dle:16,dc1:17,dc2:18,dc3:19,dc4:20,nak:21,syn:22,etb:23,can:24,em:25,sub:26,esc:27,fs:28,gs:29,rs:30,us:31,space:32,exclamationMark:33,quotationMark:34,numberSign:35,dollarSign:36,percentSign:37,ampersand:38,apostrophe:39,leftParenthesis:40,rightParenthesis:41,asterisk:42,plusSign:43,comma:44,dash:45,dot:46,slash:47,digit0:48,digit1:49,digit2:50,digit3:51,digit4:52,digit5:53,digit6:54,digit7:55,digit8:56,digit9:57,colon:58,semicolon:59,lessThan:60,equalsTo:61,greaterThan:62,questionMark:63,atSign:64,uppercaseA:65,uppercaseB:66,uppercaseC:67,uppercaseD:68,uppercaseE:69,uppercaseF:70,uppercaseG:71,uppercaseH:72,uppercaseI:73,uppercaseJ:74,uppercaseK:75,uppercaseL:76,uppercaseM:77,uppercaseN:78,uppercaseO:79,uppercaseP:80,uppercaseQ:81,uppercaseR:82,uppercaseS:83,uppercaseT:84,uppercaseU:85,uppercaseV:86,uppercaseW:87,uppercaseX:88,uppercaseY:89,uppercaseZ:90,leftSquareBracket:91,backslash:92,rightSquareBracket:93,caret:94,underscore:95,graveAccent:96,lowercaseA:97,lowercaseB:98,lowercaseC:99,lowercaseD:100,lowercaseE:101,lowercaseF:102,lowercaseG:103,lowercaseH:104,lowercaseI:105,lowercaseJ:106,lowercaseK:107,lowercaseL:108,lowercaseM:109,lowercaseN:110,lowercaseO:111,lowercaseP:112,lowercaseQ:113,lowercaseR:114,lowercaseS:115,lowercaseT:116,lowercaseU:117,lowercaseV:118,lowercaseW:119,lowercaseX:120,lowercaseY:121,lowercaseZ:122,leftCurlyBrace:123,verticalBar:124,rightCurlyBrace:125,tilde:126,del:127,byteOrderMarker:65279,replacementCharacter:65533},G={attentionSideAfter:2,attentionSideBefore:1,atxHeadingOpeningFenceSizeMax:6,autolinkDomainSizeMax:63,autolinkSchemeSizeMax:32,cdataOpeningString:`CDATA[`,characterGroupPunctuation:2,characterGroupWhitespace:1,characterReferenceDecimalSizeMax:7,characterReferenceHexadecimalSizeMax:6,characterReferenceNamedSizeMax:31,codeFencedSequenceSizeMin:3,contentTypeContent:`content`,contentTypeDocument:`document`,contentTypeFlow:`flow`,contentTypeString:`string`,contentTypeText:`text`,hardBreakPrefixSizeMin:2,htmlBasic:6,htmlCdata:5,htmlComment:2,htmlComplete:7,htmlDeclaration:4,htmlInstruction:3,htmlRawSizeMax:8,htmlRaw:1,linkResourceDestinationBalanceMax:32,linkReferenceSizeMax:999,listItemValueSizeMax:10,numericBaseDecimal:10,numericBaseHexadecimal:16,tabSize:4,thematicBreakMarkerCountMin:3,v8MaxSafeChunkSize:1e4},K={data:`data`,whitespace:`whitespace`,lineEnding:`lineEnding`,lineEndingBlank:`lineEndingBlank`,linePrefix:`linePrefix`,lineSuffix:`lineSuffix`,atxHeading:`atxHeading`,atxHeadingSequence:`atxHeadingSequence`,atxHeadingText:`atxHeadingText`,autolink:`autolink`,autolinkEmail:`autolinkEmail`,autolinkMarker:`autolinkMarker`,autolinkProtocol:`autolinkProtocol`,characterEscape:`characterEscape`,characterEscapeValue:`characterEscapeValue`,characterReference:`characterReference`,characterReferenceMarker:`characterReferenceMarker`,characterReferenceMarkerNumeric:`characterReferenceMarkerNumeric`,characterReferenceMarkerHexadecimal:`characterReferenceMarkerHexadecimal`,characterReferenceValue:`characterReferenceValue`,codeFenced:`codeFenced`,codeFencedFence:`codeFencedFence`,codeFencedFenceSequence:`codeFencedFenceSequence`,codeFencedFenceInfo:`codeFencedFenceInfo`,codeFencedFenceMeta:`codeFencedFenceMeta`,codeFlowValue:`codeFlowValue`,codeIndented:`codeIndented`,codeText:`codeText`,codeTextData:`codeTextData`,codeTextPadding:`codeTextPadding`,codeTextSequence:`codeTextSequence`,content:`content`,definition:`definition`,definitionDestination:`definitionDestination`,definitionDestinationLiteral:`definitionDestinationLiteral`,definitionDestinationLiteralMarker:`definitionDestinationLiteralMarker`,definitionDestinationRaw:`definitionDestinationRaw`,definitionDestinationString:`definitionDestinationString`,definitionLabel:`definitionLabel`,definitionLabelMarker:`definitionLabelMarker`,definitionLabelString:`definitionLabelString`,definitionMarker:`definitionMarker`,definitionTitle:`definitionTitle`,definitionTitleMarker:`definitionTitleMarker`,definitionTitleString:`definitionTitleString`,emphasis:`emphasis`,emphasisSequence:`emphasisSequence`,emphasisText:`emphasisText`,escapeMarker:`escapeMarker`,hardBreakEscape:`hardBreakEscape`,hardBreakTrailing:`hardBreakTrailing`,htmlFlow:`htmlFlow`,htmlFlowData:`htmlFlowData`,htmlText:`htmlText`,htmlTextData:`htmlTextData`,image:`image`,label:`label`,labelText:`labelText`,labelLink:`labelLink`,labelImage:`labelImage`,labelMarker:`labelMarker`,labelImageMarker:`labelImageMarker`,labelEnd:`labelEnd`,link:`link`,paragraph:`paragraph`,reference:`reference`,referenceMarker:`referenceMarker`,referenceString:`referenceString`,resource:`resource`,resourceDestination:`resourceDestination`,resourceDestinationLiteral:`resourceDestinationLiteral`,resourceDestinationLiteralMarker:`resourceDestinationLiteralMarker`,resourceDestinationRaw:`resourceDestinationRaw`,resourceDestinationString:`resourceDestinationString`,resourceMarker:`resourceMarker`,resourceTitle:`resourceTitle`,resourceTitleMarker:`resourceTitleMarker`,resourceTitleString:`resourceTitleString`,setextHeading:`setextHeading`,setextHeadingText:`setextHeadingText`,setextHeadingLine:`setextHeadingLine`,setextHeadingLineSequence:`setextHeadingLineSequence`,strong:`strong`,strongSequence:`strongSequence`,strongText:`strongText`,thematicBreak:`thematicBreak`,thematicBreakSequence:`thematicBreakSequence`,blockQuote:`blockQuote`,blockQuotePrefix:`blockQuotePrefix`,blockQuoteMarker:`blockQuoteMarker`,blockQuotePrefixWhitespace:`blockQuotePrefixWhitespace`,listOrdered:`listOrdered`,listUnordered:`listUnordered`,listItemIndent:`listItemIndent`,listItemMarker:`listItemMarker`,listItemPrefix:`listItemPrefix`,listItemPrefixWhitespace:`listItemPrefixWhitespace`,listItemValue:`listItemValue`,chunkDocument:`chunkDocument`,chunkContent:`chunkContent`,chunkFlow:`chunkFlow`,chunkText:`chunkText`,chunkString:`chunkString`},Qb={ht:`	`,lf:`
`,cr:`\r`,space:` `,exclamationMark:`!`,quotationMark:`"`,numberSign:`#`,dollarSign:`$`,percentSign:`%`,ampersand:`&`,apostrophe:`'`,leftParenthesis:`(`,rightParenthesis:`)`,asterisk:`*`,plusSign:`+`,comma:`,`,dash:`-`,dot:`.`,slash:`/`,digit0:`0`,digit1:`1`,digit2:`2`,digit3:`3`,digit4:`4`,digit5:`5`,digit6:`6`,digit7:`7`,digit8:`8`,digit9:`9`,colon:`:`,semicolon:`;`,lessThan:`<`,equalsTo:`=`,greaterThan:`>`,questionMark:`?`,atSign:`@`,uppercaseA:`A`,uppercaseB:`B`,uppercaseC:`C`,uppercaseD:`D`,uppercaseE:`E`,uppercaseF:`F`,uppercaseG:`G`,uppercaseH:`H`,uppercaseI:`I`,uppercaseJ:`J`,uppercaseK:`K`,uppercaseL:`L`,uppercaseM:`M`,uppercaseN:`N`,uppercaseO:`O`,uppercaseP:`P`,uppercaseQ:`Q`,uppercaseR:`R`,uppercaseS:`S`,uppercaseT:`T`,uppercaseU:`U`,uppercaseV:`V`,uppercaseW:`W`,uppercaseX:`X`,uppercaseY:`Y`,uppercaseZ:`Z`,leftSquareBracket:`[`,backslash:`\\`,rightSquareBracket:`]`,caret:`^`,underscore:`_`,graveAccent:"`",lowercaseA:`a`,lowercaseB:`b`,lowercaseC:`c`,lowercaseD:`d`,lowercaseE:`e`,lowercaseF:`f`,lowercaseG:`g`,lowercaseH:`h`,lowercaseI:`i`,lowercaseJ:`j`,lowercaseK:`k`,lowercaseL:`l`,lowercaseM:`m`,lowercaseN:`n`,lowercaseO:`o`,lowercaseP:`p`,lowercaseQ:`q`,lowercaseR:`r`,lowercaseS:`s`,lowercaseT:`t`,lowercaseU:`u`,lowercaseV:`v`,lowercaseW:`w`,lowercaseX:`x`,lowercaseY:`y`,lowercaseZ:`z`,leftCurlyBrace:`{`,verticalBar:`|`,rightCurlyBrace:`}`,tilde:`~`,replacementCharacter:`�`};function $b(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<G.v8MaxSafeChunkSize)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+G.v8MaxSafeChunkSize),o.unshift(t,0),e.splice(...o),a+=G.v8MaxSafeChunkSize,t+=G.v8MaxSafeChunkSize}function q(e,t){return e.length>0?($b(e,e.length,0,t),e):t}var ex={}.hasOwnProperty;function tx(e){let t={},n=-1;for(;++n<e.length;)nx(t,e[n]);return t}function nx(e,t){let n;for(n in t){let r=(ex.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){ex.call(r,a)||(r[a]=[]);let e=i[a];rx(r[a],Array.isArray(e)?e:e?[e]:[])}}}function rx(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);$b(e,0,0,r)}function ix(e){let t={},n=-1;for(;++n<e.length;)ax(t,e[n]);return t}function ax(e,t){let n;for(n in t){let r=(ex.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i)r[a]=i[a]}}function ox(e,t){let n=Number.parseInt(e,t);return n<W.ht||n===W.vt||n>W.cr&&n<W.space||n>W.tilde&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?Qb.replacementCharacter:String.fromCodePoint(n)}var sx={'"':`quot`,"&":`amp`,"<":`lt`,">":`gt`};function cx(e){return e.replace(/["&<>]/g,t);function t(e){return`&`+sx[e]+`;`}}function lx(e){return e.replace(/[\t\n\r ]+/g,Qb.space).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var ux=vx(/[A-Za-z]/),J=vx(/[\dA-Za-z]/),dx=vx(/[#-'*+\--9=?A-Z^-~]/);function fx(e){return e!==null&&(e<W.space||e===W.del)}var px=vx(/\d/),mx=vx(/[\dA-Fa-f]/),hx=vx(/[!-/:-@[-`{-~]/);function Y(e){return e!==null&&e<W.horizontalTab}function X(e){return e!==null&&(e<W.nul||e===W.space)}function Z(e){return e===W.horizontalTab||e===W.virtualSpace||e===W.space}var gx=vx(/\p{P}|\p{S}/u),_x=vx(/\s/);function vx(e){return t;function t(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function yx(e,t){let n=cx(bx(e||``));if(!t)return n;let r=n.indexOf(`:`),i=n.indexOf(`?`),a=n.indexOf(`#`),o=n.indexOf(`/`);return r<0||o>-1&&r>o||i>-1&&r>i||a>-1&&r>a||t.test(n.slice(0,r))?n:``}function bx(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===W.percentSign&&J(e.charCodeAt(n+1))&&J(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=Qb.replacementCharacter}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}var xx={}.hasOwnProperty,Sx=/^(https?|ircs?|mailto|xmpp)$/i,Cx=/^https?$/i;function wx(e){let t=e||{},n=!0,r={},i=[[]],a=[],o=[],s=ix([{enter:{blockQuote:ne,codeFenced:ae,codeFencedFenceInfo:h,codeFencedFenceMeta:h,codeIndented:ce,codeText:Re,content:k,definition:be,definitionDestinationString:Se,definitionLabelString:h,definitionTitleString:h,emphasis:Ie,htmlFlow:Ne,htmlText:Fe,image:ue,label:h,link:de,listItemMarker:ee,listItemValue:T,listOrdered:C,listUnordered:w,paragraph:ie,reference:h,resource:he,resourceDestinationString:ge,resourceTitleString:h,setextHeading:Ee,strong:Le},exit:{atxHeading:Oe,atxHeadingSequence:A,autolinkEmail:Ke,autolinkProtocol:Ge,blockQuote:re,characterEscapeValue:Ae,characterReferenceMarkerHexadecimal:Ue,characterReferenceMarkerNumeric:Ue,characterReferenceValue:We,codeFenced:le,codeFencedFence:se,codeFencedFenceInfo:oe,codeFencedFenceMeta:S,codeFlowValue:je,codeIndented:le,codeText:ze,codeTextData:Ae,data:Ae,definition:Te,definitionDestinationString:Ce,definitionLabelString:xe,definitionTitleString:we,emphasis:Be,hardBreakEscape:Me,hardBreakTrailing:Me,htmlFlow:Pe,htmlFlowData:Ae,htmlText:Pe,htmlTextData:Ae,image:ye,label:pe,labelText:fe,lineEnding:M,link:ye,listOrdered:te,listUnordered:E,paragraph:O,reference:S,referenceString:me,resource:S,resourceDestinationString:_e,resourceTitleString:ve,setextHeading:j,setextHeadingLineSequence:ke,setextHeadingText:De,strong:Ve,thematicBreak:He}},...t.htmlExtensions||[]]),c={definitions:r,tightStack:o},l={buffer:h,encode:x,getData:m,lineEndingIfNeeded:b,options:t,raw:v,resume:g,setData:p,tag:_},u=t.defaultLineEnding;return d;function d(e){let t=-1,n=0,r=[],a=[],o=[];for(;++t<e.length;)!u&&(e[t][1].type===K.lineEnding||e[t][1].type===K.lineEndingBlank)&&(u=e[t][2].sliceSerialize(e[t][1])),(e[t][1].type===K.listOrdered||e[t][1].type===K.listUnordered)&&(e[t][0]===`enter`?r.push(t):f(e.slice(r.pop(),t))),e[t][1].type===K.definition&&(e[t][0]===`enter`?(o=q(o,e.slice(n,t)),n=t):(a=q(a,e.slice(n,t+1)),n=t+1));a=q(a,o),a=q(a,e.slice(n)),t=-1;let c=a;for(s.enter.null&&s.enter.null.call(l);++t<e.length;){let e=s[c[t][0]],n=c[t][1].type,r=e[n];xx.call(e,n)&&r&&r.call({sliceSerialize:c[t][2].sliceSerialize,...l},c[t][1])}return s.exit.null&&s.exit.null.call(l),i[0].join(``)}function f(e){let t=e.length,n=0,r=0,i=!1,a;for(;++n<t;){let t=e[n];if(t[1]._container)a=void 0,t[0]===`enter`?r++:r--;else switch(t[1].type){case K.listItemPrefix:t[0]===`exit`&&(a=!0);break;case K.linePrefix:break;case K.lineEndingBlank:t[0]===`enter`&&!r&&(a?a=void 0:i=!0);break;default:a=void 0}}e[0][1]._loose=i}function p(e,t){c[e]=t}function m(e){return c[e]}function h(){i.push([])}function g(){let e=i.pop();return U(e!==void 0,`Cannot resume w/o buffer`),e.join(``)}function _(e){n&&(p(`lastWasTag`,!0),i[i.length-1].push(e))}function v(e){p(`lastWasTag`),i[i.length-1].push(e)}function y(){v(u||`
`)}function b(){let e=i[i.length-1],t=e[e.length-1],n=t?t.charCodeAt(t.length-1):W.eof;n!==W.lf&&n!==W.cr&&n!==W.eof&&y()}function x(e){return m(`ignoreEncode`)?e:cx(e)}function S(){g()}function C(e){o.push(!e._loose),b(),_(`<ol`),p(`expectFirstItem`,!0)}function w(e){o.push(!e._loose),b(),_(`<ul`),p(`expectFirstItem`,!0)}function T(e){if(m(`expectFirstItem`)){let t=Number.parseInt(this.sliceSerialize(e),G.numericBaseDecimal);t!==1&&_(` start="`+x(String(t))+`"`)}}function ee(){m(`expectFirstItem`)?_(`>`):D(),b(),_(`<li>`),p(`expectFirstItem`),p(`lastWasTag`)}function te(){D(),o.pop(),y(),_(`</ol>`)}function E(){D(),o.pop(),y(),_(`</ul>`)}function D(){m(`lastWasTag`)&&!m(`slurpAllLineEndings`)&&b(),_(`</li>`),p(`slurpAllLineEndings`)}function ne(){o.push(!1),b(),_(`<blockquote>`)}function re(){o.pop(),b(),_(`</blockquote>`),p(`slurpAllLineEndings`)}function ie(){o[o.length-1]||(b(),_(`<p>`)),p(`slurpAllLineEndings`)}function O(){o[o.length-1]?p(`slurpAllLineEndings`,!0):_(`</p>`)}function ae(){b(),_(`<pre><code`),p(`fencesCount`,0)}function oe(){_(` class="language-`+g()+`"`)}function se(){let e=m(`fencesCount`)||0;e||(_(`>`),p(`slurpOneLineEnding`,!0)),p(`fencesCount`,e+1)}function ce(){b(),_(`<pre><code>`)}function le(){let e=m(`fencesCount`);e!==void 0&&e<2&&c.tightStack.length>0&&!m(`lastWasTag`)&&y(),m(`flowCodeSeenData`)&&b(),_(`</code></pre>`),e!==void 0&&e<2&&b(),p(`flowCodeSeenData`),p(`fencesCount`),p(`slurpOneLineEnding`)}function ue(){a.push({image:!0}),n=void 0}function de(){a.push({})}function fe(e){a[a.length-1].labelId=this.sliceSerialize(e)}function pe(){a[a.length-1].label=g()}function me(e){a[a.length-1].referenceId=this.sliceSerialize(e)}function he(){h(),a[a.length-1].destination=``}function ge(){h(),p(`ignoreEncode`,!0)}function _e(){a[a.length-1].destination=g(),p(`ignoreEncode`)}function ve(){a[a.length-1].title=g()}function ye(){let e=a.length-1,i=a[e],o=i.referenceId||i.labelId;U(o!==void 0,"media should have `referenceId` or `labelId`"),U(i.label!==void 0,"media should have `label`");let s=i.destination===void 0?r[lx(o)]:i;for(n=!0;e--;)if(a[e].image){n=void 0;break}i.image?(_(`<img src="`+yx(s.destination,t.allowDangerousProtocol?void 0:Cx)+`" alt="`),v(i.label),_(`"`)):_(`<a href="`+yx(s.destination,t.allowDangerousProtocol?void 0:Sx)+`"`),_(s.title?` title="`+s.title+`"`:``),i.image?_(` />`):(_(`>`),v(i.label),_(`</a>`)),a.pop()}function be(){h(),a.push({})}function xe(e){g(),a[a.length-1].labelId=this.sliceSerialize(e)}function Se(){h(),p(`ignoreEncode`,!0)}function Ce(){a[a.length-1].destination=g(),p(`ignoreEncode`)}function we(){a[a.length-1].title=g()}function Te(){let e=a[a.length-1];U(e.labelId!==void 0,"media should have `labelId`");let t=lx(e.labelId);g(),xx.call(r,t)||(r[t]=a[a.length-1]),a.pop()}function k(){p(`slurpAllLineEndings`,!0)}function A(e){m(`headingRank`)||(p(`headingRank`,this.sliceSerialize(e).length),b(),_(`<h`+m(`headingRank`)+`>`))}function Ee(){h(),p(`slurpAllLineEndings`)}function De(){p(`slurpAllLineEndings`,!0)}function Oe(){_(`</h`+m(`headingRank`)+`>`),p(`headingRank`)}function ke(e){p(`headingRank`,this.sliceSerialize(e).charCodeAt(0)===W.equalsTo?1:2)}function j(){let e=g();b(),_(`<h`+m(`headingRank`)+`>`),v(e),_(`</h`+m(`headingRank`)+`>`),p(`slurpAllLineEndings`),p(`headingRank`)}function Ae(e){v(x(this.sliceSerialize(e)))}function M(e){m(`slurpAllLineEndings`)||(m(`slurpOneLineEnding`)?p(`slurpOneLineEnding`):m(`inCodeText`)?v(` `):v(x(this.sliceSerialize(e))))}function je(e){v(x(this.sliceSerialize(e))),p(`flowCodeSeenData`,!0)}function Me(){_(`<br />`)}function Ne(){b(),Fe()}function Pe(){p(`ignoreEncode`)}function Fe(){t.allowDangerousHtml&&p(`ignoreEncode`,!0)}function Ie(){_(`<em>`)}function Le(){_(`<strong>`)}function Re(){p(`inCodeText`,!0),_(`<code>`)}function ze(){p(`inCodeText`),_(`</code>`)}function Be(){_(`</em>`)}function Ve(){_(`</strong>`)}function He(){b(),_(`<hr />`)}function Ue(e){p(`characterReferenceType`,e.type)}function We(e){let t=this.sliceSerialize(e);v(x(m(`characterReferenceType`)?ox(t,m(`characterReferenceType`)===K.characterReferenceMarkerNumeric?G.numericBaseDecimal:G.numericBaseHexadecimal):Yb(t))),p(`characterReferenceType`)}function Ge(e){let n=this.sliceSerialize(e);_(`<a href="`+yx(n,t.allowDangerousProtocol?void 0:Sx)+`">`),v(x(n)),_(`</a>`)}function Ke(e){let t=this.sliceSerialize(e);_(`<a href="`+yx(`mailto:`+t)+`">`),v(x(t)),_(`</a>`)}}function Q(e,t,n,r){let i=r?r-1:1/0,a=0;return o;function o(r){return Z(r)?(e.enter(n),s(r)):t(r)}function s(r){return Z(r)&&a++<i?(e.consume(r),s):(e.exit(n),t(r))}}function Tx(e,t,n,r,i,a){let o=0;return s;function s(t){return a>0&&Z(t)?(e.enter(r),c(t)):l(t)}function c(t){return Z(t)&&o<a?(e.consume(t),o++,c):(e.exit(r),l(t))}function l(e){return o>=i?t(e):n(e)}}var Ex={tokenize:Dx};function Dx(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(n){if(U(n===W.eof||Y(n),`expected eol or eof`),n===W.eof)e.consume(n);else return e.enter(K.lineEnding),e.consume(n),e.exit(K.lineEnding),Q(e,t,K.linePrefix)}function i(t){return U(t!==W.eof&&!Y(t),`expected anything other than a line ending or EOF`),e.enter(K.paragraph),a(t)}function a(t){let r=e.enter(K.chunkText,{contentType:G.contentTypeText,previous:n});return n&&(n.next=r),n=r,o(t)}function o(t){if(t===W.eof)e.exit(K.chunkText),e.exit(K.paragraph),e.consume(t);else return Y(t)?(e.consume(t),e.exit(K.chunkText),a):(e.consume(t),o)}}var Ox=class{constructor(){this.index=new Map,this.map=[]}add(e,t,n){kx(this,e,t,n,!1)}addBefore(e,t,n){kx(this,e,t,n,!0)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function kx(e,t,n,r,i){if(n===0&&r.length===0)return;let a=e.index.get(t);if(a){a[1]+=n,i?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let o=[t,n,r];e.map.push(o),e.index.set(t,o)}var Ax={tokenize:Mx},jx={tokenize:Nx};function Mx(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],U(a[0].continuation,"expected `continuation` to be defined on container construct"),e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(U(t.containerState,"expected `containerState` to be defined after continuation"),r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===K.chunkFlow){o=t.events[a][1].end;break}U(o,`could not find previous flow chunk`),_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;let c=new Ox;return c.add(a+1,0,t.events.slice(n)),c.add(n,s-n,[]),c.consume(t.events),l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!(!i.currentConstruct||i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(jx,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(jx,p,m)(n)}function p(e){return U(t.currentConstruct,"expected `currentConstruct` to be defined on tokenizer"),U(t.containerState,"expected `containerState` to be defined on tokenizer"),r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===W.eof)i&&v(),_(0),e.consume(n);else return i||=t.parser.flow(t.now()),e.enter(K.chunkFlow,{_tokenizer:i,contentType:G.contentTypeFlow,previous:a}),h(n)}function h(n){if(n===W.eof)g(e.exit(K.chunkFlow),!0),_(0),e.consume(n);else return Y(n)?(e.consume(n),g(e.exit(K.chunkFlow)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){U(i,"expected `childFlow` to be defined when continuing");let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===K.chunkFlow){if(s){c=t.events[a][1].end;break}s=!0}for(U(c,`could not find previous flow chunk`),_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;let l=new Ox;l.add(a+1,0,t.events.slice(n)),l.add(n,e-n,[]),l.consume(t.events)}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],U(r[0].exit,"expected `exit` to be defined on container construct"),r[0].exit.call(t,e)}n.length=r}function v(){U(t.containerState,"expected `containerState` to be defined when closing flow"),U(i,"expected `childFlow` to be defined when closing it"),i.write([W.eof]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}function Nx(e,t,n){return U(this.parser.constructs.disable.null,"expected `disable.null` to be populated"),Q(e,e.attempt(this.parser.constructs.document,t,n),K.linePrefix,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize)}function Px(e){if(e===W.eof||X(e)||_x(e))return G.characterGroupWhitespace;if(gx(e))return G.characterGroupPunctuation}function Fx(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var Ix={name:`attention`,resolveAll:Lx,tokenize:Rx};function Lx(e,t){let n=-1,r;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){let i=n;for(;i--;)if(e[i][0]===`exit`&&e[i][1].type===`attentionSequence`&&e[i][1]._open&&t.sliceSerialize(e[i][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[i][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[i][1].end.offset-e[i][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;let a=e[i][1].end.offset-e[i][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1,o={...e[i][1].end},s={...e[n][1].start};zx(o,-a),zx(s,a);let c={type:a>1?K.strongSequence:K.emphasisSequence,start:o,end:{...e[i][1].end}},l={type:a>1?K.strongSequence:K.emphasisSequence,start:{...e[n][1].start},end:s},u={type:a>1?K.strongText:K.emphasisText,start:{...e[i][1].end},end:{...e[n][1].start}},d={type:a>1?K.strong:K.emphasis,start:{...c.start},end:{...l.end}};e[i][1].end={...c.start},e[n][1].start={...l.end},r=[],e[i][1].end.offset-e[i][1].start.offset&&(r=q(r,[[`enter`,e[i][1],t],[`exit`,e[i][1],t]])),r=q(r,[[`enter`,d,t],[`enter`,c,t],[`exit`,c,t],[`enter`,u,t]]),U(t.parser.constructs.insideSpan.null,"expected `insideSpan` to be populated"),r=q(r,Fx(t.parser.constructs.insideSpan.null,e.slice(i+1,n),t)),r=q(r,[[`exit`,u,t],[`enter`,l,t],[`exit`,l,t],[`exit`,d,t]]);let f=0;e[n][1].end.offset-e[n][1].start.offset&&(f=2,r=q(r,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])),$b(e,i-1,n-i+3,r),n=i+r.length-f-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e}function Rx(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=Px(r),a;return o;function o(t){return U(t===W.asterisk||t===W.underscore,`expected asterisk or underscore`),a=t,e.enter(`attentionSequence`),s(t)}function s(o){if(o===a)return e.consume(o),s;let c=e.exit(`attentionSequence`),l=Px(o);U(n,"expected `attentionMarkers` to be populated");let u=!l||l===G.characterGroupPunctuation&&i||n.includes(o)&&o!==W.asterisk&&o!==W.underscore,d=!i||i===G.characterGroupPunctuation&&l||n.includes(r)&&r!==W.asterisk&&r!==W.underscore;return c._open=!!(a===W.asterisk?u:u&&(i||!d)),c._close=!!(a===W.asterisk?d:d&&(l||!u)),t(o)}}function zx(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var Bx={name:`autolink`,tokenize:Vx};function Vx(e,t,n){let r=0;return i;function i(t){return U(t===W.lessThan,"expected `<`"),e.enter(K.autolink),e.enter(K.autolinkMarker),e.consume(t),e.exit(K.autolinkMarker),e.enter(K.autolinkProtocol),a}function a(t){return ux(t)?(e.consume(t),o):t===W.atSign?n(t):l(t)}function o(e){return e===W.plusSign||e===W.dash||e===W.dot||J(e)?(r=1,s(e)):l(e)}function s(t){return t===W.colon?(e.consume(t),r=0,c):(t===W.plusSign||t===W.dash||t===W.dot||J(t))&&r++<G.autolinkSchemeSizeMax?(e.consume(t),s):(r=0,l(t))}function c(r){return r===W.greaterThan?(e.exit(K.autolinkProtocol),e.enter(K.autolinkMarker),e.consume(r),e.exit(K.autolinkMarker),e.exit(K.autolink),t):r===W.eof||r===W.space||r===W.lessThan||fx(r)?n(r):(e.consume(r),c)}function l(t){return t===W.atSign?(e.consume(t),u):dx(t)?(e.consume(t),l):n(t)}function u(e){return J(e)?d(e):n(e)}function d(n){return n===W.dot?(e.consume(n),r=0,u):n===W.greaterThan?(e.exit(K.autolinkProtocol).type=K.autolinkEmail,e.enter(K.autolinkMarker),e.consume(n),e.exit(K.autolinkMarker),e.exit(K.autolink),t):f(n)}function f(t){if((t===W.dash||J(t))&&r++<G.autolinkDomainSizeMax){let n=t===W.dash?f:d;return e.consume(t),n}return n(t)}}var Hx={partial:!0,tokenize:Ux};function Ux(e,t,n){return r;function r(t){return Z(t)?Q(e,i,K.linePrefix)(t):i(t)}function i(e){return e===W.eof||Y(e)?t(e):n(e)}}var Wx={continuation:{tokenize:Kx},exit:qx,name:`blockQuote`,tokenize:Gx};function Gx(e,t,n){let r=this;return i;function i(t){if(t===W.greaterThan){let n=r.containerState;return U(n,"expected `containerState` to be defined in container"),n.open||=(e.enter(K.blockQuote,{_container:!0}),!0),e.enter(K.blockQuotePrefix),e.enter(K.blockQuoteMarker),e.consume(t),e.exit(K.blockQuoteMarker),a}return n(t)}function a(n){return Z(n)?(e.enter(K.blockQuotePrefixWhitespace),e.consume(n),e.exit(K.blockQuotePrefixWhitespace),e.exit(K.blockQuotePrefix),t):(e.exit(K.blockQuotePrefix),t(n))}}function Kx(e,t,n){let r=this;return i;function i(t){return Z(t)?(U(r.parser.constructs.disable.null,"expected `disable.null` to be populated"),Q(e,a,K.linePrefix,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize)(t)):a(t)}function a(r){return e.attempt(Wx,t,n)(r)}}function qx(e){e.exit(K.blockQuote)}var Jx={name:`characterEscape`,tokenize:Yx};function Yx(e,t,n){return r;function r(t){return U(t===W.backslash,"expected `\\`"),e.enter(K.characterEscape),e.enter(K.escapeMarker),e.consume(t),e.exit(K.escapeMarker),i}function i(r){return hx(r)?(e.enter(K.characterEscapeValue),e.consume(r),e.exit(K.characterEscapeValue),e.exit(K.characterEscape),t):n(r)}}var Xx={name:`characterReference`,tokenize:Zx};function Zx(e,t,n){let r=this,i=0,a,o;return s;function s(t){return U(t===W.ampersand,"expected `&`"),e.enter(K.characterReference),e.enter(K.characterReferenceMarker),e.consume(t),e.exit(K.characterReferenceMarker),c}function c(t){return t===W.numberSign?(e.enter(K.characterReferenceMarkerNumeric),e.consume(t),e.exit(K.characterReferenceMarkerNumeric),l):(e.enter(K.characterReferenceValue),a=G.characterReferenceNamedSizeMax,o=J,u(t))}function l(t){return t===W.uppercaseX||t===W.lowercaseX?(e.enter(K.characterReferenceMarkerHexadecimal),e.consume(t),e.exit(K.characterReferenceMarkerHexadecimal),e.enter(K.characterReferenceValue),a=G.characterReferenceHexadecimalSizeMax,o=mx,u):(e.enter(K.characterReferenceValue),a=G.characterReferenceDecimalSizeMax,o=px,u(t))}function u(s){if(s===W.semicolon&&i){let i=e.exit(K.characterReferenceValue);return o===J&&!Yb(r.sliceSerialize(i))?n(s):(e.enter(K.characterReferenceMarker),e.consume(s),e.exit(K.characterReferenceMarker),e.exit(K.characterReference),t)}return o(s)&&i++<a?(e.consume(s),u):n(s)}}var Qx={partial:!0,tokenize:$x};function $x(e,t,n){let r=this;return i;function i(t){return t===W.eof?n(t):(U(Y(t),`expected eol`),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),a)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}var eS={concrete:!0,name:`codeFenced`,tokenize:tS};function tS(e,t,n){let r=this,i={partial:!0,tokenize:x},a=0,o=0,s;return c;function c(e){return l(e)}function l(t){U(t===W.graveAccent||t===W.tilde,"expected `` ` `` or `~`");let n=r.events[r.events.length-1];return a=n&&n[1].type===K.linePrefix?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(K.codeFenced),e.enter(K.codeFencedFence),e.enter(K.codeFencedFenceSequence),u(t)}function u(t){return t===s?(o++,e.consume(t),u):o<G.codeFencedSequenceSizeMin?n(t):(e.exit(K.codeFencedFenceSequence),Z(t)?Q(e,d,K.whitespace)(t):d(t))}function d(n){return n===W.eof||Y(n)?(e.exit(K.codeFencedFence),r.interrupt?t(n):e.check(Qx,h,b)(n)):(e.enter(K.codeFencedFenceInfo),e.enter(K.chunkString,{contentType:G.contentTypeString}),f(n))}function f(t){return t===W.eof||Y(t)?(e.exit(K.chunkString),e.exit(K.codeFencedFenceInfo),d(t)):Z(t)?(e.exit(K.chunkString),e.exit(K.codeFencedFenceInfo),Q(e,p,K.whitespace)(t)):t===W.graveAccent&&t===s?n(t):(e.consume(t),f)}function p(t){return t===W.eof||Y(t)?d(t):(e.enter(K.codeFencedFenceMeta),e.enter(K.chunkString,{contentType:G.contentTypeString}),m(t))}function m(t){return t===W.eof||Y(t)?(e.exit(K.chunkString),e.exit(K.codeFencedFenceMeta),d(t)):t===W.graveAccent&&t===s?n(t):(e.consume(t),m)}function h(t){return U(Y(t),`expected eol`),e.attempt(i,b,g)(t)}function g(t){return U(Y(t),`expected eol`),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),_}function _(t){return a>0&&Z(t)?Q(e,v,K.linePrefix,a+1)(t):v(t)}function v(t){return t===W.eof||Y(t)?e.check(Qx,h,b)(t):(e.enter(K.codeFlowValue),y(t))}function y(t){return t===W.eof||Y(t)?(e.exit(K.codeFlowValue),v(t)):(e.consume(t),y)}function b(n){return e.exit(K.codeFenced),t(n)}function x(e,t,n){let i=0;return a;function a(t){return U(Y(t),`expected eol`),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),c}function c(t){return U(r.parser.constructs.disable.null,"expected `disable.null` to be populated"),e.enter(K.codeFencedFence),Z(t)?Q(e,l,K.linePrefix,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize)(t):l(t)}function l(t){return t===s?(e.enter(K.codeFencedFenceSequence),u(t)):n(t)}function u(t){return t===s?(i++,e.consume(t),u):i>=o?(e.exit(K.codeFencedFenceSequence),Z(t)?Q(e,d,K.whitespace)(t):d(t)):n(t)}function d(r){return r===W.eof||Y(r)?(e.exit(K.codeFencedFence),t(r)):n(r)}}}var nS={name:`codeIndented`,tokenize:iS},rS={partial:!0,tokenize:aS};function iS(e,t,n){return r;function r(t){return U(Z(t)),e.enter(K.codeIndented),Tx(e,i,n,K.linePrefix,G.tabSize,G.tabSize)(t)}function i(t){return t===W.eof?o(t):Y(t)?e.attempt(rS,i,o)(t):(e.enter(K.codeFlowValue),a(t))}function a(t){return t===W.eof||Y(t)?(e.exit(K.codeFlowValue),i(t)):(e.consume(t),a)}function o(n){return e.exit(K.codeIndented),t(n)}}function aS(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):Y(o)?(e.enter(K.lineEnding),e.consume(o),e.exit(K.lineEnding),i):Tx(e,t,a,K.linePrefix,G.tabSize,G.tabSize)(o)}function a(e){return Y(e)?i(e):n(e)}}var oS={name:`codeText`,previous:cS,resolve:sS,tokenize:lS};function sS(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===K.lineEnding||e[n][1].type===`space`)&&(e[t][1].type===K.lineEnding||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===K.codeTextData){e[n][1].type=K.codeTextPadding,e[t][1].type=K.codeTextPadding,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==K.lineEnding&&(i=r):(r===t||e[r][1].type===K.lineEnding)&&(e[i][1].type=K.codeTextData,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function cS(e){return e!==W.graveAccent||this.events[this.events.length-1][1].type===K.characterEscape}function lS(e,t,n){let r=this,i=0,a,o;return s;function s(t){return U(t===W.graveAccent,"expected `` ` ``"),U(cS.call(r,r.previous),`expected correct previous`),e.enter(K.codeText),e.enter(K.codeTextSequence),c(t)}function c(t){return t===W.graveAccent?(e.consume(t),i++,c):(e.exit(K.codeTextSequence),l(t))}function l(t){return t===W.eof?n(t):t===W.space?(e.enter(`space`),e.consume(t),e.exit(`space`),l):t===W.graveAccent?(o=e.enter(K.codeTextSequence),a=0,d(t)):Y(t)?(e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),l):(e.enter(K.codeTextData),u(t))}function u(t){return t===W.eof||t===W.space||t===W.graveAccent||Y(t)?(e.exit(K.codeTextData),l(t)):(e.consume(t),u)}function d(n){return n===W.graveAccent?(e.consume(n),a++,d):a===i?(e.exit(K.codeTextSequence),e.exit(K.codeText),t(n)):(o.type=K.codeTextData,u(n))}}var uS=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&dS(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),dS(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),dS(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);dS(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);dS(this.left,t.reverse())}}}};function dS(e,t){let n=0;if(t.length<G.v8MaxSafeChunkSize)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+G.v8MaxSafeChunkSize)),n+=G.v8MaxSafeChunkSize}function fS(e){let t={},n=-1,r,i,a,o,s,c,l,u=new uS(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===K.chunkFlow&&u.get(n-1)[1].type===K.listItemPrefix&&(U(r[1]._tokenizer,"expected `_tokenizer` on subtokens"),c=r[1]._tokenizer.events,a=0,a<c.length&&c[a][1].type===K.lineEndingBlank&&(a+=2),a<c.length&&c[a][1].type===K.content))for(;++a<c.length&&c[a][1].type!==K.content;)c[a][1].type===K.chunkText&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,pS(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type===K.lineEnding||o[1].type===K.lineEndingBlank)o[0]===`enter`&&(i&&(u.get(i)[1].type=K.lineEndingBlank),o[1].type=K.lineEnding,i=a);else if(o[1].type!==K.linePrefix&&o[1].type!==K.listItemIndent)break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s))}}return $b(e,0,1/0,u.slice(0)),!l}function pS(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[];U(n.contentType,"expected `contentType` on subtokens");let o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);U(!d||p.previous===d,`expected previous to match`),U(!d||d.next===p,`expected next to match`),a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(W.eof),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(U(p,`expected a current token`),h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0,U(!p.next,`expected no next token`)):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();U(n!==void 0,`expected a start position when splicing`),c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var mS={resolve:gS,tokenize:_S},hS={partial:!0,tokenize:vS};function gS(e){return fS(e),e}function _S(e,t){let n;return r;function r(t){return U(t!==W.eof&&!Y(t),`expected no eof or eol`),e.enter(K.content),n=e.enter(K.chunkContent,{contentType:G.contentTypeContent}),i(t)}function i(t){return t===W.eof?a(t):Y(t)?e.check(hS,o,a)(t):(e.consume(t),i)}function a(n){return e.exit(K.chunkContent),e.exit(K.content),t(n)}function o(t){return U(Y(t),`expected eol`),e.consume(t),e.exit(K.chunkContent),U(n,`expected previous token`),n.next=e.enter(K.chunkContent,{contentType:G.contentTypeContent,previous:n}),n=n.next,i}}function vS(e,t,n){let r=this;return i;function i(t){return U(Y(t),`expected a line ending`),e.exit(K.chunkContent),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),Q(e,a,K.linePrefix)}function a(i){if(i===W.eof||Y(i))return n(i);U(r.parser.constructs.disable.null,"expected `disable.null` to be populated");let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===K.linePrefix&&a[2].sliceSerialize(a[1],!0).length>=G.tabSize?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}function yS(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return d;function d(t){return t===W.lessThan?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),f):t===W.eof||t===W.space||t===W.rightParenthesis||fx(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(K.chunkString,{contentType:G.contentTypeString}),h(t))}function f(n){return n===W.greaterThan?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(K.chunkString,{contentType:G.contentTypeString}),p(n))}function p(t){return t===W.greaterThan?(e.exit(K.chunkString),e.exit(s),f(t)):t===W.eof||t===W.lessThan||Y(t)?n(t):(e.consume(t),t===W.backslash?m:p)}function m(t){return t===W.lessThan||t===W.greaterThan||t===W.backslash?(e.consume(t),p):p(t)}function h(i){return!u&&(i===W.eof||i===W.rightParenthesis||X(i))?(e.exit(K.chunkString),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===W.leftParenthesis?(e.consume(i),u++,h):i===W.rightParenthesis?(e.consume(i),u--,h):i===W.eof||i===W.space||i===W.leftParenthesis||fx(i)?n(i):(e.consume(i),i===W.backslash?g:h)}function g(t){return t===W.leftParenthesis||t===W.rightParenthesis||t===W.backslash?(e.consume(t),h):h(t)}}function bS(e,t,n,r,i,a){let o=this,s=0,c;return l;function l(t){return U(t===W.leftSquareBracket,"expected `[`"),e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),u}function u(l){return s>G.linkReferenceSizeMax||l===W.eof||l===W.leftSquareBracket||l===W.rightSquareBracket&&!c||l===W.caret&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(l):l===W.rightSquareBracket?(e.exit(a),e.enter(i),e.consume(l),e.exit(i),e.exit(r),t):Y(l)?(e.enter(K.lineEnding),e.consume(l),e.exit(K.lineEnding),u):(e.enter(K.chunkString,{contentType:G.contentTypeString}),d(l))}function d(t){return t===W.eof||t===W.leftSquareBracket||t===W.rightSquareBracket||Y(t)||s++>G.linkReferenceSizeMax?(e.exit(K.chunkString),u(t)):(e.consume(t),c||=!Z(t),t===W.backslash?f:d)}function f(t){return t===W.leftSquareBracket||t===W.backslash||t===W.rightSquareBracket?(e.consume(t),s++,d):d(t)}}function xS(e,t,n,r,i,a){let o;return s;function s(t){return t===W.quotationMark||t===W.apostrophe||t===W.leftParenthesis?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===W.leftParenthesis?W.rightParenthesis:t,c):n(t)}function c(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),l(n))}function l(t){return t===o?(e.exit(a),c(o)):t===W.eof?n(t):Y(t)?(e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),Q(e,l,K.linePrefix)):(e.enter(K.chunkString,{contentType:G.contentTypeString}),u(t))}function u(t){return t===o||t===W.eof||Y(t)?(e.exit(K.chunkString),l(t)):(e.consume(t),t===W.backslash?d:u)}function d(t){return t===o||t===W.backslash?(e.consume(t),u):u(t)}}function SS(e,t){let n;return r;function r(i){return Y(i)?(e.enter(K.lineEnding),e.consume(i),e.exit(K.lineEnding),n=!0,r):Z(i)?Q(e,r,n?K.linePrefix:K.lineSuffix)(i):t(i)}}var CS={name:`definition`,tokenize:TS},wS={partial:!0,tokenize:ES};function TS(e,t,n){let r=this,i;return a;function a(t){return e.enter(K.definition),o(t)}function o(t){return U(t===W.leftSquareBracket,"expected `[`"),bS.call(r,e,s,n,K.definitionLabel,K.definitionLabelMarker,K.definitionLabelString)(t)}function s(t){return i=lx(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===W.colon?(e.enter(K.definitionMarker),e.consume(t),e.exit(K.definitionMarker),c):n(t)}function c(t){return X(t)?SS(e,l)(t):l(t)}function l(t){return yS(e,u,n,K.definitionDestination,K.definitionDestinationLiteral,K.definitionDestinationLiteralMarker,K.definitionDestinationRaw,K.definitionDestinationString)(t)}function u(t){return e.attempt(wS,d,d)(t)}function d(t){return Z(t)?Q(e,f,K.whitespace)(t):f(t)}function f(a){return a===W.eof||Y(a)?(e.exit(K.definition),r.parser.defined.push(i),t(a)):n(a)}}function ES(e,t,n){return r;function r(t){return X(t)?SS(e,i)(t):n(t)}function i(t){return xS(e,a,n,K.definitionTitle,K.definitionTitleMarker,K.definitionTitleString)(t)}function a(t){return Z(t)?Q(e,o,K.whitespace)(t):o(t)}function o(e){return e===W.eof||Y(e)?t(e):n(e)}}var DS={name:`hardBreakEscape`,tokenize:OS};function OS(e,t,n){return r;function r(t){return U(t===W.backslash,"expected `\\`"),e.enter(K.hardBreakEscape),e.consume(t),i}function i(r){return Y(r)?(e.exit(K.hardBreakEscape),t(r)):n(r)}}var kS={name:`headingAtx`,resolve:AS,tokenize:jS};function AS(e,t){let n=e.length-2,r=3;if(e[r][1].type===K.whitespace&&(r+=2),n-2>r&&e[n][1].type===K.whitespace&&(n-=2),e[n][1].type===K.atxHeadingSequence&&(r===n-1||n-4>r&&e[n-2][1].type===K.whitespace)&&(n-=r+1===n?2:4),n>r){let i={type:K.atxHeadingText,start:e[r][1].start,end:e[n][1].end},a={type:K.chunkText,start:e[r][1].start,end:e[n][1].end,contentType:G.contentTypeText};$b(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])}return e}function jS(e,t,n){let r=0;return i;function i(t){return e.enter(K.atxHeading),a(t)}function a(t){return U(t===W.numberSign,"expected `#`"),e.enter(K.atxHeadingSequence),o(t)}function o(t){return t===W.numberSign&&r++<G.atxHeadingOpeningFenceSizeMax?(e.consume(t),o):t===W.eof||X(t)?(e.exit(K.atxHeadingSequence),s(t)):n(t)}function s(n){return n===W.numberSign?(e.enter(K.atxHeadingSequence),c(n)):n===W.eof||Y(n)?(e.exit(K.atxHeading),t(n)):Z(n)?Q(e,s,K.whitespace)(n):(e.enter(K.atxHeadingText),l(n))}function c(t){return t===W.numberSign?(e.consume(t),c):(e.exit(K.atxHeadingSequence),s(t))}function l(t){return t===W.eof||t===W.numberSign||X(t)?(e.exit(K.atxHeadingText),s(t)):(e.consume(t),l)}}var MS=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),NS=[`pre`,`script`,`style`,`textarea`],PS={concrete:!0,name:`htmlFlow`,resolveTo:IS,tokenize:LS},FS={partial:!0,tokenize:RS};function IS(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==K.htmlFlow););return t>1&&e[t-2][1].type===K.linePrefix&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function LS(e,t,n){let r=this,i,a,o,s,c;return l;function l(e){return u(e)}function u(t){return U(t===W.lessThan,"expected `<`"),e.enter(K.htmlFlow),e.enter(K.htmlFlowData),e.consume(t),d}function d(s){return s===W.exclamationMark?(e.consume(s),f):s===W.slash?(e.consume(s),a=!0,h):s===W.questionMark?(e.consume(s),i=G.htmlInstruction,r.interrupt?t:se):ux(s)?(U(s!==null),e.consume(s),o=String.fromCharCode(s),g):n(s)}function f(a){return a===W.dash?(e.consume(a),i=G.htmlComment,p):a===W.leftSquareBracket?(e.consume(a),i=G.htmlCdata,s=0,m):ux(a)?(e.consume(a),i=G.htmlDeclaration,r.interrupt?t:se):n(a)}function p(i){return i===W.dash?(e.consume(i),r.interrupt?t:se):n(i)}function m(i){let a=G.cdataOpeningString;return i===a.charCodeAt(s++)?(e.consume(i),s===a.length?r.interrupt?t:E:m):n(i)}function h(t){return ux(t)?(U(t!==null),e.consume(t),o=String.fromCharCode(t),g):n(t)}function g(s){if(s===W.eof||s===W.slash||s===W.greaterThan||X(s)){let c=s===W.slash,l=o.toLowerCase();return!c&&!a&&NS.includes(l)?(i=G.htmlRaw,r.interrupt?t(s):E(s)):MS.includes(o.toLowerCase())?(i=G.htmlBasic,c?(e.consume(s),_):r.interrupt?t(s):E(s)):(i=G.htmlComplete,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?v(s):y(s))}return s===W.dash||J(s)?(e.consume(s),o+=String.fromCharCode(s),g):n(s)}function _(i){return i===W.greaterThan?(e.consume(i),r.interrupt?t:E):n(i)}function v(t){return Z(t)?(e.consume(t),v):ee(t)}function y(t){return t===W.slash?(e.consume(t),ee):t===W.colon||t===W.underscore||ux(t)?(e.consume(t),b):Z(t)?(e.consume(t),y):ee(t)}function b(t){return t===W.dash||t===W.dot||t===W.colon||t===W.underscore||J(t)?(e.consume(t),b):x(t)}function x(t){return t===W.equalsTo?(e.consume(t),S):Z(t)?(e.consume(t),x):y(t)}function S(t){return t===W.eof||t===W.lessThan||t===W.equalsTo||t===W.greaterThan||t===W.graveAccent?n(t):t===W.quotationMark||t===W.apostrophe?(e.consume(t),c=t,C):Z(t)?(e.consume(t),S):w(t)}function C(t){return t===c?(e.consume(t),c=null,T):t===W.eof||Y(t)?n(t):(e.consume(t),C)}function w(t){return t===W.eof||t===W.quotationMark||t===W.apostrophe||t===W.slash||t===W.lessThan||t===W.equalsTo||t===W.greaterThan||t===W.graveAccent||X(t)?x(t):(e.consume(t),w)}function T(e){return e===W.slash||e===W.greaterThan||Z(e)?y(e):n(e)}function ee(t){return t===W.greaterThan?(e.consume(t),te):n(t)}function te(t){return t===W.eof||Y(t)?E(t):Z(t)?(e.consume(t),te):n(t)}function E(t){return t===W.dash&&i===G.htmlComment?(e.consume(t),ie):t===W.lessThan&&i===G.htmlRaw?(e.consume(t),O):t===W.greaterThan&&i===G.htmlDeclaration?(e.consume(t),ce):t===W.questionMark&&i===G.htmlInstruction?(e.consume(t),se):t===W.rightSquareBracket&&i===G.htmlCdata?(e.consume(t),oe):Y(t)&&(i===G.htmlBasic||i===G.htmlComplete)?(e.exit(K.htmlFlowData),e.check(FS,le,D)(t)):t===W.eof||Y(t)?(e.exit(K.htmlFlowData),D(t)):(e.consume(t),E)}function D(t){return e.check(Qx,ne,le)(t)}function ne(t){return U(Y(t)),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),re}function re(t){return t===W.eof||Y(t)?D(t):(e.enter(K.htmlFlowData),E(t))}function ie(t){return t===W.dash?(e.consume(t),se):E(t)}function O(t){return t===W.slash?(e.consume(t),o=``,ae):E(t)}function ae(t){if(t===W.greaterThan){let n=o.toLowerCase();return NS.includes(n)?(e.consume(t),ce):E(t)}return ux(t)&&o.length<G.htmlRawSizeMax?(U(t!==null),e.consume(t),o+=String.fromCharCode(t),ae):E(t)}function oe(t){return t===W.rightSquareBracket?(e.consume(t),se):E(t)}function se(t){return t===W.greaterThan?(e.consume(t),ce):t===W.dash&&i===G.htmlComment?(e.consume(t),se):E(t)}function ce(t){return t===W.eof||Y(t)?(e.exit(K.htmlFlowData),le(t)):(e.consume(t),ce)}function le(n){return e.exit(K.htmlFlow),t(n)}}function RS(e,t,n){return r;function r(r){return U(Y(r),`expected a line ending`),e.enter(K.lineEnding),e.consume(r),e.exit(K.lineEnding),e.attempt(Hx,t,n)}}var zS={name:`htmlText`,tokenize:BS};function BS(e,t,n){let r=this,i,a,o;return s;function s(t){return U(t===W.lessThan,"expected `<`"),e.enter(K.htmlText),e.enter(K.htmlTextData),e.consume(t),c}function c(t){return t===W.exclamationMark?(e.consume(t),l):t===W.slash?(e.consume(t),x):t===W.questionMark?(e.consume(t),y):ux(t)?(e.consume(t),w):n(t)}function l(t){return t===W.dash?(e.consume(t),u):t===W.leftSquareBracket?(e.consume(t),a=0,m):ux(t)?(e.consume(t),v):n(t)}function u(t){return t===W.dash?(e.consume(t),p):n(t)}function d(t){return t===W.eof?n(t):t===W.dash?(e.consume(t),f):Y(t)?(o=d,O(t)):(e.consume(t),d)}function f(t){return t===W.dash?(e.consume(t),p):d(t)}function p(e){return e===W.greaterThan?ie(e):e===W.dash?f(e):d(e)}function m(t){let r=G.cdataOpeningString;return t===r.charCodeAt(a++)?(e.consume(t),a===r.length?h:m):n(t)}function h(t){return t===W.eof?n(t):t===W.rightSquareBracket?(e.consume(t),g):Y(t)?(o=h,O(t)):(e.consume(t),h)}function g(t){return t===W.rightSquareBracket?(e.consume(t),_):h(t)}function _(t){return t===W.greaterThan?ie(t):t===W.rightSquareBracket?(e.consume(t),_):h(t)}function v(t){return t===W.eof||t===W.greaterThan?ie(t):Y(t)?(o=v,O(t)):(e.consume(t),v)}function y(t){return t===W.eof?n(t):t===W.questionMark?(e.consume(t),b):Y(t)?(o=y,O(t)):(e.consume(t),y)}function b(e){return e===W.greaterThan?ie(e):y(e)}function x(t){return ux(t)?(e.consume(t),S):n(t)}function S(t){return t===W.dash||J(t)?(e.consume(t),S):C(t)}function C(t){return Y(t)?(o=C,O(t)):Z(t)?(e.consume(t),C):ie(t)}function w(t){return t===W.dash||J(t)?(e.consume(t),w):t===W.slash||t===W.greaterThan||X(t)?T(t):n(t)}function T(t){return t===W.slash?(e.consume(t),ie):t===W.colon||t===W.underscore||ux(t)?(e.consume(t),ee):Y(t)?(o=T,O(t)):Z(t)?(e.consume(t),T):ie(t)}function ee(t){return t===W.dash||t===W.dot||t===W.colon||t===W.underscore||J(t)?(e.consume(t),ee):te(t)}function te(t){return t===W.equalsTo?(e.consume(t),E):Y(t)?(o=te,O(t)):Z(t)?(e.consume(t),te):T(t)}function E(t){return t===W.eof||t===W.lessThan||t===W.equalsTo||t===W.greaterThan||t===W.graveAccent?n(t):t===W.quotationMark||t===W.apostrophe?(e.consume(t),i=t,D):Y(t)?(o=E,O(t)):Z(t)?(e.consume(t),E):(e.consume(t),ne)}function D(t){return t===i?(e.consume(t),i=void 0,re):t===W.eof?n(t):Y(t)?(o=D,O(t)):(e.consume(t),D)}function ne(t){return t===W.eof||t===W.quotationMark||t===W.apostrophe||t===W.lessThan||t===W.equalsTo||t===W.graveAccent?n(t):t===W.slash||t===W.greaterThan||X(t)?T(t):(e.consume(t),ne)}function re(e){return e===W.slash||e===W.greaterThan||X(e)?T(e):n(e)}function ie(r){return r===W.greaterThan?(e.consume(r),e.exit(K.htmlTextData),e.exit(K.htmlText),t):n(r)}function O(t){return U(o,`expected return state`),U(Y(t),`expected eol`),e.exit(K.htmlTextData),e.enter(K.lineEnding),e.consume(t),e.exit(K.lineEnding),ae}function ae(t){return U(r.parser.constructs.disable.null,"expected `disable.null` to be populated"),Z(t)?Q(e,oe,K.linePrefix,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize)(t):oe(t)}function oe(t){return e.enter(K.htmlTextData),o(t)}}var VS={name:`labelEnd`,resolveAll:GS,resolveTo:KS,tokenize:qS},HS={tokenize:JS},US={tokenize:YS},WS={tokenize:XS};function GS(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===K.labelImage||r.type===K.labelLink||r.type===K.labelEnd){let e=r.type===K.labelImage?4:2;r.type=K.data,t+=e}}return e.length!==n.length&&$b(e,0,e.length,n),e}function KS(e,t){let n=e.length,r=0,i,a,o;for(;n--;){let t=e[n][1];if(i){if(t.type===K.link||t.type===K.labelLink&&t._inactive)break;e[n][0]===`enter`&&t.type===K.labelLink&&(t._inactive=!0)}else if(a){if(e[n][0]===`enter`&&(t.type===K.labelImage||t.type===K.labelLink)&&!t._balanced&&(i=n,t.type!==K.labelLink)){r=2;break}}else t.type===K.labelEnd&&(a=n)}U(i!==void 0,"`open` is supposed to be found"),U(a!==void 0,"`close` is supposed to be found");let s={type:e[i][1].type===K.labelLink?K.link:K.image,start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:K.label,start:{...e[i][1].start},end:{...e[a][1].end}},l={type:K.labelText,start:{...e[i+r+2][1].end},end:{...e[a-2][1].start}};return o=[[`enter`,s,t],[`enter`,c,t]],o=q(o,e.slice(i+1,i+r+3)),o=q(o,[[`enter`,l,t]]),U(t.parser.constructs.insideSpan.null,"expected `insideSpan.null` to be populated"),o=q(o,Fx(t.parser.constructs.insideSpan.null,e.slice(i+r+4,a-3),t)),o=q(o,[[`exit`,l,t],e[a-2],e[a-1],[`exit`,c,t]]),o=q(o,e.slice(a+1)),o=q(o,[[`exit`,s,t]]),$b(e,i,e.length,o),e}function qS(e,t,n){let r=this,i=r._labelStarts,a,o;if(i){for(;i.length>0&&i[i.length-1]._balanced;)i.pop();a=i[i.length-1]}return s;function s(t){return U(t===W.rightSquareBracket,"expected `]`"),a?a._inactive?d(t):(o=r.parser.defined.includes(lx(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(K.labelEnd),e.enter(K.labelMarker),e.consume(t),e.exit(K.labelMarker),e.exit(K.labelEnd),c):n(t)}function c(t){return t===W.leftParenthesis?e.attempt(HS,u,o?u:d)(t):t===W.leftSquareBracket?e.attempt(US,u,o?l:d)(t):o?u(t):d(t)}function l(t){return e.attempt(WS,u,d)(t)}function u(e){return U(i,"expected `labelStarts` to be populated"),i.pop(),t(e)}function d(e){return a._balanced=!0,n(e)}}function JS(e,t,n){return r;function r(t){return U(t===W.leftParenthesis,`expected left paren`),e.enter(K.resource),e.enter(K.resourceMarker),e.consume(t),e.exit(K.resourceMarker),i}function i(t){return X(t)?SS(e,a)(t):a(t)}function a(t){return t===W.rightParenthesis?u(t):yS(e,o,s,K.resourceDestination,K.resourceDestinationLiteral,K.resourceDestinationLiteralMarker,K.resourceDestinationRaw,K.resourceDestinationString,G.linkResourceDestinationBalanceMax)(t)}function o(t){return X(t)?SS(e,c)(t):u(t)}function s(e){return n(e)}function c(t){return t===W.quotationMark||t===W.apostrophe||t===W.leftParenthesis?xS(e,l,n,K.resourceTitle,K.resourceTitleMarker,K.resourceTitleString)(t):u(t)}function l(t){return X(t)?SS(e,u)(t):u(t)}function u(r){return r===W.rightParenthesis?(e.enter(K.resourceMarker),e.consume(r),e.exit(K.resourceMarker),e.exit(K.resource),t):n(r)}}function YS(e,t,n){let r=this;return i;function i(t){return U(t===W.leftSquareBracket,`expected left bracket`),bS.call(r,e,a,o,K.reference,K.referenceMarker,K.referenceString)(t)}function a(e){return r.parser.defined.includes(lx(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}function XS(e,t,n){return r;function r(t){return U(t===W.leftSquareBracket,`expected left bracket`),e.enter(K.reference),e.enter(K.referenceMarker),e.consume(t),e.exit(K.referenceMarker),i}function i(r){return r===W.rightSquareBracket?(e.enter(K.referenceMarker),e.consume(r),e.exit(K.referenceMarker),e.exit(K.reference),t):n(r)}}var ZS={name:`labelStartImage`,resolveAll:VS.resolveAll,tokenize:QS};function QS(e,t,n){let r=this,i;return a;function a(t){return U(t===W.exclamationMark,"expected `!`"),e.enter(K.labelImage),e.enter(K.labelImageMarker),e.consume(t),e.exit(K.labelImageMarker),o}function o(t){return t===W.leftSquareBracket?(e.enter(K.labelMarker),e.consume(t),e.exit(K.labelMarker),i=e.exit(K.labelImage),s):n(t)}function s(e){return e===W.caret&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var $S={name:`labelStartLink`,resolveAll:VS.resolveAll,tokenize:eC};function eC(e,t,n){let r=this,i;return a;function a(t){return U(t===W.leftSquareBracket,"expected `[`"),e.enter(K.labelLink),e.enter(K.labelMarker),e.consume(t),e.exit(K.labelMarker),i=e.exit(K.labelLink),o}function o(e){return e===W.caret&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var tC={name:`lineEnding`,tokenize:nC};function nC(e,t){return n;function n(n){return U(Y(n),`expected eol`),e.enter(K.lineEnding),e.consume(n),e.exit(K.lineEnding),Q(e,t,K.linePrefix)}}var rC={name:`thematicBreak`,tokenize:iC};function iC(e,t,n){let r=0,i;return a;function a(t){return e.enter(K.thematicBreak),o(t)}function o(e){return U(e===W.asterisk||e===W.dash||e===W.underscore,"expected `*`, `-`, or `_`"),i=e,s(e)}function s(a){return a===i?(e.enter(K.thematicBreakSequence),c(a)):r>=G.thematicBreakMarkerCountMin&&(a===W.eof||Y(a))?(e.exit(K.thematicBreak),t(a)):n(a)}function c(t){return t===i?(e.consume(t),r++,c):(e.exit(K.thematicBreakSequence),Z(t)?Q(e,s,K.whitespace)(t):s(t))}}var $={continuation:{tokenize:cC},exit:uC,name:`list`,tokenize:sC},aC={partial:!0,tokenize:dC},oC={partial:!0,tokenize:lC};function sC(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===K.linePrefix?i[2].sliceSerialize(i[1],!0).length:0,o=0;return s;function s(t){U(r.containerState,`expected state`);let i=r.containerState.type||(t===W.asterisk||t===W.plusSign||t===W.dash?K.listUnordered:K.listOrdered);if(i===K.listUnordered?!r.containerState.marker||t===r.containerState.marker:px(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===K.listUnordered)return e.enter(K.listItemPrefix),t===W.asterisk||t===W.dash?e.check(rC,n,l)(t):l(t);if(!r.interrupt||t===W.digit1)return e.enter(K.listItemPrefix),e.enter(K.listItemValue),c(t)}return n(t)}function c(t){return U(r.containerState,`expected state`),px(t)&&++o<G.listItemValueSizeMax?(e.consume(t),c):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===W.rightParenthesis||t===W.dot)?(e.exit(K.listItemValue),l(t)):n(t)}function l(t){return U(r.containerState,`expected state`),U(t!==W.eof,"eof (`null`) is not a marker"),e.enter(K.listItemMarker),e.consume(t),e.exit(K.listItemMarker),r.containerState.marker=r.containerState.marker||t,e.check(Hx,r.interrupt?n:u,e.attempt(aC,f,d))}function u(e){return U(r.containerState,`expected state`),r.containerState.initialBlankLine=!0,a++,f(e)}function d(t){return Z(t)?(e.enter(K.listItemPrefixWhitespace),e.consume(t),e.exit(K.listItemPrefixWhitespace),f):n(t)}function f(n){return U(r.containerState,`expected state`),r.containerState.size=a+r.sliceSerialize(e.exit(K.listItemPrefix),!0).length,t(n)}}function cC(e,t,n){let r=this;return U(r.containerState,`expected state`),r.containerState._closeFlow=void 0,e.check(Hx,i,a);function i(n){return U(r.containerState,`expected state`),U(typeof r.containerState.size==`number`,`expected size`),r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,Q(e,t,K.listItemIndent,r.containerState.size+1)(n)}function a(n){return U(r.containerState,`expected state`),r.containerState.furtherBlankLines||!Z(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(oC,t,o)(n))}function o(i){return U(r.containerState,`expected state`),r.containerState._closeFlow=!0,r.interrupt=void 0,U(r.parser.constructs.disable.null,"expected `disable.null` to be populated"),Q(e,e.attempt($,t,n),K.linePrefix,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize)(i)}}function lC(e,t,n){let r=this;return U(r.containerState,`expected state`),U(typeof r.containerState.size==`number`,`expected size`),Q(e,i,K.listItemIndent,r.containerState.size+1);function i(e){U(r.containerState,`expected state`);let i=r.events[r.events.length-1];return i&&i[1].type===K.listItemIndent&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)}}function uC(e){U(this.containerState,`expected state`),U(typeof this.containerState.type==`string`,`expected type`),e.exit(this.containerState.type)}function dC(e,t,n){let r=this;return U(r.parser.constructs.disable.null,"expected `disable.null` to be populated"),Q(e,i,K.listItemPrefixWhitespace,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:G.tabSize+1);function i(e){let i=r.events[r.events.length-1];return!Z(e)&&i&&i[1].type===K.listItemPrefixWhitespace?t(e):n(e)}}var fC={name:`setextUnderline`,resolveTo:pC,tokenize:mC};function pC(e,t){let n=new Ox,r=e.length,i,a,o;for(;r--;)if(e[r][0]===`enter`){if(e[r][1].type===K.content){i=r;break}e[r][1].type===K.paragraph&&(a=r)}else e[r][1].type===K.content&&n.add(r,1,[]),!o&&e[r][1].type===K.definition&&(o=r);U(a!==void 0,"expected a `text` index to be found"),U(i!==void 0,"expected a `text` index to be found"),U(e[i][2]===t,`enter context should be same`),U(e[e.length-1][2]===t,`enter context should be same`);let s={type:K.setextHeading,start:{...e[i][1].start},end:{...e[e.length-1][1].end}};return e[a][1].type=K.setextHeadingText,o?(n.add(a,0,[[`enter`,s,t]]),n.add(o+1,0,[[`exit`,e[i][1],t]]),e[i][1].end={...e[o][1].end}):e[i][1]=s,n.add(e.length,0,[[`exit`,s,t]]),n.consume(e),e}function mC(e,t,n){let r=this,i;return a;function a(t){let a=r.events.length,s;for(U(t===W.dash||t===W.equalsTo,"expected `=` or `-`");a--;)if(r.events[a][1].type!==K.lineEnding&&r.events[a][1].type!==K.linePrefix&&r.events[a][1].type!==K.content){s=r.events[a][1].type===K.paragraph;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(K.setextHeadingLine),i=t,o(t)):n(t)}function o(t){return e.enter(K.setextHeadingLineSequence),s(t)}function s(t){return t===i?(e.consume(t),s):(e.exit(K.setextHeadingLineSequence),Z(t)?Q(e,c,K.lineSuffix)(t):c(t))}function c(r){return r===W.eof||Y(r)?(e.exit(K.setextHeadingLine),t(r)):n(r)}}var hC={tokenize:gC};function gC(e){let t=this,n=e.attempt(Hx,r,e.attempt(this.parser.constructs.flowInitial,i,Q(e,e.attempt(this.parser.constructs.flow,i,e.attempt(mS,i)),K.linePrefix)));return n;function r(r){if(U(r===W.eof||Y(r),`expected eol or eof`),r===W.eof)e.consume(r);else return e.enter(K.lineEndingBlank),e.consume(r),e.exit(K.lineEndingBlank),t.currentConstruct=void 0,n}function i(r){if(U(r===W.eof||Y(r),`expected eol or eof`),r===W.eof)e.consume(r);else return e.enter(K.lineEnding),e.consume(r),e.exit(K.lineEnding),t.currentConstruct=void 0,n}}var _C={resolveAll:xC()},vC=bC(`string`),yC=bC(`text`);function bC(e){return{resolveAll:xC(e===`text`?SC:void 0),tokenize:t};function t(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===W.eof)t.consume(e);else return t.enter(K.data),t.consume(e),s}function s(e){return c(e)?(t.exit(K.data),i(e)):(t.consume(e),s)}function c(e){if(e===W.eof)return!0;let t=r[e],i=-1;if(t)for(U(Array.isArray(t),"expected `disable.null` to be populated");++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}function xC(e){return t;function t(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===K.data&&(i=r,r++):(!t[r]||t[r][1].type!==K.data)&&(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function SC(e,t){let n=new Ox,r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type===K.lineEnding)&&e[r-1][1].type===K.data){let i=e[r-1][1],a=t.sliceStream(i),o=a.length,s=-1,c=0,l;for(;o--;){let e=a[o];if(typeof e==`string`){for(s=e.length;e.charCodeAt(s-1)===W.space;)c++,s--;if(s)break;s=-1}else if(e===W.horizontalTab)l=!0,c++;else if(e!==W.virtualSpace){o++;break}}if(t._contentTypeTextTrailing&&r===e.length&&(c=0),c){let a={type:r===e.length||l||c<G.hardBreakPrefixSizeMin?K.lineSuffix:K.hardBreakTrailing,start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-c,offset:i.end.offset-c},end:{...i.end}};i.end={...a.start},i.start.offset===i.end.offset?Object.assign(i,a):n.add(r,0,[[`enter`,a,t],[`exit`,a,t]])}r++}return n.consume(e),e}var CC=e({attentionMarkers:()=>jC,contentInitial:()=>TC,disable:()=>MC,document:()=>wC,flow:()=>DC,flowInitial:()=>EC,insideSpan:()=>AC,string:()=>OC,text:()=>kC}),wC={[W.asterisk]:$,[W.plusSign]:$,[W.dash]:$,[W.digit0]:$,[W.digit1]:$,[W.digit2]:$,[W.digit3]:$,[W.digit4]:$,[W.digit5]:$,[W.digit6]:$,[W.digit7]:$,[W.digit8]:$,[W.digit9]:$,[W.greaterThan]:Wx},TC={[W.leftSquareBracket]:CS},EC={[W.horizontalTab]:nS,[W.virtualSpace]:nS,[W.space]:nS},DC={[W.numberSign]:kS,[W.asterisk]:rC,[W.dash]:[fC,rC],[W.lessThan]:PS,[W.equalsTo]:fC,[W.underscore]:rC,[W.graveAccent]:eS,[W.tilde]:eS},OC={[W.ampersand]:Xx,[W.backslash]:Jx},kC={[W.carriageReturn]:tC,[W.lineFeed]:tC,[W.carriageReturnLineFeed]:tC,[W.exclamationMark]:ZS,[W.ampersand]:Xx,[W.asterisk]:Ix,[W.lessThan]:[Bx,zS],[W.leftSquareBracket]:$S,[W.backslash]:[DS,Jx],[W.rightSquareBracket]:VS,[W.underscore]:Ix,[W.graveAccent]:oS},AC={null:[Ix,_C]},jC={null:[W.asterisk,W.underscore]},MC={null:[]},NC=n(((e,t)=>{var n=1e3,r=n*60,i=r*60,a=i*24,o=a*7,s=a*365.25;t.exports=function(e,t){t||={};var n=typeof e;if(n===`string`&&e.length>0)return c(e);if(n===`number`&&isFinite(e))return t.long?u(e):l(e);throw Error(`val is not a non-empty string or a valid number. val=`+JSON.stringify(e))};function c(e){if(e=String(e),!(e.length>100)){var t=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);if(t){var c=parseFloat(t[1]);switch((t[2]||`ms`).toLowerCase()){case`years`:case`year`:case`yrs`:case`yr`:case`y`:return c*s;case`weeks`:case`week`:case`w`:return c*o;case`days`:case`day`:case`d`:return c*a;case`hours`:case`hour`:case`hrs`:case`hr`:case`h`:return c*i;case`minutes`:case`minute`:case`mins`:case`min`:case`m`:return c*r;case`seconds`:case`second`:case`secs`:case`sec`:case`s`:return c*n;case`milliseconds`:case`millisecond`:case`msecs`:case`msec`:case`ms`:return c;default:return}}}}function l(e){var t=Math.abs(e);return t>=a?Math.round(e/a)+`d`:t>=i?Math.round(e/i)+`h`:t>=r?Math.round(e/r)+`m`:t>=n?Math.round(e/n)+`s`:e+`ms`}function u(e){var t=Math.abs(e);return t>=a?d(e,t,a,`day`):t>=i?d(e,t,i,`hour`):t>=r?d(e,t,r,`minute`):t>=n?d(e,t,n,`second`):e+` ms`}function d(e,t,n,r){var i=t>=n*1.5;return Math.round(e/n)+` `+r+(i?`s`:``)}})),PC=n(((e,t)=>{function n(e){n.debug=n,n.default=n,n.coerce=c,n.disable=o,n.enable=i,n.enabled=s,n.humanize=NC(),n.destroy=l,Object.keys(e).forEach(t=>{n[t]=e[t]}),n.names=[],n.skips=[],n.formatters={};function t(e){let t=0;for(let n=0;n<e.length;n++)t=(t<<5)-t+e.charCodeAt(n),t|=0;return n.colors[Math.abs(t)%n.colors.length]}n.selectColor=t;function n(e){let t,i=null,a,o;function s(...e){if(!s.enabled)return;let r=s,i=Number(new Date);r.diff=i-(t||i),r.prev=t,r.curr=i,t=i,e[0]=n.coerce(e[0]),typeof e[0]!=`string`&&e.unshift(`%O`);let a=0;e[0]=e[0].replace(/%([a-zA-Z%])/g,(t,i)=>{if(t===`%%`)return`%`;a++;let o=n.formatters[i];if(typeof o==`function`){let n=e[a];t=o.call(r,n),e.splice(a,1),a--}return t}),n.formatArgs.call(r,e),(r.log||n.log).apply(r,e)}return s.namespace=e,s.useColors=n.useColors(),s.color=n.selectColor(e),s.extend=r,s.destroy=n.destroy,Object.defineProperty(s,"enabled",{enumerable:!0,configurable:!1,get:()=>i===null?(a!==n.namespaces&&(a=n.namespaces,o=n.enabled(e)),o):i,set:e=>{i=e}}),typeof n.init==`function`&&n.init(s),s}function r(e,t){let r=n(this.namespace+(t===void 0?`:`:t)+e);return r.log=this.log,r}function i(e){n.save(e),n.namespaces=e,n.names=[],n.skips=[];let t=(typeof e==`string`?e:``).trim().replace(/\s+/g,`,`).split(`,`).filter(Boolean);for(let e of t)e[0]===`-`?n.skips.push(e.slice(1)):n.names.push(e)}function a(e,t){let n=0,r=0,i=-1,a=0;for(;n<e.length;)if(r<t.length&&(t[r]===e[n]||t[r]===`*`))t[r]===`*`?(i=r,a=n,r++):(n++,r++);else if(i!==-1)r=i+1,a++,n=a;else return!1;for(;r<t.length&&t[r]===`*`;)r++;return r===t.length}function o(){let e=[...n.names,...n.skips.map(e=>`-`+e)].join(`,`);return n.enable(``),e}function s(e){for(let t of n.skips)if(a(e,t))return!1;for(let t of n.names)if(a(e,t))return!0;return!1}function c(e){return e instanceof Error?e.stack||e.message:e}function l(){console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")}return n.enable(n.load()),n}t.exports=n})),FC=(0,t(n(((e,t)=>{e.formatArgs=r,e.save=i,e.load=a,e.useColors=n,e.storage=o(),e.destroy=(()=>{let e=!1;return()=>{e||(e=!0,console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))}})(),e.colors=`#0000CC.#0000FF.#0033CC.#0033FF.#0066CC.#0066FF.#0099CC.#0099FF.#00CC00.#00CC33.#00CC66.#00CC99.#00CCCC.#00CCFF.#3300CC.#3300FF.#3333CC.#3333FF.#3366CC.#3366FF.#3399CC.#3399FF.#33CC00.#33CC33.#33CC66.#33CC99.#33CCCC.#33CCFF.#6600CC.#6600FF.#6633CC.#6633FF.#66CC00.#66CC33.#9900CC.#9900FF.#9933CC.#9933FF.#99CC00.#99CC33.#CC0000.#CC0033.#CC0066.#CC0099.#CC00CC.#CC00FF.#CC3300.#CC3333.#CC3366.#CC3399.#CC33CC.#CC33FF.#CC6600.#CC6633.#CC9900.#CC9933.#CCCC00.#CCCC33.#FF0000.#FF0033.#FF0066.#FF0099.#FF00CC.#FF00FF.#FF3300.#FF3333.#FF3366.#FF3399.#FF33CC.#FF33FF.#FF6600.#FF6633.#FF9900.#FF9933.#FFCC00.#FFCC33`.split(`.`);function n(){if(typeof window<`u`&&window.process&&(window.process.type===`renderer`||window.process.__nwjs))return!0;if(typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))return!1;let e;return typeof document<`u`&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<`u`&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<`u`&&navigator.userAgent&&(e=navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/))&&parseInt(e[1],10)>=31||typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)}function r(e){if(e[0]=(this.useColors?`%c`:``)+this.namespace+(this.useColors?` %c`:` `)+e[0]+(this.useColors?`%c `:` `)+`+`+t.exports.humanize(this.diff),!this.useColors)return;let n=`color: `+this.color;e.splice(1,0,n,`color: inherit`);let r=0,i=0;e[0].replace(/%[a-zA-Z%]/g,e=>{e!==`%%`&&(r++,e===`%c`&&(i=r))}),e.splice(i,0,n)}e.log=console.debug||console.log||(()=>{});function i(t){try{t?e.storage.setItem(`debug`,t):e.storage.removeItem(`debug`)}catch{}}function a(){let t;try{t=e.storage.getItem(`debug`)||e.storage.getItem(`DEBUG`)}catch{}return!t&&typeof process<`u`&&`env`in process&&(t={}.DEBUG),t}function o(){try{return localStorage}catch{}}t.exports=PC()(e);var{formatters:s}=t.exports;s.j=function(e){try{return JSON.stringify(e)}catch(e){return`[UnexpectedJSONParseError]: `+e.message}}}))(),1).default)(`micromark`);function IC(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c=!0,l={attempt:T(C),check:T(w),consume:b,enter:x,exit:S,interrupt:T(w,{interrupt:!0})},u={code:W.eof,containerState:{},defineSkip:_,events:[],now:g,parser:e,previous:W.eof,sliceSerialize:m,sliceStream:h,write:p},d=t.tokenize.call(u,l),f;return t.resolveAll&&a.push(t),u;function p(e){return o=q(o,e),v(),o[o.length-1]===W.eof?(ee(t,0),u.events=Fx(a,u.events,u),u.events):[]}function m(e,t){return RC(h(e),t)}function h(e){return LC(o,e)}function g(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function _(e){i[e.line]=e.column,E(),FC("position: define skip: `%j`",r)}function v(){for(;r._index<o.length;){let e=o[r._index];if(typeof e==`string`){let t=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===t&&r._bufferIndex<e.length;)y(e.charCodeAt(r._bufferIndex))}else y(e)}}function y(e){U(c===!0,`expected character to be consumed`),c=void 0,FC("main: passing `%s` to %s",e,d&&d.name),f=e,U(typeof d==`function`,`expected state`),d=d(e)}function b(e){U(e===f,`expected given code to equal expected code`),FC("consume: `%s`",e),U(c===void 0,"expected code to not have been consumed: this might be because `return x(code)` instead of `return x` was used"),U(e===null?u.events.length===0||u.events[u.events.length-1][0]===`exit`:u.events[u.events.length-1][0]===`enter`,`expected last token to be open`),Y(e)?(r.line++,r.column=1,r.offset+=e===W.carriageReturnLineFeed?2:1,E(),FC("position: after eol: `%j`",r)):e!==W.virtualSpace&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),u.previous=e,c=!0}function x(e,t){let n=t||{};return n.type=e,n.start=g(),U(typeof e==`string`,`expected string type`),U(e.length>0,`expected non-empty string`),FC("enter: `%s`",e),u.events.push([`enter`,n,u]),s.push(n),n}function S(e){U(typeof e==`string`,`expected string type`),U(e.length>0,`expected non-empty string`);let t=s.pop();return U(t,`cannot close w/o open tokens`),t.end=g(),U(e===t.type,`expected exit token to match current token`),U(t.start._index!==t.end._index||t.start._bufferIndex!==t.end._bufferIndex,"expected non-empty token (`"+e+"`)"),FC("exit: `%s`",t.type),u.events.push([`exit`,t,u]),t}function C(e,t){ee(e,t.from)}function w(e,t){t.restore()}function T(e,t){return n;function n(n,r,i){let a,o,s,d;return Array.isArray(n)?m(n):`tokenize`in n?m([n]):p(n);function p(e){return t;function t(t){let n=t!==null&&e[t],r=t!==null&&e.null;return m([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}function m(e){return a=e,o=0,e.length===0?(U(i,"expected `bogusState` to be given"),i):h(e[o])}function h(e){return n;function n(n){return d=te(),s=e,e.partial||(u.currentConstruct=e),U(u.parser.constructs.disable.null,"expected `disable.null` to be populated"),e.name&&u.parser.constructs.disable.null.includes(e.name)?_(n):e.tokenize.call(t?Object.assign(Object.create(u),t):u,l,g,_)(n)}}function g(t){return U(t===f,`expected code`),c=!0,e(s,d),r}function _(e){return U(e===f,`expected code`),c=!0,d.restore(),++o<a.length?h(a[o]):i}}}function ee(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&$b(u.events,t,u.events.length-t,e.resolve(u.events.slice(t),u)),e.resolveTo&&(u.events=e.resolveTo(u.events,u)),U(e.partial||u.events.length===0||u.events[u.events.length-1][0]===`exit`,`expected last token to end`)}function te(){let e=g(),t=u.previous,n=u.currentConstruct,i=u.events.length,a=Array.from(s);return{from:i,restore:o};function o(){r=e,u.previous=t,u.currentConstruct=n,u.events.length=i,s=a,E(),FC("position: restore: `%j`",r)}}function E(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function LC(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)U(a>-1,`expected non-negative end buffer index`),U(r>-1,`expected non-negative start buffer index`),o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):(U(r===0,"expected `startBufferIndex` to be `0`"),o.shift())}a>0&&o.push(e[i].slice(0,a))}return o}function RC(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case W.carriageReturn:o=Qb.cr;break;case W.lineFeed:o=Qb.lf;break;case W.carriageReturnLineFeed:o=Qb.cr+Qb.lf;break;case W.horizontalTab:o=t?Qb.space:Qb.ht;break;case W.virtualSpace:if(!t&&i)continue;o=Qb.space;break;default:U(typeof a==`number`,`expected number`),o=String.fromCharCode(a)}i=a===W.horizontalTab,r.push(o)}return r.join(``)}function zC(e){let t={constructs:tx([CC,...(e||{}).extensions||[]]),content:n(Ex),defined:[],document:n(Ax),flow:n(hC),lazy:{},string:n(vC),text:n(yC)};return t;function n(e){return n;function n(n){return IC(t,e,n)}}}function BC(e){for(;!fS(e););return e}var VC=/[\0\t\n\r]/g;function HC(){let e=1,t=``,n=!0,r;return i;function i(i,a,o){i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i));let s=[],c=0;for(t=``,n&&=(i.charCodeAt(0)===W.byteOrderMarker&&c++,void 0);c<i.length;){VC.lastIndex=c;let n=VC.exec(i),a=n&&n.index!==void 0?n.index:i.length,o=i.charCodeAt(a);if(!n){t=i.slice(c);break}if(o===W.lf&&c===a&&r)s.push(W.carriageReturnLineFeed),r=void 0;else switch(r&&=(s.push(W.carriageReturn),void 0),c<a&&(s.push(i.slice(c,a)),e+=a-c),o){case W.nul:s.push(W.replacementCharacter),e++;break;case W.ht:{let t=Math.ceil(e/G.tabSize)*G.tabSize;for(s.push(W.horizontalTab);e++<t;)s.push(W.virtualSpace);break}case W.lf:s.push(W.lineFeed),e=1;break;default:r=!0,e=1}c=a+1}return o&&(r&&s.push(W.carriageReturn),t&&s.push(t),s.push(W.eof)),s}}function UC(e,t,n){return typeof t!=`string`&&(n=t,t=void 0),wx(n)(BC(zC(n).document().write(HC()(e,t,!0))))}function WC(e,t={}){let n=UC(e),r=new DOMParser().parseFromString(`<!DOCTYPE html><html><body><div>${n}</div></body></html>`,`text/html`);r.normalize(),GC(r.body);for(let e of r.querySelectorAll(`a[href]`))e.setAttribute(`target`,`blank`),e.setAttribute(`rel`,`noopener noreferrer`),e.setAttribute(`href`,Ht(e.getAttribute(`href`),t.baseUrl));for(let e of r.querySelectorAll(`img[src]`))e.setAttribute(`src`,Ht(e.getAttribute(`src`),t.baseUrl));let i=r.body.removeChild(r.querySelector(`body > div`));return i.className=`markdown`,i}function GC(e){if(e.nodeType!==3){if(e.nodeType!==1||/^(script|iframe|object|embed|svg)$/i.test(e.tagName))return e.remove();for(let t=e.attributes.length;t--;){let n=e.attributes[t].name;/^(class|id|name|href|src|alt|align|valign|(on[a-z]+))$/i.test(n)||e.attributes.removeNamedItem(n)}for(let t=e.childNodes.length;t--;)GC(e.childNodes[t])}}var KC=A`
    dialog {
        position: fixed;
        bottom: var(--gs-basic-spacing);
        margin-right: var(--gs-basic-spacing);
        max-width: 600px;
    }

    .markdown {
        img {
            max-width: 350px;
            display: block;
            margin: 1em auto;
        }

        p:first-child {
            margin-top: 0;
        }

        p:last-child {
            margin-bottom: 0;
        }
    }

    .collapse {
        all: unset;
        position: absolute;
        right: var(--gs-basic-spacing);
        top: var(--gs-basic-spacing);
        background: none;
        border: none;
        font-size: 1.1em;

        border-radius: 2px;
        padding: 0 0.2em;
        cursor: pointer;

        &:focus {
            outline: revert;
        }

        svg {
            transition: transform 0.5s;
        }

        &:hover {
            background-color: #e8e8e8;
        }
    }

    dialog:not(.collapsed) .content:not(:hover) .collapse {
        animation: move 0.25s 0.5s 3 linear;

        @keyframes move {
            0% {
                transform: translateY(0);
            }
            25% {
                transform: translateY(-2px);
            }
            75% {
                transform: translateY(2px);
            }
            100% {
                transform: translateY(0);
            }
        }
    }

    dialog.collapsed {
        section,
        footer {
            display: none;
        }

        header {
            padding-bottom: var(--gs-basic-spacing);
            padding-right: 3em;
        }

        .collapse {
            svg {
                transform: rotate(180deg);
            }
        }
    }

    .non-modal-backdrop {
        pointer-events: none;

        position: fixed;
        inset: 0;

        opacity: 1;
        transition: opacity 0.2s ease-in-out;

        @media (prefers-reduced-motion: reduce) {
            transition-duration: 0.1s;
        }

        @starting-style {
            opacity: 0;
        }

        background: linear-gradient(
            160deg,
            transparent 70%,
            rgba(0, 0, 0, 0.2)
        );

        &.closing {
            opacity: 0;
        }
    }

    .bookmark-plot {
        margin-top: var(--gs-basic-spacing);
    }

    .bookmark-plot-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--gs-basic-spacing);
        margin-bottom: calc(var(--gs-basic-spacing) * 0.5);

        span {
            font-weight: bold;
            font-size: 90%;
        }
    }

    .bookmark-plot-preview {
        inline-size: min(520px, 70vw);
        block-size: 220px;
        border: 1px solid var(--gs-dialog-stroke-color, #d0d0d0);
    }

    .bookmark-plot-error {
        color: #8a1f11;
    }
`,qC=class extends F{static properties={...super.properties,entry:{},mode:{type:String},allowImport:{type:Boolean},baseUrl:{type:String},plotResults:{state:!0},plotBookmarkContext:{},entryIndex:{state:!0}};static styles=[...super.styles,KC];constructor(){super(),this.entry=null,this.mode=`default`,this.allowImport=!1,this.baseUrl=``,this.plotResults=[],this.plotBookmarkContext=void 0,this.modal=!1,this.names=[],this.entryIndex=-1,this.#e=[],this.#t=0}#e;#t;disconnectedCallback(){this.#i(),super.disconnectedCallback()}updated(e){super.updated?.(e),e.has(`plotResults`)&&this.#a()}willUpdate(e){super.willUpdate(e);let t=this.names?.length??0;t&&(this.entryIndex=this.names.indexOf(this.entry?.name));let n=this.mode==`tour`&&t?` ${this.entryIndex+1} of ${this.names.length}`:``;this.dialogTitle=`${this.mode==`shared`?`Shared bookmark`:`Bookmark`}${n}: ${this.entry.name??`Unnamed`}`}async#n(e){e<0||e>=this.names.length||this.dispatchEvent(new CustomEvent(`gs-jump-to-bookmark`,{bubbles:!0,composed:!0,detail:{name:this.names[e]}}))}renderHeader(){return j`${super.renderHeader()}
            <button
                title="Collapse"
                class="btn collapse"
                @click=${e=>e.target.closest(`dialog`).classList.toggle(`collapsed`)}
            >
                ${P(Wn).node[0]}
            </button> `}renderBody(){let e=this.entry,t=e.notes?WC(e.notes,{baseUrl:this.baseUrl}):j`<span class="no-notes">No notes provided</span>`;return j`<div class="notes">${t}</div>
            ${this.#r()}`}#r(){return this.plotResults.length?j`<div class="bookmark-plots">
            ${this.plotResults.map((e,t)=>e.error||!e.plot?j`<div class="bookmark-plot bookmark-plot-error">
                        ${e.error??`Plot could not be rebuilt.`}
                    </div>`:j`<div class="bookmark-plot">
                    <div class="bookmark-plot-title">
                        <span>${e.plot.title}</span>
                        <button
                            class="btn"
                            type="button"
                            @click=${()=>Pf(e.plot,{bookmarkContext:this.plotBookmarkContext})}
                        >
                            ${P(Cn).node[0]} Open larger
                        </button>
                    </div>
                    <div
                        class="bookmark-plot-preview"
                        data-plot-index=${t}
                    ></div>
                </div>`)}
        </div>`:``}#i(){this.#t++;for(let e of this.#e)e.finalize();this.#e=[]}async#a(){this.#i();let e=this.#t;for(let[t,n]of this.plotResults.entries()){if(!n.plot)continue;let r=this.renderRoot.querySelector(`.bookmark-plot-preview[data-plot-index="${t}"]`);if(r){let t=await df(r,n.plot);e===this.#t&&this.isConnected?this.#e.push(t):t.finalize()}}}renderButtons(){return[this.mode==`shared`&&this.allowImport?this.makeButton(`Import bookmark`,()=>(this.dispatchEvent(new CustomEvent(`gs-import-bookmark`,{bubbles:!0,composed:!0,detail:{entry:this.entry}})),!0),{iconDef:qn}):j``,this.makeCloseButton(this.mode==`tour`?`End tour`:`Close`),this.names.length&&this.mode==`tour`?j`<button
                      class="btn"
                      @click=${async()=>{await this.#n(this.entryIndex-1)}}
                      ?disabled=${this.entryIndex<=0}
                  >
                      ${P(Dn).node[0]} Previous
                  </button>`:j``,this.names.length&&this.mode==`tour`?j`<button
                      class="btn"
                      @click=${async()=>{await this.#n(this.entryIndex+1)}}
                      autofocus
                      ?disabled=${this.entryIndex>=this.names.length-1}
                  >
                      Next ${P(fn).node[0]}
                  </button>`:j``]}closeDialog(){this.triggerClose()}};customElements.define(`gs-bookmark-info-box`,qC);function JC(e){let t=e.getResolvedScaleType();return t===`band`||t===`point`?!1:!e.getLinkedSelectionDomainInfo?.()?.persist}function YC(e,t){let n={};for(let[r,i]of e.getNamedScaleResolutions().entries())t(i)&&JC(i)&&(n[r]=i.getComplexDomain());return n}function XC(e,t={}){let n={name:void 0,actions:e.provenance.getBookmarkableActionHistory(),scaleDomains:{}},r=e.store.getState().viewSettings,i=e.genomeSpy.viewRoot;if(i){let e=U_(i,r);e&&(n.viewSettings=e)}return n.scaleDomains=YC(e.genomeSpy,e=>e.isZoomable()),t.plots?.length&&(n.plots=t.plots.slice()),n}function ZC(e){return{getLocalBookmarkDatabase:()=>e.localBookmarkDatabase,createBookmark:t=>XC(e,{plots:t}),saveLocalBookmark:t=>e.localBookmarkDatabase.put(t)}}function QC(e){for(let t of e.genomeSpy.getNamedScaleResolutions().values())t.isZoomable()&&t.resetZoom();e.provenance.isUndoable()&&e.provenance.activateInitialState(),e.viewVisibility.restoreChoices(void 0)}async function $C(e,t){try{if(e.actions){if(t.provenance.isUndoable()&&(t.provenance.activateInitialState(),await t.getSampleView?.()?.awaitMetadataReady()),!t.intentPipeline)throw Error(`Intent pipeline is required to restore bookmarks.`);await t.intentPipeline.submit(e.actions,{submissionKind:`bookmark`}),await t.paramProvenanceBridge?.whenApplied()}t.viewVisibility.restoreChoices(e.viewSettings);let n=[];for(let[r,i]of Object.entries(e.scaleDomains??{})){let e=t.genomeSpy.getNamedScaleResolutions().get(r);e?n.push(e.zoomTo(i)):console.warn(`Cannot restore scale domain. Unknown name: ${r}`)}return await Promise.all(n),{plots:await ew(e,t)}}catch(e){return console.error(e),t.store.getState().intentStatus?.status===`error`||(I(j`<p>Cannot restore the state:</p>
                <p>${e}</p>`,{type:`error`}),t.provenance.activateInitialState()),{plots:[]}}}async function ew(e,t){let n=e.plots??[];if(!n.length)return[];let r=await t.getAgentApi(),i=[];for(let e of n)try{let t=await r.buildSampleAttributePlot(e.definition);if(!t)throw Error(`Plot could not be rebuilt.`);i.push({plot:t})}catch(e){i.push({error:e instanceof Error?e.message:String(e)})}return i}async function tw(e,t){if(await gf(t.localBookmarkDatabase,e,`add`))try{await t.localBookmarkDatabase.put(e)}catch(e){console.warn(e),I(`Cannot import bookmark: ${e}`,{type:`error`})}}async function nw(e,t,n={}){let r=await $C(e,t);if(r.plots.length||e.notes||n.mode==`shared`&&(e.name||e.notes)){await rw(e,t,{...n,plotResults:r.plots});return}let i=document.body.querySelector(`gs-bookmark-info-box`);i&&i.closeDialog()}async function rw(e,t,n={}){let r=t.getSampleView(),i=document.body.querySelector(`gs-bookmark-info-box`);if(i)i.baseUrl=iw(t,n),i.entry=e,i.mode=n.mode??`default`,i.plotResults=n.plotResults??[],i.plotBookmarkContext=ZC(t);else{L(`gs-bookmark-info-box`,async r=>{r.baseUrl=iw(t,n),r.entry=e,r.mode=n.mode??`default`,r.plotResults=n.plotResults??[],r.plotBookmarkContext=ZC(t),r.allowImport=!!n.database,n.database&&(r.names=await n.database.getNames())}).then(async()=>{!r?.disposed&&n.mode==`tour`&&await t.runCohortOperation(async()=>{let e=n.afterTourBookmark;if(typeof e==`string`){let r=await n.database.get(e);if(!r)throw Error(`No such bookmark: ${e}`);await $C(r,t)}else e===null||QC(t)})});let i=document.body.querySelector(`gs-bookmark-info-box`);n.database&&(i.addEventListener(`gs-jump-to-bookmark`,async e=>{r?.disposed||await t.runCohortOperation(async()=>{let r=e.detail.name;await nw(await n.database.get(r),t,n)})}),i.addEventListener(`gs-import-bookmark`,async e=>{r?.disposed||await tw(e.detail.entry,t)}))}}function iw(e,t){return t.database?.baseUrl??t.baseUrl??e.bookmarkBaseUrl}var aw=class extends M{#e=0;constructor(){super(),this.app=void 0}connectedCallback(){super.connectedCallback(),this.dispatchEvent(cb(`app`,e=>{this.app=e}))}createRenderRoot(){return this}#t(){return XC(this.app)}async#n(){let e=this.#t();await gf(void 0,e,`share`)&&kf(e,!1)}async#r(e,t){let n=t?await e.get(t):void 0,r=!!n,i=this.#t();if(i.name??=n?.name,i.notes??=n?.notes,i.plots??=n?.plots,await gf(e,i,r?`edit`:`add`))try{await e.put(i,n?.name),this.requestUpdate()}catch(e){I(`${e}`,{title:`Cannot save the bookmark!`})}}async#i(e,t){return this.app.runCohortOperation(async()=>{let n=await e.get(t);n&&await nw(n,this.app,{database:e})})}#a(e,t){let n=()=>I(j`The bookmark <em>${t}</em> will be deleted.`,{title:`Are you sure?`,confirm:!0}).then(async n=>{n&&(await e.delete(t),this.requestUpdate())}),r=[],i=e==this.app.globalBookmarkDatabase;return i||(r.push({label:`Edit and replace...`,icon:dn,callback:()=>this.#r(e,t)}),r.push({label:`Delete`,icon:hn,callback:n})),r.push({label:`Share...`,icon:sn,callback:async()=>kf(await e.get(t),i)}),r}async#o(e,t){let n=(await e.getNames()).map(t=>({label:t,callback:()=>this.#i(e,t),ellipsisSubmenu:this.#a(e,t)}));return n.length?[{type:`divider`},{label:t,type:`header`},...n]:[]}#s(e){let t=[[this.app.globalBookmarkDatabase,`Bookmarks on the server`],[this.app.localBookmarkDatabase,`Bookmarks in the web browser`]],n=t.map(([e,t])=>e?[{type:`divider`},{label:t,type:`header`},{label:`Loading...`}]:[]);return t.forEach(([t,r],i)=>{t&&this.#o(t,r).then(t=>{n[i]=t,e(n.flat())}).catch(()=>{n[i]=[{type:`divider`},{label:r,type:`header`},{label:`Could not load bookmarks.`}],e(n.flat())})}),n.flat()}#c(e){let t=e.currentTarget,n=++this.#e;if(Kd(t)){qd();return}let r=this.app.localBookmarkDatabase?[{label:`Add bookmark...`,callback:()=>this.#r(this.app.localBookmarkDatabase)}]:[],i=this.#s(e=>{n===this.#e&&Kd(t)&&Wd({items:[...r,...e],mode:`command`,label:`Bookmarks`},t)});Wd({items:[...r,...i],mode:`command`,label:`Bookmarks`},t)}render(){let e=this.app.localBookmarkDatabase||this.app.globalBookmarkDatabase?j`
                      <div class="bookmark-dropdown">
                          <button
                              class="tool-btn"
                              title="Bookmarks"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              @click=${this.#c}
                          >
                              ${P(qn).node[0]}
                          </button>
                      </div>
                  `:k;return j`
            <div class="btn-group">
                ${e}
                <button
                    class="tool-btn"
                    title="Share"
                    @click=${()=>this.#n()}
                >
                    ${P(sn).node[0]}
                </button>
            </div>
        `}};customElements.define(`genome-spy-bookmark-button`,aw);var ow=class extends F{constructor(){super(),this.dialogTitle=`About GenomeSpy App`}renderBody(){return j` <div style="display: flex; gap: 1em">
            <div style="width: 8em">
                <img title="GenomeSpy" alt="GenomeSpy" src="${Mr}" />
            </div>

            <div style="max-width: 28em">
                <p>
                    ${ob.description}<br />
                    Read more about it on
                    <a href="${ob.homepage}" target="_blank"
                        >${ob.homepage}</a
                    >.
                </p>
                <p>
                    Copyright 2026 ${ob.author?.name??`The author`}
                    and contributors.<br />
                    ${ob.license} license.
                </p>
                <p>
                    Version: ${sb(ob.version)}
                    ${`commitHash`in ob?`(${ob.commitHash})`:k}
                </p>

                <p style="font-size: 85%">
                    GenomeSpy is developed in
                    <a
                        href="https://www.helsinki.fi/en/researchgroups/systems-biology-of-drug-resistance-in-cancer"
                        target="_blank"
                        >The Systems Biology of Drug Resistance in Cancer</a
                    >
                    group at the
                    <a href="https://www.helsinki.fi/en" target="_blank"
                        >University of Helsinki</a
                    >.
                </p>

                <p style="font-size: 85%">
                    This project has received funding from the European Union's
                    Horizon 2020 research and innovation programme under grant
                    agreement No. 965193
                    <a href="https://www.deciderproject.eu/" target="_blank"
                        >DECIDER</a
                    >
                    and No. 847912
                    <a href="https://www.rescuer.uio.no/" target="_blank"
                        >RESCUER</a
                    >, as well as from the Biomedicum Helsinki Foundation, the
                    Sigrid Jusélius Foundation, and the Cancer Foundation
                    Finland.
                </p>
            </div>
        </div>`}};customElements.define(`gs-about-dialog`,ow);var sw=class extends F{static properties={...super.properties,source:{attribute:!1},filename:{type:String},_saving:{state:!0},_exportError:{state:!0}};static styles=[...super.styles,A`
            dialog {
                box-sizing: border-box;
                width: min(500px, calc(100vw - 24px));
                min-width: 0;
                max-height: calc(100dvh - 24px);
            }
        `];constructor(){super(),this.source=void 0,this.filename=``,this._saving=!1,this._exportError=``,this.addEventListener(`gs-dialog-closed`,e=>{e.composedPath()[0]===this&&!this.renderRoot.querySelector(`dialog`)?.open&&this.resetSession()})}session;async show(){await this.updateComplete,this.isConnected&&this.openDialog()}openDialog(){this.source&&!this.renderRoot.querySelector(`dialog`)?.open&&(this.session={source:this.source},this._exportError=``,super.openDialog(),this.onExportOpen(this.source))}updated(e){super.updated(e),e.has(`source`)&&this.session&&this.source!==this.session.source&&(this.finish({ok:!1,reason:`source-changed`}),this.triggerClose())}triggerClose(){this.resetSession(),super.triggerClose()}disconnectedCallback(){this.resetSession(),super.disconnectedCallback()}resetSession(){this.session=void 0,this._saving=!1}onExportOpen(e){}isCurrentSession(e){return this.isConnected&&!!e&&this.session===e&&this.source===e.source&&this.renderRoot.querySelector(`dialog`)?.open===!0}renderExportError(){return this._exportError?j`<div class="gs-alert danger" role="alert">
                  ${this._exportError}
              </div>`:k}async download(e){let t=this.session;if(!this.isCurrentSession(t)||this._saving)return!0;this._saving=!0,this._exportError=``;try{let{blob:n,data:r}=await e(t.source);if(!this.isCurrentSession(t))return!0;let i=await cw(n);if(!this.isCurrentSession(t))return!0;let a=this.ownerDocument.createElement(`a`);a.href=i,a.download=this.filename,this.ownerDocument.body.appendChild(a);try{a.click()}finally{a.remove()}return this.finish({ok:!0,data:r}),!1}catch(e){return this.isCurrentSession(t)&&(this._exportError=e instanceof Error?e.message:String(e)),!0}finally{this.isCurrentSession(t)&&(this._saving=!1)}}};function cw(e){return new Promise((t,n)=>{let r=new FileReader;r.addEventListener(`load`,()=>t(String(r.result))),r.addEventListener(`error`,()=>n(r.error)),r.readAsDataURL(e)})}function lw(e){return t=>e(t.currentTarget)}var uw=class extends sw{static properties={...super.properties,_dimensions:{state:!0},devicePixelRatio:{type:Number,attribute:`scale-factor`},backgroundMode:{type:String,attribute:`background-mode`},roundDimensions:{type:Boolean,attribute:`round-dimensions`},_showTips:{state:!0},backgroundColor:{type:String,attribute:`background-color`}};static styles=[...super.styles,A`
            .dismiss-tips {
                float: right;
                margin-inline-start: 0.5em;
                padding: 0.25em;
            }

            .background-controls {
                display: flex;
                align-items: center;
                gap: 0.75em;
            }
        `];constructor(){super(),this.dialogTitle=`Save Visualization as PNG Image`,this.devicePixelRatio=2,this._dimensions={logicalWidth:0,logicalHeight:0},this.backgroundMode=`color`,this.backgroundColor=`#ffffff`,this.roundDimensions=!0,this.filename=`genomespy-visualization.png`,this._showTips=!0}onExportOpen(e){let{width:t,height:n}=e.getLogicalCanvasSize();this._dimensions={logicalWidth:this.roundDimensions?dw(t):t,logicalHeight:this.roundDimensions?dw(n):n},this._showTips=!0}renderBody(){let{logicalWidth:e,logicalHeight:t}=this._dimensions,n=Math.round(e*this.devicePixelRatio),r=Math.round(t*this.devicePixelRatio);return j`
            ${this._showTips?this.#e():k}
            ${this.renderExportError()}

            <div class="gs-form-group">
                <label for="canvasDimensions">Visualization dimensions</label>
                <input
                    type="text"
                    id="canvasDimensions"
                    .value=${`${Math.round(e)} x ${Math.round(t)}`}
                    disabled
                />
            </div>

            <div class="gs-form-group">
                <label for="pngDevicePixelRatio">Scale factor</label>
                <div style="display: flex">
                    <input
                        type="range"
                        id="pngDevicePixelRatio"
                        min="0.5"
                        max="4"
                        step="0.5"
                        .value=${``+this.devicePixelRatio}
                        ?disabled=${this._saving}
                        @input=${lw(e=>{this.devicePixelRatio=e.valueAsNumber})}
                    />
                    <span style="width: 2em; margin-left: 0.5em"
                        >${this.devicePixelRatio}</span
                    >
                </div>
            </div>

            <div class="gs-form-group">
                <label for="pngDimensions">Image dimensions</label>
                <input
                    type="text"
                    id="pngDimensions"
                    .value=${`${n} x ${r}`}
                    disabled
                />
            </div>

            <div class="gs-form-group">
                <label for="pngBackgroundMode">Background</label>
                <div class="background-controls">
                    <select
                        id="pngBackgroundMode"
                        .value=${this.backgroundMode}
                        ?disabled=${this._saving}
                        @change=${e=>{let t=e.currentTarget;this.backgroundMode=t.value}}
                    >
                        <option value="visualization">
                            Use visualization background
                        </option>
                        <option value="color">Custom color</option>
                        <option value="transparent">Transparent</option>
                    </select>
                    ${this.backgroundMode===`color`?j`<input
                                  type="color"
                                  aria-label="Custom background color"
                                  .value=${this.backgroundColor}
                                  ?disabled=${this._saving}
                                  @change=${lw(e=>{this.backgroundColor=e.value})}
                              />`:k}
                </div>
            </div>
        `}#e(){return j`
            <div class="gs-alert info">
                ${Zr(Bn)}
                <div>
                    <button
                        class="btn dismiss-tips"
                        type="button"
                        aria-label="Dismiss export tips"
                        @click=${()=>{this._showTips=!1}}
                    >
                        ${Zr(an)}
                    </button>
                    To create publication-quality images:
                    <ol>
                        <li>
                            Adjust the visualization area so the visualization
                            and labels appear as you want them.
                        </li>
                        <li>
                            Use the scale factor slider below to increase
                            resolution.
                        </li>
                        <li>
                            Smaller image dimensions with a higher scale factor
                            will produce relatively larger and clearer labels
                            and elements.
                        </li>
                    </ol>
                </div>
            </div>
        `}renderButtons(){return[this.makeCloseButton(`Cancel`),this.makeButton(`Save PNG`,()=>this.#t(),{iconDef:Ln,isPrimary:!0,disabled:this._saving})]}#t(){return this.download(e=>e.imageExport.raster({...this._dimensions,pixelRatio:this.devicePixelRatio,...this.backgroundMode===`visualization`?{}:{background:this.backgroundMode===`transparent`?null:this.backgroundColor},mimeType:`image/png`}))}};function dw(e){return Math.round(e/2)*2}var fw=class extends sw{static properties={...super.properties,resizeTarget:{attribute:!1},_dimensions:{state:!0},rasterizeDenseMarks:{type:Boolean,attribute:`rasterize-dense-marks`},maxVectorInstances:{type:Number,attribute:`max-vector-instances`},_previewMaxVectorInstances:{state:!0},rasterPixelRatio:{type:Number,attribute:`raster-scale-factor`},_analyzing:{state:!0},_analysisError:{state:!0},_layers:{state:!0}};static styles=[...super.styles,A`
            .checkbox-row {
                display: flex;
                align-items: center;
                gap: 0.4em;
            }

            .raster-preview {
                max-height: 12em;
                overflow-y: auto;
                padding: 0.6em 0.75em;
                border: var(--form-control-border);
                border-radius: var(--form-control-border-radius);
                background: var(--gs-control-background, #f8f8f8);
            }

            .raster-preview ul {
                margin: 0.5em 0 0;
                padding: 0;
                list-style: none;
            }

            .raster-preview li {
                display: flex;
                justify-content: space-between;
                gap: 1em;
            }

            .raster-preview li + li {
                margin-top: 0.25em;
            }

            .layer-name {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .layer-details {
                flex: none;
                color: var(--gs-muted-text, #606060);
                font-variant-numeric: tabular-nums;
            }
        `];constructor(){super(),this.resizeTarget=void 0,this.dialogTitle=`Save Visualization as SVG`,this._dimensions={logicalWidth:0,logicalHeight:0},this.rasterizeDenseMarks=!0,this.maxVectorInstances=5e3,this._previewMaxVectorInstances=this.maxVectorInstances,this.rasterPixelRatio=2,this.filename=`genomespy-visualization.svg`,this._analyzing=!1,this._analysisError=``,this._layers=[]}#e;#t;#n;#r=0;onExportOpen(){this._previewMaxVectorInstances=this.maxVectorInstances,this._layers=[],this.#i(),this.#c(),this.resizeTarget&&typeof ResizeObserver==`function`&&(this.#n=new ResizeObserver(()=>{this.isCurrentSession(this.session)&&this.#i()&&this.#a()}),this.#n.observe(this.resizeTarget))}resetSession(){super.resetSession(),this.#r++,this.#n?.disconnect(),this.#n=void 0,window.clearTimeout(this.#e),window.clearTimeout(this.#t),this.#e=void 0,this.#t=void 0,this._analyzing=!1}#i(){let{width:e,height:t}=this.session.source.getLogicalCanvasSize(),n=Math.round(e),r=Math.round(t),i=n!==this._dimensions.logicalWidth||r!==this._dimensions.logicalHeight;return i&&(this._dimensions={logicalWidth:n,logicalHeight:r}),i}#a(){this.#r++,this._analyzing=!0,this.#t!==void 0&&window.clearTimeout(this.#t),this.#t=window.setTimeout(()=>{this.#t=void 0,this.#c()},500)}getExportOptions(){return{...this._dimensions,...this.rasterizeDenseMarks&&{rasterization:{maxVectorInstances:this.maxVectorInstances,pixelRatio:this.rasterPixelRatio}}}}getRasterizedLayers(){return this.rasterizeDenseMarks&&Number.isFinite(this._previewMaxVectorInstances)?this._layers.filter(e=>e.instanceCount>this._previewMaxVectorInstances):[]}renderBody(){let{logicalWidth:e,logicalHeight:t}=this._dimensions;return j`
            <div class="gs-alert info">
                ${Zr(Bn)}
                <span>
                    SVG export keeps the image as editable vector graphics.
                    Dense layers can be embedded as raster images to keep the
                    file smaller and faster to load.
                </span>
            </div>

            ${this.renderExportError()}

            <div class="gs-form-group">
                <label for="svgDimensions">Visualization dimensions</label>
                <input
                    type="text"
                    id="svgDimensions"
                    .value=${`${e} x ${t}`}
                    disabled
                />
                <small
                    >Dimensions are based on the current canvas size. Resize the
                    visualization area to change them.</small
                >
            </div>

            <div class="gs-form-group">
                <label class="checkbox-row">
                    <input
                        type="checkbox"
                        id="svgRasterizeDenseMarks"
                        ?checked=${this.rasterizeDenseMarks}
                        ?disabled=${this._saving}
                        @change=${lw(e=>{this.rasterizeDenseMarks=e.checked})}
                    />
                    Rasterize dense marks
                </label>
                <small>
                    Adjacent dense layers are combined into the same embedded
                    image when possible.
                </small>
            </div>

            <div class="gs-form-group">
                <label for="svgMaxVectorInstances"
                    >Maximum vector instances per mark</label
                >
                <input
                    type="number"
                    id="svgMaxVectorInstances"
                    min="1"
                    step="1000"
                    .value=${``+this.maxVectorInstances}
                    ?disabled=${!this.rasterizeDenseMarks||this._saving}
                    @input=${lw(e=>{this.#o(e.valueAsNumber)})}
                />
                <small>
                    A mark is rasterized when its visible instance count exceeds
                    this threshold.
                </small>
            </div>

            <div class="gs-form-group">
                <label for="svgRasterPixelRatio">Raster scale factor</label>
                <div style="display: flex">
                    <input
                        type="range"
                        id="svgRasterPixelRatio"
                        min="0.5"
                        max="4"
                        step="0.5"
                        .value=${``+this.rasterPixelRatio}
                        ?disabled=${!this.rasterizeDenseMarks||this._saving}
                        @input=${lw(e=>{this.rasterPixelRatio=e.valueAsNumber})}
                    />
                    <span style="width: 2em; margin-left: 0.5em"
                        >${this.rasterPixelRatio}</span
                    >
                </div>
                <small>
                    Controls the resolution of embedded raster layers. Higher
                    values produce sharper images but increase file size. Vector
                    elements are unaffected.
                </small>
            </div>

            <div class="gs-form-group">
                <div class="label">Rasterization preview</div>
                <div role="status">${this.#s()}</div>
            </div>
        `}#o(e){this.maxVectorInstances=e,this.#e!==void 0&&window.clearTimeout(this.#e),this.#e=window.setTimeout(()=>{this._previewMaxVectorInstances=e,this.#e=void 0},500)}#s(){if(!this.rasterizeDenseMarks)return j`<div class="raster-preview">
                All layers will remain vector.
            </div>`;if(this._analyzing)return j`<div class="raster-preview">
                Analyzing visible layers…
            </div>`;if(this._analysisError)return j`<div class="raster-preview">
                Layer analysis failed: ${this._analysisError}
            </div>`;let e=this.getRasterizedLayers();return e.length?j`
            <div class="raster-preview">
                <div>
                    ${e.length} ${e.length==1?`layer`:`layers`}
                    will be rasterized:
                </div>
                <ul>
                    ${e.map(e=>j`
                            <li title=${e.viewPath}>
                                <span class="layer-name"
                                    >${pw(e)}</span
                                >
                                <span class="layer-details"
                                    >${e.markType} ·
                                    ${e.instanceCount.toLocaleString()}
                                    instances</span
                                >
                            </li>
                        `)}
                </ul>
            </div>
        `:j`<div class="raster-preview">
                No visible layers exceed the threshold.
            </div>`}async#c(){let e=this.session;if(!this.isCurrentSession(e))return;let t=++this.#r,n=()=>t===this.#r&&this.isCurrentSession(e);this._analyzing=!0,this._analysisError=``;try{let t=await e.source.imageExport.analyzeSvg(this._dimensions);n()&&(this._layers=t.layers)}catch(e){n()&&(this._analysisError=e instanceof Error?e.message:String(e))}finally{n()&&(this._analyzing=!1)}}renderButtons(){let e=!Number.isInteger(this.maxVectorInstances)||this.maxVectorInstances<1;return[this.makeCloseButton(`Cancel`),this.makeButton(`Save SVG`,()=>this.#l(),{iconDef:Ln,isPrimary:!0,disabled:this._saving||this.rasterizeDenseMarks&&e})]}#l(){return this.download(async e=>{this.#i()&&this.#a();let{blob:t,warnings:n,rasterized:r}=await e.imageExport.svg(this.getExportOptions());return n.forEach(e=>console.warn(e)),{blob:t,data:{warnings:n,rasterized:r}}})}};function pw(e){return e.viewTitle||e.viewPath.replace(/^viewRoot\//,``)}customElements.define(`gs-save-image-dialog`,uw),customElements.define(`gs-save-svg-dialog`,fw);var mw=class extends M{constructor(){super(),this.app=void 0}static get properties(){return{app:{type:Object}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.#e=Op(this.app.store,e=>e.lifecycle,(e,t)=>{(e.cohortTransitioning||e.hierarchyRevision!==t.hierarchyRevision)&&qd(),this.requestUpdate()}),this.app.ui.addEventListener(`change`,this.#t)}disconnectedCallback(){this.#e?.(),this.app.ui.removeEventListener(`change`,this.#t),super.disconnectedCallback()}#e=void 0;#t=()=>{this.requestUpdate()};_getToolButtons(){let e=this.app.provenance,t=[];e.isEnabled()&&t.push(j`
                <genome-spy-provenance-buttons
                    class="btn-group"
                    .provenance=${e}
                ></genome-spy-provenance-buttons>
            `),t.push(j`<genome-spy-view-visibility></genome-spy-view-visibility>`),this.app.isEmbedded()||t.push(j`
                <genome-spy-bookmark-button></genome-spy-bookmark-button>
            `);let n=this.app.rootSpec.description?Ct(this.app.rootSpec.description):[];return n.length>1&&t.push(j`
                <button
                    class="tool-btn"
                    title="Show a description of the visualization"
                    @click=${()=>I(j`${n.slice(1).map(e=>j`<p>${e}</p>`)}`,{title:n[0],type:`info`})}
                >
                    ${P(Bn).node[0]}
                </button>
            `),n.length>0&&t.push(j`
                <span class="vis-title">${n[0]}</span>
            `),t.push(j`
            <span class="spacer"></span>

            <span class="version"
                >${sb(ob.version)}</span
            >

            ${this.app.ui.toolbarButtons.size?Array.from(this.app.ui.toolbarButtons).map(e=>this.#n(e)):k}

            <div class="bookmark-dropdown">
                <button
                    class="tool-btn"
                    title="Additional functions"
                    aria-haspopup="menu"
                    aria-expanded="false"
                    @click=${e=>{let t=e.currentTarget;Kd(t)?qd():Wd({items:this.#r(),mode:`command`,label:`Additional functions`},t,`bottom-end`)}}
                >
                    ${P($n).node[0]}
                </button>
            </div>
        `),t}#n(e){return j`
            <button
                class="tool-btn"
                title=${e.title}
                aria-label=${e.title}
                @click=${()=>{e.onClick()}}
            >
                ${P(e.icon).node[0]}
            </button>
        `}#r(){let e=this.app.genomeSpy,t={getLogicalCanvasSize:()=>e.getLogicalCanvasSize(),imageExport:{raster:e.exportRaster.bind(e),svg:e.exportSvg.bind(e),analyzeSvg:e.analyzeSvgExport.bind(e)}},n=[];return n.push({label:`Save PNG`,icon:wn,callback:()=>L(`gs-save-image-dialog`,e=>{e.source=t})}),n.push({label:`Save SVG`,icon:Zn,callback:()=>L(`gs-save-svg-dialog`,n=>{n.source=t,n.resizeTarget=e.container})}),n.push(...this.app.ui.toolbarMenuItems),this.app.appContainer.requestFullscreen&&n.push({label:`Fullscreen`,icon:cn,callback:()=>this.app.toggleFullScreen()}),n.push({label:`About GenomeSpy`,icon:Bn,callback:()=>this.#i()}),n.push({label:`Help`,icon:Sn,callback:()=>window.open(`https://genomespy.app/docs/sample-collections/analyzing/`,`_blank`)}),n}#i(){L(`gs-about-dialog`)}render(){let{appInitialized:e,cohortTransitioning:t,hierarchyRevision:n}=this.app.store.getState().lifecycle,r=e&&ab(this.app.genomeSpy.viewRoot);return j`
            <nav
                class="gs-toolbar"
                ?inert=${t}
                aria-busy=${String(t)}
            >
                <a href="https://genomespy.app" target="_blank" class="logo">
                    <img title="GenomeSpy" alt="GenomeSpy" src="${Mr}" />
                </a>

                ${r?Hy(r,j`
                                  <genome-spy-search-field
                                      .app=${this.app}
                                      .hierarchyRevision=${n}
                                  ></genome-spy-search-field>
                              `):k}
                ${this._getToolButtons()}
            </nav>
        `}};customElements.define(`genome-spy-toolbar`,mw);function hw(){let e=0;return()=>t=>n=>(n&&typeof n==`object`&&`type`in n&&(n={...n,provenanceId:`provenance-${e++}`}),t(n))}var gw=class{#e;constructor(e){this.#e=e,this.actionInfoSources=new Set}get store(){return this.#e}get _provenanceState(){return this.#e.getState().provenance}isEnabled(){return!!this.getPresentState()}getPresentState(){return this._provenanceState.present}addActionInfoSource(e){return this.actionInfoSources.add(e),()=>this.actionInfoSources.delete(e)}getActionInfo(e){for(let t of this.actionInfoSources){let n=t(e);if(n)return n}}isRedoable(){return this.isEnabled()&&this._provenanceState.future.length>0}redo(){this.#e.dispatch(Vs.redo())}isUndoable(){return this.isEnabled()&&this._provenanceState.past.length>0}undo(){this.#e.dispatch(Vs.undo())}isAtInitialState(){return!this.isUndoable()}isEmpty(){let e=this._provenanceState,t=e.present?.lastAction,n=!!t&&!fg(t);return!this.isEnabled()||e.past.length+e.future.length<=0&&!n}activateState(e){let t=this.getFullActionHistory().findIndex(t=>t.provenanceId===e);if(t<0)return;let n=this.getCurrentIndex();t<n?this.#e.dispatch(Vs.jumpToPast(t)):t>n&&this.#e.dispatch(Vs.jumpToFuture(t-n-1))}activateInitialState(){this.#e.dispatch(Vs.jumpToPast(0))}getCurrentIndex(){return this._provenanceState.past?.length}getActionHistory(){let e=this._provenanceState;return e.present?[...e.past,e.present].map(e=>e.lastAction):[...e.past].map(e=>e.lastAction)}getFullActionHistory(){let e=this._provenanceState;return[...e.past,e.present,...e.future].map(e=>e.lastAction)}getBookmarkableActionHistory(){let e=this._provenanceState,t=e.past[0]??e.present,n=fg(t?.lastAction)?t.paramProvenance?.entries??{}:{};return Object.values(n).map(e=>ty.actions.paramChange(e)).concat(this.getActionHistory().filter(e=>!fg(e)).map(e=>{let{provenanceId:t,...n}=e;return n}))}},_w=class{keys=new Map;radioGroups=new Map;#e;#t;#n=new Map;constructor(e){this.store=e}get choices(){return this.store.getState().viewSettings.visibilities}get hasChoices(){return Object.keys(this.choices).length>0||this.#e.getDescendants().some(e=>e.visibilityOverride!==void 0)}updateHierarchy(e,t){let n=W_(e),r=this.#r(),i=this.choices,a=V_({visibilities:i},e).visibilities,o=new Set(e.getDescendants());for(let[e,r]of this.keys)if(n.get(e)!==r){if(o.has(e))e.visibilityOverride=i[r];else if(t&&Object.hasOwn(a,r)&&e.getLayoutAncestors().includes(t)){this.#n.set(r,t);continue}delete a[r]}for(let[e,t]of n){let n=this.#n.get(t);n&&(e.getLayoutAncestors().includes(n)||delete a[t],this.#n.delete(t)),e.visibilityOverride!==void 0&&(a[t]=e.visibilityOverride,e.visibilityOverride=void 0)}for(let[e,t]of this.#n)o.has(t)||(delete a[e],this.#n.delete(e));if(this.#e=e,this.keys=n,this.radioGroups=G_(n),this.#t=void 0,Object.keys(i).length!==Object.keys(a).length||Object.keys(a).some(e=>i[e]!==a[e]))this.#i(a);else{let t=this.#r();(t.size!==r.size||!t.isSubsetOf(r))&&e.context.requestVisibilityRefresh?.()}}getEffectiveOverride(e){return!this.#r().has(e)&&this.getOverride(e)}#r(){let e=this.choices;return this.#t?.raw!==e&&(this.#t={raw:e,hidden:K_(this.radioGroups,e)}),this.#t.hidden}getOverride(e){let t=this.keys.get(e);return t===void 0?e.visibilityOverride:this.choices[t]}setOverride(e,t){let n=this.keys.get(e);if(n===void 0){e.visibilityOverride=t;return}let r={...this.choices},i=t===!0&&this.radioGroups.get(n);if(i)for(let{selectorKey:e}of i.members)r[e]=e===n;else t===void 0?delete r[n]:r[n]=t;this.#i(r)}seedChoices(e){let t={...this.choices};for(let[n,r]of It(this.#e,e)){let e=this.keys.get(n);e!==void 0&&(t[e]=r)}this.#i(t)}restoreChoices(e){this.#n.clear(),this.#e.visit(e=>{e.visibilityOverride=void 0}),this.#i(V_(e,this.#e).visibilities)}#i(e){this.store.dispatch(N_.actions.setViewSettings({visibilities:e}))}},vw=class extends zy{constructor(e,t={}){super(),this.baseUrl=t.baseUrl,this.bookmarks=e,this.names=e.map(e=>e.name)}async getNames(){return this.names}async get(e){return this.bookmarks.find(t=>t.name==e)}},yw=class{#e;#t=new Set;constructor(e){this.#e=e}dispatch(e){if(`payload`in e){let t=e;for(let e of this.#t)t=e(t);e=t}return this.#e.dispatch(e)}dispatchBatch(e){for(let t of e)this.dispatch(t)}addActionAugmenter(e){this.#t.add(e)}removeActionAugmenter(e){this.#t.delete(e)}},bw=hs({name:`lifecycle`,initialState:{appInitialized:!1,cohortTransitioning:!1,hierarchyRevision:0},reducers:{setCohortTransitioning:(e,t)=>{e.cohortTransitioning=t.payload},hierarchyChanged:e=>{e.hierarchyRevision++},setInitialized:e=>{if(e.appInitialized)throw Error(`App is already initialized`);e.appInitialized=!0}}}),xw={status:`idle`},Sw=hs({name:`intentStatus`,initialState:xw,reducers:{setRunning:(e,t)=>({...e,status:`running`,submissionKind:t.payload.submissionKind??`user`,startIndex:t.payload.startIndex,lastSuccessfulIndex:t.payload.startIndex,totalActions:t.payload.totalActions,currentIndex:0,currentAction:void 0,failedAction:void 0,error:void 0}),setProgress:(e,t)=>({...e,status:`running`,currentIndex:t.payload.currentIndex??e.currentIndex??0,totalActions:t.payload.totalActions??e.totalActions,currentAction:t.payload.currentAction??e.currentAction}),setError:(e,t)=>({...e,status:`error`,startIndex:t.payload.startIndex??e.startIndex,lastSuccessfulIndex:t.payload.lastSuccessfulIndex??e.lastSuccessfulIndex,failedAction:t.payload.failedAction??e.failedAction,submissionKind:t.payload.submissionKind??e.submissionKind,error:t.payload.error}),setCanceled:e=>({...e,status:`canceled`}),resolveError:(e,t)=>xw,clearStatus:()=>xw}}),Cw=Xo(`app/resetCohort`,(e={})=>({payload:e}));function ww(){let e=dc({[tl.name]:tl.reducer,[ty.name]:ty.reducer},{groupBy:ny}),t=oa({lifecycle:bw.reducer,viewSettings:N_.reducer,intentStatus:Sw.reducer,provenance:e});return ss({middleware:e=>e({serializableCheck:!1,immutableCheck:!1}).concat(hw()),reducer:(n,r)=>{let i=t(n,r);if(Cw.match(r)){let t=e(void 0,{type:`@@INIT`});return{...i,intentStatus:Sw.reducer(void 0,r),provenance:e({...t,present:{...t.present,paramProvenance:{entries:r.payload}}},{type:ty.name+dg,provenanceId:r.provenanceId})}}if(r.type===Sw.actions.setError.type){let t=r.payload?.submissionKind===`agent`?r.payload?.startIndex??n?.intentStatus?.startIndex:r.payload?.lastSuccessfulIndex??n?.intentStatus?.lastSuccessfulIndex;if(typeof t==`number`)return{...i,provenance:e(i.provenance,Vs.jumpToPast(t))}}if(r.type===Sw.actions.resolveError.type&&r.payload.decision===`rollbackBatch`){let t=n?.intentStatus?.startIndex;if(typeof t==`number`)return{...i,provenance:e(i.provenance,Vs.jumpToPast(t))}}return i}})}var Tw=class{#e;#t;#n;#r=[];#i=!1;#a=!1;#o;#s=new Set;#c;constructor({store:e,provenance:t,intentExecutor:n}){this.#e=e,this.#t=t,this.#n=n}createContext(e){return{store:this.#e,provenance:this.#t,intentExecutor:this.#n,getAttributeInfo:e?.getAttributeInfo??this.#o,signal:e?.signal}}setResolvers({getAttributeInfo:e}){this.#o=e}registerActionHook(e){return this.#s.add(e),()=>{this.#s.delete(e)}}async submit(e,t){let n=Array.isArray(e)?e:[e],r=n.length>1;if(this.#a)throw Error(`Cannot submit actions while a batch is running.`);if(r&&this.#i)throw Error(`Cannot submit a batch while actions are running.`);return new Promise((e,r)=>{let i=t?.signal?void 0:new AbortController,a=i?{...t,signal:i.signal}:t;this.#r.push({actions:n,options:a,resolve:e,reject:r,abortController:i}),this.#i||this.#l().catch(()=>{})})}abortCurrent(){this.#c&&this.#c.abort()}async#l(){if(this.#i)return;this.#i=!0;let e=!1;try{for(;this.#r.length;){let t=this.#r.shift(),n=t.actions.length>1;n&&(this.#a=!0);let r=this.#e.getState().provenance.past.length,i=r;this.#e.dispatch(Sw.actions.setRunning({startIndex:r,totalActions:t.actions.length,submissionKind:t.options?.submissionKind})),this.#c=t.abortController;let a;try{for(let[e,n]of t.actions.entries())a=n,this.#e.dispatch(Sw.actions.setProgress({currentIndex:e,currentAction:n})),await this.#u(n,t.options),i=this.#e.getState().provenance.past.length;t.resolve()}catch(n){e=!0;let o=n instanceof Error?n:Error(String(n)),s=t.options?.submissionKind;this.#e.dispatch(Sw.actions.setError({startIndex:r,lastSuccessfulIndex:i,failedAction:a,submissionKind:s,error:o.message})),s===`agent`&&this.#e.dispatch(Sw.actions.clearStatus()),t.reject(o);let c=this.#r;this.#r=[];for(let e of c)e.reject(o);throw o}n&&(this.#a=!1)}}finally{this.#i=!1,this.#a=!1,this.#c=void 0,e||this.#e.dispatch(Sw.actions.clearStatus())}}async#u(e,t){let n=this.createContext(t);if(n.signal?.aborted)throw Error(`Action processing was aborted.`);let r=Ew(e),i=r&&n.getAttributeInfo?n.getAttributeInfo(r):void 0;i?.ensureAvailability&&await i.ensureAvailability({signal:n.signal});let a=e;for(let e of this.#s){if(!e.predicate(a)||!e.augment)continue;let t=await e.augment(n,a);t&&(a=t)}n.intentExecutor.dispatch(a),i?.awaitProcessed&&await i.awaitProcessed({signal:n.signal});for(let e of this.#s)e.predicate(a)&&(e.ensure&&await e.ensure(n,a),e.awaitProcessed&&await e.awaitProcessed(n,a))}};function Ew(e){if(!(`payload`in e))return;let t=e.payload;if(!t||typeof t!=`object`||!(`attribute`in t))return;let n=t.attribute;if(n&&typeof n==`object`&&`type`in n)return n}async function Dw(e){let{source:t,payload:n,sampleIds:r,baseUrl:i,signal:a,adapter:o,resolveColumns:s=!0}=e;if(n._augmented?.metadata)return n;if(n.columnIds.length===0)throw Error(`No metadata columns requested from source.`);if(n.columnIds.length>100)throw Error(`Metadata import exceeds the column limit (100).`);let c=o??await Vh(t,{baseUrl:i}),l=n.columnIds;if(s){let e=await c.resolveColumns(l,a);if(e.columnIds.length===0)throw Error(Ow(t,e));l=e.columnIds}let u=await c.fetchColumns({columnIds:l,sampleIds:r,groupPath:n.groupPath,replace:n.replace},a);return{...n,[sc]:{metadata:u}}}function Ow(e,t){let n=e.id??e.name??`(unnamed source)`,r=[...t.missing??[],...t.ambiguous??[]],i=r.length>0?`: `+r.join(`, `)+`.`:`.`;return`None of the requested metadata columns could be resolved from source "`+n+`"`+i}async function kw(e,t,n){if(e.type!==t.actions.addMetadataFromSource.type)return e;if(!(`payload`in e))throw Error(`Metadata source action payload is missing.`);let r=e.payload,i=t.sampleHierarchy.sampleData?.ids;if(!i)throw Error(`Sample data has not been initialized.`);let a=$h(t),o=await a.getSource(r.sourceId),s=await Dw({source:o,payload:r,sampleIds:i,adapter:await a.getAdapter(o),signal:n});return{...e,payload:s}}async function Aw(e,t){let n=$h(e),r=await n.getSources();if(e.disposed||r.length===0)return;let i=e.sampleHierarchy.sampleData?.ids;if(!i)throw Error(`Sample identities must be loaded before metadata bootstrap.`);if(i.length===0)return;let a=[],o=!0;for(let t of r){if(Hh(t)===!1)continue;let r=await n.getAdapter(t);if(e.disposed)return;let s=await Uh(t,r);if(e.disposed)return;if(s.length===0)continue;let c=Wh(s);for(let n of c){let s={columnIds:n,replace:o};t.id&&(s.sourceId=t.id);let c=await Dw({source:t,payload:s,sampleIds:i,adapter:r,resolveColumns:!1});if(e.disposed)return;a.push(tl.actions.addMetadataFromSource(c)),o=!1}}a.length!==0&&(await t.submit(a),e.disposed||pg(e.provenance.store,tl.name))}async function jw(e,t){t.setResolvers({getAttributeInfo:e.compositeAttributeInfoSource.getAttributeInfo.bind(e.compositeAttributeInfoSource)});let n=t.registerActionHook({predicate:e=>e.type===tl.actions.addMetadata.type||e.type===tl.actions.deriveMetadata.type||e.type===tl.actions.addMetadataFromSource.type,awaitProcessed:t=>e.awaitMetadataReady(t.signal)}),r=t.registerActionHook({predicate:e=>e.type===tl.actions.addMetadataFromSource.type,augment:(t,n)=>kw(n,e,t.signal)});e.registerDisposer(n),e.registerDisposer(r),e.registerDisposer(()=>t.setResolvers({})),await Aw(e,t)}var Mw=class extends F{static properties={...super.properties,message:{},cancelLabel:{type:String}};static styles=[...super.styles,A`
            dialog {
                width: 450px;
            }
        `];constructor(){super(),this.message=``,this.cancelLabel=`Cancel`,this.dialogTitle=`Processing`}renderBody(){return j`${this.message}`}renderButtons(){return[this.makeButton(this.cancelLabel,()=>{this.finish({ok:!0})})]}closeDialog(){this.triggerClose()}};customElements.define(`gs-intent-status-dialog`,Mw);function Nw(e){return Wi(`gs-intent-status-dialog`,t=>{t.message=e.message,t.dialogTitle=e.title??t.dialogTitle,e.cancelLabel&&(t.cancelLabel=e.cancelLabel)})}var Pw=class extends F{static properties={...super.properties,message:{},rollbackLabel:{type:String},keepLabel:{type:String}};static styles=[...super.styles,A`
            dialog {
                max-width: 600px;
            }
        `];constructor(){super(),this.message=``,this.rollbackLabel=`Rollback entire batch`,this.keepLabel=`Keep current state`,this.dialogTitle=`Action interrupted`}renderBody(){return j`${this.message}`}renderButtons(){return[this.makeButton(this.keepLabel,()=>{this.finish({ok:!1,data:{decision:`accept`}})}),this.makeButton(this.rollbackLabel,()=>{this.finish({ok:!0,data:{decision:`rollbackBatch`}})})]}};customElements.define(`gs-intent-error-dialog`,Pw);function Fw(e){return Hi(`gs-intent-error-dialog`,t=>{t.message=e.message,t.dialogTitle=e.title??t.dialogTitle,e.rollbackLabel&&(t.rollbackLabel=e.rollbackLabel),e.keepLabel&&(t.keepLabel=e.keepLabel)},e=>e?.data?.decision??`accept`)}function Iw({store:e,intentPipeline:t,provenance:n,delayMs:r=800,minVisibleMs:i=400}){let a,o,s,c,l=(e=!1)=>{if(!o)return;if(c&&=(clearTimeout(c),void 0),e||!s){o.closeDialog(),o=void 0,s=void 0;return}let t=Date.now()-s;t>=i?(o.closeDialog(),o=void 0,s=void 0):c=setTimeout(()=>{o&&(o.closeDialog(),o=void 0,s=void 0,c=void 0)},i-t)},u=e=>{let t=e?.currentAction?Rw(n,e.currentAction):k,r=typeof e?.currentIndex==`number`&&typeof e?.totalActions==`number`?j` (${e.currentIndex+1} of ${e.totalActions})`:k,i=t?j`<div>Performing${r}:</div>
                  <div class="action-title">${t}</div>`:j`<div>Processing actions${r}.</div>`;return j` ${i}
            <p>Cancel if it takes too long.</p>`},d=()=>{if(o)return;let n=e.getState().intentStatus,{element:r,promise:i}=Nw({title:`Working…`,message:u(n),cancelLabel:`Cancel`});o=r,s=Date.now(),i.then(n=>{n.ok&&e.getState().intentStatus?.status===`running`&&t.abortCurrent()})},f=async(t,r)=>{let i=t?Rw(n,t):`action`,a=Lw(r),o=j`
            <p>
                ${a?`Canceled while performing:`:`Failed to perform:`}
                ${i}
            </p>
            <p>
                ${r?j`<p>Details:<br />${r}</p>`:k}
            </p>
            <p>
                The failed action was rolled back.<br />
                Roll back the entire batch, or keep the current state?
            </p>
        `,s=await Fw({title:a?`Action canceled`:`Action interrupted`,message:o,rollbackLabel:`Rollback entire batch`,keepLabel:`Keep current state`});e.dispatch(Sw.actions.resolveError({decision:s}))},p=Op(e,e=>e.intentStatus,(t,n)=>{t?.status===`running`?(a||=setTimeout(()=>{a=void 0,e.getState().intentStatus?.status===`running`&&d()},r),c&&=(clearTimeout(c),void 0),o&&(o.message=u(t))):(a&&=(clearTimeout(a),void 0),t?.status===`error`?l(!0):l(),t?.status===`error`&&n?.status!==`error`&&t.submissionKind!==`agent`&&f(t.failedAction,t.error))});return()=>{a&&=(clearTimeout(a),void 0),c&&=(clearTimeout(c),void 0),l(),p()}}function Lw(e){return typeof e==`string`&&/abort|cancel/i.test(e)}function Rw(e,t){let n=e.getActionInfo(t);return n?.provenanceTitle??n?.title??t.type??`action`}function zw(e,t){let n=null,r=null,i=null,a=null,o=function(){a=this,i=arguments;let o=Date.now();if(r===null){e.apply(a,i),r=o;return}let s=t-(o-r);s<=0?(n&&=(clearTimeout(n),null),e.apply(a,i),r=o):(n&&clearTimeout(n),n=setTimeout(()=>{n=null,r!==null&&Date.now()-r>=t&&(e.apply(a,i),r=Date.now())},s))};return o.flush=()=>{n!==null&&(clearTimeout(n),n=null,e.apply(a,i),r=Date.now())},o.cancel=()=>{n&&=(clearTimeout(n),null),i=null,a=null,r=null},o}function Bw(e){return`or`in e}function Vw(e){return`and`in e}function Hw(e){return`not`in e}function Uw(e,t){return Hw(e)?{not:Uw(e.not,t)}:Vw(e)?{and:e.and.map(e=>Uw(e,t))}:Bw(e)?{or:e.or.map(e=>Uw(e,t))}:Yw(e,t)}function Ww(e,t){return Uw(Gw(e),t)}function Gw(e){if(Zw(e)){if(e.kind===`sameFieldValue`)return{field:e.field,op:`eq`,valueFromField:e.field};throw Error(`Unknown selection expansion rule: `+JSON.stringify(e))}return e}function Kw(e,t,n){return t?.length?{and:[e,...t.map(e=>({field:e,op:`eq`,value:Jw(e)(n)}))]}:e}function qw(e){if(Hw(e)){let t=qw(e.not);return e=>!t(e)}if(Vw(e)){let t=e.and.map(qw);return e=>t.every(t=>t(e))}if(Bw(e)){let t=e.or.map(qw);return e=>t.some(t=>t(e))}return Xw(e)}function Jw(e){return t=>t[e]}function Yw(e,t){if(e.op===`eq`){let n=`value`in e;if(n===`valueFromField`in e)throw Error(`Selection expansion eq predicate must have exactly one of 'value' or 'valueFromField'.`);if(n)return{field:e.field,op:`eq`,value:e.value};if(!(`valueFromField`in e))throw Error(`Selection expansion eq predicate is missing valueFromField.`);let r=Jw(e.valueFromField);return{field:e.field,op:`eq`,value:r(t)}}if(e.op===`in`){if(!Array.isArray(e.values))throw Error(`Selection expansion in predicate requires an array of values.`);return{field:e.field,op:`in`,values:[...e.values]}}throw Error(`Unknown selection expansion predicate operator: `+JSON.stringify(e))}function Xw(e){let t=Jw(e.field);if(e.op===`eq`){let n=e.value;return e=>t(e)===n}if(e.op===`in`){let n=new Set(e.values);return e=>n.has(t(e))}throw Error(`Unknown resolved selection expansion predicate operator: `+JSON.stringify(e))}function Zw(e){return`kind`in e}function Qw(e,t){let n=e.getDataReadout();if(!n)return{reason:`missingReadout`};if(!n.completed)return{reason:`readoutNotCompleted`,readout:n};if(!Array.isArray(t.keyTuple)||t.keyTuple.length===0)return{reason:`invalidOriginKeyTuple`};let r;try{r=Zt(e.getEncoding())}catch{return{reason:`missingEncodingKey`}}if(!r.length||r.length!==t.keyTuple.length)return{reason:`incompatibleOriginKeyTuple`};if(Array.isArray(t.keyFields)&&(t.keyFields.length!==r.length||t.keyFields.some((e,t)=>e!==r[t])))return{reason:`legacyKeyFieldsMismatch`,keyFields:r,legacyKeyFields:t.keyFields};try{return{reason:`ok`,keyFields:r,datum:n.findDatumByKey(r,t.keyTuple)}}catch(e){return{reason:`lookupError`,error:e}}}function $w(e,t){return!t||typeof t!=`object`||t.type!==`interval`?t:{type:`interval`,intervals:eT(e,`intervals`in t&&t.intervals?t.intervals:`value`in t&&Array.isArray(t.value)?{x:t.value}:{})}}function eT(e,t){let n={};for(let[r,i]of Object.entries(t)){if(!i)continue;if(mt(r)){n[r]=[i[0],i[1]===1/0?`Infinity`:i[1]];continue}let t=r,a=e.getScaleResolution(t);n[r]=[a&&a.type===`locus`?a.toComplex(i[0]):i[0],a&&a.type===`locus`?a.toComplex(i[1]):i[1]]}return n}var tT=150,nT=class{#e=!1;#t;#n;#r;#i=[];#a=new Map;#o=!1;#s=[];#c=new Set;#l=new Set;#u=new Set;#d=new Set;#f=!1;#p=!1;#m=new WeakSet;#h=new Map;#g=Promise.resolve();constructor({root:e,store:t,intentExecutor:n}){this.#t=e,this.#n=t,this.#r=n,this.#_(),this.#v(),this.#y();let r=this.#b();Object.keys(r).length>0&&this.#F(r)}dispose(){this.#e=!0;for(let e of this.#s)e();this.#s.length=0,this.#k()}flushPendingChanges(){this.#t.paramRuntime.flushNow();for(let e of this.#h.values())e.flush()}#_(){this.#i=Vt(this.#t),this.#a.clear(),this.#d.clear();for(let e of this.#i){let t=Bt(e.selector);this.#a.set(t,e),this.#X(e,t)}}#v(){for(let e of this.#i){let t=e.selector.param,n=e.view.paramRuntime,r=()=>this.#x(e),i=nt(e.param)&&Re(ft(e.param.select))?n.getIntervalSelectionState(t).subscribeCommit(r):n.subscribe(t,r);this.#s.push(i)}}#y(){let e=Op(this.#n,e=>e.provenance.present.paramProvenance.entries,kp(e=>{this.#F(e)}));this.#s.push(e)}#b(){return this.#n.getState().provenance.present.paramProvenance.entries}#x(e){if(this.#e||this.#o)return;let t=Bt(e.selector);if(this.#d.has(t))return;let n=this.#L(e);if(n===void 0||nt(e.param)&&this.#Z(e.param,n)&&this.#w(e,this.#b()[t]))return;let r=this.#P(e,n);r&&(this.#S(e,n,t)?(this.#O(t),this.#n.dispatch(Vs.undo())):this.#T(e.param)?this.#D(t)(e,r):this.#E(e,r))}#S(e,t,n){if(!nt(e.param)||!this.#Z(e.param,t))return!1;let{past:r,present:i}=this.#n.getState().provenance;if(r.length===0)return!1;let a=i.lastAction;if(!a||!ty.actions.paramChange.match(a))return!1;let o=a.payload.selector;if(Bt(o)!==n)return!1;let s=r[r.length-1];return this.#w(e,s.paramProvenance.entries[n])}#C(e,t){if(!t||!nt(e))return!0;if(t.type===`point`)return(t.membership===`categories`?t.values:t.keys).length===0;if(t.type===`pointExpand`)return!1;if(t.type===`interval`){let e=t.intervals??{};for(let t of Object.values(e))if(t&&t[0]!=null&&t[1]!=null)return!1;return!0}return!1}#w(e,t){return t?this.#C(e.param,t.value):nt(e.param)&&this.#Z(e.param,this.#A(e))}#T(e){return nt(e)?!Re(ft(e.select)):dt(e)&&!!e.bind}#E(e,t){let n=ty.actions.paramChange({selector:e.selector,value:t});this.#r.dispatch(n)}#D(e){let t=this.#h.get(e);return t||(t=zw((e,t)=>{this.#o||this.#E(e,t)},tT),this.#h.set(e,t)),t}#O(e){let t=this.#h.get(e);t&&t.cancel()}#k(){for(let e of this.#h.values())e.cancel();this.#h.clear()}#A(e){return et(e.param,e.view.paramRuntime)}#j(e,t){return this.#K(e.param,t),this.#A(e)}#M(e,t){return this.#G(e.param,t),this.#A(e)}#N(e,t){let n;try{n=Zt(e.view.getEncoding())}catch(n){t===`persist`?this.#q(e.param,`will not be saved because encoding.key is invalid: ${n}`):this.#K(e.param,`cannot be restored because encoding.key is invalid: ${n}`);return}if(!n)t===`persist`?this.#q(e.param,`will not be saved to bookmarks because encoding.key is missing on the owning view.`):this.#K(e.param,`cannot be restored because encoding.key is missing on the owning view.`);else return n}#P(e,t){let n=e.param;if(nt(n)){let r=ft(n.select);if(He(r)){if(r.encodings)return{type:`point`,membership:`categories`,encodings:[t.component],values:Array.from(t.values,e=>[e])};let i=this.#N(e,`persist`);if(!i)return;let a=$e(t,i);if(!a)return;let o=e.view.getDataReadout();if(o&&o.completed)try{for(let e of a)o.findDatumByKey(i,e)}catch(e){this.#q(n,`will not be saved because encoding.key fields [${i.join(`, `)}] are not unique in the current data: ${e}`);return}return{type:`point`,keyFields:i,keys:a}}if(Re(r)){if(!Ge(t)){this.#q(n,`has no value yet and will not be saved.`);return}return $w(e.view,t)}throw Error(`Unsupported selection config for parameter "${n.name}".`)}if(dt(n))return{type:`value`,value:t}}#F(e){if(!this.#e){this.#o=!0;try{this.#t.paramRuntime.runInTransaction(()=>{let t=new Set(this.#a.keys()),n=new Set(Object.keys(e));for(let t of this.#i){let r=Bt(t.selector);if(n.delete(r),this.#d.has(r))continue;let i=e[r],a=i?this.#R(t,i):this.#A(t);this.#I(t,a)||t.view.paramRuntime.setValue(t.selector.param,a,{animate:!1})}for(let r of n)if(!t.has(r)){let t=e[r].selector;this.#Y(t.param,t.scope)}}),this.#t.paramRuntime.flushNow(),this.#g=this.#t.paramRuntime.whenPropagated()}finally{this.#o=!1}}}#I(e,t){return dt(e.param)&&Object.is(e.view.paramRuntime.getTargetValue(e.selector.param),t)}#L(e){let t=e.selector.param;return dt(e.param)?e.view.paramRuntime.getTargetValue(t):e.view.paramRuntime.getValue(t)}async whenApplied(e){return await Promise.resolve(),await this.#g,this.#t.paramRuntime.whenPropagated(e)}#R(e,t){let n=e.param,r=t.value;if(nt(n)){let i=ft(n.select);if(He(i)){if(i.encodings){if(r.type!==`point`||r.membership!==`categories`||!Array.isArray(r.encodings)||r.encodings.length!==1||r.encodings[0]!==i.encodings[0])return this.#j(e,`cannot be restored because the bookmark stored different categorical membership.`);try{return pt(i,r.values)}catch(t){return this.#j(e,`cannot be restored: `+t)}}if(r.type===`pointExpand`)return this.#z(e,r,i);if(r.type!==`point`||r.membership===`categories`)return this.#j(e,`cannot be restored because the bookmark stored a different selection type.`);let t=this.#N(e,`restore`);if(!t)return this.#A(e);if(!Array.isArray(r.keyFields)||!Array.isArray(r.keys)||r.keys.some(e=>!Array.isArray(e)))return this.#j(e,`cannot be restored because the bookmark stores an invalid key tuple structure.`);if(r.keyFields.length!==t.length||r.keyFields.some((e,n)=>e!==t[n]))return this.#j(e,`cannot be restored because the bookmark uses key fields [${r.keyFields.join(`, `)}] but the view now uses [${t.join(`, `)}]. Update encoding.key or recreate the bookmark.`);let a=r.keys,o=e.view.getDataReadout();if(!o)return this.#j(e,`cannot be restored because the view does not expose data for key lookup.`);if(!o.completed)return this.#V(o),this.#A(e);let s=i.toggle?`multi`:`single`,c;try{c=Ve(s,t,a,(e,t)=>o.findDatumByKey(e,t))}catch(r){return String(r).includes(`Duplicate key detected`)?this.#K(n,`cannot be restored because encoding.key fields [${t.join(`, `)}] are not unique in the current data.`):this.#K(n,`cannot be restored due to an error: ${r}`),this.#A(e)}return c.unresolved.length&&this.#K(n,`has some points that could not be resolved. Ensure encoding.key is unique and present in the data.`),c.selection}if(Re(i)){if(r.type!==`interval`)return this.#j(e,`cannot be restored because the bookmark stored a different selection type.`);let n=it(i.encodings);try{let a=i.encodings?.find(mt),o=ht(r.intervals);a&&Be({...n.intervals,...o},a),this.#H(e.view,n,o);let s=this.#U(t.origin);s&&this.#H(e.view,n,s),a&&Be(n.intervals,a)}catch(t){return this.#j(e,`cannot be restored: ${t.message}`)}return n}return this.#A(e)}return dt(n)?r.type===`value`?r.value:this.#M(e,`cannot be restored because the bookmark stored a different value type.`):this.#A(e)}#z(e,t,n){if(!n.toggle||n.encodings)return this.#K(e.param,`cannot apply expansion because the target selection is not multi-point.`),this.#A(e);if(t.operation!==`replace`)return this.#K(e.param,`uses unsupported operation "${t.operation}". Only "replace" is supported in this version.`),this.#A(e);if(!this.#N(e,`restore`))return this.#A(e);let r=e.view.getDataReadout();if(!r)return this.#j(e,`cannot apply expansion because the view does not expose data.`);if(!r.completed)return this.#V(r),this.#A(e);let i=this.#B(t);if(!i)return this.#A(e);try{let e=Ww(rT(t),i);e=Kw(e,t.partitionBy,i);let n=qw(e),a=[];return r.visitData(e=>{n(e)&&a.push(e)}),Xe(a)}catch(t){return this.#K(e.param,`cannot apply expansion due to an error: ${t}`),this.#A(e)}}#B(e){let t=e.origin,n=Rt(this.#t,t.view);if(!n){this.#J(`the expansion origin view is missing in the current import scope.`);return}let r=Qw(n,t);switch(r.reason){case`ok`:if(!r.datum){this.#J(`the expansion origin datum is missing in current data.`);return}return r.datum;case`missingReadout`:this.#J(`the expansion origin view does not expose data.`);return;case`readoutNotCompleted`:this.#V(r.readout);return;case`invalidOriginKeyTuple`:this.#J(`the expansion origin key tuple is invalid.`);return;case`missingEncodingKey`:this.#J(`the expansion origin view does not define encoding.key.`);return;case`incompatibleOriginKeyTuple`:this.#J(`the expansion origin key tuple is incompatible with current encoding.key.`);return;case`legacyKeyFieldsMismatch`:this.#J(`the expansion origin key fields [${r.legacyKeyFields.join(`, `)}] differ from current encoding.key [${r.keyFields.join(`, `)}].`);return;case`lookupError`:this.#J(`failed to resolve expansion origin datum: `+String(r.error));return;default:throw Error(`Unknown origin resolution status: `+JSON.stringify(r))}}#V(e){if(this.#m.has(e))return;this.#m.add(e);let t=e.observe(()=>{this.#m.delete(e),t(),this.#F(this.#b())});this.#s.push(t)}#H(e,t,n){for(let[r,i]of Object.entries(n))if(i){let n=r,a=mt(r)?void 0:e.getScaleResolution(n);t.intervals[r]=[a?.fromComplex?a.fromComplex(i[0]):i[0],a?.fromComplex?a.fromComplex(i[1]):i[1]]}}#U(e){if(!e||e.type!==`datum`||!e.intervalSources)return;let t=Rt(this.#t,e.view);if(!t){this.#J(`the source view is missing. Using stored coordinates instead.`);return}let n=t.getDataReadout();if(!n){this.#J(`the source view does not expose data. Using stored coordinates instead.`);return}let r;try{r=n.findDatumByKey([e.keyField],[e.key])}catch(e){this.#J(`an error occurred: ${e}`);return}if(!r){this.#J(`the origin datum is missing. Using stored coordinates instead.`);return}let i={};for(let[t,n]of Object.entries(e.intervalSources)){let e=n.start,a=n.end??n.start;if(!e||!a)continue;let o=lt(e),s=lt(a);i[t]=[o(r),s(r)]}return i}#W(e){return JSON.stringify(e??[])}#G(e,t){this.#$(`Parameter "${e.name}" ${t}`)}#K(e,t){this.#$(`Selection "${e.name}" ${t}`)}#q(e,t){this.#Q(`Selection "${e.name}" ${t}`)}#J(e){this.#$(`Cannot resolve selection origin: ${e}`)}#Y(e,t){this.#$(`Cannot restore parameter "${e}" in import scope ${this.#W(t)}. The parameter is missing or no longer unique in that scope. Check import names and parameter names.`)}#X(e,t){let n=e.param;if(!nt(n))return;let r=ft(n.select);He(r)&&!r.encodings&&(this.#N(e,`persist`)||this.#d.add(t))}#Z(e,t){let n=ft(e.select);return He(n)?Ie(t)?t.values.size===0:Fe(t)?!t.datum:!Le(t)||t.data.size===0:Re(n)?!We(t):!1}#Q(e){this.#u.has(e)||(this.#u.add(e),this.#c.add(e),!this.#f&&(this.#f=!0,queueMicrotask(()=>{this.#f=!1;let e=Array.from(this.#c);if(this.#c.clear(),!e.length)return;let t=e.map(e=>j`<li>${e}</li>`);I(j`<p>
                        Some interactive parameters cannot be saved to bookmarks
                        or provenance. The visualization is still usable, but
                        those selections will not be preserved.
                    </p>
                    <p>
                        To fix this, add <code>encoding.key</code> or set
                        <code>persist: false</code> on ephemeral params.
                    </p>
                    <ul>
                        ${t}
                    </ul>`,{title:`Bookmark persistence warnings`,type:`warning`})})))}#$(e){this.#l.add(e),!this.#p&&(this.#p=!0,queueMicrotask(()=>{this.#p=!1;let e=Array.from(this.#l);if(this.#l.clear(),!e.length)return;let t=e.map(e=>j`<li>${e}</li>`);I(j`<p>
                        The visualization loaded, but some parameter state from
                        the bookmark could not be restored. Selections and bound
                        inputs may differ from the saved state.
                    </p>
                    <ul>
                        ${t}
                    </ul>`,{title:`Parameter restore warnings`,type:`warning`})}))}};function rT(e){if(`rule`in e&&e.rule)return e.rule;if(`predicate`in e&&e.predicate)return e.predicate;throw Error(`Point expansion payload must contain either 'rule' or 'predicate'.`)}var iT=new WeakMap;function aT(e,t){let n=ty.actions.paramChange.match(e),r=ty.actions.expandPointSelection.match(e);if(!n&&!r)return;let i=e.payload,a=i.selector,o=r&&`rule`in i?{rule:i.rule}:r?{predicate:i.predicate}:{},s=r?{type:`pointExpand`,operation:i.operation,partitionBy:i.partitionBy,origin:i.origin,...o}:i.value,c=i.origin,l=hT(jt,t,a),u=l?l.view:void 0,d=u?cT(u,t):null,f=oT(e,u,a,s,c,t);return{title:d?j`${f} in ${d}`:f,icon:mT(s)}}function oT(e,t,n,r,i,a){let o=r_(a,n);if(r.type===`value`)return j`Set <strong>${o}</strong> =
            <strong>${lT(r.value)}</strong>${sT(i,a)}`;if(r.type===`point`){let e=r.membership===`categories`?r.values:r.keys;return e.length===0?j`Clear selection
                <strong>${o}</strong> ${sT(i,a)}`:e.length===1?j`Select <strong>${o}</strong> =
                ${uT(dT(e[0]))}${sT(i,a)}`:j`Select <strong>${o}</strong> (${uT(e.length)}
            ${r.membership===`categories`?`categories`:`points`})${sT(i,a)}`}if(r.type===`pointExpand`){let t=gT(r.operation),n=_T(wT(r),{action:e,root:a,origin:r.origin}),i=CT(r.partitionBy);return j`${t}
            <strong>${o}</strong>
            ${i} by ${n}`}if(r.type===`interval`){let e=r.intervals??{},n=e.x,s=e.y,c=n&&t?Jg(t,n):fT(n),l=s?fT(s):null,u=Object.entries(e).find(([e])=>mt(e))?.[1],d=u?u[1]===`Infinity`?`(≥ `+u[0]+`)`:`(`+u[0]+` – <`+u[1]+`)`:pT(c,l);return d?j`Brush
            <strong>${o}</strong>
            ${d}${sT(i,a)}`:j`Clear selection
                <strong>${o}</strong> ${sT(i,a)}`}return j`Update <strong>${o}</strong>`}function sT(e,t){if(!e||e.type!==`datum`)return j``;let n=t?hT(Rt,t,e.view):null;return n?j` from ${cT(n,t)}`:j``}function cT(e,t){let n=(e.getTitleText?e.getTitleText():void 0)||e.explicitName||e.spec&&e.spec.name||e.name||`view`,r=n_(t,e,String(n));return j`<strong>${r}</strong>`}function lT(e){return Jr(e)||typeof e==`number`||typeof e==`boolean`?String(e):JSON.stringify(e)}function uT(e){return j`<strong>${e}</strong>`}function dT(e){return e.length===1?lT(e[0]):`(`+e.map(e=>lT(e)).join(`, `)+`)`}function fT(e){return e?`${e[0]} \u2013 ${e[1]}`:null}function pT(e,t){return e&&t?`(x: `+e+`, y: `+t+`)`:e?`(`+e+`)`:t?`(y: `+t+`)`:null}function mT(e){switch(e.type){case`point`:case`pointExpand`:return zn;case`interval`:return Pn;case`value`:return xn;default:return}}function hT(e,...t){try{return e(...t)}catch{return}}function gT(e){switch(e){case`replace`:return`Replace`;case`add`:return`Add expanded`;case`remove`:return`Remove expanded`;case`toggle`:return`Toggle expanded`;default:return`Replace`}}function _T(e,t){return vT(Gw(e),t)}function vT(e,t){if(Hw(e))return j`not (${vT(e.not,t)})`;if(Vw(e))return xT(e.and.map(e=>vT(e,t)),` and `);if(Bw(e))return xT(e.or.map(e=>vT(e,t)),` or `);if(e.op===`eq`){if(`value`in e)return j`${yT(e.field)}
                <span class="operator">=</span>
                <strong>${lT(e.value)}</strong>`;if(`valueFromField`in e){let n=ST(t.action,t.root,t.origin,e.valueFromField);if(n!==void 0)return j`${yT(e.field)}
                    <span class="operator">=</span>
                    <strong>${lT(n)}</strong>
                    (from clicked item)`;{let t=e.valueFromField===e.field?`same as clicked item`:`same as clicked `+e.valueFromField;return j`${yT(e.field)}
                    <span class="operator">=</span>
                    <strong>${t}</strong>`}}}else if(e.op===`in`)return j`${yT(e.field)}
            <span class="operator">in</span>
            ${bT(e.values)}`;return j`predicate`}function yT(e){return j`<em>${e}</em>`}function bT(e){return j`{${e.map((e,t)=>j`${t>0?`, `:``}<strong>${lT(e)}</strong>`)}}`}function xT(e,t){return j`${e.map((e,n)=>j`${n>0?t:``}${e}`)}`}function ST(e,t,n,r){let i=iT.get(e);if(i?.has(r))return i.get(r);if(!t)return;let a=hT(Rt,t,n.view);if(!a)return;let o=Qw(a,n);if(o.reason!==`ok`)return;let s=o.datum;if(!s)return;let c=Jw(r)(s);if(c!==void 0)return i||(i=new Map,iT.set(e,i)),i.set(r,c),c}function CT(e){if(!e?.length)return j` across all`;let t=e.map(e=>e.toLowerCase());return t.some(e=>e.includes(`sample`))?j` in current sample`:t.some(e=>e.includes(`patient`))?j` in current patient`:j` in current scope`}function wT(e){if(`rule`in e&&e.rule)return e.rule;if(`predicate`in e&&e.predicate)return e.predicate;throw Error(`Point expansion payload must contain either 'rule' or 'predicate'.`)}function TT(e){let t=[...Nt(e)];return ET(e,t),DT(e,t),OT(e,t),t}function ET(e,t){Mt(e,e=>{let n=P_(e);if(n&&typeof n==`object`&&(typeof n.group!=`string`||n.group.length===0)){let n=Pt(e);t.push({message:`Configurable visibility group must be a non-empty string in `+jT(n)+` for `+e.getPathString()+`.`,scope:n})}})}function DT(e,t){let n=new Map,r=new Map;Mt(e,e=>{let i=Pt(e),a=AT(i);if(n.has(a)||(n.set(a,i),r.set(a,new Map)),!I_(e))return;let o=e.explicitName;if(!o){if(!L_(e))return;t.push({message:`Configurable view must have an explicit name in `+jT(i)+`.`,scope:i});return}let s=r.get(a),c=s.get(o);c?c.push(e):s.set(o,[e])});for(let[e,i]of r){let r=n.get(e);for(let[e,n]of i){if(n.length<=1)continue;let i=n.map(e=>e.getPathString()).join(`, `);t.push({message:`Configurable view name "`+e+`" is not unique within `+jT(r)+`. Found in: `+i+`.`,scope:r})}}}function OT(e,t){let n=new Map,r=new Map;Mt(e,e=>{let t=Lt(e),i=t?t.name:void 0;if(typeof i!=`string`||!i.length||!kT(e))return;let a=Pt(e);if(!a.length)return;let o=a.slice(0,a.length-1),s=AT(o);n.has(s)||(n.set(s,o),r.set(s,new Map));let c=r.get(s);c.set(i,(c.get(i)??0)+1)});for(let[e,i]of r){let r=n.get(e);for(let[e,n]of i)n<=1||t.push({message:`Import instance name "`+e+`" is used multiple times for addressable instances in `+jT(r)+`.`,scope:r})}}function kT(e){let t=!1;return Mt(e,e=>{if(I_(e)&&(e.explicitName||L_(e)))return t=!0,Ut}),t}function AT(e){return JSON.stringify(e)}function jT(e){return e.length?`import scope [`+e.join(` / `)+`]`:`import scope (root)`}function MT({viewRoot:e,intentExecutor:t}){let n=!1,r=r=>{if(r.stopped||NT(r.target))return;let i=Kv(e,e.context.getCurrentHover());i.status===`disabled`&&i.reason===`multiplePointSelectionParams`?n||=(console.warn(`Selection expansion is disabled because multiple multi-point selection parameters are configured in the same UnitView.`),!0):i.status===`available`&&(Ud({items:[ry(i.context,e=>t.dispatch(e))]},r.mouseEvent),r.stopPropagation())};return e.addInteractionListener(`contextmenu`,r),()=>e.removeInteractionListener(`contextmenu`,r)}function NT(e){return e?e.getLayoutAncestors().some(e=>e instanceof dy):!1}function PT({viewRoot:e,shortcuts:t}){e.registerDisposer(e.context.addKeyboardListener(`keydown`,e=>IT(e,t)))}function FT({provenance:e,focusSearchField:t}){return[{code:`KeyZ`,isEnabled:()=>e.isUndoable(),run:()=>(e.undo(),!0)},{code:`KeyF`,run:()=>t()}]}function IT(e,t){if(e.defaultPrevented)return!1;for(let n of t)if(LT(e,n.code)&&!(n.allowEditableTarget!==!0&&RT(e.target))&&(!n.isEnabled||n.isEnabled())&&n.run(e)!==!1)return e.preventDefault(),!0;return!1}function LT(e,t){return e.code==t&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey}function RT(e){let t=e;if(!e||typeof e!=`object`||typeof t.tagName!=`string`)return!1;if(t.isContentEditable===!0)return!0;let n=t.tagName.toUpperCase();return n==`INPUT`||n==`TEXTAREA`||n==`SELECT`||typeof t.closest==`function`&&!!t.closest.call(e,`input, textarea, select, [contenteditable=true], [contenteditable='true']`)}var zT=class extends EventTarget{constructor(){super(),this.toolbarButtons=new Set,this.toolbarMenuItems=new Set,this.#n=void 0,this.#r=void 0}toolbarButtons;toolbarMenuItems;#e=new Map;#t=void 0;#n;#r;attachAppShell(e){this.#n=e.querySelector(`.genome-spy-side-panel-host`)??this.#i(e),typeof ResizeObserver==`function`&&(this.#r?.disconnect(),this.#r=new ResizeObserver(()=>{this.#t&&this.#a()}),this.#r.observe(e)),this.#a()}dispose(){this.#r?.disconnect(),this.#r=void 0;for(let e of this.#e.values())e.element.remove();this.#e.clear(),this.#t=void 0,this.#n=void 0}registerToolbarButton(e){return this.toolbarButtons.add(e),this.#s(),()=>{this.toolbarButtons.delete(e)&&this.#s()}}registerToolbarMenuItem(e){return this.toolbarMenuItems.add(e),this.#s(),()=>{this.toolbarMenuItems.delete(e)&&this.#s()}}registerSidePanel(e){return this.#e.set(e.id,e),this.#a(),{show:()=>{this.#t=e.id,this.#a()},hide:()=>{this.#t===e.id&&(this.#t=void 0,this.#a())},toggle:()=>this.#t===e.id?(this.#t=void 0,this.#a(),!1):(this.#t=e.id,this.#a(),!0),isVisible:()=>this.#t===e.id,dispose:()=>{this.#e.delete(e.id)&&(this.#t===e.id&&(this.#t=void 0),e.element.remove(),this.#a())}}}#i(e){let t=document.createElement(`div`);return t.className=`genome-spy-side-panel-host`,e.append(t),t}#a(){if(!this.#n)return;let e=this.#t?this.#e.get(this.#t):void 0;for(let t of this.#e.values())t!==e&&this.#c(t.element),t.element.parentElement!==this.#n&&this.#n.append(t.element),t.element.hidden=t!==e;e?(this.#n.classList.add(`is-open`),this.#n.style.width=e.preferredWidth??`min(36vw, 600px)`,this.#o(),this.#s()):(this.#n.classList.remove(`is-open`),this.#n.style.removeProperty(`width`),this.#s())}#o(){if(!this.#n)return;let e=Math.round(this.#n.getBoundingClientRect().width);this.#n.style.width=e+`px`}#s(){this.dispatchEvent(new Event(`change`))}#c(e){let t=document.activeElement;if(!t||t===document.body||!e.contains(t))return;let n=t;for(;n.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;e.contains(n)&&n instanceof HTMLElement&&n.blur()}};function BT(e){return{getSampleHierarchy(){return e.getSampleView()?.sampleHierarchy},async getMetadataSourceSummaries(t){return e.runCohortOperation(()=>{let n=e.getSampleView();return n?$h(n).getAgentSummaries(t):Promise.resolve([])})},getAttributeInfo(t){let n=e.getSampleView();if(n)try{return n.compositeAttributeInfoSource.getAttributeInfo(t)}catch(e){if(e instanceof Ap)return;throw e}},materializeAttributeIdentifier(t){let n=e.getSampleView();if(!n||!HT(t))return t;let r=t.specifier;return{...t,specifier:{...r,interval:Fg(n,r.interval)}}},getSampleViewScopedParamConfig(t){let n=e.getSampleView();if(n?.paramRuntime?.paramConfigs)return n.paramRuntime.paramConfigs.get(t)},getDatumSearch(){return e.datumSearch},getViewApi(){return e.views},getSearchableViews(){return e.genomeSpy.getSearchableViews()},getViewRoot(){return e.genomeSpy.viewRoot},getFocusedView(){return e.getSampleView()},getRootSpec(){return e.rootSpec},getNamedScaleResolutions(){return e.genomeSpy.getNamedScaleResolutions()},resolveViewSelector(t){let n=e.genomeSpy.viewRoot;if(n)return Rt(n,t)},getSelectionFeatureFieldValues(t,n,r){let i=e.genomeSpy.viewRoot;if(!i)return;let a=Rt(i,t);if(a)return _v(a,n,r)},getActionHistory(){return e.provenance.getActionHistory()},getActionInfo(t){return e.provenance.getActionInfo(t)},async submitIntentActions(t,n){return e.runCohortOperation(()=>{if(!e.getSampleView()&&t.some(e=>e.type.startsWith(`sampleView/`)))throw Error(`Sample actions require an active SampleView.`);return e.intentPipeline.submit(t,n)})},getPresentProvenanceState(){return e.provenance.getPresentState()},async buildSampleAttributePlot(t){let n=e.getSampleView();if(!n)throw Error(`No sample view is available.`);let r=n.compositeAttributeInfoSource,i=t.plotType;if(i===`bar`||i===`barplot`){let e=await VT(r,t.attribute,t.attributeLabel);if(!e)throw Error(`Could not resolve the requested sample attribute.`);if(e.type!==`nominal`&&e.type!==`ordinal`)throw Error(`Bar plots require a categorical sample attribute.`);return pp({attributeInfo:e,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:r})}if(i===`boxplot`){let e=await VT(r,t.attribute,t.attributeLabel);if(!e)throw Error(`Could not resolve the requested sample attribute.`);if(e.type!==`quantitative`)throw Error(`Box plots require a quantitative sample attribute.`);return mp({attributeInfo:e,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:r})}if(i===`scatterplot`){let e=await VT(r,t.xAttribute,t.xAttributeLabel),i=await VT(r,t.yAttribute,t.yAttributeLabel);if(!e||!i)throw Error(`Could not resolve one of the requested sample attributes.`);if(e.type!==`quantitative`||i.type!==`quantitative`)throw Error(`Scatter plots require two quantitative sample attributes.`);let a=Tp(n);return hp({xAttributeInfo:e,yAttributeInfo:i,sampleHierarchy:n.sampleHierarchy,attributeInfoSource:r,colorScaleDomain:a?.domain,colorScaleRange:a?.range})}throw Error(`Unsupported sample attribute plot type: `+i)},setViewVisibility(t,n){let r=Rt(e.genomeSpy.viewRoot,t);if(r?.visibilityIsExpression)throw Error(`Visibility of "${r.name}" is controlled by an expression.`);e.runCohortOperation(()=>e.store.dispatch(N_.actions.setVisibility({key:R_(t),visibility:n})))},jumpToProvenanceState(t){return e.runCohortOperation(()=>{let n=e.provenance.getCurrentIndex();return e.provenance.activateState(t),e.provenance.getCurrentIndex()!==n})},jumpToInitialProvenanceState(){return e.runCohortOperation(()=>{let t=e.provenance.getCurrentIndex();return e.provenance.activateInitialState(),e.provenance.getCurrentIndex()!==t})}}}async function VT(e,t,n){let r;try{r=e.getAttributeInfo(t)}catch(e){if(e instanceof Ap)return;throw e}if(r)return r.ensureAvailability&&await r.ensureAvailability({}),n?{...r,title:n,emphasizedName:n}:r}function HT(e){let t=e.specifier;return e.type===`VALUE_AT_LOCUS`&&typeof t==`object`&&!!t&&`interval`in t&&mc(t.interval)}var UT=class{#e;#t=new Set;#n=!1;#r;#i;#a=new Set;#o;#s=$t(()=>{!this.#n&&!this.store.getState().lifecycle.cohortTransitioning&&this._updateStateToUrl()},500,!1);#c=[];views;datumSearch;constructor(e,t,n={}){this.rootSpec=t,this.#o=t,this.options={embedMode:`standalone`,...n,inputBindingContainer:`none`},this.ui=new zT,this.#m(),this.#y(e),this.#h();let r=document.createComment(`GenomeSpy App`);this.appContainer.appendChild(r);let i=ke(j`<div class="genome-spy-app">
                <genome-spy-toolbar .app=${this}></genome-spy-toolbar>
                <div class="genome-spy-workspace">
                    <div class="genome-spy-container"></div>
                    ${this.isEmbedded()?k:j`<div
                                  class="genome-spy-side-panel-host"
                              ></div>`}
                </div>
            </div>`,this.appContainer,{renderBefore:r});this.#x(()=>i.setConnected(!1)),this.isEmbedded()||this.ui.attachAppShell(this.appContainer.querySelector(`.genome-spy-app`)),this.appContainer.querySelector(`.genome-spy-app`).addEventListener(`query-dependency`,e=>{e.detail.name==`app`&&(e.detail.setter(this),e.stopPropagation())}),this.genomeSpy=new le(this.appContainer.getElementsByClassName(`genome-spy-container`)[0],this.rootSpec,{...this.options,tooltipHandlers:{...this.options.tooltipHandlers,[d_]:f_(this.options.tooltipHandlers?.default)}}),this.debug={getViewRoot:()=>this.genomeSpy?.viewRoot,getModules:()=>this.getDebugModules()},this.genomeSpy.viewFactory.addViewType(Mg,((e,t,n,r,i)=>this.#l(e,t,n,r,i))),this.viewVisibility=new _w(this.store);let a=this.genomeSpy.viewVisibilityPredicate;this.genomeSpy.viewVisibilityPredicate=e=>this.viewVisibility.getEffectiveOverride(e)??a(e)}runCohortOperation(e){if(this.#n)throw Error(`App has been finalized.`);if(this.store.getState().lifecycle.cohortTransitioning)throw Error(`The cohort is changing. Wait for the view mutation to finish.`);let t=e(),n=Promise.resolve(t);return this.#a.add(n),n.then(()=>this.#a.delete(n),()=>this.#a.delete(n)),t}#l(e,t,n,r,i){if(this.#n)throw Error(`App has been finalized.`);if(this.#r||this.#i)throw Error(`GenomeSpy App supports only one SampleView. Remove the current cohort first.`);let a=new dy(e,t,n,r,i,this.provenance,this.intentExecutor,ZC(this));return this.#i=a,a.runCohortOperation=e=>{if(a.disposed)throw Error(`SampleView has been disposed.`);return this.runCohortOperation(e)},a.onMetadataViewsChanged=e=>{this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot,e)},a.registerDisposer(()=>{this.#i===a&&(this.#i=void 0),this.#r===a&&(this.#r=void 0)}),a}async#u(e,t){if(this.store.getState().lifecycle.cohortTransitioning)return this.#d(e,t);if(this.#n)throw Error(`App has been finalized.`);this.store.dispatch(bw.actions.setCohortTransitioning(!0));try{if(await Promise.allSettled(this.#a),await this.getSampleView()?.metadataView?.whenMetadataSettled(),this.#n)throw Error(`App has been finalized.`);return this.paramProvenanceBridge?.flushPendingChanges(),this.paramProvenanceBridge?.dispose(),await this.#d(e,t)}finally{try{if(!this.#n)try{await this.#f()}finally{this.#p(),this.#v(),this.store.dispatch(bw.actions.hierarchyChanged())}}finally{this.#n||this.store.dispatch(bw.actions.setCohortTransitioning(!1)),!this.#n&&!this.isEmbedded()&&this._updateStateToUrl()}}}async#d(e,t){let n=this.#r??this.#i,r=t?.getDescendants()??[],i=n&&r.includes(n),a=new Set(i?r:[]),o=this.store.getState().provenance.present.paramProvenance.entries,s=[],c=Object.fromEntries(Object.entries(o).filter(([,e])=>{let t=jt(this.genomeSpy.viewRoot,e.selector),n=e.origin??(`origin`in e.value?e.value.origin:void 0),r=n&&a.has(Rt(this.genomeSpy.viewRoot,n.view));return t&&!a.has(t.view)&&r&&s.push(t),!a.has(t?.view)&&!r}));try{return await e()}finally{if(this.#n||this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot),!this.getSampleView()&&(i||this.store.getState().provenance.present[tl.name].sampleData)){for(let{view:e,param:t}of s)e.paramRuntime.setValue(t.name,et(t,e.paramRuntime),{animate:!1});this.store.dispatch(Cw(c)),i&&await this.#g(null)}}}async#f(){let e=this.getSampleView();if(e&&e!==this.#r){this.#r=e,this.#i=void 0;try{await e.ensureSampleIdentity()}catch(t){let n=e.layoutParent;throw n instanceof re&&(await n.removeChildAt(n.children.indexOf(e)),this.store.dispatch(Cw(this.store.getState().provenance.present.paramProvenance.entries))),t}try{await jw(e,this.intentPipeline)}catch(e){if(this.#n)return;console.error(e),I(`Could not load initial metadata sources: `+String(e),{title:`Metadata source warning`,type:`warning`})}!this.#n&&!e.disposed&&await e.metadataView?.whenMetadataSettled()}}#p(){this.paramProvenanceBridge?.dispose(),this.paramProvenanceBridge=new nT({root:this.genomeSpy.viewRoot,store:this.store,intentExecutor:this.intentExecutor})}getAgentApi(){return this.#e||=Promise.resolve().then(()=>BT(this)),this.#e}async getDebugModules(){return ye(()=>import(`../debug-FvpklI3o.js`),__vite__mapDeps([17,18,19,14,20,8,21,10,22,5,23,24]))}#m(){this.store=ww(),this.intentExecutor=new yw(this.store),this.provenance=new gw(this.store),this.intentPipeline=new Tw({store:this.store,provenance:this.provenance,intentExecutor:this.intentExecutor}),pg(this.store,ty.name)}#h(){this.localBookmarkDatabase=this.isEmbedded()?void 0:typeof this.#o.specId==`string`?new Vy(this.#o.specId):void 0,this.globalBookmarkDatabase=void 0}get bookmarkBaseUrl(){return this.#o.baseUrl??``}async setPersistenceContext(e){let t=e?.remoteBookmarks?.url;if(t&&!e.baseUrl&&!URL.canParse(t))throw Error(`Relative remote bookmark URLs require a persistence baseUrl.`);await this.views.transaction(async()=>{await this.#g(e),await this.#E(this.#_())})}async#g(e){this.#s.cancel(),await this.localBookmarkDatabase?.close(),this.#o={specId:e?.specId,baseUrl:e?.baseUrl??``,bookmarks:e?.remoteBookmarks?{remote:e.remoteBookmarks}:void 0},this.#h()}#_(){let e=this.#o.bookmarks?.remote;return this.isEmbedded()||!e?Promise.resolve([]):_t({baseURL:this.bookmarkBaseUrl}).load(e.url).then(e=>JSON.parse(e))}#v(){for(let e of this.#c)e();if(this.#c.length=0,!this.isEmbedded())for(let e of this.genomeSpy.getNamedScaleResolutions().values())e.isZoomable()&&JC(e)&&(e.addEventListener(`domain`,this.#s),this.#c.push(()=>e.removeEventListener(`domain`,this.#s)))}#y(e){this.appContainer=e,this.isFullPage()?(this.appContainer.style.margin=`0`,this.appContainer.style.padding=`0`,this.appContainer.style.overflow=`hidden`,GT(Nr)):this.appContainer.style.position=`relative`}#b(){let e=this.genomeSpy.viewRoot;if(!e)return;let t=TT(e);if(!t.length)return;let n=t.map(e=>j`<li>${e.message}</li>`);I(j`<p>
                    The visualization loaded, but the view specification has
                    addressing problems. View visibility toggles, bookmarks, and
                    parameter bindings may be disabled or behave incorrectly
                    until these issues are fixed.
                </p>
                <ul>
                    ${n}
                </ul>`,{title:`View specification warnings`,type:`warning`})}toggleFullScreen(){document.fullscreenElement?document.exitFullscreen&&document.exitFullscreen():this.appContainer.requestFullscreen()}isFullPage(){return this.appContainer==document.body}isEmbedded(){return this.options.embedMode===`embedded`}finalize(){if(!this.#n){this.#n=!0,this.paramProvenanceBridge?.dispose(),this.#s.cancel();for(let e of this.#c)e();this.#c.length=0,this.localBookmarkDatabase?.close().catch(e=>console.error(e));for(let e of Array.from(this.#t).reverse())e();this.#t.clear(),this.ui.dispose()}}#x(e){this.#t.add(e)}async launch(){let e=this.#_(),t=this.isEmbedded()?void 0:await this.#S(e);if(this.genomeSpy.initializeViewVisibility=()=>{this.viewVisibility.updateHierarchy(this.genomeSpy.viewRoot),t?this.viewVisibility.restoreChoices(t.viewSettings):this.options.initialVisibilityOverrides?.length&&this.viewVisibility.seedChoices(this.options.initialVisibilityOverrides)},!await this.genomeSpy.launch())return!1;this.views=te(this.genomeSpy,()=>!this.#n,this.#u.bind(this),this.viewVisibility),this.datumSearch=nn(this.views),this.#b();let n=this.genomeSpy.viewRoot;if(!n)throw Error(`No view root after launch`);if(this.#p(),n.registerDisposer(()=>{this.paramProvenanceBridge.dispose()}),this.provenance.addActionInfoSource(e=>aT(e,n)),PT({viewRoot:n,shortcuts:FT({provenance:this.provenance,focusSearchField:()=>{let e=this.appContainer.querySelector(`genome-spy-search-field`);return e?`focusInput`in e&&typeof e.focusInput==`function`&&(e.focusInput(),!0):!1}})}),n.registerDisposer(MT({viewRoot:n,intentExecutor:{dispatch:e=>this.runCohortOperation(()=>this.intentExecutor.dispatch(e))}})),this.options.renderer===`webgpu`&&this.#x(this.genomeSpy.subscribeNativeEvent(`contextmenu`,({sourceEvent:e})=>e.preventDefault())),await this.#f(),this.appContainer.querySelector(`canvas`).setAttribute(`tabindex`,`-1`),this.#x(Op(this.store,e=>e.viewSettings?.visibilities,()=>n.context.requestVisibilityRefresh())),this.#x(Iw({store:this.store,intentPipeline:this.intentPipeline,provenance:this.provenance})),!this.isEmbedded()){try{await this.#E(e)}catch(e){throw Error(`Cannot load remote bookmarks: ${e}`,{cause:e})}try{await this._restoreStateFromUrlOrBookmark()}catch(e){I(e.toString())}let t=()=>this._restoreStateFromUrl().catch(e=>I(e.toString()));window.addEventListener(`hashchange`,t,!1),this.#x(()=>window.removeEventListener(`hashchange`,t,!1)),this.#x(this.store.subscribe(this.#s)),this.#v()}let r=Ct(this.genomeSpy.spec.description??[]);return this.isFullPage()&&r.length>0&&(document.title=`GenomeSpy - `+r),this.store.dispatch(bw.actions.setInitialized()),!0}async#S(e){let t=window.location.hash;if(t)try{return await this.#w(t,e)}catch{}}async _restoreStateFromUrlOrBookmark(){let e=this.#o.bookmarks?.remote,t=this.globalBookmarkDatabase;if(!await this._restoreStateFromUrl()&&e&&t){let n=e.initialBookmark??(e.tour&&(await t.getNames())[0]);if(n){let r=await t.get(n);if(!r)throw Error(`No such bookmark: ${n}`);e.tour?await nw(r,this,{mode:`tour`,database:t,afterTourBookmark:e.afterTourBookmark}):await $C(r,this)}}}_updateStateToUrl(){let e={actions:[],scaleDomains:{}},t=this.provenance.getBookmarkableActionHistory();t?.length&&(e.actions=t),e.scaleDomains=YC(this.genomeSpy,e=>e.isZoomed());let n=this.store.getState().viewSettings,r=this.genomeSpy.viewRoot;if(r){let t=U_(r,n);t&&(e.viewSettings=t)}let i=e.actions.length||Object.keys(e.scaleDomains).length||e.viewSettings?Tf(e):``;window.history.replaceState(void 0,document.title,window.location.pathname+window.location.search+i)}async _restoreStateFromUrl(){return this.runCohortOperation(()=>this.#C())}async#C(){let e=window.location.hash;if(e&&e.length>0)try{let t=await this.#T(e);if(!t)return!1;let{entry:n,mode:r,database:i,afterTourBookmark:a}=t;return await nw(n,this,{mode:r,database:i,afterTourBookmark:a}),!0}catch(e){console.error(e),I(j`<p>Cannot restore the state:</p>
                        <p>${e}</p>`)}return!1}async#w(e,t){if(e.startsWith(`#bookmark:`)){if(!this.#o.bookmarks?.remote)return;let n=this.globalBookmarkDatabase??(t?await this.#E(t):void 0);if(!n)return;let r=e.match(/^#bookmark:(.+)$/)?.[1];if(!r)return;let i=(await n.getNames()).find(e=>e.replaceAll(` `,`-`)==r);if(!i)throw Error(`No such bookmark: ${r}`);let a=await n.get(i);if(!a)throw Error(`No such bookmark: ${i}`);return a}let n=Ef(e);return n&&typeof n==`object`&&!Array.isArray(n)?n:void 0}async#T(e){let t=await this.#w(e);if(t){if(e.startsWith(`#bookmark:`)){let e=this.#o.bookmarks?.remote;return{entry:t,mode:`tour`,database:this.globalBookmarkDatabase,afterTourBookmark:e?.afterTourBookmark}}return{entry:t,mode:`shared`,database:this.localBookmarkDatabase}}}async#E(e){let t=await e;if(t.length)return this.globalBookmarkDatabase||=new vw(t,{baseUrl:WT(this.#o)}),this.globalBookmarkDatabase}getSampleView(){if(!this.genomeSpy?.viewRoot)return;let e;return this.genomeSpy.viewRoot.visit(t=>{if(t instanceof dy)return e=t,Ut}),e}};function WT(e){let t=e.bookmarks?.remote;if(t)return Jt(Xt(e.baseUrl,t.url))}function GT(e){let t=document.querySelector(`head`),n=document.createElement(`link`);n.setAttribute(`rel`,`shortcut icon`),n.setAttribute(`href`,e),t.appendChild(n)}async function KT(e,t,n={}){let r=!0,i=()=>r,a;if(Jr(e)){if(a=document.querySelector(e),!a)throw Error(`No such element: ${e}`)}else if(e instanceof HTMLElement)a=e;else throw Error(`Invalid element: ${e}`);let o,s,c=[],l=ge(a,n);try{let e=Hr(t)?t:await fe(t);e.baseUrl??=``,e.padding??=10;let{plugins:r=[],...i}={powerPreference:`high-performance`,...n,onError:l.onError};s=new UT(a,e,i),o=s.genomeSpy;for(let e of r){let t=await e.install(s);typeof t==`function`&&c.push(t)}qT(o,i),l.complete(await s.launch())}catch(e){l.fail(e,a,[...c.toReversed(),()=>s?.finalize(),()=>o?.destroy(),()=>a.replaceChildren()])}return{...oe({genomeSpy:o,isActive:i,debug:s.debug,views:s.views,finalize(){r=!1;let e=c;c=[];for(let t=e.length-1;t>=0;--t)e[t]();s?.finalize(),o?.destroy(),o=void 0,a.replaceChildren()}}),setPersistenceContext:e=>s.setPersistenceContext(e)}}function qT(e,t){t.namedDataProvider&&e.registerNamedDataProvider(t.namedDataProvider)}var JT={width:`container`,height:220,padding:15,data:{values:Array.from({length:201},(e,t)=>({position:t*5,signal:Math.sin(t/9)*Math.cos(t/37)+1.2}))},mark:{type:`point`,color:`#3e8cb6`,size:16},encoding:{x:{field:`position`,type:`index`,title:`Position`,scale:{name:`chartX`,domain:[0,1e3],zoom:!0}},y:{field:`signal`,type:`quantitative`,title:`Signal`}}},YT=Array.from({length:36},(e,t)=>`Track `+String(t+1).padStart(2,`0`)),XT={name:`viewportRows`,width:`container`,height:{step:26},viewportHeight:230,padding:15,data:{values:YT.flatMap((e,t)=>Array.from({length:5},(n,r)=>({track:e,start:r*200+t*17%70,end:r*200+100+t*17%70,score:(t+r)%5})))},mark:`rect`,encoding:{x:{field:`start`,type:`index`,title:`Position`,scale:{name:`viewportX`,domain:[0,1e3],zoom:!0}},x2:{field:`end`},y:{field:`track`,type:`nominal`,title:null,scale:{type:`band`,domain:YT,padding:.3}},color:{field:`score`,type:`quantitative`,scale:{domain:[0,4],scheme:`blues`},legend:null}}},ZT=Array.from({length:32},(e,t)=>({sample:`S`+String(t+1).padStart(2,`0`),group:[`A`,`B`,`C`,`D`][t%4],response:[`Stable`,`Partial`,`Complete`][t%3],purity:.35+t*13%60/100})),QT={description:`Synthetic cohort`,samples:{identity:{data:{values:ZT}}},sampleLayout:{sampleHeight:35},metadata:{sources:[{backend:{backend:`data`,data:{values:ZT}},attributes:{group:{title:`Group`,type:`nominal`,scale:{domain:[`A`,`B`,`C`,`D`]}},response:{title:`Response`,type:`nominal`,scale:{domain:[`Stable`,`Partial`,`Complete`]}},purity:{title:`Purity`,type:`quantitative`,scale:{domain:[0,1],scheme:`blues`}}}}],titleReserve:!0},spec:{name:`cohortSegments`,data:{values:ZT.flatMap(({sample:e},t)=>Array.from({length:10},(n,r)=>({sample:e,start:r*100,end:(r+1)*100,state:[`neutral`,`gain`,`loss`][(t+r)%3]})))},mark:`rect`,encoding:{sample:{field:`sample`},x:{field:`start`,type:`index`,title:`Position`,scale:{name:`cohortX`,domain:[0,1e3],zoom:!0}},x2:{field:`end`},color:{field:`state`,type:`nominal`,scale:{domain:[`loss`,`neutral`,`gain`],range:[`#5090e0`,`#e0e0e0`,`#ff6040`]}}}}},$T=new URLSearchParams(window.location.search).get(`renderer`)??`auto`;if(![`auto`,`canvas`,`webgl`,`webgpu`].includes($T))throw Error(`Unknown renderer: `+$T);var eE=$T,tE={wheelBehavior:`cooperative`,renderer:eE},[nE,rE,iE]=await Promise.all([rn(`#chart`,JT,tE),rn(`#viewport`,XT,tE),KT(`#cohort`,QT,{...tE,embedMode:`embedded`,renderer:eE===`webgpu`?`canvas`:eE})]);window.addEventListener(`pagehide`,e=>{e.persisted||[nE,rE,iE].forEach(e=>e.finalize())});