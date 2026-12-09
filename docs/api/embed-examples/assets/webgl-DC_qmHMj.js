import{a as e,j as t,o as n}from"./block-wVyH06lB.js";import{d as r,g as i,p as a,u as o}from"./specError-pi4Nx1Gi.js";import{c as s,r as c}from"./fields-D3gPVygo.js";import{H as l}from"./vega-time-D6clSglG.js";import{$ as u,At as d,B as f,Bn as p,Bt as m,C as h,Ct as g,Dt as _,Gn as v,H as y,Hn as b,K as ee,Lt as te,Q as x,Qt as S,Tt as ne,Un as C,Vt as re,W as ie,Wn as w,Y as T,Z as E,Zt as ae,at as oe,ct as D,en as se,et as O,gn as ce,ht as le,in as k,ir as A,n as ue,q as de,rt as fe,st as pe,tt as me,un as he,ur as ge,wt as _e,xn as ve}from"./triangleProjection-KcwfeEE0.js";import{a as ye,c as be,i as xe,n as Se,t as Ce}from"./scaleNull-ChHatE5R.js";import{F as we,P as Te,a as Ee,b as De,c as Oe,f as ke,h as Ae,k as je,m as Me,o as Ne,r as Pe,v as Fe,x as Ie}from"./rasterization-LnQtzC8n.js";import{l as Le,n as Re,o as ze,s as Be}from"./clipOptions-DadVLVHq.js";import{n as Ve,r as He}from"./performanceProfiler-t6gLo5-8.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./renderingConstants-DDJ2HDOV.js";import{E as qe,T as Je,_ as Ye,a as Xe,h as Ze,i as Qe,m as $e,n as et,o as tt,x as nt}from"./raster-D2HZaGHH.js";import{n as rt,t as it}from"./rasterImage-BKZ15xH5.js";var at=`/docs/api/embed-examples/assets/Lato-Regular-BLjP_sYx.webp`,ot=5120,st=5121,ct=5122,lt=5123,ut=5124,dt=5125,ft=5126,pt=32819,mt=32820,ht=33635,gt=5131,_t=33640,vt=35899,yt=35902,bt=36269,xt=34042,St={};{let e=St;e[ot]=Int8Array,e[st]=Uint8Array,e[ct]=Int16Array,e[lt]=Uint16Array,e[ut]=Int32Array,e[dt]=Uint32Array,e[ft]=Float32Array,e[pt]=Uint16Array,e[mt]=Uint16Array,e[ht]=Uint16Array,e[gt]=Uint16Array,e[_t]=Uint32Array,e[vt]=Uint32Array,e[yt]=Uint32Array,e[bt]=Uint32Array,e[xt]=Uint32Array}function Ct(e){if(e instanceof Int8Array)return ot;if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)return st;if(e instanceof Int16Array)return ct;if(e instanceof Uint16Array)return lt;if(e instanceof Int32Array)return ut;if(e instanceof Uint32Array)return dt;if(e instanceof Float32Array)return ft;throw Error(`unsupported typed array type`)}function wt(e){if(e===Int8Array)return ot;if(e===Uint8Array||e===Uint8ClampedArray)return st;if(e===Int16Array)return ct;if(e===Uint16Array)return lt;if(e===Int32Array)return ut;if(e===Uint32Array)return dt;if(e===Float32Array)return ft;throw Error(`unsupported typed array type`)}function Tt(e){let t=St[e];if(!t)throw Error(`unknown gl type`);return t}var Et=typeof SharedArrayBuffer<`u`?function(e){return e&&e.buffer&&(e.buffer instanceof ArrayBuffer||e.buffer instanceof SharedArrayBuffer)}:function(e){return e&&e.buffer&&e.buffer instanceof ArrayBuffer};function Dt(...e){console.error(...e)}function Ot(...e){console.warn(...e)}function kt(e,t){return typeof WebGLBuffer<`u`&&t instanceof WebGLBuffer}function At(e,t){return typeof WebGLRenderbuffer<`u`&&t instanceof WebGLRenderbuffer}function jt(e,t){return typeof WebGLTexture<`u`&&t instanceof WebGLTexture}function Mt(e,t){return typeof WebGLSampler<`u`&&t instanceof WebGLSampler}var Nt=35044,j=34962,Pt={attribPrefix:``};function Ft(e,t,n,r,i){e.bindBuffer(t,n),e.bufferData(t,r,i||Nt)}function It(e,t,n,r){if(kt(e,t))return t;n||=j;let i=e.createBuffer();return Ft(e,n,i,t,r),i}function Lt(e){return e===`indices`}function Rt(e){return e instanceof Int8Array||e instanceof Uint8Array}function zt(e){return e===Int8Array||e===Uint8Array}function Bt(e){return e.length?e:e.data}var Vt=/coord|texture/i,Ht=/color|colour/i;function Ut(e,t){let n;if(n=Vt.test(e)?2:Ht.test(e)?4:3,t%n>0)throw Error(`Can not guess numComponents for attribute '${e}'. Tried ${n} but ${t} values is not evenly divisible by ${n}. You should specify it.`);return n}function Wt(e,t){return e.numComponents||e.size||Ut(t,Bt(e).length)}function Gt(e,t){if(Et(e))return e;if(Et(e.data))return e.data;Array.isArray(e)&&(e={data:e});let n=e.type;return n||=Lt(t)?Uint16Array:Float32Array,new n(e.data)}function Kt(e,t){let n={};return Object.keys(t).forEach(function(r){if(!Lt(r)){let i=t[r],a=i.attrib||i.name||i.attribName||Pt.attribPrefix+r;if(i.value){if(!Array.isArray(i.value)&&!Et(i.value))throw Error(`array.value is not array or typedarray`);n[a]={value:i.value}}else{let t,o,s,c;if(i.buffer&&i.buffer instanceof WebGLBuffer)t=i.buffer,c=i.numComponents||i.size,o=i.type,s=i.normalize;else if(typeof i==`number`||typeof i.data==`number`){let n=i.data||i,a=i.type||Float32Array,l=n*a.BYTES_PER_ELEMENT;o=wt(a),s=i.normalize===void 0?zt(a):i.normalize,c=i.numComponents||i.size||Ut(r,n),t=e.createBuffer(),e.bindBuffer(j,t),e.bufferData(j,l,i.drawType||Nt)}else{let n=Gt(i,r);t=It(e,n,void 0,i.drawType),o=Ct(n),s=i.normalize===void 0?Rt(n):i.normalize,c=Wt(i,r)}n[a]={buffer:t,numComponents:c,type:o,normalize:s,stride:i.stride||0,offset:i.offset||0,divisor:i.divisor===void 0?void 0:i.divisor,drawType:i.drawType}}}}),e.bindBuffer(j,null),n}function qt(e,t,n,r){n=Gt(n),r===void 0?Ft(e,j,t.buffer,n,t.drawType):(e.bindBuffer(j,t.buffer),e.bufferSubData(j,r,n))}function Jt(e){return!!e.texStorage2D}var Yt=function(){let e={},t={};function n(n){let r=n.constructor.name;if(!e[r]){for(let e in n)if(typeof n[e]==`number`){let r=t[n[e]];t[n[e]]=r?`${r} | ${e}`:e}e[r]=!0}}return function(e,r){return n(e),t[r]||(typeof r==`number`?`0x${r.toString(16)}`:r)}}(),M={textureColor:new Uint8Array([128,192,255,255]),textureOptions:{},crossOrigin:void 0},Xt=Et,Zt=function(){let e;return function(){return e||=typeof document<`u`&&document.createElement?document.createElement(`canvas`).getContext(`2d`):null,e}}(),Qt=6406,N=6407,P=6408,$t=6409,en=6410,tn=6402,nn=34041,rn=33071,an=9728,on=9729,F=3553,I=34067,L=32879,R=35866,sn=34069,cn=34070,ln=34071,un=34072,dn=34073,fn=34074,pn=10241,mn=10240,hn=10242,gn=10243,_n=32882,vn=33082,yn=33083,bn=33084,xn=33085,Sn=3317,Cn=3314,wn=32878,Tn=3316,En=3315,Dn=32877,On=37443,kn=37441,An=37440,jn=33321,Mn=36756,Nn=33325,Pn=33326,Fn=33330,In=33329,Ln=33338,Rn=33337,zn=33340,Bn=33339,Vn=33323,Hn=36757,Un=33327,Wn=33328,Gn=33336,Kn=33335,qn=33332,Jn=33331,Yn=33334,Xn=33333,Zn=32849,Qn=35905,$n=36194,er=36758,tr=35898,nr=35901,rr=34843,ir=34837,ar=36221,or=36239,sr=36215,cr=36233,lr=36209,ur=36227,dr=32856,fr=35907,pr=36759,mr=32855,hr=32854,gr=32857,_r=34842,vr=34836,yr=36220,br=36238,xr=36975,Sr=36214,Cr=36232,wr=36226,Tr=36208,Er=33189,Dr=33190,Or=36012,kr=36013,Ar=35056,z=5120,B=5121,jr=5122,Mr=5123,Nr=5124,Pr=5125,V=5126,Fr=32819,Ir=32820,Lr=33635,H=5131,Rr=36193,zr=33640,Br=35899,Vr=35902,Hr=36269,Ur=34042,Wr=33319,Gr=33320,Kr=6403,qr=36244,Jr=36248,U=36249,Yr={};{let e=Yr;e[Qt]={numColorComponents:1},e[$t]={numColorComponents:1},e[en]={numColorComponents:2},e[N]={numColorComponents:3},e[P]={numColorComponents:4},e[Kr]={numColorComponents:1},e[qr]={numColorComponents:1},e[Wr]={numColorComponents:2},e[Gr]={numColorComponents:2},e[N]={numColorComponents:3},e[Jr]={numColorComponents:3},e[P]={numColorComponents:4},e[U]={numColorComponents:4},e[tn]={numColorComponents:1},e[nn]={numColorComponents:2}}var Xr;function Zr(e){if(!Xr){let e={};e[Qt]={textureFormat:Qt,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[1,2,2,4],type:[B,H,Rr,V]},e[$t]={textureFormat:$t,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[1,2,2,4],type:[B,H,Rr,V]},e[en]={textureFormat:en,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[2,4,4,8],type:[B,H,Rr,V]},e[N]={textureFormat:N,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[3,6,6,12,2],type:[B,H,Rr,V,Lr]},e[P]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4,8,8,16,2,2],type:[B,H,Rr,V,Fr,Ir]},e[tn]={textureFormat:tn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2,4],type:[Pr,Mr]},e[jn]={textureFormat:Kr,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[1],type:[B]},e[Mn]={textureFormat:Kr,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[1],type:[z]},e[Nn]={textureFormat:Kr,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[4,2],type:[V,H]},e[Pn]={textureFormat:Kr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[4],type:[V]},e[Fn]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[1],type:[B]},e[In]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[1],type:[z]},e[qn]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2],type:[Mr]},e[Jn]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2],type:[jr]},e[Yn]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Pr]},e[Xn]={textureFormat:qr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Nr]},e[Vn]={textureFormat:Wr,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[2],type:[B]},e[Hn]={textureFormat:Wr,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[2],type:[z]},e[Un]={textureFormat:Wr,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[8,4],type:[V,H]},e[Wn]={textureFormat:Wr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[8],type:[V]},e[Gn]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2],type:[B]},e[Kn]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2],type:[z]},e[Ln]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Mr]},e[Rn]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[jr]},e[zn]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[8],type:[Pr]},e[Bn]={textureFormat:Gr,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[8],type:[Nr]},e[Zn]={textureFormat:N,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[3],type:[B]},e[Qn]={textureFormat:N,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[3],type:[B]},e[$n]={textureFormat:N,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[3,2],type:[B,Lr]},e[er]={textureFormat:N,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[3],type:[z]},e[tr]={textureFormat:N,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[12,6,4],type:[V,H,Br]},e[nr]={textureFormat:N,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[12,6,4],type:[V,H,Vr]},e[rr]={textureFormat:N,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[12,6],type:[V,H]},e[ir]={textureFormat:N,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[12],type:[V]},e[ar]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[3],type:[B]},e[or]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[3],type:[z]},e[sr]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[6],type:[Mr]},e[cr]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[6],type:[jr]},e[lr]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[12],type:[Pr]},e[ur]={textureFormat:Jr,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[12],type:[Nr]},e[dr]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4],type:[B]},e[fr]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4],type:[B]},e[pr]={textureFormat:P,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[4],type:[z]},e[mr]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4,2,4],type:[B,Ir,zr]},e[hr]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4,2],type:[B,Fr]},e[gr]={textureFormat:P,colorRenderable:!0,textureFilterable:!0,bytesPerElement:[4],type:[zr]},e[_r]={textureFormat:P,colorRenderable:!1,textureFilterable:!0,bytesPerElement:[16,8],type:[V,H]},e[vr]={textureFormat:P,colorRenderable:!1,textureFilterable:!1,bytesPerElement:[16],type:[V]},e[yr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[B]},e[br]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[z]},e[xr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[zr]},e[Sr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[8],type:[Mr]},e[Cr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[8],type:[jr]},e[wr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[16],type:[Nr]},e[Tr]={textureFormat:U,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[16],type:[Pr]},e[Er]={textureFormat:tn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[2,4],type:[Mr,Pr]},e[Dr]={textureFormat:tn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Pr]},e[Or]={textureFormat:tn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[V]},e[Ar]={textureFormat:nn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Ur]},e[kr]={textureFormat:nn,colorRenderable:!0,textureFilterable:!1,bytesPerElement:[4],type:[Hr]},Object.keys(e).forEach(function(t){let n=e[t];n.bytesPerElementMap={},n.bytesPerElement.forEach(function(e,t){let r=n.type[t];n.bytesPerElementMap[r]=e})}),Xr=e}return Xr[e]}function Qr(e,t){let n=Zr(e);if(!n)throw`unknown internal format`;let r=n.bytesPerElementMap[t];if(r===void 0)throw`unknown internal format`;return r}function $r(e){let t=Zr(e);if(!t)throw`unknown internal format`;return{format:t.textureFormat,type:t.type[0]}}function ei(e){return!(e&e-1)}function ti(e,t,n,r){if(!Jt(e))return ei(t)&&ei(n);let i=Zr(r);if(!i)throw`unknown internal format`;return i.colorRenderable&&i.textureFilterable}function ni(e){let t=Zr(e);if(!t)throw`unknown internal format`;return t.textureFilterable}function ri(e,t,n){return Xt(t)?Ct(t):n||B}function ii(e,t,n,r,i){if(i%1!=0)throw`can't guess dimensions`;if(!n&&!r){let e=Math.sqrt(i/(t===I?6:1));e%1==0?(n=e,r=e):(n=i,r=1)}else if(!r){if(r=i/n,r%1)throw`can't guess dimensions`}else if(!n&&(n=i/r,n%1))throw`can't guess dimensions`;return{width:n,height:r}}function ai(e,t){t.colorspaceConversion!==void 0&&e.pixelStorei(On,t.colorspaceConversion),t.premultiplyAlpha!==void 0&&e.pixelStorei(kn,t.premultiplyAlpha),t.flipY!==void 0&&e.pixelStorei(An,t.flipY)}function oi(e){e.pixelStorei(Sn,4),Jt(e)&&(e.pixelStorei(Cn,0),e.pixelStorei(wn,0),e.pixelStorei(Tn,0),e.pixelStorei(En,0),e.pixelStorei(Dn,0))}function si(e,t,n,r){r.minMag&&(n.call(e,t,pn,r.minMag),n.call(e,t,mn,r.minMag)),r.min&&n.call(e,t,pn,r.min),r.mag&&n.call(e,t,mn,r.mag),r.wrap&&(n.call(e,t,hn,r.wrap),n.call(e,t,gn,r.wrap),(t===L||Mt(e,t))&&n.call(e,t,_n,r.wrap)),r.wrapR&&n.call(e,t,_n,r.wrapR),r.wrapS&&n.call(e,t,hn,r.wrapS),r.wrapT&&n.call(e,t,gn,r.wrapT),r.minLod&&n.call(e,t,vn,r.minLod),r.maxLod&&n.call(e,t,yn,r.maxLod),r.baseLevel&&n.call(e,t,bn,r.baseLevel),r.maxLevel&&n.call(e,t,xn,r.maxLevel)}function ci(e,t,n){let r=n.target||F;e.bindTexture(r,t),si(e,r,e.texParameteri,n)}function li(e){return e||=M.textureColor,Xt(e)?e:new Uint8Array([e[0]*255,e[1]*255,e[2]*255,e[3]*255])}function ui(e,t,n,r,i,a){n||=M.textureOptions,a||=P;let o=n.target||F;if(r||=n.width,i||=n.height,e.bindTexture(o,t),ti(e,r,i,a))e.generateMipmap(o);else{let t=ni(a)?on:an;e.texParameteri(o,pn,t),e.texParameteri(o,mn,t),e.texParameteri(o,hn,rn),e.texParameteri(o,gn,rn)}}function di(e){return e.auto===!0||e.auto===void 0&&e.level===void 0}function fi(e,t){return t||={},t.cubeFaceOrder||[sn,cn,ln,un,dn,fn]}function pi(e,t){let n=fi(e,t).map(function(e,t){return{face:e,ndx:t}});return n.sort(function(e,t){return e.face-t.face}),n}function mi(e,t,n,r){r||=M.textureOptions;let i=r.target||F,a=r.level||0,o=n.width,s=n.height,c=r.internalFormat||r.format||P,l=$r(c),u=r.format||l.format,d=r.type||l.type;if(ai(e,r),e.bindTexture(i,t),i===I){let l=n.width,f=n.height,p,m;if(l/6===f)p=f,m=[0,0,1,0,2,0,3,0,4,0,5,0];else if(f/6===l)p=l,m=[0,0,0,1,0,2,0,3,0,4,0,5];else if(l/3==f/2)p=l/3,m=[0,0,1,0,2,0,0,1,1,1,2,1];else if(l/2==f/3)p=l/2,m=[0,0,1,0,0,1,1,1,0,2,1,2];else throw`can't figure out cube map from element: `+(n.src?n.src:n.nodeName);let h=Zt();h?(h.canvas.width=p,h.canvas.height=p,o=p,s=p,pi(e,r).forEach(function(t){let r=m[t.ndx*2+0]*p,i=m[t.ndx*2+1]*p;h.drawImage(n,r,i,p,p,0,0,p,p),e.texImage2D(t.face,a,c,u,d,h.canvas)}),h.canvas.width=1,h.canvas.height=1):typeof createImageBitmap<`u`&&(o=p,s=p,pi(e,r).forEach(function(l){let f=m[l.ndx*2+0]*p,h=m[l.ndx*2+1]*p;e.texImage2D(l.face,a,c,p,p,0,u,d,null),createImageBitmap(n,f,h,p,p,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}).then(function(n){ai(e,r),e.bindTexture(i,t),e.texImage2D(l.face,a,c,u,d,n),di(r)&&ui(e,t,r,o,s,c)})}))}else if(i===L||i===R){let t=Math.min(n.width,n.height),r=Math.max(n.width,n.height),o=r/t;if(o%1!=0)throw`can not compute 3D dimensions of element`;let s=+(n.width===r),l=+(n.height===r);e.pixelStorei(Sn,1),e.pixelStorei(Cn,n.width),e.pixelStorei(wn,0),e.pixelStorei(Dn,0),e.texImage3D(i,a,c,t,t,t,0,u,d,null);for(let r=0;r<o;++r){let o=r*t*s,c=r*t*l;e.pixelStorei(Tn,o),e.pixelStorei(En,c),e.texSubImage3D(i,a,0,0,r,t,t,1,u,d,n)}oi(e)}else e.texImage2D(i,a,c,u,d,n);di(r)&&ui(e,t,r,o,s,c),ci(e,t,r)}function hi(){}function gi(e){if(typeof document<`u`){let t=document.createElement(`a`);return t.href=e,t.hostname===location.hostname&&t.port===location.port&&t.protocol===location.protocol}{let t=new URL(location.href).origin;return new URL(e,location.href).origin===t}}function _i(e,t){return t===void 0&&!gi(e)?`anonymous`:t}function vi(e,t,n){n||=hi;let r;if(t=t===void 0?M.crossOrigin:t,t=_i(e,t),typeof Image<`u`){r=new Image,t!==void 0&&(r.crossOrigin=t);let i=function(){r.removeEventListener(`error`,a),r.removeEventListener(`load`,o),r=null},a=function(){let t=`couldn't load image: `+e;Dt(t),n(t,r),i()},o=function(){n(null,r),i()};return r.addEventListener(`error`,a),r.addEventListener(`load`,o),r.src=e,r}if(typeof ImageBitmap<`u`){let i,a,o=function(){n(i,a)},s={};t&&(s.mode=`cors`),fetch(e,s).then(function(e){if(!e.ok)throw e;return e.blob()}).then(function(e){return createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`})}).then(function(e){a=e,setTimeout(o)}).catch(function(e){i=e,setTimeout(o)}),r=null}return r}function yi(e){return typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof ImageData<`u`&&e instanceof ImageData||typeof HTMLElement<`u`&&e instanceof HTMLElement}function bi(e,t,n){return yi(e)?(setTimeout(function(){n(null,e)}),e):vi(e,t,n)}function xi(e,t,n){n||=M.textureOptions;let r=n.target||F;if(e.bindTexture(r,t),n.color===!1)return;let i=li(n.color);if(r===I)for(let t=0;t<6;++t)e.texImage2D(sn+t,0,P,1,1,0,P,B,i);else r===L||r===R?e.texImage3D(r,0,P,1,1,1,0,P,B,i):e.texImage2D(r,0,P,1,1,0,P,B,i)}function Si(e,t,n,r){return r||=hi,n||=M.textureOptions,xi(e,t,n),n=Object.assign({},n),bi(n.src,n.crossOrigin,function(i,a){i?r(i,t,a):(mi(e,t,a,n),r(null,t,a))})}function Ci(e,t,n,r){r||=hi;let i=n.src;if(i.length!==6)throw`there must be 6 urls for a cubemap`;let a=n.level||0,o=n.internalFormat||n.format||P,s=$r(o),c=n.format||s.format,l=n.type||B,u=n.target||F;if(u!==I)throw`target must be TEXTURE_CUBE_MAP`;xi(e,t,n),n=Object.assign({},n);let d=6,f=[],p=fi(e,n),m;function h(i){return function(s,p){--d,s?f.push(s):p.width===p.height?(ai(e,n),e.bindTexture(u,t),d===5?fi().forEach(function(t){e.texImage2D(t,a,o,c,l,p)}):e.texImage2D(i,a,o,c,l,p),di(n)&&e.generateMipmap(u)):f.push(`cubemap face img is not a square: `+p.src),d===0&&r(f.length?f:void 0,t,m)}}m=i.map(function(e,t){return bi(e,n.crossOrigin,h(p[t]))})}function wi(e,t,n,r){r||=hi;let i=n.src,a=n.internalFormat||n.format||P,o=$r(a),s=n.format||o.format,c=n.type||B,l=n.target||R;if(l!==L&&l!==R)throw`target must be TEXTURE_3D or TEXTURE_2D_ARRAY`;xi(e,t,n),n=Object.assign({},n);let u=i.length,d=[],f,p=n.level||0,m=n.width,h=n.height,g=i.length,_=!0;function v(i){return function(o,v){if(--u,o)d.push(o);else{if(ai(e,n),e.bindTexture(l,t),_){_=!1,m=n.width||v.width,h=n.height||v.height,e.texImage3D(l,p,a,m,h,g,0,s,c,null);for(let t=0;t<g;++t)e.texSubImage3D(l,p,0,0,t,m,h,1,s,c,v)}else{let t=v,n;(v.width!==m||v.height!==h)&&(n=Zt(),t=n.canvas,n.canvas.width=m,n.canvas.height=h,n.drawImage(v,0,0,m,h)),e.texSubImage3D(l,p,0,0,i,m,h,1,s,c,t),n&&t===n.canvas&&(n.canvas.width=0,n.canvas.height=0)}di(n)&&e.generateMipmap(l)}u===0&&r(d.length?d:void 0,t,f)}}f=i.map(function(e,t){return bi(e,n.crossOrigin,v(t))})}function Ti(e,t,n,r){r||=M.textureOptions;let i=r.target||F;e.bindTexture(i,t);let a=r.width,o=r.height,s=r.depth,c=r.level||0,l=r.internalFormat||r.format||P,u=$r(l),d=r.format||u.format,f=r.type||ri(e,n,u.type);Xt(n)?n instanceof Uint8ClampedArray&&(n=new Uint8Array(n.buffer)):n=new(Tt(f))(n);let p=Qr(l,f),m=n.byteLength/p;if(m%1)throw`length wrong size for format: `+Yt(e,d);let h;if(i===L||i===R){if(!a&&!o&&!s){let e=Math.cbrt(m);if(e%1!=0)throw`can't guess cube size of array of numElements: `+m;a=e,o=e,s=e}else a&&(!o||!s)?(h=ii(e,i,o,s,m/a),o=h.width,s=h.height):o&&(!a||!s)?(h=ii(e,i,a,s,m/o),a=h.width,s=h.height):(h=ii(e,i,a,o,m/s),a=h.width,o=h.height)}else h=ii(e,i,a,o,m),a=h.width,o=h.height;if(oi(e),e.pixelStorei(Sn,r.unpackAlignment||1),ai(e,r),i===I){let t=p/n.BYTES_PER_ELEMENT,i=m/6*t;pi(e,r).forEach(t=>{let r=i*t.ndx,s=n.subarray(r,r+i);e.texImage2D(t.face,c,l,a,o,0,d,f,s)})}else i===L||i===R?e.texImage3D(i,c,l,a,o,s,0,d,f,n):e.texImage2D(i,c,l,a,o,0,d,f,n);return{width:a,height:o,depth:s,type:f}}function Ei(e,t,n){let r=n.target||F;e.bindTexture(r,t);let i=n.level||0,a=n.internalFormat||n.format||P,o=$r(a),s=n.format||o.format,c=n.type||o.type;if(ai(e,n),r===I)for(let t=0;t<6;++t)e.texImage2D(sn+t,i,a,n.width,n.height,0,s,c,null);else r===L||r===R?e.texImage3D(r,i,a,n.width,n.height,n.depth,0,s,c,null):e.texImage2D(r,i,a,n.width,n.height,0,s,c,null)}function Di(e,t,n){n||=hi,t||=M.textureOptions;let r=e.createTexture(),i=t.target||F,a=t.width||1,o=t.height||1,s=t.internalFormat||P;e.bindTexture(i,r),i===I&&(e.texParameteri(i,hn,rn),e.texParameteri(i,gn,rn));let c=t.src;if(c){if(typeof c==`function`&&(c=c(e,t)),typeof c==`string`)Si(e,r,t,n);else if(Xt(c)||Array.isArray(c)&&(typeof c[0]==`number`||Array.isArray(c[0])||Xt(c[0]))){let n=Ti(e,r,c,t);a=n.width,o=n.height}else Array.isArray(c)&&(typeof c[0]==`string`||yi(c[0]))?i===I?Ci(e,r,t,n):wi(e,r,t,n):(mi(e,r,c,t),a=c.width,o=c.height)}else Ei(e,r,t);return di(t)&&ui(e,r,t,a,o,s),ci(e,r,t),r}function Oi(e,t,n,r,i,a){r||=n.width,i||=n.height,a||=n.depth;let o=n.target||F;e.bindTexture(o,t);let s=n.level||0,c=n.internalFormat||n.format||P,l=$r(c),u=n.format||l.format,d,f=n.src;if(d=f&&(Xt(f)||Array.isArray(f)&&typeof f[0]==`number`)?n.type||ri(e,f,l.type):n.type||l.type,o===I)for(let t=0;t<6;++t)e.texImage2D(sn+t,s,c,r,i,0,u,d,null);else o===L||o===R?e.texImage3D(o,s,c,r,i,a,0,u,d,null):e.texImage2D(o,s,c,r,i,0,u,d,null)}var ki=Ot,Ai=33984,ji=35048,Mi=34962,Ni=34963,Pi=35345,Fi=35718,Ii=35721,Li=35971,Ri=35382,zi=35396,Bi=35398,Vi=35392,Hi=35395,Ui=5126,Wi=35664,Gi=35665,Ki=35666,qi=5124,Ji=35667,Yi=35668,Xi=35669,Zi=35670,Qi=35671,$i=35672,ea=35673,ta=35674,na=35675,ra=35676,ia=35678,aa=35680,oa=35679,sa=35682,ca=35685,la=35686,ua=35687,da=35688,fa=35689,pa=35690,ma=36289,ha=36292,ga=36293,_a=5125,va=36294,ya=36295,ba=36296,xa=36298,Sa=36299,Ca=36300,wa=36303,Ta=36306,Ea=36307,Da=36308,Oa=36311,ka=3553,Aa=34067,ja=32879,Ma=35866,W={};function Na(e,t){return W[t].bindPoint}function Pa(e,t){return function(n){e.uniform1f(t,n)}}function Fa(e,t){return function(n){e.uniform1fv(t,n)}}function Ia(e,t){return function(n){e.uniform2fv(t,n)}}function La(e,t){return function(n){e.uniform3fv(t,n)}}function Ra(e,t){return function(n){e.uniform4fv(t,n)}}function za(e,t){return function(n){e.uniform1i(t,n)}}function Ba(e,t){return function(n){e.uniform1iv(t,n)}}function Va(e,t){return function(n){e.uniform2iv(t,n)}}function Ha(e,t){return function(n){e.uniform3iv(t,n)}}function Ua(e,t){return function(n){e.uniform4iv(t,n)}}function Wa(e,t){return function(n){e.uniform1ui(t,n)}}function Ga(e,t){return function(n){e.uniform1uiv(t,n)}}function Ka(e,t){return function(n){e.uniform2uiv(t,n)}}function qa(e,t){return function(n){e.uniform3uiv(t,n)}}function Ja(e,t){return function(n){e.uniform4uiv(t,n)}}function Ya(e,t){return function(n){e.uniformMatrix2fv(t,!1,n)}}function Xa(e,t){return function(n){e.uniformMatrix3fv(t,!1,n)}}function Za(e,t){return function(n){e.uniformMatrix4fv(t,!1,n)}}function Qa(e,t){return function(n){e.uniformMatrix2x3fv(t,!1,n)}}function $a(e,t){return function(n){e.uniformMatrix3x2fv(t,!1,n)}}function eo(e,t){return function(n){e.uniformMatrix2x4fv(t,!1,n)}}function to(e,t){return function(n){e.uniformMatrix4x2fv(t,!1,n)}}function no(e,t){return function(n){e.uniformMatrix3x4fv(t,!1,n)}}function ro(e,t){return function(n){e.uniformMatrix4x3fv(t,!1,n)}}function G(e,t,n,r){let i=Na(e,t);return Jt(e)?function(t){let a,o;jt(e,t)?(a=t,o=null):(a=t.texture,o=t.sampler),e.uniform1i(r,n),e.activeTexture(Ai+n),e.bindTexture(i,a),e.bindSampler(n,o)}:function(t){e.uniform1i(r,n),e.activeTexture(Ai+n),e.bindTexture(i,t)}}function K(e,t,n,r,i){let a=Na(e,t),o=new Int32Array(i);for(let e=0;e<i;++e)o[e]=n+e;return Jt(e)?function(t){e.uniform1iv(r,o),t.forEach(function(t,r){e.activeTexture(Ai+o[r]);let i,s;jt(e,t)?(i=t,s=null):(i=t.texture,s=t.sampler),e.bindSampler(n,s),e.bindTexture(a,i)})}:function(t){e.uniform1iv(r,o),t.forEach(function(t,n){e.activeTexture(Ai+o[n]),e.bindTexture(a,t)})}}W[Ui]={Type:Float32Array,size:4,setter:Pa,arraySetter:Fa},W[Wi]={Type:Float32Array,size:8,setter:Ia,cols:2},W[Gi]={Type:Float32Array,size:12,setter:La,cols:3},W[Ki]={Type:Float32Array,size:16,setter:Ra,cols:4},W[qi]={Type:Int32Array,size:4,setter:za,arraySetter:Ba},W[Ji]={Type:Int32Array,size:8,setter:Va,cols:2},W[Yi]={Type:Int32Array,size:12,setter:Ha,cols:3},W[Xi]={Type:Int32Array,size:16,setter:Ua,cols:4},W[_a]={Type:Uint32Array,size:4,setter:Wa,arraySetter:Ga},W[va]={Type:Uint32Array,size:8,setter:Ka,cols:2},W[ya]={Type:Uint32Array,size:12,setter:qa,cols:3},W[ba]={Type:Uint32Array,size:16,setter:Ja,cols:4},W[Zi]={Type:Uint32Array,size:4,setter:za,arraySetter:Ba},W[Qi]={Type:Uint32Array,size:8,setter:Va,cols:2},W[$i]={Type:Uint32Array,size:12,setter:Ha,cols:3},W[ea]={Type:Uint32Array,size:16,setter:Ua,cols:4},W[ta]={Type:Float32Array,size:32,setter:Ya,rows:2,cols:2},W[na]={Type:Float32Array,size:48,setter:Xa,rows:3,cols:3},W[ra]={Type:Float32Array,size:64,setter:Za,rows:4,cols:4},W[ca]={Type:Float32Array,size:32,setter:Qa,rows:2,cols:3},W[la]={Type:Float32Array,size:32,setter:eo,rows:2,cols:4},W[ua]={Type:Float32Array,size:48,setter:$a,rows:3,cols:2},W[da]={Type:Float32Array,size:48,setter:no,rows:3,cols:4},W[fa]={Type:Float32Array,size:64,setter:to,rows:4,cols:2},W[pa]={Type:Float32Array,size:64,setter:ro,rows:4,cols:3},W[ia]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ka},W[aa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Aa},W[oa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ja},W[sa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ka},W[ma]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Ma},W[ha]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Ma},W[ga]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Aa},W[xa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ka},W[Sa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ja},W[Ca]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Aa},W[wa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Ma},W[Ta]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ka},W[Ea]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:ja},W[Da]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Aa},W[Oa]={Type:null,size:0,setter:G,arraySetter:K,bindPoint:Ma};function io(e,t){return function(n){if(n.value)switch(e.disableVertexAttribArray(t),n.value.length){case 4:e.vertexAttrib4fv(t,n.value);break;case 3:e.vertexAttrib3fv(t,n.value);break;case 2:e.vertexAttrib2fv(t,n.value);break;case 1:e.vertexAttrib1fv(t,n.value);break;default:throw Error(`the length of a float constant value must be between 1 and 4!`)}else e.bindBuffer(Mi,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n.numComponents||n.size,n.type||Ui,n.normalize||!1,n.stride||0,n.offset||0),n.divisor!==void 0&&e.vertexAttribDivisor(t,n.divisor)}}function q(e,t){return function(n){if(n.value){if(e.disableVertexAttribArray(t),n.value.length===4)e.vertexAttrib4iv(t,n.value);else throw Error(`The length of an integer constant value must be 4!`)}else e.bindBuffer(Mi,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,n.numComponents||n.size,n.type||qi,n.stride||0,n.offset||0),n.divisor!==void 0&&e.vertexAttribDivisor(t,n.divisor)}}function ao(e,t){return function(n){if(n.value){if(e.disableVertexAttribArray(t),n.value.length===4)e.vertexAttrib4uiv(t,n.value);else throw Error(`The length of an unsigned integer constant value must be 4!`)}else e.bindBuffer(Mi,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,n.numComponents||n.size,n.type||_a,n.stride||0,n.offset||0),n.divisor!==void 0&&e.vertexAttribDivisor(t,n.divisor)}}function oo(e,t,n){let r=n.size,i=n.count;return function(n){e.bindBuffer(Mi,n.buffer);let a=n.size||n.numComponents||r,o=a/i,s=n.type||Ui,c=W[s].size*a,l=n.normalize||!1,u=n.offset||0,d=c/i;for(let r=0;r<i;++r)e.enableVertexAttribArray(t+r),e.vertexAttribPointer(t+r,o,s,l,c,u+d*r),n.divisor!==void 0&&e.vertexAttribDivisor(t+r,n.divisor)}}var J={};J[Ui]={size:4,setter:io},J[Wi]={size:8,setter:io},J[Gi]={size:12,setter:io},J[Ki]={size:16,setter:io},J[qi]={size:4,setter:q},J[Ji]={size:8,setter:q},J[Yi]={size:12,setter:q},J[Xi]={size:16,setter:q},J[_a]={size:4,setter:ao},J[va]={size:8,setter:ao},J[ya]={size:12,setter:ao},J[ba]={size:16,setter:ao},J[Zi]={size:4,setter:q},J[Qi]={size:8,setter:q},J[$i]={size:12,setter:q},J[ea]={size:16,setter:q},J[ta]={size:4,setter:oo,count:2},J[na]={size:9,setter:oo,count:3},J[ra]={size:16,setter:oo,count:4};function so(e){let t=e.name;return t.startsWith(`gl_`)||t.startsWith(`webgl_`)}var co=/(\.|\[|]|\w+)/g,lo=e=>e>=`0`&&e<=`9`;function uo(e,t,n,r){let i=e.split(co).filter(e=>e!==``),a=0,o=``;for(;;){let e=i[a++];o+=e;let s=lo(e[0]),c=s?parseInt(e):e;if(s&&(o+=i[a++]),a===i.length){n[c]=t;break}{let e=i[a++],t=e===`[`,s=n[c]||(t?[]:{});n[c]=s,n=s,r[o]=r[o]||function(e){return function(t){Co(e,t)}}(s),o+=e}}}function fo(e,t){let n=0;function r(t,r,i){let a=r.name.endsWith(`[0]`),o=r.type,s=W[o];if(!s)throw Error(`unknown type: 0x${o.toString(16)}`);let c;if(s.bindPoint){let t=n;n+=r.size,c=a?s.arraySetter(e,o,t,i,r.size):s.setter(e,o,t,i,r.size)}else c=s.arraySetter&&a?s.arraySetter(e,i):s.setter(e,i);return c.location=i,c}let i={},a={},o=e.getProgramParameter(t,Fi);for(let n=0;n<o;++n){let o=e.getActiveUniform(t,n);if(so(o))continue;let s=o.name;s.endsWith(`[0]`)&&(s=s.substr(0,s.length-3));let c=e.getUniformLocation(t,o.name);if(c){let e=r(t,o,c);i[s]=e,uo(s,e,a,i)}}return i}function po(e,t){let n={},r=e.getProgramParameter(t,Li);for(let i=0;i<r;++i){let r=e.getTransformFeedbackVarying(t,i);n[r.name]={index:i,type:r.type,size:r.size}}return n}function mo(e,t){let n=e.getProgramParameter(t,Fi),r=[],i=[];for(let a=0;a<n;++a){i.push(a),r.push({});let n=e.getActiveUniform(t,a);r[a].name=n.name}[[`UNIFORM_TYPE`,`type`],[`UNIFORM_SIZE`,`size`],[`UNIFORM_BLOCK_INDEX`,`blockNdx`],[`UNIFORM_OFFSET`,`offset`]].forEach(function(n){let a=n[0],o=n[1];e.getActiveUniforms(t,i,e[a]).forEach(function(e,t){r[t][o]=e})});let a={},o=e.getProgramParameter(t,Ri);for(let n=0;n<o;++n){let r=e.getActiveUniformBlockName(t,n),i={index:e.getUniformBlockIndex(t,r),usedByVertexShader:e.getActiveUniformBlockParameter(t,n,zi),usedByFragmentShader:e.getActiveUniformBlockParameter(t,n,Bi),size:e.getActiveUniformBlockParameter(t,n,Vi),uniformIndices:e.getActiveUniformBlockParameter(t,n,Hi)};i.used=i.usedByVertexShader||i.usedByFragmentShader,a[r]=i}return{blockSpecs:a,uniformData:r}}var ho=/\[\d+\]\.$/,go=(e,t)=>((e+(t-1))/t|0)*t;function _o(e,t,n,r){if(t||n){r||=1;let t=e.length/4;return function(n){let i=0,a=0;for(let o=0;o<t;++o){for(let t=0;t<r;++t)e[i++]=n[a++];i+=4-r}}}return function(t){t.length?e.set(t):e[0]=t}}function vo(e,t,n,r){let i=n.blockSpecs,a=n.uniformData,o=i[r];if(!o)return ki(`no uniform block object named:`,r),{name:r,uniforms:{}};let s=new ArrayBuffer(o.size),c=e.createBuffer(),l=o.index;e.bindBuffer(Pi,c),e.uniformBlockBinding(t,o.index,l);let u=r+`.`;ho.test(u)&&(u=u.replace(ho,`.`));let d={},f={},p={};return o.uniformIndices.forEach(function(e){let t=a[e],n=t.name;n.startsWith(u)&&(n=n.substr(u.length));let r=n.endsWith(`[0]`);r&&(n=n.substr(0,n.length-3));let i=W[t.type],o=i.Type,c=r?go(i.size,16)*t.size:i.size*t.size,l=new o(s,t.offset,c/o.BYTES_PER_ELEMENT);d[n]=l;let m=_o(l,r,i.rows,i.cols);f[n]=m,uo(n,m,p,f)}),{name:r,array:s,asFloat:new Float32Array(s),buffer:c,uniforms:d,setters:f}}function yo(e,t,n){return vo(e,t.program,t.uniformBlockSpec,n)}function bo(e,t,n){let r=(t.uniformBlockSpec||t).blockSpecs[n.name];if(r){let t=r.index;return e.bindBufferRange(Pi,t,n.buffer,n.offset||0,n.array.byteLength),!0}return!1}function xo(e,t,n){bo(e,t,n)&&e.bufferData(Pi,n.array,ji)}function So(e,t){let n=e.setters;for(let e in t){let r=n[e];if(r){let n=t[e];r(n)}}}function Co(e,t){for(let n in t){let r=e[n];typeof r==`function`?r(t[n]):Co(e[n],t[n])}}function Y(e,...t){let n=e.uniformSetters||e,r=t.length;for(let e=0;e<r;++e){let r=t[e];if(Array.isArray(r)){let e=r.length;for(let t=0;t<e;++t)Y(n,r[t])}else for(let e in r){let t=n[e];t&&t(r[e])}}}function wo(e,t){let n={},r=e.getProgramParameter(t,Ii);for(let i=0;i<r;++i){let r=e.getActiveAttrib(t,i);if(so(r))continue;let a=e.getAttribLocation(t,r.name),o=J[r.type],s=o.setter(e,a,o);s.location=a,n[r.name]=s}return n}function To(e,t){for(let n in t){let r=e[n];r&&r(t[n])}}function X(e,t,n){n.vertexArrayObject?e.bindVertexArray(n.vertexArrayObject):(To(t.attribSetters||t,n.attribs),n.indices&&e.bindBuffer(Ni,n.indices))}function Eo(e,t){let n={program:t,uniformSetters:fo(e,t),attribSetters:wo(e,t)};return Jt(e)&&(n.uniformBlockSpec=mo(e,t),n.transformFeedbackInfo=po(e,t)),n}var Do=4,Oo=5123;function ko(e,t,n,r,i,a){n=n===void 0?Do:n;let o=t.indices,s=t.elementType,c=r===void 0?t.numElements:r;i=i===void 0?0:i,s||o?a===void 0?e.drawElements(n,c,s===void 0?Oo:t.elementType,i):e.drawElementsInstanced(n,c,s===void 0?Oo:t.elementType,i,a):a===void 0?e.drawArrays(n,i,c):e.drawArraysInstanced(n,i,c,a)}var Ao=36160,jo=36161,Mo=3553,No=5121,Po=6402,Fo=6408,Io=33190,Lo=36012,Ro=35056,zo=36013,Bo=32854,Vo=32855,Ho=36194,Uo=33189,Wo=6401,Go=36168,Ko=34041,qo=36064,Jo=36096,Yo=36128,Xo=33306,Zo=33071,Qo=9729,$o=[{format:Fo,type:No,min:Qo,wrap:Zo},{format:Ko}],Z={};Z[Ko]=Xo,Z[Wo]=Yo,Z[Go]=Yo,Z[Po]=Jo,Z[Uo]=Jo,Z[Io]=Jo,Z[Lo]=Jo,Z[Ro]=Xo,Z[zo]=Xo;function es(e,t){return Z[e]||Z[t]}var Q={};Q[Bo]=!0,Q[Vo]=!0,Q[Ho]=!0,Q[Ko]=!0,Q[Uo]=!0,Q[Wo]=!0,Q[Go]=!0;function ts(e){return Q[e]}function ns(e){return e>=qo&&e<36096}function rs(e,t,n,r){let i=Ao,a=e.createFramebuffer();e.bindFramebuffer(i,a),n||=e.drawingBufferWidth,r||=e.drawingBufferHeight,t||=$o;let o=[],s={framebuffer:a,attachments:[],width:n,height:r};return t.forEach(function(t,a){let c=t.attachment,l=t.samples,u=t.format,d=t.attachmentPoint||es(u,t.internalFormat);if(d||=qo+a,ns(d)&&o.push(d),!c){if(l!==void 0||ts(u))c=e.createRenderbuffer(),e.bindRenderbuffer(jo,c),l>1?e.renderbufferStorageMultisample(jo,l,u,n,r):e.renderbufferStorage(jo,u,n,r);else{let i=Object.assign({},t);i.width=n,i.height=r,i.auto===void 0&&(i.auto=!1,i.min=i.min||i.minMag||Qo,i.mag=i.mag||i.minMag||Qo,i.wrapS=i.wrapS||i.wrap||Zo,i.wrapT=i.wrapT||i.wrap||Zo),c=Di(e,i)}}if(At(e,c))e.framebufferRenderbuffer(i,d,jo,c);else if(jt(e,c))t.layer===void 0?e.framebufferTexture2D(i,d,t.target||Mo,c,t.level||0):e.framebufferTextureLayer(i,d,c,t.level||0,t.layer);else throw Error(`unknown attachment type`);s.attachments.push(c)}),e.drawBuffers&&e.drawBuffers(o),s}function is(e,t,n,r,i){r||=e.drawingBufferWidth,i||=e.drawingBufferHeight,t.width=r,t.height=i,n||=$o,n.forEach(function(n,a){let o=t.attachments[a],s=n.format,c=n.samples;if(c!==void 0||At(e,o))e.bindRenderbuffer(jo,o),c>1?e.renderbufferStorageMultisample(jo,c,s,r,i):e.renderbufferStorage(jo,s,r,i);else if(jt(e,o))Oi(e,o,n,r,i);else throw Error(`unknown attachment type`)})}function as(e,t,n){let r=e.createVertexArray();return e.bindVertexArray(r),t.length||(t=[t]),t.forEach(function(t){X(e,t,n)}),e.bindVertexArray(null),{numElements:n.numElements,elementType:n.elementType,vertexArrayObject:r}}var os={addExtensionsToContext:!0},ss=/^(.*?)_/;function cs(e,t){Yt(e,0);let n=e.getExtension(t);if(n){let r={},i=ss.exec(t)[1],a=`_`+i;for(let t in n){let o=n[t],s=typeof o==`function`,c=s?i:a,l=t;t.endsWith(c)&&(l=t.substring(0,t.length-c.length)),e[l]===void 0?s?e[l]=function(e){return function(){return e.apply(n,arguments)}}(o):(e[l]=o,r[l]=o):!s&&e[l]!==o&&Ot(l,e[l],o,t)}r.constructor={name:n.constructor.name},Yt(r,0)}return n}var ls=[`ANGLE_instanced_arrays`,`EXT_blend_minmax`,`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`EXT_disjoint_timer_query`,`EXT_disjoint_timer_query_webgl2`,`EXT_frag_depth`,`EXT_sRGB`,`EXT_shader_texture_lod`,`EXT_texture_filter_anisotropic`,`OES_element_index_uint`,`OES_standard_derivatives`,`OES_texture_float`,`OES_texture_float_linear`,`OES_texture_half_float`,`OES_texture_half_float_linear`,`OES_vertex_array_object`,`WEBGL_color_buffer_float`,`WEBGL_compressed_texture_atc`,`WEBGL_compressed_texture_etc1`,`WEBGL_compressed_texture_pvrtc`,`WEBGL_compressed_texture_s3tc`,`WEBGL_compressed_texture_s3tc_srgb`,`WEBGL_depth_texture`,`WEBGL_draw_buffers`];function us(e){for(let t=0;t<ls.length;++t)cs(e,ls[t])}function ds(e,t){let n=[`webgl2`,`webgl`,`experimental-webgl`],r=null;for(let i=0;i<n.length;++i)if(r=e.getContext(n[i],t),r){os.addExtensionsToContext&&us(r);break}return r}function fs(e,t){return ds(e,t)}function ps(e,t=`rgb`,n,r){return ms(p(e,i(t)?t:t.type,i(t)?void 0:t.gamma),n,r)}function ms(e,t,n,r=256){let i=A(r).map(t=>e(t/(r-1)));return hc(t,{minMag:t.LINEAR,format:t.RGBA,height:1,wrap:t.CLAMP_TO_EDGE},_s(i),n)}function hs(e,t,n,r){let i=Math.max(e.length,n||0),a=new Float32Array(i);for(let t=0;t<i;t++)a[t]=e[t%e.length];return hc(t,{minMag:t.NEAREST,format:t.RED,internalFormat:t.R32F,height:1},a,r)}function gs(e,t,n,r){let i=_s(e,n);return hc(t,{minMag:t.NEAREST,format:t.RGBA,height:1},i,r)}function _s(e,t){let n=Math.max(e.length,t||0),r=new Uint8Array(n*4);for(let t=0;t<n;t++){let n=$e(e[t%e.length]);for(let e=0;e<4;e++)r[t*4+e]=n[e]*255}return r}function vs(e,t=!1,n=!1){let r=e===`y`?`(uViewportSize.y * getSampleFacetPos().height)`:`uViewportSize.x`;return`
uniform highp usampler2D uGapCuts_${e};
${n?``:`uniform highp int uGapCount_${e};
uniform highp vec4 uGapGeometry_${e};`}

bool gapFits_${e}(vec2 range) {
    return abs(range.y - range.x) * ${r} >
        uGapGeometry_${e}.x * (uGapGeometry_${e}.z - uGapGeometry_${e}.y);
}

int gapRank_${e}(uvec2 value, bool before) {
    int lo = 0;
    int hi = uGapCount_${e};
    int width = textureSize(uGapCuts_${e}, 0).x;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        uvec2 cut = texelFetch(uGapCuts_${e}, ivec2(mid % width, mid / width), 0).rg;
        bool less = cut.x < value.x || (cut.x == value.x && cut.y < value.y);
        if (less || (!before && all(equal(cut, value)))) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

float scaleGaps_${e}(uvec2 value, vec3 domain, vec2 range,
    float paddingInner, float paddingOuter, float align, float band, bool before) {
    vec4 geometry = uGapGeometry_${e};
    float gap = geometry.x / ${r} * sign(range.y - range.x);
    float available = range.y - range.x - gap * (geometry.z - geometry.y);
    float space = max(geometry.w > 0.5 ? 1e-9 : ${t?`0.0`:`1.0`}, domain.z - paddingInner + 2.0 * paddingOuter);
    float step = available / (space > 0.0 ? space : 1.0);
    float start = range.x + (available - step * (domain.z - paddingInner)) * align;
    float inf = 1.0 / uZero;
    float hi = max(float(value.x) * 4096.0 - domain.x, -inf);
    float lo = max(float(value.y) - domain.y, -inf);
    float rank = float(gapRank_${e}(value, before));
    return start + hi * step + lo * step + gap * (rank - geometry.y) + step * (1.0 - paddingInner) * band;
}

float scaleGaps_${e}(uint value, vec3 domain, vec2 range,
    float paddingInner, float paddingOuter, float align, float band, bool before) {
    return scaleGaps_${e}(uvec2(value >> 12u, value & 4095u), domain, range,
        paddingInner, paddingOuter, align, band, before);
}
`+(t?`
float scaleBandGaps_${e}(uint value, vec2 domain, vec2 range,
    float paddingInner, float paddingOuter, float align, float band) {
    bool reverse = range.y < range.x;
    return scaleGaps_${e}(value, vec3(domain.x, 0.0, domain.y - domain.x), range,
        paddingInner, paddingOuter, reverse ? 1.0 - align : align,
        reverse ? 1.0 - band : band, false);
}
`:``)}function ys(e,t){let n=e.getScale(),r=`viewport`in n?n.viewport():null,i=n.type===`band`||n.type===`point`?r?.interval:n.domain(),a=i?Number(i[0]):0,o=i?Number(i[1]):e.getDomainRef().get().length,s=n.gapPositions(),c=`gapDomain`in n?n.gapDomain():r?.gapRanks;return t[0]=n.gapWidth(),t[1]=c?.[0]??ae(s,a),t[2]=c?.[1]??ae(s,o,!0),t[3]=+!!c,s.length}var bs=`attr_`,xs=`uDomain_`,Ss=`range_`,Cs=`accessor_`,ws=`scale_`,Ts=`getScaled_`,Es=`uRangeTexture_`,Ds=`uDomainTexture_`,Os=`uParam_`,ks=`isSelectionMember_`,As=`isSelectionEmpty_`;function js(e){let t=e.match(/^(?:(\w+)-)?(\w+)$/);if(!t)throw Error(`Not a scale type: `+e);return{family:t[1]||`continuous`,transform:t[2]}}function Ms(e){return e.type===`quantize`?e.thresholds():e.domain()}function Ns(e){return e.type===`quantize`?e.range().length:e.type===`threshold`?e.domain().length+1:e.domain().length}function Ps(e,t){return`${Cs}${e}_${t}`}function Fs(e,t,n){let a;if(u(e))a=Us(y(e)(n));else if(i(n)){if(E(e))a=Ks(n);else throw Error(`String values are not supported on the "${e}" channel: ${n}`)}else if(r(n))a=Us(+!!n);else if(n===null){if(E(e))a=Us([0,0,0,0]);else throw Error(`null value is not supported on the "${e}" chanel.`)}else a=Us(n);let o=Ps(e,t);return{channel:e,accessorGlsl:`
${a.type} ${o}() {
    // Constant value
    return ${a};
}`,accessorFunctionName:o}}function Is(e,t){let n=`float`,r=e=>e;E(e)?(n=`vec4`,r=e=>e===null?[0,0,0,0]:$e(e)):u(e)&&(r=y(e));let i=`u${nc(e)}_${t}`,a=`    // Dynamic value\n    uniform ${n} ${i};`,o=Ps(e,t);return{channel:e,uniformName:i,uniformGlsl:a,accessorGlsl:`
${n} ${o}() {
    // Dynamic value
    return ${i};
}`,accessorFunctionName:o,adjuster:r}}function Ls(e,t,n,r=[e]){let{attributeType:i}=$(t,e),a=tc(r),o=`in highp ${i} ${a};`,s=Ps(e,n);return{channel:e,attributeName:a,attributeGlsl:o,accessorGlsl:`
${i} ${s}() {
    return ${a};
}`,accessorFunctionName:s}}function Rs(e,t,n){let{attributeType:r}=$(t,e),i=`uDatum_${e}_${n}`,a=`    uniform highp ${r} ${i};`,o=Ps(e,n);return{channel:e,uniformName:i,uniformGlsl:a,accessorGlsl:`
${r} ${o}() {
    return ${i};
}`,accessorFunctionName:o}}function zs(e,t,n,r=!1){t??=Ce();let i=ee(e),o=xs+i,s=Ss+i,c=`uPadding_`+i,l=t.type===`band`||t.type===`index`,d=()=>l?[c+`.x`,c+`.y`]:t.type===`point`?[1,t.padding()]:[t.paddingInner(),t.paddingOuter()],{hp:f,attributeType:p,packedColor:m}=$(t,e);if(m)return{glsl:`
vec4 ${ws}${e}(uint value) {
    uvec4 bytes = (uvec4(value) >> uvec4(0u, 8u, 16u, 24u)) & 255u;
    return vec4(bytes) / 255.0;
}`};let h=t.domain?w(t.type)?Ms(t).length:t.domain().length:void 0,g=rc(t,e),_=b(t.type)&&h>2,v=_&&!E(e)&&g?.length===h,y=v?`segmentRange`:s,te=w(t.type)||_,x=b(t.type)||w(t.type)||[`band`,`point`].includes(t.type),S=r&&x&&!te,ne=S&&e===i,re=f||E(e)?`highp`:`mediump`,ie,T=[];T.push(``),T.push(`/`.repeat(70)),T.push(`// Channel: ${e}`),T.push(``),ne&&T.push(`layout(std140) uniform SharedScale_${i} {
    ${re} vec4 ${o};
    highp vec4 uGapGeometry_${i};
    highp int uGapCount_${i};
};`);let{transform:ae}=js(t.type),D=(e,...t)=>Js.apply(null,[e,`value`,...t]),O;switch(ae){case`linear`:O=D(`scaleLinear`,`domain`,y);break;case`log`:O=D(`scaleLog`,`domain`,y,t.base());break;case`symlog`:O=D(`scaleSymlog`,`domain`,y,t.constant());break;case`pow`:case`sqrt`:O=D(`scalePow`,`domain`,y,t.exponent());break;case`index`:case`locus`:{let r=se(t.props),a=je(n),o=Ps(a,0);r&&e===i&&T.push(vs(i,!1,S)),r&&a&&T.push(`${p} ${o}();`),O=D(r?`scaleGaps_`+i:`scaleBandHp`,`domain`,s,...d(),t.align(),Hs(n.band??(r&&a?0:.5)),...r?[a?p===`uvec2`?`(value.x > ${o}().x || (value.x == ${o}().x && value.y > ${o}().y))`:`value > ${o}()`:!1]:[]);break}case`point`:case`band`:{let r=se(t.props);r&&e===i&&T.push(vs(i,!0,S)),O=D(r?`scaleBandGaps_`+i:`scaleBand`,`domain`,s,...d(),t.align(),Hs(n.band??.5));break}case`ordinal`:case`null`:case`identity`:O=D(`scaleIdentity`);break;case`threshold`:case`quantize`:break;default:throw Error(`Unsupported scale type: ${t.type}! ${e}: ${JSON.stringify(n)}`)}let ce;if(v&&e==i)ce=`    uniform highp float ${s}[${h}];`;else if(g&&e==i&&t.type!==`ordinal`){let n=t.props.range??[],r=oe(e)?[`band`,`point`,`index`].includes(t.type):fe(e)&&t.type===`band`;if(!E(e)&&(r||he(n)||n.some(he))){if(g.length<1||g.length>4)throw Error(`A dynamic range must have 1-4 elements, not ${g.length}! Range: ${JSON.stringify(g)}`);ce=`    uniform ${Ws(g.length)} ${s};`}else if(g.length&&g.every(a)){let e=qs(g);T.push(`const ${e.type} ${s} = ${e};`)}}let le=Gs(e),k;if(E(e)){let n=Es+i;if(e==i&&T.push(`uniform sampler2D ${n};`),b(t.type))k=`getInterpolatedColor(${n}, transformed)`;else if(C(t.type)||w(t.type))k=`getDiscreteColor(${n}, int(transformed))`;else throw Error(`Problem with color scale!`)}else if(t.type===`ordinal`||w(t.type)){let t=Es+i;e==i&&T.push(`uniform sampler2D ${t};`),k=`getDiscreteColor(${t}, int(transformed)).r`}let A=[];if(C(t.type)){let t=Ds+i;e===i&&T.push(`uniform highp usampler2D ${t};`),A.push(`uint slotId = getCategorySlot(${t}, value);`);let n=E(e)?`vec4(0.0)`:u(e)?`0.0`:`uintBitsToFloat(0x7fc00000u)`;A.push(`if (slotId == 0u) return ${n};`),A.push(`value = slotId - 1u;`)}if(A.push(`int slot = 0;`),te){let e=o,t=v?`(${e}[0] <= ${e}[${e}.length() - 1] ? value >= ${e}[slot + 1] : value < ${e}[slot + 1])`:`value >= ${e}[slot + 1]`;A.push(_?`while (slot < ${e}.length() - 2 && ${t}) { slot++; }`:`while (slot < ${e}.length() && value >= ${e}[slot]) { slot++; }`)}if(O){let e=o;x&&(S?A.push(`${f?`vec3`:`vec2`} domain = ${e}.${f?`xyz`:`xy`};`):f?A.push(`vec3 domain = ${e};`):A.push(`vec2 domain = vec2(${e}[slot], ${e}[slot + 1]);`)),v&&A.push(`vec2 segmentRange = vec2(${s}[slot], ${s}[slot + 1]);`),A.push(`float transformed = ${O};`),_&&!v&&A.push(`transformed = (float(slot) + transformed) / (float(${e}.length() - 1));`)}else A.push(`float transformed = float(slot);`);`clamp`in t&&t.clamp()&&A.push(`transformed = clampToRange(transformed, ${v?`segmentRange`:qs(g)});`),e===`opacity`&&b(t.type)&&t.props?.round&&A.push(`transformed = floor(transformed + 0.5);`),A.push(`return ${k??`transformed`};`),T.push(`
${le} ${ws}${e}(${p} value) {
${A.map(e=>`    ${e}\n`).join(``)}
}`);let ue=T.join(`
`);if(x&&e==i&&!ne){let e=b(t.type)||w(t.type)?h:2;ie=f?`    highp vec3 ${o};`:`    ${re} float ${o}[${e}];`}return{glsl:ue,sharedBlock:ne,domainUniformName:o,domainUniform:ie,rangeUniformName:s,rangeUniform:ce,paddingUniformName:c,paddingUniform:l&&e===i?`    uniform vec2 ${c};`:void 0}}function Bs(e,t,n){let r=Gs(e),i=[],a=[];for(let r=0;r<t.length;r++){let{accessor:o,predicate:s}=t[r],c=Ps(e,r),{selection:l}=s;i.push(l?Vs(l,n):null),a.push(o.scaleChannel?`return ${ws}${e}(${c}());`:`return ${c}();`)}return`${r} ${Ts}${e}() {
${ic(i,a)}
}

#define ${e}_DEFINED`}function Vs(e,t,n){if(`all`in e)return`(${e.all.map(e=>Vs(e,t,n)).join(` && `)})`;if(`any`in e)return`(${e.any.map(e=>Vs(e,t,n)).join(` || `)})`;if(`not`in e)return`(!${Vs(e.not,t,n)})`;if(`selectionActive`in e){let{param:t}=e.selectionActive;return n?.(t)??`(!isSelectionEmpty_${t}())`}return t?.(e)??`isSelectionMember_${e.param}() || (${e.empty} && isSelectionEmpty_${e.param}())`}function Hs(e){if(!a(e))throw Error(`Not a number: ${e}`);if(e==1/0)return`3.402823466e+38`;if(e==-1/0)return`-3.402823466e+38`;{let t=`${e}`;return/^(-)?\d+$/.test(t)&&(t+=`.0`),t}}function Us(e){typeof e==`number`&&(e=[e]);let t=e.length;if(t<1||t>4)throw Error(`Invalid number of components: `+t);let n=Ws(t),r=`${n}(${e.map(Hs).join(`, `)})`;return Object.assign(r,{type:n,numComponents:t})}function Ws(e){switch(e){case 1:return`float`;case 2:return`vec2`;case 3:return`vec3`;case 4:return`vec4`;default:throw Error(`Invalid number of components: `+e)}}function Gs(e){return E(e)?`vec4`:e==`uniqueId`?`uint`:`float`}function Ks(e){return Us($e(e))}function qs(e){return Us([e[0],De(e)])}function Js(e,...t){let n=[];for(let e of t)a(e)?n.push(Hs(e)):o(e)?n.push(Us(e)):n.push(e);return`${e}(${n.join(`, `)})`}function $(e,t,n=!1){let r=e?.type===`null`&&E(t),i=e&&C(e.type),a=e&&Te(e.type),o=a&&we(e.domain()),s=o?{attributeType:`uvec2`,arrayConstructor:Uint32Array}:a||i||n||r||t==`uniqueId`?{attributeType:`uint`,arrayConstructor:Uint32Array}:{attributeType:`float`,arrayConstructor:Float32Array};return Object.assign(s,{numComponents:+(s.attributeType.match(/^(?:u)?vec([234])$/)?.[1]??1),discrete:i,hp:a,largeHp:o,packedColor:r})}var Ys=4096;function Xs(e,t=[]){let n=e%Ys;return t[0]=(e-n)/Ys,t[1]=n,t}function Zs(e){let t=e%Ys;return[e-t,t]}function Qs(e){return[...Zs(e[0]),e[1]-e[0]]}function $s(e,t=e.scale){let n=`viewport`in t?t.viewport():null,r=C(t.type)?n?.interval??[0,e.domain.length]:w(t.type)?Ms(t):t.domain();return Te(t.type)?Qs(r):r}function ec(e){let t=new ge([],JSON.stringify);for(let[n,r]of Object.entries(e)){let e=r.channelDef;if(me(e)){let i=[e.field,r.scale?(b(r.scale.type)||w(r.scale.type))??!1:!1];t.set(i,[...t.get(i)??[],n])}}return t}function tc(e){return bs+Fe(e).toSorted().join(`_`)}function nc(e){return e[0].toUpperCase()+e.slice(1)}var rc=(e,t)=>v(e.type)||b(e.type)&&E(t)?[0,1]:e.range?e.range():void 0;function ic(e,t){if(e.length!=t.length)throw Error(`Unequal array lengths`);let n=e.length;if(n==0)return``;if(n==1&&e[0]==null)return t[0];let r=[];for(let i=0;i<n;i++){let a=e[i],o=i==0?`if (${a})`:a==null&&i==n-1?`else`:`else if (${a})`;r.push(`    ${o} {
        ${t[i]}
    }`)}return r.join(`
`)}var ac=4294967295,oc=4294967295;function sc(e){let t=e>>>0;return t^=t>>>16,t=Math.imul(t,2146121005),t^=t>>>15,t=Math.imul(t,2221713035),t^=t>>>16,t>>>0}function cc(e,t={}){let n=Array.from(e,e=>uc(e,`key`)),r=n.length,i=t.maxLoadFactor??.6;if(!(i>0&&i<1))throw Error(`maxLoadFactor must be between 0 and 1.`);let a=t.capacity??dc(Math.ceil(r/i));if(!Number.isSafeInteger(a)||a<1)throw Error(`capacity must be a positive power of two.`);if(a&a-1)throw Error(`capacity must be a power of two.`);let o=new Uint32Array(a);o.fill(ac);let s=a-1;for(let e of n){if(e===4294967295)throw Error(`Hash table keys must not equal the empty sentinel (0xffffffff).`);let t=sc(e)&s,n=!1;for(let r=0;r<a;r+=1){let r=o[t];if(r===4294967295||r===e){o[t]=e,n=!0;break}t=t+1&s}if(!n)throw Error(`Hash table insertion failed. Increase capacity or lower load factor.`)}return{table:o,capacity:a,size:r}}function lc(e,t){if(!Number.isSafeInteger(e)||e<1)throw Error(`capacity must be a positive integer.`);if(e&e-1)throw Error(`capacity must be a power of two.`);if(!Number.isSafeInteger(t)||t<1)throw Error(`maxTextureSize must be a positive integer.`);if(e>t*t)throw Error(`Selection hash table exceeds maximum texture capacity.`);let n=1<<Math.floor(Math.log2(t)),r=Math.min(e,n),i=e/r;if(i>t)throw Error(`Selection hash table dimensions exceed maximum texture size.`);return{width:r,height:i}}function uc(e,t){if(!Number.isSafeInteger(e)||e<0||e>oc)throw Error(t+` must be a non-negative u32.`);return e>>>0}function dc(e){let t=Math.max(1,e);return--t,t|=t>>>1,t|=t>>>2,t|=t>>>4,t|=t>>>8,t|=t>>>16,t+1}var fc=class{#e=!1;#t=()=>{};_ownedTextures=new Set;constructor(e,t,n={},r){let i=t??(()=>({width:void 0,height:void 0}));this._canvasSizeHelper=void 0,this._appliedCanvasSize=void 0,this._onCanvasResize=r??(()=>{}),this._shaderCache=new Map,this.rangeTextures=new WeakMap,this.selectionTextures=new WeakMap;let a=document.createElement(`canvas`),o=fs(a,{antialias:!0,depth:!1,premultipliedAlpha:!0,...n});if(!o)throw Error(`Unable to initialize WebGL. Your browser or machine may not support it.`);if(!Jt(o))throw Error(`Your web browser does not support WebGL 2.0. Chrome, Firefox, and Safari Tech Preview should work.`);us(o);let s=o.getExtension(`WEBGL_provoking_vertex`);s&&s.provokingVertexWEBGL(s.FIRST_VERTEX_CONVENTION_WEBGL),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),this.canvas=a,this.gl=o,this._pickingAttachmentOptions=[{format:o.RGBA,type:o.UNSIGNED_BYTE,minMag:o.LINEAR,wrap:o.CLAMP_TO_EDGE}],this._pickingBufferInfo=rs(o,this._pickingAttachmentOptions),o.bindFramebuffer(o.FRAMEBUFFER,null),e.appendChild(a);try{this._canvasSizeHelper=new Ge(e,a,i,()=>{this.adjustGl()&&this._onCanvasResize()}),this.adjustGl()}catch(e){throw this._canvasSizeHelper?.finalize(),a.remove(),e}}invalidateSize(){return this._canvasSizeHelper.invalidate(),this.adjustGl()}compileShader(e,t){o(t)&&(t=t.join(`

`));let n=this.gl,r=t.replaceAll(/ {2,}|^\s*\/\/.*$/gm,``),i=this._shaderCache.get(r);if(!i){let a=[`#version 300 es`,`precision mediump float;`,t].join(`

`);i=n.createShader(e),n.shaderSource(i,a),n.compileShader(i),this._shaderCache.set(r,i)}return i}adjustGl(){let e=this.getLogicalCanvasSize(),t=this.getPhysicalCanvasSize(e);return this._appliedCanvasSize&&this._appliedCanvasSize.logicalWidth==e.width&&this._appliedCanvasSize.logicalHeight==e.height&&this._appliedCanvasSize.physicalWidth==t.width&&this._appliedCanvasSize.physicalHeight==t.height?!1:(this.canvas.style.width=`${e.width}px`,this.canvas.style.height=`${e.height}px`,this.canvas.width=t.width,this.canvas.height=t.height,is(this.gl,this._pickingBufferInfo,this._pickingAttachmentOptions),this._appliedCanvasSize={logicalWidth:e.width,logicalHeight:e.height,physicalWidth:t.width,physicalHeight:t.height},!0)}finalize(){if(!this.#e){this.#e=!0,this.#t();for(let e of this._ownedTextures)this.gl.deleteTexture(e);this._ownedTextures.clear();for(let e of this._shaderCache.values())this.gl.deleteShader(e);this._shaderCache.clear();for(let e of this._pickingBufferInfo.attachments)this.gl.deleteTexture(e);this.gl.deleteFramebuffer(this._pickingBufferInfo.framebuffer),this._canvasSizeHelper.finalize(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.canvas.remove()}}setResourceFinalizer(e){this.#t=e}getPhysicalCanvasSize(e){return this._canvasSizeHelper.getPhysicalCanvasSize(e)}getDevicePixelRatio(e){return this._canvasSizeHelper.getDevicePixelRatio(e)}getLogicalCanvasSize(){return this._canvasSizeHelper.getLogicalCanvasSize()}createRangeTexture(e,t=!1){let n=e.getScale();if(n.type===`null`)return;let r=this.rangeTextures.get(n);if(!t&&r)return;let i=e.channel;if(E(i)){let e=n.props,t=e.scheme,i=n.range(),a;if(`interpolator`in n){let e=t&&typeof t==`object`&&`count`in t?t.count:void 0;a=ms(n.interpolator(),this.gl,r,e)}else a=b(n.type)&&i.length>1?ps(i,e.interpolate,this.gl,r):gs(i,this.gl,w(n.type)?Ns(n):i.length,r);this.rangeTextures.set(n,a),this._ownedTextures.add(a)}else if(n.type===`ordinal`||w(n.type)){let e=u(i)?y(i):e=>e,t=n.range(),a=hs(t.map(e),this.gl,w(n.type)?Ns(n):t.length,r);this.rangeTextures.set(n,a),this._ownedTextures.add(a)}}createSelectionTexture(e,t=!0){if(!_(e))throw Error(`Not a multi-point selection, cannot create texture`);let n=this.createIntegerSetTexture(e.data.keys(),t?this.selectionTextures.get(e):void 0);this.selectionTextures.set(e,n),this._ownedTextures.add(n)}createIntegerSetTexture(e,t){let{table:n,capacity:r}=cc(e),{width:i,height:a}=lc(r,this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE)),o=this.gl,s=hc(this.gl,{auto:!1,level:0,min:o.NEAREST,mag:o.NEAREST,format:o.RED_INTEGER,internalFormat:o.R32UI,width:i,height:a},n,t);return o.bindTexture(o.TEXTURE_2D,s),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_BASE_LEVEL,0),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAX_LEVEL,0),o.bindTexture(o.TEXTURE_2D,null),s}};function pc(e,t=``,n=0){let r=[...t.matchAll(/ERROR:\s*\d+:(\d+)/gi)],i=new Map(r.map((e,n)=>{let i=parseInt(e[1]),a=r[n+1],o=a?a.index:t.length,s=t.substring(e.index,o);return[i-1,s]}));return e.split(`
`).map((e,t)=>{let r=i.get(t);return`${t+1+n}: ${e}${r?`\n\n^^^ ${r}`:``}`}).join(`
`)}function mc(e,t,n){let r=e.createProgram();e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r);function i(){if(e.isContextLost())return{message:`WebGL context lost during shader initialization.`,detail:void 0};let i,a;if(!e.getProgramParameter(r,e.LINK_STATUS)){i=e.getProgramInfoLog(r)||`Shader program linking failed.`;for(let r of[t,n])e.getShaderParameter(r,e.COMPILE_STATUS)||(i=e.getShaderInfoLog(r)||`Shader compilation failed.`,a=pc(e.getShaderSource(r)??``,i,0)+`\nError compiling: ${i}`,e.deleteShader(r));e.deleteProgram(r)}if(i)return{message:i,detail:a}}return{program:r,getProgramErrors:i}}function hc(e,t,n,r){return r?Ti(e,r,n,t):r=Di(e,{...t,src:n}),r}function gc(e,t,n,r){let{height:i,framebuffer:a}=t,o=new Uint8Array(4);return e.bindFramebuffer(e.FRAMEBUFFER,a),e.readPixels(Math.floor(n),i-Math.floor(r)-1,1,1,e.RGBA,e.UNSIGNED_BYTE,o),e.bindFramebuffer(e.FRAMEBUFFER,null),o}var _c=class extends Ne{#e=[0,0,0,0];#t;#n;#r=[];#i;#a;#o;#s=new Set;#c=new Set;#l;#u=void 0;#d=1;#f={width:0,height:0};#p;constructor(e,t){super(e),this.#a=t.webGLHelper,this.#o=t.markAdapter,this.#i=t.framebufferInfo,this.#d=t.devicePixelRatio,this.#f=t.canvasSize,this.#l=t.markPredicate??(()=>!0),this.#p=t.pixelOffset,this.setClearColor(t.clearColor)}setClearColor(e){e!==this.#t&&(this.#t=e,this.#e=e==null?[0,0,0,0]:$e(e))}getDevicePixelRatio(){return this.#d}pushView(e,t){this.#c.add(e),this.#u=t}renderMark(e,t){if(!this.#l(e)||this.globalOptions.picking&&!e.isPickingParticipant())return;let n=ze(t);this.#r.push({mark:e,options:t,coords:this.#u,placement:t.placement,clip:Be(n,e.properties.clip,this.#u),cullClip:n})}render(){for(let e of this.#s)if(e.ownerDisposed)return;if(this.finish(),this.#o.synchronize(this.#s),this.#n.length==0)return;let e=this.#a.gl,t=this.#i;t?(e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.viewport(0,0,t.width,t.height)):e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST),e.clearColor(...this.#e),e.clear(e.COLOR_BUFFER_BIT);for(let e of this.#c)e.onBeforeRender();this.#o.beginDrawPass();for(let e of this.#n)e();this.#i&&e.bindFramebuffer(e.FRAMEBUFFER,null)}finish(){if(this.#n&&this.#o.hasStructuralChanges(this.#s)&&(this.#n=void 0,this.#s.clear()),!this.#n){let e=this.#r.map(e=>e.mark);this.#o.prepareMarks(e),this.#o.synchronize(e.map(e=>this.#o.getMarkEntry(e)).filter(e=>e)),this.#m()}}#m(){this.#n=[];let e=!0,t=!0,n=!1,r=t=>()=>{e&&t()},i=n=>()=>{e&&t&&n()},a=be(this.#r.reverse(),e=>e.mark);for(let[o,s]of[...a.entries()].reverse()){let a=this.#o.getMarkEntry(o);if(!a||!this.#o.isEntryActive(a))continue;this.#s.add(a);let c=a.graphics,l=o.getOrder?.(),u=s.map(e=>({...e,callback:c.render(l?{...e.options,orderPass:`all`}:e.options),orderCallbacks:l&&!this.globalOptions.picking?l.passes.map((t,n)=>c.render({...e.options,orderPass:t,secondOrderPass:n===1})):void 0})).filter(e=>e.callback);if(u.length==0)continue;let d=u[0].placement,f=d?{...this.globalOptions,placement:d}:this.globalOptions,p=c.prepareRender(f).map(e=>r(e));this.#n.push(()=>{e=this.#o.isEntryDrawable(a)&&(this.globalOptions.applyViewOpacity===!1||o.unitView.getEffectiveOpacity()>0),t=!0,n=!!l&&!this.globalOptions.picking&&l.isActive()}),this.#n.push(...p);let m,h,g;for(let e of u){let a=e.coords;(!a.equals(m)||!Re(e.clip,h)||!Re(e.cullClip,g))&&this.#n.push(r(()=>{t=c.setViewport(this.#f,this.#d,a,e.clip,e.cullClip,this.#p,this.#i)}));let{callback:o,orderCallbacks:s}=e,l=s?()=>{if(n)for(let e of s)e();else o()}:o;this.#n.push(i(l)),m=e.coords,h=e.clip,g=e.cullClip}}}},vc=class extends Ne{constructor(...e){super({}),this.contexts=e}beginSampleFacetBatch(){for(let e of this.contexts)e.beginSampleFacetBatch()}endSampleFacetBatch(){for(let e of this.contexts)e.endSampleFacetBatch()}pushView(e,t){for(let n of this.contexts)n.pushView(e,t)}popView(e){for(let t of this.contexts)t.popView(e)}renderMark(e,t){for(let n of this.contexts)n.renderMark(e,t)}},yc=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;constructor({viewRoot:e,glHelper:t,markAdapter:n,getBackground:r,broadcast:i,onLayoutComputed:a}){this.#e=e,this.#t=t,this.#n=n,this.#r=r,this.#i=i,this.#a=a,this.#o=void 0,this.#s=void 0,this.#c=!1}computeLayout(){if(!this.#e)return;this.#i(`layout`);let e=Ue(this.#e,this.#t,{renderingOptions:{},profile:!0,onInvalidSize:({width:e,height:t})=>console.log(`NaN in canvas size: ${e}x${t}. Skipping computeLayout().`)});e&&(this.#l(e),this.#a(e.layoutResult),this.#i(`layoutComputed`))}#l({layoutResult:e,canvasSize:t,devicePixelRatio:n}){let r={webGLHelper:this.#t,markAdapter:this.#n,canvasSize:t,devicePixelRatio:n},i=new _c({picking:!1},{...r,clearColor:this.#r()}),a=new _c({picking:!0},{...r,framebufferInfo:this.#t._pickingBufferInfo});He(`layoutReplay`,()=>e.collectRenderCommands(new vc(i,a))),i.finish(),a.finish(),this.#o=i,this.#s=a}renderAll(){this.#o?.setClearColor(this.#r());let e=Ve();e?.beginFrame(`webgl`),He(`render`,()=>this.#o?.render()),this.#c=!0,e?.endFrame()}renderPickingFramebuffer(){if(!this.#c)return;let e=Ve();e?.beginFrame(`webgl`,`picking`),He(`picking`,()=>this.#s.render()),this.#c=!1,e?.endFrame()}};function bc(e,t,n={}){let r=n.x??0,i=n.y??0,a=n.width??t.width,o=n.height??t.height;Tc(t,r,i,a,o);let s=new Uint8Array(a*o*4);e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer);try{e.readPixels(r,t.height-i-o,a,o,e.RGBA,e.UNSIGNED_BYTE,s)}finally{e.bindFramebuffer(e.FRAMEBUFFER,null)}return{pixels:wc(s,a,o,n.unpremultiplyAlpha??!1),width:a,height:o}}function xc(e,t,n=`image/png`,r={}){return Cc(e,t,r).toDataURL(n)}function Sc(e,t,n=`image/png`,r={}){let i=Cc(e,t,r);return new Promise((e,t)=>{i.toBlob(r=>{r?e(r):t(Error(`Could not encode framebuffer as ${n}.`))},n)})}function Cc(e,t,n){let{pixels:r,width:i,height:a}=bc(e,t,n),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`),c=s.createImageData(i,a);return c.data.set(r),s.putImageData(c,0,0),o}function wc(e,t,n,r){let i=new Uint8ClampedArray(e.length),a=t*4;for(let t=0;t<n;t++){let r=(n-t-1)*a,o=t*a;i.set(e.subarray(r,r+a),o)}if(r)for(let e=0;e<i.length;e+=4){let t=i[e+3];if(t==0)i[e]=0,i[e+1]=0,i[e+2]=0;else if(t<255){let n=255/t;i[e]=Math.round(i[e]*n),i[e+1]=Math.round(i[e+1]*n),i[e+2]=Math.round(i[e+2]*n)}}return i}function Tc(e,t,n,r,i){if(![t,n,r,i].every(Number.isInteger))throw RangeError(`Framebuffer readback bounds must be integers.`);if(t<0||n<0||r<=0||i<=0||t+r>e.width||n+i>e.height)throw RangeError(`Framebuffer readback bounds are out of range.`)}function Ec({glHelper:e,markAdapter:t,viewRoot:n,logicalWidth:r,logicalHeight:i,devicePixelRatio:a,clearColor:o=`white`}){let{gl:s,framebufferInfo:c}=Oc({glHelper:e,markAdapter:t,viewRoot:n,logicalWidth:r,logicalHeight:i,pixelRatio:a,clearColor:o});try{return xc(s,c,`image/png`,{unpremultiplyAlpha:!0})}finally{kc(s,c)}}async function Dc({glHelper:e,markAdapter:t,viewRoot:n,logicalWidth:r,logicalHeight:i,pixelRatio:a,clearColor:o=`white`,mimeType:s=`image/png`}){if(s!=`image/png`)throw Error(`Unsupported raster export MIME type: ${s}`);let{gl:c,framebufferInfo:l}=Oc({glHelper:e,markAdapter:t,viewRoot:n,logicalWidth:r,logicalHeight:i,pixelRatio:a,clearColor:o});try{return await Sc(c,l,s,{unpremultiplyAlpha:!0})}finally{kc(c,l)}}function Oc({glHelper:e,markAdapter:t,viewRoot:n,logicalWidth:r,logicalHeight:i,pixelRatio:a,clearColor:o}){r??=e.getLogicalCanvasSize().width,i??=e.getLogicalCanvasSize().height,a??=window.devicePixelRatio??1;let s=e.gl,c=Math.floor(r*a),l=Math.floor(i*a),u=rs(s,[{format:s.RGBA,type:s.UNSIGNED_BYTE,minMag:s.LINEAR,wrap:s.CLAMP_TO_EDGE}],c,l),d;try{d=rs(s,[{format:s.RGBA8,samples:Math.min(4,s.getParameter(s.MAX_SAMPLES))}],c,l);let f=new _c({picking:!1},{webGLHelper:e,markAdapter:t,canvasSize:{width:r,height:i},devicePixelRatio:a,clearColor:o,framebufferInfo:d});return Ee(n,Oe.create(0,0,r,i),{devicePixelRatio:a}).collectRenderCommands(f),f.finish(),f.render(),s.disable(s.SCISSOR_TEST),s.bindFramebuffer(s.READ_FRAMEBUFFER,d.framebuffer),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,u.framebuffer),s.blitFramebuffer(0,0,c,l,0,0,c,l,s.COLOR_BUFFER_BIT,s.NEAREST),{gl:s,framebufferInfo:u}}catch(e){throw kc(s,u),e}finally{d&&(s.deleteRenderbuffer(d.attachments[0]),s.deleteFramebuffer(d.framebuffer))}}function kc(e,t){e.deleteTexture(t.attachments[0]),e.deleteFramebuffer(t.framebuffer)}var Ac=`flat out lowp vec4 vFillColor;
flat out lowp vec4 vStrokeColor;
flat out float vHalfStrokeWidth;
flat out float vArrowHalfLengthInPixels;
flat out float vHeadHalfWidth;
flat out float vStemHalfWidth;
flat out float vHeadStrokeWidth;
flat out float vRHeadSlope;
flat out float vRHeadNotchSlope;
flat out float vRStartNotchSlope;
flat out float vHeadRepeatFootprintLength;
flat out float vHeadSpacing;
flat out float vDirection;

out vec2 vPosInPixels;

/** Position along the arrow centerline. */
in float pos;

/** Which side of the extruded strip: -0.5 or 0.5. */
in float side;

float resolveStemHalfWidth(float arrowSize) {
    if (uStem) {
        return arrowSize * 0.5;
    } else {
        // The negative sign hides stem geometry; the magnitude remains
        // available for open-head thickness.
        return -arrowSize * 0.5;
    }
}

float resolveHeadHalfWidth(float arrowSize) {
    float headWidth = uHeadWidth * arrowSize;
    return max(headWidth, 0.0) * 0.5;
}

// Nominal width along the arrow axis needed by one repeated head.
float headRepeatFootprintLength(
    float halfWidth,
    float rHeadSlope,
    float headStrokeWidth
) {
    float headAxisLength = halfWidth * rHeadSlope;
    float headStrokeLength = headStrokeWidth / length(vec2(rHeadSlope, 1.0));
    return headAxisLength + headStrokeLength;
}

// Distance from the head tip to its centerline notch/join point.
float headNotchOffset(
    float headHalfWidth,
    float rHeadSlope,
    float rHeadNotchSlope,
    float headStrokeWidth
) {
    if (headHalfWidth <= 0.0) {
        return 0.0;
    }

    float headAxisLength = headHalfWidth * rHeadSlope;
    vec2 topOuter = vec2(headAxisLength, headHalfWidth);
    vec2 normalOffset = headStrokeWidth
        * normalize(vec2(headHalfWidth, -headAxisLength));
    vec2 topInner = topOuter + normalOffset;
    return topInner.x - topInner.y * rHeadNotchSlope;
}

// Distance from the arrow tip to where the stem outer edge meets a filled
// triangle head's notch edge. This is the effective occupied head length for
// deciding when a short inside arrow needs to blunt its head angle.
float triangleHeadStemJoinLength(
    float stemHalfWidth,
    float headHalfWidth,
    float rHeadSlope,
    float rHeadNotchSlope
) {
    float clampedRHeadNotchSlope = min(rHeadNotchSlope, rHeadSlope);
    return headHalfWidth * rHeadSlope
        - (headHalfWidth - stemHalfWidth) * clampedRHeadNotchSlope;
}

// Blunt non-repeated heads toward 90 degrees to preserve visible stem length.
float effectiveHeadSlope(
    float halfLength,
    float headHalfWidth,
    float stemHalfWidth,
    float configuredRHeadSlope,
    float configuredRHeadNotchSlope,
    bool headRepeat,
    bool bidirectional
) {
    if (
        headRepeat ||
        stemHalfWidth < 0.0
    ) {
        return configuredRHeadSlope;
    }

    if (uHeadPlacement == HEAD_PLACEMENT_OUTSIDE) {
        if (bidirectional || !uStartNotch || stemHalfWidth <= 0.0) {
            return configuredRHeadSlope;
        }

        // Outside heads start at the encoded endpoint. The preserved length is
        // therefore the encoded arrow length minus the start notch depth.
        float maxStartNotchLength = max(
            halfLength * 2.0 - uMinStemLength,
            0.0
        );
        return min(
            configuredRHeadSlope,
            maxStartNotchLength / stemHalfWidth
        );
    }

    if (uHeadShape != HEAD_SHAPE_TRIANGLE) {
        return configuredRHeadSlope;
    }

    float availableJoinLength = max(
        halfLength * 2.0 - uMinStemLength,
        0.0
    );
    float maxJoinLength = bidirectional
        ? availableJoinLength * 0.5
        : availableJoinLength;
    float configuredJoinLength = triangleHeadStemJoinLength(
        stemHalfWidth,
        headHalfWidth,
        configuredRHeadSlope,
        configuredRHeadNotchSlope
    );

    if (configuredJoinLength <= maxJoinLength) {
        return configuredRHeadSlope;
    }

    float boundaryJoinLength = stemHalfWidth * configuredRHeadNotchSlope;
    if (maxJoinLength < boundaryJoinLength) {
        return stemHalfWidth > 0.0
            ? clamp(maxJoinLength / stemHalfWidth, 0.0, configuredRHeadSlope)
            : 0.0;
    } else {
        return clamp(
            (
                maxJoinLength +
                (headHalfWidth - stemHalfWidth) * configuredRHeadNotchSlope
            ) / headHalfWidth,
            0.0,
            configuredRHeadSlope
        );
    }
}

// Outside placement extends the vertex quad so the head can protrude past the
// encoded interval while its notch/join point stays on the endpoint.
float getOutsideHeadOffset(
    float headHalfWidth,
    float rHeadSlope,
    float rHeadNotchSlope,
    float headStrokeWidth
) {
    if (uHeadPlacement != HEAD_PLACEMENT_OUTSIDE) {
        return 0.0;
    }

    return headNotchOffset(
        headHalfWidth,
        rHeadSlope,
        rHeadNotchSlope,
        headStrokeWidth
    );
}

vec2 getOutsideHeadExpansion(float outsideHeadOffset, float direction) {
    // Expansion is stored as negative/positive arrow-axis growth. In the
    // canonical reverse direction, the head is on the negative side.
    if (direction == DIRECTION_REVERSE) {
        return vec2(outsideHeadOffset, 0.0);
    } else if (direction == DIRECTION_FORWARD) {
        return vec2(0.0, outsideHeadOffset);
    } else {
        return vec2(outsideHeadOffset);
    }
}

void main(void) {
#pragma orderGuard

    vec2 a = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x(), getScaled_y())),
        vec2(getScaled_xOffset(), getScaled_yOffset())
    ));
    vec2 b = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x2(), getScaled_y2())),
        vec2(getScaled_x2Offset(), getScaled_y2Offset())
    ));

    float direction = getScaled_direction();
    bool bidirectional = direction == DIRECTION_BOTH;

    vec2 segmentInPixels = (b - a) * uViewportSize;
    float segmentLength = length(segmentInPixels);
    if (segmentLength <= 0.0) {
        gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }

    float strokeWidth = getScaled_strokeWidth();
    float strokeOpacity = getScaled_strokeOpacity();
    vHalfStrokeWidth = strokeWidth / 2.0;

    float arrowSize = max(getScaled_size(), uMinSize);
    float headHalfWidth = resolveHeadHalfWidth(arrowSize);
    float stemHalfWidth = resolveStemHalfWidth(arrowSize);
    float physicalStemHalfWidth = abs(stemHalfWidth);
    float headStrokeWidth = uHeadShape == HEAD_SHAPE_OPEN
        ? physicalStemHalfWidth * 2.0
        : 0.0;
    float configuredRHeadSlope = 1.0 / uHeadSlope;
    float configuredRHeadNotchSlope = 1.0 / uHeadNotchSlope;
    bool headRepeat = uHeadSpacing >= 0.0 && !bidirectional;
    float rHeadSlope = effectiveHeadSlope(
        segmentLength * 0.5,
        headHalfWidth,
        stemHalfWidth,
        configuredRHeadSlope,
        configuredRHeadNotchSlope,
        headRepeat,
        bidirectional
    );
    float rHeadNotchSlope = uHeadShape == HEAD_SHAPE_OPEN
        ? rHeadSlope
        : min(configuredRHeadNotchSlope, rHeadSlope);

    // Grow only the head side of the vertex quad for outside placement.
    float outsideHeadOffset = getOutsideHeadOffset(
        headHalfWidth,
        rHeadSlope,
        rHeadNotchSlope,
        headStrokeWidth
    );
    vec2 outsideHeadExpansion = getOutsideHeadExpansion(
        outsideHeadOffset,
        direction
    );

    float aaPadding = 1.0 / uDevicePixelRatio;
    float stripHalfWidth = max(headHalfWidth, physicalStemHalfWidth)
        + vHalfStrokeWidth
        + aaPadding;

    float reverseExpansion = outsideHeadExpansion.x;
    float forwardExpansion = outsideHeadExpansion.y;
    float geometryStart = -segmentLength * 0.5 - reverseExpansion;
    float geometryEnd = segmentLength * 0.5 + forwardExpansion;
    float geometryCenter = (geometryStart + geometryEnd) * 0.5;
    float geometryHalfLength = (geometryEnd - geometryStart) * 0.5;

    // The SDF geometry still uses the encoded arrow length, but the vertex
    // strip needs room for stroke and antialiasing beyond both endpoints.
    float axisPadding = vHalfStrokeWidth + aaPadding;
    float drawStart = geometryStart - axisPadding;
    float drawEnd = geometryEnd + axisPadding;
    float localAxisPosition = mix(drawStart, drawEnd, pos);
    float localX = localAxisPosition - geometryCenter;
    float localY = side * stripHalfWidth * 2.0;

    vec2 tangentInPixels = segmentInPixels / segmentLength;
    vec2 normalInPixels = vec2(-tangentInPixels.y, tangentInPixels.x);
    vec2 segmentCenter = (a + b) * 0.5;
    vec2 p = segmentCenter
        + (tangentInPixels * localAxisPosition + normalInPixels * localY)
            / uViewportSize;

    vPosInPixels = vec2(localX, localY);
    vArrowHalfLengthInPixels = geometryHalfLength;

    // These flat varyings are per-arrow geometry constants used by the fragment
    // SDF. Keeping them here avoids repeating this math per fragment.
    vHeadHalfWidth = headHalfWidth;
    vStemHalfWidth = stemHalfWidth;
    vHeadStrokeWidth = headStrokeWidth;
    vRHeadSlope = rHeadSlope;
    vRHeadNotchSlope = rHeadNotchSlope;
    vRStartNotchSlope = uStartNotch && !bidirectional ? vRHeadSlope : 0.0;
    vDirection = direction;
    vHeadRepeatFootprintLength = headRepeatFootprintLength(
        vHeadHalfWidth,
        vRHeadSlope,
        vHeadStrokeWidth
    );
    vHeadSpacing = headRepeat ? uHeadSpacing * arrowSize : -1.0;
    vStrokeColor = premultiplyColor(getScaled_stroke(), strokeOpacity);

    gl_Position = unitToNdc(p);

    float fillOpacity = getScaled_fillOpacity();
    vFillColor = premultiplyColor(getScaled_fill(), fillOpacity);

    setupPicking();
}
`,jc=`in vec2 vPosInPixels;

flat in lowp vec4 vFillColor;
flat in lowp vec4 vStrokeColor;
flat in float vHalfStrokeWidth;
flat in float vArrowHalfLengthInPixels;
flat in float vHeadHalfWidth;
flat in float vStemHalfWidth;
flat in float vHeadStrokeWidth;
flat in float vRHeadSlope;
flat in float vRHeadNotchSlope;
flat in float vRStartNotchSlope;
flat in float vHeadRepeatFootprintLength;
flat in float vHeadSpacing;
flat in float vDirection;

out lowp vec4 fragColor;

const int N = 6;

// Adapted from: https://iquilezles.org/articles/distfunctions2d/
float sdPolygon(vec2[N] v, vec2 p) {
    float d = dot(p-v[0],p-v[0]);
    float s = 1.0;
    for( int i=0, j=N-1; i<N; j=i, i++ ) {
        vec2 e = v[j] - v[i];
        vec2 w =    p - v[i];
        vec2 b = w - e*clamp( dot(w,e)/max(dot(e,e), 1e-12), 0.0, 1.0 );
        d = min( d, dot(b,b) );
        bvec3 c = bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);
        if( all(c) || all(not(c)) ) s*=-1.0;  
    }
    return s*sqrt(d);
}

float sdStem(
    vec2 p,
    float halfLength,
    float halfWidth,
    float rHeadSlope,
    float rStartNotchSlope,
    bool bidirectional
) {
    if (halfWidth < 0.0) {
        return INFINITY_SUBSTITUTE;
    }

    float headSideLength = halfWidth * rHeadSlope;
    float startNotchLength = halfWidth * rStartNotchSlope;
    vec2 vertices[6];
    if (bidirectional) {
        vertices = vec2[6](
            vec2(-halfLength, 0.0),
            vec2(-halfLength + headSideLength, halfWidth),
            vec2(halfLength - headSideLength, halfWidth),
            vec2(halfLength, 0.0),
            vec2(halfLength - headSideLength, -halfWidth),
            vec2(-halfLength + headSideLength, -halfWidth)
        );
    } else {
        vertices = vec2[6](
            vec2(-halfLength, 0.0),
            vec2(-halfLength + headSideLength, halfWidth),
            vec2(halfLength, halfWidth),
            vec2(halfLength - startNotchLength, 0.0),
            vec2(halfLength, -halfWidth),
            vec2(-halfLength + headSideLength, -halfWidth)
        );
    }

    return sdPolygon(vertices, p);
}

// Inner corner of an open head, offset perpendicular to the outer edge.
vec2 headInnerCorner(float halfWidth, float rHeadSlope, float headStrokeWidth) {
    float headAxisLength = halfWidth * rHeadSlope;
    vec2 topOuter = vec2(headAxisLength, halfWidth);
    vec2 normal = vec2(halfWidth, -headAxisLength);
    vec2 normalOffset = length(normal) > 0.0
        ? headStrokeWidth * normalize(normal)
        : vec2(0.0);
    return topOuter + normalOffset;
}

// X coordinate where the arrowhead notch edge crosses the centerline.
float headNotchX(
    float halfWidth,
    float rHeadSlope,
    float rHeadNotchSlope,
    float headStrokeWidth
) {
    vec2 topInner = headInnerCorner(halfWidth, rHeadSlope, headStrokeWidth);
    return topInner.x - topInner.y * rHeadNotchSlope;
}

float sdArrowHead(
    vec2 p,
    float halfWidth,
    float rHeadSlope,
    float rHeadNotchSlope,
    float headStrokeWidth
) {
    float headAxisLength = halfWidth * rHeadSlope;
    vec2 topOuter = vec2(headAxisLength, halfWidth);
    vec2 bottomOuter = vec2(headAxisLength, -halfWidth);
    vec2 topInner = headInnerCorner(halfWidth, rHeadSlope, headStrokeWidth);
    vec2 normalOffset = topInner - topOuter;
    vec2 bottomInner = bottomOuter + vec2(normalOffset.x, -normalOffset.y);
    float notchX = headNotchX(
        halfWidth,
        rHeadSlope,
        rHeadNotchSlope,
        headStrokeWidth
    );

    vec2 vertices[6] = vec2[6](
        vec2(0.0, 0.0),
        topOuter,
        topInner,
        vec2(notchX, 0.0),
        bottomInner,
        bottomOuter
    );

    return sdPolygon(vertices, p);
}

float sdArrow(vec2 arrowPos, float arrowHalfLength, bool bidirectional) {
    float stemDistance = sdStem(
        arrowPos,
        arrowHalfLength,
        vStemHalfWidth,
        vRHeadSlope,
        vRStartNotchSlope,
        bidirectional
    );

    float distanceFromStart = arrowPos.x + arrowHalfLength;
    float headDistance = INFINITY_SUBSTITUTE;
    if (vHeadSpacing >= 0.0) {
        float spacing = max(vHeadSpacing, vHeadRepeatFootprintLength);
        float lastHead = floor(max(
            arrowHalfLength * 2.0 - vHeadRepeatFootprintLength, 0.0
        ) / spacing);
        // Bracket nominal footprint centers, then clamp to admitted endpoint
        // heads so their borders remain visible outside the repeat interval.
        float index = clamp(floor(
            (distanceFromStart - vHeadRepeatFootprintLength * 0.5) / spacing
        ), 0.0, lastHead);
        for (int neighbor = 0; neighbor < 2; neighbor++) {
            float headIndex = min(index + float(neighbor), lastHead);
            headDistance = min(headDistance, sdArrowHead(
                vec2(distanceFromStart - headIndex * spacing, arrowPos.y),
                vHeadHalfWidth,
                vRHeadSlope,
                vRHeadNotchSlope,
                vHeadStrokeWidth
            ));
        }
    } else {
        headDistance = sdArrowHead(
            vec2(distanceFromStart, arrowPos.y),
            vHeadHalfWidth,
            vRHeadSlope,
            vRHeadNotchSlope,
            vHeadStrokeWidth
        );
        if (bidirectional) {
            float endHeadDistance = sdArrowHead(
                vec2(arrowHalfLength - arrowPos.x, arrowPos.y),
                vHeadHalfWidth,
                vRHeadSlope,
                vRHeadNotchSlope,
                vHeadStrokeWidth
            );
            headDistance = min(headDistance, endHeadDistance);
        }
    }

    return min(stemDistance, headDistance);
}

void main(void) {
    vec2 arrowPos = vPosInPixels;
    bool bidirectional = vDirection == DIRECTION_BOTH;
    if (vDirection == DIRECTION_FORWARD) {
        arrowPos.x = -arrowPos.x;
    }
    float d = sdArrow(
        arrowPos,
        vArrowHalfLengthInPixels,
        bidirectional
    );

    float cf = distanceToRatio(-d);
    if (vHalfStrokeWidth > 0.0) {
        float ci = distanceToRatio(-d - vHalfStrokeWidth);
        float co = distanceToRatio(vHalfStrokeWidth - d);
        fragColor = ci * vFillColor
            + (cf - ci) * (vStrokeColor + (1.0 - vStrokeColor.a) * vFillColor)
            + (co - cf) * vStrokeColor;
    } else {
        fragColor = cf * vFillColor;
    }
    fragColor *= uViewOpacity;

    if (uPickingEnabled) {
        if (d >= vHalfStrokeWidth) discard;
        fragColor = vPickingColor;
    } else if (fragColor.a == 0.0) {
        discard;
    }
}
`,Mc=`layout(std140) uniform Mark {
    uniform int uHeadShape;

    uniform float uHeadSlope;
    uniform float uHeadNotchSlope;

    uniform float uMinSize;
    uniform float uHeadWidth;
    uniform bool uStartNotch;
    uniform float uMinStemLength;
    uniform float uHeadSpacing;
    uniform bool uStem;

    uniform int uHeadPlacement;

#pragma markUniforms
};

const float DIRECTION_FORWARD = 0.0;
const float DIRECTION_REVERSE = 1.0;
const float DIRECTION_BOTH = 2.0;

const int HEAD_SHAPE_TRIANGLE = 0;
const int HEAD_SHAPE_OPEN = 1;

const int HEAD_PLACEMENT_INSIDE = 0;
const int HEAD_PLACEMENT_OUTSIDE = 1;

// Arrow space uses x for arrow length and y for width perpendicular to it.
// Negative x points toward the arrowhead in the canonical "reverse" direction.
`,Nc=1e4,Pc=class{#e=!1;constructor(e){this.size=e,this.arrays={},this.pushers=[],this.vertexCount=0}configure(e=1){if(this.#e)throw Error(`Already configured!`);this.#t(e),this.#e=!0}createUpdater(e,t,n=Float32Array,r=void 0){if(!a(this.size))throw Error(`The number of vertices must be defined!`);let i,o,s=0,c=new n(this.size*t);if(this.arrays[e]={data:c,numComponents:t},t==1){let e=0;i=()=>{c[s++]=e},o=t=>{e=+t}}else{let e=r??[0],n=r?e=>{}:t=>{e=t};switch(t){case 1:break;case 2:i=()=>{c[s++]=e[0],c[s++]=e[1]},o=n;break;case 3:i=()=>{c[s++]=e[0],c[s++]=e[1],c[s++]=e[2]},o=n;break;case 4:i=()=>{c[s++]=e[0],c[s++]=e[1],c[s++]=e[2],c[s++]=e[3]},o=n;break;default:throw Error(`Invalid numComponents: `+t)}}return this.pushers.push(i),o}pushAll(){throw Error(`Call configure() first!`)}#t(e){if(this.size>Nc){let t=this.pushers.map((e,t)=>`const p${t} = that.pushers[${t}];`).join(`
`),n=this.pushers.map((t,n)=>`  `+`p${n}();`.repeat(e)).join(`
`);this.pushAll=Function(`that`,`${t}
return function unrolledPushAll() {
${n}
  that.vertexCount += ${e};
};`)(this)}else this.pushAll=e===1?()=>{for(let e=0;e<this.pushers.length;e++)this.pushers[e]();this.vertexCount++}:()=>{for(let t of this.pushers)for(let n=0;n<e;n++)t();this.vertexCount+=e}}},Fc=127;function Ic(e){let t=[];for(let e=0;e<=Fc;e++)t.push(void 0);let n=new Map;for(let r of e.chars)r.id<=Fc?t[r.id]=r:n.set(r.id,r);let r=8722;n.has(r)||n.set(r,t[45]);function i(e){return(e<=Fc?t[e]:n.get(e))||t[63]}function a(e){return i(e.charCodeAt(0))}let o=e.common.base,s=a(`x`),c=a(`X`),l=a(`q`),u=s.height-10,d=c.height-10,f=l.height-s.height+l.yoffset-s.yoffset;function p(e,t=1){let n=0;for(let t=0;t<e.length;t++)n+=i(e.charCodeAt(t)).xadvance;return n/o*t}let m=0;for(let t of e.chars)t.id>m&&(m=t.id);return{measureWidth:p,getCharByCode:i,getChar:a,chars:e.chars,maxCharId:m,xHeight:u,capHeight:d,descent:f,common:e.common}}var Lc=2**31-1,Rc=-(2**31);function zc(e,t,n,r=n,i=0,a=i){if(a<=i||t[1]<=t[0])return;let o=n===r,s=Array(e);s.fill(Lc);let c=Array(e);c.fill(0);let l=t[0],u=(t[1]-t[0])/e,d=(t,n)=>{let r=(t-l)/u,i=Math.floor(r);return k(n&&i==r?i-1:i,0,e-1)},f=Rc,p=-1/0,m=!1,h=(e,t,n=[0,0])=>{let r=d(e,!1),i=d(t,!0),a=s[r],o=Math.max(c[i],a);return n[0]=a,n[1]=o,n};for(let e=i;e<a;){let t=e,i=n(e),l=r(e);for(e+=1;e<a&&n(e)===i&&r(e)===l;)e+=1;if(t>f)f=t;else{m=!0;break}if(i<p||!o&&l<i){m=!0;break}p=i;let u=d(i,!1),h=o?u:d(l,!0);for(let n=u;n<=h;n++)s[n]>t&&(s[n]=t),c[n]<e&&(c[n]=e)}if(m)return;for(let e=1;e<c.length;e++)c[e]<c[e-1]&&(c[e]=c[e-1]);let g=!0;for(let e=s.length-1;e>0;e--)g&&s[e]==Lc?(s[e]=c[e],g=!1):s[e-1]>s[e]&&(s[e-1]=s[e]);return h}var Bc=new WeakMap;function Vc(e,n,r){let i=n.fieldBinding;if(!r||!i||i.normalize)return;let a=c(i.field),o=a.length===1&&s(e,a[0]);if(!o)return;let{codes:l,dictionary:u,validity:d}=o,f=Bc.get(r);f||Bc.set(r,f=new WeakMap);let p=f.get(u);p||f.set(u,p=[]);let m=e=>{let t=l[e];return p[t]??=r(u[t])};return d?e=>t(d,e)?m(e):r(null):m}function Hc(e){if(!(e instanceof Se))throw Error(`WebGL geometry requires a columnar readout.`);return e.snapshot}function Uc(e,t,n){if(t.constant)return()=>t(void 0);let r=t.branches[0]?.accessor;return t.branches.length===1&&!t.scale&&r?.fieldBinding?xe(e,r,n):e=>t(n(e))}var Wc=class{#e=[];constructor({encoders:e,numVertices:t=void 0,attributes:n=[]}){this.encoders=e,this.variableEncoders=Object.fromEntries(Object.entries(e).filter(([e,t])=>n.includes(e)&&t&&!t.constant));let r=[...ec(e).entries()].filter(([e,t])=>e[1]&&t.length>1).map(([e,t])=>t);this.allocatedVertices=t,this.variableBuilder=new Pc(t),this.attributeNames={};for(let[e,t]of Object.entries(this.variableEncoders)){let n=ie(t);if(!n)continue;let i=r.find(t=>t.find(t=>t==e)),a=t.scale,{largeHp:o,arrayConstructor:s,discrete:c,numComponents:l,packedColor:u}=$(a,e,!!t.categoryIndexer),d=[0,0],f=t.categoryIndexer??(c?a.props.domainIndexer:void 0),p=f||(o?e=>Xs(e,d):u?Ze:void 0),m=tc(i??e);for(let t of i??[e])this.attributeNames[t]=m;if(i&&e!=i[0])continue;let h=this.variableBuilder.createUpdater(m,l,s,o?d:void 0);this.#e.push({accessor:n,convert:p,indexer:f,update:h})}let i=this.variableEncoders.x,a=this.variableEncoders.x2,o=this.encoders.x?.channelDef,s=i?.scale;if(o?.buildIndex&&i&&s&&b(s.type)){let e=this.attributeNames.x;if(!e)throw Error(`Missing x attribute for x indexing.`);let t=a?.scale&&b(a.scale.type)?this.attributeNames.x2??e:e;this.xIndexConfig={domain:[s.domain()[0],s.domain()[1]],xAttributeName:e,x2AttributeName:t}}else this.xIndexConfig=void 0;this.lastOffset=0,this.rangeMap=new ge([],JSON.stringify)}registerBatch(e){let t=this.lastOffset,n=this.variableBuilder.vertexCount,r=n-t;r&&this.rangeMap.set(e,{offset:t,count:r,xIndex:this.createXIndex(t,n)}),this.lastOffset=n}addReadout(e,t){let r=Hc(e);for(let{key:e,blocks:i}of r.facets){for(let e of i){let r=n(e);if(!r)continue;let i=t?.get(e),a=i?.record??ye(e),o=i?.read??(this.encoders.text&&Uc(e,this.encoders.text,a)),s=this.#e.map(({accessor:t,convert:n,indexer:r,update:i})=>{let o=Vc(e,t,r);if(o)return e=>i(o(e));let s=xe(e,t,a);return n?e=>i(n(s(e))):e=>i(s(e))}),c=e.selection;this.writeRange(0,r,e=>{let t=c?c[e]:e;for(let e=0;e<s.length;e++)s[e](t)},o&&(c?e=>o(c[e]):o))}this.registerBatch(e??void 0)}}writeRange(e,t,n,r){for(let r=e;r<t;r++)n(r),this.variableBuilder.pushAll()}createXIndex(e,t){let n=this.xIndexConfig;if(!n)return;let r=e=>{let{data:t,numComponents:n}=this.variableBuilder.arrays[e];return n==2?e=>{let r=e*n;return t[r]*Ys+t[r+1]}:e=>t[e*n]},i=r(n.xAttributeName),a=n.x2AttributeName==n.xAttributeName?i:r(n.x2AttributeName);return zc(50,n.domain,i,a,e,t)}toArrays(){return{arrays:this.variableBuilder.arrays,vertexCount:this.variableBuilder.vertexCount,allocatedVertices:this.allocatedVertices,rangeMap:this.rangeMap}}},Gc=class extends Wc{constructor({encoders:e,attributes:t,numItems:n}){super({encoders:e,attributes:t,numVertices:n*6}),this.variableBuilder.configure(6)}},Kc=class extends Wc{constructor({encoders:e,attributes:t,tessellationThreshold:n=1/0,visibleRange:r=[-1/0,1/0],numItems:i}){super({encoders:e,attributes:t,numVertices:n==1/0?i*6:void 0}),this.visibleRange=r,this.tessellationThreshold=n||1/0,this.updateSide=this.variableBuilder.createUpdater(`side`,1),this.updatePos=this.variableBuilder.createUpdater(`pos`,1),this.variableBuilder.configure()}writeRange(e,t,n){for(let r=e;r<t;r++){n(r),this.updateSide(-.5),this.updatePos(0),this.variableBuilder.pushAll();for(let e=0;e<=1;e++)this.updatePos(e/1),this.updateSide(-.5),this.variableBuilder.pushAll(),this.updateSide(.5),this.variableBuilder.pushAll();this.variableBuilder.pushAll()}}},qc=class extends Wc{constructor({encoders:e,attributes:t,numItems:n=void 0}){super({encoders:e,attributes:t,numVertices:n}),this.variableBuilder.configure()}},Jc=class extends Wc{constructor({encoders:e,attributes:t,numItems:n=void 0}){super({encoders:e,attributes:t,numVertices:n}),this.variableBuilder.configure()}toArrays(){let e=this.variableBuilder.arrays;for(let t of Object.values(e))t.divisor=1;return super.toArrays()}},Yc=class extends Wc{constructor({encoders:e,attributes:t,fontMetrics:n,properties:r,numCharacters:i=void 0}){super({encoders:e,attributes:t,numVertices:i*6}),this.metadata=n,this.metrics=n,this.properties=r;let a=e.text.channelDef;this.numberFormat=!pe(a)&&`format`in a&&a.format?l(a.format):e=>e,this.updateVertexCoord=this.variableBuilder.createUpdater(`vertexCoord`,2),this.updateTextureCoord=this.variableBuilder.createUpdater(`textureCoord`,2),this.updateWidth=this.variableBuilder.createUpdater(`width`,1),this.variableBuilder.configure()}writeRange(e,t,n,r){let a=this.properties.align||`left`,o=this.properties.logoLetters??!1,s=this.metadata.common.base,c=this.metadata.common.scaleH,l=-5;switch(this.properties.baseline){case`top`:l+=this.metrics.capHeight;break;case`middle`:l+=this.metrics.capHeight/2;break;case`bottom`:l-=this.metrics.descent}let u=[0,0];this.updateVertexCoord(u);let d=[0,0];this.updateTextureCoord(d);for(let f=e;f<t;f++){let e=this.numberFormat(r(f)),t=i(e)?e:e===null?``:``+e;if(t.length==0)continue;n(f);let p=o?t.length:this.metrics.measureWidth(t);this.updateWidth(p);let m=a==`right`?-p:a==`center`?-p/2:0;if(!o){let e=this.metrics.getCharByCode(t.charCodeAt(0));m-=(e.width-e.xadvance)/s/2}let h,g,_;for(let e=0;e<t.length;e++){let n=this.metrics.getCharByCode(t.charCodeAt(e)),r=o?1:n.xadvance/s;if(n.id==32){m+=r;continue}o?(_=(n.width+10)/n.width,m=-_/2,g=(n.height+10)/n.height,h=-.5-5/n.height):(g=n.height/s,h=-(n.height+n.yoffset+l)/s,_=n.width/s);let i=n.x,a=n.y;u[0]=m,u[1]=h+g,d[0]=i/c,d[1]=a/c,this.variableBuilder.pushAll(),u[0]=m+_,u[1]=h+g,d[0]=(i+n.width)/c,d[1]=a/c,this.variableBuilder.pushAll(),u[0]=m,u[1]=h,d[0]=i/c,d[1]=(a+n.height)/c,this.variableBuilder.pushAll(),u[0]=m+_,u[1]=h+g,d[0]=(i+n.width)/c,d[1]=a/c,this.variableBuilder.pushAll(),u[0]=m,u[1]=h,d[0]=i/c,d[1]=(a+n.height)/c,this.variableBuilder.pushAll(),u[0]=m+_,u[1]=h,d[0]=(i+n.width)/c,d[1]=(a+n.height)/c,this.variableBuilder.pushAll(),m+=r}}}},Xc=`#define PI 3.141593

// Finite infinity substitute for pixel distances and spacing, far beyond any viewport.
// Constant infinity can make Firefox/ANGLE emit unsupported uintBitsToFloat calls.
// https://bugzilla.mozilla.org/show_bug.cgi?id=2078276
const highp float INFINITY_SUBSTITUTE = 1e20;

uniform View {
    /** Offset in "unit" units */
    mediump vec2 uViewOffset;
    mediump vec2 uViewScale;
    /** Size of the logical viewport in pixels, i.e., the view */
    mediump vec2 uViewportSize;
    mediump vec4 uLogicalVisibleRect;
    lowp vec2 uCullByVisibleRange;
    lowp float uDevicePixelRatio;
    // TODO: Views with opacity less than 1.0 should be rendered into a texture
    // that is rendered with the specified opacity.
    lowp float uViewOpacity;
    bool uPickingEnabled;
};


/**
 * Maps a coordinate on the unit scale to a normalized device coordinate.
 * (0, 0) is at the bottom left corner.
 */
vec4 unitToNdc(vec2 coord) {
    return vec4((coord * uViewScale + uViewOffset) * 2.0 - 1.0, 0.0, 1.0);
}

vec4 unitToNdc(float x, float y) {
    return unitToNdc(vec2(x, y));
}

vec4 pixelsToNdc(vec2 coord) {
    return unitToNdc(coord / uViewportSize);
}

vec4 pixelsToNdc(float x, float y) {
    return pixelsToNdc(vec2(x, y));
}

/** Applies logical pixel offsets to a position in unit coordinates. */
vec2 applyOffset(vec2 pos, vec2 offset) {
    return pos + vec2(offset.x, -offset.y) / uViewportSize;
}

bool isOutsideVisibleRange(vec2 pos) {
    return (uCullByVisibleRange.x > 0.5 &&
                (pos.x < uLogicalVisibleRect.x ||
                 pos.x > uLogicalVisibleRect.z)) ||
           (uCullByVisibleRange.y > 0.5 &&
                (pos.y < uLogicalVisibleRect.y ||
                 pos.y > uLogicalVisibleRect.w));
}

float linearstep(float edge0, float edge1, float x) {
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

vec4 premultiplyColor(vec4 color, float opacity) {
    float alpha = color.a * opacity;
    return vec4(color.rgb * alpha, alpha);
}

/**
 * Calculates a gamma for antialiasing opacity based on the color.
 */
float getGammaForColor(vec3 rgb) {
    return mix(
        1.25,
        0.75,
        // RGB should be linearized but this is good enough for now
        smoothstep(0.0, 1.0, dot(rgb, vec3(0.299, 0.587, 0.114))));
}

// Fragment shader stuff ////////////////////////////////////////////////////////

// TODO: include the following only in fragment shaders

/**
 * Specialized linearstep for doing antialiasing
 */
float distanceToRatio(float d) {
	return clamp(d * uDevicePixelRatio + 0.5, 0.0, 1.0);
}

vec4 distanceToColor(float d, vec4 fill, vec4 stroke, vec4 background, float halfStrokeWidth) {
    if (halfStrokeWidth > 0.0) {
        // Distance to stroke's edge. Negative inside the stroke.
        float sd = abs(d) - halfStrokeWidth;
        return mix(
            stroke,
            d <= 0.0 ? fill : background,
            distanceToRatio(sd));
    } else {
        return mix(background, fill, distanceToRatio(-d));
    }
}
`,Zc=`const highp uint HASH_EMPTY_KEY = 0xffffffffu;

highp uint hash32(highp uint key) {
    highp uint v = key;
    v ^= v >> 16u;
    v *= 0x7feb352du;
    v ^= v >> 15u;
    v *= 0x846ca68bu;
    v ^= v >> 16u;
    return v;
}

bool isEmptyHashTexture(highp usampler2D s) {
    // Empty selections are encoded as a single empty hash slot.
    ivec2 texSize = textureSize(s, 0);
    return texSize.x == 1 && texSize.y == 1 && texelFetch(s, ivec2(0, 0), 0).r == HASH_EMPTY_KEY;
}

bool hashContainsTexture(highp usampler2D s, highp uint value) {
    ivec2 texSize = textureSize(s, 0);
    highp uint width = uint(texSize.x);
    highp uint size = width * uint(texSize.y);
    highp uint mask = size - 1u;
    highp uint index = hash32(value) & mask;

    for (highp uint probe = 0u; probe < size; probe += 1u) {
        ivec2 coord = ivec2(int(index % width), int(index / width));
        highp uint entry = texelFetch(s, coord, 0).r;
        if (entry == value) {
            return true;
        }
        if (entry == HASH_EMPTY_KEY) {
            return false;
        }
        index = (index + 1u) & mask;
    }

    return false;
}
`,Qc=`uniform highp float uZero;

// Utils ------------

uint getCategorySlot(highp usampler2D domainMap, uint id) {
    uvec2 size = uvec2(textureSize(domainMap, 0));
    if (id >= size.x * size.y) return 0u;
    return texelFetch(domainMap, ivec2(id % size.x, id / size.x), 0).r;
}

vec4 getDiscreteColor(sampler2D s, int index) {
    return texelFetch(s, ivec2(index % textureSize(s, 0).x, 0), 0).rgba;
}

vec4 getInterpolatedColor(sampler2D s, float unitValue) {
    return texture(s, vec2(unitValue, 0.0)).rgba;
}

float clampToRange(float value, vec2 range) {
    return clamp(value, min(range[0], range[1]), max(range[0], range[1]));
}

// Scales ------------
// Based on d3 scales: https://github.com/d3/d3-scale

float scaleIdentity(float value) {
    return value;
}

float scaleIdentity(uint value) {
    return float(value);
}

float scaleLinear(float value, vec2 domain, vec2 range) {
    float domainSpan = domain[1] - domain[0];
    if (domainSpan == 0.0) return mix(range[0], range[1], 0.5);
    float rangeSpan = range[1] - range[0];
    return (value - domain[0]) / domainSpan * rangeSpan + range[0];
}

float scaleLog(float value, vec2 domain, vec2 range, float base) {
    // y = m log(x) + b 
    // TODO: Perf optimization: precalculate log domain in js.
    float direction = sign(domain[0]);
    return scaleLinear(log(value * direction) / log(base), log(domain * direction) / log(base), range);
}

float symlog(float value, float constant) {
    // WARNING: emulating log1p with log(x + 1). Small numbers are likely to
    // have significant precision problems.
    return sign(value) * log(abs(value / constant) + 1.0);
}

float scaleSymlog(float value, vec2 domain, vec2 range, float constant) {
    return scaleLinear(
        symlog(value, constant),
        vec2(symlog(domain[0], constant), symlog(domain[1], constant)),
        range
    );
}

float scalePow(float value, vec2 domain, vec2 range, float exponent) {
    // y = mx^k + b
    // TODO: Perf optimization: precalculate pow domain in js.
    // TODO: Reversed domain, etc
    return scaleLinear(
        pow(abs(value), exponent) * sign(value),
        pow(abs(domain), vec2(exponent)) * sign(domain),
        range
    );
}

// TODO: scaleThreshold
// TODO: scaleQuantile (special case of threshold scale)

// TODO: domainExtent should be uint
float scaleBand(uint value, vec2 domainExtent, vec2 range,
                float paddingInner, float paddingOuter,
                float align, float band) {

    bool reverse = range[1] < range[0];
    float start = min(range[0], range[1]);
    float stop = max(range[0], range[1]);
    float rangeSpan = stop - start;

    float n = domainExtent[1] - domainExtent[0];

    // Match the CPU's Vega bandSpace, including padded singleton domains.
    float space = n - paddingInner + paddingOuter * 2.0;
    float step = rangeSpan / (space > 0.0 ? space : 1.0);
    start += (rangeSpan - step * (n - paddingInner)) * align;
    float bandwidth = step * (1.0 - paddingInner);

    float slot = float(value) - domainExtent[0];
    if (reverse) slot = n - 1.0 - slot;
    return start + slot * step + bandwidth * band;
}

const int lowBits = 12;
const float lowDivisor = pow(2.0, float(lowBits));
const uint lowMask = uint(lowDivisor - 1.0);

vec2 splitUint(uint value) {
    uint valueLo = value & lowMask;
    uint valueHi = value - valueLo;
    return vec2(float(valueHi), float(valueLo));
}

/**
 * High precision variant of scaleBand for index/locus scales
 */
float scaleBandHp(uint value, vec3 domainExtent, vec2 range,
                 float paddingInner, float paddingOuter,
                 float align, float band) {

    // TODO: reverse
    float start = range[0];
    float stop = range[1];
    float rangeSpan = stop - start;

    vec2 domainStart = domainExtent.xy;
    float n = domainExtent[2];

    // The following computation is identical for every vertex. Could be done on the JS side.
    float step = rangeSpan / max(1.0, n - paddingInner + paddingOuter * 2.0);
    start += (rangeSpan - step * (n - paddingInner)) * align;
    float bandwidth = step * (1.0 - paddingInner);

    // Split into to values with each having a reduced number of significant digits
    // to mitigate the lack of precision in float32 calculations.
    vec2 splitValue = splitUint(value);

    // Using max to prevent the shader compiler from wrecking the precision.
    // Othwewise the compiler could optimize the sum of the four terms into
    // some equivalent form that does premature rounding.
    float inf = 1.0 / uZero;
    float hi = max(splitValue[0] - domainStart[0], -inf);
    float lo = max(splitValue[1] - domainStart[1], -inf);

    return dot(vec4(start, hi, lo, bandwidth), vec4(1.0, step, step, band));
}

/**
 * High precision variant of scaleBand for index/locus scales for large
 * domains where 32bit uints are not sufficient to represent the domain.
 */
float scaleBandHp(uvec2 value, vec3 domainExtent, vec2 range,
                 float paddingInner, float paddingOuter,
                 float align, float band) {

    // TODO: reverse
    float start = range[0];
    float stop = range[1];
    float rangeSpan = stop - start;

    vec2 domainStart = domainExtent.xy;
    float n = domainExtent[2];

    // The following computation is identical for every vertex. Could be done on the JS side.
    float step = rangeSpan / max(1.0, n - paddingInner + paddingOuter * 2.0);
    start += (rangeSpan - step * (n - paddingInner)) * align;
    float bandwidth = step * (1.0 - paddingInner);

    // Split into to values with each having a reduced number of significant digits
    // to mitigate the lack of precision in float32 calculations.
    vec2 splitValue = vec2(float(value[0]) * lowDivisor, float(value[1]));

    // Using max to prevent the shader compiler from wrecking the precision.
    // Othwewise the compiler could optimize the sum of the four terms into
    // some equivalent form that does premature rounding.
    float inf = 1.0 / uZero;
    float hi = max(splitValue[0] - domainStart[0], -inf);
    float lo = max(splitValue[1] - domainStart[1], -inf);

    return dot(vec4(start, hi, lo, bandwidth), vec4(1.0, step, step, band));
}
`,$c=`
/** Describes where a sample facet should be shown. */
struct SampleFacetPosition {
    float pos;
    float height;
};

// ----------------------------------------------------------------------------

#ifndef SAMPLE_FACET_UNIFORM

SampleFacetPosition getSampleFacetPos() {
    return SampleFacetPosition(0.0, 1.0);
}

#else

/**
 * Location and height of the band on the Y axis on a normalized [0, 1] scale.
 * Elements: position, height
 */
uniform vec2 uSampleFacet;

SampleFacetPosition getSampleFacetPos() {
    return SampleFacetPosition(
        1.0 - uSampleFacet.x - uSampleFacet.y,
        uSampleFacet.y
    );
}

#endif

vec2 applySampleFacet(vec2 pos) {
    SampleFacetPosition facetPos = getSampleFacetPos();
    return vec2(pos.x, facetPos.pos + pos.y * facetPos.height);
}

#if defined(CLAMP_X) || defined(CLAMP_Y)
vec2 clampPosition(vec2 pos) {
#ifdef CLAMP_X
    pos.x = clamp(pos.x, 0.0, 1.0);
#endif
#ifdef CLAMP_Y
    SampleFacetPosition facet = getSampleFacetPos();
    pos.y = clamp(pos.y, facet.pos, facet.pos + facet.height);
#endif
    return pos;
}
#else
#define clampPosition(pos) (pos)
#endif
`,el=`/*
 * Based on concepts presented at:
 * https://webglfundamentals.org/webgl/lessons/webgl-picking.html
 * https://deck.gl/docs/developer-guide/custom-layers/picking
 */

out highp vec4 vPickingColor;

/**
 * Passes the unique id to the fragment shader as a color if picking is enabled.
 * Returns true if picking is enabled.
 */
bool setupPicking() {
    if (uPickingEnabled) {
#ifdef uniqueId_DEFINED
        uint id = attr_uniqueId;
        vPickingColor = vec4(
            ivec4(id >> 0, id >> 8, id >> 16, id >> 24) & 0xFF
        ) / float(0xFF);
#else
        vPickingColor = vec4(1.0);
#endif
        return true;
    }
    return false;
}
`,tl=`in highp vec4 vPickingColor;
`;function nl(e,t,n){let r=t.uniformBlockSpec,i=r.blockSpecs[n],a=t;return i&&i.size%16!=0&&(a={...t,uniformBlockSpec:{...r,blockSpecs:{...r.blockSpecs,[n]:{...i,size:Math.ceil(i.size/16)*16}}}}),yo(e,a,n)}function rl(e){let t=e.unitView.context.textMetrics,n=e.properties;return t.getFont(n.font,n.fontStyle,n.fontWeight)}var il=`uSelectionTexture_`,al={all:0,matching:1,nonmatching:2};function ol(e,t){return e.replace(/#pragma orderGuard(?:[ \t]*\r?\n){0,2}/,t?t+`
`:``)}var sl=class{#e=[];#t=!1;#n=[];#r;#i;constructor(e,t,n){this.mark=e,this._glHelper=t,this._rendererResources=n,this.bufferInfo=void 0,this.bytesPerElement=new Map,this.programInfo=void 0,this.vertexArrayInfo=void 0,this.viewUniformInfo=void 0,this.markUniformInfo=void 0,this.markUniformsAltered=!0,this.selectionTextureOps=[],this.scaleResolutionDisposers=[],this.rangeMap=new cl}get unitView(){return this.mark.unitView}get encoders(){return this.mark.encoders}get encoding(){return this.mark.encoding}get properties(){return this.mark.properties}get font(){return rl(this.mark)}get opaque(){return!1}get defaultHitTestMode(){return this.mark.defaultHitTestMode}getType(){return this.mark.getType()}getAttributes(){throw Error(`Not implemented.`)}getEncodingAttributes(){return[...this.getAttributes(),...Array.from(this.mark.nonvisualInputs)]}initializeGraphics(){this.#a()}createAndLinkShaders(e,t,n=[]){for(let e of[`x`,`y`])(this.properties.clamp===!0||this.properties.clamp===e)&&n.push(`#define CLAMP_`+e.toUpperCase());let r=this.getEncodingAttributes(),i=this.encoders,a=this.mark.getOrder(),o=this.unitView.usesSampleFacetRendering(),s=!!this.properties.cullByVisibleRange;o&&n.push(`#define SAMPLE_FACET_UNIFORM`),s&&n.push(`#define VISIBLE_RANGE_CULLING`);let c=`// view: `+this.unitView.getPathString(),l=[],u=new Set,p=ec(i),v=e=>{for(let[t,n]of p.entries())if(t[1]&&n.includes(e))return tc(n);return tc(e)},y=e=>$(_e(e)?void 0:this.unitView.getScaleResolution(e)?.getScale(),e),b=[],S=le(i),C=new Set(S.flatMap(m));for(let e of a?.params??[])C.add(e);let re=new Set,w=(e,{component:t,fieldTarget:n})=>{let r=y(t),{attributeType:i,largeHp:a}=n?$(void 0,t):r,o=i===r.attributeType?``:`_float`,s=Os+e+`_`+t+o;return re.has(s)||(a&&!E&&(E=!0,l.unshift(`bool selectionLeq(uvec2 a, uvec2 b) { return a.x < b.x || (a.x == b.x && a.y <= b.y); }`,`bool selectionLt(uvec2 a, uvec2 b) { return a.x < b.x || (a.x == b.x && a.y < b.y); }`)),re.add(s),b.push(`    uniform highp ${i}[2] ${s};`),this.#e.push(()=>{this.registerMarkUniformValue(s,{expr:e},e=>{let n=e.intervals[t]??[1,0];return a?n.flatMap(e=>Xs(e)):n})})),{uniform:s,largeHp:a}},E=!1;a&&(n.push(`#define CONDITIONAL_ORDER`),b.push(`    // Conditional order pass`),b.push(`    uniform int uOrderMode;`));for(let e of C){let t=this.unitView.paramRuntime,n=t.getParamRef(e),r=n.get();if(!r)throw Error(`Cannot infer selection type as the parameter "${e}" has no value. Please ensure that the parameter is properly defined!`);let i=tc(`uniqueId`);if(d(r)){let t=Os+ce(e);b.push(`    // Selection parameter`),b.push(`    uniform highp uint ${t};`),this.#e.push(()=>{this.registerMarkUniformValue(t,{expr:e},e=>e.uniqueId??0)}),l.push(`bool ${ks}${e}() {\n    return ${Os}${e} != 0u && ${Os}${e} == ${i};\n}`),l.push(`bool ${As}${e}() {\n    return ${Os}${e} == 0u;\n}`)}else if(_(r)){let a=il+ce(e);l.push(`// Selection texture\nuniform highp usampler2D ${a};`);let o=this.glHelper,s=o.selectionTextures;this.selectionTextureOps.push(()=>{let t=n.get(),r=s.get(t);if(!r)throw Error(`Bug: no selection texture found for "${e}"!`);Y(this.programInfo,{[a]:r})});let c=il+e;l.push(`bool ${ks}${e}() {\n    return hashContainsTexture(${c}, ${i});\n}`),l.push(`bool ${As}${e}() {\n    return isEmptyHashTexture(${c});\n}`),o.createSelectionTexture(r),t.watchExpression(e,()=>{let e=n.get();o.createSelectionTexture(e),this.unitView.context.animator.requestRender()})}else if(g(r)){let t=Os+e+`_categoryCount`;b.push(`    uniform highp uint ${t};`),this.#e.push(()=>this.registerMarkUniformValue(t,{expr:e},e=>e.values.size)),l.push(`bool ${As}${e}() { return ${t} == 0u; }`)}else if(ne(r)){let t=Object.keys(r.intervals);if(t.length===0)throw new h(`Interval selection "${e}" has no components.`,this.unitView);let n=Os+e+`_intervalActive`;b.push(`    uniform bool ${n};`),this.#e.push(()=>{this.registerMarkUniformValue(n,{expr:e},e=>t.every(t=>{let n=e.intervals[t];return n&&n[0]<=n[1]}))}),l.push(`bool ${As}${e}() { return !${n}; }`)}else throw new h(`Unsupported selection type "${r.type}" for WebGL conditional encoding.`,this.unitView)}let ae=new Map,k=e=>{let{param:t,empty:n}=e;if(e.type===`categories`){let r=e.projections[0].input,i=t+`/`+r,a=ae.get(i);if(!a){a=il+t+`_category`+ae.size,ae.set(i,a),l.push(`uniform highp usampler2D ${a};`);let e=this.encoders[r],n=e.categoryIndexer?void 0:this.unitView.getScaleResolution(ie(e).scaleChannel),o=this.unitView.paramRuntime,s=o.getParamRef(t),c,u=()=>{let t=e.categoryIndexer??n.getScale().props.domainIndexer;c=this.glHelper.createIntegerSetTexture(s.get().values.values().map(e=>t(e)),c),this.unitView.context.animator.requestRender()};u(),this.scaleResolutionDisposers.push(o.effect(n?[s,n.getMappingRef()]:[s],u),()=>this.gl.deleteTexture(c));let d=a;this.selectionTextureOps.push(()=>Y(this.programInfo,{[d]:c}))}return`(hashContainsTexture(${a}, ${v(r)}) || (${n} && ${As}${t}()))`}if(e.type!==`interval`)return`(${ks}${t}() || (${n} && ${As}${t}()))`;let r=e.projections.map(e=>{let{uniform:n,largeHp:r}=w(t,e),i=n+`[0]`,a=n+`[1]`,o=v(e.input),s=e.secondaryInput?v(e.secondaryInput):void 0,c=(e,t)=>r?`selectionLeq(${e}, ${t})`:`${e} <= ${t}`,l=(e,t)=>r?`selectionLt(${e}, ${t})`:`${e} < ${t}`,u=e=>`(${c(i,e)} && ${l(e,a)})`,d=s===void 0?o:r?`(${c(o,s)} ? ${o} : ${s})`:`min(${o}, ${s})`,f=s===void 0?o:r?`(${c(o,s)} ? ${s} : ${o})`:`max(${o}, ${s})`,p=s===void 0?u(o):e.hitTest===`endpoints`?`(${u(o)} || ${u(s)})`:e.hitTest===`encloses`?`(${c(i,d)} && ${c(f,a)})`:`(${l(i,f)} && ${l(d,a)})`;return`(${l(i,a)} && ${p})`}),i=`!${As}${t}()`;return`((${i} && ${r.join(` && `)}) || (${n} && !${i}))`},A=(e,t,n,r)=>{let i=t.channelDef;if(pe(i)){if(he(i.value)){let{uniformName:t,uniformGlsl:r,accessorGlsl:a,adjuster:o}=Is(e,n);l.push(a),b.push(r),this.#e.push(()=>{this.registerMarkUniformValue(t,i.value,o)})}else l.push(Fs(e,n,i.value).accessorGlsl)}else if(x(i)||O(i)&&t.constant){let t=x(i)?i.datum:i,{uniformName:a,uniformGlsl:o,accessorGlsl:s}=Rs(e,r,n);b.push(o),l.push(s);let{largeHp:c,discrete:u,packedColor:d}=$(r,e),f=u?r.props.domainIndexer:c?Xs:d?Ze:e=>+e;this.#e.push(()=>{this.registerMarkUniformValue(a,t,f)})}else if(me(i)){let t=p.get([i.field,!0]),{attributeGlsl:a,accessorGlsl:o}=Ls(e,r,n,t?.includes(e)?t:void 0);u.add(a),l.push(o)}else if(O(i)){let{attributeGlsl:t,accessorGlsl:i}=Ls(e,r,n);u.add(t),l.push(i)}else throw new h(`Unsupported channel definition: ${JSON.stringify(i)}`,this.unitView)},ue=Object.entries(i);for(let e of D){let t=de(e),n=ue.findIndex(([e])=>e===t),r=ue.findIndex(([t])=>t===e);if(n<0||r<=n)continue;let[i]=ue.splice(r,1);ue.splice(n,0,i)}let fe=new Set;for(let[e,t]of ue){if(!r.includes(e))continue;let{branches:n,channelDef:a,scale:o}=t;if(t.categoryIndexer){let{attributeType:t}=$(o,e,!0);u.add(`in highp ${t} ${tc(e)};`)}else{for(let t=0;t<n.length;t++)A(e,n[t].accessor,t,o);if(!this.mark.nonvisualInputs.has(e)){if(o){let t=f(a),n=t&&t.resolutionChannel||e,r=T(n)?this.unitView.getScaleResolution(n):null,s=oe(e),{glsl:c,sharedBlock:u,domainUniform:d,domainUniformName:p,rangeUniform:m,rangeUniformName:h,paddingUniform:g,paddingUniformName:_}=zs(e,o,a,s?!!this._rendererResources&&r?.channel===e&&this.unitView.resolutions.scale[e]!==r&&(i[de(e)]?.scale??o)===o:fe.has(ee(e)));s&&u&&(fe.add(e),this.#e.push(()=>{let t=this.rendererResources.createSharedScaleBinding(r,this.programInfo.program,e);t&&this.#n.push(t)})),l.push(c),b.push(d,m),g&&b.push(g),(d||m||g)&&this.#e.push(()=>{let t=d&&this.createMarkUniformSetter(p),n=m&&this.createMarkUniformSetter(h),i=g&&this.createMarkUniformSetter(_),a=[],s=NaN,c=NaN,l=r=>{let l=r.scale,d=l.type===o.type?l:o;if(n){let t=rc(d,e);(!u||!Ie(t,a))&&(a=t,n(t))}if(i){let e=d,t=e.paddingInner(),n=e.paddingOuter();(!u||t!==s||n!==c)&&(s=t,c=n,i([t,n]))}t&&t($s(r,d))},f=r.getMappingRef(),v=this.unitView.paramRuntime.operation(`WebGL scale uniforms`,[f],()=>f.get(),l);this.scaleResolutionDisposers.push(v.dispose)})}l.push(Bs(e,n,k))}}}let ge=te(S,this.mark.getType()===`point`&&this.mark.hasSemanticSelectionFraction).map(e=>Vs(e,k));if(l.push(`bool isDatumSelected() {
`+(ge.length>0?`    return ${ge.join(` || `)};`:`    return false;`)+`
}`),a){let e=Vs(a.predicate.selection,k);l.push(`bool isOrderMatch() {
    return ${e};\n}`)}let ve=`precision highp float;
precision highp int;`,ye=e=>e.replace(`#pragma markUniforms`,b.join(`
`)),be=[];o&&(this.properties.clamp||[`rect`,`rule`,`tick`].includes(this.mark.getType()))&&be.push(`getSampleFacetPos().height == 0.0`),a&&be.push(`(uOrderMode != 0 && (((uOrderMode & 3) == 1) != isOrderMatch()))`);for(let e of[`x`,`y`]){let t=i[e]?.scale;t&&se(t.props)&&be.push(`!gapFits_${e}(${Ss}${e})`)}n=n.map(ye),e=ye(e),t=ye(t),e=ol(e,be.length?`    if (${be.join(` || `)}) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }`:``);let xe=i.y?.scale&&se(i.y.scale.props),Se=[ve,c,...n,Xc,Zc,Qc,[...u].join(`
`),...xe?[$c]:[],...l,...xe?[]:[$c],el,e],Ce=[ve,c,...n,Xc,tl,t],we=this.gl;this.programStatus=mc(we,this.glHelper.compileShader(we.VERTEX_SHADER,Se),this.glHelper.compileShader(we.FRAGMENT_SHADER,Ce))}finalizeGraphicsInitialization(){if(this.#a(),this.programInfo)return;if(!this.programStatus)throw Error(`No program status found! `+this.unitView.getPathString());let e=this.programStatus.getProgramErrors();if(e){e.detail&&console.warn(e.detail);let t=Error(`Cannot create shader program: `+e.message);throw t.view=this.unitView,t}this.programInfo=Eo(this.gl,this.programStatus.program),delete this.programStatus,this.viewUniformInfo=nl(this.gl,this.programInfo,`View`),this.#r=new Uint32Array(this.viewUniformInfo.array),this.markUniformInfo=nl(this.gl,this.programInfo,`Mark`),this.gl.useProgram(this.programInfo.program),Y(this.programInfo,{uSampleFacet:[0,1],uZero:0});for(let e of this.#e)e();this.#e=void 0}createMarkUniformSetter(e){let t=this.markUniformInfo.setters[e];if(!t)throw Error(`Uniform "${e}" not found int the Mark block!`);return e=>{t(e),this.markUniformsAltered=!0,this.unitView.context.animator.requestRender()}}registerMarkUniformValue(e,t,n=e=>e){let r=this.createMarkUniformSetter(e),i=n=>{if(n==null)throw Error(`Trying to set null/undefined value for uniform: ${e}${he(t)?`Expr: ${t.expr}`:``}`);r(n)};if(he(t)){let e,r=()=>i(n(e(null)));e=this.unitView.paramRuntime.watchExpression(t,r),r()}else i(n(t))}deleteGraphicsData(){let e=this.gl;this.vertexArrayInfo&&=(this.gl.bindVertexArray(null),e.deleteVertexArray(this.vertexArrayInfo.vertexArrayObject),void 0),this.bufferInfo&&=(Object.values(this.bufferInfo.attribs).forEach(e=>this.gl.deleteBuffer(e.buffer)),this.bufferInfo.indices&&this.gl.deleteBuffer(this.bufferInfo.indices),void 0)}dispose(){if(this.#t)return;this.#t=!0;for(let e of this.scaleResolutionDisposers)e();this.scaleResolutionDisposers.length=0,this.deleteGraphicsData(),this.viewUniformInfo&&(this.gl.deleteBuffer(this.viewUniformInfo.buffer),this.viewUniformInfo=void 0,this.#r=void 0,this.#i=void 0),this.markUniformInfo&&=(this.gl.deleteBuffer(this.markUniformInfo.buffer),void 0);let e=this.programInfo?.program??this.programStatus?.program;e&&this.gl.deleteProgram(e),this.programInfo=void 0,this.programStatus=void 0}#a(){if(this.#t)throw Error(`WebGL mark resources have been disposed.`)}updateBufferInfo(e){if(this.gl.bindVertexArray(null),this.bufferInfo&&e.allocatedVertices<=this.bufferInfo.allocatedVertices){this.bufferInfo.numElements=e.vertexCount;for(let[t,n]of Object.entries(e.arrays))n.data&&qt(this.gl,this.bufferInfo.attribs[t],n.data,0)}else{this.deleteGraphicsData(),this.bufferInfo={attribs:Kt(this.gl,e.arrays),numElements:e.vertexCount,allocatedVertices:e.allocatedVertices};for(let[t,n]of Object.entries(e.arrays))this.bytesPerElement.set(t,n.data.BYTES_PER_ELEMENT)}}get glHelper(){return this._glHelper}get rendererResources(){if(!this._rendererResources)throw Error(`WebGL renderer resources are not available.`);return this._rendererResources}get gl(){return this.glHelper.gl}isReady(){return!!(this.bufferInfo&&this.programInfo)}isPickingParticipant(){return this.mark.isPickingParticipant()}getDebugState(){return{markUniformsAltered:this.markUniformsAltered,vertexCount:this.bufferInfo?.numElements,allocatedVertices:this.bufferInfo?.allocatedVertices,rangeCount:this.rangeMap.size}}bindOrSetMarkUniformBlock(){this.markUniformsAltered?(xo(this.gl,this.programInfo,this.markUniformInfo),this.markUniformsAltered=!1):bo(this.gl,this.programInfo,this.markUniformInfo)}setOrderPass(e,t=!1){So(this.markUniformInfo,{uOrderMode:al[e]|(t?4:0)}),this.markUniformsAltered=!0}prepareRender(e){let t=this.glHelper,n=this.gl,r=this.programInfo.uniformSetters,i=[];i.push(()=>{this.vertexArrayInfo||=as(this.gl,this.programInfo,this.bufferInfo),n.useProgram(this.programInfo.program)}),i.push(...this.#n);for(let[e,n]of Object.entries(this.encoders)){if(n.scale&&C(n.scale.type)){let t=f(n.channelDef).resolutionChannel??e;if(!T(t))throw Error(`Categorical encoding requires a scale channel.`);let a=this.unitView.getScaleResolution(t),o=r[Ds+e];o&&i.push(()=>o(this.rendererResources.getCategoricalTexture(a)))}if(e===`x`||e===`y`){let t=r[`uGapCuts_`+e],n=r[`uGapCount_`+e],a=r[`uGapGeometry_`+e];if(t||n||a){let r=this.unitView.getScaleResolution(e),o=n||a?new Float32Array(4):void 0;i.push(()=>{if(t?.(this.rendererResources.getGapTexture(r)),o){let e=ys(r,o);n?.(e),a?.(o)}})}}let a=t.rangeTextures.get(n.scale),o=r[Es+e];a&&o&&i.push(()=>o(a))}i.push(...this.selectionTextureOps);let a=(e.picking??!1)&&this.isPickingParticipant();return i.push(()=>So(this.viewUniformInfo,{uViewOpacity:e.applyViewOpacity===!1?1:this.unitView.getEffectiveOpacity(),uPickingEnabled:a})),this.opaque||e.picking?i.push(()=>n.disable(n.BLEND)):i.push(()=>n.enable(n.BLEND)),i}prepareSampleFacetRendering(e){let t=e.sampleFacetRenderingOptions;if(t){let e=t.pixelToUnit,n=t.locSize.location*e,r=t.locSize.size*e;if(r<=0||n>1||n+r<0)return!1;let i=this.programInfo.uniformSetters.uSampleFacet;i&&this.gl.uniform2f(i.location,n,r)}return!0}render(e){}createRenderCallback(e,t){let n=this,r=t.orderPass,i=r?(i,a)=>{n.setOrderPass(r,t.secondOrderPass),n.bindOrSetMarkUniformBlock(),e(i,a)}:e,a,o=this.unitView.getScaleResolution(`x`)?.getScale(),s=o&&b(o.type),c=[`index`,`locus`].includes(o?.type)?-1:0,l=[0,0];a=e=>{if(s&&e.xIndex){let t=o.domain(),n=Math.abs(t[1]-t[0]),r=e.xIndex(t[0]+c-n,t[1]+n,l),a=r[0],s=r[1]-a;s>0&&i(a,s)}else i(e.offset,e.count)};let u=this.rangeMap.get(void 0),d=this.rangeMap.get(t.facetId);return function(){let e=u.count?u:d;e.count&&(!t.sampleFacetRenderingOptions||n.prepareSampleFacetRendering(t))&&a(e)}}setViewport(e,t,n,r,i,a=Ke){n=n.flatten();let o=this.gl,s=this.properties,c=a,l=a,u,d=ll(e,n,s.clip===`never`?void 0:r,!1),f=d.coords;if(d.requiresScissor){if(!f.isDefined())return!1;let r=[f.x,e.height-f.y2,f.width,f.height].map(e=>e*t),i=r.map(e=>Math.floor(e)),a=r[0]-i[0],s=r[1]-i[1];o.viewport(...i),o.scissor(...i),o.enable(o.SCISSOR_TEST),u={uViewOffset:[(n.x-f.x+c+a/t)/f.width,(f.y2-n.y2-l+s/t)/f.height],uViewScale:[n.width/f.width,n.height/f.height]}}else{if(!n.isDefined())return!1;o.viewport(0,0,Math.round(e.width*t),Math.round(e.height*t)),o.disable(o.SCISSOR_TEST),u={uViewOffset:[(n.x+c)/e.width,(e.height-n.y-l-n.height)/e.height],uViewScale:[n.width/e.width,n.height/e.height]}}So(this.viewUniformInfo,{...u,uViewportSize:[n.width,n.height],uLogicalVisibleRect:ul(n,i),uCullByVisibleRange:[+(s.cullByVisibleRange===!0||s.cullByVisibleRange===`x`),+(s.cullByVisibleRange===!0||s.cullByVisibleRange===`y`)],uDevicePixelRatio:t});let p=this.#r,m=this.#i;if(m){let e=0;for(;e<p.length&&p[e]===m[e];)e++;if(e===p.length)return bo(o,this.programInfo,this.viewUniformInfo),!0}return xo(o,this.programInfo,this.viewUniformInfo),m?m.set(p):this.#i=p.slice(),!0}},cl=class extends ge{constructor(){super([],JSON.stringify)}get(e){let t=super.get(e);return t===void 0&&(t={offset:0,count:0,xIndex:void 0},super.set(e,t)),t}migrateEntries(e){for(let[t,n]of this.entries())e.has(t)||(n.offset=0,n.count=0,n.xIndex=void 0);for(let[t,n]of e.entries())Object.assign(this.get(t),n)}};function ll(e,t,n,r=!0){if(!n||!n.clipX&&!n.clipY)return{requiresScissor:!1,coords:t};let i=r?t.intersect(n.rect):n.rect;return n.clipX||(i=i.modify({x:0,width:e.width})),n.clipY||(i=i.modify({y:0,height:e.height})),{requiresScissor:!0,coords:i.flatten()}}function ul(e,t){let n=t?.clipX?(t.rect.x-e.x)/e.width:0,r=t?.clipX?(t.rect.x2-e.x)/e.width:1;return[n,t?.clipY?(e.y2-t.rect.y2)/e.height:0,r,t?.clipY?(e.y2-t.rect.y)/e.height:1]}var dl=Math.PI/180,fl=1e-6,pl=1,ml=90,hl=[`triangle`,`open`],gl=[`inside`,`outside`],_l=class extends sl{getAttributes(){return[`uniqueId`,`x`,`x2`,`y`,`y2`,`xOffset`,`yOffset`,`x2Offset`,`y2Offset`,`fill`,`stroke`,`fillOpacity`,`strokeOpacity`,`strokeWidth`,`size`,`direction`]}initializeGraphics(){super.initializeGraphics(),this.createAndLinkShaders(Ac,jc,[Mc])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties;this.registerMarkUniformValue(`uHeadSlope`,e.headAngle,yl),this.registerMarkUniformValue(`uHeadNotchSlope`,e.headNotchAngle,yl),this.registerMarkUniformValue(`uHeadShape`,e.headShape,e=>vl(hl,e)),this.registerMarkUniformValue(`uMinSize`,e.minSize),this.registerMarkUniformValue(`uHeadWidth`,e.headWidth),this.registerMarkUniformValue(`uStartNotch`,e.startNotch),this.registerMarkUniformValue(`uMinStemLength`,e.minStemLength),this.registerMarkUniformValue(`uHeadSpacing`,e.headSpacing??-1,bl),this.registerMarkUniformValue(`uStem`,e.stem),this.registerMarkUniformValue(`uHeadPlacement`,e.headPlacement,e=>vl(gl,e))}updateGraphicsData(e){let t=e.getItemCount(),n=new Kc({encoders:this.encoders,attributes:this.getEncodingAttributes(),numItems:t});n.addReadout(e);let r=n.toArrays();this.rangeMap.migrateEntries(r.rangeMap),this.updateBufferInfo(r)}prepareRender(e){let t=super.prepareRender(e);return t.push(()=>this.bindOrSetMarkUniformBlock()),t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)),t}render(e){let t=this.gl;return this.createRenderCallback((e,n)=>{ko(t,this.vertexArrayInfo,t.TRIANGLE_STRIP,n,e)},e)}};function vl(e,t){let n=e.indexOf(t);if(n<0)throw Error(`Unsupported arrow mark value: ${t}`);return n}function yl(e){return Math.max(Math.tan(Math.min(Math.max(e,pl),ml)*dl),fl)}function bl(e){return e??-1}var xl=`flat out vec4 vColor;
flat out vec4 vOrthogonalEndpoints;
flat out int vOrthogonalPart;
out vec2 vOrthogonalPosition;

