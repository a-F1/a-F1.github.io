var h={exports:{}},o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p;function E(){if(p)return o;p=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function n(s,e,i){var u=null;if(i!==void 0&&(u=""+i),e.key!==void 0&&(u=""+e.key),"key"in e){i={};for(var a in e)a!=="key"&&(i[a]=e[a])}else i=e;return e=i.ref,{$$typeof:t,type:s,key:u,ref:e!==void 0?e:null,props:i}}return o.Fragment=r,o.jsx=n,o.jsxs=n,o}var v;function R(){return v||(v=1,h.exports=E()),h.exports}var F=R();function f(t,r=0,n=100){return Math.min(n,Math.max(r,t))}function l(t,r){return f(Number.isFinite(t)?t:0,0,Math.max(0,r))}function P(t,r){return!Number.isFinite(t)||!Number.isFinite(r)?0:f(t/Math.max(1,r),0,1)}function _(t,r,n=3,s=n){const e=(M,T)=>{const c=M.slice(0,T);if(c.length===0||c.some(m=>m.width<=0||m.height<=0))throw new Error("Paired clips must have positive intrinsic dimensions");return c.reduce((m,d)=>m+2*d.width/d.height,0)/c.length},i=e(t,n),u=e(r,s),a=i/Math.max(1,n),x=u/Math.max(1,s);return{leftPairAspect:i,rightPairAspect:u,leftColumnWeight:a,rightColumnWeight:x,matrixAspect:a+x}}function j(t,r){if(t<=0||r<=0)throw new Error("Media dimensions must be positive");return`${t} / ${r}`}function A(t,r,n,s){const e=s>0?1/s:.03333333333333333,i=Math.max(.01,e*.45);return Math.abs(t-r)<=i?r:l(t,n)}function k(t,r,n){const s=A(t.currentTime,r.currentTime,r.duration||t.duration||0,n);return s!==r.currentTime&&(r.currentTime=s),Math.abs(t.currentTime-r.currentTime)}export{j as i,F as j,P as o,_ as p,k as s};