/** Stroke width */
flat out float vSize;

/** The distance from the line center to the direction of normal in pixels */
out float vNormalLengthInPixels;

flat out float vGamma;

// Centerline distance from the rendered endpoint baseline; negative disables fading.
out float vFadeDistance;

const int SHAPE_ARC = 0;
const int SHAPE_DOME = 1;
const int SHAPE_DIAGONAL = 2;
const int SHAPE_LINE = 3;
const int ORIENT_VERTICAL = 0;
const int ORIENT_HORIZONTAL = 1;

float distanceFromLine(vec2 pointOnLine1, vec2 pointOnLine2, vec2 point) {
    vec2 a = point - pointOnLine1;
    vec2 b = pointOnLine2 - pointOnLine1;
    vec2 proj = dot(a, b) / dot(b, b) * b;
    return length(a - proj);
}

bool isInsideViewport(vec2 point, float marginFactor) {
    vec2 margin = uViewportSize * vec2(marginFactor);
    return point.x >= -margin.x
        && point.x <= uViewportSize.x + margin.x
        && point.y >= -margin.y
        && point.y <= uViewportSize.y + margin.y;
}

float inverseSmoothstep(float t) {
    t = clamp(t, 0.0, 1.0);
    // The chord-axis coordinate of ARC/DOME follows the smoothstep curve.
    return 0.5 - sin(asin(1.0 - 2.0 * t) / 3.0);
}

/**
 * Remaps the parameter t to concentrate vertices to the part that is visible in the viewport.
 * This keeps the tightly bent endpoints smooth even when zooming in very close.
 */
float remapVisibleChordParameter(
    float stripT,
    float chordStart,
    float chordEnd,
    float viewportLength
) {
    // Concentrate samples in the viewport-visible chord interval without dropping the rest.
    float chordMin = min(chordStart, chordEnd);
    float chordMax = max(chordStart, chordEnd);
    float chordSpan = chordMax - chordMin;

    if (chordSpan <= 0.0) {
        return 0.0;
    }

    float visibleChordMin = max(chordMin, 0.0);
    float visibleChordMax = min(chordMax, viewportLength);

    if (visibleChordMax <= visibleChordMin) {
        return stripT;
    }

    float visibleTMin = inverseSmoothstep((visibleChordMin - chordMin) / chordSpan);
    float visibleTMax = inverseSmoothstep((visibleChordMax - chordMin) / chordSpan);
    float visibleTSpan = visibleTMax - visibleTMin;
    float offscreenTSpan = visibleTMin + (1.0 - visibleTMax);

    if (offscreenTSpan <= 0.0) {
        return stripT;
    }

    float visibleShare = clamp(0.75 + (1.0 - visibleTSpan) * 0.2, 0.75, 0.95);
    float offscreenShare = 1.0 - visibleShare;
    float leftShare = offscreenShare * visibleTMin / offscreenTSpan;
    float rightShare = offscreenShare * (1.0 - visibleTMax) / offscreenTSpan;

    if (stripT <= leftShare) {
        return leftShare > 0.0 ? mix(0.0, visibleTMin, stripT / leftShare) : visibleTMin;
    }

    float visibleStart = leftShare;
    float visibleEnd = visibleStart + visibleShare;

    if (stripT <= visibleEnd) {
        return visibleShare > 0.0
            ? mix(visibleTMin, visibleTMax, (stripT - visibleStart) / visibleShare)
            : visibleTMin;
    }

    return rightShare > 0.0
        ? mix(visibleTMax, 1.0, (stripT - visibleEnd) / rightShare)
        : visibleTMax;
}

void clampChordToViewport(inout vec2 p1, inout vec2 p4, inout float chordLength) {
    if (chordLength > uMaxChordLength) {
        vec2 chordVector = p4 - p1;
        vec2 unitChordVector = normalize(chordVector);

        if (isInsideViewport(p1, 2.0)) {
            chordLength = uMaxChordLength;
            p4 = p1 + unitChordVector * uMaxChordLength;
        } else if (isInsideViewport(p4, 2.0)) {
            chordLength = uMaxChordLength;
            p1 = p4 - unitChordVector * uMaxChordLength;
        }
    }
}

void clampDomeApex(inout vec2 p1, inout vec2 p4, int orient) {
    if (orient == ORIENT_VERTICAL) {
        if (p4.x > 0.0) {
            p1.x = max(p1.x, -p4.x);
        }
        if (p1.x < uViewportSize.x) {
            p4.x = min(p4.x, 2.0 * uViewportSize.x - p1.x);
        }
    } else {
        if (p4.y > 0.0) {
            p1.y = max(p1.y, -p4.y);
        }
        if (p1.y < uViewportSize.y) {
            p4.y = min(p4.y, 2.0 * uViewportSize.y - p1.y);
        }
    }
}

void main(void) {
#pragma orderGuard

    float pixelSize = 1.0 / uDevicePixelRatio;
    float opacity = getScaled_opacity() * uViewOpacity;

    // The bezier's control points
    vec2 p1, p2, p3, p4;

    vec2 a = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x(), getScaled_y())),
        vec2(getScaled_xOffset(), getScaled_yOffset())
    )) * uViewportSize;
    vec2 b = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x2(), getScaled_y2())),
        vec2(getScaled_x2Offset(), getScaled_y2Offset())
    )) * uViewportSize;

    if (uShape == SHAPE_ORTHOGONAL && all(equal(a, b))) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }

#if defined(CLAMP_X) || defined(CLAMP_Y)
    if (all(equal(a, b))) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }
#endif

    if (uShape <= SHAPE_DOME) {
        if (uShape == SHAPE_DOME) {
            vec2 height = vec2(0.0);
            if (uOrient == ORIENT_VERTICAL) {
                p1 = vec2(min(a.x, b.x), b.y);
                p4 = vec2(max(a.x, b.x), b.y);
                height = vec2(0.0, a.y - b.y);

                float chordLength = length(p4 - p1);
                clampChordToViewport(p1, p4, chordLength);
                if (uClampApex) {
                    clampDomeApex(p1, p4, ORIENT_VERTICAL);
                }

            } else {
                p1 = vec2(b.x, min(a.y, b.y));
                p4 = vec2(b.x, max(a.y, b.y));
                height = vec2(a.x - b.x, 0.0);

                float chordLength = length(p4 - p1);
                clampChordToViewport(p1, p4, chordLength);
                if (uClampApex) {
                    clampDomeApex(p1, p4, ORIENT_HORIZONTAL);
                }
            }

            vec2 controlOffset = height / 0.75;
            p2 = p1 + controlOffset;
            p3 = p4 + controlOffset;

        } if (uShape == SHAPE_ARC) {
            p1 = a;
            p4 = b;

            vec2 chordVector = p4 - p1;
            vec2 unitChordVector = normalize(chordVector);
            vec2 chordNormal = vec2(-unitChordVector.y, unitChordVector.x);
            float chordLength = length(chordVector);
            clampChordToViewport(p1, p4, chordLength);

            float height = max(
                chordLength / 2.0 * uArcHeightFactor,
                uMinArcHeight
            );

            // This is a bit poor approximation of a circular arc, but it's probably enough for most purposes.
            // TODO: Consider a more sophisticated approach: https://stackoverflow.com/a/44829356/1547896
            vec2 controlOffset = chordNormal * (uFlipArc ? -height : height) / 0.75;
            p2 = p1 + controlOffset;
            p3 = p4 + controlOffset;
        }

    } else if (uShape == SHAPE_DIAGONAL) {
        if (uOrient == ORIENT_VERTICAL) {
            p1 = a;
            p2 = vec2(a.x, (a.y + b.y) / 2.0);
            p3 = vec2(b.x, (a.y + b.y) / 2.0);
            p4 = b;
        } else {
            p1 = a;
            p2 = vec2((a.x + b.x) / 2.0, a.y);
            p3 = vec2((a.x + b.x) / 2.0, b.y);
            p4 = b;
        }
    } else if (uShape == SHAPE_LINE) {
        p1 = a;
        p2 = (a + b) / 2.0;
        p3 = p2;
        p4 = b;
    }

    vec2 strip = vec2(
        float(gl_VertexID / 2) / float(uSegmentBreaks),
        float(gl_VertexID % 2) - 0.5
    );

    float t = strip.x;

    if (uShape == SHAPE_DOME) {
        if (uOrient == ORIENT_VERTICAL) {
            t = remapVisibleChordParameter(strip.x, p1.x, p4.x, uViewportSize.x);
        } else {
            t = remapVisibleChordParameter(strip.x, p1.y, p4.y, uViewportSize.y);
        }
    } else if (uShape == SHAPE_ARC) {
        if (a.y == b.y) {
            t = remapVisibleChordParameter(strip.x, p1.x, p4.x, uViewportSize.x);
        } else if (a.x == b.x) {
            t = remapVisibleChordParameter(strip.x, p1.y, p4.y, uViewportSize.y);
        }
    }

    vec2 p;
    vec2 normal;
    if (uShape == SHAPE_ORTHOGONAL) {
        p = a;
        normal = vec2(0.0);
    } else {
        // de Casteljau evaluation keeps the cubic stable for long chords.
        vec2 q1 = mix(p1, p2, t);
        vec2 q2 = mix(p2, p3, t);
        vec2 q3 = mix(p3, p4, t);
        vec2 r1 = mix(q1, q2, t);
        vec2 r2 = mix(q2, q3, t);
        p = mix(r1, r2, t);
        vec2 tangent = normalize(3.0 * (r2 - r1));
        normal = vec2(-tangent.y, tangent.x);
    }

    float size = getScaled_size();

    // Avoid artifacts in very thin lines by clamping the size and adjusting opacity respectively
    if (size < pixelSize) {
        opacity *= size / pixelSize;
        size = pixelSize;
    }

    // Handle minimum picking size or add an extra pixel to the stroke width to accommodate edge antialiasing
    float paddedSize = uPickingEnabled
        ? max(size, uMinPickingSize)
        : size + pixelSize;

    vNormalLengthInPixels = strip.y * paddedSize;
    
    vFadeDistance = -1.0;
    if ((uShape == SHAPE_ARC || uShape == SHAPE_DOME) &&
        uArcFadingDistance[0] > 0.0 &&
        uArcFadingDistance[1] > 0.0
#ifdef CONDITIONAL_ORDER
        && (!uNoFadingOnSecondPass || (uOrderMode & 4) == 0)
#endif
        )
    {
        vFadeDistance = distanceFromLine(p1, p4, p);
        // Keep fully faded triangles collapsed to avoid fragment processing.
        if (1.0 - smoothstep(uArcFadingDistance[0], uArcFadingDistance[1], vFadeDistance) <= 0.0) {
            vNormalLengthInPixels = 0.0;
        }
    }

    vOrthogonalEndpoints = vec4(a, b);
    vOrthogonalPart = 0;
    if (uShape == SHAPE_ORTHOGONAL) {
        // Three small quads, joined by degenerate triangles, keep fill work
        // proportional to stroke area even for long, widely separated legs.
        vOrthogonalPart = (gl_VertexID + 1) / 6;
        int corner = clamp((gl_VertexID + 1) % 6 - 1, 0, 3);
        float width = uPickingEnabled ? max(size, uMinPickingSize) : size;
        vec4 bounds = orthogonalBounds(vOrthogonalPart, a, b, width * 0.5);
        if (all(greaterThan(bounds.zw, bounds.xy))) {
            bounds += vec4(-pixelSize, -pixelSize, pixelSize, pixelSize);
        }
        p = mix(bounds.xy, bounds.zw, vec2(corner % 2, corner / 2));
    } else {
        p += normal * vNormalLengthInPixels;
    }
    vOrthogonalPosition = p;

    gl_Position = pixelsToNdc(p);

    vec4 color = getScaled_color();

    vColor = premultiplyColor(color, opacity);

    vGamma = getGammaForColor(color.rgb);

    vSize = uShape == SHAPE_ORTHOGONAL
        ? (uPickingEnabled ? max(size, uMinPickingSize) : size) : paddedSize;

    setupPicking();
}
`,Sl=`flat in vec4 vColor;
flat in vec4 vOrthogonalEndpoints;
flat in int vOrthogonalPart;
in vec2 vOrthogonalPosition;
flat in float vSize;
in float vNormalLengthInPixels;
flat in float vGamma;
in float vFadeDistance;

out lowp vec4 fragColor;

void main(void) {
    float dpr = uDevicePixelRatio;

    float distance = abs(vNormalLengthInPixels);
    float opacity = clamp(((vSize / 2.0 - distance) * dpr), 0.0, 1.0);

    if (uShape == SHAPE_ORTHOGONAL) {
        float nearest = 1e20;
        float coverageDistance = 1e20;
        int owner = 0;
        for (int part = 0; part < 4; part++) {
            float d = orthogonalDistance(vOrthogonalPosition,
                orthogonalBounds(part, vOrthogonalEndpoints.xy, vOrthogonalEndpoints.zw, vSize * 0.5));
            if (part < 3 && d < nearest) { nearest = d; owner = part; }
            coverageDistance = min(coverageDistance, d);
        }
        // Only one quad shades a pixel, including where short legs overlap.
        if (owner != vOrthogonalPart) discard;
        opacity = clamp((uPickingEnabled ? 0.0 : 0.5) - coverageDistance * dpr, 0.0, 1.0);
    }
    opacity = pow(opacity, vGamma);

    if (vFadeDistance >= 0.0) {
        opacity *= 1.0 - smoothstep(uArcFadingDistance[0], uArcFadingDistance[1], vFadeDistance);
    }
    if (opacity <= 0.0) {
        discard;
    }

    fragColor = vColor * opacity;

    if (uPickingEnabled) {
        fragColor = vPickingColor;
    }
}
`,Cl=`layout(std140) uniform Mark {
    uniform float uArcHeightFactor;
    uniform bool uFlipArc;

    /** Make very small arcs visible */
    uniform float uMinArcHeight;

    /** The minimum stroke width in pixels when rendering into the picking buffer */
    uniform float uMinPickingSize;

    uniform int uShape;
    uniform int uOrient;
    uniform bool uClampApex;

    // In pixels
    uniform float uMaxChordLength;
    // In pixels
    uniform vec2 uArcFadingDistance;
    uniform bool uNoFadingOnSecondPass;

    uniform int uSegmentBreaks;

#pragma markUniforms
};

const int SHAPE_ORTHOGONAL = 4;

// Butt rectangles, the outer miter quadrant, and an interior rectangle for
// continuous antialiasing across their shared boundaries. The interior is
// already covered by the first three and needs no separate draw geometry.
vec4 orthogonalBounds(int part, vec2 a, vec2 b, float h) {
    vec2 c = uOrient == 1 ? vec2(a.x, b.y) : vec2(b.x, a.y);
    vec2 first = c - a;
    vec2 second = b - c;
    bool hasFirst = any(notEqual(first, vec2(0.0)));
    bool hasSecond = any(notEqual(second, vec2(0.0)));
    if (part < 2) {
        vec2 start = part == 0 ? a : c;
        vec2 end = part == 0 ? c : b;
        if (all(equal(start, end))) return vec4(c, c);
        vec2 pad = vec2(start.x == end.x ? h : 0.0, start.y == end.y ? h : 0.0);
        return vec4(min(start, end) - pad, max(start, end) + pad);
    }
    if (!hasFirst || !hasSecond) return vec4(c, c);
    vec2 t1 = sign(first);
    vec2 t2 = sign(second);
    if (part == 2) {
        vec2 outer = c + (t1 - t2) * h;
        return vec4(min(c, outer), max(c, outer));
    }
    float l1 = abs(first.x) + abs(first.y);
    float l2 = abs(second.x) + abs(second.y);
    vec2 low = c - t1 * min(l1, h) - t2 * h;
    vec2 high = c + t1 * h + t2 * min(l2, h);
    return vec4(min(low, high), max(low, high));
}

float orthogonalDistance(vec2 p, vec4 bounds) {
    if (any(lessThanEqual(bounds.zw, bounds.xy))) return 1e20;
    vec2 distance = max(bounds.xy - p, p - bounds.zw);
    return max(distance.x, distance.y);
}
`,wl=[`arc`,`dome`,`diagonal`,`line`,`orthogonal`],Tl=[`vertical`,`horizontal`],El=class extends sl{constructor(e,t,n){super(e,t,n),this._baseInstanceExt=void 0}getAttributes(){return[`uniqueId`,`x`,`x2`,`y`,`y2`,`xOffset`,`yOffset`,`x2Offset`,`y2Offset`,`size`,`color`,`opacity`]}initializeGraphics(){super.initializeGraphics(),this._baseInstanceExt=this.gl.getExtension(`WEBGL_draw_instanced_base_vertex_base_instance`),this.createAndLinkShaders(xl,Sl,[Cl])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties;this.registerMarkUniformValue(`uArcFadingDistance`,e.arcFadingDistance,e=>e||[0,0]),this.registerMarkUniformValue(`uArcHeightFactor`,e.arcHeightFactor),this.registerMarkUniformValue(`uMinArcHeight`,e.minArcHeight),this.registerMarkUniformValue(`uFlipArc`,ue(this.mark.unitView)===`down`),this.registerMarkUniformValue(`uMinPickingSize`,e.minPickingSize),this.registerMarkUniformValue(`uShape`,e.linkShape,e=>wl.indexOf(e)),this.registerMarkUniformValue(`uOrient`,e.orient,e=>Tl.indexOf(e)),this.registerMarkUniformValue(`uClampApex`,e.clampApex,e=>!!e),this.registerMarkUniformValue(`uMaxChordLength`,e.maxChordLength),this.registerMarkUniformValue(`uSegmentBreaks`,e.segments,e=>e),this.registerMarkUniformValue(`uNoFadingOnSecondPass`,e.noFadingOnSecondPass,e=>!!e)}updateGraphicsData(e){let t=e.getItemCount(),n=new Jc({encoders:this.encoders,attributes:this.getEncodingAttributes(),numItems:t});n.addReadout(e);let r=n.toArrays();this.rangeMap.migrateEntries(r.rangeMap),this.arrays=Object.fromEntries(Object.entries(r.arrays).map(([e,t])=>[e,{...t,data:void 0}])),this.updateBufferInfo(r)}prepareRender(e){let t=super.prepareRender(e);return t.push(()=>this.bindOrSetMarkUniformBlock()),this._baseInstanceExt?t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)):t.push(()=>this.gl.bindVertexArray(null)),t}render(e){let t=this.gl,n=()=>this.markUniformInfo.uniforms.uShape[0]==wl.indexOf(`orthogonal`)?16:(this.markUniformInfo.uniforms.uSegmentBreaks[0]+1)*2;return this._baseInstanceExt?this.createRenderCallback((e,r)=>{this._baseInstanceExt.drawArraysInstancedBaseInstanceWEBGL(t.TRIANGLE_STRIP,0,n(),r,e)},e):this.createRenderCallback((e,r)=>{for(let t of Object.entries(this.bufferInfo.attribs)){let[n,r]=t;r.buffer&&r.numComponents&&r.divisor&&(r.offset=e*this.arrays[n].numComponents*this.bytesPerElement.get(n))}X(t,this.programInfo,this.bufferInfo),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,n(),r)},e)}},Dl=`flat out float vRadius;
flat out float vRadiusWithPadding;
flat out lowp vec4 vFillColor;
flat out lowp vec4 vStrokeColor;
flat out lowp float vOpacityFactor;
flat out lowp float vShape;
flat out lowp float vHalfStrokeWidth;
flat out mat2 vRotationMatrix;

// Copypaste from fragment shader
const float CIRCLE = 0.0;
const float SQUARE = 1.0;
const float CROSS = 2.0;
const float DIAMOND = 3.0;
const float TRIANGLE_UP = 4.0;
const float TRIANGLE_RIGHT = 5.0;
const float TRIANGLE_DOWN = 6.0;
const float TRIANGLE_LEFT = 7.0;
const float TICK_UP = 8.0;
const float TICK_RIGHT = 9.0;
const float TICK_DOWN = 10.0;
const float TICK_LEFT = 11.0;
const float X = 12.0;
const float PLUS = 13.0;

// TODO: Move this into common.glsl or something
vec2 getDxDy() {
#if defined(dx_DEFINED) || defined(dy_DEFINED)
    return vec2(getScaled_dx(), getScaled_dy()) / uViewportSize;
#else
    return vec2(0.0, 0.0);
#endif
}

void main(void) {
#pragma orderGuard

    float shapeAngle = 0.0;

    float score = getScaled_semanticScore();
    bool allowSelected = score >= uSelectedSemanticThreshold ||
        (isinf(uSelectedSemanticThreshold) && uSelectedSemanticThreshold < 0.0);
    if (!(score >= uSemanticThreshold || (allowSelected && isDatumSelected()))) {
        gl_PointSize = 0.0;
        // Place the vertex outside the viewport. The default (0, 0) makes this super-slow
        // on Apple Silicon. Probably related to the tile-based GPU architecture.
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        // Exit early. MAY prevent some unnecessary calculations.
        return;
    }

    float size = getScaled_size();
    vec2 pos = vec2(getScaled_x(), getScaled_y());
#if defined(CLAMP_X) || defined(CLAMP_Y)
    // Positional aliases retain their pixel size in a clamped sample facet.
    vec2 placed = applySampleFacet(pos) + getDxDy();
#else
    vec2 placed = applySampleFacet(pos + getDxDy());
#endif
    vec2 facetedPos = clampPosition(applyOffset(
        placed,
        vec2(getScaled_xOffset(), getScaled_yOffset())
    ));

#ifdef VISIBLE_RANGE_CULLING
    if (isOutsideVisibleRange(facetedPos)) {
        gl_PointSize = 0.0;
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }
#endif

    gl_Position = unitToNdc(facetedPos);

    float strokeWidth = getScaled_strokeWidth();
    vec4 strokeColor = getScaled_stroke();
    float strokeOpacity = getScaled_strokeOpacity() * strokeColor.a;
    vShape = getScaled_shape();

    // Line-only shapes use their width even when the stroke falls back to the
    // fill color. An invisible stroke must not inset other filled shapes.
    bool lineShape = vShape == X || vShape == PLUS;
    if (strokeOpacity <= 0.0 && !lineShape) {
        strokeWidth = 0.0;
    }

    float align = lineShape ? (uInwardStroke ? 0.0 : 1.0) : uStrokeAlign;
    float diameter = sqrt(size) * uScaleFactor;

    // Clamp minimum size and adjust opacity instead. Yields more pleasing result,
    // no flickering etc.
    float opacity = uViewOpacity;
	if (strokeWidth <= 0.0 || align == 0.0) {
		float minDiameter = 1.0 / uDevicePixelRatio;
		if (diameter < minDiameter) {
			// We do some "cheap" gamma correction here. It breaks on dark background, though.
			// First we take a square of the size and then apply "gamma" of 1.5.
			opacity *= pow(diameter / minDiameter, 2.5);
			diameter = minDiameter;
		}
	}

	float fillOpa = getScaled_fillOpacity();
	float strokeOpa = strokeOpacity;
    vOpacityFactor = opacity;

	// Circle doesn't have sharp corners. Do some special optimizations to minimize the point size.
	bool circle = vShape == 0.0;

    if (vShape > TICK_UP && vShape <= TICK_LEFT) {
        shapeAngle = (vShape - TICK_UP) * 90.0;
        vShape = TICK_UP;
    } else if (vShape > TRIANGLE_UP && vShape <= TRIANGLE_LEFT) {
        shapeAngle = (vShape - TRIANGLE_UP) * 90.0;
        vShape = TRIANGLE_UP;
    } else if (vShape == X) {
        // The x shape reuses the perpendicular stroke geometry of plus.
        shapeAngle = -45.0;
    }

	float angleInDegrees = getScaled_angle();
	float angle = -(shapeAngle + angleInDegrees) * PI / 180.0;
    float sinTheta = sin(angle);
    float cosTheta = cos(angle);
    vRotationMatrix = mat2(cosTheta, sinTheta, -sinTheta, cosTheta);

    // Not needed if we would draw rotated quads instead of gl.POINTS
	float roomForRotation = circle ? 1.0 : sin(mod(angle, PI / 2.0) + PI / 4.0) / sin(PI / 4.0);

    bool triangle = vShape == TRIANGLE_UP;
    // At a 60-degree corner, the stroke and its antialiased edge reach twice
    // their outward width. Reserve that distance on both axes for rotation.
    float aaPadding = (triangle && align > 0.0 && strokeWidth > 0.0 ? 2.0 : 1.0) / uDevicePixelRatio;
	float rotationPadding = (diameter * roomForRotation) - diameter;
    float strokePaddingFactor = circle ? 1.0 : (triangle ? 2.0 : sqrt(3.0));
    float strokePadding = strokeWidth * strokePaddingFactor * align;
	float padding = rotationPadding + strokePadding + aaPadding;

    gl_PointSize = max(
        (diameter + padding),
        uPickingEnabled ? uMinPickingSize : 0.0
    ) * uDevicePixelRatio;

	vRadius = diameter / 2.0;
	vRadiusWithPadding = vRadius + padding / 2.0;

    vHalfStrokeWidth = strokeWidth / 2.0;

    vFillColor = premultiplyColor(getScaled_fill(), fillOpa);
    vStrokeColor = premultiplyColor(vec4(strokeColor.rgb, 1.0), strokeOpa);

    setupPicking();
}
`,Ol=`const lowp vec4 white = vec4(1.0);
const lowp vec4 black = vec4(0.0, 0.0, 0.0, 1.0);

flat in float vRadius;
flat in float vRadiusWithPadding;

flat in lowp vec4 vFillColor;
flat in lowp vec4 vStrokeColor;
flat in lowp float vOpacityFactor;
flat in lowp float vShape;
flat in lowp float vHalfStrokeWidth;

flat in mat2 vRotationMatrix;

out lowp vec4 fragColor;

// Copypaste from vertex shader
const float CIRCLE = 0.0;
const float SQUARE = 1.0;
const float CROSS = 2.0;
const float DIAMOND = 3.0;
const float TRIANGLE_UP = 4.0;
const float TICK_UP = 8.0;
const float X = 12.0;
const float PLUS = 13.0;

// The distance functions are inspired by:
// http://www.iquilezles.org/www/articles/distfunctions2d/distfunctions2d.htm
// However, these are not true distance functions, because the corners need to be sharp.

float circle(vec2 p, float r) {
    return length(p) - r;
}

float square(vec2 p, float r) {
    p = abs(p);
    return max(p.x, p.y) - r;
}

float tickUp(vec2 p, float r) {
    float halfR = r * 0.5;
    p.y += halfR;
    p = abs(p);
    return max(p.x - r * 0.15, p.y - halfR);
}

float equilateralTriangle(vec2 p, float r) {
    p.y = -p.y;
    float k = sqrt(3.0);
    float kr = k * r;
    p.y -= kr / 2.0;
    return max((abs(p.x) * k + p.y) / 2.0, -p.y - kr);
}

float crossShape(vec2 p, float r, float armHalfWidth) {
    p = abs(p);

    vec2 b = vec2(armHalfWidth, r);
    vec2 v = abs(p) - b.xy;
    vec2 h = abs(p) - b.yx;
    return min(max(v.x, v.y), max(h.x, h.y));
}

float diamond(vec2 p, float r) {
    p = abs(p);
    return (max(abs(p.x - p.y), abs(p.x + p.y)) - r) / sqrt(2.0);
}

void main() {
    float d;
    bool lineShape = false;

	/** Normalized point coord */
    vec2 p = vRotationMatrix * (2.0 * gl_PointCoord - 1.0) * vRadiusWithPadding;
    float r = vRadius;

    // We could also use textures here. Could even be faster, because we have plenty of branching here.
    if (vShape == CIRCLE) {
        d = circle(p, r);

    } else if (vShape == SQUARE) {
        d = square(p, r);

    } else if (vShape == CROSS) {
        d = crossShape(p, r, r * 0.4);

    } else if (vShape == DIAMOND) {
        d = diamond(p, r);

    } else if (vShape == TRIANGLE_UP) {
        d = equilateralTriangle(p, r);

    } else if (vShape == TICK_UP) {
        d = tickUp(p, r);

    } else if (vShape == X || vShape == PLUS) {
        float lineLength = vShape == X ? r * sqrt(2.0) : r;
        d = crossShape(p, lineLength, vHalfStrokeWidth);
        lineShape = true;

    } else {
        d = 0.0;
    }

	if (!uPickingEnabled) {
		lowp vec4 fillColor = lineShape
            ? (vStrokeColor.a > 0.0 ? vStrokeColor : vFillColor)
            : mix(vFillColor, white * vFillColor.a, -d * uGradientStrength / max(vRadius, 0.0001));

        float fillCoverage = distanceToRatio(-d);
        fragColor = fillColor * fillCoverage;
        if (!lineShape && vHalfStrokeWidth > 0.0) {
            float innerWidth = (2.0 - uStrokeAlign) * vHalfStrokeWidth;
            float innerCoverage = distanceToRatio(-d - innerWidth);
            float outerCoverage = distanceToRatio(vHalfStrokeWidth * uStrokeAlign - d);
            fragColor = innerCoverage * fillColor
                + (fillCoverage - innerCoverage) * (vStrokeColor + (1.0 - vStrokeColor.a) * fillColor)
                + (outerCoverage - fillCoverage) * vStrokeColor;
        }
        fragColor *= vOpacityFactor;

	} else if (d - (lineShape ? 0.0 : max(1.0, uStrokeAlign) * vHalfStrokeWidth) <= 0.0) {
        fragColor = vPickingColor;

	} else {
		discard;
    }
}
`,kl=`layout(std140) uniform Mark {
    uniform float uStrokeAlign;
    uniform bool uInwardStroke; // Legacy sizing of stroke-only points.

    /** The minimum point size in pixels when rendering into the picking buffer */
    uniform float uMinPickingSize;

    /** Scale factor for geometric zoom */
    uniform mediump float uScaleFactor;

    uniform mediump float uZoomLevel;
    uniform highp float uSemanticThreshold;
    uniform highp float uSelectedSemanticThreshold;

    uniform mediump float uGradientStrength;

#pragma markUniforms
};
`,Al=class extends sl{getAttributes(){return[`uniqueId`,`x`,`y`,`xOffset`,`yOffset`,`size`,`semanticScore`,`shape`,`strokeWidth`,`dx`,`dy`,`fill`,`stroke`,`fillOpacity`,`strokeOpacity`,`angle`]}initializeGraphics(){super.initializeGraphics(),this.createAndLinkShaders(Dl,Ol,[kl])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties,t=this.mark;this.registerMarkUniformValue(`uStrokeAlign`,t.strokeAlignSource,ke),this.registerMarkUniformValue(`uInwardStroke`,e.inwardStroke,e=>!!e),this.registerMarkUniformValue(`uGradientStrength`,e.fillGradientStrength),this.registerMarkUniformValue(`uMinPickingSize`,e.minPickingSize)}updateGraphicsData(e){let t=e.getItemCount(),n=new qc({encoders:this.encoders,attributes:this.getEncodingAttributes(),numItems:t});n.addReadout(e);let r=n.toArrays();this.rangeMap.migrateEntries(r.rangeMap),this.updateBufferInfo(r)}#e(){let e=2**(this.properties.geometricZoomBound||0);return Math.min(1,this.unitView.getZoomLevel()/e)**(1/3)}prepareRender(e){let t=super.prepareRender(e),n=this.mark;return t.push(()=>{So(this.markUniformInfo,{uScaleFactor:this.#e(),uSemanticThreshold:n.getSemanticThreshold(),uSelectedSemanticThreshold:n.getSemanticThreshold(`selected`)}),this.markUniformsAltered=!0}),t.push(()=>this.bindOrSetMarkUniformBlock()),t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)),t}render(e){let t=this.gl;return this.createRenderCallback((e,n)=>{n&&ko(t,this.vertexArrayInfo,t.POINTS,n,e)},e)}},jl=`precision highp float;

uniform vec2 uTarget;
uniform vec4 uRect;
uniform vec2 uTriangle; // Baseline in target pixels, signed axis direction.

void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    vec2 pixel = mix(uRect.xy, uRect.zw, corner);
    if (uTriangle.y != 0.0) {
        pixel = vec2(0.5 * (pixel.x + pixel.y),
            uTriangle.x + uTriangle.y * 0.5 * (pixel.x - pixel.y));
    }
    vec2 unit = pixel / uTarget;
    gl_Position = vec4(unit * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}
`,Ml=`uniform vec2 uTarget;
uniform vec4 uAnchor; // Pixel coordinates in xy, cell indices in zw.
uniform vec2 uCellsPerPixel;
uniform float uOpacity;
uniform vec2 uTriangle;
uniform vec4 uTriangleClip;
uniform bool uPicking;
uniform vec4 uPickColor;

out vec4 fragColor;

ivec2 cellAt(vec2 offset, ivec2 lastCell) {
    return clamp(ivec2(uAnchor.zw) + ivec2(floor(offset)), ivec2(0), lastCell);
}

vec4 sampleRow(ivec2 firstCell, int secondColumn, float weight) {
    vec4 first = sampleCell(firstCell);
    if (firstCell.x == secondColumn) return first;
    return mix(first, sampleCell(ivec2(secondColumn, firstCell.y)), weight);
}

void main() {
    vec2 pixel = vec2(gl_FragCoord.x, uTarget.y - gl_FragCoord.y);
    ivec2 lastCell = textureSize(uCells, 0) - 1;
    if (uTriangle.y != 0.0) {
        if (any(lessThan(pixel, uTriangleClip.xy)) || any(greaterThanEqual(pixel, uTriangleClip.zw))) discard;
        float separation = (pixel.y - uTriangle.x) * uTriangle.y;
        pixel = pixel.x + vec2(separation, -separation);
    }
    vec2 center = (pixel - uAnchor.xy) * uCellsPerPixel;
    if (uPicking || uTriangle.y != 0.0) {
        vec4 color = sampleCell(cellAt(center, lastCell)) * uOpacity;
        if (uPicking && !(color.a > 0.0)) discard;
        fragColor = uPicking ? uPickColor : color;
        return;
    }
    vec2 width = abs(uCellsPerPixel);

    // Split each pixel footprint at the nearest grid line and sample each
    // piece at its midpoint. Equal texel coordinates collapse to one fetch.
    vec2 weight = clamp(0.5 + (center - round(center)) / width, 0.0, 1.0);
    vec2 halfWidth = 0.5 * width;
    ivec2 first = cellAt(center - halfWidth * weight, lastCell);
    ivec2 second = cellAt(center + halfWidth * (1.0 - weight), lastCell);

    vec4 shaded = sampleRow(first, second.x, weight.x);
    if (first.y != second.y) {
        shaded = mix(shaded, sampleRow(ivec2(first.x, second.y), second.x, weight.x), weight.y);
    }
    fragColor = shaded * uOpacity;
}
`;function Nl(e){let{direct:t,type:n}=e.getCellBinding();return t||n!==`quantitative`?`uint`:`float`}function Pl(e,t,n){let{channel:r}=e.getCellBinding(),i=r===`opacity`,{domainUniform:a,domainUniformName:o,rangeUniform:s,glsl:c}=zs(r,t,e.encoding[r]),l=Nl(e),u=l===`uint`,d=[`log`,`sequential-log`].includes(t?.type),f=d&&`clamp`in t&&t.clamp(),p=e=>`
    if (isnan(value) || isinf(value)) return ${e};
    ${f?`value = clampToRange(value, vec2(${o}[0], ${o}[${o}.length() - 1]));`:``}
    ${d?`if (value == 0.0 || sign(value) != sign(${o}[0])) return ${e};`:``}`,m=i?`
float cellOpacity(float value) {
    ${p(`0.0`)}
    return clamp(scale_opacity(value), 0.0, 1.0);
}`:`
vec4 cellColor(${l} value) {
    ${u?``:p(`vec4(0.0)`)}
    return scale_color(value);
}`;return`
precision highp float;
precision highp int;
uniform highp ${u?`usampler2D`:`sampler2D`} uCells;
${Qc}
${a?`uniform `+a:``}
${s??``}
${c}

${m}
${n?.source??``}

vec4 sampleCell(ivec2 cell) {
    ${l} value = texelFetch(uCells, cell, 0).r;
    vec4 color = ${n?.hasColor?`rasterColor(cell, value)`:`cellColor(value)`};
    ${n?.hasOpacity?`color.a *= rasterOpacity(cell, value);`:i?`color.a *= cellOpacity(value);`:``}
    return vec4(color.rgb * color.a, color.a);
}
${Ml}`}function Fl(e,t,n,r){let i=e.getCellPaintPlan();if(!i)return;let{color:a,opacity:o,params:s,readBand:c}=i,l=new Map,u=new Map,d=new Map,f=new Map,p=[],m=[];function h(e,t,n=!1){let r=`uRasterCondition`+m.length;return m.push(`uniform ${e} ${r};`),(n?d:u).set(r,t),r}let g=new Map(Array.from(s,e=>[e,h(`int`,()=>{let t=l.get(e);return t?re(t)?2:1:0})])),_=e=>`(${g.get(e)} == 2)`;function v(e,n,{component:i,input:a}){if(n===`categories`){if(a!==`color`)return h(`bool`,t=>{let n=l.get(e);return n?.type===`categories`&&ve(n,c(t),!1)},!0);let n,i,o;return p.push(()=>t.gl.deleteTexture(n)),`hashContainsTexture(${h(`highp usampler2D`,()=>{let a=l.get(e),s=r();if(n&&a===i&&s===o)return n;let c=a?.type===`categories`?a.values.values().map(s):[];return n=t.createIntegerSetTexture(c,n),i=a,o=s,n})}, value)`}let o=i,s=()=>{let t=l.get(e);return t?.type===`interval`?t.intervals[o]:void 0};if(a===`color`){let e=h(`vec2`,()=>s()??[0,0]);return`(${e}.x <= value && value < ${e}.y)`}let u=a[0]===`x`?`x`:`y`,d=h(`ivec2`,(e,t)=>{let n=s();if(!n)return[0,0];let r=u===`x`?t.horizontal:t.vertical;return Me(r,n)},!0);return`(${d}.x <= cell.${u} && cell.${u} < ${d}.y)`}let y=({param:e,type:t,projections:n,empty:r})=>{let i=n.map(n=>{let r=JSON.stringify([e,n]);return f.has(r)||f.set(r,v(e,t,n)),f.get(r)});return`(${_(e)} ? (${i.join(` && `)}) : ${r})`};function b(e,t,r,i,a){if(!r.length)return``;let o=r.map(({tree:e,params:n,accessor:r})=>{let a=`return ${h(t,()=>i(r(null)))};`;return e?`if (${[...n.map(e=>`${g.get(e)} > 0`),Vs(e,y,_)].join(` && `)}) ${a}`:a});return a&&o.push(`return ${a};`),`${t} ${e}(ivec2 cell, ${n} value) {
${o.join(`
`)}
}`}let ee=e.getCellBinding().channel===`opacity`,te=b(`rasterColor`,`vec4`,a,e=>e==null?[0,0,0,0]:$e(String(e)),ee?void 0:`cellColor(value)`),x=b(`rasterOpacity`,`float`,o,e=>k(Number(e)),ee?`cellOpacity(value)`:void 0),S={};return{hasColor:!!te,hasOpacity:!!x,source:`
${m.join(`
`)}
${p.length?Zc:``}
${te}
${x}
`,prepare(){for(let t of s)l.set(t,e.unitView.paramRuntime.findValue(t));for(let[e,t]of u)S[e]=t();return S},setTileUniforms(e,t,n){for(let[r,i]of d)e[r]=i(t,n)},dispose(){for(let e of p)e()}}}var Il=class{#e=new Map;#t;#n;#r;#i;#a=new nt;#o=Ye(0,0,void 0);#s=1;#c=0;#l=!1;#u;#d=[0,0];#f={uRect:[0,0,0,0],uAnchor:[0,0,0,0],uCellsPerPixel:[0,0],uCells:null,uOpacity:1,uPickColor:[0,0,0,0]};constructor(e,t,n){this.mark=e,this.glHelper=t,this.gl=t.gl,this.resources=n}initializeGraphics(){this.#r=this.mark.validateRenderingScales(),this.mark.initializeRenderingRevisions([]);let e=this.gl,t=this.#r?.getScale();this.#u=Fl(this.mark,this.glHelper,Nl(this.mark),()=>this.#p()),this.#t=mc(e,this.glHelper.compileShader(e.VERTEX_SHADER,jl),this.glHelper.compileShader(e.FRAGMENT_SHADER,Pl(this.mark,t,this.#u)))}finalizeGraphicsInitialization(){let e=this.#t,t=e.getProgramErrors();if(t)throw this.#t=void 0,new h(t.detail??t.message,this.mark.unitView);this.#n=Eo(this.gl,e.program)}#p(){let{type:e}=this.mark.getCellBinding();if(e!==`quantitative`)return this.#r?.getScale().props?.domainIndexer}updateGraphicsData(e){this.deleteGraphicsData();let t=this.gl,{readTile:n}=this.mark.getCellBinding(),r=this.#p(),i=t.getParameter(t.MAX_TEXTURE_SIZE);try{let a=Iterator.from(e.getFacetBatches()).flatMap(([,e])=>qe(e));for(let e of a){if(this.#e.has(e))continue;let{horizontal:a,vertical:o,values:s}=n(e),c=a.count,l=o.count;if(c>i||l>i)throw Error(`Raster tile ${c} × ${l} exceeds WebGL texture size ${i}.`);let u;u=s instanceof Uint32Array?s:r?Uint32Array.from({length:s.length},(e,t)=>r(s[t])):s instanceof Float32Array?s:Float32Array.from(s,Ae);let d=Di(t,{width:c,height:l,src:u,internalFormat:u instanceof Uint32Array?t.R32UI:t.R32F,minMag:t.NEAREST,wrap:t.CLAMP_TO_EDGE,auto:!1});this.#e.set(e,{texture:d,horizontal:a,vertical:o})}}catch(e){throw this.deleteGraphicsData(),new h(e.message,this.mark.unitView)}}deleteGraphicsData(){for(let{texture:e}of this.#e.values())this.gl.deleteTexture(e);this.#e.clear()}dispose(){this.deleteGraphicsData(),this.#u?.dispose(),this.#t&&this.gl.deleteProgram(this.#t.program)}isReady(){return!!this.#n}getDebugState(){return{markUniformsAltered:!1,rangeCount:this.#e.size}}prepareRender(e){let t=this.gl,{channel:n}=this.mark.getCellBinding();return[()=>{t.useProgram(this.#n.program),t.bindVertexArray(null),this.#l=!!e.picking,this.#l?t.disable(t.BLEND):t.enable(t.BLEND),Y(this.#n,{uPicking:this.#l});let r=e.applyViewOpacity===!1?1:this.mark.unitView.getEffectiveOpacity();this.#f.uOpacity=Math.min(1,r*this.mark.getUniformOpacity());let i=this.#u?.prepare();if(this.#r){let e=this.#r.getMappingRef().get(),{scale:t}=e;Y(this.#n,{[xs+n]:$s(e),...n===`opacity`?{[Ss+n]:rc(t,n)}:{uRangeTexture_color:this.glHelper.rangeTextures.get(t),uDomainTexture_color:this.resources.getCategoricalTexture(this.#r)}})}i&&Y(this.#n,i)}]}setViewport(e,t,n,r,i,a=Ke,o){this.#i=n,this.#o=Ye(e.width,e.height,r),this.#s=t,this.#c=a;let s=this.gl;return this.#d[0]=o?.width??s.drawingBufferWidth,this.#d[1]=o?.height??s.drawingBufferHeight,s.viewport(0,0,this.#d[0],this.#d[1]),s.disable(s.SCISSOR_TEST),Y(this.#n,{uTarget:this.#d}),n.isDefined()}render(e){return()=>{this.mark.unitView.getDataReadout()?.completed&&Je(this.mark,e,this.#i,this.#a,this.#m)}}#m=(e,t)=>{let n=Qe(this.mark,e,this.#o);if(n){let{x1:e,y1:t,x2:r,y2:i}=n.clip,a=this.#s;Y(this.#n,{uTriangle:[n.baseline*a,n.direction],uTriangleClip:[e*a,t*a,r*a,i*a]})}Xe(this.mark,{coords:e,data:t,visibleBounds:this.#o,triangle:n},this.#h)};#h=(e,t,n,r,i,a)=>{if(!(this.#f.uOpacity>0))return;if(this.#l){let t=tt(this.mark.encoders.uniqueId,e),n=this.#f.uPickColor;for(let e=0;e<4;e++)n[e]=(t>>>8*e&255)/255}let o=this.#e.get(e),{texture:s,horizontal:c,vertical:l}=o,u=c.count,d=l.count,{x1:f,y1:p,x2:m,y2:h}=a?.sourceBounds??this.#o;this.#g(0,t,r,u,f,m),this.#g(1,n,i,d,p,h);let{uRect:g}=this.#f;if(g[0]>=g[2]||g[1]>=g[3])return;let _=this.gl;this.#u?.setTileUniforms(this.#f,e,o),this.#f.uCells=s,Y(this.#n,this.#f),_.drawArrays(_.TRIANGLE_STRIP,0,4)};#g(e,t,n,r,i,a){let{uRect:o,uAnchor:s,uCellsPerPixel:c}=this.#f;t+=this.#c;let l=t+n,u=Math.max(i,Math.min(t,l)),d=Math.min(a,Math.max(t,l)),f=n/r,p=k(Math.round(((u+d)*.5-t)/f),0,r);o[e]=u*this.#s,o[e+2]=d*this.#s,s[e]=(t+p*f)*this.#s,s[e+2]=p,c[e]=1/(f*this.#s)}},Ll=`flat out lowp vec4 vFillColor;
flat out float vOpacityFactor;
flat out lowp vec4 vStrokeColor;
flat out float vHalfStrokeWidth;
flat out vec4 vCornerRadii;

#if defined(ROUNDED_CORNERS) || defined(STROKED) || defined(SHADOW)
/** Position for SDF-strokes */
out vec2 vPosInPixels;
#endif

/** Size of the rect in pixels */
flat out vec2 vHalfSizeInPixels;

/**
 * Adjusts the vertex position to ensure that the rectangle is at least \`minSpan\`
 * wide or high. Returns a value that reflects the amount of clamping and can be
 * used to adjust the opacity of the rectangle.
 *
 * pos: vertex position
 * frac: vertex position within the rectangle, [0, 1]
 * size: width or height of the rectangle
 * minSize: minimum width or height of the rectangle
 */
float clampMinSize(inout float pos, float frac, float size, float minSize) {
    if (minSize > 0.0 && size < minSize) {
        pos += (frac - 0.5) * (minSize - size);
        return size / minSize;
    }

    return 1.0;
}

void sort(inout float a, inout float b) {
    if (a > b) {
        float tmp = b;
        b = a;
        a = tmp;
    }
}

/**
 * The vertex position wrt the rectangle specified by (x, x2, y, y2).
 * [0, 0] = [x, y], [1, 1] = [x2, y2]. 
 * The x or y component may contain fractional values if the rectangle 
 * have been tessellated.
 */
vec2 getVertexPos() {
    int index = gl_VertexID % 6;
    return vec2(
        index == 0 || index == 1 || index == 3 ? 0.0 : 1.0,
        index == 0 || index == 1 || index == 2 ? 0.0 : 1.0
    );
    
}

void main(void) {
#pragma orderGuard

    vec2 frac = getVertexPos();

    vec2 normalizedMinSize = vec2(uMinWidth, uMinHeight) / uViewportSize;
    vec4 cornerRadii = vec4(
        uCornerRadiusTopRight,
        uCornerRadiusBottomRight,
        uCornerRadiusTopLeft,
        uCornerRadiusBottomLeft
    );

    vec2 pos1 = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x(), getScaled_y())),
        vec2(getScaled_xOffset(), getScaled_yOffset())
    ));
    vec2 pos2 = clampPosition(applyOffset(
        applySampleFacet(vec2(getScaled_x2(), getScaled_y2())),
        vec2(getScaled_x2Offset(), getScaled_y2Offset())
    ));

    sort(pos1.x, pos2.x);
    sort(pos1.y, pos2.y);

    // Preserve ordinary rect overscan to prevent precision artifacts.
    pos1.x = clamp(pos1.x, -1.0, 2.0);
    pos2.x = clamp(pos2.x, -1.0, 2.0);

    vec2 size = pos2 - pos1;

    // Unclamped zero-sized rectangles remain eligible for minimum-size expansion.
    bool collapsed = false;
#ifdef CLAMP_X
    collapsed = size.x == 0.0;
#endif
#ifdef CLAMP_Y
    collapsed = collapsed || size.y == 0.0;
#endif
    if (collapsed) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }

    vec2 pos = pos1 + frac * size;

    // Clamp to minimum size, optionally compensate with opacity
    float opaFactor = uViewOpacity * max(uMinOpacity,
        clampMinSize(pos.x, frac.x, size.x, normalizedMinSize.x) *
        clampMinSize(pos.y, frac.y, size.y, normalizedMinSize.y));

    vOpacityFactor = opaFactor;
    size = max(size, normalizedMinSize);

#if defined(ROUNDED_CORNERS) || defined(STROKED) || defined(SHADOW)
    // Add an extra pixel to the stroke width to accommodate edge antialiasing
    float aaPadding = 1.0 / uDevicePixelRatio;

    // TODO: Only expand to the offset direction. Now high offsets result in
    // a large expansion in all directions.
    float shadowPadding = uShadowBlur + max(abs(uShadowOffsetX), abs(uShadowOffsetY));

    float strokeWidth = getScaled_strokeWidth();
    float strokeOpacity = getScaled_strokeOpacity();

    vec2 centeredFrac = frac - 0.5;
    vec2 expand = centeredFrac * (strokeWidth + aaPadding + shadowPadding * 2.0) / uViewportSize;
    pos += expand;

    vec2 sizeInPixels = size * uViewportSize;
    vPosInPixels = (centeredFrac + expand / size) * sizeInPixels;

    vHalfSizeInPixels = sizeInPixels / 2.0;

    vCornerRadii = min(cornerRadii, min(vHalfSizeInPixels.x, vHalfSizeInPixels.y));
    vHalfStrokeWidth = strokeWidth / 2.0;
    vStrokeColor = premultiplyColor(getScaled_stroke(), strokeOpacity);
#endif

    gl_Position = unitToNdc(pos);

    float fillOpacity = getScaled_fillOpacity();
    vFillColor = premultiplyColor(getScaled_fill(), fillOpacity);

    setupPicking();
}
`,Rl=`#if defined(ROUNDED_CORNERS) || defined(STROKED) || defined(SHADOW)
in vec2 vPosInPixels;
#endif

flat in vec2 vHalfSizeInPixels;

flat in lowp vec4 vFillColor;
flat in float vOpacityFactor;
flat in lowp vec4 vStrokeColor;
flat in float vHalfStrokeWidth;
flat in vec4 vCornerRadii;

out lowp vec4 fragColor;

// ----------------------------------------------------------------------------
// Shadow source: https://madebyevan.com/shaders/fast-rounded-rectangle-shadows/
// License: CC0 (http://creativecommons.org/publicdomain/zero/1.0/)

#ifdef SHADOW

// A standard gaussian function, used for weighting samples
float gaussian(float x, float sigma) {
  const float pi = 3.141592653589793;
  return exp(-(x * x) / (2.0 * sigma * sigma)) / (sqrt(2.0 * pi) * sigma);
}

// This approximates the error function, needed for the gaussian integral
vec2 erf(vec2 x) {
  vec2 s = sign(x), a = abs(x);
  x = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  x *= x;
  return s - s / (x * x);
}

// Return the blurred mask along the x dimension
float roundedBoxShadowX(float x, float y, float sigma, float corner, vec2 halfSize) {
  float delta = min(halfSize.y - corner - abs(y), 0.0);
  float curved = halfSize.x - corner + sqrt(max(0.0, corner * corner - delta * delta));
  vec2 integral = 0.5 + 0.5 * erf((x + vec2(-curved, curved)) * (sqrt(0.5) / sigma));
  return integral.y - integral.x;
}

// Return the mask for the shadow of a box from lower to upper
float roundedBoxShadow(vec2 lower, vec2 upper, vec2 point, float sigma, float corner) {
  // Center everything to make the math easier
  vec2 center = (lower + upper) * 0.5;
  vec2 halfSize = (upper - lower) * 0.5;
  point -= center;

  // The signal is only non-zero in a limited range, so don't waste samples
  float low = point.y - halfSize.y;
  float high = point.y + halfSize.y;
  float start = clamp(-3.0 * sigma, low, high);
  float end = clamp(3.0 * sigma, low, high);

  // Accumulate samples (we can get away with surprisingly few samples)
  float step = (end - start) / 4.0;
  float y = start + step * 0.5;
  float value = 0.0;
  for (int i = 0; i < 4; i++) {
    value += roundedBoxShadowX(point.x, point.y - y, sigma, corner, halfSize) * gaussian(y, sigma) * step;
    y += step;
  }

  return value;
}

// ----------------------------------------------------------------------------

#endif

// Source: https://www.iquilezles.org/www/articles/distfunctions2d/distfunctions2d.htm
float sdRoundedBox(vec2 p, vec2 b, vec4 r) {
    r.xy = p.x > 0.0 ? r.xy : r.zw;
    r.x  = p.y > 0.0 ? r.x  : r.y;
    vec2 q = abs(p) - b + r.x;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;
}

// Not a true SDF. Makes the corners of strokes sharp and is faster.
float sdSharpBox(vec2 p, vec2 b) {
    vec2 q = abs(p) - b;
    return max(q.x, q.y);
}

float diagonalPattern(vec2 uv, float spacing) {
    // Using 1.5 to approximate sqrt(2.0) to reduce aliasing artifacts.
    float divisor = spacing * vHalfStrokeWidth * 2.0 * 1.5;
    return abs(mod(uv.x - uv.y, divisor) - 0.5 * divisor) / 1.5;
}

float verticalPattern(float x, float spacing) {
    float divisor = spacing * vHalfStrokeWidth * 2.0;
    // Match WebGPU: the stripe is centered at half width, with continuous repeat edges.
    return abs(mod(x - vHalfStrokeWidth + 0.5 * divisor, divisor) - 0.5 * divisor);
}

float circle(vec2 p, float r) {
    return length(p) - r;
}

float masonryCirclePattern(vec2 uv, float spacing, float radius) {
    float halfSpacing = 0.5 * spacing;

    float row = floor(uv.y / spacing);
    float shift = mod(row, 2.0) * halfSpacing;

    vec2 shifted = vec2(uv.x + shift, uv.y + halfSpacing);
    vec2 cell = mod(shifted + 0.5 * spacing, spacing) - halfSpacing;

    return abs(circle(cell, radius));
}

/**
 * Patterns:
 * 0  none
 * 1  diagonal (/)
 * 2  antiDiagonal (\\)
 * 3  cross (X)
 * 4  vertical (|)
 * 5  horizontal (-)
 * 6  grid (+)
 * 7  dots (.)
 * 8  rings (o)
 * 9  ringsLarge (O)
 */
float pattern() {
#ifdef STROKED
    int patternType = uHatchPattern;
    vec2 uv = vPosInPixels;
    float spacing = 4.0;

    switch (patternType) {
        case 1:
            return diagonalPattern(vec2(uv.x, -uv.y), spacing);
        case 2:
            return diagonalPattern(uv, spacing);
        case 3:
            return min(
                diagonalPattern(uv, spacing),
                diagonalPattern(vec2(uv.x, -uv.y), spacing)
            );
        case 4:
            return verticalPattern(uv.x, spacing);
        case 5:
            return verticalPattern(uv.y, spacing);
        case 6:
            return min(
                verticalPattern(uv.x, spacing),
                verticalPattern(uv.y, spacing)
            );
        case 7:
        case 8:
        case 9: {
            float spacing = vHalfStrokeWidth * 14.0;
            float radius = spacing * (
                patternType == 8 ? 0.2 :
                patternType == 9 ? 0.35 :
                0.07
            );
            return masonryCirclePattern(uv, spacing, radius);
        }
        default:
            break;
    }
#endif
    return INFINITY_SUBSTITUTE;
}

void main(void) {

#if defined(ROUNDED_CORNERS) || defined(STROKED) || defined(SHADOW)
#ifdef ROUNDED_CORNERS
    // Distance from rectangle's edge in pixels. Negative inside the rectangle.
    float d = sdRoundedBox(vPosInPixels, vHalfSizeInPixels, vCornerRadii);
#else
    float d = sdSharpBox(vPosInPixels, vHalfSizeInPixels);
#endif

    vec4 backgroundColor = vec4(0.0, 0.0, 0.0, 0.0);

#ifdef SHADOW
    float maxCornerRadius = max(vCornerRadii.x, max(vCornerRadii.y, max(vCornerRadii.z, vCornerRadii.w)));

    float shadow = 0.0;
    // Only calculate shadow for the region outside the stroke.
    if (d >= vHalfStrokeWidth - 1.0 && uShadowOpacity > 0.0) {
        shadow = roundedBoxShadow(
            -vHalfSizeInPixels - vHalfStrokeWidth,
            vHalfSizeInPixels + vHalfStrokeWidth,
            vPosInPixels - vec2(uShadowOffsetX, -uShadowOffsetY),
            max(uShadowBlur / 2.5, 0.25),
            maxCornerRadius + vHalfStrokeWidth
        ) * uShadowOpacity * uViewOpacity;
    }
    backgroundColor = premultiplyColor(uShadowColor, shadow);
#endif

    // Hatches change the stroke band, not the nominal fill beneath it.
    float fillDistance = d;
    if (vHalfStrokeWidth > 0.0 && uHatchPattern > 0) {
        d = max(d, -pattern());
    }

    float cf = distanceToRatio(-fillDistance);
    vec4 paint = cf * vFillColor;
    if (vHalfStrokeWidth > 0.0) {
        float ci = distanceToRatio(-d - vHalfStrokeWidth);
        float co = distanceToRatio(-fillDistance + vHalfStrokeWidth);
        paint = ci * vFillColor
            + (cf - ci) * (vStrokeColor + (1.0 - vStrokeColor.a) * vFillColor)
            + (co - cf) * vStrokeColor;
    }
    paint *= vOpacityFactor;
    fragColor = paint + (1.0 - paint.a) * backgroundColor;

    if (uPickingEnabled) {
        if (d < vHalfStrokeWidth) {
            fragColor = vPickingColor;
        }
    } else if (fragColor.a == 0.0) {
        discard;
    }
#else
    // The trivial, non-decorated case
    fragColor = vFillColor * vOpacityFactor;
    if (uPickingEnabled) {
        fragColor = vPickingColor;
    }
#endif
}
`,zl=`layout(std140) uniform Mark {
    /** Minimum size (width, height) of the displayed rectangle in pixels */
    uniform float uMinWidth;
    uniform float uMinHeight;

    /** Minimum opacity for the size clamping */
    uniform float uMinOpacity;

    uniform float uCornerRadiusTopRight;
    uniform float uCornerRadiusBottomRight;
    uniform float uCornerRadiusTopLeft;
    uniform float uCornerRadiusBottomLeft;

    uniform int uHatchPattern;

    uniform vec4 uShadowColor;
    uniform float uShadowOpacity;
    uniform float uShadowBlur;
    uniform float uShadowOffsetX;
    uniform float uShadowOffsetY;

#pragma markUniforms
};
`,Bl=[`none`,`diagonal`,`antiDiagonal`,`cross`,`vertical`,`horizontal`,`grid`,`dots`,`rings`,`ringsLarge`],Vl=class extends sl{get opaque(){return Le(this,`opaque`,()=>!this.#e()&&!this.#t()&&!this.properties.shadowOpacity&&pe(this.encoding.fillOpacity)&&this.encoding.fillOpacity.value==1&&this.properties.minOpacity==1)&&this.unitView.getEffectiveOpacity()==1}getAttributes(){return[`uniqueId`,`x`,`x2`,`y`,`y2`,`xOffset`,`yOffset`,`x2Offset`,`y2Offset`,`fill`,`stroke`,`fillOpacity`,`strokeOpacity`,`strokeWidth`]}#e(){let e=this.properties;return e.cornerRadius||e.cornerRadiusBottomLeft||e.cornerRadiusBottomRight||e.cornerRadiusTopLeft||e.cornerRadiusTopRight}#t(){let e=this.encoding.strokeWidth;return!(pe(e)&&!e.value)||`condition`in e}initializeGraphics(){super.initializeGraphics();let e=[];this.#e()&&e.push(`ROUNDED_CORNERS`),this.#t()&&e.push(`STROKED`),this.properties.shadowOpacity&&e.push(`SHADOW`),this.createAndLinkShaders(Ll,Rl,[zl,...e.map(e=>`#define `+e)])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties;this.registerMarkUniformValue(`uMinWidth`,e.minWidth),this.registerMarkUniformValue(`uMinHeight`,e.minHeight),this.registerMarkUniformValue(`uMinOpacity`,e.minOpacity),this.registerMarkUniformValue(`uCornerRadiusTopRight`,e.cornerRadiusTopRight??e.cornerRadius??0),this.registerMarkUniformValue(`uCornerRadiusBottomRight`,e.cornerRadiusBottomRight??e.cornerRadius??0),this.registerMarkUniformValue(`uCornerRadiusTopLeft`,e.cornerRadiusTopLeft??e.cornerRadius??0),this.registerMarkUniformValue(`uCornerRadiusBottomLeft`,e.cornerRadiusBottomLeft??e.cornerRadius??0),this.registerMarkUniformValue(`uHatchPattern`,e.hatch,e=>Math.max(0,Bl.indexOf(e??`none`))),this.registerMarkUniformValue(`uShadowBlur`,e.shadowBlur??0),this.registerMarkUniformValue(`uShadowOpacity`,e.shadowOpacity??0),this.registerMarkUniformValue(`uShadowOffsetX`,e.shadowOffsetX??0),this.registerMarkUniformValue(`uShadowOffsetY`,e.shadowOffsetY??0),this.registerMarkUniformValue(`uShadowColor`,e.shadowColor??`black`,$e)}updateGraphicsData(e){let t=e.getItemCount(),n=new Gc({encoders:this.encoders,attributes:this.getEncodingAttributes(),numItems:t});n.addReadout(e);let r=n.toArrays();this.rangeMap.migrateEntries(r.rangeMap),this.updateBufferInfo(r)}prepareRender(e){let t=super.prepareRender(e);return t.push(()=>this.bindOrSetMarkUniformBlock()),t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)),t}render(e){let t=this.gl;return this.createRenderCallback((e,n)=>{ko(t,this.vertexArrayInfo,t.TRIANGLE_STRIP,n,e)},e)}},Hl=`// Line caps
const int BUTT = 0;
const int SQUARE = 1;
const int ROUND = 2;

/** Position along the rule */
in float pos;

/** Which side of the stroke: -0.5 or 0.5 */
in float side;

flat out vec4 vColor;

/** Stroke width */
flat out float vSize;
flat out float vBodyFactor;
#ifdef RULE_STROKE
flat out vec4 vStroke;
flat out float vBorderWidth;
flat out float vPaintOpacity;
flat out float vNominalSize;
flat out float vSpan;
#endif

/** The distance from the line center to the direction of normal in pixels */
out float vNormalLengthInPixels;

/** Distances from the line endings. Used for rendering the round caps and dashes */
out highp vec2 vPosInPixels;

// Intersect the segment with a slab, preserving its direction. Centering the
// interpolation avoids subtracting two large positions at high zoom.
bool clipRuleAxis(inout vec2 a, inout vec2 b, int axis, vec2 bounds) {
    float delta = b[axis] - a[axis];
    if (delta == 0.0) {
        return a[axis] >= bounds.x && a[axis] <= bounds.y;
    }
    if (max(a[axis], b[axis]) < bounds.x || min(a[axis], b[axis]) > bounds.y) {
        return false;
    }
    vec2 center = (a + b) * 0.5;
    vec2 direction = (b - a) / delta;
    if (a[axis] < bounds.x || a[axis] > bounds.y) {
        float edge = clamp(a[axis], bounds.x, bounds.y);
        a = center + direction * (edge - center[axis]);
        a[axis] = edge;
    }
    if (b[axis] < bounds.x || b[axis] > bounds.y) {
        float edge = clamp(b[axis], bounds.x, bounds.y);
        b = center + direction * (edge - center[axis]);
        b[axis] = edge;
    }
    return true;
}

void main(void) {
#pragma orderGuard

    float pixelSize = 1.0 / uDevicePixelRatio;

    // Stroke width in pixels
    float size = getScaled_size();
    float nominalSize = size;
    float opacity = getScaled_opacity() * uViewOpacity;
    float border = 0.0;
#ifdef RULE_STROKE
    vec4 stroke = getScaled_stroke();
    if (stroke.a * getScaled_strokeOpacity() > 0.0) {
        border = max(0.0, getScaled_strokeWidth());
    }
    if (size <= 0.0) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }
#endif
    float outset = 0.0;
#ifdef RULE_STROKE
    outset = border * float(uStrokeAlign) * 0.5;
#endif
    float bodyFactor = min(1.0, size / pixelSize);
    size = max(size, pixelSize);
    // Minimum raster width must not elongate the nominal square caps.
    float capSize = uStrokeCap == SQUARE ? nominalSize : size;

    vec2 a = applyOffset(
        applySampleFacet(vec2(getScaled_x(), getScaled_y())),
        vec2(getScaled_xOffset(), getScaled_yOffset())
    );
    vec2 b = applyOffset(
        applySampleFacet(vec2(getScaled_x2(), getScaled_y2())),
        vec2(getScaled_x2Offset(), getScaled_y2Offset())
    );

    SampleFacetPosition facet = getSampleFacetPos();
    // Use the output viewport so clip:false can draw beyond the child view.
    vec2 lower = -uViewOffset / uViewScale;
    vec2 upper = (vec2(1.0) - uViewOffset) / uViewScale;
    // Keep artificial caps outside the viewport, including thick strokes.
    vec2 margin = max(upper - lower,
        vec2(size + 2.0 * outset + uMinLength + pixelSize) / uViewportSize);
    vec2 xBounds = vec2(lower.x - margin.x, upper.x + margin.x);
    vec2 yBounds = vec2(lower.y - margin.y, upper.y + margin.y);
#ifdef CLAMP_X
    xBounds = vec2(0.0, 1.0);
#endif
#ifdef CLAMP_Y
    yBounds = vec2(facet.pos, facet.pos + facet.height);
#endif
    if (!clipRuleAxis(a, b, 0, xBounds) || !clipRuleAxis(a, b, 1, yBounds) ||
        all(equal(a, b))) {
        gl_Position = vec4(100.0, 0.0, 0.0, 0.0);
        return;
    }

    vec2 tangent = b - a;

    float offset = 0.0;
    float relativeDiff = 0.0;
    if (uMinLength > 0.0 || uStrokeCap != BUTT || border > 0.0) {
        float len = length(tangent * uViewportSize);

        // Elongate to reach the minimum length.
        // The length difference in pixels
        float diff = max(0.0, uMinLength - len);

        // Add line caps
        if (uStrokeCap != BUTT) {
            diff += capSize;
        }

        if (border > 0.0) diff += 2.0 * outset + pixelSize;
        relativeDiff = diff / len;
        offset = relativeDiff * (pos - 0.5);
    }

    // Apply caps and minimum length by spreading the vertices along the tangent
    vec2 p = pos < 1.0
        ? a + tangent * (pos + offset)
        : b + tangent * offset;

    // Add an extra pixel to stroke width to accommodate edge antialiasing
    float aaPadding = pixelSize + 2.0 * outset;

    // Extrude
    vec2 normal = normalize(vec2(-tangent.y, tangent.x) / uViewportSize);
    p += normal * side * (size + aaPadding) / uViewportSize;

    gl_Position = unitToNdc(p);

#ifdef RULE_STROKE
    vColor = premultiplyColor(getScaled_fill(), getScaled_fillOpacity());
    vStroke = premultiplyColor(stroke, getScaled_strokeOpacity());
    vBorderWidth = border;
    vPaintOpacity = opacity;
    vNominalSize = nominalSize;
    vSpan = max(length(tangent * uViewportSize), uMinLength);
#else
    vColor = premultiplyColor(getScaled_fill(), opacity);
#endif
    vBodyFactor = bodyFactor;
    vSize = size;
    vNormalLengthInPixels = side * (size + aaPadding);

    vPosInPixels = vec2(pos, (1.0 - pos)) * (1.0 + relativeDiff) * length(tangent * uViewportSize) -
        vec2((uStrokeCap != BUTT ? capSize / 2.0 : 0.0) + (border > 0.0 ? outset + 0.5 * pixelSize : 0.0));
    
    setupPicking();
}
`,Ul=`#ifdef RULE_STROKE
// Dash phase and interval endpoints use logical-pixel coordinates along long rules.
precision highp float;
#endif

// Line ending
const int BUTT = 0;
const int SQUARE = 1;
const int ROUND = 2;

uniform highp sampler2D uDashTexture;

flat in vec4 vColor;
flat in float vSize;
flat in float vBodyFactor;
#ifdef RULE_STROKE
flat in vec4 vStroke;
flat in float vBorderWidth;
flat in float vPaintOpacity;
flat in float vNominalSize;
flat in float vSpan;
#endif

/** Position on the rule along its length in pixels */
in highp vec2 vPosInPixels;
in float vNormalLengthInPixels;

out lowp vec4 fragColor;

#ifdef RULE_STROKE
// Cap the closest clipped dash using its signed longitudinal distance.
float ribbonDistance(float along, float radius) {
    if (uStrokeCap == ROUND) {
        return length(vec2(max(along, 0.0), vNormalLengthInPixels)) - radius;
    }
    float end = uStrokeCap == SQUARE ? 0.5 * vNominalSize : 0.0;
    vec2 q = vec2(along - end, abs(vNormalLengthInPixels) - radius);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float boundaryCoverage(float along, float outset) {
    float width = max(0.0, vNominalSize + 2.0 * outset);
    if (width == 0.0) return 0.0;
    float radius = 0.5 * max(width, 1.0 / uDevicePixelRatio) - outset;
    float distance = ribbonDistance(along, radius) - outset;
    return clamp(0.5 - distance * uDevicePixelRatio, 0.0, 1.0) * min(1.0, width * uDevicePixelRatio);
}

vec3 ribbonCoverage(float along, float halfSpan) {
    float cf = boundaryCoverage(along, 0.0);
    if (vBorderWidth == 0.0) return vec3(cf);
    float outset = vBorderWidth * float(uStrokeAlign) * 0.5;
    float inset = vBorderWidth - outset;
    float co = outset > 0.0 ? boundaryCoverage(along, outset) : cf;
    float ci = cf;
    if (inset > 0.0) {
        float maxInset = vNominalSize * 0.5;
        if (uStrokeCap != ROUND) {
            float end = uStrokeCap == SQUARE ? vNominalSize * 0.5 : 0.0;
            maxInset = min(maxInset, halfSpan + end);
        }
        ci = inset >= maxInset ? 0.0 : boundaryCoverage(along, -inset);
    }
    return vec3(ci, cf, co);
}

vec3 ruleCoverage() {
    vec2 bounds = vec2(0.0, vSpan);
    if (uDashTextureSize == 0.0) {
        return ribbonCoverage(max(-vPosInPixels.x, vPosInPixels.x - vSpan), vSpan * 0.5);
    }
    float query = clamp(vPosInPixels.x, bounds.x, bounds.y);
    float local = mod(query + uStrokeDashOffset, uDashTextureSize);
    if (local == uDashTextureSize) local = 0.0;
    vec4 intervals = texelFetch(uDashTexture,
        ivec2(int(floor(local)), uStrokeCap == BUTT ? 1 : 0), 0) + query - fract(local);
    vec2 left = vec2(max(bounds.x, intervals.x), min(bounds.y, intervals.y));
    vec2 right = vec2(max(bounds.x, intervals.z), min(bounds.y, intervals.w));
    bool leftValid = left.x <= left.y && (left.x < left.y || uStrokeCap != BUTT);
    bool rightValid = right.x <= right.y && (right.x < right.y || uStrokeCap != BUTT);
    if (!leftValid && !rightValid) return vec3(0.0);

    float leftAlong = max(left.x - vPosInPixels.x, vPosInPixels.x - left.y);
    float rightAlong = max(right.x - vPosInPixels.x, vPosInPixels.x - right.y);
    // Contraction can consume a short dash, so retain its individual length.
    if (uStrokeAlign != 2 && vBorderWidth > 0.0) {
        return max(leftValid ? ribbonCoverage(leftAlong, (left.y - left.x) * 0.5) : vec3(0.0),
            rightValid ? ribbonCoverage(rightAlong, (right.y - right.x) * 0.5) : vec3(0.0));
    }
    float along = leftValid ? leftAlong : rightAlong;
    if (rightValid) along = min(along, rightAlong);

    // Both cap distances are monotone in along. Their minimum gives the coverage
    // union for each boundary, including its independent thin-width compensation.
    return ribbonCoverage(along, vSpan * 0.5);
}
#endif

void main(void) {
#ifdef RULE_STROKE
    vec3 coverage = ruleCoverage();
    vec4 overlap = vStroke + (1.0 - vStroke.a) * vColor;
    fragColor = (coverage.x * vColor + (coverage.y - coverage.x) * overlap +
        (coverage.z - coverage.y) * vStroke) * vPaintOpacity;
    if (uPickingEnabled) fragColor = vPickingColor;
#else
    float dpr = uDevicePixelRatio;

    float distanceFromEnd = -min(vPosInPixels[0], vPosInPixels[1]);
    float distance; // from the rule centerline or end
    if (distanceFromEnd > 0.0 && uStrokeCap == ROUND) {
        // round cap
        distance = length(vec2(distanceFromEnd, vNormalLengthInPixels));
    } else {
        distance = abs(vNormalLengthInPixels);
    }

    // Use a signed distance field to implement edge antialiasing
    float opacity = clamp(((vSize / 2.0 - distance) * dpr), -0.5, 0.5) + 0.5;

    if (uDashTextureSize > 0.0) {
        highp float pos = (vPosInPixels[0] + uStrokeDashOffset) * dpr;
        highp float floored = floor(pos);
        vec2 texelPositions = (floored + vec2(0.5, 1.5)) / dpr / uDashTextureSize;
      
        // Do antialiasing
        opacity *= mix(
            texture(uDashTexture, vec2(texelPositions[0], 0)).r,
            texture(uDashTexture, vec2(texelPositions[1], 0)).r,
            clamp((pos - floored), 0.0, 1.0));
    }

    fragColor = vColor * opacity * vBodyFactor;

    if (uPickingEnabled) {
        fragColor = vPickingColor;
    }
#endif
}
`,Wl=`layout(std140) uniform Mark {
    /** Minimum rule length in pixels */
    uniform mediump float uMinLength;

    uniform highp float uDashTextureSize;
    uniform lowp int uStrokeCap;
    uniform lowp int uStrokeAlign;
    uniform highp float uStrokeDashOffset;

#pragma markUniforms
};
`;function Gl(e){if(!e)return{data:new Float32Array(8),length:0};if(!e.length||e.length%2||e.some(e=>!Number.isInteger(e)||e<0||e>1e3)||!e.some(e=>e>0))throw Error(`Invalid stroke dash pattern: `+JSON.stringify(e));let t=e.reduce((e,t)=>e+t,0);if(e.every((e,t)=>t%2==0||e===0))return{data:new Float32Array(8),length:0};let n=[],r=0;for(let t=0;t<e.length;t++){let i=r+e[t];if(t%2==0){let e=n.at(-1);e&&e[1]===r?e[1]=i:n.push([r,i])}r=i}n.length>1&&n[0][0]===0&&n.at(-1)[1]===t&&(n.at(-1)[1]=n.shift()[1]+t);let i=new Float32Array(t*8);for(let e=0;e<2;e++){let r=n.filter(([t,n])=>e===0||t<n);if(!r.length){for(let n=0;n<t;n++)i.set([1,-1,1,-1],(e*t+n)*4);continue}let a=[-t,0,t].flatMap(e=>r.map(([t,n])=>[t+e,n+e])),o=0;for(let n=0;n<t;n++){for(;a[o][1]<=n;)o++;let r=a[o],s=r[0]<n?r:a[o-1];i.set([s[0]-n,s[1]-n,r[0]-n,r[1]-n],(e*t+n)*4)}}return{data:i,length:t}}var Kl=class extends sl{constructor(e,t,n){super(e,t,n),this.dashTexture=void 0,this.dashTextureSize=0}getAttributes(){return[`uniqueId`,`x`,`x2`,`y`,`y2`,`xOffset`,`yOffset`,`x2Offset`,`y2Offset`,`size`,`fill`,`opacity`,...this.mark.getType()===`rule`?[`fillOpacity`,`stroke`,`strokeWidth`,`strokeOpacity`]:[]]}initializeGraphics(){super.initializeGraphics();let e=this.gl;if(this.mark.getType()===`rule`){let{data:t,length:n}=Gl(this.properties.strokeDash);this.dashTextureSize=n,this.dashTexture=Di(e,{level:0,minMag:e.NEAREST,internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT,src:t,height:2})}else{let t=ql(this.properties.strokeDash);this.dashTextureSize=t.length,this.dashTexture=Di(e,{level:0,minMag:e.NEAREST,internalFormat:e.R8,format:e.RED,src:t,height:1})}this.createAndLinkShaders(Hl,Ul,[Wl,...this.mark.getType()===`rule`?[`#define RULE_STROKE`]:[]])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties;this.registerMarkUniformValue(`uMinLength`,e.minLength),this.registerMarkUniformValue(`uStrokeCap`,e.strokeCap??`butt`,e=>[`butt`,`square`,`round`].indexOf(e)),this.mark.getType()===`rule`&&this.registerMarkUniformValue(`uStrokeAlign`,this.properties.strokeAlign,e=>{let t=[`inside`,`center`,`outside`].indexOf(e);return t<0?2:t}),So(this.markUniformInfo,{uDashTextureSize:+this.dashTextureSize,uStrokeDashOffset:e.strokeDashOffset}),this.markUniformsAltered=!0}updateGraphicsData(e){let t=e.getItemCount(),n=new Kc({encoders:this.encoders,attributes:this.getEncodingAttributes(),numItems:t});n.addReadout(e);let r=n.toArrays();this.rangeMap.migrateEntries(r.rangeMap),this.updateBufferInfo(r)}prepareRender(e){let t=super.prepareRender(e);return t.push(()=>this.bindOrSetMarkUniformBlock()),t.push(()=>Y(this.programInfo,{uDashTexture:this.dashTexture})),t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)),t}render(e){let t=this.gl;return this.createRenderCallback((e,n)=>ko(t,this.vertexArrayInfo,t.TRIANGLE_STRIP,n,e),e)}dispose(){this.dashTexture&&=(this.gl.deleteTexture(this.dashTexture),void 0),super.dispose()}};function ql(e){if(!e)return new Uint8Array;if(e.length==0||e.length%2||e.findIndex(e=>Math.round(e)!=e||e<1||e>1e3)>=0)throw Error(`Invalid stroke dash pattern: `+JSON.stringify(e));let t=e.reduce((e,t)=>e+t),n=new Uint8Array(t),r=!0,i=0;for(let t of e){for(;t;)n[i++]=r&&255||0,t--;r=!r}return n}var Jl=`in mediump vec2 vertexCoord;
in lowp vec2 textureCoord;

// Width of the text (all letters)
in float width;

out vec2 vTexCoord;
out vec2 vUnitPos;
flat out vec4 vColor;
flat out float vSlope;
flat out float vGamma;

struct RangeResult {
    float pos;
    float scale;
};

/**
 * All measures are in [0, 1]
 */
RangeResult positionInsideRange(float a, float b, float width, float padding,
                                int align, bool flush) {
    float span = b - a;
    float paddedWidth = width + 2.0 * padding;

    // Is the text clearly outside the viewport
    if (a > 1.0 || b < 0.0) {
        return RangeResult(0.0, 0.0);
    }

    // How much extra space we have for adjusting the position so that the
    // text stays inside the range.
    float extra = max(0.0, span - paddedWidth);

    float pos;

    // Align the text and try to keep it inside the range and the viewport
    if (align == 0) {
        float centre = a + b;

        if (flush) {
            float leftOver = max(0.0, paddedWidth - centre);
            centre += min(leftOver, extra);

            float rightOver = max(0.0, paddedWidth + centre - 2.0);
            centre -= min(rightOver, extra);
        }

        pos = centre / 2.0;

    } else if (align < 0) {
        float edge = a;

        if (flush) {
            float over = max(0.0, -edge);
            edge += min(over, extra);
        }

        pos = edge + padding;

    } else {
        float edge = b;

        if (flush) {
            float over = max(0.0, edge - 1.0);
            edge -= min(over, extra);
        }

		// TODO: If the text spans the whole viewport, try to keep it centered if possible.

        pos = edge - padding;
    }

    // How the text should be scaled to make it fit inside the range (if it didn't fit).
    float scale = clamp((span - padding) / paddedWidth, 0.0, 1.0);

    // TODO: Fix padding in scale factor. Padding should stay constant
    return RangeResult(pos, scale);
}

vec2 calculateRotatedDimensions(float width, mat2 rotationMatrix) {
    vec2 a = abs(rotationMatrix * vec2(width / 2.0, 0.5));
    vec2 b = abs(rotationMatrix * vec2(width / 2.0, -0.5));
    return vec2(max(a.x, b.x), max(a.y, b.y)) * 2.0;
}

/** Needed when using ranged text */
ivec2 fixAlignForAngle(ivec2 align, float angleInDegrees) {
    float a = mod(angleInDegrees + 45.0, 360.0);
    int x = align.x;
    int y = -align.y;

    // TODO: Optimize by avoiding branching
    if (a < 90.0) {
        return ivec2(x, y);
    } else if (a < 180.0) {
        return ivec2(y, -x);
    } else if (a < 270.0) {
        return ivec2(-x, y);
    } else {
        return ivec2(-y, x);
    }
}

void main(void) {
#pragma orderGuard

    float opacity = getScaled_opacity() * getScaled_fillOpacity() * uViewOpacity;
    vec2 size = vec2(getScaled_size());
    float x = getScaled_x() + getScaled_xOffset() / uViewportSize.x;
#ifdef CLAMP_X
    x = clamp(x, 0.0, 1.0);
#endif
    float y = getScaled_y();

    float scale = 1.0;

	float angleInDegrees = getScaled_angle();
	float angle = -angleInDegrees * PI / 180.0;
	
    float sinTheta = sin(angle);
    float cosTheta = cos(angle);
    mat2 rotationMatrix = mat2(cosTheta, sinTheta, -sinTheta, cosTheta);

    vec2 flushSize = calculateRotatedDimensions(width, rotationMatrix);

#if defined(x2_DEFINED) || defined(y2_DEFINED)
    ivec2 align = fixAlignForAngle(uAlign, angleInDegrees);
#else
    ivec2 align = uAlign;
#endif

#ifdef x2_DEFINED
    float x2 = getScaled_x2() + getScaled_x2Offset() / uViewportSize.x;
#ifdef CLAMP_X
    x2 = clamp(x2, 0.0, 1.0);
    if (x == x2) {
        gl_Position = vec4(0.0);
        return;
    }
#endif

    if (uLogoLetter) {
        size.x = (x2 - x) * uViewportSize.x;
        x += (x2 - x) / 2.0;

    } else {
        RangeResult result = positionInsideRange(
            min(x, x2), max(x, x2),
            size.x * scale * flushSize.x / uViewportSize.x, uPaddingX / uViewportSize.x,
            align.x, uFlushX);
        
        x = result.pos;
        scale *= result.scale;
    }
#endif

    // Position of the text origo 
    vec2 pos = clampPosition(applyOffset(
        applySampleFacet(vec2(x, y)),
        vec2(0.0, getScaled_yOffset())
    ));

#ifdef y2_DEFINED
    float y2 = getScaled_y2();
    vec2 pos2 = clampPosition(applyOffset(
        applySampleFacet(vec2(x, y2)),
        vec2(0.0, getScaled_y2Offset())
    ));

#ifdef CLAMP_Y
    if (pos.y == pos2.y) {
        gl_Position = vec4(0.0);
        return;
    }
#endif

    if (uLogoLetter) {
        size.y = (pos2.y - pos.y) * uViewportSize.y;
        pos.y += (pos2.y - pos.y) / 2.0;

    } else {
        RangeResult result = positionInsideRange(
            min(pos.y, pos2.y), max(pos.y, pos2.y),
            size.y * scale * flushSize.y / uViewportSize.y, uPaddingY / uViewportSize.y,
            align.y, uFlushY);
        
        pos.y = result.pos;
        scale *= result.scale;
    }
#endif

#ifdef VISIBLE_RANGE_CULLING
    if (isOutsideVisibleRange(pos)) {
        gl_Position = vec4(0.0);
        return;
    }
#endif

    if (scale < 1.0) {
        if (uSqueeze) {
            vec2 scaleFadeExtent = vec2(3.0, 6.0) / size;

            if (scale  < scaleFadeExtent[0]) {
                gl_Position = vec4(0.0);
                return;
            }

            size *= scale;
            opacity *= linearstep(scaleFadeExtent[0], scaleFadeExtent[1], scale);

        } else if (scale < 1.0) {
            // Eliminate the text
            gl_Position = vec4(0.0);
            return;
        }
    }

    // Position of the character vertex in relation to the text origo
    vec2 charPos = rotationMatrix * (vertexCoord * size + uD);

    // Position of the character vertex inside the unit viewport
    vec2 unitPos = pos + charPos / uViewportSize;

    gl_Position = unitToNdc(unitPos);

    // Controls antialiasing of the SDF
    vSlope = max(1.0, min(size.x, size.y) / uSdfNumerator * uDevicePixelRatio);

    vec4 color = getScaled_fill();

    // Premultiply alpha
    vColor = premultiplyColor(color, opacity);

    // Do something like gamma correction for text when the color is close to black or white.
    vGamma = getGammaForColor(color.rgb);

    vTexCoord = textureCoord;

    vUnitPos = unitPos;

    setupPicking();
}
`,Yl=`uniform sampler2D uTexture;

in vec2 vTexCoord;
in vec2 vUnitPos;
flat in vec4 vColor;
flat in float vSlope;
flat in float vGamma;

out lowp vec4 fragColor;

float minValue(vec4 v) {
    return min(min(v.x, v.y), min(v.z, v.w));
}

float maxValue(vec4 v) {
    return max(max(v.x, v.y), max(v.z, v.w));
}

float median(float r, float g, float b) {
    return max(min(r, g), min(max(r, g), b));
}

float getDist(vec2 uv) {
    vec3 c = texture(uTexture, uv).rgb;
    return 1.0 - median(c.r, c.g, c.b);
}

/**
 * Calculates the super-sampled distance to the edge.
 * This is used to avoid aliasing when rendering small text,
 * as mip-mapping cannot be used here.
 * The distance is averaged over a grid of n x n samples.
 */
float getSuperDist(vec2 uv) {
    vec2 dx = dFdx(uv);
    vec2 dy = dFdy(uv);

    float n = 2.0;

    float sum = 0.0;
    for (float x = 0.5; x < n; x++){
        for (float y = 0.5; y < n; y++) {
            sum += getDist(
                uv +
                x / n * dx +
                y / n * dy
            ); 
        }
    }

    return sum / (n * n);
}

void main() {
    float sigDist = getSuperDist(vTexCoord);

    float slope = vSlope;
    if (uLogoLetter) {
        // Using screen-space derivatives for logo letters because skewed aspect ratios
        // result in blurry edges otherwise. However, use of screen-space derivatives
        // results in crappy looking text with regular letters text.
        slope = 0.7 / length(vec2(dFdy(sigDist), dFdx(sigDist)));
    }

    float opa = clamp((sigDist - 0.5) * slope + 0.5, 0.0, 1.0);
    // Evaluate opposing viewport fades per fragment so central ink stays visible.
    if (maxValue(uViewportEdgeFadeDistance) > -1e10) {
        float fade = minValue(
            ((vec4(1.0, 1.0, 0.0, 0.0) + vec4(-1.0, -1.0, 1.0, 1.0) * vUnitPos.yxyx) *
                uViewportSize.yxyx - uViewportEdgeFadeDistance) / uViewportEdgeFadeWidth);
        opa *= clamp(fade, 0.0, 1.0);
    }

    opa = pow(opa, vGamma);

    fragColor = vColor * opa;

    if (uPickingEnabled) {
        fragColor = vPickingColor;
    }
}
`,Xl=`layout(std140) uniform Mark {
    uniform mediump float uSdfNumerator;

    uniform mediump vec2 uD; // dx & dy

    uniform mediump vec4 uViewportEdgeFadeWidth;
    uniform mediump vec4 uViewportEdgeFadeDistance;
        
    uniform bool uSqueeze;
    uniform bool uLogoLetter;

    // x: -1, 0, 1 = left, center, right
    // y: -1, 0, 1 = top, middle, bottom 
    uniform lowp ivec2 uAlign;

    uniform mediump float uPaddingX;
    uniform bool uFlushX;
    uniform mediump float uPaddingY;
    uniform bool uFlushY;

#pragma markUniforms
};
`,Zl={left:-1,center:0,right:1},Ql={top:-1,middle:0,bottom:1,alphabetic:1,baseline:1},$l=class extends sl{getAttributes(){return[`uniqueId`,`x`,`x2`,`y`,`y2`,`xOffset`,`yOffset`,`x2Offset`,`y2Offset`,`fill`,`size`,`opacity`,`fillOpacity`,`angle`]}initializeGraphics(){super.initializeGraphics(),this.createAndLinkShaders(Jl,Yl,[Xl])}finalizeGraphicsInitialization(){super.finalizeGraphicsInitialization(),this.gl.useProgram(this.programInfo.program);let e=this.properties;this.registerMarkUniformValue(`uPaddingX`,e.paddingX),this.registerMarkUniformValue(`uPaddingY`,e.paddingY),this.registerMarkUniformValue(`uFlushX`,e.flushX,e=>!!e),this.registerMarkUniformValue(`uFlushY`,e.flushY,e=>!!e),this.registerMarkUniformValue(`uSqueeze`,e.squeeze,e=>!!e),this.registerMarkUniformValue(`uLogoLetter`,e.logoLetters,e=>!!e),this.registerMarkUniformValue(`uSdfNumerator`,e.logoLetters,e=>this.font.metrics.common.base*.35*(e?.5:1)),this.registerMarkUniformVector(`uViewportEdgeFadeWidth`,[e.viewportEdgeFadeWidthTop,e.viewportEdgeFadeWidthRight,e.viewportEdgeFadeWidthBottom,e.viewportEdgeFadeWidthLeft]),this.registerMarkUniformVector(`uViewportEdgeFadeDistance`,[e.viewportEdgeFadeDistanceTop,e.viewportEdgeFadeDistanceRight,e.viewportEdgeFadeDistanceBottom,e.viewportEdgeFadeDistanceLeft]),So(this.markUniformInfo,{uAlign:[Zl[e.align],Ql[e.baseline]],uD:[e.dx,-e.dy]})}registerMarkUniformVector(e,t){let n=this.createMarkUniformSetter(e),r=[],i=()=>n(r.map(e=>e()));for(let e of t)r.push(he(e)?this.unitView.paramRuntime.watchExpression(e,i):()=>e);i()}updateGraphicsData(t){let r=this.encoding,a=this.properties,o=he(a.logoLetters)?this.unitView.paramRuntime.evaluateAndGet(a.logoLetters):a.logoLetters,s=this.encoders.text,c=0,u=`format`in r.text?l(r.text.format):e=>e,d=e=>{let t=u(e);return i(t)?t.length:t===null?0:(``+t).length},f=Hc(t),p=new Map;for(let{blocks:t}of f.facets)for(let r of t){let t=n(r);if(!t)continue;let i=ye(r),a=Uc(r,s,i);p.set(r,{record:i,read:a});for(let n=0;n<t;n++)c+=d(a(e(r,n)))}let m=new Yc({encoders:this.encoders,attributes:this.getEncodingAttributes(),properties:{align:a.align,baseline:a.baseline,logoLetters:o},fontMetrics:this.font.metrics,numCharacters:c});m.addReadout(t,p);let h=m.toArrays();this.rangeMap.migrateEntries(h.rangeMap),this.updateBufferInfo(h)}prepareRender(e){let t=super.prepareRender(e);return t.push(()=>{Y(this.programInfo,{uTexture:this.rendererResources.getFontTexture(this.font.bitmapUrl)})}),t.push(()=>this.bindOrSetMarkUniformBlock()),t.push(()=>X(this.gl,this.programInfo,this.vertexArrayInfo)),t}render(e){let t=this.gl;return this.createRenderCallback((e,n)=>ko(t,this.vertexArrayInfo,t.TRIANGLES,n,e),e)}},eu={x:8,y:9},tu={point:Al,rect:Vl,raster:Il,arrow:_l,rule:Kl,tick:Kl,link:El,text:$l};function nu(e,t,n){let r=tu[e.getType()];if(!r)throw Error(`Unsupported WebGL mark type: `+e.getType());return new r(e,t,n)}var ru=class{#e=!1;#t=new Map;#n=new Map;#r=0;#i={};beginDrawPass(){this.#r++}createSharedScaleBinding(e,t,n){let r=this.glHelper.gl,i=r.getUniformBlockIndex(t,`SharedScale_`+n);if(i===r.INVALID_INDEX)return;let a=eu[n];r.uniformBlockBinding(t,i,a);let o=this.#n.get(e),{buffer:s,refresh:c}=o.uniforms??=this.#a(e);return()=>{c(),this.#i[n]!==s&&(r.bindBufferBase(r.UNIFORM_BUFFER,a,s),this.#i[n]=s)}}#a(e){let t=this.glHelper.gl,n=t.createBuffer(),r=new Float32Array(12),i=r.subarray(4,8),a=new Int32Array(r.buffer,32,1),o=new Uint32Array(r.buffer),s=new Uint32Array(o.length),c=e.getMappingRef(),l=-1,u=c.get();return t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferData(t.UNIFORM_BUFFER,r.byteLength,t.DYNAMIC_DRAW),{buffer:n,refresh:()=>{if(l===this.#r)return;let d=c.get(),f=l<0;if(l=this.#r,!f&&d===u)return;u=d;let p=$s(d);r[0]=p[0],r[1]=p[1],r[2]=p[2]??0,se(d.props)?a[0]=ys(e,i):(i.fill(0),a[0]=0),(f||o.some((e,t)=>e!==s[t]))&&(t.bindBuffer(t.UNIFORM_BUFFER,n),t.bufferSubData(t.UNIFORM_BUFFER,0,r),s.set(o))}}}#o=new Map;#s=new Map;#c=new Map;getCategoricalTexture(e){return this.#c.get(e)}#l(e){let t=e.getScale(),n=this.#c.get(e);if(!C(t.type)){n&&this.glHelper.gl.deleteTexture(n),this.#c.delete(e);return}let r=t.props.domainIndexer,i=t.domain().map(e=>r(e)),a=i.reduce((e,t)=>Math.max(e,t+1),1),o=this.glHelper.gl,s=o.getParameter(o.MAX_TEXTURE_SIZE),c=Math.min(a,s),l=Math.ceil(a/c);if(l>s)throw Error(`Too many categorical IDs for a WebGL domain texture.`);let u=new Uint32Array(c*l);i.forEach((e,t)=>{u[e]=t+1});let d=n??o.createTexture();this.#u(d,u,c,l,o.R32UI,o.RED_INTEGER),this.#c.set(e,d)}getGapTexture(e){let t=e.getScale().gapPositions(),n=this.#s.get(e);if(n?.cuts===t)return n.texture;let r=this.glHelper.gl,i=Math.min(Math.max(1,t.length),r.getParameter(r.MAX_TEXTURE_SIZE)),a=Math.max(1,Math.ceil(t.length/i));if(a>r.getParameter(r.MAX_TEXTURE_SIZE))throw Error(`Too many grouping gaps for a WebGL cut texture.`);let o=new Uint32Array(i*a*2);for(let e=0;e<t.length;e++)o[2*e]=Math.floor(t[e]/4096),o[2*e+1]=t[e]%4096;let s=n?.texture??r.createTexture();return this.#u(s,o,i,a,r.RG32UI,r.RG_INTEGER),this.#s.set(e,{cuts:t,texture:s}),s}#u(e,t,n,r,i,a){let o=this.glHelper.gl,s=o.getParameter(o.TEXTURE_BINDING_2D);o.bindTexture(o.TEXTURE_2D,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_BASE_LEVEL,0),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAX_LEVEL,0),o.texImage2D(o.TEXTURE_2D,0,i,n,r,0,a,o.UNSIGNED_INT,t),o.bindTexture(o.TEXTURE_2D,s)}constructor(e){this.glHelper=e,e.setResourceFinalizer(()=>this.dispose())}#d(e){this.#m();let t=nu(e,this.glHelper,this),n={mark:e,graphics:t,state:`compiling`,ownerDisposed:!1,readout:void 0,dataRevision:-1,configurationRevision:-1,encodedDataRevision:-1,gapKey:S(e.encoders),scaleResolutions:new Set};this.#t.set(e,n),e.unitView.registerDisposer(()=>{n.ownerDisposed=!0,this.releaseMark(e)});try{this.#g(n),t.initializeGraphics()}catch(e){throw n.state=`failed`,this.#v(n),t.dispose(),e}return n}prepareMarks(e){let t=this.#f(e);try{this.#p(t.entries)}catch(e){t.firstError??=e}if(t.firstError)throw t.firstError}#f(e){this.#m();let t=[],n;for(let r of new Set(e))try{let e=this.#t.get(r);e&&e.gapKey!==S(r.encoders)&&this.releaseMark(r);let n=r.getType()!=`text`||rl(r).metrics;!this.#t.has(r)&&r.encoders&&n&&t.push(this.#d(r))}catch(e){n??=e}return{entries:t,firstError:n}}hasStructuralChanges(e){return Array.from(e).some(e=>this.#t.get(e.mark)!==e||e.gapKey!==S(e.mark.encoders))}#p(e){let t;for(let n of e)try{n.graphics.finalizeGraphicsInitialization(),n.state=`ready`}catch(e){n.state=`failed`,this.#v(n),n.graphics.dispose(),t??=e}if(t)throw t}releaseMark(e){let t=this.#t.get(e);t&&(this.#t.delete(e),t.state=`disposed`,t.graphics.dispose(),this.#v(t))}getMarkRenderingDebugState(e){let t=this.#t.get(e),n=t?.graphics.getDebugState();return{ready:!!(t?.state==`ready`&&t.graphics.isReady()),markUniformsAltered:n?.markUniformsAltered??!1,vertexCount:n?.vertexCount,allocatedVertices:n?.allocatedVertices,rangeCount:n?.rangeCount??0}}getMarkEntry(e){return this.#t.get(e)}isEntryActive(e){return e.state==`ready`&&this.#t.get(e.mark)===e}isEntryDrawable(e){return this.isEntryActive(e)&&e.readout?.dataRevision!==-1&&e.graphics.isReady()}synchronize(e){if(!this.#e)for(let t of e){if(!this.isEntryActive(t))continue;let e=t.mark;e.initializeRenderingRevisions([],{trackResources:!1});let n=e.unitView.getDataReadout();n?.completed&&(t.readout!==n||t.dataRevision!=n.dataRevision||t.configurationRevision!=e.getRenderingRevision(`configuration`)||t.encodedDataRevision!=e.getEncodedDataRevision())&&(t.graphics.updateGraphicsData(n),this.#h(t))}}prepareFontBitmap(e){this.#m();let t=this.#o.get(e);if(t)return t.ready;let n=this.glHelper.gl,r,i=new Promise((t,i)=>{r=Di(n,{src:e,min:n.LINEAR},a=>{a?(this.#o.delete(e),n.deleteTexture(r),i(a)):this.#e?i(Error(`WebGL renderer resources were disposed while loading a font.`)):t()})});return this.#o.set(e,{texture:r,ready:i}),i}getFontTexture(e){this.#m();let t=this.#o.get(e);if(!t)throw Error(`Font bitmap has not been prepared: `+e);return t.texture}dispose(){if(this.#e)return;this.#e=!0;for(let e of Array.from(this.#t.keys()))this.releaseMark(e);let e=this.glHelper.gl;for(let{texture:t}of this.#o.values())e.deleteTexture(t);this.#o.clear();for(let{texture:t}of this.#s.values())e.deleteTexture(t);this.#s.clear()}#m(){if(this.#e)throw Error(`WebGL renderer resources have been disposed.`)}#h(e){let t=e.mark;t.initializeRenderingRevisions([],{trackResources:!1});let n=t.unitView.getDataReadout();e.readout=n,e.dataRevision=n?.dataRevision??-1,e.configurationRevision=t.getRenderingRevision(`configuration`)??-1,e.encodedDataRevision=t.getEncodedDataRevision()}#g(e){for(let[t,n]of Object.entries(e.mark.encoders)){if(!n.scale)continue;let r=f(n.channelDef)?.resolutionChannel??t;if(!T(r))continue;let i=e.mark.unitView.getScaleResolution(r);if(!i||e.scaleResolutions.has(i))continue;e.scaleResolutions.add(i),this.#_(i);let a=this.#n.get(i);if(a){a.count++;continue}this.glHelper.createRangeTexture(i),this.#l(i);let o=i.getScale(),s=C(o.type)?i.getDomainRef().get():void 0;this.#n.set(i,{count:1,dispose:i.observeMapping(()=>{this.#_(i),this.glHelper.createRangeTexture(i,!0);let e=i.getScale(),t=C(e.type)?i.getDomainRef().get():void 0;(t!==s||e!==o)&&(s=t,o=e,this.#l(i))})})}}#_(e){let t=this.#s.get(e);t&&!se(e.getScale().props)&&(this.glHelper.gl.deleteTexture(t.texture),this.#s.delete(e))}#v(e){for(let t of e.scaleResolutions){let e=this.#n.get(t);if(e&&(e.count--,e.count==0)){e.dispose(),this.#n.delete(t);let n=e.uniforms?.buffer;n&&this.glHelper.gl.deleteBuffer(n);let r=this.#s.get(t);r&&this.glHelper.gl.deleteTexture(r.texture),this.#s.delete(t);let i=this.#c.get(t);i&&this.glHelper.gl.deleteTexture(i),this.#c.delete(t)}}e.scaleResolutions.clear()}};function iu(e){let{runs:t,webGLHelper:n,markAdapter:r,logicalWidth:i,logicalHeight:a,pixelRatio:o}=e,s=n.gl,c=Math.ceil(i*o),l=Math.ceil(a*o);au(s,c,l);let u=Pe(e),d=rs(s,[{format:s.RGBA,type:s.UNSIGNED_BYTE,minMag:s.LINEAR,wrap:s.CLAMP_TO_EDGE}],c,l);try{for(let e of t){let t=new _c({picking:!1,applyViewOpacity:!1},{webGLHelper:n,markAdapter:r,canvasSize:{width:i,height:a},devicePixelRatio:o,framebufferInfo:d,markPredicate:t=>e.marks.has(t),pixelOffset:0});u.collectRenderCommands(t),t.finish(),t.render();let f=it(e.bounds,o,c,l),p=xc(s,d,`image/png`,{...f,unpremultiplyAlpha:!0});rt(e,f,o,p)}}finally{s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteTexture(d.attachments[0]),s.deleteFramebuffer(d.framebuffer)}}function au(e,t,n){let r=e.getParameter(e.MAX_RENDERBUFFER_SIZE),i=e.getParameter(e.MAX_TEXTURE_SIZE),a=Math.min(r,i);if(t<=0||n<=0||t>a||n>a)throw RangeError(`SVG raster dimensions ${t} x ${n} exceed the WebGL limit ${a}.`)}var ou={pages:[`Lato-Regular.webp`],chars:[{id:87,width:53,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:43.491,chnl:15,x:0,y:0,page:0},{id:124,width:17,height:50,xoffset:0,yoffset:-32.193000000000005,xadvance:10.521,chnl:15,x:0,y:42,page:0},{id:40,width:20,height:49,xoffset:0,yoffset:-32.571000000000005,xadvance:11.214,chnl:15,x:0,y:94,page:0},{id:41,width:19,height:49,xoffset:0,yoffset:-32.571000000000005,xadvance:11.214,chnl:15,x:0,y:145,page:0},{id:36,width:32,height:49,xoffset:0,yoffset:-34.419000000000004,xadvance:24.360000000000003,chnl:15,x:0,y:196,page:0},{id:125,width:21,height:48,xoffset:0,yoffset:-32.193000000000005,xadvance:12.642000000000001,chnl:15,x:0,y:247,page:0},{id:91,width:22,height:48,xoffset:0,yoffset:-32.193000000000005,xadvance:12.852,chnl:15,x:0,y:297,page:0},{id:93,width:19,height:48,xoffset:0,yoffset:-32.193000000000005,xadvance:12.852,chnl:15,x:0,y:347,page:0},{id:123,width:21,height:48,xoffset:0,yoffset:-32.193000000000005,xadvance:12.642000000000001,chnl:15,x:0,y:397,page:0},{id:106,width:19,height:48,xoffset:0,yoffset:-30.639000000000003,xadvance:10.08,chnl:15,x:0,y:447,page:0},{id:81,width:43,height:47,xoffset:0,yoffset:-30.429000000000002,xadvance:33.621,chnl:15,x:21,y:447,page:0},{id:77,width:45,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:38.997,chnl:15,x:66,y:447,page:0},{id:64,width:43,height:44,xoffset:0,yoffset:-28.539,xadvance:35.133,chnl:15,x:23,y:397,page:0},{id:92,width:28,height:43,xoffset:0,yoffset:-30.933000000000003,xadvance:18.984,chnl:15,x:68,y:397,page:0},{id:47,width:28,height:43,xoffset:0,yoffset:-30.933000000000003,xadvance:18.984,chnl:15,x:98,y:397,page:0},{id:109,width:42,height:32,xoffset:0,yoffset:-21.609,xadvance:34.545,chnl:15,x:113,y:447,page:0},{id:119,width:42,height:31,xoffset:0,yoffset:-21.315,xadvance:32.991,chnl:15,x:157,y:447,page:0},{id:42,width:25,height:42,xoffset:0,yoffset:-31.626,xadvance:17.85,chnl:15,x:128,y:397,page:0},{id:37,width:42,height:41,xoffset:0,yoffset:-30.387,xadvance:33.663000000000004,chnl:15,x:155,y:397,page:0},{id:79,width:42,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:33.621,chnl:15,x:199,y:397,page:0},{id:102,width:24,height:41,xoffset:0,yoffset:-30.534000000000002,xadvance:14.721,chnl:15,x:243,y:397,page:0},{id:100,width:31,height:41,xoffset:0,yoffset:-30.933000000000003,xadvance:23.520000000000003,chnl:15,x:269,y:397,page:0},{id:98,width:32,height:41,xoffset:0,yoffset:-30.933000000000003,xadvance:23.520000000000003,chnl:15,x:302,y:397,page:0},{id:56,width:32,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:24.360000000000003,chnl:15,x:336,y:397,page:0},{id:38,width:40,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:29.904000000000003,chnl:15,x:370,y:397,page:0},{id:108,width:17,height:41,xoffset:0,yoffset:-30.933000000000003,xadvance:9.912,chnl:15,x:412,y:397,page:0},{id:107,width:31,height:41,xoffset:0,yoffset:-30.933000000000003,xadvance:21.336000000000002,chnl:15,x:431,y:397,page:0},{id:48,width:33,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:24.360000000000003,chnl:15,x:464,y:397,page:0},{id:71,width:38,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:30.681,chnl:15,x:21,y:347,page:0},{id:83,width:31,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:22.785,chnl:15,x:61,y:347,page:0},{id:63,width:27,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:18.795,chnl:15,x:94,y:347,page:0},{id:105,width:18,height:41,xoffset:0,yoffset:-30.639000000000003,xadvance:10.08,chnl:15,x:123,y:347,page:0},{id:51,width:32,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:24.360000000000003,chnl:15,x:143,y:347,page:0},{id:104,width:31,height:41,xoffset:0,yoffset:-30.933000000000003,xadvance:23.436,chnl:15,x:177,y:347,page:0},{id:67,width:37,height:41,xoffset:0,yoffset:-30.429000000000002,xadvance:28.056,chnl:15,x:210,y:347,page:0},{id:88,width:37,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:27.258000000000003,chnl:15,x:249,y:347,page:0},{id:68,width:40,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:31.941000000000003,chnl:15,x:288,y:347,page:0},{id:70,width:32,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:23.751,chnl:15,x:330,y:347,page:0},{id:34,width:23,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:15.561000000000002,chnl:15,x:364,y:347,page:0},{id:72,width:38,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:32.067,chnl:15,x:389,y:347,page:0},{id:73,width:18,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:11.760000000000002,chnl:15,x:429,y:347,page:0},{id:74,width:24,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:17.745,chnl:15,x:449,y:347,page:0},{id:75,width:38,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:27.825000000000003,chnl:15,x:24,y:297,page:0},{id:76,width:31,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:21.567,chnl:15,x:475,y:347,page:0},{id:66,width:35,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:27.153000000000002,chnl:15,x:64,y:297,page:0},{id:78,width:38,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:32.067,chnl:15,x:101,y:297,page:0},{id:33,width:18,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:11.298,chnl:15,x:141,y:297,page:0},{id:80,width:34,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:25.221,chnl:15,x:161,y:297,page:0},{id:65,width:38,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:28.434,chnl:15,x:197,y:297,page:0},{id:82,width:36,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:26.313000000000002,chnl:15,x:237,y:297,page:0},{id:35,width:33,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:275,y:297,page:0},{id:84,width:34,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.801000000000002,chnl:15,x:310,y:297,page:0},{id:85,width:37,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:30.891000000000002,chnl:15,x:346,y:297,page:0},{id:86,width:38,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:28.434,chnl:15,x:385,y:297,page:0},{id:39,width:16,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:8.568000000000001,chnl:15,x:425,y:297,page:0},{id:69,width:32,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.255000000000003,chnl:15,x:443,y:297,page:0},{id:89,width:36,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:26.208000000000002,chnl:15,x:23,y:247,page:0},{id:90,width:34,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:25.284000000000002,chnl:15,x:477,y:297,page:0},{id:49,width:31,height:40,xoffset:0,yoffset:-30.156000000000002,xadvance:24.360000000000003,chnl:15,x:61,y:247,page:0},{id:50,width:32,height:40,xoffset:0,yoffset:-30.429000000000002,xadvance:24.360000000000003,chnl:15,x:94,y:247,page:0},{id:57,width:32,height:40,xoffset:0,yoffset:-30.429000000000002,xadvance:24.360000000000003,chnl:15,x:128,y:247,page:0},{id:94,width:32,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:162,y:247,page:0},{id:96,width:21,height:40,xoffset:0,yoffset:-30.429000000000002,xadvance:16.8,chnl:15,x:196,y:247,page:0},{id:55,width:33,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:219,y:247,page:0},{id:54,width:33,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:254,y:247,page:0},{id:53,width:32,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:289,y:247,page:0},{id:52,width:33,height:40,xoffset:0,yoffset:-30.093000000000004,xadvance:24.360000000000003,chnl:15,x:323,y:247,page:0},{id:103,width:31,height:39,xoffset:0,yoffset:-21.630000000000003,xadvance:21.84,chnl:15,x:358,y:247,page:0},{id:112,width:32,height:39,xoffset:0,yoffset:-21.651,xadvance:23.541,chnl:15,x:391,y:247,page:0},{id:113,width:31,height:39,xoffset:0,yoffset:-21.651,xadvance:23.520000000000003,chnl:15,x:425,y:247,page:0},{id:116,width:25,height:39,xoffset:0,yoffset:-28.182000000000002,xadvance:15.057,chnl:15,x:458,y:247,page:0},{id:121,width:31,height:38,xoffset:0,yoffset:-21.273,xadvance:21.651,chnl:15,x:34,y:196,page:0},{id:59,width:18,height:36,xoffset:0,yoffset:-20.706,xadvance:10.983,chnl:15,x:485,y:247,page:0},{id:43,width:32,height:34,xoffset:0,yoffset:-24.486,xadvance:24.360000000000003,chnl:15,x:67,y:196,page:0},{id:60,width:30,height:33,xoffset:0,yoffset:-23.331000000000003,xadvance:24.360000000000003,chnl:15,x:101,y:196,page:0},{id:62,width:31,height:33,xoffset:0,yoffset:-23.331000000000003,xadvance:24.360000000000003,chnl:15,x:133,y:196,page:0},{id:117,width:30,height:32,xoffset:0,yoffset:-21.273,xadvance:23.415000000000003,chnl:15,x:166,y:196,page:0},{id:99,width:29,height:32,xoffset:0,yoffset:-21.609,xadvance:20.055,chnl:15,x:198,y:196,page:0},{id:110,width:31,height:32,xoffset:0,yoffset:-21.609,xadvance:23.436,chnl:15,x:229,y:196,page:0},{id:111,width:32,height:32,xoffset:0,yoffset:-21.609,xadvance:23.814,chnl:15,x:262,y:196,page:0},{id:126,width:32,height:26,xoffset:0,yoffset:-16.128,xadvance:24.360000000000003,chnl:15,x:201,y:447,page:0},{id:101,width:31,height:32,xoffset:0,yoffset:-21.609,xadvance:22.176000000000002,chnl:15,x:296,y:196,page:0},{id:114,width:25,height:32,xoffset:0,yoffset:-21.651,xadvance:15.288,chnl:15,x:329,y:196,page:0},{id:115,width:27,height:32,xoffset:0,yoffset:-21.609,xadvance:18.186,chnl:15,x:356,y:196,page:0},{id:97,width:28,height:32,xoffset:0,yoffset:-21.651,xadvance:20.874000000000002,chnl:15,x:385,y:196,page:0},{id:118,width:31,height:31,xoffset:0,yoffset:-21.273,xadvance:21.672,chnl:15,x:415,y:196,page:0},{id:61,width:31,height:29,xoffset:0,yoffset:-19.089000000000002,xadvance:24.360000000000003,chnl:15,x:448,y:196,page:0},{id:120,width:30,height:31,xoffset:0,yoffset:-21.273,xadvance:20.916,chnl:15,x:21,y:145,page:0},{id:58,width:18,height:31,xoffset:0,yoffset:-20.706,xadvance:10.5,chnl:15,x:53,y:145,page:0},{id:122,width:28,height:31,xoffset:0,yoffset:-21.273,xadvance:18.984,chnl:15,x:73,y:145,page:0},{id:95,width:28,height:16,xoffset:0,yoffset:0,xadvance:19.278000000000002,chnl:15,x:235,y:447,page:0},{id:45,width:23,height:24,xoffset:0,yoffset:-14.175,xadvance:15.603000000000002,chnl:15,x:481,y:196,page:0},{id:44,width:17,height:21,xoffset:0,yoffset:-4.956,xadvance:9.534,chnl:15,x:103,y:145,page:0},{id:46,width:18,height:15,xoffset:0,yoffset:-4.956,xadvance:9.912,chnl:15,x:0,y:497,page:0},{id:32,width:0,height:0,xoffset:0,yoffset:0,xadvance:10.752,chnl:15,x:20,y:497,page:0}],info:{face:`Lato Regular`,size:42,bold:0,italic:0,charset:` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_\`abcdefghijklmnopqrstuvwxyz{|}~`.split(``),unicode:1,stretchH:100,smooth:1,aa:1,padding:[0,0,0,0],spacing:[2,2]},common:{lineHeight:50.400000000000006,base:41.454,scaleW:512,scaleH:512,pages:1,packed:0,alphaChnl:0,redChnl:0,greenChnl:0,blueChnl:0},kernings:[]},su={thin:100,light:300,regular:400,normal:400,medium:500,bold:700,black:900},cu={family:`Lato`,style:`normal`,weight:400},lu=class{constructor(e,t){this._prepareBitmap=e,this.fontRepository=`https://raw.githubusercontent.com/etiennepinchon/aframe-fonts/master/fonts/`,this._fonts=new ge([],JSON.stringify),this._metadataPromises=new Map,this._fontPromises=new Map,this._promises=[];let n=t&&e?.(t);this._defaultFontEntry={metrics:Ic(ou),bitmapUrl:t,measurement:void 0},this._defaultFontEntry.measurement=this._createMeasurement(this._defaultFontEntry),n&&(n.catch(()=>{}),this._promises.push(n)),this._fonts.set(cu,this._defaultFontEntry)}async waitUntilReady(){await Promise.all(this._promises)}getFont(e=cu.family,t=`normal`,n=400){let r=uu(e,t,n),i=this._fonts.get(r);return i||(i={metrics:void 0,bitmapUrl:void 0,measurement:void 0},i.measurement=this._createMeasurement(i),this._fonts.set(r,i),this._promises.push(this._loadFontEntry(i,r))),i}requestFont(e){return this.getFont(e.font,e.fontStyle,e.fontWeight).measurement}_createMeasurement(e){let t=()=>e.metrics??this._defaultFontEntry.metrics;return{measureWidth:(e,n)=>t().measureWidth(e,n),getHeight:e=>{let n=t();return(n.capHeight+n.descent)/n.common.base*e}}}async _loadFontEntry(e,t){try{let n=mu(await this._loadMetadata(t.family),t),r=this.fontRepository+fu(t.family)+`/`+n.replace(/\.\w+/,``);e.bitmapUrl=r+`.png`;let i=this._loadFont(r+`.json`),a=this._prepareBitmap?.(e.bitmapUrl),[o]=await Promise.all([i,a]);e.metrics=o}catch{console.warn(`Cannot load font: "${t.family}". Using the embedded default font.`),e.metrics=this._defaultFontEntry.metrics,e.bitmapUrl=this._defaultFontEntry.bitmapUrl}}_loadFont(e){let t=this._fontPromises.get(e);return t||(t=fetch(e).then(e=>{if(!e.ok)throw Error(`Could not load font: `+e.status);return e}).then(e=>e.json()).then(e=>Ic(e)),this._fontPromises.set(e,t)),t}_loadMetadata(e){let t=fu(e),n=this._metadataPromises.get(t);if(!n){let e=this.fontRepository+t+`/METADATA.pb`;n=fetch(e).then(t=>{if(!t.ok)throw Error(`Could not load font metadata. Response status: `+t.status+`, url: `+e);return t}).then(e=>e.text()).then(e=>pu(e)).catch(e=>{console.warn(e.message)}),this._metadataPromises.set(t,n)}return n}getDefaultFont(){return this._defaultFontEntry}};function uu(e,t,n){return{family:e.toLowerCase()==`sans-serif`?cu.family:e,style:t,weight:du(n)}}function du(e){if(i(e)){let t=su[e.toLowerCase()];if(!t)throw Error(`Unknown font weight: `+e);return t}return e}function fu(e){return e.toLowerCase().replaceAll(/[^\w]/g,``)}function pu(e){let t=e.split(`
`),n=[],r;for(let e of t)if(e.startsWith(`fonts {`)&&(r={name:void 0,style:void 0,weight:void 0,filename:void 0,post_script_name:void 0,full_name:void 0,copyright:void 0}),e.startsWith(`}`)&&(n.push(r),r=void 0),r){let t=e.match(/^\s*([A-Za-z_]+):[ ]?"(.*)"$/);if(t){let e=t[1];r[e]=t[2]}if(t=e.match(/^\s*([A-Za-z_]+):[ ]?(\d+)$/),t){let e=t[1];r[e]=+t[2]}}return n}function mu(e,t){let n,r=1/0;for(let i of e)if(t.family.localeCompare(i.name,void 0,{sensitivity:`accent`})==0&&t.style==i.style){let e=Math.abs(t.weight-i.weight);e<r&&(r=e,n=i)}return n?.filename}function hu(e){let t=new fc(e.container,e.sizeSource,{powerPreference:e.powerPreference},e.onCanvasResize),n=new ru(t);return{surface:t,textMetrics:new lu(e=>n.prepareFontBitmap(e),at),getMarkRenderingDebugState:e=>n.getMarkRenderingDebugState(e),createRenderCoordinator:e=>new yc({...e,glHelper:t,markAdapter:n}),exportCanvas:e=>Ec({...e,glHelper:t,markAdapter:n}),exportRaster:e=>Dc({...e,glHelper:t,markAdapter:n}),rasterizeSvgRuns:e=>iu({...e,webGLHelper:t,markAdapter:n}),createCellIndexResolver:e=>et(e,(e,n,r)=>{let i=We(n,r,t.getDevicePixelRatio());return i.x-=Ke,e.isTriangle||(i.y-=Ke),i}),readPickingId:(e,n)=>{let r=t.getDevicePixelRatio(),i=gc(t.gl,t._pickingBufferInfo,e*r,n*r);return i[0]|i[1]<<8|i[2]<<16|i[3]<<24}}}export{hu as createWebGLRenderingBackend};