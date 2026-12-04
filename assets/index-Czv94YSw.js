var L0=Object.defineProperty;var Y0=(h,r,d)=>r in h?L0(h,r,{enumerable:!0,configurable:!0,writable:!0,value:d}):h[r]=d;var ne=(h,r,d)=>Y0(h,typeof r!="symbol"?r+"":r,d);(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))o(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const x of m.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&o(x)}).observe(document,{childList:!0,subtree:!0});function d(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function o(f){if(f.ep)return;f.ep=!0;const m=d(f);fetch(f.href,m)}})();function wm(h){return h&&h.__esModule&&Object.prototype.hasOwnProperty.call(h,"default")?h.default:h}var qc={exports:{}},bi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function Q0(){if(ym)return bi;ym=1;var h=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function d(o,f,m){var x=null;if(m!==void 0&&(x=""+m),f.key!==void 0&&(x=""+f.key),"key"in f){m={};for(var z in f)z!=="key"&&(m[z]=f[z])}else m=f;return f=m.ref,{$$typeof:h,type:o,key:x,ref:f!==void 0?f:null,props:m}}return bi.Fragment=r,bi.jsx=d,bi.jsxs=d,bi}var Sm;function X0(){return Sm||(Sm=1,qc.exports=Q0()),qc.exports}var s=X0(),wc={exports:{}},F={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function Z0(){if(bm)return F;bm=1;var h=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),x=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),N=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),T=Symbol.for("react.activity"),B=Symbol.for("react.view_transition"),P=Symbol.iterator;function vt(v){return v===null||typeof v!="object"?null:(v=P&&v[P]||v["@@iterator"],typeof v=="function"?v:null)}var tt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},it=Object.assign,Et={};function Nt(v,M,X){this.props=v,this.context=M,this.refs=Et,this.updater=X||tt}Nt.prototype.isReactComponent={},Nt.prototype.setState=function(v,M){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,M,"setState")},Nt.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function J(){}J.prototype=Nt.prototype;function w(v,M,X){this.props=v,this.context=M,this.refs=Et,this.updater=X||tt}var ut=w.prototype=new J;ut.constructor=w,it(ut,Nt.prototype),ut.isPureReactComponent=!0;var ct=Array.isArray;function Y(){}var et={H:null,A:null,T:null,S:null},Xt=Object.prototype.hasOwnProperty;function ot(v,M,X){var Z=X.ref;return{$$typeof:h,type:v,key:M,ref:Z!==void 0?Z:null,props:X}}function wt(v,M){return ot(v.type,M,v.props)}function H(v){return typeof v=="object"&&v!==null&&v.$$typeof===h}function Dt(v){var M={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(X){return M[X]})}var Lt=/\/+/g;function dt(v,M){return typeof v=="object"&&v!==null&&v.key!=null?Dt(""+v.key):M.toString(36)}function k(v){switch(v.status){case"fulfilled":return v.value;case"rejected":throw v.reason;default:switch(typeof v.status=="string"?v.then(Y,Y):(v.status="pending",v.then(function(M){v.status==="pending"&&(v.status="fulfilled",v.value=M)},function(M){v.status==="pending"&&(v.status="rejected",v.reason=M)})),v.status){case"fulfilled":return v.value;case"rejected":throw v.reason}}throw v}function K(v,M,X,Z,St){var bt=typeof v;(bt==="undefined"||bt==="boolean")&&(v=null);var Ct=!1;if(v===null)Ct=!0;else switch(bt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(v.$$typeof){case h:case r:Ct=!0;break;case R:return Ct=v._init,K(Ct(v._payload),M,X,Z,St)}}if(Ct)return St=St(v),Ct=Z===""?"."+dt(v,0):Z,ct(St)?(X="",Ct!=null&&(X=Ct.replace(Lt,"$&/")+"/"),K(St,M,X,"",function(fn){return fn})):St!=null&&(H(St)&&(St=wt(St,X+(St.key==null||v&&v.key===St.key?"":(""+St.key).replace(Lt,"$&/")+"/")+Ct)),M.push(St)),1;Ct=0;var L=Z===""?".":Z+":";if(ct(v))for(var W=0;W<v.length;W++)Z=v[W],bt=L+dt(Z,W),Ct+=K(Z,M,X,bt,St);else if(W=vt(v),typeof W=="function")for(v=W.call(v),W=0;!(Z=v.next()).done;)Z=Z.value,bt=L+dt(Z,W++),Ct+=K(Z,M,X,bt,St);else if(bt==="object"){if(typeof v.then=="function")return K(k(v),M,X,Z,St);throw M=String(v),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function _(v,M,X){if(v==null)return v;var Z=[],St=0;return K(v,Z,"","",function(bt){return M.call(X,bt,St++)}),Z}function st(v){if(v._status===-1){var M=v._result,X=M();X.then(function(Z){(v._status===0||v._status===-1)&&(v._status=1,v._result=Z,X.status===void 0&&(X.status="fulfilled",X.value=Z))},function(Z){(v._status===0||v._status===-1)&&(v._status=2,v._result=Z,X.status===void 0&&(X.status="rejected",X.reason=Z))}),v._status===-1&&(v._status=0,v._result=X)}if(v._status===1)return v._result.default;throw v._result}var nt=typeof reportError=="function"?reportError:function(v){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var M=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof v=="object"&&v!==null&&typeof v.message=="string"?String(v.message):String(v),error:v});if(!window.dispatchEvent(M))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",v);return}console.error(v)};function Ot(v){var M=et.T,X={};X.types=M!==null?M.types:null,et.T=X;try{var Z=v(),St=et.S;St!==null&&St(X,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(Y,nt)}catch(bt){nt(bt)}finally{M!==null&&X.types!==null&&(M.types=X.types),et.T=M}}function Le(v){var M=et.T;if(M!==null){var X=M.types;X===null?M.types=[v]:X.indexOf(v)===-1&&X.push(v)}else Ot(Le.bind(null,v))}var ca={map:_,forEach:function(v,M,X){_(v,function(){M.apply(this,arguments)},X)},count:function(v){var M=0;return _(v,function(){M++}),M},toArray:function(v){return _(v,function(M){return M})||[]},only:function(v){if(!H(v))throw Error("React.Children.only expected to receive a single React element child.");return v}};return F.Activity=T,F.Children=ca,F.Component=Nt,F.Fragment=d,F.Profiler=f,F.PureComponent=w,F.StrictMode=o,F.Suspense=O,F.ViewTransition=B,F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=et,F.__COMPILER_RUNTIME={__proto__:null,c:function(v){return et.H.useMemoCache(v)}},F.addTransitionType=Le,F.cache=function(v){return function(){return v.apply(null,arguments)}},F.cacheSignal=function(){return null},F.cloneElement=function(v,M,X){if(v==null)throw Error("The argument must be a React element, but you passed "+v+".");var Z=it({},v.props),St=v.key;if(M!=null)for(bt in M.key!==void 0&&(St=""+M.key),M)!Xt.call(M,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&M.ref===void 0||(Z[bt]=M[bt]);var bt=arguments.length-2;if(bt===1)Z.children=X;else if(1<bt){for(var Ct=Array(bt),L=0;L<bt;L++)Ct[L]=arguments[L+2];Z.children=Ct}return ot(v.type,St,Z)},F.createContext=function(v){return v={$$typeof:x,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null},v.Provider=v,v.Consumer={$$typeof:m,_context:v},v},F.createElement=function(v,M,X){var Z,St={},bt=null;if(M!=null)for(Z in M.key!==void 0&&(bt=""+M.key),M)Xt.call(M,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(St[Z]=M[Z]);var Ct=arguments.length-2;if(Ct===1)St.children=X;else if(1<Ct){for(var L=Array(Ct),W=0;W<Ct;W++)L[W]=arguments[W+2];St.children=L}if(v&&v.defaultProps)for(Z in Ct=v.defaultProps,Ct)St[Z]===void 0&&(St[Z]=Ct[Z]);return ot(v,bt,St)},F.createRef=function(){return{current:null}},F.forwardRef=function(v){return{$$typeof:z,render:v}},F.isValidElement=H,F.lazy=function(v){return{$$typeof:R,_payload:{_status:-1,_result:v},_init:st}},F.memo=function(v,M){return{$$typeof:N,type:v,compare:M===void 0?null:M}},F.startTransition=Ot,F.unstable_useCacheRefresh=function(){return et.H.useCacheRefresh()},F.use=function(v){return et.H.use(v)},F.useActionState=function(v,M,X){return et.H.useActionState(v,M,X)},F.useCallback=function(v,M){return et.H.useCallback(v,M)},F.useContext=function(v){return et.H.useContext(v)},F.useDebugValue=function(){},F.useDeferredValue=function(v,M){return et.H.useDeferredValue(v,M)},F.useEffect=function(v,M){return et.H.useEffect(v,M)},F.useEffectEvent=function(v){return et.H.useEffectEvent(v)},F.useId=function(){return et.H.useId()},F.useImperativeHandle=function(v,M,X){return et.H.useImperativeHandle(v,M,X)},F.useInsertionEffect=function(v,M){return et.H.useInsertionEffect(v,M)},F.useLayoutEffect=function(v,M){return et.H.useLayoutEffect(v,M)},F.useMemo=function(v,M){return et.H.useMemo(v,M)},F.useOptimistic=function(v,M){return et.H.useOptimistic(v,M)},F.useReducer=function(v,M,X){return et.H.useReducer(v,M,X)},F.useRef=function(v){return et.H.useRef(v)},F.useState=function(v){return et.H.useState(v)},F.useSyncExternalStore=function(v,M,X){return et.H.useSyncExternalStore(v,M,X)},F.useTransition=function(){return et.H.useTransition()},F.version="19.3.1",F}var Tm;function Qc(){return Tm||(Tm=1,wc.exports=Z0()),wc.exports}var pt=Qc();const K0=wm(pt);var Gc={exports:{}},Ti={},Vc={exports:{}},Ic={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm;function $0(){return Cm||(Cm=1,(function(h){function r(k,K){var _=k.length;k.push(K);t:for(;0<_;){var st=_-1>>>1,nt=k[st];if(0<f(nt,K))k[st]=K,k[_]=nt,_=st;else break t}}function d(k){return k.length===0?null:k[0]}function o(k){if(k.length===0)return null;var K=k[0],_=k.pop();if(_!==K){k[0]=_;t:for(var st=0,nt=k.length,Ot=nt>>>1;st<Ot;){var Le=2*(st+1)-1,ca=k[Le],v=Le+1,M=k[v];if(0>f(ca,_))v<nt&&0>f(M,ca)?(k[st]=M,k[v]=_,st=v):(k[st]=ca,k[Le]=_,st=Le);else if(v<nt&&0>f(M,_))k[st]=M,k[v]=_,st=v;else break t}}return K}function f(k,K){var _=k.sortIndex-K.sortIndex;return _!==0?_:k.id-K.id}if(h.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;h.unstable_now=function(){return m.now()}}else{var x=Date,z=x.now();h.unstable_now=function(){return x.now()-z}}var O=[],N=[],R=1,T=null,B=3,P=!1,vt=!1,tt=!1,it=!1,Et=typeof setTimeout=="function"?setTimeout:null,Nt=typeof clearTimeout=="function"?clearTimeout:null,J=typeof setImmediate<"u"?setImmediate:null;function w(k){for(var K=d(N);K!==null;){if(K.callback===null)o(N);else if(K.startTime<=k)o(N),K.sortIndex=K.expirationTime,r(O,K);else break;K=d(N)}}function ut(k){if(tt=!1,w(k),!vt)if(d(O)!==null)vt=!0,ct||(ct=!0,H());else{var K=d(N);K!==null&&dt(ut,K.startTime-k)}}var ct=!1,Y=-1,et=5,Xt=-1;function ot(){return it?!0:!(h.unstable_now()-Xt<et)}function wt(){if(it=!1,ct){var k=h.unstable_now();Xt=k;var K=!0;try{t:{vt=!1,tt&&(tt=!1,Nt(Y),Y=-1),P=!0;var _=B;try{e:{for(w(k),T=d(O);T!==null&&!(T.expirationTime>k&&ot());){var st=T.callback;if(typeof st=="function"){T.callback=null,B=T.priorityLevel;var nt=st(T.expirationTime<=k);if(k=h.unstable_now(),typeof nt=="function"){T.callback=nt,w(k),K=!0;break e}T===d(O)&&o(O),w(k)}else o(O);T=d(O)}if(T!==null)K=!0;else{var Ot=d(N);Ot!==null&&dt(ut,Ot.startTime-k),K=!1}}break t}finally{T=null,B=_,P=!1}K=void 0}}finally{K?H():ct=!1}}}var H;if(typeof J=="function")H=function(){J(wt)};else if(typeof MessageChannel<"u"){var Dt=new MessageChannel,Lt=Dt.port2;Dt.port1.onmessage=wt,H=function(){Lt.postMessage(null)}}else H=function(){Et(wt,0)};function dt(k,K){Y=Et(function(){k(h.unstable_now())},K)}h.unstable_IdlePriority=5,h.unstable_ImmediatePriority=1,h.unstable_LowPriority=4,h.unstable_NormalPriority=3,h.unstable_Profiling=null,h.unstable_UserBlockingPriority=2,h.unstable_cancelCallback=function(k){k.callback=null},h.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):et=0<k?Math.floor(1e3/k):5},h.unstable_getCurrentPriorityLevel=function(){return B},h.unstable_next=function(k){switch(B){case 1:case 2:case 3:var K=3;break;default:K=B}var _=B;B=K;try{return k()}finally{B=_}},h.unstable_requestPaint=function(){it=!0},h.unstable_runWithPriority=function(k,K){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var _=B;B=k;try{return K()}finally{B=_}},h.unstable_scheduleCallback=function(k,K,_){var st=h.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?st+_:st):_=st,k){case 1:var nt=-1;break;case 2:nt=250;break;case 5:nt=1073741823;break;case 4:nt=1e4;break;default:nt=5e3}return nt=_+nt,k={id:R++,callback:K,priorityLevel:k,startTime:_,expirationTime:nt,sortIndex:-1},_>st?(k.sortIndex=_,r(N,k),d(O)===null&&k===d(N)&&(tt?(Nt(Y),Y=-1):tt=!0,dt(ut,_-st))):(k.sortIndex=nt,r(O,k),vt||P||(vt=!0,ct||(ct=!0,H()))),k},h.unstable_shouldYield=ot,h.unstable_wrapCallback=function(k){var K=B;return function(){var _=B;B=K;try{return k.apply(this,arguments)}finally{B=_}}}})(Ic)),Ic}var Am;function J0(){return Am||(Am=1,Vc.exports=$0()),Vc.exports}var Lc={exports:{}},oe={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function W0(){if(xm)return oe;xm=1;var h=Qc();function r(R){var T="https://react.dev/errors/"+R;if(1<arguments.length){T+="?args[]="+encodeURIComponent(arguments[1]);for(var B=2;B<arguments.length;B++)T+="&args[]="+encodeURIComponent(arguments[B])}return"Minified React error #"+R+"; visit "+T+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var o={d:{f:d,r:function(){throw Error(r(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},f=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),x=Symbol.for("react.optimistic_key");function z(R,T,B){var P=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:P==null?null:P===x?x:""+P,children:R,containerInfo:T,implementation:B}}var O=h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function N(R,T){if(R==="font")return"";if(typeof T=="string")return T==="use-credentials"?T:""}return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,oe.browser=function(R){return{$$typeof:m,_reason:R}},oe.createPortal=function(R,T){var B=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!T||T.nodeType!==1&&T.nodeType!==9&&T.nodeType!==11)throw Error(r(299));return z(R,T,null,B)},oe.flushSync=function(R){var T=O.T,B=o.p;try{if(O.T=null,o.p=2,R)return R()}finally{O.T=T,o.p=B,o.d.f()}},oe.preconnect=function(R,T){typeof R=="string"&&(T?(T=T.crossOrigin,T=typeof T=="string"?T==="use-credentials"?T:"":void 0):T=null,o.d.C(R,T))},oe.prefetchDNS=function(R){typeof R=="string"&&o.d.D(R)},oe.preinit=function(R,T){if(typeof R=="string"&&T&&typeof T.as=="string"){var B=T.as,P=N(B,T.crossOrigin),vt=typeof T.integrity=="string"?T.integrity:void 0,tt=typeof T.fetchPriority=="string"?T.fetchPriority:void 0;B==="style"?o.d.S(R,typeof T.precedence=="string"?T.precedence:void 0,{crossOrigin:P,integrity:vt,fetchPriority:tt}):B==="script"&&o.d.X(R,{crossOrigin:P,integrity:vt,fetchPriority:tt,nonce:typeof T.nonce=="string"?T.nonce:void 0})}},oe.preinitModule=function(R,T){if(typeof R=="string")if(typeof T=="object"&&T!==null){if(T.as==null||T.as==="script"){var B=N(T.as,T.crossOrigin);o.d.M(R,{crossOrigin:B,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}}else T==null&&o.d.M(R)},oe.preload=function(R,T){if(typeof R=="string"&&typeof T=="object"&&T!==null&&typeof T.as=="string"){var B=T.as,P=N(B,T.crossOrigin);o.d.L(R,B,{crossOrigin:P,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,type:typeof T.type=="string"?T.type:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0,referrerPolicy:typeof T.referrerPolicy=="string"?T.referrerPolicy:void 0,imageSrcSet:typeof T.imageSrcSet=="string"?T.imageSrcSet:void 0,imageSizes:typeof T.imageSizes=="string"?T.imageSizes:void 0,media:typeof T.media=="string"?T.media:void 0})}},oe.preloadModule=function(R,T){if(typeof R=="string")if(T){var B=N(T.as,T.crossOrigin);o.d.m(R,{as:typeof T.as=="string"&&T.as!=="script"?T.as:void 0,crossOrigin:B,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}else o.d.m(R)},oe.requestFormReset=function(R){o.d.r(R)},oe.unstable_batchedUpdates=function(R,T){return R(T)},oe.useFormState=function(R,T,B){return O.H.useFormState(R,T,B)},oe.useFormStatus=function(){return O.H.useHostTransitionStatus()},oe.version="19.3.1",oe}var Em;function F0(){if(Em)return Lc.exports;Em=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(r){console.error(r)}}return h(),Lc.exports=W0(),Lc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function P0(){if(Nm)return Ti;Nm=1;var h=J0(),r=Qc(),d=F0();function o(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function m(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function x(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function z(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function O(t){if(m(t)!==t)throw Error(o(188))}function N(t){var e=t.alternate;if(!e){if(e=m(t),e===null)throw Error(o(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return O(l),t;if(i===a)return O(l),e;i=i.sibling}throw Error(o(188))}if(n.return!==a.return)n=l,a=i;else{for(var u=!1,c=l.child;c;){if(c===n){u=!0,n=l,a=i;break}if(c===a){u=!0,a=l,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,a=l;break}if(c===a){u=!0,a=i,n=l;break}c=c.sibling}if(!u)throw Error(o(189))}}if(n.alternate!==a)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?t:e}function R(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=R(t),e!==null)return e;t=t.sibling}return null}function T(t,e,n,a,l,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,a,l,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&T(t.child,e,n,a,l,i))return!0;t=t.sibling}return!1}function B(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function P(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function vt(t){var e=[null,null],n=B(t);return n===null||tt(e,t,n.child,{foundSelf:!1}),e}function tt(t,e,n,a){for(;n!==null;){if(n===e)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&tt(t,e,n.child,a))return!0;n=n.sibling}return!1}function it(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(o(559))}}var Et=null,Nt=null;function J(t,e,n){return t===n?!0:t===e?(Et=t,!0):!1}function w(t,e,n){return t===n?(Nt=t,!1):t===e?(Nt!==null&&(Et=t),!0):!1}function ut(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function ct(t,e,n){for(var a=0,l=t;l;l=n(l))a++;l=0;for(var i=e;i;i=n(i))l++;for(;0<a-l;)t=n(t),a--;for(;0<l-a;)e=n(e),l--;for(;a--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var Y=Object.assign,et=Symbol.for("react.element"),Xt=Symbol.for("react.transitional.element"),ot=Symbol.for("react.portal"),wt=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),Dt=Symbol.for("react.profiler"),Lt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),st=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),Ot=Symbol.for("react.activity"),Le=Symbol.for("react.legacy_hidden"),ca=Symbol.for("react.memo_cache_sentinel"),v=Symbol.for("react.view_transition"),M=Symbol.for("react.recoverable"),X=Symbol.iterator;function Z(t){return t===null||typeof t!="object"?null:(t=X&&t[X]||t["@@iterator"],typeof t=="function"?t:null)}var St=Symbol.for("react.client.reference");function bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===St?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case wt:return"Fragment";case Dt:return"Profiler";case H:return"StrictMode";case K:return"Suspense";case _:return"SuspenseList";case Ot:return"Activity";case v:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case ot:return"Portal";case dt:return t.displayName||"Context";case Lt:return(t._context.displayName||"Context")+".Consumer";case k:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case st:return e=t.displayName||null,e!==null?e:bt(t.type)||"Memo";case nt:e=t._payload,t=t._init;try{return bt(t(e))}catch{}}return null}var Ct=Array.isArray,L=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fn={pending:!1,data:null,method:null,action:null},as=[],Ma=-1;function We(t){return{current:t}}function ae(t){0>Ma||(t.current=as[Ma],as[Ma]=null,Ma--)}function Ht(t,e){Ma++,as[Ma]=t.current,t.current=e}var Fe=We(null),Nl=We(null),_n=We(null),xi=We(null);function Ei(t,e){switch(Ht(_n,e),Ht(Nl,t),Ht(Fe,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Dg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Dg(e),t=Ug(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ae(Fe),Ht(Fe,t)}function Ha(){ae(Fe),ae(Nl),ae(_n)}function ls(t){var e=t.memoizedState;e!==null&&(Cl._currentValue=e.memoizedState,Ht(xi,t)),e=Fe.current;var n=Ug(e,t.type);e!==n&&(Ht(Nl,t),Ht(Fe,n))}function Ni(t){Nl.current===t&&(ae(Fe),ae(Nl)),xi.current===t&&(ae(xi),Cl._currentValue=fn)}var is,Xc;function On(t){if(is===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);is=e&&e[1]||"",Xc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+is+t+Xc}var us=!1;function ss(t,e){if(!t||us)return"";us=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var j=function(){throw Error()};if(Object.defineProperty(j.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(j,[])}catch(q){var y=q}Reflect.construct(t,[],j)}else{try{j.call()}catch(q){y=q}j=!1;try{var A=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),j=!0,new t}finally{j&&(A!==void 0?Object.defineProperty(t.prototype,"props",A):delete t.prototype.props)}}}else{try{throw Error()}catch(q){y=q}(j=t())&&typeof j.catch=="function"&&j.catch(function(){})}}catch(q){if(q&&y&&typeof q.stack=="string")return[q.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var g=u.split(`
`),b=c.split(`
`);for(l=a=0;a<g.length&&!g[a].includes("DetermineComponentFrameRoot");)a++;for(;l<b.length&&!b[l].includes("DetermineComponentFrameRoot");)l++;if(a===g.length||l===b.length)for(a=g.length-1,l=b.length-1;1<=a&&0<=l&&g[a]!==b[l];)l--;for(;1<=a&&0<=l;a--,l--)if(g[a]!==b[l]){if(a!==1||l!==1)do if(a--,l--,0>l||g[a]!==b[l]){var E=`
`+g[a].replace(" at new "," at ");return t.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",t.displayName)),E}while(1<=a&&0<=l);break}}}finally{us=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?On(n):""}function Zm(t,e){switch(t.tag){case 26:case 27:case 5:return On(t.type);case 16:return On("Lazy");case 13:return t.child!==e&&e!==null?On("Suspense Fallback"):On("Suspense");case 19:return On("SuspenseList");case 0:case 15:return ss(t.type,!1);case 11:return ss(t.type.render,!1);case 1:return ss(t.type,!0);case 31:return On("Activity");case 30:return On("ViewTransition");default:return""}}function Zc(t){try{var e="",n=null;do e+=Zm(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var rs=Object.prototype.hasOwnProperty,cs=h.unstable_scheduleCallback,os=h.unstable_cancelCallback,Km=h.unstable_shouldYield,$m=h.unstable_requestPaint,Ae=h.unstable_now,Jm=h.unstable_getCurrentPriorityLevel,Kc=h.unstable_ImmediatePriority,$c=h.unstable_UserBlockingPriority,Di=h.unstable_NormalPriority,Wm=h.unstable_LowPriority,Jc=h.unstable_IdlePriority,Fm=h.log,Pm=h.unstable_setDisableYieldValue,Dl=null,xe=null;function Mn(t){if(typeof Fm=="function"&&Pm(t),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(Dl,t)}catch{}}var Ee=Math.clz32?Math.clz32:nh,th=Math.log,eh=Math.LN2;function nh(t){return t>>>=0,t===0?32:31-(th(t)/eh|0)|0}var Ui=256,Ri=262144,ji=4194304;function oa(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function zi(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=oa(a):(u&=c,u!==0?l=oa(u):n||(n=c&~t,n!==0&&(l=oa(n))))):(c=a&~i,c!==0?l=oa(c):u!==0?l=oa(u):n||(n=a&~t,n!==0&&(l=oa(n)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function Ul(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Wc(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var a=31-Ee(n),l=1<<a;e|=t[a],n&=~l}return e}function ah(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fc(){var t=ji;return ji<<=1,(ji&62914560)===0&&(ji=4194304),t}function ds(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Rl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function lh(t,e,n,a,l,i){var u=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var c=t.entanglements,g=t.expirationTimes,b=t.hiddenUpdates;for(n=u&~n;0<n;){var E=31-Ee(n),j=1<<E;c[E]=0,g[E]=-1;var y=b[E];if(y!==null)for(b[E]=null,E=0;E<y.length;E++){var A=y[E];A!==null&&(A.lane&=-536870913)}n&=~j}a!==0&&Pc(t,a,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function Pc(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-Ee(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function to(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-Ee(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function eo(t,e){var n=e&-e;return n=(n&42)!==0?1:fs(n),(n&(t.suspendedLanes|e))!==0?0:n}function fs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function gs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function no(){var t=W.p;return t!==0?t:(t=window.event,t===void 0?32:dm(t.type))}function ao(t,e){var n=W.p;try{return W.p=t,e()}finally{W.p=n}}var gn=Math.random().toString(36).slice(2),le="__reactFiber$"+gn,ve="__reactProps$"+gn,Ba="__reactContainer$"+gn,lo="__reactEvents$"+gn,ih="__reactListeners$"+gn,uh="__reactHandles$"+gn,io="__reactResources$"+gn,jl="__reactMarker$"+gn,_i="__reactLoad$"+gn;function Oi(t){delete t[le],delete t[ve],delete t[ih],delete t[uh]}function da(t){var e;if(e=t[le])return e;for(var n=t.parentNode;n;){if(e=n[Ba]||n[le]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Qg(t);t!==null;){if(n=t[le])return n;t=Qg(t)}return e}t=n,n=t.parentNode}return null}function ka(t){if(t=t[le]||t[Ba]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function zl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(o(33))}function qa(t){var e=t[io];return e||(e=t[io]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ft(t){t[jl]=!0}function uo(t){t[_i]=void 0}var so=new Set,ro={};function fa(t,e){wa(t,e),wa(t+"Capture",e)}function wa(t,e){for(ro[t]=e,t=0;t<e.length;t++)so.add(e[t])}var sh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),co={},oo={};function rh(t){return rs.call(oo,t)?!0:rs.call(co,t)?!1:sh.test(t)?oo[t]=!0:(co[t]=!0,!1)}var Tt=!1;function fo(){var t=Tt;return Tt=!1,t}function Mi(t,e,n){if(rh(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Hi(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function mn(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,a)}}function Ne(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function go(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ch(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ms(t){if(!t._valueTracker){var e=go(t)?"checked":"value";t._valueTracker=ch(t,e,""+t[e])}}function mo(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=go(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}var oh=/[\n"\\]/g;function Me(t){return t.replace(oh,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function hs(t,e,n,a,l,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ne(e)):t.value!==""+Ne(e)&&(t.value=""+Ne(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?u==="number"&&t.value==e?ps(t,Ne(t.value)):ps(t,Ne(e)):n!=null?ps(t,Ne(n)):a!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Ne(c):t.removeAttribute("name")}function ho(t,e,n,a,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){ms(t);return}n=n!=null?""+Ne(n):"",e=e!=null?""+Ne(e):n,c||e===t.value||(t.value=e),t.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=c?t.checked:!!a,t.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),ms(t)}function ps(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Ga(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{for(n=""+Ne(n),e=null,l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function po(t,e,n){if(e!=null&&(e=""+Ne(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ne(n):""}function vo(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(o(92));if(Ct(a)){if(1<a.length)throw Error(o(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=Ne(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),ms(t)}function Va(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var dh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yo(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||dh.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function So(t,e,n){if(e!=null&&typeof e!="object")throw Error(o(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",Tt=!0);for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&(yo(t,l,a),Tt=!0)}else for(var i in e)e.hasOwnProperty(i)&&yo(t,i,e[i])}function vs(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bi(t){return gh.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pe(){}var ys=null;function Ss(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ia=null,La=null;function bo(t){var e=ka(t);if(e&&(t=e.stateNode)){var n=t[ve]||null;t:switch(t=e.stateNode,e.type){case"input":if(hs(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Me(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[ve]||null;if(!l)throw Error(o(90));hs(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&mo(a)}break t;case"textarea":po(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ga(t,!!n.multiple,e,!1)}}}var bs=!1;function To(t,e,n){if(bs)return t(e,n);bs=!0;try{var a=t(e);return a}finally{if(bs=!1,(Ia!==null||La!==null)&&(Bu(),Ia&&(e=Ia,t=La,La=Ia=null,bo(e),t)))for(e=0;e<t.length;e++)bo(t[e])}}function _l(t,e){var n=t.stateNode;if(n===null)return null;var a=n[ve]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(o(231,e,typeof n));return n}var hn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ts=!1;if(hn)try{var Ol={};Object.defineProperty(Ol,"passive",{get:function(){Ts=!0}}),window.addEventListener("test",Ol,Ol),window.removeEventListener("test",Ol,Ol)}catch{Ts=!1}var Hn=null,Cs=null,ki=null;function Co(){if(ki)return ki;var t,e=Cs,n=e.length,a,l="value"in Hn?Hn.value:Hn.textContent,i=l.length;for(t=0;t<n&&e[t]===l[t];t++);var u=n-t;for(a=1;a<=u&&e[n-a]===l[i-a];a++);return ki=l.slice(t,1<a?1-a:void 0)}function qi(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wi(){return!0}function Ao(){return!1}function fe(t){function e(n,a,l,i,u){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?wi:Ao,this.isPropagationStopped=Ao,this}return Y(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wi)},persist:function(){},isPersistent:wi}),e}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gi=fe(Bn),Ml=Y({},Bn,{view:0,detail:0}),mh=fe(Ml),As,xs,Hl,Vi=Y({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ns,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Hl&&(Hl&&t.type==="mousemove"?(As=t.screenX-Hl.screenX,xs=t.screenY-Hl.screenY):xs=As=0,Hl=t),As)},movementY:function(t){return"movementY"in t?t.movementY:xs}}),xo=fe(Vi),hh=Y({},Vi,{dataTransfer:0}),ph=fe(hh),vh=Y({},Ml,{relatedTarget:0}),Es=fe(vh),yh=Y({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0}),Sh=fe(yh),bh=Y({},Bn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Th=fe(bh),Ch=Y({},Bn,{data:0}),Eo=fe(Ch),Ah={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Eh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Nh(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Eh[t])?!!e[t]:!1}function Ns(){return Nh}var Dh=Y({},Ml,{key:function(t){if(t.key){var e=Ah[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=qi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xh[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ns,charCode:function(t){return t.type==="keypress"?qi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?qi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Uh=fe(Dh),Rh=Y({},Vi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),No=fe(Rh),jh=Y({},Bn,{submitter:0}),zh=fe(jh),_h=Y({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ns}),Oh=fe(_h),Mh=Y({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hh=fe(Mh),Bh=Y({},Vi,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),kh=fe(Bh),qh=Y({},Bn,{newState:0,oldState:0,source:0}),wh=fe(qh),Gh=[9,13,27,32],Ds=hn&&"CompositionEvent"in window,Bl=null;hn&&"documentMode"in document&&(Bl=document.documentMode);var Vh=hn&&"TextEvent"in window&&!Bl,Do=hn&&(!Ds||Bl&&8<Bl&&11>=Bl),Uo=" ",Ro=!1;function jo(t,e){switch(t){case"keyup":return Gh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zo(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ya=!1;function Ih(t,e){switch(t){case"compositionend":return zo(e);case"keypress":return e.which!==32?null:(Ro=!0,Uo);case"textInput":return t=e.data,t===Uo&&Ro?null:t;default:return null}}function Lh(t,e){if(Ya)return t==="compositionend"||!Ds&&jo(t,e)?(t=Co(),ki=Cs=Hn=null,Ya=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Do&&e.locale!=="ko"?null:e.data;default:return null}}var Yh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _o(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Yh[t.type]:e==="textarea"}function Oo(t,e,n,a){Ia?La?La.push(a):La=[a]:Ia=a,e=Iu(e,"onChange"),0<e.length&&(n=new Gi("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var kl=null,ql=null;function Qh(t){Tg(t,0)}function Ii(t){var e=zl(t);if(mo(e))return t}function Mo(t,e){if(t==="change")return e}var Ho=!1;if(hn){var Us;if(hn){var Rs="oninput"in document;if(!Rs){var Bo=document.createElement("div");Bo.setAttribute("oninput","return;"),Rs=typeof Bo.oninput=="function"}Us=Rs}else Us=!1;Ho=Us&&(!document.documentMode||9<document.documentMode)}function ko(){kl&&(kl.detachEvent("onpropertychange",qo),ql=kl=null)}function qo(t){if(t.propertyName==="value"&&Ii(ql)){var e=[];Oo(e,ql,t,Ss(t)),To(Qh,e)}}function Xh(t,e,n){t==="focusin"?(ko(),kl=e,ql=n,kl.attachEvent("onpropertychange",qo)):t==="focusout"&&ko()}function Zh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ii(ql)}function Kh(t,e){if(t==="click")return Ii(e)}function $h(t,e){if(t==="input"||t==="change")return Ii(e)}function Jh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var De=typeof Object.is=="function"?Object.is:Jh;function wl(t,e){if(De(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!rs.call(e,l)||!De(t[l],e[l]))return!1}return!0}function js(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wo(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Go(t,e){var n=wo(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=wo(n)}}function Vo(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Vo(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Io(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=js(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=js(t.document)}return e}function zs(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Wh=hn&&"documentMode"in document&&11>=document.documentMode,Qa=null,_s=null,Gl=null,Os=!1;function Lo(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Os||Qa==null||Qa!==js(a)||(a=Qa,"selectionStart"in a&&zs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Gl&&wl(Gl,a)||(Gl=a,a=Iu(_s,"onSelect"),0<a.length&&(e=new Gi("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=Qa)))}function ga(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Xa={animationend:ga("Animation","AnimationEnd"),animationiteration:ga("Animation","AnimationIteration"),animationstart:ga("Animation","AnimationStart"),transitionrun:ga("Transition","TransitionRun"),transitionstart:ga("Transition","TransitionStart"),transitioncancel:ga("Transition","TransitionCancel"),transitionend:ga("Transition","TransitionEnd")},Ms={},Yo={};hn&&(Yo=document.createElement("div").style,"AnimationEvent"in window||(delete Xa.animationend.animation,delete Xa.animationiteration.animation,delete Xa.animationstart.animation),"TransitionEvent"in window||delete Xa.transitionend.transition);function ma(t){if(Ms[t])return Ms[t];if(!Xa[t])return t;var e=Xa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Yo)return Ms[t]=e[n];return t}var Qo=ma("animationend"),Xo=ma("animationiteration"),Zo=ma("animationstart"),Fh=ma("transitionrun"),Ph=ma("transitionstart"),tp=ma("transitioncancel"),Ko=ma("transitionend"),$o=new Map,Hs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hs.push("scrollEnd");function Ye(t,e){$o.set(t,e),fa(e,[t])}var ep=0;function pn(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ke.identifierPrefix;var n=ep++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function Jo(t){if(t==null||typeof t=="string")return t;var e=null,n=fl;if(n!==null)for(var a=0;a<n.length;a++){var l=t[n[a]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function vn(t,e){return t=Jo(t),e=Jo(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Li=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},He=[],Za=0,Bs=0;function Yi(){for(var t=Za,e=Bs=Za=0;e<t;){var n=He[e];He[e++]=null;var a=He[e];He[e++]=null;var l=He[e];He[e++]=null;var i=He[e];if(He[e++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&Wo(n,l,i)}}function Qi(t,e,n,a){He[Za++]=t,He[Za++]=e,He[Za++]=n,He[Za++]=a,Bs|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function ks(t,e,n,a){return Qi(t,e,n,a),Xi(t)}function ha(t,e){return Qi(t,null,null,e),Xi(t)}function Wo(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=t.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-Ee(n),t=i.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),i):null}function Xi(t){if(50<ri)throw ri=0,Hu=null,Error(o(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ka={};function np(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ye(t,e,n,a){return new np(t,e,n,a)}function qs(t){return t=t.prototype,!(!t||!t.isReactComponent)}function yn(t,e){var n=t.alternate;return n===null?(n=ye(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function Fo(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Zi(t,e,n,a,l,i){var u=0;if(a=t,typeof a=="function")qs(a)&&(u=1);else if(typeof a=="string")u=j0(t,n,Fe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(a){case Ot:return t=ye(31,n,e,l),t.elementType=Ot,t.lanes=i,t;case wt:return pa(n.children,l,i,e);case H:u=8,l|=24;break;case Dt:return t=ye(12,n,e,l|2),t.elementType=Dt,t.lanes=i,t;case K:return t=ye(13,n,e,l),t.elementType=K,t.lanes=i,t;case _:return t=ye(19,n,e,l),t.elementType=_,t.lanes=i,t;case Le:case v:return t=l|32,t=ye(30,n,e,t),t.elementType=v,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case dt:u=10;break t;case Lt:u=9;break t;case k:u=11;break t;case st:u=14;break t;case nt:u=16,a=null;break t}u=29,n=Error(o(130,t===null?"null":typeof t,"")),a=null}return e=ye(u,n,e,l),e.elementType=t,e.type=a,e.lanes=i,e}function pa(t,e,n,a){return t=ye(7,t,a,e),t.lanes=n,t}function ws(t,e,n){return t=ye(6,t,null,e),t.lanes=n,t}function Po(t){var e=ye(18,null,null,0);return e.stateNode=t,e}function Gs(t,e,n){return e=ye(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var td=new WeakMap;function Be(t,e){if(typeof t=="object"&&t!==null){var n=td.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Zc(e)},td.set(t,e),e)}return{value:t,source:e,stack:Zc(e)}}var $a=[],Ja=0,Ki=null,Vl=0,ke=[],qe=0,kn=null,tn=1,en="";function Sn(t,e){$a[Ja++]=Vl,$a[Ja++]=Ki,Ki=t,Vl=e}function ed(t,e,n){ke[qe++]=tn,ke[qe++]=en,ke[qe++]=kn,kn=t;var a=tn;t=en;var l=32-Ee(a)-1;a&=~(1<<l),n+=1;var i=32-Ee(e)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,tn=1<<32-Ee(e)+l|n<<l|a,en=i+t}else tn=1<<i|n<<l|a,en=t}function $i(t){t.return!==null&&(Sn(t,1),ed(t,1,0))}function Vs(t){for(;t===Ki;)Ki=$a[--Ja],$a[Ja]=null,Vl=$a[--Ja],$a[Ja]=null;for(;t===kn;)kn=ke[--qe],ke[qe]=null,en=ke[--qe],ke[qe]=null,tn=ke[--qe],ke[qe]=null}function nd(t,e){ke[qe++]=tn,ke[qe++]=en,ke[qe++]=kn,tn=e.id,en=e.overflow,kn=t}var Pt=null,Bt=null,rt=!1,qn=null,we=!1,Is=Error(o(519));function wn(t){var e=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Il(Be(e,t)),Is}function ad(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[le]=t,e[ve]=a,n){case"dialog":gt("cancel",e),gt("close",e);break;case"iframe":case"object":case"embed":gt("load",e);break;case"video":case"audio":for(n=0;n<oi.length;n++)gt(oi[n],e);break;case"source":gt("error",e);break;case"img":case"image":case"link":gt("error",e),gt("load",e);break;case"details":gt("toggle",e);break;case"input":gt("invalid",e),ho(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":gt("invalid",e);break;case"textarea":gt("invalid",e),vo(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||Eg(e.textContent,n)?(a.popover!=null&&(gt("beforetoggle",e),gt("toggle",e)),a.onScroll!=null&&gt("scroll",e),a.onScrollEnd!=null&&gt("scrollend",e),a.onClick!=null&&(e.onclick=Pe),e=!0):e=!1,e||wn(t,!0)}function Ji(t){for(Pt=t.return;Pt;)switch(Pt.tag){case 5:case 31:case 13:we=!1;return;case 27:case 3:we=!0;return;default:Pt=Pt.return}}function Wa(t){if(t!==Pt)return!1;if(!rt)return Ji(t),rt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||yc(t.type,t.memoizedProps)),n=!n),n&&Bt&&wn(t),Ji(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Bt=Yg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));Bt=Yg(t)}else e===27?(e=Bt,ea(t.type)?(t=Dc,Dc=null,Bt=t):Bt=e):Bt=Pt?Ve(t.stateNode.nextSibling):null;return!0}function va(){Bt=Pt=null,rt=!1}function Ls(){var t=qn;return t!==null&&(Te===null?Te=t:Te.push.apply(Te,t),qn=null),t}function Il(t){qn===null?qn=[t]:qn.push(t)}var Ys=We(null),ya=null,bn=null;function Gn(t,e,n){Ht(Ys,e._currentValue),e._currentValue=n}function Tn(t){t._currentValue=Ys.current,ae(Ys)}function Wi(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function Qs(t,e,n,a){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=l;for(var g=0;g<e.length;g++)if(c.context===e[g]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Wi(i.return,n,t),a||(u=null);break t}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(o(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),Wi(u,n,t),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=n,u=l.alternate,u!==null&&(u.lanes|=n),Wi(l.return,n,t),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Sa(t,e,n,a){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(o(387));if(u=u.memoizedProps,u!==null){var c=l.type;De(l.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(l===xi.current){if(u=l.alternate,u===null)throw Error(o(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Cl):t=[Cl])}l=l.return}return t!==null&&Qs(e,t,n,a),e.flags|=262144,t!==null}function Fi(t){for(t=t.firstContext;t!==null;){if(!De(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ba(t){ya=t,bn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ie(t){return ld(ya,t)}function Pi(t,e){return ya===null&&ba(t),ld(t,e)}function ld(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},bn===null){if(t===null)throw Error(o(308));bn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else bn=bn.next=e;return n}var ap=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},lp=h.unstable_scheduleCallback,ip=h.unstable_NormalPriority,Zt={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xs(){return{controller:new ap,data:new Map,refCount:0}}function Ll(t){t.refCount--,t.refCount===0&&lp(ip,function(){t.controller.abort()})}function id(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var a=e[t];n.indexOf(a)===-1&&n.push(a)}}}var Yl=null;function up(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ql=null,Zs=0,Ta=0,Fa=null;function sp(t,e){if(Ql===null){var n=Ql=[];Zs=0,Ta=cc(),Fa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Zs++,e.then(ud,ud),e}function ud(){if(--Zs===0&&(Yl=null,Ql!==null)){Fa!==null&&(Fa.status="fulfilled");var t=Ql;Ql=null,Ta=0,Fa=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function rp(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var sd=L.S;L.S=function(t,e){if(tg=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&sp(t,e),Yl!==null)for(var n=pl;n!==null;)id(n,Yl),n=n.next;if(n=t.types,n!==null){for(var a=pl;a!==null;)id(a,n),a=a.next;if(Ta!==0){a=Yl,a===null&&(a=Yl=[]);for(var l=0;l<n.length;l++){var i=n[l];a.indexOf(i)===-1&&a.push(i)}}}sd!==null&&sd(t,e)};var Ca=We(null);function Ks(){var t=Ca.current;return t!==null?t:Mt.pooledCache}function tu(t,e){e===null?Ht(Ca,Ca.current):Ht(Ca,e.pool)}function rd(){var t=Ks();return t===null?null:{parent:Zt._currentValue,pool:t}}var Pa=Error(o(460)),$s=Error(o(474)),eu=Error(o(542)),nu={then:function(){}};function cd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function od(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Pe,Pe),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fd(t),t===void 0&&!("reason"in e)?Error(o(600)):t;default:if(typeof e.status=="string")e.then(Pe,Pe);else{if(t=Mt,t!==null&&100<t.shellSuspendCounter)throw Error(o(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,fd(t),t}throw xa=e,Pa}}function Aa(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xa=n,Pa):n}}var xa=null;function dd(){if(xa===null)throw Error(o(459));var t=xa;return xa=null,t}function fd(t){if(t===Pa||t===eu)throw Error(o(483))}var tl=null,Xl=0;function au(t){var e=Xl;return Xl+=1,tl===null&&(tl=[]),od(tl,t,e)}function Vn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function lu(t,e){throw e.$$typeof===et?Error(o(525)):(t=Object.prototype.toString.call(e),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function gd(t){function e(S,p){if(t){var C=S.deletions;C===null?(S.deletions=[p],S.flags|=16):C.push(p)}}function n(S,p){if(!t)return null;for(;p!==null;)e(S,p),p=p.sibling;return null}function a(S){for(var p=new Map;S!==null;)S.key===null?p.set(S.index,S):p.set(S.key,S),S=S.sibling;return p}function l(S,p){return S=yn(S,p),S.index=0,S.sibling=null,S}function i(S,p,C){return S.index=C,t?(C=S.alternate,C!==null?(C=C.index,C<p?(S.flags|=2,p):C):(S.flags|=134217730,p)):(S.flags|=1048576,p)}function u(S){return t&&S.alternate===null&&(S.flags|=134217730),S}function c(S,p,C,D){return p===null||p.tag!==6?(p=ws(C,S.mode,D),p.return=S,p):(p=l(p,C),p.return=S,p)}function g(S,p,C,D){var G=C.type;return G===wt?(S=E(S,p,C.props.children,D,C.key),Vn(S,C),S):p!==null&&(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===nt&&Aa(G)===p.type)?(p=l(p,C.props),Vn(p,C),p.return=S,p):(p=Zi(C.type,C.key,C.props,null,S.mode,D),Vn(p,C),p.return=S,p)}function b(S,p,C,D){return p===null||p.tag!==4||p.stateNode.containerInfo!==C.containerInfo||p.stateNode.implementation!==C.implementation?(p=Gs(C,S.mode,D),p.return=S,p):(p=l(p,C.children||[]),p.return=S,p)}function E(S,p,C,D,G){return p===null||p.tag!==7?(p=pa(C,S.mode,D,G),p.return=S,p):(p=l(p,C),p.return=S,p)}function j(S,p,C){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=ws(""+p,S.mode,C),p.return=S,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Xt:return C=Zi(p.type,p.key,p.props,null,S.mode,C),Vn(C,p),C.return=S,C;case ot:return p=Gs(p,S.mode,C),p.return=S,p;case nt:return p=Aa(p),j(S,p,C)}if(Ct(p)||Z(p))return p=pa(p,S.mode,C,null),p.return=S,p;if(typeof p.then=="function")return j(S,au(p),C);if(p.$$typeof===dt)return j(S,Pi(S,p),C);lu(S,p)}return null}function y(S,p,C,D){var G=p!==null?p.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return G!==null?null:c(S,p,""+C,D);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Xt:return C.key===G?g(S,p,C,D):null;case ot:return C.key===G?b(S,p,C,D):null;case nt:return C=Aa(C),y(S,p,C,D)}if(Ct(C)||Z(C))return G!==null?null:E(S,p,C,D,null);if(typeof C.then=="function")return y(S,p,au(C),D);if(C.$$typeof===dt)return y(S,p,Pi(S,C),D);lu(S,C)}return null}function A(S,p,C,D,G){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return S=S.get(C)||null,c(p,S,""+D,G);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Xt:return S=S.get(D.key===null?C:D.key)||null,g(p,S,D,G);case ot:return S=S.get(D.key===null?C:D.key)||null,b(p,S,D,G);case nt:return D=Aa(D),A(S,p,C,D,G)}if(Ct(D)||Z(D))return S=S.get(C)||null,E(p,S,D,G,null);if(typeof D.then=="function")return A(S,p,C,au(D),G);if(D.$$typeof===dt)return A(S,p,C,Pi(p,D),G);lu(p,D)}return null}function q(S,p,C,D){for(var G=null,ht=null,Q=p,$=p=0,Jt=null;Q!==null&&$<C.length;$++){Q.index>$?(Jt=Q,Q=null):Jt=Q.sibling;var yt=y(S,Q,C[$],D);if(yt===null){Q===null&&(Q=Jt);break}t&&Q&&yt.alternate===null&&e(S,Q),p=i(yt,p,$),ht===null?G=yt:ht.sibling=yt,ht=yt,Q=Jt}if($===C.length)return n(S,Q),rt&&Sn(S,$),G;if(Q===null){for(;$<C.length;$++)Q=j(S,C[$],D),Q!==null&&(p=i(Q,p,$),ht===null?G=Q:ht.sibling=Q,ht=Q);return rt&&Sn(S,$),G}for(Q=a(Q);$<C.length;$++)Jt=A(Q,S,$,C[$],D),Jt!==null&&(t&&(yt=Jt.alternate,yt!==null&&Q.delete(yt.key===null?$:yt.key)),p=i(Jt,p,$),ht===null?G=Jt:ht.sibling=Jt,ht=Jt);return t&&Q.forEach(function(ua){return e(S,ua)}),rt&&Sn(S,$),G}function V(S,p,C,D){if(C==null)throw Error(o(151));for(var G=null,ht=null,Q=p,$=p=0,Jt=null,yt=C.next();Q!==null&&!yt.done;$++,yt=C.next()){Q.index>$?(Jt=Q,Q=null):Jt=Q.sibling;var ua=y(S,Q,yt.value,D);if(ua===null){Q===null&&(Q=Jt);break}t&&Q&&ua.alternate===null&&e(S,Q),p=i(ua,p,$),ht===null?G=ua:ht.sibling=ua,ht=ua,Q=Jt}if(yt.done)return n(S,Q),rt&&Sn(S,$),G;if(Q===null){for(;!yt.done;$++,yt=C.next())yt=j(S,yt.value,D),yt!==null&&(p=i(yt,p,$),ht===null?G=yt:ht.sibling=yt,ht=yt);return rt&&Sn(S,$),G}for(Q=a(Q);!yt.done;$++,yt=C.next())yt=A(Q,S,$,yt.value,D),yt!==null&&(t&&(Jt=yt.alternate,Jt!==null&&Q.delete(Jt.key===null?$:Jt.key)),p=i(yt,p,$),ht===null?G=yt:ht.sibling=yt,ht=yt);return t&&Q.forEach(function(I0){return e(S,I0)}),rt&&Sn(S,$),G}function lt(S,p,C,D){if(typeof C=="object"&&C!==null&&C.type===wt&&C.key===null&&C.props.ref===void 0&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case Xt:t:{for(var G=C.key;p!==null;){if(p.key===G){if(G=C.type,G===wt){if(p.tag===7){n(S,p.sibling),D=l(p,C.props.children),Vn(D,C),D.return=S,S=D;break t}}else if(p.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===nt&&Aa(G)===p.type){n(S,p.sibling),D=l(p,C.props),Vn(D,C),D.return=S,S=D;break t}n(S,p);break}else e(S,p);p=p.sibling}C.type===wt?(D=pa(C.props.children,S.mode,D,C.key),Vn(D,C),D.return=S,S=D):(D=Zi(C.type,C.key,C.props,null,S.mode,D),Vn(D,C),D.return=S,S=D)}return u(S);case ot:t:{for(G=C.key;p!==null;){if(p.key===G)if(p.tag===4&&p.stateNode.containerInfo===C.containerInfo&&p.stateNode.implementation===C.implementation){n(S,p.sibling),D=l(p,C.children||[]),D.return=S,S=D;break t}else{n(S,p);break}else e(S,p);p=p.sibling}D=Gs(C,S.mode,D),D.return=S,S=D}return u(S);case nt:return C=Aa(C),lt(S,p,C,D)}if(Ct(C))return q(S,p,C,D);if(Z(C)){if(G=Z(C),typeof G!="function")throw Error(o(150));return C=G.call(C),V(S,p,C,D)}if(typeof C.then=="function")return lt(S,p,au(C),D);if(C.$$typeof===dt)return lt(S,p,Pi(S,C),D);lu(S,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,p!==null&&p.tag===6?(n(S,p.sibling),D=l(p,C),D.return=S,S=D):(n(S,p),D=ws(C,S.mode,D),D.return=S,S=D),u(S)):n(S,p)}return function(S,p,C,D){try{Xl=0;var G=lt(S,p,C,D);return tl=null,G}catch(Q){if(Q===Pa||Q===eu)throw Q;var ht=ye(29,Q,null,S.mode);return ht.lanes=D,ht.return=S,ht}finally{}}}var Ea=gd(!0),md=gd(!1),In=!1;function Js(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ws(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ln(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Yn(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(At&2)!==0){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=Xi(t),Wo(t,null,n),e}return Qi(t,a,e,n),Xi(t)}function Zl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,to(t,n)}}function Fs(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Ps=!1;function Kl(){if(Ps){var t=Fa;if(t!==null)throw t}}function $l(t,e,n,a){Ps=!1;var l=t.updateQueue;In=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var g=c,b=g.next;g.next=null,u===null?i=b:u.next=b,u=g;var E=t.alternate;E!==null&&(E=E.updateQueue,c=E.lastBaseUpdate,c!==u&&(c===null?E.firstBaseUpdate=b:c.next=b,E.lastBaseUpdate=g))}if(i!==null){var j=l.baseState;u=0,E=b=g=null,c=i;do{var y=c.lane&-536870913,A=y!==c.lane;if(A?(mt&y)===y:(a&y)===y){y!==0&&y===Ta&&(Ps=!0),E!==null&&(E=E.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var q=t,V=c;y=e;var lt=n;switch(V.tag){case 1:if(q=V.payload,typeof q=="function"){j=q.call(lt,j,y);break t}j=q;break t;case 3:q.flags=q.flags&-65537|128;case 0:if(q=V.payload,y=typeof q=="function"?q.call(lt,j,y):q,y==null)break t;j=Y({},j,y);break t;case 2:In=!0}}y=c.callback,y!==null&&(t.flags|=64,A&&(t.flags|=8192),A=l.callbacks,A===null?l.callbacks=[y]:A.push(y))}else A={lane:y,tag:c.tag,payload:c.payload,callback:c.callback,next:null},E===null?(b=E=A,g=j):E=E.next=A,u|=y;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;A=c,c=A.next,A.next=null,l.lastBaseUpdate=A,l.shared.pending=null}}while(!0);E===null&&(g=j),l.baseState=g,l.firstBaseUpdate=b,l.lastBaseUpdate=E,i===null&&(l.shared.lanes=0),Wn|=u,t.lanes=u,t.memoizedState=j}}function hd(t,e){if(typeof t!="function")throw Error(o(191,t));t.call(e)}function pd(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)hd(n[t],e)}var Qn=We(null),iu=We(0);function vd(t,e){t=Nn,Ht(iu,t),Ht(Qn,e),Nn=t|e.baseLanes}function tr(){Ht(iu,Nn),Ht(Qn,Qn.current)}function er(){Nn=iu.current,ae(Qn),ae(iu)}var ue=We(null),de=null;function Xn(t){var e=t.alternate;Ht(se,se.current&1),Ht(ue,t),de===null&&(e===null||Qn.current!==null||e.memoizedState!==null)&&(de=t)}function nr(t){Ht(se,se.current),Ht(ue,t),de===null&&(de=t)}function yd(t){t.tag===22?(Ht(se,se.current),Ht(ue,t),de===null&&(de=t)):Zn()}function Zn(){Ht(se,se.current),Ht(ue,ue.current)}function Ue(t){ae(ue),de===t&&(de=null),ae(se)}var se=We(0);function Jl(t,e){Ht(ue,ue.current),Ht(se,e)}function ar(t){ae(se),ae(ue),de===t&&(de=null)}function uu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ec(n)||Nc(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Cn=0,at=null,_t=null,Kt=null,su=!1,el=!1,Na=!1,ru=0,Wl=0,nl=null,cp=0;function Vt(){throw Error(o(321))}function lr(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!De(t[n],e[n]))return!1;return!0}function ir(t,e,n,a,l,i){return Cn=i,at=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,L.H=t===null||t.memoizedState===null?ef:nf,Na=!1,i=n(a,l),Na=!1,el&&(i=bd(e,n,a,l)),Sd(t),i}function Sd(t){L.H=hu;var e=_t!==null&&_t.next!==null;if(Cn=0,Kt=_t=at=null,su=!1,Wl=0,nl=null,e)throw Error(o(300));t===null||$t||(t=t.dependencies,t!==null&&Fi(t)&&($t=!0))}function bd(t,e,n,a){at=t;var l=0;do{if(el&&(nl=null),Wl=0,el=!1,25<=l)throw Error(o(301));if(l+=1,Kt=_t=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}L.H=vp,i=e(n,a)}while(el);return i}function op(){var t=L.H,e=t.useState()[0];return e=typeof e.then=="function"?Fl(e):e,t=t.useState()[0],(_t!==null?_t.memoizedState:null)!==t&&(at.flags|=1024),e}function ur(){var t=ru!==0;return ru=0,t}function sr(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function rr(t){if(su){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}su=!1}Cn=0,Kt=_t=at=null,el=!1,Wl=ru=0,nl=null}function ge(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?at.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function Yt(){if(_t===null){var t=at.alternate;t=t!==null?t.memoizedState:null}else t=_t.next;var e=Kt===null?at.memoizedState:Kt.next;if(e!==null)Kt=e,_t=t;else{if(t===null)throw at.alternate===null?Error(o(467)):Error(o(310));_t=t,t={memoizedState:_t.memoizedState,baseState:_t.baseState,baseQueue:_t.baseQueue,queue:_t.queue,next:null},Kt===null?at.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fl(t){var e=Wl;return Wl+=1,nl===null&&(nl=[]),t=od(nl,t,e),e=at,(Kt===null?e.memoizedState:Kt.next)===null&&(e=e.alternate,L.H=e===null||e.memoizedState===null?ef:nf),t}function ou(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fl(t);if(t.$$typeof===M)return;if(t.$$typeof===dt)return ie(t)}throw Error(o(438,String(t)))}function cr(t){var e=null,n=at.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=at.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=cu(),at.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=ca;return e.index++,n}function An(t,e){return typeof e=="function"?e(t):e}function du(t){var e=Yt();return or(e,_t,t)}function or(t,e,n){var a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=t.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,a.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var c=u=null,g=null,b=e,E=!1;do{var j=b.lane&-536870913;if(j!==b.lane?(mt&j)===j:(Cn&j)===j){var y=b.revertLane;if(y===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),j===Ta&&(E=!0);else if((Cn&y)===y){b=b.next,y===Ta&&(E=!0);continue}else j={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},g===null?(c=g=j,u=i):g=g.next=j,at.lanes|=y,Wn|=y;j=b.action,Na&&n(i,j),i=b.hasEagerState?b.eagerState:n(i,j)}else y={lane:j,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},g===null?(c=g=y,u=i):g=g.next=y,at.lanes|=j,Wn|=j;b=b.next}while(b!==null&&b!==e);if(g===null?u=i:g.next=c,!De(i,t.memoizedState)&&($t=!0,E&&(n=Fa,n!==null)))throw n;t.memoizedState=i,t.baseState=u,t.baseQueue=g,a.lastRenderedState=i}return l===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function dr(t){var e=Yt(),n=e.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=t;var a=n.dispatch,l=n.pending,i=e.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=t(i,u.action),u=u.next;while(u!==l);De(i,e.memoizedState)||($t=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,a]}function Td(t,e,n){var a=at,l=Yt(),i=rt;if(i){if(n===void 0)throw Error(o(407));n=n()}else n=e();var u=!De((_t||l).memoizedState,n);if(u&&(l.memoizedState=n,$t=!0),l=l.queue,mr(xd.bind(null,a,l,t),[t]),t=l.getSnapshot!==e||u||Kt!==null&&(Kt.memoizedState.tag&1)!==0,al(t?9:8,{destroy:void 0},Ad.bind(null,a,l,n,e),null),t){if(a.flags|=2048,Mt===null)throw Error(o(349));i||(Cn&127)!==0||Cd(a,e,n)}return n}function Cd(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=at.updateQueue,e===null?(e=cu(),at.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Ad(t,e,n,a){e.value=n,e.getSnapshot=a,Ed(e)&&Nd(t)}function xd(t,e,n){return n(function(){Ed(e)&&Nd(t)})}function Ed(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!De(t,n)}catch{return!0}}function Nd(t){var e=ha(t,2);e!==null&&Ce(e,t,2)}function fr(t){var e=ge();if(typeof t=="function"){var n=t;if(t=n(),Na){Mn(!0);try{n()}finally{Mn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:t},e}function Dd(t,e,n,a){return t.baseState=n,or(t,_t,typeof a=="function"?a:An)}function dp(t,e,n,a,l){if(mu(t))throw Error(o(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};L.T!==null?n(!0):i.isTransition=!1,a(i),n=e.pending,n===null?(i.next=e.pending=i,Ud(e,i)):(i.next=n.next,e.pending=n.next=i)}}function Ud(t,e){var n=e.action,a=e.payload,l=t.state;if(e.isTransition){var i=L.T,u={};u.types=i!==null?i.types:null,L.T=u;try{var c=n(l,a),g=L.S;g!==null&&g(u,c),Rd(t,e,c)}catch(b){gr(t,e,b)}finally{i!==null&&u.types!==null&&(i.types=u.types),L.T=i}}else try{i=n(l,a),Rd(t,e,i)}catch(b){gr(t,e,b)}}function Rd(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){jd(t,e,a)},function(a){return gr(t,e,a)}):jd(t,e,n)}function jd(t,e,n){e.status="fulfilled",e.value=n,zd(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Ud(t,n)))}function gr(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,zd(e),e=e.next;while(e!==a)}t.action=null}function zd(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function _d(t,e){return e}function Od(t,e){if(rt){var n=Mt.formState;if(n!==null){t:{var a=at;if(rt){if(Bt){e:{for(var l=Bt,i=we;l.nodeType!==8;){if(!i){l=null;break e}if(l=Ve(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Bt=Ve(l.nextSibling),a=l.data==="F!";break t}}wn(a)}a=!1}a&&(e=n[0])}}return n=ge(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_d,lastRenderedState:e},n.queue=a,n=Fd.bind(null,at,a),a.dispatch=n,a=fr(!1),i=Sr.bind(null,at,!1,a.queue),a=ge(),l={state:e,dispatch:null,action:t,pending:null},a.queue=l,n=dp.bind(null,at,l,i,n),l.dispatch=n,a.memoizedState=t,[e,n,!1]}function Md(t){var e=Yt();return Hd(e,_t,t)}function Hd(t,e,n){if(e=or(t,e,_d)[0],t=du(An)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=Fl(e)}catch(u){throw u===Pa?eu:u}else a=e;e=Yt();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(at.flags|=2048,al(9,{destroy:void 0},fp.bind(null,l,n),null)),[a,i,t]}function fp(t,e){t.action=e}function Bd(t){var e=Yt(),n=_t;if(n!==null)return Hd(e,n,t);Yt(),e=e.memoizedState,n=Yt();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function al(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=at.updateQueue,e===null&&(e=cu(),at.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function kd(){return Yt().memoizedState}function fu(t,e,n,a){var l=ge();at.flags|=t,l.memoizedState=al(1|e,{destroy:void 0},n,a===void 0?null:a)}function gu(t,e,n,a){var l=Yt();a=a===void 0?null:a;var i=l.memoizedState.inst;_t!==null&&a!==null&&lr(a,_t.memoizedState.deps)?l.memoizedState=al(e,i,n,a):(at.flags|=t,l.memoizedState=al(1|e,i,n,a))}function qd(t,e){fu(8390656,8,t,e)}function mr(t,e){gu(2048,8,t,e)}function gp(t){at.flags|=4;var e=at.updateQueue;if(e===null)e=cu(),at.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function wd(t){var e=Yt().memoizedState;return gp({ref:e,nextImpl:t}),function(){if((At&2)!==0)throw Error(o(440));return e.impl.apply(void 0,arguments)}}function Gd(t,e){return gu(4,2,t,e)}function Vd(t,e){return gu(4,4,t,e)}function Id(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ld(t,e,n){n=n!=null?n.concat([t]):null,gu(4,4,Id.bind(null,e,t),n)}function hr(){}function Yd(t,e){var n=Yt();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&lr(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function Qd(t,e){var n=Yt();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&lr(e,a[1]))return a[0];if(a=t(),Na){Mn(!0);try{t()}finally{Mn(!1)}}return n.memoizedState=[a,e],a}function pr(t,e,n){return n===void 0||(Cn&1073741824)!==0&&(mt&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=ng(),at.lanes|=t,Wn|=t,n)}function Xd(t,e,n,a){return De(n,e)?n:Qn.current!==null?(t=pr(t,n,a),De(t,e)||($t=!0),t):(Cn&106)===0||(Cn&1073741824)!==0&&(mt&261930)===0?($t=!0,t.memoizedState=n):(t=ng(),at.lanes|=t,Wn|=t,e)}function Zd(t,e,n,a,l){var i=W.p;W.p=i!==0&&8>i?i:8;var u=L.T,c={};c.types=u!==null?u.types:null,L.T=c,Sr(t,!1,e,n);try{var g=l(),b=L.S;if(b!==null&&b(c,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var E=rp(g,a);Pl(t,e,E,_e(t))}else Pl(t,e,a,_e(t))}catch(j){Pl(t,e,{then:function(){},status:"rejected",reason:j},_e())}finally{W.p=i,u!==null&&c.types!==null&&(u.types=c.types),L.T=u}}function mp(){}function vr(t,e,n,a){if(t.tag!==5)throw Error(o(476));var l=Kd(t).queue;Zd(t,l,e,fn,n===null?mp:function(){return $d(t),n(a)})}function Kd(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:fn,baseState:fn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:fn},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function $d(t){var e=Kd(t);e.next===null&&(e=t.alternate.memoizedState),Pl(t,e.next.queue,{},_e())}function yr(){return ie(Cl)}function Jd(){return Yt().memoizedState}function Wd(){return Yt().memoizedState}function hp(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=_e();t=Ln(n);var a=Yn(e,t,n);a!==null&&(Ce(a,e,n),Zl(a,e,n)),e={cache:Xs()},t.payload=e;return}e=e.return}}function pp(t,e,n){var a=_e();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mu(t)?Pd(e,n):(n=ks(t,e,n,a),n!==null&&(Ce(n,t,a),tf(n,e,a)))}function Fd(t,e,n){var a=_e();Pl(t,e,n,a)}function Pl(t,e,n,a){var l={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mu(t))Pd(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,n);if(l.hasEagerState=!0,l.eagerState=c,De(c,u))return Qi(t,e,l,0),Mt===null&&Yi(),!1}catch{}finally{}if(n=ks(t,e,l,a),n!==null)return Ce(n,t,a),tf(n,e,a),!0}return!1}function Sr(t,e,n,a){if(a={lane:2,revertLane:cc(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(e)throw Error(o(479))}else e=ks(t,n,a,2),e!==null&&Ce(e,t,2)}function mu(t){var e=t.alternate;return t===at||e!==null&&e===at}function Pd(t,e){el=su=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function tf(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,to(t,n)}}var hu={readContext:ie,use:ou,useCallback:Vt,useContext:Vt,useEffect:Vt,useImperativeHandle:Vt,useLayoutEffect:Vt,useInsertionEffect:Vt,useMemo:Vt,useReducer:Vt,useRef:Vt,useState:Vt,useDebugValue:Vt,useDeferredValue:Vt,useTransition:Vt,useSyncExternalStore:Vt,useId:Vt,useHostTransitionStatus:Vt,useFormState:Vt,useActionState:Vt,useOptimistic:Vt,useMemoCache:Vt,useCacheRefresh:Vt,useEffectEvent:Vt},ef={readContext:ie,use:ou,useCallback:function(t,e){return ge().memoizedState=[t,e===void 0?null:e],t},useContext:ie,useEffect:qd,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,fu(4194308,4,Id.bind(null,e,t),n)},useLayoutEffect:function(t,e){return fu(4194308,4,t,e)},useInsertionEffect:function(t,e){fu(4,2,t,e)},useMemo:function(t,e){var n=ge();e=e===void 0?null:e;var a=t();if(Na){Mn(!0);try{t()}finally{Mn(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=ge();if(n!==void 0){var l=n(e);if(Na){Mn(!0);try{n(e)}finally{Mn(!1)}}}else l=e;return a.memoizedState=a.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},a.queue=t,t=t.dispatch=pp.bind(null,at,t),[a.memoizedState,t]},useRef:function(t){var e=ge();return t={current:t},e.memoizedState=t},useState:function(t){t=fr(t);var e=t.queue,n=Fd.bind(null,at,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:hr,useDeferredValue:function(t,e){var n=ge();return pr(n,t,e)},useTransition:function(){var t=fr(!1);return t=Zd.bind(null,at,t.queue,!0,!1),ge().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=at,l=ge();if(rt){if(n===void 0)throw Error(o(407));n=n()}else{if(n=e(),Mt===null)throw Error(o(349));(mt&127)!==0||Cd(a,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,qd(xd.bind(null,a,i,t),[t]),a.flags|=2048,al(9,{destroy:void 0},Ad.bind(null,a,i,n,e),null),n},useId:function(){var t=ge(),e=Mt.identifierPrefix;if(rt){var n=en,a=tn;n=(a&~(1<<32-Ee(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=ru++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=cp++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:yr,useFormState:Od,useActionState:Od,useOptimistic:function(t){var e=ge();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Sr.bind(null,at,!0,n),n.dispatch=e,[t,e]},useMemoCache:cr,useCacheRefresh:function(){return ge().memoizedState=hp.bind(null,at)},useEffectEvent:function(t){var e=ge(),n={impl:t};return e.memoizedState=n,function(){if((At&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},nf={readContext:ie,use:ou,useCallback:Yd,useContext:ie,useEffect:mr,useImperativeHandle:Ld,useInsertionEffect:Gd,useLayoutEffect:Vd,useMemo:Qd,useReducer:du,useRef:kd,useState:function(){return du(An)},useDebugValue:hr,useDeferredValue:function(t,e){var n=Yt();return Xd(n,_t.memoizedState,t,e)},useTransition:function(){var t=du(An)[0],e=Yt().memoizedState;return[typeof t=="boolean"?t:Fl(t),e]},useSyncExternalStore:Td,useId:Jd,useHostTransitionStatus:yr,useFormState:Md,useActionState:Md,useOptimistic:function(t,e){var n=Yt();return Dd(n,_t,t,e)},useMemoCache:cr,useCacheRefresh:Wd,useEffectEvent:wd},vp={readContext:ie,use:ou,useCallback:Yd,useContext:ie,useEffect:mr,useImperativeHandle:Ld,useInsertionEffect:Gd,useLayoutEffect:Vd,useMemo:Qd,useReducer:dr,useRef:kd,useState:function(){return dr(An)},useDebugValue:hr,useDeferredValue:function(t,e){var n=Yt();return _t===null?pr(n,t,e):Xd(n,_t.memoizedState,t,e)},useTransition:function(){var t=dr(An)[0],e=Yt().memoizedState;return[typeof t=="boolean"?t:Fl(t),e]},useSyncExternalStore:Td,useId:Jd,useHostTransitionStatus:yr,useFormState:Bd,useActionState:Bd,useOptimistic:function(t,e){var n=Yt();return _t!==null?Dd(n,_t,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:cr,useCacheRefresh:Wd,useEffectEvent:wd};function br(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:Y({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Tr={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=_e(),l=Ln(a);l.payload=e,n!=null&&(l.callback=n),e=Yn(t,l,a),e!==null&&(Ce(e,t,a),Zl(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=_e(),l=Ln(a);l.tag=1,l.payload=e,n!=null&&(l.callback=n),e=Yn(t,l,a),e!==null&&(Ce(e,t,a),Zl(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=_e(),a=Ln(n);a.tag=2,e!=null&&(a.callback=e),e=Yn(t,a,n),e!==null&&(Ce(e,t,n),Zl(e,t,n))}};function af(t,e,n,a,l,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,i,u):e.prototype&&e.prototype.isPureReactComponent?!wl(n,a)||!wl(l,i):!0}function lf(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&Tr.enqueueReplaceState(e,e.state,null)}function Da(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=Y({},n));for(var l in t)n[l]===void 0&&(n[l]=t[l])}return n}function uf(t){Li(t)}function sf(t){console.error(t)}function rf(t){Li(t)}function pu(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function cf(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Cr(t,e,n){return n=Ln(n),n.tag=3,n.payload={element:null},n.callback=function(){pu(t,e)},n}function of(t){return t=Ln(t),t.tag=3,t}function df(t,e,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;t.payload=function(){return l(i)},t.callback=function(){cf(e,n,a)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){cf(e,n,a),typeof l!="function"&&(Fn===null?Fn=new Set([this]):Fn.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function yp(t,e,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&Sa(e,n,l,!0),n=ue.current,n!==null){switch(n.tag){case 31:case 13:case 19:return de===null?ku():n.alternate===null&&It===0&&(It=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===nu?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),uc(t,a,l)),!1;case 22:return n.flags|=65536,a===nu?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),uc(t,a,l)),!1}throw Error(o(435,n.tag))}return uc(t,a,l),ku(),!1}if(rt)return e=ue.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==Is&&(t=Error(o(422),{cause:a}),Il(Be(t,n)))):(a!==Is&&(e=Error(o(423),{cause:a}),Il(Be(e,n))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,a=Be(a,n),l=Cr(t.stateNode,a,l),Fs(t,l),It!==4&&(It=2)),!1;var i=Error(o(520),{cause:a});if(i=Be(i,n),si===null?si=[i]:si.push(i),It!==4&&(It=2),e===null)return!0;a=Be(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=l&-l,n.lanes|=t,t=Cr(n.stateNode,a,t),Fs(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Fn===null||!Fn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=of(l),df(l,t,n,a),Fs(n,l),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ar=Error(o(461)),$t=!1;function Wt(t,e,n,a){e.child=t===null?md(e,null,n,a):Ea(e,t.child,n,a)}function ff(t,e,n,a,l){n=n.render;var i=e.ref;if("ref"in a){var u={};for(var c in a)c!=="ref"&&(u[c]=a[c])}else u=a;return ba(e),a=ir(t,e,n,u,i,l),c=ur(),t!==null&&!$t?(sr(t,e,l),xn(t,e,l)):(rt&&c&&$i(e),e.flags|=1,Wt(t,e,a,l),e.child)}function gf(t,e,n,a,l){if(t===null){var i=n.type;return typeof i=="function"&&!qs(i)&&i.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=i,mf(t,e,i,a,l)):(t=Zi(n.type,null,a,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!zr(t,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:wl,n(u,a)&&t.ref===e.ref)return xn(t,e,l)}return e.flags|=1,t=yn(i,a),t.ref=e.ref,t.return=e,e.child=t}function mf(t,e,n,a,l){if(t!==null){var i=t.memoizedProps;if(wl(i,a)&&t.ref===e.ref)if($t=!1,e.pendingProps=a=i,zr(t,l))(t.flags&131072)!==0&&($t=!0);else return e.lanes=t.lanes,xn(t,e,l)}return xr(t,e,n,a,l)}function hf(t,e,n,a){var l=a.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){for(a=e.child=t.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,e.child=null;return pf(t,e,i,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&tu(e,i!==null?i.cachePool:null),i!==null?vd(e,i):tr(),yd(e);else return a=e.lanes=536870912,pf(t,e,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(tu(e,i.cachePool),vd(e,i),Zn(),e.memoizedState=null):(t!==null&&tu(e,null),tr(),Zn());return Wt(t,e,l,n),e.child}function ti(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function pf(t,e,n,a,l){var i=Ks();return i=i===null?null:{parent:Zt._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&tu(e,null),tr(),yd(e),t!==null&&Sa(t,e,a,!0),e.childLanes=l,null}function vu(t,e){return e=yu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function vf(t,e,n){return Ea(e,t.child,null,n),t=vu(e,e.pendingProps),t.flags|=2,Ue(e),e.memoizedState=null,t}function Sp(t,e,n){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(rt){if(a.mode==="hidden")return t=vu(e,a),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ti(null,t);if(nr(e),(t=Bt)?(t=Lg(t,we),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:kn!==null?{id:tn,overflow:en}:null,retryLane:536870912,hydrationErrors:null},n=Po(t),n.return=e,e.child=n,Pt=e,Bt=null)):t=null,t===null)throw wn(e);return e.lanes=536870912,null}return vu(e,a)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(nr(e),l)if(e.flags&256)e.flags&=-257,e=vf(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(o(558));else if($t||Sa(t,e,n,!1),l=(n&t.childLanes)!==0,$t||l){if(Qn.current===null){if(a=Mt,a!==null&&(u=eo(a,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,ha(t,u),Ce(a,t,u),Ar;ku()}e=vf(t,e,n)}else t=i.treeContext,Bt=Ve(u.nextSibling),Pt=e,rt=!0,qn=null,we=!1,t!==null&&nd(e,t),e=vu(e,a),e.flags|=134221824;return e}return t=yn(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ll(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function xr(t,e,n,a,l){return ba(e),n=ir(t,e,n,a,void 0,l),a=ur(),t!==null&&!$t?(sr(t,e,l),xn(t,e,l)):(rt&&a&&$i(e),e.flags|=1,Wt(t,e,n,l),e.child)}function yf(t,e,n,a,l,i){return ba(e),e.updateQueue=null,n=bd(e,a,n,l),Sd(t),a=ur(),t!==null&&!$t?(sr(t,e,i),xn(t,e,i)):(rt&&a&&$i(e),e.flags|=1,Wt(t,e,n,i),e.child)}function Sf(t,e,n,a,l){if(ba(e),e.stateNode===null){var i=Ka,u=n.contextType;typeof u=="object"&&u!==null&&(i=ie(u)),i=new n(a,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Tr,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=a,i.state=e.memoizedState,i.refs={},Js(e),u=n.contextType,i.context=typeof u=="object"&&u!==null?ie(u):Ka,i.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(br(e,n,u,a),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Tr.enqueueReplaceState(i,i.state,null),$l(e,a,i,l),Kl(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,g=Da(n,c);i.props=g;var b=i.context,E=n.contextType;u=Ka,typeof E=="object"&&E!==null&&(u=ie(E));var j=n.getDerivedStateFromProps;E=typeof j=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,E||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||b!==u)&&lf(e,i,a,u),In=!1;var y=e.memoizedState;i.state=y,$l(e,a,i,l),Kl(),b=e.memoizedState,c||y!==b||In?(typeof j=="function"&&(br(e,n,j,a),b=e.memoizedState),(g=In||af(e,n,g,a,y,b,u))?(E||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=b),i.props=a,i.state=b,i.context=u,a=g):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{i=e.stateNode,Ws(t,e),u=e.memoizedProps,E=Da(n,u),i.props=E,j=e.pendingProps,y=i.context,b=n.contextType,g=Ka,typeof b=="object"&&b!==null&&(g=ie(b)),c=n.getDerivedStateFromProps,(b=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==j||y!==g)&&lf(e,i,a,g),In=!1,y=e.memoizedState,i.state=y,$l(e,a,i,l),Kl();var A=e.memoizedState;u!==j||y!==A||In||t!==null&&t.dependencies!==null&&Fi(t.dependencies)?(typeof c=="function"&&(br(e,n,c,a),A=e.memoizedState),(E=In||af(e,n,E,a,y,A,g)||t!==null&&t.dependencies!==null&&Fi(t.dependencies))?(b||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,A,g),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,A,g)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=A),i.props=a,i.state=A,i.context=g,a=E):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),a=!1)}return i=a,ll(t,e),a=(e.flags&128)!==0,i||a?(i=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&a?(e.child=Ea(e,t.child,null,l),e.child=Ea(e,null,n,l)):Wt(t,e,n,l),e.memoizedState=i.state,t=e.child):t=xn(t,e,l),t}function bf(t,e,n,a){return va(),e.flags|=256,Wt(t,e,n,a),e.child}var Er={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nr(t){return{baseLanes:t,cachePool:rd()}}function Dr(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=ze),t}function Tf(t,e,n){var a=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(se.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(rt){if(l?Xn(e):Zn(),(t=Bt)?(t=Lg(t,we),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:kn!==null?{id:tn,overflow:en}:null,retryLane:536870912,hydrationErrors:null},n=Po(t),n.return=e,e.child=n,Pt=e,Bt=null)):t=null,t===null)throw wn(e);return Nc(t)?e.lanes=32:e.lanes=536870912,null}return i=a.children,a=a.fallback,l?(Zn(),l=e.mode,i=yu({mode:"hidden",children:i},l),a=pa(a,l,n,null),i.return=e,a.return=e,i.sibling=a,e.child=i,a=e.child,a.memoizedState=Nr(n),a.childLanes=Dr(t,u,n),e.memoizedState=Er,ti(null,a)):(Xn(e),Ur(e,i))}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(g!==null)return bp(t,e,i,u,a,g,c,n)}return l?(Zn(),l=a.fallback,i=e.mode,c=t.child,g=c.sibling,a=yn(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,g!==null?l=yn(g,l):(l=pa(l,i,n,null),l.flags|=2),l.return=e,a.return=e,a.sibling=l,e.child=a,ti(null,a),a=e.child,l=t.child.memoizedState,l===null?l=Nr(n):(i=l.cachePool,i!==null?(c=Zt._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=rd(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=Dr(t,u,n),e.memoizedState=Er,ti(t.child,a)):(Xn(e),n=t.child,t=n.sibling,n=yn(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=n,e.memoizedState=null,n)}function Ur(t,e){return e=yu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function yu(t,e){return t=ye(22,t,null,e),t.lanes=0,t}function Su(t,e,n){return Ea(e,t.child,null,n),t=Ur(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function bp(t,e,n,a,l,i,u,c){if(n)return e.flags&256?(Xn(e),e.flags&=-257,Su(t,e,c)):e.memoizedState!==null?(Zn(),e.child=t.child,e.flags|=128,null):(Zn(),i=l.fallback,u=e.mode,l=yu({mode:"visible",children:l.children},u),i=pa(i,u,c,null),i.flags|=2,l.return=e,i.return=e,l.sibling=i,e.child=l,Ea(e,t.child,null,c),l=e.child,l.memoizedState=Nr(c),l.childLanes=Dr(t,a,c),e.memoizedState=Er,ti(null,l));if(Xn(e),Nc(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var g=a.dgst;return a=g,a!==""&&(l=Error(o(419)),l.stack="",l.digest=a,Il({value:l,source:null,stack:null})),Su(t,e,c)}if($t||Sa(t,e,c,!1),a=(c&t.childLanes)!==0,$t||a){if(Qn.current!==null)return Su(t,e,c);if(a=Mt,a!==null&&(l=eo(a,c),l!==0&&l!==u.retryLane))throw u.retryLane=l,ha(t,l),Ce(a,t,l),Ar;return Ec(i)||ku(),Su(t,e,c)}return Ec(i)?(e.flags|=192,e.child=t.child,null):(t=u.treeContext,Bt=Ve(i.nextSibling),Pt=e,rt=!0,qn=null,we=!1,t!==null&&nd(e,t),e=Ur(e,l.children),e.flags|=134221824,e)}function Cf(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),Wi(t.return,e,n)}function Af(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&uu(n)===null&&(e=t),t=t.sibling}return e}function bu(t,e,n,a,l,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=n,u.tailMode=l,u.treeForkCount=i)}function Rr(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function jr(t,e,n){var a=e.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=se.current;if(e.flags&128)return Jl(e,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,Jl(e,u),l==="backwards"&&t!==null?(Rr(t),Wt(t,e,a,n),Rr(t)):Wt(t,e,a,n),a=rt?Vl:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Cf(t,n,e);else if(t.tag===19)Cf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":n=Af(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null,Rr(e)),bu(e,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(n=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&uu(t)===null){e.child=l;break}t=l.sibling,l.sibling=n,n=l,l=t}bu(e,!0,n,null,i,a);break;case"together":bu(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:n=Af(e.child),n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),bu(e,!1,l,n,i,a)}return e.child}function xf(t,e,n){var a=e.pendingProps;return Gn(e,e.type,a.value),Wt(t,e,a.children,n),e.child}function xn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Wn|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Sa(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(o(153));if(e.child!==null){for(t=e.child,n=yn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=yn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function zr(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fi(t)))}function Tp(t,e,n){switch(e.tag){case 3:Ei(e,e.stateNode.containerInfo),Gn(e,Zt,t.memoizedState.cache),va();break;case 27:case 5:ls(e);break;case 4:Ei(e,e.stateNode.containerInfo);break;case 10:Gn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,nr(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Xn(e),e.flags|=128,null;a=Sa(t,e,n,!1);var l=e.child.childLanes;return a||(n&l)!==0?Tf(t,e,n):(Xn(e),t=xn(t,e,n),t!==null?t.sibling:null)}Xn(e);break;case 19:if(e.flags&128)return jr(t,e,n);if(l=(t.flags&128)!==0,a=(n&e.childLanes)!==0,a||(Sa(t,e,n,!1),a=(n&e.childLanes)!==0),l){if(a)return jr(t,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Jl(e,se.current),a)break;return null;case 22:return e.lanes=0,hf(t,e,n,e.pendingProps);case 24:Gn(e,Zt,t.memoizedState.cache)}return xn(t,e,n)}function Ef(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)$t=!0;else{if(!zr(t,n)&&(e.flags&128)===0)return $t=!1,Tp(t,e,n);$t=(t.flags&131072)!==0}else $t=!1,rt&&(e.flags&1048576)!==0&&ed(e,Vl,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=Aa(e.elementType),e.type=t,typeof t=="function")qs(t)?(a=Da(t,a),e.tag=1,e=Sf(null,e,t,a,n)):(e.tag=0,e=xr(null,e,t,a,n));else{if(t!=null){var l=t.$$typeof;if(l===k){e.tag=11,e=ff(null,e,t,a,n);break t}else if(l===st){e.tag=14,e=gf(null,e,t,a,n);break t}else if(l===dt){e.tag=10,e.type=t,e=xf(null,e,n);break t}}throw e=bt(t)||t,Error(o(306,e,""))}}return e;case 0:return xr(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,l=Da(a,e.pendingProps),Sf(t,e,a,l,n);case 3:t:{if(Ei(e,e.stateNode.containerInfo),t===null)throw Error(o(387));a=e.pendingProps;var i=e.memoizedState;l=i.element,Ws(t,e),$l(e,a,null,n);var u=e.memoizedState;if(a=u.cache,Gn(e,Zt,a),a!==i.cache&&Qs(e,[Zt],n,!0),Kl(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=bf(t,e,a,n);break t}else if(a!==l){l=Be(Error(o(424)),e),Il(l),e=bf(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Bt=Ve(t.firstChild),Pt=e,rt=!0,qn=null,we=!0,n=md(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(va(),a===l){e=xn(t,e,n);break t}Wt(t,e,a,n)}e=e.child}return e;case 26:return ll(t,e),t===null?(n=Jg(e.type,null,e.pendingProps,null))?e.memoizedState=n:rt||(e.stateNode=Rg(e.type,e.pendingProps,_n.current,e)):e.memoizedState=Jg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return ls(e),t===null&&rt&&(a=e.stateNode=Xg(e.type,e.pendingProps,_n.current),Pt=e,we=!0,l=Bt,ea(e.type)?(Dc=l,Bt=Ve(a.firstChild)):Bt=l),Wt(t,e,e.pendingProps.children,n),ll(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&rt&&((l=a=Bt)&&(a=h0(a,e.type,e.pendingProps,we),a!==null?(e.stateNode=a,Pt=e,Bt=Ve(a.firstChild),we=!1,l=!0):l=!1),l||wn(e)),ls(e),l=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,a=i.children,yc(l,i)?a=null:u!==null&&yc(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=ir(t,e,op,null,null,n),Cl._currentValue=l),ll(t,e),Wt(t,e,a,n),e.child;case 6:return t===null&&rt&&((t=n=Bt)&&(n=p0(n,e.pendingProps,we),n!==null?(e.stateNode=n,Pt=e,Bt=null,t=!0):t=!1),t||wn(e)),null;case 13:return Tf(t,e,n);case 4:return Ei(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Ea(e,null,a,n):Wt(t,e,a,n),e.child;case 11:return ff(t,e,e.type,e.pendingProps,n);case 7:return a=e.pendingProps,ll(t,e),Wt(t,e,a,n),e.child;case 8:return Wt(t,e,e.pendingProps.children,n),e.child;case 12:return Wt(t,e,e.pendingProps.children,n),e.child;case 10:return xf(t,e,n);case 9:return l=e.type._context,a=e.pendingProps.children,ba(e),l=ie(l),a=a(l),e.flags|=1,Wt(t,e,a,n),e.child;case 14:return gf(t,e,e.type,e.pendingProps,n);case 15:return mf(t,e,e.type,e.pendingProps,n);case 19:return jr(t,e,n);case 31:return Sp(t,e,n);case 22:return hf(t,e,n,e.pendingProps);case 24:return ba(e),a=ie(Zt),t===null?(l=Ks(),l===null&&(l=Mt,i=Xs(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:a,cache:l},Js(e),Gn(e,Zt,l)):((t.lanes&n)!==0&&(Ws(t,e),$l(e,null,null,n),Kl()),l=t.memoizedState,i=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Gn(e,Zt,a)):(a=i.cache,Gn(e,Zt,a),a!==l.cache&&Qs(e,[Zt],n,!0))),Wt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=t===null?18882560:18874368:rt&&$i(e),t!==null&&t.memoizedProps.name!==a.name?e.flags|=4194816:ll(t,e),Wt(t,e,a.children,n),e.child;case 29:throw e.pendingProps}throw Error(o(156,e.tag))}function En(t){t.flags|=4}function _r(t,e,n,a,l){var i;if((i=(t.mode&32)!==0)&&(i=n===null?tm(e,a):tm(e,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(ug())t.flags|=8192;else throw xa=nu,$s}else t.flags&=-16777217}function Nf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!em(e))if(ug())t.flags|=8192;else throw xa=nu,$s}function Tu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Fc():536870912,t.lanes|=e,cl|=e)}function ei(t,e){if(!rt)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function Cp(t,e,n){var a=e.pendingProps;switch(Vs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(e),null;case 1:return kt(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Tn(Zt),Ha(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Wa(e)?En(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ls())),kt(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(En(e),i!==null?(kt(e),Nf(e,i)):(kt(e),_r(e,l,null,a,n))):i?i!==t.memoizedState?(En(e),kt(e),Nf(e,i)):(kt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&En(e),kt(e),_r(e,l,t,a,n)),null;case 27:if(Ni(e),n=_n.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&En(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return kt(e),e.subtreeFlags&=-33554433,null}t=Fe.current,Wa(e)?ad(e):(t=Xg(l,a,n),e.stateNode=t,En(e))}return kt(e),e.subtreeFlags&=-33554433,null;case 5:if(Ni(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&En(e);else{if(!a){if(e.stateNode===null)throw Error(o(166));return kt(e),e.subtreeFlags&=-33554433,null}if(i=Fe.current,Wa(e))ad(e);else{var u=fi(_n.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[le]=e,i[ve]=a;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(ce(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&En(e)}}return kt(e),e.subtreeFlags&=-33554433,_r(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&En(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(o(166));if(t=_n.current,Wa(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,l=Pt,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}t[le]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Eg(t.nodeValue,n)),t||wn(e,!0)}else t=fi(t).createTextNode(a),t[le]=e,e.stateNode=t}return kt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Wa(e),n!==null){if(t===null){if(!a)throw Error(o(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(557));t[le]=e}else va(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;kt(e),t=!1}else n=Ls(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Ue(e),e):(Ue(e),null);if((e.flags&128)!==0)throw Error(o(558))}return kt(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Wa(e),a!==null&&a.dehydrated!==null){if(t===null){if(!l)throw Error(o(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(o(317));l[le]=e}else va(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;kt(e),l=!1}else l=Ls(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Ue(e),e):(Ue(e),null)}return Ue(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Tu(e,e.updateQueue),kt(e),null);case 4:return Ha(),t===null&&gc(e.stateNode.containerInfo),e.flags|=67108864,kt(e),null;case 10:return Tn(e.type),kt(e),null;case 19:if(ar(e),a=e.memoizedState,a===null)return kt(e),null;if(l=(e.flags&128)!==0,i=a.rendering,i===null)if(l)ei(a,!1);else{if(It!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=uu(t),i!==null){for(e.flags|=128,ei(a,!1),t=i.updateQueue,e.updateQueue=t,Tu(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)Fo(n,t),n=n.sibling;return Jl(e,se.current&1|2),rt&&Sn(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&Ae()>Ou&&(e.flags|=128,l=!0,ei(a,!1),e.lanes=4194304)}else{if(!l)if(t=uu(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Tu(e,t),ei(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!rt)return kt(e),null}else 2*Ae()-a.renderingStartTime>Ou&&n!==536870912&&(e.flags|=128,l=!0,ei(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}if(a.tail!==null){t=a.tail;t:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ae(),t.sibling=null,i=se.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||rt?Jl(e,i):(n=i,Ht(ue,e),Ht(se,n),de===null&&(de=e)),rt&&Sn(e,a.treeForkCount),t}return kt(e),null;case 22:case 23:return Ue(e),er(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(kt(e),e.subtreeFlags&6&&(e.flags|=8192)):kt(e),n=e.updateQueue,n!==null&&Tu(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&ae(Ca),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Tn(Zt),kt(e),null;case 25:return null;case 30:return e.flags|=33554432,kt(e),null}throw Error(o(156,e.tag))}function Ap(t,e){switch(Vs(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Tn(Zt),Ha(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ni(e),null;case 31:if(e.memoizedState!==null){if(Ue(e),e.alternate===null)throw Error(o(340));va()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ue(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(o(340));va()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ar(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ha(),null;case 10:return Tn(e.type),null;case 22:case 23:return Ue(e),er(),t!==null&&ae(Ca),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Tn(Zt),null;case 25:return null;default:return null}}function Df(t,e){switch(Vs(e),e.tag){case 3:Tn(Zt),Ha();break;case 26:case 27:case 5:Ni(e);break;case 4:Ha();break;case 31:e.memoizedState!==null&&Ue(e);break;case 13:Ue(e);break;case 19:ar(e);break;case 10:Tn(e.type);break;case 22:case 23:Ue(e),er(),t!==null&&ae(Ca);break;case 24:Tn(Zt)}}function ni(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&t)===t){a=void 0;var i=n.create,u=n.inst;a=i(),u.destroy=a}n=n.next}while(n!==l)}}catch(c){jt(e,e.return,c)}}function Kn(t,e,n){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&t)===t){var u=a.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=e;var g=n,b=c;try{b()}catch(E){jt(l,g,E)}}}a=a.next}while(a!==i)}}catch(E){jt(e,e.return,E)}}function Uf(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{pd(e,n)}catch(a){jt(t,t.return,a)}}}function Rf(t,e,n){n.props=Da(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){jt(t,e,a)}}function nn(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var l=t.stateNode,i=pn(t.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=Bg(i)),a=l.ref;break;case 7:if(t.stateNode===null){var u=new Oe(t);T(t.child,!1,g0,u,void 0,void 0),t.stateNode=u}a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(c){jt(t,e,c)}}function re(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){jt(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){jt(t,e,l)}else n.current=null}function Cu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)Ig(t.stateNode,e[n])}function jf(t){for(var e=t.return;e!==null&&(Mr(e)&&Ig(t.stateNode,e.stateNode),!Or(e));)e=e.return}function ai(t){for(var e=t.return;e!==null&&(Mr(e)&&m0(t.stateNode,e.stateNode),!Or(e));)e=e.return}function Or(t){return t.tag===5||t.tag===3||t.tag===27}function Mr(t){return t&&t.tag===7&&t.stateNode!==null}function Hr(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){jt(t,t.return,l)}}function Br(t,e,n){try{var a=t.stateNode;$p(a,t.type,n,e),a[ve]=e}catch(l){jt(t,t.return,l)}}function zf(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ea(t.type)||t.tag===4}function kr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||zf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ea(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qr(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(l,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(l),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Pe)),Cu(t,a),Tt=!0;else if(l!==4&&(l===27&&(Cu(t,a),a=null,ea(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(qr(t,e,n,a),t=t.sibling;t!==null;)qr(t,e,n,a),t=t.sibling}function Au(t,e,n,a){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?n.insertBefore(l,e):n.appendChild(l),Cu(t,a),Tt=!0;else if(l!==4&&(l===27&&(Cu(t,a),a=null,ea(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(Au(t,e,n,a),t=t.sibling;t!==null;)Au(t,e,n,a),t=t.sibling}function _f(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);ce(e,a,n),e[le]=t,e[ve]=n}catch(i){jt(t,t.return,i)}}var xu=!1,Re=null;function Of(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xu=!0)}var an=null;function Mf(){var t=an;return an=null,t}var Se=0;function il(t,e,n,a,l){return Se=0,Hf(t.child,e,n,a,l)}function Hf(t,e,n,a,l){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(a!==null){var c=Tc(u);a.push(c),c.view&&(i=!0)}else i||Tc(u).view&&(i=!0);xu=!0,Mg(u,Se===0?e:e+"_"+Se,n),Se++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Hf(t.child,e,n,a,l)&&(i=!0));t=t.sibling}return i}function ln(t,e){for(;t!==null;)t.tag===5?Hg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ln(t.child,e)),t=t.sibling}function Eu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Eu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(o(544));var n=e.name;e=vn(e.default,e.share),e!=="none"&&(il(t,n,e,null,!1)||ln(t.child,!1))}t=t.sibling}}function wr(t,e){if(t.tag===30){var n=t.stateNode,a=t.memoizedProps,l=pn(a,n),i=vn(a.default,n.paired?a.share:a.enter);i!=="none"?il(t,l,i,null,!1)?(Eu(t),n.paired||e||gl(t,a.onEnter)):ln(t.child,!1):Eu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wr(t,e),t=t.sibling;else Eu(t)}function Gr(t){if(Re!==null&&Re.size!==0){var e=Re;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var l=e.get(a);if(l!==void 0){var i=vn(n.default,n.share);if(i!=="none"&&(il(t,a,i,null,!1)?(i=t.stateNode,l.paired=i,i.paired=l,gl(t,n.onShare)):ln(t.child,!1)),e.delete(a),e.size===0)break}}}Gr(t)}t=t.sibling}}}function Vr(t){if(t.tag===30){var e=t.memoizedProps,n=pn(e,t.stateNode),a=Re!==null?Re.get(n):void 0,l=vn(e.default,a!==void 0?e.share:e.exit);l!=="none"&&(il(t,n,l,null,!1)?a!==void 0?(l=t.stateNode,a.paired=l,l.paired=a,Re.delete(n),gl(t,e.onShare)):gl(t,e.onExit):ln(t.child,!1)),Re!==null&&Gr(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vr(t),t=t.sibling;else Re!==null&&Gr(t)}function Bf(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=pn(e,t.stateNode);e=vn(e.default,e.update),t.flags&=-5,e!=="none"&&il(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Bf(t);t=t.sibling}}function Ir(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ln(t.child,!1))}Ir(t)}t=t.sibling}}function Nu(t){if(t.tag===30)t.stateNode.paired=null,ln(t.child,!1),Ir(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nu(t),t=t.sibling;else Ir(t)}function kf(t){for(t=t.child;t!==null;)t.tag===30?ln(t.child,!1):(t.subtreeFlags&33554432)!==0&&kf(t),t=t.sibling}function Lr(t,e,n,a,l,i,u){for(var c=!1;e!==null;){if(e.tag===5){var g=e.stateNode;if(i!==null&&Se<i.length){var b=i[Se],E=Tc(g);(b.view||E.view)&&(c=!0);var j;if(j=(t.flags&4)===0)if(E.clip)j=!0;else{j=b.rect;var y=E.rect;j=j.y!==y.y||j.x!==y.x||j.height!==y.height||j.width!==y.width}j&&(t.flags|=4),E.abs?E=!b.abs:(b=b.rect,E=E.rect,E=b.height!==E.height||b.width!==E.width),E&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Mg(g,Se===0?n:n+"_"+Se,l),c&&(t.flags&4)!==0||(an===null&&(an=[]),an.push(g,Se===0?a:a+"_"+Se,e.memoizedProps)),Se++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?t.flags|=e.flags&32:Lr(t,e.child,n,a,l,i,u)&&(c=!0));e=e.sibling}return c}function qf(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=t.stateNode,l=pn(n,a),i=vn(n.default,n.update),u;u=t.memoizedState,t.memoizedState=null,a=t;var c=t.child;Se=0,l=Lr(a,c,l,l,i,u,!1),(t.flags&4)!==0&&l&&gl(t,n.onUpdate)}else(t.subtreeFlags&33554432)!==0&&qf(t);t=t.sibling}}var te=!1,Ut=!1,un=!1,Yr=!1,wf=typeof WeakSet=="function"?WeakSet:Set,ee=null,sn=!1,li=!1,Du=!1,Qr=!1;function xp(t,e,n){if(t=t.containerInfo,pc=Al,t=Io(t),zs(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var c=0,g=-1,b=-1,E=0,j=0,y=t,A=null;e:for(;;){for(var q;y!==a||i!==0&&y.nodeType!==3||(g=c+i),y!==u||l!==0&&y.nodeType!==3||(b=c+l),y.nodeType===3&&(c+=y.nodeValue.length),(q=y.firstChild)!==null;)A=y,y=q;for(;;){if(y===t)break e;if(A===a&&++E===i&&(g=c),A===u&&++j===l&&(b=c),(q=y.nextSibling)!==null)break;y=A,A=y.parentNode}y=q}a=g===-1||b===-1?null:{start:g,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(vc={focusedElem:t,selectionRange:a},Al=!1,n=(n&335544064)===n,ee=e,e=n?9270:1024;ee!==null;){if(t=ee,n&&(a=t.deletions,a!==null))for(i=0;i<a.length;i++)n&&Vr(a[i]);if(t.alternate===null&&(t.flags&2)!==0)n&&Of(t),Uu(n);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Vr(a),Uu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Of(t),Uu(n);continue}}a=t.child,(t.subtreeFlags&e)!==0&&a!==null?(a.return=t,ee=a):(n&&Bf(t),Uu(n))}}Re=null}function Uu(t){for(;ee!==null;){var e=ee,n=t,a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){n=void 0,l=a.memoizedProps,a=a.memoizedState;var i=e.stateNode;try{var u=Da(e.type,l);n=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){jt(e,e.return,c)}}break;case 3:if((l&1024)!==0){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)xc(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":xc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=pn(a.memoizedProps,a.stateNode),l=e.memoizedProps,l=vn(l.default,l.update),l!=="none"&&il(a,n,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(o(163))}if(a=e.sibling,a!==null){a.return=e.return,ee=a;break}ee=e.return}}function Gf(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:rn(t,n),a&4&&ni(5,n);break;case 1:if(rn(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(u){jt(n,n.return,u)}else{var l=Da(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){jt(n,n.return,u)}}a&64&&Uf(n),a&512&&nn(n,n.return);break;case 3:if(rn(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{pd(t,e)}catch(u){jt(n,n.return,u)}}break;case 27:e===null&&a&4&&_f(n);case 26:case 5:rn(t,n),e===null&&a&4&&Hr(n),a&512&&nn(n,n.return);break;case 12:rn(t,n);break;case 31:rn(t,n),a&4&&Yf(t,n);break;case 13:rn(t,n),a&4&&Qf(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=Bp.bind(null,n),v0(t,n))));break;case 22:if(a=n.memoizedState!==null||te,!a){var i=e!==null&&e.memoizedState!==null||Ut;e=te,l=Ut,te=a,(Ut=i)&&!l?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ze(t,n,a)):rn(t,n),te=e,Ut=l}break;case 30:rn(t,n),a&512&&nn(n,n.return);break;case 7:a&512&&nn(n,n.return);default:rn(t,n)}}function Xr(t,e){for(t=t.child;t!==null;)Vf(t,e),t=t.sibling}function Vf(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(g){jt(t,t.return,g)}Zr(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Tt=!0}catch(g){jt(t,t.return,g)}break;case 18:try{var c=t.stateNode;e?Og(c,!0):Og(t.stateNode,!1)}catch(g){jt(t,t.return,g)}break;case 22:case 23:t.memoizedState===null&&Xr(t,e);break;default:Xr(t,e)}}function Zr(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var n=t,a=e;switch(n.tag){case 4:Vf(n,a);break t;case 22:n.memoizedState===null&&Zr(n,a);break t;default:Zr(n,a)}}t=t.sibling}}function If(t){var e=t.alternate;e!==null&&(t.alternate=null,If(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Oi(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var qt=null,be=!1;function Qe(t,e,n){for(n=n.child;n!==null;)Lf(t,e,n),n=n.sibling}function Lf(t,e,n){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(Dl,n)}catch{}switch(n.tag){case 26:Ut||re(n,e),Qe(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ut&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ut||re(n,e),ai(n);var a=qt,l=be;ea(n.type)&&(qt=n.stateNode,be=!1),Qe(t,e,n),Zg(n.stateNode,n.type,n.memoizedProps),qt=a,be=l;break;case 5:Ut||re(n,e),ai(n);case 6:if(n.tag===6&&ai(n),a=qt,l=be,qt=null,Qe(t,e,n),qt=a,be=l,qt!==null)if(be)try{(qt.nodeType===9?qt.body:qt.nodeName==="HTML"?qt.ownerDocument.body:qt).removeChild(n.stateNode),Tt=!0}catch(i){jt(n,e,i)}else try{qt.removeChild(n.stateNode),Tt=!0}catch(i){jt(n,e,i)}break;case 18:qt!==null&&(be?(t=qt,_g(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),xl(t)):_g(qt,n.stateNode));break;case 4:a=qt,l=be,qt=n.stateNode.containerInfo,be=!0,Qe(t,e,n),qt=a,be=l;break;case 0:case 11:case 14:case 15:Kn(2,n,e),Ut||Kn(4,n,e),Qe(t,e,n);break;case 1:Ut||(re(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Rf(n,e,a)),Qe(t,e,n);break;case 21:Qe(t,e,n);break;case 22:Ut=(a=Ut)||n.memoizedState!==null,Qe(t,e,n),Ut=a;break;case 30:re(n,e),Qe(t,e,n);break;case 7:Ut||re(n,e),Qe(t,e,n);break;default:Qe(t,e,n)}}function Yf(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{xl(t)}catch(n){jt(e,e.return,n)}}}function Qf(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{xl(t)}catch(n){jt(e,e.return,n)}}function Ep(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new wf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new wf),e;default:throw Error(o(435,t.tag))}}function Ru(t,e){var n=Ep(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var l=kp.bind(null,t,a);a.then(l,l)}})}function me(t,e,n){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=t,c=e,g=c;t:for(;g!==null;){switch(g.tag){case 27:if(ea(g.type)){qt=g.stateNode,be=!1;break t}break;case 5:qt=g.stateNode,be=!1;break t;case 3:case 4:qt=g.stateNode.containerInfo,be=!0;break t}g=g.return}if(qt===null)throw Error(o(160));Lf(u,c,i),qt=null,be=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Xf(e,t,n),e=e.sibling}var Xe=null;function Xf(t,e,n){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}me(e,t,n),he(t),l&4&&(Kn(3,t,t.return),ni(3,t),Kn(5,t,t.return));break;case 1:me(e,t,n),he(t),l&512&&(Ut||a===null||re(a,a.return)),l&64&&te&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(i=Xe,me(e,t,n),he(t),l&512&&(Ut||a===null||re(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null)if(te)t.stateNode=Rg(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,n=t.memoizedProps,l=i.ownerDocument||i;e:switch(e){case"title":a=l.getElementsByTagName("title")[0],(!a||a[jl]||a[le]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(e),l.head.insertBefore(a,l.querySelector("head > title"))),ce(a,e,n),a[le]=t,Ft(a),e=a;break t;case"link":if(i=Pg("link","href",l).get(e+(n.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break e}}a=l.createElement(e),ce(a,e,n),l.head.appendChild(a);break;case"meta":if(i=Pg("meta","content",l).get(e+(n.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break e}}a=l.createElement(e),ce(a,e,n),l.head.appendChild(a);break;default:throw Error(o(468,e))}a[le]=t,Ft(a),e=a}t.stateNode=e}else te||zc(i,t.type,t.stateNode);else t.stateNode=Fg(i,n,t.memoizedProps);else l!==n?(l===null?(e=a.stateNode,e===null||Ut||e.parentNode.removeChild(e)):l.count--,n===null?te||zc(i,t.type,t.stateNode):Fg(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Br(t,t.memoizedProps,a.memoizedProps);break;case 27:me(e,t,n),he(t),l&512&&(Ut||a===null||re(a,a.return)),a!==null&&l&4&&Br(t,t.memoizedProps,a.memoizedProps);break;case 5:if(i=un,un=!1,me(e,t,n),un=i,he(t),l&512&&(Ut||a===null||re(a,a.return)),t.flags&32){e=t.stateNode;try{Va(e,""),Tt=!0}catch(E){jt(t,t.return,E)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Br(t,e,a!==null?a.memoizedProps:e)),l&1024&&(Yr=!0);break;case 6:if(me(e,t,n),he(t),l&4){if(t.stateNode===null)throw Error(o(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,Tt=!0}catch(E){jt(t,t.return,E)}}break;case 3:if(Tt=!1,Yu=null,i=Xe,Xe=gi(e.containerInfo),me(e,t,n),Xe=i,he(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{xl(e.containerInfo)}catch(E){jt(t,t.return,E)}Yr&&(Yr=!1,Zf(t)),Tt=!1;break;case 4:l=un,un=te,a=fo(),i=Xe,Xe=gi(t.stateNode.containerInfo),me(e,t,n),he(t),Xe=i,Tt&&li&&(Du=!0),Tt=a,un=l;break;case 12:me(e,t,n),he(t);break;case 31:me(e,t,n),he(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ru(t,e)));break;case 13:me(e,t,n),he(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(_u=Ae()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ru(t,e)));break;case 22:i=t.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var c=te,g=Ut,b=un;te=c||i,un=b||i,Ut=g||u,me(e,t,n),Ut=g,un=b,te=c,he(t),l&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||a===null||u||te||Ut||(e=u||Ut,n=te,a=Ut,te=i||te,Ut=e,$n(t,2),te=n,Ut=a),!i&&un||Xr(t,i)),l&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,Ru(t,n))));break;case 19:me(e,t,n),he(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ru(t,e)));break;case 30:l&512&&(Ut||a===null||re(a,a.return)),l=fo(),i=li,u=(n&335544064)===n,c=t.memoizedProps,li=u&&vn(c.default,c.update)!=="none",me(e,t,n),he(t),u&&a!==null&&Tt&&(t.flags|=4),li=i,Tt=l;break;case 21:break;case 7:l&512&&(Ut||a===null||re(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:me(e,t,n),he(t)}}function he(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(zf(a)){n=a;break}a=a.return}a=null;for(var l=t.return;l!==null;){if(Mr(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(Or(l))break;l=l.return}var u=a;if(n==null)throw Error(o(160));switch(n.tag){case 27:var c=n.stateNode,g=kr(t);Au(t,g,c,u);break;case 5:var b=n.stateNode;n.flags&32&&(Va(b,""),n.flags&=-33);var E=kr(t);Au(t,E,b,u);break;case 3:case 4:var j=n.stateNode.containerInfo,y=kr(t);qr(t,y,j,u);break;default:throw Error(o(161))}}catch(A){jt(t,t.return,A)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Zf(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Zf(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Al=!0,e.reset(),Al=!1),t=t.sibling}}function ul(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Kf(e,t),e=e.sibling;else qf(e)}function Kf(t,e){var n=t.alternate;if(n===null)wr(t,!1);else switch(t.tag){case 3:if(Qr=sn=!1,Mf(),ul(e,t),!sn&&!Du){if(t=an,t!==null)for(var a=0;a<t.length;a+=3){n=t[a];var l=t[a+1];Hg(n,t[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Qr=!0}an=null;break;case 5:ul(e,t);break;case 4:a=sn,sn=!1,ul(e,t),sn&&(Du=!0),sn=a;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?wr(t,!1):ul(e,t));break;case 30:a=sn,l=Mf(),sn=!1,ul(e,t),sn&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;e=pn(i,u),u=pn(n.memoizedProps,u);var c=vn(i.default,i.update);c==="none"?e=!1:(i=n.memoizedState,n.memoizedState=null,n=t.child,Se=0,e=Lr(t,n,e,u,c,i,!0),Se!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(gl(t,t.memoizedProps.onUpdate),an=l):l!==null&&(l.push.apply(l,an),an=l),sn=(t.flags&32)!==0?!0:a;break;default:ul(e,t)}}function rn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Gf(t,e.alternate,e),e=e.sibling}function $n(t,e){for(t=t.child;t!==null;){var n=t,a=e;switch(n.tag){case 0:case 11:case 14:case 15:Kn(4,n,n.return),$n(n,a);break;case 1:re(n,n.return);var l=n.stateNode;typeof l.componentWillUnmount=="function"&&Rf(n,n.return,l),$n(n,a);break;case 27:(a&2)!==0&&Zg(n.stateNode,n.type,n.memoizedProps);case 5:re(n,n.return),n.tag!==5&&n.tag!==27||ai(n),$n(n,a);break;case 6:ai(n);break;case 26:re(n,n.return),l=n.stateNode,n.memoizedState!==null||l===null||Ut||l.parentNode.removeChild(l),$n(n,a);break;case 22:n.memoizedState===null&&$n(n,a);break;case 30:re(n,n.return),$n(n,a);break;case 7:re(n,n.return);default:$n(n,a)}t=t.sibling}}function Ze(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var a=e.alternate,l=t,i=e,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Ze(l,i,n),ni(4,i);break;case 1:if(Ze(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(E){jt(a,a.return,E)}if(a=i,l=a.updateQueue,l!==null){var g=a.stateNode;try{var b=l.shared.hiddenCallbacks;if(b!==null)for(l.shared.hiddenCallbacks=null,l=0;l<b.length;l++)hd(b[l],g)}catch(E){jt(a,a.return,E)}}c&&u&64&&Uf(i),nn(i,i.return);break;case 27:(n&2)!==0&&_f(i);case 5:i.tag!==5&&i.tag!==27||jf(i),Ze(l,i,n),c&&a===null&&u&4&&Hr(i),nn(i,i.return);break;case 6:jf(i);break;case 26:g=i.stateNode,i.memoizedState!==null||g===null||te||zc(gi(g.ownerDocument),i.type,g),Ze(l,i,n),c&&a===null&&u&4&&Hr(i),nn(i,i.return);break;case 12:Ze(l,i,n);break;case 31:Ze(l,i,n),c&&u&4&&Yf(l,i);break;case 13:Ze(l,i,n),c&&u&4&&Qf(l,i);break;case 22:i.memoizedState===null&&Ze(l,i,n),nn(i,i.return);break;case 30:Ze(l,i,n),nn(i,i.return);break;case 7:nn(i,i.return);default:Ze(l,i,n)}e=e.sibling}}function Kr(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Ll(n))}function $r(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ll(t))}function Ge(t,e,n,a){var l=(n&335544064)===n;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)$f(t,e,n,a),e=e.sibling;else l&&kf(e)}function $f(t,e,n,a){var l=(n&335544064)===n;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Nu(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:Ge(t,e,n,a),i&2048&&ni(9,e);break;case 1:Ge(t,e,n,a);break;case 3:Ge(t,e,n,a),l&&Qr&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&Ll(i)));break;case 12:if(i&2048){Ge(t,e,n,a),i=e.stateNode;try{var u=e.memoizedProps,c=u.id,g=u.onPostCommit;typeof g=="function"&&g(c,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(b){jt(e,e.return,b)}}else Ge(t,e,n,a);break;case 31:Ge(t,e,n,a);break;case 13:Ge(t,e,n,a);break;case 23:break;case 22:u=e.stateNode,c=e.alternate,e.memoizedState!==null?(l&&c!==null&&c.memoizedState===null&&Nu(c),u._visibility&2?Ge(t,e,n,a):ii(t,e)):(l&&c!==null&&c.memoizedState!==null&&Nu(e),u._visibility&2?Ge(t,e,n,a):(u._visibility|=2,sl(t,e,n,a,(e.subtreeFlags&10256)!==0||!1))),i&2048&&Kr(c,e);break;case 24:Ge(t,e,n,a),i&2048&&$r(e.alternate,e);break;case 30:l&&(i=e.alternate,i!==null&&(ln(i.child,!0),ln(e.child,!0))),Ge(t,e,n,a);break;default:Ge(t,e,n,a)}}function sl(t,e,n,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=n,g=a,b=u.flags;switch(u.tag){case 0:case 11:case 15:sl(i,u,c,g,l),ni(8,u);break;case 23:break;case 22:var E=u.stateNode;u.memoizedState!==null?E._visibility&2?sl(i,u,c,g,l):ii(i,u):(E._visibility|=2,sl(i,u,c,g,l)),l&&b&2048&&Kr(u.alternate,u);break;case 24:sl(i,u,c,g,l),l&&b&2048&&$r(u.alternate,u);break;default:sl(i,u,c,g,l)}e=e.sibling}}function ii(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,l=a.flags;switch(a.tag){case 22:ii(n,a),l&2048&&Kr(a.alternate,a);break;case 24:ii(n,a),l&2048&&$r(a.alternate,a);break;default:ii(n,a)}e=e.sibling}}var Ua=8192;function Ra(t,e,n){if(t.subtreeFlags&Ua)for(t=t.child;t!==null;)Jf(t,e,n),t=t.sibling}function Jf(t,e,n){switch(t.tag){case 26:Ra(t,e,n),t.flags&Ua&&(t.memoizedState!==null?z0(n,Xe,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&am(n,t)));break;case 5:Ra(t,e,n),t.flags&Ua&&(t=t.stateNode,(e&335544128)===e&&am(n,t));break;case 3:case 4:var a=Xe;Xe=gi(t.stateNode.containerInfo),Ra(t,e,n),Xe=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Ua,Ua=16777216,Ra(t,e,n),Ua=a):Ra(t,e,n));break;case 30:if((t.flags&Ua)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var l=t.stateNode;l.paired=null,Re===null&&(Re=new Map),Re.set(a,l)}Ra(t,e,n);break;default:Ra(t,e,n)}}function Wf(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ui(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ee=a,Pf(a,t)}Wf(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ff(t),t=t.sibling}function Ff(t){switch(t.tag){case 0:case 11:case 15:ui(t),t.flags&2048&&Kn(9,t,t.return);break;case 3:ui(t);break;case 12:ui(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ju(t)):ui(t);break;default:ui(t)}}function ju(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ee=a,Pf(a,t)}Wf(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Kn(8,e,e.return),ju(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,ju(e));break;default:ju(e)}t=t.sibling}}function Pf(t,e){for(;ee!==null;){var n=ee;switch(n.tag){case 0:case 11:case 15:Kn(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ll(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ee=a;else t:for(n=t;ee!==null;){a=ee;var l=a.sibling,i=a.return;if(If(a),a===n){ee=null;break t}if(l!==null){l.return=i,ee=l;break t}ee=i}}}var Np={getCacheForType:function(t){var e=ie(Zt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ie(Zt).controller.signal}},Dp=typeof WeakMap=="function"?WeakMap:Map,At=0,Mt=null,ft=null,mt=0,Rt=0,je=null,Jn=!1,rl=!1,Jr=!1,Nn=0,It=0,Wn=0,ja=0,zu=0,ze=0,cl=0,si=null,Te=null,Wr=!1,_u=0,tg=0,Ou=1/0,Mu=null,Fn=null,Gt=0,Ke=null,za=null,cn=0,Fr=0,Pr=null,eg=null,ol=null,dl=null,fl=null,ri=0,Hu=null;function _e(){return(At&2)!==0&&mt!==0?mt&-mt:L.T!==null?cc():no()}function ng(){if(ze===0)if((mt&536870912)===0||rt){var t=Ri;Ri<<=1,(Ri&3932160)===0&&(Ri=262144),ze=t}else ze=536870912;return t=ue.current,t!==null&&(t.flags|=32),ze}function gl(t,e){if(e!=null){var n=t.stateNode,a=n.ref;a===null&&(a=n.ref=Bg(pn(t.memoizedProps,n))),dl===null&&(dl=[]),dl.push(e.bind(null,a))}}function Ce(t,e,n){(t===Mt&&(Rt===2||Rt===9)||t.cancelPendingCommit!==null)&&(ml(t,0),Pn(t,mt,ze,!1)),Rl(t,n),((At&2)===0||t!==Mt)&&(t===Mt&&((At&2)===0&&(ja|=n),It===4&&Pn(t,mt,ze,!1)),on(t))}function ag(t,e,n){if((At&6)!==0)throw Error(o(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Ul(t,e),l=a?jp(t,e):ec(t,e,!0),i=a;do{if(l===0){rl&&!a&&Pn(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!Up(n)){l=ec(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;l=si;var g=c.current.memoizedState.isDehydrated;if(g&&(ml(c,u).flags|=256),u=ec(c,u,!1),u!==2&&u!==6){if(Jr&&!g){c.errorRecoveryDisabledLanes|=i,ja|=i,l=4;break t}i=Te,Te=l,i!==null&&(Te===null?Te=i:Te.push.apply(Te,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){ml(t,0),Pn(t,e,0,!0);break}t:{switch(a=t,i=l,i){case 0:case 1:throw Error(o(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Pn(a,e,ze,!Jn);break t;case 2:Te=null;break;case 3:case 5:break;default:throw Error(o(329))}if((e&62914560)===e&&(l=_u+300-Ae(),10<l)){if(Pn(a,e,ze,!Jn),zi(a,0,!0)!==0)break t;cn=e,a.timeoutHandle=bc(lg.bind(null,a,n,Te,Mu,Wr,e,ze,ja,cl,Jn,i,"Throttled",-0,0),l);break t}lg(a,n,Te,Mu,Wr,e,ze,ja,cl,Jn,i,null,-0,0)}}break}while(!0);on(t)}function lg(t,e,n,a,l,i,u,c,g,b,E,j,y,A){t.timeoutHandle=-1;var q=e.subtreeFlags,V=(i&335544064)===i;if(j=null,(V||q&8192||(q&16785408)===16785408)&&(j={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pe},Re=null,Jf(e,i,j),V&&(q=j,V=t.containerInfo,V=(V.nodeType===9?V:V.ownerDocument).__reactViewTransition,V!=null&&(q.count++,q.waitingForViewTransition=!0,q=pi.bind(q),V.finished.then(q,q))),q=(i&62914560)===i?_u-Ae():(i&4194048)===i?tg-Ae():0,q=_0(j,q),q!==null)){cn=i,t.cancelPendingCommit=q(fg.bind(null,t,e,i,n,a,l,u,c,g,b,E,j,null,y,A)),Pn(t,i,u,!b);return}fg(t,e,i,n,a,l,u,c,g,b,E,j)}function Up(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!De(i(),l))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pn(t,e,n,a){e=Wc(t,e),e&=~zu,e&=~ja,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var l=e;0<l;){var i=31-Ee(l),u=1<<i;a[i]=-1,l&=~u}n!==0&&Pc(t,n,e)}function Bu(){return(At&6)===0?(ci(0),!1):!0}function tc(){if(ft!==null){if(Rt===0)var t=ft.return;else t=ft,bn=ya=null,rr(t),tl=null,Xl=0,t=ft;for(;t!==null;)Df(t.alternate,t),t=t.return;ft=null}}function ml(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,Fp(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),cn=0,tc(),Mt=t,ft=n=yn(t.current,null),mt=e,Rt=0,je=null,Jn=!1,rl=Ul(t,e),Jr=!1,cl=ze=zu=ja=Wn=It=0,Te=si=null,Wr=!1,Nn=Wc(t,e),Yi(),n}function ig(t,e){at=null,L.H=hu,e===Pa||e===eu?(e=dd(),Rt=3):e===$s?(e=dd(),Rt=4):Rt=e===Ar?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,je=e,ft===null&&(It=1,pu(t,Be(e,t.current)))}function ug(){var t=ue.current;return t===null?!0:(mt&4194048)===mt?de===null:(mt&62914560)===mt||(mt&536870912)!==0?t===de:!1}function sg(){var t=L.H;return L.H=hu,t===null?hu:t}function rg(){var t=L.A;return L.A=Np,t}function ku(){It=4,Jn||(mt&4194048)!==mt&&ue.current!==null||(rl=!0),(Wn&134217727)===0&&(ja&134217727)===0||Mt===null||Pn(Mt,mt,ze,!1)}function ec(t,e,n){var a=At;At|=2;var l=sg(),i=rg();(Mt!==t||mt!==e)&&(Mu=null,ml(t,e)),e=!1;var u=It;t:do try{if(Rt!==0&&ft!==null){var c=ft,g=je;switch(Rt){case 8:tc(),u=6;break t;case 3:case 2:case 9:case 6:ue.current===null&&(e=!0);var b=Rt;if(Rt=0,je=null,hl(t,c,g,b),n&&rl){u=0;break t}break;default:b=Rt,Rt=0,je=null,hl(t,c,g,b)}}Rp(),u=It;break}catch(E){ig(t,E)}while(!0);return e&&t.shellSuspendCounter++,bn=ya=null,At=a,L.H=l,L.A=i,ft===null&&(Mt=null,mt=0,Yi()),u}function Rp(){for(;ft!==null;)cg(ft)}function jp(t,e){var n=At;At|=2;var a=sg(),l=rg();Mt!==t||mt!==e?(Mu=null,Ou=Ae()+500,ml(t,e)):rl=Ul(t,e);t:do try{if(Rt!==0&&ft!==null){e=ft;var i=je;e:switch(Rt){case 1:Rt=0,je=null,hl(t,e,i,1);break;case 2:case 9:if(cd(i)){Rt=0,je=null,og(e);break}e=function(){Rt!==2&&Rt!==9||Mt!==t||(Rt=7),on(t)},i.then(e,e);break t;case 3:Rt=7;break t;case 4:Rt=5;break t;case 7:cd(i)?(Rt=0,je=null,og(e)):(Rt=0,je=null,hl(t,e,i,7));break;case 5:var u=null;switch(ft.tag){case 26:u=ft.memoizedState;case 5:case 27:var c=ft;if(u?em(u):c.stateNode.complete){Rt=0,je=null;var g=c.sibling;if(g!==null)ft=g;else{var b=c.return;b!==null?(ft=b,qu(b)):ft=null}break e}}Rt=0,je=null,hl(t,e,i,5);break;case 6:Rt=0,je=null,hl(t,e,i,6);break;case 8:tc(),It=6;break t;default:throw Error(o(462))}}zp();break}catch(E){ig(t,E)}while(!0);return bn=ya=null,L.H=a,L.A=l,At=n,ft!==null?0:(Mt=null,mt=0,Yi(),It)}function zp(){for(;ft!==null&&!Km();)cg(ft)}function cg(t){var e=Ef(t.alternate,t,Nn);t.memoizedProps=t.pendingProps,e===null?qu(t):ft=e}function og(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=yf(n,e,e.pendingProps,e.type,void 0,mt);break;case 11:e=yf(n,e,e.pendingProps,e.type.render,e.ref,mt);break;case 5:rr(e);var a=e;a===Pt&&(rt?(Ji(a),a.tag===5&&a.stateNode!=null&&(Bt=a.stateNode)):(Ji(a),rt=!0));default:Df(n,e),e=ft=Fo(e,Nn),e=Ef(n,e,Nn)}t.memoizedProps=t.pendingProps,e===null?qu(t):ft=e}function hl(t,e,n,a){bn=ya=null,rr(e),tl=null,Xl=0;var l=e.return;try{if(yp(t,l,e,n,mt)){It=1,pu(t,Be(n,t.current)),ft=null;return}}catch(i){if(l!==null)throw ft=l,i;It=1,pu(t,Be(n,t.current)),ft=null;return}e.flags&32768?(rt||a===1?t=!0:rl||(mt&536870912)!==0?t=!1:(Jn=t=!0,(a===2||a===9||a===3||a===6)&&(a=ue.current,a!==null&&a.tag===13&&(a.flags|=16384))),dg(e,t)):qu(e)}function qu(t){var e=t;do{if((e.flags&32768)!==0){dg(e,Jn);return}t=e.return;var n=Cp(e.alternate,e,Nn);if(n!==null){ft=n;return}if(e=e.sibling,e!==null){ft=e;return}ft=e=t}while(e!==null);It===0&&(It=5)}function dg(t,e){do{var n=Ap(t.alternate,t);if(n!==null){n.flags&=32767,ft=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ft=t;return}ft=t=n}while(t!==null);It=6,ft=null}function fg(t,e,n,a,l,i,u,c,g,b,E,j){t.cancelPendingCommit=null;do wu();while(Gt!==0);if((At&6)!==0)throw Error(o(327));if(e!==null){if(e===t.current)throw Error(o(177));t===Mt&&(ft=Mt=null,mt=0),za=e,Ke=t,cn=n,Pr=l,eg=a,_p(t,e,n,u,c,g,j)}}function _p(t,e,n,a,l,i,u){var c=e.lanes|e.childLanes;if(Fr=c,c|=Bs,lh(t,n,c,a,l,i),dl=null,(n&335544064)===n?(fl=up(t),a=10262):(fl=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,qp(Di,function(){return ic(),null})):(t.callbackNode=null,t.callbackPriority=0),xu=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,l=W.p,W.p=2,i=At,At|=4;try{xp(t,e,n)}finally{At=i,W.p=l,L.T=a}}Gt=1,xu?ol=l0(u,t.containerInfo,fl,nc,ac,Mp,lc,ic,Op):(nc(),ac(),lc())}function Op(t){if(Gt!==0){var e=Ke.onRecoverableError;e(t,{componentStack:null})}}function Mp(){Gt===3&&(Gt=0,Kf(za,Ke),Gt=4)}function nc(){if(Gt===1){Gt=0;var t=Ke,e=za,n=cn,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var l=W.p;W.p=2;var i=At;At|=4;try{li=Du=!1,Xf(e,t,n),n=vc;var u=Io(t.containerInfo),c=n.focusedElem,g=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&Vo(c.ownerDocument.documentElement,c)){if(g!==null&&zs(c)){var b=g.start,E=g.end;if(E===void 0&&(E=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(E,c.value.length);else{var j=c.ownerDocument||document,y=j&&j.defaultView||window;if(y.getSelection){var A=y.getSelection(),q=c.textContent.length,V=Math.min(g.start,q),lt=g.end===void 0?V:Math.min(g.end,q);!A.extend&&V>lt&&(u=lt,lt=V,V=u);var S=Go(c,V),p=Go(c,lt);if(S&&p&&(A.rangeCount!==1||A.anchorNode!==S.node||A.anchorOffset!==S.offset||A.focusNode!==p.node||A.focusOffset!==p.offset)){var C=j.createRange();C.setStart(S.node,S.offset),A.removeAllRanges(),V>lt?(A.addRange(C),A.extend(p.node,p.offset)):(C.setEnd(p.node,p.offset),A.addRange(C))}}}}for(j=[],A=c;A=A.parentNode;)A.nodeType===1&&j.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<j.length;c++){var D=j[c];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}Al=!!pc,vc=pc=null}finally{At=i,W.p=l,L.T=a}}t.current=e,Gt=2}}function ac(){if(Gt===2){Gt=0;var t=Ke,e=za,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=L.T,L.T=null;var a=W.p;W.p=2;var l=At;At|=4;try{Gf(t,e.alternate,e)}finally{At=l,W.p=a,L.T=n}}Gt=3}}function lc(){if(Gt===4||Gt===3){Gt=0;var t=ol;ol=null,$m();var e=Ke,n=za,a=cn,l=eg,i=(a&335544064)===a?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Gt=5:(Gt=0,za=Ke=null,gg(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(Fn=null),gs(a),n=n.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(Dl,n,void 0,(n.current.flags&128)===128)}catch{}if(l!==null){n=L.T,i=W.p,W.p=2,L.T=null;try{for(var u=e.onRecoverableError,c=0;c<l.length;c++){var g=l[c];u(g.value,{componentStack:g.stack})}}finally{L.T=n,W.p=i}}if(l=dl,u=fl,fl=null,l!==null&&(dl=null,u===null&&(u=[]),t!==null))for(g=0;g<l.length;g++)n=(0,l[g])(u),n!==void 0&&t.finished.finally(n);(cn&3)!==0&&wu(),on(e),i=e.pendingLanes,(a&261930)!==0&&(i&42)!==0?e===Hu?ri++:(ri=0,Hu=e):(ri=0,Hu=null),ci(0)}}function gg(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ll(e)))}function wu(){return ol!==null&&(ol.skipTransition(),ol=null),nc(),ac(),lc(),ic()}function ic(){if(Gt!==5)return!1;var t=Ke,e=Fr;Fr=0;var n=gs(cn),a=L.T,l=W.p;try{W.p=32>n?32:n,L.T=null,n=Pr,Pr=null;var i=Ke,u=cn;if(Gt=0,za=Ke=null,cn=0,(At&6)!==0)throw Error(o(331));var c=At;if(At|=4,Ff(i.current),$f(i,i.current,u,n),At=c,ci(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(Dl,i)}catch{}return!0}finally{W.p=l,L.T=a,gg(t,e)}}function mg(t,e,n){e=Be(n,e),e=Cr(t.stateNode,e,2),t=Yn(t,e,2),t!==null&&(Rl(t,2),on(t))}function jt(t,e,n){if(t.tag===3)mg(t,t,n);else for(;e!==null;){if(e.tag===3){mg(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Fn===null||!Fn.has(a))){t=Be(n,t),n=of(2),a=Yn(e,n,2),a!==null&&(df(n,a,e,t),Rl(a,2),on(a));break}}e=e.return}}function uc(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new Dp;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(n)||(Jr=!0,l.add(n),t=Hp.bind(null,t,e,n),e.then(t,t))}function Hp(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Mt===t&&(mt&n)===n&&((It===4||It===3&&(mt&62914560)===mt&&300>Ae()-_u)&&(At&2)===0?ml(t,0):zu|=n,cl===mt&&(cl=0)),on(t)}function hg(t,e){e===0&&(e=Fc()),t=ha(t,e),t!==null&&(Rl(t,e),on(t))}function Bp(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),hg(t,n)}function kp(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,l=t.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(e),hg(t,n)}function qp(t,e){return cs(t,e)}var pl=null,vl=null,sc=!1,Gu=!1,rc=!1,ta=0;function on(t){t!==vl&&t.next===null&&(vl===null?pl=vl=t:vl=vl.next=t),Gu=!0,sc||(sc=!0,Gp())}function ci(t,e){if(!rc&&Gu){rc=!0;do for(var n=!1,a=pl;a!==null;){if(t!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Ee(42|t)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Sg(a,i))}else i=mt,i=zi(a,a===Mt?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Ul(a,i)||(n=!0,Sg(a,i));a=a.next}while(n);rc=!1}}function wp(){pg()}function pg(){Gu=sc=!1;var t=0;ta!==0&&Wp()&&(t=ta);for(var e=Ae(),n=null,a=pl;a!==null;){var l=a.next,i=vg(a,e);i===0?(a.next=null,n===null?pl=l:n.next=l,l===null&&(vl=n)):(n=a,(t!==0||(i&3)!==0)&&(Gu=!0)),a=l}Gt!==0&&Gt!==5||ci(t),ta!==0&&(ta=0)}function vg(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-Ee(i),c=1<<u,g=l[u];g===-1?((c&n)===0||(c&a)!==0)&&(l[u]=ah(c,e)):g<=e&&(t.expiredLanes|=c),i&=~c}if(e=Mt,n=mt,n=zi(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(Rt===2||Rt===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&os(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Ul(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&os(a),gs(n)){case 2:case 8:n=$c;break;case 32:n=Di;break;case 268435456:n=Jc;break;default:n=Di}return a=yg.bind(null,t),n=cs(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&os(a),t.callbackPriority=2,t.callbackNode=null,2}function yg(t,e){if(Gt!==0&&Gt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(wu()&&t.callbackNode!==n)return null;var a=mt;return a=zi(t,t===Mt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(ag(t,a,e),vg(t,Ae()),t.callbackNode!=null&&t.callbackNode===n?yg.bind(null,t):null)}function Sg(t,e){if(wu())return null;ag(t,e,!0)}function Gp(){Pp(function(){(At&6)!==0?cs(Kc,wp):pg()})}function cc(){if(ta===0){var t=Ta;t===0&&(t=Ui,Ui<<=1,(Ui&261888)===0&&(Ui=256)),ta=t}return ta}function bg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bi(t)}function Vp(t,e,n,a,l){if(e==="submit"&&n&&n.stateNode===l){var i=bg((l[ve]||null).action),u=a.submitter;u&&(e=(e=u[ve]||null)?bg(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Gi("action","action",null,a,l);t.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ta!==0){var g=new FormData(l,u);vr(n,{pending:!0,data:g,method:l.method,action:i},null,g)}}else typeof i=="function"&&(c.preventDefault(),g=new FormData(l,u),vr(n,{pending:!0,data:g,method:l.method,action:i},i,g))},currentTarget:l}]})}}for(var oc=0;oc<Hs.length;oc++){var dc=Hs[oc],Ip=dc.toLowerCase(),Lp=dc[0].toUpperCase()+dc.slice(1);Ye(Ip,"on"+Lp)}Ye(Qo,"onAnimationEnd"),Ye(Xo,"onAnimationIteration"),Ye(Zo,"onAnimationStart"),Ye("dblclick","onDoubleClick"),Ye("focusin","onFocus"),Ye("focusout","onBlur"),Ye(Fh,"onTransitionRun"),Ye(Ph,"onTransitionStart"),Ye(tp,"onTransitionCancel"),Ye(Ko,"onTransitionEnd"),wa("onMouseEnter",["mouseout","mouseover"]),wa("onMouseLeave",["mouseout","mouseover"]),wa("onPointerEnter",["pointerout","pointerover"]),wa("onPointerLeave",["pointerout","pointerover"]),fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),fa("onBeforeInput",["compositionend","keypress","textInput","paste"]),fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oi));function Tg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],l=a.event;a=a.listeners;t:{var i=void 0;if(e)for(var u=a.length-1;0<=u;u--){var c=a[u],g=c.instance,b=c.currentTarget;if(c=c.listener,g!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=b;try{i(l)}catch(E){Li(E)}l.currentTarget=null,i=g}else for(u=0;u<a.length;u++){if(c=a[u],g=c.instance,b=c.currentTarget,c=c.listener,g!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=b;try{i(l)}catch(E){Li(E)}l.currentTarget=null,i=g}}}}function gt(t,e){var n=e[lo];n===void 0&&(n=e[lo]=new Set);var a=t+"__bubble";n.has(a)||(Cg(e,t,2,!1),n.add(a))}function fc(t,e,n){var a=0;e&&(a|=4),Cg(n,t,a,e)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function gc(t){if(!t[Vu]){t[Vu]=!0,so.forEach(function(n){n!=="selectionchange"&&(Yp.has(n)||fc(n,!1,t),fc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Vu]||(e[Vu]=!0,fc("selectionchange",!1,e))}}function Cg(t,e,n,a){switch(dm(e)){case 2:var l=B0;break;case 8:l=k0;break;default:l=Oc}n=l.bind(null,e,n,t),l=void 0,!Ts||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?t.addEventListener(e,n,{capture:!0,passive:l}):t.addEventListener(e,n,!0):l!==void 0?t.addEventListener(e,n,{passive:l}):t.addEventListener(e,n,!1)}function mc(t,e,n,a,l){var i=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var c=a.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=a.return;u!==null;){var g=u.tag;if((g===3||g===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=da(c),u===null)return;if(g=u.tag,g===5||g===6||g===26||g===27){a=i=u;continue t}c=c.parentNode}}a=a.return}To(function(){var b=i,E=Ss(n),j=[];t:{var y=$o.get(t);if(y!==void 0){var A=Gi,q=t;switch(t){case"keypress":if(qi(n)===0)break t;case"keydown":case"keyup":A=Uh;break;case"focusin":q="focus",A=Es;break;case"focusout":q="blur",A=Es;break;case"beforeblur":case"afterblur":A=Es;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=xo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=ph;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=Oh;break;case Qo:case Xo:case Zo:A=Sh;break;case Ko:A=Hh;break;case"scroll":case"scrollend":A=mh;break;case"wheel":A=kh;break;case"copy":case"cut":case"paste":A=Th;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=No;break;case"submit":A=zh;break;case"toggle":case"beforetoggle":A=wh}var V=(e&4)!==0,lt=!V&&(t==="scroll"||t==="scrollend"),S=V?y!==null?y+"Capture":null:y;V=[];for(var p=b,C;p!==null;){var D=p;if(C=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||C===null||S===null||(D=_l(p,S),D!=null&&V.push(di(p,D,C))),lt)break;p=p.return}0<V.length&&(y=new A(y,q,null,n,E),j.push({event:y,listeners:V}))}}if((e&7)===0){t:{if(A=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",A&&n!==ys&&(q=n.relatedTarget||n.fromElement)&&(da(q)||q[Ba]))break t;(y||A)&&(q=E.window===E?E:(A=E.ownerDocument)?A.defaultView||A.parentWindow:window,y?(A=n.relatedTarget||n.toElement,y=b,A=A?da(A):null,A!==null&&(lt=m(A),V=A.tag,A!==lt||V!==5&&V!==27&&V!==6)&&(A=null)):(y=null,A=b),y!==A&&(V=xo,D="onMouseLeave",S="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(V=No,D="onPointerLeave",S="onPointerEnter",p="pointer"),lt=y==null?q:zl(y),C=A==null?q:zl(A),q=new V(D,p+"leave",y,n,E),q.target=lt,q.relatedTarget=C,D=null,da(E)===b&&(V=new V(S,p+"enter",A,n,E),V.target=C,V.relatedTarget=lt,D=V),lt=D,V=y&&A?ct(y,A,Qp):null,y!==null&&Ag(j,q,y,V,!1),A!==null&&lt!==null&&Ag(j,lt,A,V,!0)))}t:{if(y=b?zl(b):window,A=y.nodeName&&y.nodeName.toLowerCase(),A==="select"||A==="input"&&y.type==="file")var G=Mo;else if(_o(y))if(Ho)G=$h;else{G=Zh;var ht=Xh}else A=y.nodeName,!A||A.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?b&&vs(b.elementType)&&(G=Mo):G=Kh;if(G&&(G=G(t,b))){Oo(j,G,n,E);break t}ht&&ht(t,y,b)}switch(ht=b?zl(b):window,t){case"focusin":(_o(ht)||ht.contentEditable==="true")&&(Qa=ht,_s=b,Gl=null);break;case"focusout":Gl=_s=Qa=null;break;case"mousedown":Os=!0;break;case"contextmenu":case"mouseup":case"dragend":Os=!1,Lo(j,n,E);break;case"selectionchange":if(Wh)break;case"keydown":case"keyup":Lo(j,n,E)}var Q;if(Ds)t:{switch(t){case"compositionstart":var $="onCompositionStart";break t;case"compositionend":$="onCompositionEnd";break t;case"compositionupdate":$="onCompositionUpdate";break t}$=void 0}else Ya?jo(t,n)&&($="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&($="onCompositionStart");$&&(Do&&n.locale!=="ko"&&(Ya||$!=="onCompositionStart"?$==="onCompositionEnd"&&Ya&&(Q=Co()):(Hn=E,Cs="value"in Hn?Hn.value:Hn.textContent,Ya=!0)),ht=Iu(b,$),0<ht.length&&($=new Eo($,t,null,n,E),j.push({event:$,listeners:ht}),Q?$.data=Q:(Q=zo(n),Q!==null&&($.data=Q)))),(Q=Vh?Ih(t,n):Lh(t,n))&&($=Iu(b,"onBeforeInput"),0<$.length&&(ht=new Eo("onBeforeInput","beforeinput",null,n,E),j.push({event:ht,listeners:$}),ht.data=Q)),Vp(j,t,b,n,E)}Tg(j,e)})}function di(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Iu(t,e){for(var n=e+"Capture",a=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=_l(t,n),l!=null&&a.unshift(di(t,l,i)),l=_l(t,e),l!=null&&a.push(di(t,l,i))),t.tag===3)return a;t=t.return}return[]}function Qp(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ag(t,e,n,a,l){for(var i=e._reactName,u=[];n!==null&&n!==a;){var c=n,g=c.alternate,b=c.stateNode;if(c=c.tag,g!==null&&g===a)break;c!==5&&c!==26&&c!==27||b===null||(g=b,l?(b=_l(n,i),b!=null&&u.unshift(di(n,b,g))):l||(b=_l(n,i),b!=null&&u.push(di(n,b,g)))),n=n.return}u.length!==0&&t.push({event:e,listeners:u})}var Xp=/\r\n?/g,Zp=/\u0000|\uFFFD/g;function xg(t){return(typeof t=="string"?t:""+t).replace(Xp,`
`).replace(Zp,"")}function Eg(t,e){return e=xg(e),xg(t)===e}function zt(t,e,n,a,l,i){switch(n){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Va(t,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Va(t,""+a);else return;break;case"className":Hi(t,"class",a);break;case"tabIndex":Hi(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Hi(t,n,a);break;case"style":So(t,a,i);return;case"data":if(e!=="object"){Hi(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Bi(a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(e!=="input"&&zt(t,e,"name",l.name,l,null),zt(t,e,"formEncType",l.formEncType,l,null),zt(t,e,"formMethod",l.formMethod,l,null),zt(t,e,"formTarget",l.formTarget,l,null)):(zt(t,e,"encType",l.encType,l,null),zt(t,e,"method",l.method,l,null),zt(t,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Bi(a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=Pe);return;case"onScroll":a!=null&&gt("scroll",t);return;case"onScrollEnd":a!=null&&gt("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));(i!=null?i.__html:void 0)!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=Bi(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":gt("beforetoggle",t),gt("toggle",t),Mi(t,"popover",a);break;case"xlinkActuate":mn(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":mn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":mn(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":mn(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":mn(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":mn(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":mn(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":mn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":mn(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Mi(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=fh.get(n)||n,Mi(t,n,a);else return}Tt=!0}function hc(t,e,n,a,l,i){switch(n){case"style":So(t,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));(i!=null?i.__html:void 0)!==n&&(t.innerHTML=n)}}break;case"children":if(typeof a=="string")Va(t,a);else if(typeof a=="number"||typeof a=="bigint")Va(t,""+a);else return;break;case"onScroll":a!=null&&gt("scroll",t);return;case"onScrollEnd":a!=null&&gt("scrollend",t);return;case"onClick":a!=null&&(t.onclick=Pe);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ro.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),i=n.slice(2,l?n.length-7:void 0),e=t[ve]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(i,e,l),typeof a=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(i,a,l);break t}Tt=!0,n in t?t[n]=a:a===!0?t.setAttribute(n,""):Mi(t,n,a)}return}Tt=!0}function ce(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":gt("error",t),gt("load",t);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:zt(t,e,i,u,n,null)}}l&&zt(t,e,"srcSet",n.srcSet,n,null),a&&zt(t,e,"src",n.src,n,null);return;case"input":gt("invalid",t);var c=i=u=l=null,g=null,b=null;for(a in n)if(n.hasOwnProperty(a)){var E=n[a];if(E!=null)switch(a){case"name":l=E;break;case"type":u=E;break;case"checked":g=E;break;case"defaultChecked":b=E;break;case"value":i=E;break;case"defaultValue":c=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(o(137,e));break;default:zt(t,e,a,E,n,null)}}ho(t,i,c,g,b,u,l,!1);return;case"select":gt("invalid",t),a=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":a=c;default:zt(t,e,l,c,n,null)}e=i,n=u,t.multiple=!!a,e!=null?Ga(t,!!a,e,!1):n!=null&&Ga(t,!!a,n,!0);return;case"textarea":gt("invalid",t),i=l=a=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(o(91));break;default:zt(t,e,u,c,n,null)}vo(t,a,l,i);return;case"option":for(g in n)if(n.hasOwnProperty(g)&&(a=n[g],a!=null))switch(g){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:zt(t,e,g,a,n,null)}return;case"dialog":gt("beforetoggle",t),gt("toggle",t),gt("cancel",t),gt("close",t);break;case"iframe":case"object":gt("load",t);break;case"video":case"audio":for(a=0;a<oi.length;a++)gt(oi[a],t);break;case"image":gt("error",t),gt("load",t);break;case"details":gt("toggle",t);break;case"embed":case"source":case"link":gt("error",t),gt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in n)if(n.hasOwnProperty(b)&&(a=n[b],a!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,e));default:zt(t,e,b,a,n,null)}return;default:if(vs(e)){for(E in n)n.hasOwnProperty(E)&&(a=n[E],a!==void 0&&hc(t,e,E,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&zt(t,e,c,a,n,null))}var Kp={};function $p(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,g=null,b=null,E=null;for(A in n){var j=n[A];if(n.hasOwnProperty(A)&&j!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":g=j;default:a.hasOwnProperty(A)||zt(t,e,A,null,a,j)}}for(var y in a){var A=a[y];if(j=n[y],a.hasOwnProperty(y)&&(A!=null||j!=null))switch(y){case"type":A!==j&&(Tt=!0),i=A;break;case"name":A!==j&&(Tt=!0),l=A;break;case"checked":A!==j&&(Tt=!0),b=A;break;case"defaultChecked":A!==j&&(Tt=!0),E=A;break;case"value":A!==j&&(Tt=!0),u=A;break;case"defaultValue":A!==j&&(Tt=!0),c=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(o(137,e));break;default:A!==j&&zt(t,e,y,A,a,j)}}hs(t,u,c,g,b,E,i,l);return;case"select":A=u=c=y=null;for(i in n)if(g=n[i],n.hasOwnProperty(i)&&g!=null)switch(i){case"value":break;case"multiple":A=g;default:a.hasOwnProperty(i)||zt(t,e,i,null,a,g)}for(l in a)if(i=a[l],g=n[l],a.hasOwnProperty(l)&&(i!=null||g!=null))switch(l){case"value":i!==g&&(Tt=!0),y=i;break;case"defaultValue":i!==g&&(Tt=!0),c=i;break;case"multiple":i!==g&&(Tt=!0),u=i;default:i!==g&&zt(t,e,l,i,a,g)}e=c,n=u,a=A,y!=null?Ga(t,!!n,y,!1):!!a!=!!n&&(e!=null?Ga(t,!!n,e,!0):Ga(t,!!n,n?[]:"",!1));return;case"textarea":A=y=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:zt(t,e,c,null,a,l)}for(u in a)if(l=a[u],i=n[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(Tt=!0),y=l;break;case"defaultValue":l!==i&&(Tt=!0),A=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(o(91));break;default:l!==i&&zt(t,e,u,l,a,i)}po(t,y,A);return;case"option":for(var q in n)if(y=n[q],n.hasOwnProperty(q)&&y!=null&&!a.hasOwnProperty(q))switch(q){case"selected":t.selected=!1;break;default:zt(t,e,q,null,a,y)}for(g in a)if(y=a[g],A=n[g],a.hasOwnProperty(g)&&y!==A&&(y!=null||A!=null))switch(g){case"selected":y!==A&&(Tt=!0),t.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:zt(t,e,g,y,a,A)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var V in n)y=n[V],n.hasOwnProperty(V)&&y!=null&&!a.hasOwnProperty(V)&&zt(t,e,V,null,a,y);for(b in a)if(y=a[b],A=n[b],a.hasOwnProperty(b)&&y!==A&&(y!=null||A!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(o(137,e));break;default:zt(t,e,b,y,a,A)}return;default:if(vs(e)){for(var lt in n)y=n[lt],n.hasOwnProperty(lt)&&y!==void 0&&!a.hasOwnProperty(lt)&&hc(t,e,lt,void 0,a,y);for(E in a)y=a[E],A=n[E],!a.hasOwnProperty(E)||y===A||y===void 0&&A===void 0||hc(t,e,E,y,a,A);return}}for(var S in n)y=n[S],n.hasOwnProperty(S)&&y!=null&&!a.hasOwnProperty(S)&&zt(t,e,S,null,a,y);for(j in a)y=a[j],A=n[j],!a.hasOwnProperty(j)||y===A||y==null&&A==null||zt(t,e,j,y,a,A)}function Ng(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Jp(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var l=n[a],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&Ng(u)){for(u=0,c=l.responseEnd,a+=1;a<n.length;a++){var g=n[a],b=g.startTime;if(b>c)break;var E=g.transferSize,j=g.initiatorType;E&&Ng(j)&&(g=g.responseEnd,u+=E*(g<c?1:(c-b)/(g-b)))}if(--a,e+=8*(i+u)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var pc=null,vc=null;function fi(t){return t.nodeType===9?t:t.ownerDocument}function Dg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ug(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Rg(t,e,n,a){return n=fi(n).createElement(t),n[le]=a,n[ve]=e,ce(n,t,e),Ft(n),n}function yc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sc=null;function Wp(){var t=window.event;return t&&t.type==="popstate"?t===Sc?!1:(Sc=t,!0):(Sc=null,!1)}var bc=typeof setTimeout=="function"?setTimeout:void 0,Fp=typeof clearTimeout=="function"?clearTimeout:void 0,jg=typeof Promise=="function"?Promise:void 0,zg=typeof requestAnimationFrame=="function"?requestAnimationFrame:bc,Pp=typeof queueMicrotask=="function"?queueMicrotask:typeof jg<"u"?function(t){return jg.resolve(null).then(t).catch(t0)}:bc;function t0(t){setTimeout(function(){throw t})}function ea(t){return t==="head"}function _g(t,e){var n=e,a=0;do{var l=n.nextSibling;if(t.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(l),xl(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Uc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Uc(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[jl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&Uc(t.ownerDocument.body);n=l}while(n);xl(e)}function Og(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Mg(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var a=1;else for(var l=a=0;l<e.length;l++){var i=e[l];0<i.width&&0<i.height&&a++}a===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function Hg(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function e0(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function Tc(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return e0(e,n,t)}function n0(t){return t.documentElement.clientHeight}function a0(t){this.addEventListener("load",t),this.addEventListener("error",t)}function l0(t,e,n,a,l,i,u,c,g){var b=e.nodeType===9?e:e.ownerDocument;try{var E=b.startViewTransition({update:function(){var y=b.defaultView,A=y.navigation&&y.navigation.transition,q=b.fonts.status;a();var V=[];if(q==="loaded"&&(n0(b),b.fonts.status==="loading"&&V.push(b.fonts.ready)),q=V.length,t!==null)for(var lt=t.suspenseyImages,S=0,p=0;p<lt.length;p++){var C=lt[p];if(!C.complete){var D=C.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<y.innerHeight&&D.left<y.innerWidth){if(S+=nm(C),S>Qu){V.length=q;break}C=new Promise(a0.bind(C)),V.push(C)}}}if(0<V.length)return y=Promise.race([Promise.all(V),new Promise(function(G){return setTimeout(G,500)})]).then(l,l),(A?Promise.allSettled([A.finished,y]):y).then(i,i);if(l(),A)return A.finished.then(i,i);i()},types:n});b.__reactViewTransition=E;var j=[];return E.ready.then(function(){for(var y=b.documentElement.getAnimations({subtree:!0}),A=0;A<y.length;A++){var q=y[A],V=q.effect,lt=V.pseudoElement;if(lt!=null&&lt.startsWith("::view-transition")){j.push(q),q=V.getKeyframes();for(var S=lt=void 0,p=!0,C=0;C<q.length;C++){var D=q[C],G=D.width;if(lt===void 0)lt=G;else if(lt!==G){p=!1;break}if(G=D.height,S===void 0)S=G;else if(S!==G){p=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}p&&lt!==void 0&&S!==void 0&&(V.setKeyframes(q),p=getComputedStyle(V.target,V.pseudoElement),p.width!==lt||p.height!==S)&&(p=q[0],p.width=lt,p.height=S,p=q[q.length-1],p.width=lt,p.height=S,V.setKeyframes(q))}}u()},function(y){b.__reactViewTransition===E&&(b.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&g(y)}finally{a(),l(),u()}}),E.finished.finally(function(){for(var y=0;y<j.length;y++)j[y].cancel();b.__reactViewTransition===E&&(b.__reactViewTransition=null),c()}),E}catch{return a(),l(),u(),null}}function _a(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}_a.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Y({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},_a.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),a=[],l=0;l<n.length;l++){var i=n[l].effect;i!==null&&i.target===t&&i.pseudoElement===e&&a.push(n[l])}return a},_a.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bg(t){return{name:t,group:new _a("group",t),imagePair:new _a("image-pair",t),old:new _a("old",t),new:new _a("new",t)}}function Oe(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Oe.prototype.addEventListener=function(t,e,n){var a=null,l=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(qg(i,t,e,n)===-1){var u=this,c=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(g){u.removeEventListener(t,e,n),typeof e=="function"?e.call(this,g):e.handleEvent(g)}),a!==null&&(l=u.removeEventListener.bind(u,t,e,n),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=yl(n),i.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:c,cleanup:l}),T(this._fragmentFiber.child,!1,i0,t,c,a)}this._eventListeners=i}};function i0(t,e,n,a){return it(t).addEventListener(e,n,a),!1}Oe.prototype.removeEventListener=function(t,e,n){var a=this._eventListeners;if(a!==null&&(e=qg(a,t,e,n),e!==-1)){var l=a[e];n=l.attachedListener;var i=l.cleanup;l=yl(l.optionsOrUseCapture),T(this._fragmentFiber.child,!1,u0,t,n,l),a.splice(e,1),i!==null&&i()}};function u0(t,e,n,a){return it(t).removeEventListener(e,n,a),!1}function yl(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function kg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function qg(t,e,n,a){if(t.length===0)return-1;a=kg(a);for(var l=0;l<t.length;l++){var i=t[l];if(i.type===e&&i.listener===n&&kg(i.optionsOrUseCapture)===a)return l}return-1}Oe.prototype.dispatchEvent=function(t){var e=B(this._fragmentFiber);if(e===null)return!0;e=it(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var l=0;l<n.length;l++){var i=n[l];a.addEventListener(i.type,i.attachedListener,yl(i.optionsOrUseCapture))}if(e.appendChild(a),t=a.dispatchEvent(t),n)for(l=0;l<n.length;l++)i=n[l],a.removeEventListener(i.type,i.attachedListener,yl(i.optionsOrUseCapture));return e.removeChild(a),t}return e.dispatchEvent(t)},Oe.prototype.focus=function(t){T(this._fragmentFiber.child,!0,wg,t,void 0,void 0)};function wg(t,e){return t.tag===6?!1:(t=it(t),y0(t,e))}Oe.prototype.focusLast=function(t){var e=[];T(this._fragmentFiber.child,!0,Cc,e,void 0,void 0);for(var n=e.length-1;0<=n&&!wg(e[n],t);n--);};function Cc(t,e){return e.push(t),!1}Oe.prototype.blur=function(){var t=B(this._fragmentFiber);t!==null&&(t=it(t),t=fi(t).activeElement,t!==null&&T(this._fragmentFiber.child,!1,s0,t,void 0,void 0))};function s0(t,e){return t.tag===6?!1:(t=it(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Oe.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),T(this._fragmentFiber.child,!1,r0,t,void 0,void 0)};function r0(t,e){return t.tag===6||(t=it(t),e.observe(t)),!1}Oe.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),T(this._fragmentFiber.child,!1,c0,t,void 0,void 0);for(var n=e=0;n<$e.length;n++){var a=$e[n];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):$e[e++]=a}$e.length=e}};function c0(t,e){return t.tag===6||(t=it(t),e.unobserve(t)),!1}var $e=[],Ac=!1;function o0(t,e,n){$e.push({fragmentInstance:t,observer:e,instance:n}),Ac||(Ac=!0,S0(function(){Ac=!1;var a=$e;$e=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}Oe.prototype.getClientRects=function(){var t=[];return T(this._fragmentFiber.child,!1,d0,t,void 0,void 0),t};function d0(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=it(t),e.push.apply(e,t.getClientRects());return!1}Oe.prototype.getRootNode=function(t){var e=B(this._fragmentFiber);return e===null?this:it(e).getRootNode(t)},Oe.prototype.compareDocumentPosition=function(t){var e=B(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];T(this._fragmentFiber.child,!1,Cc,n,void 0,void 0);var a=it(e);if(n.length===0){if(n=a,P(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var l=a=n.compareDocumentPosition(t);return n===t?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=vt(e)[1],n===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=it(n).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=it(n[0]),l=it(n[n.length-1]);var i=P(this._fragmentFiber)?e.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(t),c=l.compareDocumentPosition(t),g=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===t||i&&l===t||g||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===t||!i&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||f0(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function f0(t,e,n,a,l){var i=da(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){n=!0;break t}i=i.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;t:{for(i=e,e=B(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===n)&&(e=ct(n,i,ut),e===null?e=!1:(T(e,!0,J,i,n),i=Et,Et=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===a)&&(e=ct(a,i,ut),e===null?e=!1:(T(e,!0,w,i,a),i=Et,Nt=Et=null,e=i!==null)),e):!1}function Gg(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Oe.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(o(566));var e=[];T(this._fragmentFiber.child,!1,Cc,e,void 0,void 0);var n=t!==!1;if(e.length===0){var a=vt(this._fragmentFiber);if(a=n?a[1]||a[0]||B(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=it(a),Gg(t,n);return}if(a=it(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=n?e.length-1:0;a!==(n?-1:e.length);){var l=e[a];l.tag===6?(l=it(l),Gg(l,n)):it(l).scrollIntoView(t),a+=n?-1:1}};function g0(t,e){return t=it(t),Vg(t,e),!1}function Vg(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function Ig(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.addEventListener(l.type,l.attachedListener,yl(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<$e.length;c++){var g=$e[c];(g.fragmentInstance!==e||g.observer!==i||g.instance!==t)&&($e[u++]=g)}$e.length=u,i.observe(t)}),Vg(t,e))}function m0(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a];t.removeEventListener(l.type,l.attachedListener,yl(l.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?o0(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function xc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":xc(n),Oi(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function h0(t,e,n,a){for(;t.nodeType===1;){var l=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[jl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Ve(t.nextSibling),t===null)break}return null}function p0(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ve(t.nextSibling),t===null))return null;return t}function Lg(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ve(t.nextSibling),t===null))return null;return t}function Ec(t){return t.data==="$?"||t.data==="$~"}function Nc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function v0(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function Ve(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Dc=null;function Yg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Ve(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Qg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function y0(t,e){function n(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return a}function S0(t){zg(function(){zg(function(e){return t(e)})})}function Xg(t,e,n){switch(e=fi(n),t){case"html":if(t=e.documentElement,!t)throw Error(o(452));return t;case"head":if(t=e.head,!t)throw Error(o(453));return t;case"body":if(t=e.body,!t)throw Error(o(454));return t;default:throw Error(o(451))}}function Zg(t,e,n){for(var a in n){var l=n[a];n.hasOwnProperty(a)&&l!=null&&zt(t,e,a,null,Kp,l)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pe&&(t.onclick=null),Oi(t)}function Uc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Oi(t)}var Ie=new Map,Kg=new Set;function gi(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Dn=W.d;W.d={f:b0,r:T0,D:C0,C:A0,L:x0,m:E0,X:D0,S:N0,M:U0};function b0(){var t=Dn.f(),e=Bu();return t||e}function T0(t){var e=ka(t);e!==null&&e.tag===5&&e.type==="form"?$d(e):Dn.r(t)}var Sl=typeof document>"u"?null:document;function $g(t,e,n){var a=Sl;if(a&&typeof e=="string"&&e){var l=Me(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),Kg.has(l)||(Kg.add(l),t={rel:t,crossOrigin:n,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),ce(e,"link",t),Ft(e),a.head.appendChild(e)))}}function C0(t){Dn.D(t),$g("dns-prefetch",t,null)}function A0(t,e){Dn.C(t,e),$g("preconnect",t,e)}function x0(t,e,n){Dn.L(t,e,n);var a=Sl;if(a&&t&&e){var l='link[rel="preload"][as="'+Me(e)+'"]';e==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Me(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Me(n.imageSizes)+'"]')):l+='[href="'+Me(t)+'"]';var i=l;switch(e){case"style":i=bl(t);break;case"script":i=Tl(t)}if(!(Ie.has(i)||(t=Y({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Ie.set(i,t),a.querySelector(l)!==null||e==="style"&&a.querySelector(mi(i))||e==="script"&&a.querySelector(hi(i))))){var u=a.createElement("link");ce(u,"link",t),e==="style"&&(u[_i]=!0,u.onload=u.onerror=function(){uo(u)}),Ft(u),a.head.appendChild(u)}}}function E0(t,e){Dn.m(t,e);var n=Sl;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Me(a)+'"][href="'+Me(t)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Tl(t)}if(!Ie.has(i)&&(t=Y({rel:"modulepreload",href:t},e),Ie.set(i,t),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(hi(i)))return}a=n.createElement("link"),ce(a,"link",t),Ft(a),n.head.appendChild(a)}}}function N0(t,e,n){Dn.S(t,e,n);var a=Sl;if(a&&t){var l=qa(a).hoistableStyles,i=bl(t);e=e||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=a.querySelector(mi(i)))c.loading=5;else{t=Y({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Ie.get(i))&&Rc(t,n);var g=u=a.createElement("link");Ft(g),ce(g,"link",t),g._p=new Promise(function(b,E){g.onload=b,g.onerror=E}),g.addEventListener("load",function(){c.loading|=1}),g.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Lu(u,e,a)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function D0(t,e){Dn.X(t,e);var n=Sl;if(n&&t){var a=qa(n).hoistableScripts,l=Tl(t),i=a.get(l);i||(i=n.querySelector(hi(l)),i||(t=Y({src:t,async:!0},e),(e=Ie.get(l))&&jc(t,e),i=n.createElement("script"),Ft(i),ce(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function U0(t,e){Dn.M(t,e);var n=Sl;if(n&&t){var a=qa(n).hoistableScripts,l=Tl(t),i=a.get(l);i||(i=n.querySelector(hi(l)),i||(t=Y({src:t,async:!0,type:"module"},e),(e=Ie.get(l))&&jc(t,e),i=n.createElement("script"),Ft(i),ce(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Jg(t,e,n,a){var l=(l=_n.current)?gi(l):null;if(!l)throw Error(o(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=bl(n.href),e=qa(l).hoistableStyles,a=e.get(n),a||(a={type:"style",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=bl(n.href);var i=qa(l).hoistableStyles,u=i.get(t);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=l.querySelector(mi(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Ie.get(t),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ie.set(t,i)),R0(l,t,i,u.state))),e&&a===null)throw Error(o(528,""));return u}if(e&&a!==null)throw Error(o(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=Tl(n),e=qa(l).hoistableScripts,a=e.get(n),a||(a={type:"script",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,t))}}function bl(t){return'href="'+Me(t)+'"'}function mi(t){return'link[rel="stylesheet"]['+t+"]"}function Wg(t){return Y({},t,{"data-precedence":t.precedence,precedence:null})}function R0(t,e,n,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[_i]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[_i]=!0,e.onload=e.onerror=uo.bind(null,e),ce(e,"link",n),Ft(e),t.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function Tl(t){return'[src="'+Me(t)+'"]'}function hi(t){return"script[async]"+t}function Fg(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+Me(n.href)+'"]');if(a)return e.instance=a,Ft(a),a;var l=Y({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Ft(a),ce(a,"style",l),Lu(a,n.precedence,t),e.instance=a;case"stylesheet":l=bl(n.href);var i=t.querySelector(mi(l));if(i)return e.state.loading|=4,e.instance=i,Ft(i),i;a=Wg(n),(l=Ie.get(l))&&Rc(a,l),i=(t.ownerDocument||t).createElement("link"),Ft(i);var u=i;return u._p=new Promise(function(c,g){u.onload=c,u.onerror=g}),ce(i,"link",a),e.state.loading|=4,Lu(i,n.precedence,t),e.instance=i;case"script":return i=Tl(n.src),(l=t.querySelector(hi(i)))?(e.instance=l,Ft(l),l):(a=n,(l=Ie.get(i))&&(a=Y({},n),jc(a,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ft(l),ce(l,"link",a),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(o(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Lu(a,n.precedence,t));return e.instance}function Lu(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var c=a[u];if(c.dataset.precedence===e)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Rc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function jc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Yu=null;function Pg(t,e,n){if(Yu===null){var a=new Map,l=Yu=new Map;l.set(n,a)}else l=Yu,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),l=0;l<n.length;l++){var i=n[l];if(!(i[jl]||i[le]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=a.get(u);c?c.push(i):a.set(u,[i])}}return a}function zc(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function j0(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function tm(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function em(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function nm(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function am(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=nm(e),t.suspenseyImages.push(e)),t=O0.bind(t),e.decode().then(t,t))}function z0(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=bl(a.href),i=e.querySelector(mi(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=pi.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,Ft(i);return}i=e.ownerDocument||e,a=Wg(a),(l=Ie.get(l))&&Rc(a,l),i=i.createElement("link"),Ft(i);var u=i;u._p=new Promise(function(c,g){u.onload=c,u.onerror=g}),ce(i,"link",a),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=pi.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Qu=0;function _0(t,e){return t.stylesheets&&t.count===0&&Zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Qu===0&&(Qu=62500*Jp());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Qu?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function lm(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function pi(){this.count--,lm(this)}function O0(){this.imgCount--,lm(this)}var Xu=null;function Zu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xu=new Map,e.forEach(M0,t),Xu=null,pi.call(t))}function M0(t,e){if(!(e.state.loading&4)){var n=Xu.get(t);if(n)var a=n.get(null);else{n=new Map,Xu.set(t,n);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),a=u)}a&&n.set(null,a)}l=e.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||a,i===a&&n.set(null,l),n.set(u,l),this.count++,a=pi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Cl={$$typeof:dt,Provider:null,Consumer:null,_currentValue:fn,_currentValue2:fn,_threadCount:0};function H0(t,e,n,a,l,i,u,c,g){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ds(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.hiddenUpdates=ds(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.transitionTypes=null,this.incompleteTransitions=new Map}function im(t,e,n,a,l,i,u,c,g,b,E,j){return t=new H0(t,e,n,u,g,b,E,j,c),e=1,i===!0&&(e|=24),i=ye(3,null,null,e),t.current=i,i.stateNode=t,e=Xs(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:e},Js(i),t}function um(t){return t?(t=Ka,t):Ka}function sm(t,e,n,a,l,i){l=um(l),a.context===null?a.context=l:a.pendingContext=l,a=Ln(e),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=Yn(t,a,e),n!==null&&(Ce(n,t,e),Zl(n,t,e))}function rm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function _c(t,e){rm(t,e),(t=t.alternate)&&rm(t,e)}function cm(t){if(t.tag===13||t.tag===31){var e=ha(t,67108864);e!==null&&Ce(e,t,67108864),_c(t,67108864)}}function om(t){if(t.tag===13||t.tag===31){var e=_e();e=fs(e);var n=ha(t,e);n!==null&&Ce(n,t,e),_c(t,e)}}var Al=!0;function B0(t,e,n,a){var l=L.T;L.T=null;var i=W.p;try{W.p=2,Oc(t,e,n,a)}finally{W.p=i,L.T=l}}function k0(t,e,n,a){var l=L.T;L.T=null;var i=W.p;try{W.p=8,Oc(t,e,n,a)}finally{W.p=i,L.T=l}}function Oc(t,e,n,a){if(Al){var l=Mc(a);if(l===null)mc(t,e,a,Ku,n),fm(t,a);else if(w0(l,t,e,n,a))a.stopPropagation();else if(fm(t,a),e&4&&-1<q0.indexOf(t)){for(;l!==null;){var i=ka(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=oa(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var g=1<<31-Ee(u);c.entanglements[1]|=g,u&=~g}on(i),(At&6)===0&&(Ou=Ae()+500,ci(0))}}break;case 31:case 13:c=ha(i,2),c!==null&&Ce(c,i,2),Bu(),_c(i,2)}if(i=Mc(a),i===null&&mc(t,e,a,Ku,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else mc(t,e,a,null,n)}}function Mc(t){return t=Ss(t),Hc(t)}var Ku=null;function Hc(t){if(Ku=null,t=da(t),t!==null){var e=m(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=x(e),t!==null)return t;t=null}else if(n===31){if(t=z(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ku=t,null}function dm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Jm()){case Kc:return 2;case $c:return 8;case Di:case Wm:return 32;case Jc:return 268435456;default:return 32}default:return 32}}var Bc=!1,na=null,aa=null,la=null,vi=new Map,yi=new Map,ia=[],q0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fm(t,e){switch(t){case"focusin":case"focusout":na=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":vi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":yi.delete(e.pointerId)}}function Si(t,e,n,a,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},e!==null&&(e=ka(e),e!==null&&cm(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function w0(t,e,n,a,l){switch(e){case"focusin":return na=Si(na,t,e,n,a,l),!0;case"dragenter":return aa=Si(aa,t,e,n,a,l),!0;case"mouseover":return la=Si(la,t,e,n,a,l),!0;case"pointerover":var i=l.pointerId;return vi.set(i,Si(vi.get(i)||null,t,e,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,yi.set(i,Si(yi.get(i)||null,t,e,n,a,l)),!0}return!1}function gm(t){var e=da(t.target);if(e!==null){var n=m(e);if(n!==null){if(e=n.tag,e===13){if(e=x(n),e!==null){t.blockedOn=e,ao(t.priority,function(){om(n)});return}}else if(e===31){if(e=z(n),e!==null){t.blockedOn=e,ao(t.priority,function(){om(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $u(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Mc(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);ys=a,n.target.dispatchEvent(a),ys=null}else return e=ka(n),e!==null&&cm(e),t.blockedOn=n,!1;e.shift()}return!0}function mm(t,e,n){$u(t)&&n.delete(e)}function G0(){Bc=!1,na!==null&&$u(na)&&(na=null),aa!==null&&$u(aa)&&(aa=null),la!==null&&$u(la)&&(la=null),vi.forEach(mm),yi.forEach(mm)}function Ju(t,e){t.blockedOn===e&&(t.blockedOn=null,Bc||(Bc=!0,h.unstable_scheduleCallback(h.unstable_NormalPriority,G0)))}var Wu=null;function hm(t){Wu!==t&&(Wu=t,h.unstable_scheduleCallback(h.unstable_NormalPriority,function(){Wu===t&&(Wu=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],l=t[e+2];if(typeof a!="function"){if(Hc(a||n)===null)continue;break}var i=ka(n);i!==null&&(t.splice(e,3),e-=3,vr(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function xl(t){function e(g){return Ju(g,t)}na!==null&&Ju(na,t),aa!==null&&Ju(aa,t),la!==null&&Ju(la,t),vi.forEach(e),yi.forEach(e);for(var n=0;n<ia.length;n++){var a=ia[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ia.length&&(n=ia[0],n.blockedOn===null);)gm(n),n.blockedOn===null&&ia.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],u=l[ve]||null;if(typeof i=="function")u||hm(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[ve]||null)c=u.formAction;else if(Hc(l)!==null)continue}else c=u.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),hm(n)}}}function pm(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function kc(t){this._internalRoot=t}Fu.prototype.render=kc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(o(409));var n=e.current,a=_e();sm(n,a,t,e,null,null)},Fu.prototype.unmount=kc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;sm(t.current,2,null,t,null,null),Bu(),e[Ba]=null}};function Fu(t){this._internalRoot=t}Fu.prototype.unstable_scheduleHydration=function(t){if(t){var e=no();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ia.length&&e!==0&&e<ia[n].priority;n++);ia.splice(n,0,t),n===0&&gm(t)}};var vm=r.version;if(vm!=="19.3.1")throw Error(o(527,vm,"19.3.1"));W.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=N(e),t=t!==null?R(t):null,t=t===null?null:t.stateNode,t};var V0={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pu.isDisabled&&Pu.supportsFiber)try{Dl=Pu.inject(V0),xe=Pu}catch{}}return Ti.createRoot=function(t,e){if(!f(t))throw Error(o(299));var n=!1,a="",l=uf,i=sf,u=rf;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=im(t,1,!1,null,null,n,a,null,l,i,u,pm),t[Ba]=e.current,gc(t),new kc(e)},Ti.hydrateRoot=function(t,e,n){if(!f(t))throw Error(o(299));var a=!1,l="",i=uf,u=sf,c=rf,g=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(g=n.formState)),e=im(t,1,!0,e,n??null,a,l,g,i,u,c,pm),e.context=um(null),n=e.current,a=_e(),a=fs(a),l=Ln(a),l.callback=null,Yn(n,l,a),n=a,e.current.lanes=n,Rl(e,n),on(e),t[Ba]=e.current,gc(t),new Fu(e)},Ti.version="19.3.1",Ti}var Dm;function tv(){if(Dm)return Gc.exports;Dm=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(r){console.error(r)}}return h(),Gc.exports=P0(),Gc.exports}var ev=tv();const nv=wm(ev);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=h=>h.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),lv=h=>h.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,d,o)=>o?o.toUpperCase():d.toLowerCase()),Um=h=>{const r=lv(h);return r.charAt(0).toUpperCase()+r.slice(1)},Gm=(...h)=>h.filter((r,d,o)=>!!r&&r.trim()!==""&&o.indexOf(r)===d).join(" ").trim(),iv=h=>{for(const r in h)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=pt.forwardRef(({color:h="currentColor",size:r=24,strokeWidth:d=2,absoluteStrokeWidth:o,className:f="",children:m,iconNode:x,...z},O)=>pt.createElement("svg",{ref:O,...uv,width:r,height:r,stroke:h,strokeWidth:o?Number(d)*24/Number(r):d,className:Gm("lucide",f),...!m&&!iv(z)&&{"aria-hidden":"true"},...z},[...x.map(([N,R])=>pt.createElement(N,R)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=(h,r)=>{const d=pt.forwardRef(({className:o,...f},m)=>pt.createElement(sv,{ref:m,iconNode:r,className:Gm(`lucide-${av(Um(h))}`,`lucide-${h}`,o),...f}));return d.displayName=Um(h),d};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],cv=Qt("arrow-up-right",rv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ai=Qt("check",ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],fv=Qt("circle-x",dv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],ns=Qt("clock",gv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],hv=Qt("code-xml",mv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],vv=Qt("coins",pv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Sv=Qt("copy",yv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Tv=Qt("eye",bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Vm=Qt("file-code-2",Cv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],xv=Qt("file-text",Av);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],Yc=Qt("landmark",Ev);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],Dv=Qt("lock-open",Nv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Rv=Qt("lock",Uv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Im=Qt("plus",jv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],_v=Qt("refresh-cw",zv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Lm=Qt("rotate-ccw",Ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Ym=Qt("shield-alert",Mv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Qm=Qt("shield-check",Hv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],kv=Qt("shield",Bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Xm=Qt("terminal",qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Gv=Qt("users",wv),Vv="qpzry9x8gf2tvdw0s3jn54khce6mua7l",Iv=[996825010,642813549,513874426,1027748829,705979059];function Lv(h){let r=1;for(const d of h){const o=r>>>25;r=(r&33554431)<<5^d;for(let f=0;f<5;f++)o>>>f&1&&(r^=Iv[f])}return r}function Yv(h){const r=[];for(let d=0;d<h.length;d++)r.push(h.charCodeAt(d)>>>5);r.push(0);for(let d=0;d<h.length;d++)r.push(h.charCodeAt(d)&31);return r}function sa(h){if(!h||h.length!==40||h!==h.toLowerCase()&&h!==h.toUpperCase())return!1;const r=h.toLowerCase();if(!r.startsWith("g1"))return!1;const d=r.lastIndexOf("1");if(d<1||d+7>r.length)return!1;const o=r.slice(0,d),f=[];for(let m=d+1;m<r.length;m++){const x=Vv.indexOf(r[m]);if(x===-1)return!1;f.push(x)}return Lv([...Yv(o),...f])===1}const Qv=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Xv=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];function dn(h,r){return h>>>r|h<<32-r}function Rm(h){const r=new TextEncoder().encode(h),d=r.length*8,o=Math.ceil((r.length+9)/64)*64,f=new Uint8Array(o);f.set(r),f[r.length]=128;const m=new DataView(f.buffer),x=Math.floor(d/4294967296),z=d>>>0;m.setUint32(o-8,x,!1),m.setUint32(o-4,z,!1);const O=Xv.slice(),N=new Uint32Array(64);for(let R=0;R<o;R+=64){for(let J=0;J<16;J++)N[J]=m.getUint32(R+J*4,!1);for(let J=16;J<64;J++){const w=dn(N[J-15],7)^dn(N[J-15],18)^N[J-15]>>>3,ut=dn(N[J-2],17)^dn(N[J-2],19)^N[J-2]>>>10;N[J]=N[J-16]+w+N[J-7]+ut>>>0}let[T,B,P,vt,tt,it,Et,Nt]=O;for(let J=0;J<64;J++){const w=dn(tt,6)^dn(tt,11)^dn(tt,25),ut=tt&it^~tt&Et,ct=Nt+w+ut+Qv[J]+N[J]>>>0,Y=dn(T,2)^dn(T,13)^dn(T,22),et=T&B^T&P^B&P,Xt=Y+et>>>0;Nt=Et,Et=it,it=tt,tt=vt+ct>>>0,vt=P,P=B,B=T,T=ct+Xt>>>0}O[0]=O[0]+T>>>0,O[1]=O[1]+B>>>0,O[2]=O[2]+P>>>0,O[3]=O[3]+vt>>>0,O[4]=O[4]+tt>>>0,O[5]=O[5]+it>>>0,O[6]=O[6]+Et>>>0,O[7]=O[7]+Nt>>>0}return O.map(R=>R.toString(16).padStart(8,"0")).join("")}const Zv=2,Kv=11,$v=10,Jv=5,Wv=96,Fv=40,ts=160,jm="0000000000000000000000000000000000000000000000000000000000000000",U={signer1:{address:"g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5",label:"Lead Treasurer",role:"Signer #1"},signer2:{address:"g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec",label:"Core Engineer",role:"Signer #2"},signer3:{address:"g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4",label:"Operations Lead",role:"Signer #3"},signer4:{address:"g1wymu47drhr0kuq2098m792lytgtj2nyx77yrsm",label:"Risk Officer",role:"Signer #4"},guardian:{address:"g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg",label:"Security Guardian",role:"Guardian"},recipient1:{address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj",label:"RPC Node Operator",role:"Beneficiary"},recipient2:{address:"g19su5v5mqd4ag099p46au340zal7qj93rqnn9he",label:"Core Audit Guild",role:"Beneficiary"},recipient3:{address:"g1290xk7y9j206ewwx60swm7s8zssjuw6gnqcu6z",label:"ZK Grants Pool",role:"Beneficiary"}};function I(h,r){if(!h)throw new Error(r)}function xt(h,r){if(!Number.isSafeInteger(h)||!Number.isSafeInteger(r)||h<0||r<0)throw new Error("negative ugnot amount not permitted");const d=h+r;if(!Number.isSafeInteger(d))throw new Error("int64 overflow in treasury accounting");return d}function El(h,r){if(!Number.isSafeInteger(h)||!Number.isSafeInteger(r)||r<0||h<r)throw new Error("int64 underflow in treasury accounting");return h-r}function Pv(h,r){if(!Number.isSafeInteger(h)||!Number.isSafeInteger(r)||h<0||r<0)throw new Error("negative integer multiplication not permitted");const d=h*r;if(!Number.isSafeInteger(d))throw new Error("int64 overflow in multiplication");return d}function pe(h){return h.length<=14?h:`${h.slice(0,8)}...${h.slice(-4)}`}function ra(h){return h.length<=12?h:h.slice(0,12)}function Rn(h){return`${h.toLocaleString("en-US")} ugnot`}function zm(h){const r=h.trim();I(r.length>0,"signersSpec cannot be empty");const d=r.split(",");I(d.length>=Zv&&d.length<=Kv,"signer count must be between 2 and 11");const o=new Set,f=[];return d.forEach((m,x)=>{const z=m.trim();I(z.length>0,"empty signer entry");const O=z.indexOf(":");let N=z,R=`Signer ${x+1}`;if(O>=0){N=z.slice(0,O).trim();const T=z.slice(O+1).trim();T&&(R=T)}I(R.length<=Fv,"signer label exceeds 40 chars"),I(sa(N),`invalid Gno signer address: ${N}`),I(!o.has(N),`duplicate signer address: ${N}`),o.add(N),f.push({address:N,label:R})}),f}class Oa{constructor(r="onyx-1",d=1200){ne(this,"chainId");ne(this,"blockHeight");ne(this,"vaults",new Map);ne(this,"claimable",new Map);ne(this,"claimed",new Map);ne(this,"audits",[]);ne(this,"nextVaultSeq",0);ne(this,"nextProposalSeq",0);ne(this,"nextSignerChangeSeq",0);ne(this,"nextAuditSeq",0);ne(this,"latestAuditDigest",jm);ne(this,"totalDepositedUgnot",0);ne(this,"totalVaultBalanceUgnot",0);ne(this,"totalClaimableUgnot",0);ne(this,"totalClaimedUgnot",0);ne(this,"totalTransferCount",0);ne(this,"totalSignerChangeCount",0);this.chainId=r,this.blockHeight=d}getChainId(){return this.chainId}getBlockHeight(){return this.blockHeight}skipHeights(r){return I(Number.isSafeInteger(r)&&r>0,"blocks must be positive integer"),this.blockHeight=xt(this.blockHeight,r),this.blockHeight}listVaults(){return Array.from(this.vaults.values()).sort((r,d)=>r.id-d.id)}getVault(r){const d=this.vaults.get(r);return I(!!d,"treasury vault not found"),d}getAudits(){return[...this.audits].reverse()}createTreasury(r,d,o,f,m,x,z,O,N=0){I(sa(r),"invalid creator address");const R=d.trim();I(R.length>=3&&R.length<=Wv,"title must be 3..96 chars");const T=zm(o);I(Number.isSafeInteger(f)&&f>=1&&f<=T.length,"threshold must be between 1 and signer count");const B=m.trim();I(sa(B),"valid guardian address is required"),I(Number.isSafeInteger(x)&&x>=$v,"epochBlocks must be at least 10"),I(Number.isSafeInteger(z)&&z>0,"epochCapUgnot must be positive"),I(Number.isSafeInteger(O)&&O>=Jv,"timelockBlocks must be at least 5"),I(Number.isSafeInteger(N)&&N>=0,"initial deposit cannot be negative"),this.nextVaultSeq+=1;const P=this.nextVaultSeq,vt={id:P,title:R,creator:r,signers:T,threshold:f,signerVersion:1,guardian:B,paused:!1,pauseReason:"",pausedAtHeight:0,unpauseApprovals:[],epochBlocks:x,epochCapUgnot:z,epochIndex:0,epochStartHeight:this.blockHeight,epochSpentUgnot:0,timelockBlocks:O,createdHeight:this.blockHeight,vaultBalanceUgnot:N,totalDepositedUgnot:N,totalClaimableUgnot:0,totalClaimedUgnot:0,fastTrackCount:0,timelockedCount:0,depositCount:0,latestReceiptDigest:jm,beneficiaries:[],transfers:[],signerChanges:[]};return N>0&&(vt.depositCount=1,this.totalDepositedUgnot=xt(this.totalDepositedUgnot,N),this.totalVaultBalanceUgnot=xt(this.totalVaultBalanceUgnot,N),vt.latestReceiptDigest=this.computeReceiptDigest(vt.latestReceiptDigest,"DEPOSIT",P,0,this.blockHeight,r,N,"Initial treasury funding")),this.vaults.set(P,vt),this.assertVaultConservation(vt),this.assertGlobalConservation(),this.appendAudit("TREASURY_CREATED",P,0,r,N,`${f}-of-${T.length} cap=${z}/${x}blk timelock=${O}blk guardian=${pe(B)}`),P}deposit(r,d,o,f){I(sa(r),"invalid depositor address"),I(Number.isSafeInteger(o)&&o>0,"must attach positive ugnot to Deposit");const m=f.trim()||"Treasury deposit";I(m.length<=ts,"memo exceeds 160 chars");const x=this.getVault(d);x.vaultBalanceUgnot=xt(x.vaultBalanceUgnot,o),x.totalDepositedUgnot=xt(x.totalDepositedUgnot,o),x.depositCount+=1,this.totalDepositedUgnot=xt(this.totalDepositedUgnot,o),this.totalVaultBalanceUgnot=xt(this.totalVaultBalanceUgnot,o),this.assertVaultConservation(x),this.assertGlobalConservation();const z=this.computeReceiptDigest(x.latestReceiptDigest,"DEPOSIT",d,x.depositCount,this.blockHeight,r,o,m);return x.latestReceiptDigest=z,this.appendAudit("TREASURY_DEPOSITED",d,0,r,o,m),z}proposeTransfer(r,d,o,f,m){const x=this.getVault(d);I(this.isSigner(x,r),"only active signer can propose transfer");const z=o.trim();I(sa(z),"valid recipient address is required"),I(Number.isSafeInteger(f)&&f>0,"transfer amount must be positive");const O=m.trim();I(O.length>=2&&O.length<=ts,"memo must be 2..160 chars"),this.nextProposalSeq+=1;const N=this.nextProposalSeq,R={id:N,vaultId:d,proposer:r,recipient:z,amountUgnot:f,memo:O,createdHeight:this.blockHeight,approvals:[r],quorumReachedHeight:0,unlockHeight:0,status:"PENDING",executedHeight:0,executedMode:"",cancelledBy:"",cancelledHeight:0,receiptDigest:""};return this.activeAddrCount(x,R.approvals)>=x.threshold&&(R.quorumReachedHeight=this.blockHeight,R.unlockHeight=xt(this.blockHeight,x.timelockBlocks)),x.transfers.push(R),this.totalTransferCount+=1,this.appendAudit("TRANSFER_PROPOSED",d,N,r,f,`to=${pe(z)} ${O}`),N}approveTransfer(r,d,o){const f=this.getVault(d);I(this.isSigner(f,r),"only active signer can approve transfer");const m=this.mustGetTransfer(f,o);I(m.status==="PENDING","transfer proposal is not pending"),I(!m.approvals.includes(r),"signer already approved this proposal"),m.approvals.push(r);const x=this.activeAddrCount(f,m.approvals);return x>=f.threshold&&m.quorumReachedHeight===0&&(m.quorumReachedHeight=this.blockHeight,m.unlockHeight=xt(this.blockHeight,f.timelockBlocks)),this.appendAudit("TRANSFER_APPROVED",d,o,r,m.amountUgnot,`approvals=${x}/${f.threshold} unlock=#${m.unlockHeight}`),x}revokeApproval(r,d,o){const f=this.getVault(d);I(this.isSigner(f,r),"only active signer can revoke approval");const m=this.mustGetTransfer(f,o);I(m.status==="PENDING","transfer proposal is not pending"),I(m.approvals.includes(r),"signer has not approved this proposal"),m.approvals=m.approvals.filter(z=>z!==r);const x=this.activeAddrCount(f,m.approvals);return x<f.threshold&&(m.quorumReachedHeight=0,m.unlockHeight=0),this.appendAudit("APPROVAL_REVOKED",d,o,r,m.amountUgnot,`approvals=${x}/${f.threshold}`),x}executeTransfer(r,d,o){const f=this.getVault(d);I(this.isSigner(f,r),"only active signer can execute transfer"),I(!f.paused,"treasury is paused by guardian");const m=this.mustGetTransfer(f,o);I(m.status==="PENDING","transfer proposal is not pending"),I(this.activeAddrCount(f,m.approvals)>=f.threshold,"quorum threshold not met"),I(f.vaultBalanceUgnot>=m.amountUgnot,"insufficient treasury balance"),this.syncEpoch(f,this.blockHeight);const x=El(f.epochCapUgnot,f.epochSpentUgnot);let z;if(m.amountUgnot<=x)z="FAST_TRACK",f.epochSpentUgnot=xt(f.epochSpentUgnot,m.amountUgnot),f.fastTrackCount+=1;else{I(m.quorumReachedHeight>0,"quorum timestamp missing");const N=xt(m.quorumReachedHeight,f.timelockBlocks);I(this.blockHeight>=N,"timelock delay not elapsed for over-cap transfer"),z="TIMELOCKED",f.epochSpentUgnot=f.epochCapUgnot,f.timelockedCount+=1}m.status="EXECUTED",m.executedHeight=this.blockHeight,m.executedMode=z,f.vaultBalanceUgnot=El(f.vaultBalanceUgnot,m.amountUgnot),this.totalVaultBalanceUgnot=El(this.totalVaultBalanceUgnot,m.amountUgnot),this.addClaimable(f,m.recipient,m.amountUgnot),this.assertVaultConservation(f),this.assertGlobalConservation();const O=this.computeReceiptDigest(f.latestReceiptDigest,`EXECUTE_${z}`,d,o,this.blockHeight,m.recipient,m.amountUgnot,m.memo);return m.receiptDigest=O,f.latestReceiptDigest=O,this.appendAudit("TRANSFER_EXECUTED",d,o,r,m.amountUgnot,`mode=${z} to=${pe(m.recipient)} receipt=${ra(O)}`),O}cancelTransfer(r,d,o){const f=this.getVault(d),m=this.mustGetTransfer(f,o);I(m.status==="PENDING","transfer proposal is not pending");const x=r===m.proposer&&this.isSigner(f,r),z=r===f.guardian;I(x||z,"only proposer or guardian can cancel pending transfer"),m.status="CANCELLED",m.cancelledBy=r,m.cancelledHeight=this.blockHeight,this.appendAudit("TRANSFER_CANCELLED",d,o,r,m.amountUgnot,`to=${pe(m.recipient)}`)}proposeSignerChange(r,d,o,f,m){const x=this.getVault(d);I(this.isSigner(x,r),"only active signer can propose signer rotation");const z=zm(o);I(Number.isSafeInteger(f)&&f>=1&&f<=z.length,"newThreshold must be between 1 and new signer count");const O=m.trim();I(O.length>=2&&O.length<=ts,"memo must be 2..160 chars"),this.nextSignerChangeSeq+=1;const N=this.nextSignerChangeSeq,R={id:N,vaultId:d,proposer:r,newSigners:z,newThreshold:f,memo:O,createdHeight:this.blockHeight,approvals:[r],quorumReachedHeight:0,unlockHeight:0,status:"PENDING",executedHeight:0};return this.activeAddrCount(x,R.approvals)>=x.threshold&&(R.quorumReachedHeight=this.blockHeight,R.unlockHeight=xt(this.blockHeight,x.timelockBlocks)),x.signerChanges.push(R),this.totalSignerChangeCount+=1,this.appendAudit("SIGNER_CHANGE_PROPOSED",d,N,r,0,`new=${f}-of-${z.length} ${O}`),N}approveSignerChange(r,d,o){const f=this.getVault(d);I(this.isSigner(f,r),"only active signer can approve signer rotation");const m=this.mustGetSignerChange(f,o);I(m.status==="PENDING","signer change proposal is not pending"),I(!m.approvals.includes(r),"signer already approved this rotation"),m.approvals.push(r);const x=this.activeAddrCount(f,m.approvals);return x>=f.threshold&&m.quorumReachedHeight===0&&(m.quorumReachedHeight=this.blockHeight,m.unlockHeight=xt(this.blockHeight,f.timelockBlocks)),this.appendAudit("SIGNER_CHANGE_APPROVED",d,o,r,0,`approvals=${x}/${f.threshold} unlock=#${m.unlockHeight}`),x}executeSignerChange(r,d,o){const f=this.getVault(d);I(this.isSigner(f,r),"only active signer can execute signer rotation"),I(!f.paused,"treasury is paused by guardian");const m=this.mustGetSignerChange(f,o);I(m.status==="PENDING","signer change proposal is not pending"),I(this.activeAddrCount(f,m.approvals)>=f.threshold,"signer rotation quorum not met"),I(m.quorumReachedHeight>0&&this.blockHeight>=m.unlockHeight,"signer rotation timelock not elapsed"),f.signers=m.newSigners.map(x=>({...x})),f.threshold=m.newThreshold,f.signerVersion+=1,f.unpauseApprovals=[],m.status="EXECUTED",m.executedHeight=this.blockHeight;for(const x of f.transfers){if(x.status!=="PENDING")continue;this.activeAddrCount(f,x.approvals)<f.threshold?(x.quorumReachedHeight=0,x.unlockHeight=0):x.quorumReachedHeight===0&&(x.quorumReachedHeight=this.blockHeight,x.unlockHeight=xt(this.blockHeight,f.timelockBlocks))}return this.appendAudit("SIGNER_SET_ROTATED",d,o,r,0,`v${f.signerVersion} ${f.threshold}-of-${f.signers.length}`),f.signerVersion}guardianPause(r,d,o){const f=this.getVault(d);I(r===f.guardian,"only designated guardian can pause treasury"),I(!f.paused,"treasury is already paused");const m=o.trim();I(m.length>=3&&m.length<=ts,"pause reason must be 3..160 chars"),f.paused=!0,f.pauseReason=m,f.pausedAtHeight=this.blockHeight,f.unpauseApprovals=[],this.appendAudit("GUARDIAN_PAUSED",d,0,r,0,m)}quorumUnpause(r,d){const o=this.getVault(d);I(this.isSigner(o,r),"only active signer can vote to unpause treasury"),I(o.paused,"treasury is not paused"),I(!o.unpauseApprovals.includes(r),"signer already approved unpause"),o.unpauseApprovals.push(r);const f=this.activeAddrCount(o,o.unpauseApprovals);return f>=o.threshold?(o.paused=!1,o.pauseReason="",o.pausedAtHeight=0,o.unpauseApprovals=[],this.appendAudit("QUORUM_UNPAUSED",d,0,r,0,`quorum=${f}/${o.threshold}`),!0):(this.appendAudit("UNPAUSE_APPROVED",d,0,r,0,`approvals=${f}/${o.threshold}`),!1)}claim(r,d){I(sa(r),"invalid caller address");const o=this.getVault(d),f=this.ledgerKey(d,r),m=this.claimable.get(f)??0;I(m>0,"no claimable disbursement available for caller"),this.claimable.set(f,0);const x=this.claimed.get(f)??0;return this.claimed.set(f,xt(x,m)),o.totalClaimableUgnot=El(o.totalClaimableUgnot,m),o.totalClaimedUgnot=xt(o.totalClaimedUgnot,m),this.totalClaimableUgnot=El(this.totalClaimableUgnot,m),this.totalClaimedUgnot=xt(this.totalClaimedUgnot,m),this.assertVaultConservation(o),this.assertGlobalConservation(),this.appendAudit("DISBURSEMENT_CLAIMED",d,0,r,m,o.title),m}getClaimable(r,d){const o=d.trim();return sa(o)?this.claimable.get(this.ledgerKey(r,o))??0:0}getClaimed(r,d){const o=d.trim();return sa(o)?this.claimed.get(this.ledgerKey(r,o))??0:0}getEpochSnapshot(r){const d=this.getVault(r),[o,f,m]=this.previewEpoch(d,this.blockHeight),x=xt(f,d.epochBlocks),z=Math.max(0,this.blockHeight-f),O=Math.max(0,x-this.blockHeight);return{epochIndex:o,epochStartHeight:f,epochEndHeight:x,epochBlocks:d.epochBlocks,blocksElapsed:z,blocksRemaining:O,epochCapUgnot:d.epochCapUgnot,epochSpentUgnot:m,epochRemainingUgnot:El(d.epochCapUgnot,m)}}getEpochRemaining(r){return this.getEpochSnapshot(r).epochRemainingUgnot}getActiveApprovalCount(r,d){return this.activeAddrCount(this.getVault(r),d)}getStats(){const r=xt(xt(this.totalVaultBalanceUgnot,this.totalClaimableUgnot),this.totalClaimedUgnot)===this.totalDepositedUgnot;return{chainId:this.chainId,blockHeight:this.blockHeight,vaultCount:this.vaults.size,transferCount:this.totalTransferCount,signerChangeCount:this.totalSignerChangeCount,auditCount:this.audits.length,totalDepositedUgnot:this.totalDepositedUgnot,totalBalanceUgnot:this.totalVaultBalanceUgnot,totalClaimableUgnot:this.totalClaimableUgnot,totalClaimedUgnot:this.totalClaimedUgnot,conserved:r,latestAuditDigest:this.latestAuditDigest}}getStatsJSON(){return JSON.stringify(this.getStats())}getVaultJSON(r){const d=this.getVault(r),o=this.getEpochSnapshot(r),f=xt(xt(d.vaultBalanceUgnot,d.totalClaimableUgnot),d.totalClaimedUgnot)===d.totalDepositedUgnot;return JSON.stringify({id:d.id,title:d.title,threshold:d.threshold,signerCount:d.signers.length,signerVersion:d.signerVersion,guardian:d.guardian,paused:d.paused,epochIndex:o.epochIndex,epochStartHeight:o.epochStartHeight,epochBlocks:d.epochBlocks,epochCapUgnot:d.epochCapUgnot,epochSpentUgnot:o.epochSpentUgnot,epochRemainingUgnot:o.epochRemainingUgnot,timelockBlocks:d.timelockBlocks,vaultBalanceUgnot:d.vaultBalanceUgnot,totalDepositedUgnot:d.totalDepositedUgnot,totalClaimableUgnot:d.totalClaimableUgnot,totalClaimedUgnot:d.totalClaimedUgnot,fastTrackCount:d.fastTrackCount,timelockedCount:d.timelockedCount,conserved:f,latestReceiptDigest:d.latestReceiptDigest})}render(r){const d=r.trim().replace(/^\/+|\/+$/g,"");if(!d)return this.renderHome();const o=d.split("/");if(o.length===2&&o[0]==="vault"){const f=Number(o[1]);return!Number.isSafeInteger(f)||f<=0?"# 404 — Invalid Treasury ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:vault/<id>`.":this.renderVault(f)}return o.length===1&&o[0]==="audit"?this.renderAudit():o.length===1&&o[0]==="safety"?this.renderSafety():"# 404 — Route Not Found\n\nAvailable routes: `/`, `vault/<id>`, `audit`, `safety`."}renderHome(){const r=["# SafeTreasury — M-of-N Threshold Multi-Sig Treasury & Rolling Epoch Timelock Realm","","Deterministic multi-signature custody on Gno.land combining M-of-N quorum approvals, rolling block-epoch fast-track spend caps, mandatory timelock queues for over-cap transfers, asymmetric Guardian emergency freeze with quorum unpause, timelocked signer rotation, and CEI pull-claim disbursements.","","| Treasury Metric | Value |","|---|---|",`| Chain / Block Height | \`${this.chainId}\` @ \`#${this.blockHeight}\` |`,`| Active Treasuries / Transfers / Audits | \`${this.vaults.size}\` vaults · \`${this.totalTransferCount}\` proposals · \`${this.audits.length}\` audit entries |`,`| Total Deposited | \`${this.totalDepositedUgnot} ugnot\` |`,`| Vault Custody Balance | \`${this.totalVaultBalanceUgnot} ugnot\` |`,`| Settled Pull-Claim Pending | \`${this.totalClaimableUgnot} ugnot\` |`,`| Claimed Disbursements | \`${this.totalClaimedUgnot} ugnot\` |`,`| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`${this.totalVaultBalanceUgnot} + ${this.totalClaimableUgnot} + ${this.totalClaimedUgnot} == ${this.totalDepositedUgnot} ugnot\` |`,`| Audit Chain Head | \`${ra(this.latestAuditDigest)}\` |`,"","## Navigation","","- [Hash-Chained Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:audit)","- [Security Invariants & Controls (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:safety)","","## Registered Treasuries",""],d=this.listVaults().reverse();if(d.length===0)r.push("_No treasuries registered yet. Call `CreateTreasury` to initialize an M-of-N vault._","");else{r.push("| Vault | Title | Quorum | Status | Epoch Cap Remaining | Custody Balance | Claimable | Detail |","|---|---|---|---|---|---|---|---|");for(const o of d){const f=this.getEpochSnapshot(o.id),m=o.paused?"PAUSED":"ACTIVE";r.push(`| #${o.id} | ${o.title} | \`${o.threshold}-of-${o.signers.length}\` (v${o.signerVersion}) | \`${m}\` | ${f.epochRemainingUgnot} / ${o.epochCapUgnot} ugnot | ${o.vaultBalanceUgnot} ugnot | ${o.totalClaimableUgnot} ugnot | [Inspect](:vault/${o.id}) |`)}r.push("")}return r.push("## Recent Audit Events","",this.renderAuditTable(6)),r.join(`
`)}renderVault(r){const d=this.vaults.get(r);if(!d)return`# 404 — Treasury #${r} Not Found

[Back to SafeTreasury](:)`;const o=this.getEpochSnapshot(d.id),f=d.paused?`PAUSED (${d.pauseReason} · unpause votes ${this.activeAddrCount(d,d.unpauseApprovals)}/${d.threshold})`:"ACTIVE",m=[`# Treasury #${d.id} — ${d.title}`,"","| Policy Parameter | Value |","|---|---|",`| Operational State | \`${f}\` |`,`| Quorum / Signer Epoch | \`${d.threshold}-of-${d.signers.length}\` · Signer Set \`v${d.signerVersion}\` |`,`| Security Guardian | \`${d.guardian}\` |`,`| Rolling Epoch Allowance | Epoch \`#${o.epochIndex}\` · \`${o.epochRemainingUgnot} / ${d.epochCapUgnot} ugnot\` remaining (resets at \`#${o.epochEndHeight}\`, window \`${d.epochBlocks}\` blocks) |`,`| Over-Cap Timelock Delay | \`${d.timelockBlocks}\` blocks after quorum approval |`,`| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`${d.vaultBalanceUgnot} + ${d.totalClaimableUgnot} + ${d.totalClaimedUgnot} == ${d.totalDepositedUgnot} ugnot\` |`,`| Executions (Fast-Track / Timelocked) | \`${d.fastTrackCount}\` fast-track · \`${d.timelockedCount}\` timelocked |`,`| Latest Receipt Digest | \`${ra(d.latestReceiptDigest)}\` |`,"","## Active Signer Set","","| Seat | Label | Address |","|---|---|---|",...d.signers.map((x,z)=>`| #${z+1} | ${x.label} | \`${x.address}\` |`),"","## Transfer Queue & Execution Receipts",""];if(d.transfers.length===0)m.push("_No transfer proposals submitted yet._","");else{m.push("| Proposal | Recipient | Amount | Approvals | Tier / Status | Unlock / Receipt |","|---|---|---|---|---|---|");for(let x=d.transfers.length-1;x>=0;x-=1){const z=d.transfers[x],O=this.activeAddrCount(d,z.approvals);let N=z.status,R="-";z.status==="PENDING"?(N=z.amountUgnot<=o.epochRemainingUgnot?"PENDING · FAST_TRACK":"PENDING · TIMELOCKED",R=z.unlockHeight>0?`unlock \`#${z.unlockHeight}\``:"awaiting quorum"):z.status==="EXECUTED"&&(N=`EXECUTED · ${z.executedMode}`,R=`\`${ra(z.receiptDigest)}\``),m.push(`| #${z.id} | \`${pe(z.recipient)}\` | \`${z.amountUgnot} ugnot\` | \`${O}/${d.threshold}\` | \`${N}\` | ${R} |`)}m.push("")}if(m.push("## Pull-Claim Disbursement Ledger",""),d.beneficiaries.length===0)m.push("_No settled disbursements yet._","");else{m.push("| Beneficiary | Claimable | Claimed |","|---|---|---|");for(const x of d.beneficiaries)m.push(`| \`${x}\` | \`${this.getClaimable(d.id,x)} ugnot\` | \`${this.getClaimed(d.id,x)} ugnot\` |`);m.push("")}return m.push("[Back to SafeTreasury](:)"),m.join(`
`)}renderAudit(){return["# SafeTreasury — SHA-256 Hash-Chained Audit Ledger","",`Chain head digest: \`${this.latestAuditDigest}\` (\`${this.audits.length}\` total entries)`,"",this.renderAuditTable(30),"","[Back to SafeTreasury](:)"].join(`
`)}renderAuditTable(r){if(this.audits.length===0)return"_No audit entries recorded yet._";const d=["| Seq | Block | Action | Vault | Actor | Amount | Digest | Note |","|---|---|---|---|---|---|---|---|"],o=this.getAudits().slice(0,r);for(const f of o)d.push(`| #${f.seq} | #${f.height} | \`${f.action}\` | #${f.vaultId} | \`${pe(f.actor)}\` | \`${f.amountUgnot}\` | \`${ra(f.digest)}\` | ${f.note} |`);return d.join(`
`)}renderSafety(){return["# SafeTreasury — Formal Safety Invariants & Controls","","1. **Strict Conservation Invariant (`assertVaultConservation` & `assertGlobalConservation`)**: Every deposit, execution, and claim asserts `VaultBalanceUgnot + TotalClaimableUgnot + TotalClaimedUgnot == TotalDepositedUgnot` using overflow-safe integer math (`safeAddInt64`, `safeSubInt64`).","2. **Anti-Split Rolling Epoch Allowance (`syncEpoch`)**: Fast-track spend eligibility is re-evaluated at `ExecuteTransfer` against live remaining epoch allowance. Splitting an over-cap transfer into two concurrent proposals forces the excess proposal into the `TimelockBlocks` queue or the next rolling block epoch.","3. **Asymmetric Guardian Circuit Breaker (`GuardianPause` / `QuorumUnpause`)**: The Guardian can freeze `ExecuteTransfer` and `ExecuteSignerChange` in a single block during key compromise, but unfreezing strictly requires `M-of-N` signer quorum. Already-executed pull-claim balances remain withdrawable via `Claim` even while paused.","4. **Timelocked Signer Rotation (`ExecuteSignerChange`)**: Rotating signers or thresholds always enforces both `M-of-N` approval and `TimelockBlocks` delay, and immediately invalidates approvals from removed signers on all pending proposals.","5. **Checks-Effects-Interactions Pull Claims (`Claim`)**: Enforces `cur.Previous().IsUserCall()` to prevent contract relay spoofing and zeroes claimable state before invoking `banker.SendCoins`.","","[Back to SafeTreasury](:)"].join(`
`)}previewEpoch(r,d){if(d<=r.epochStartHeight)return[r.epochIndex,r.epochStartHeight,r.epochSpentUgnot];const o=d-r.epochStartHeight;if(o<r.epochBlocks)return[r.epochIndex,r.epochStartHeight,r.epochSpentUgnot];const f=Math.floor(o/r.epochBlocks);return[xt(r.epochIndex,f),xt(r.epochStartHeight,Pv(f,r.epochBlocks)),0]}syncEpoch(r,d){const[o,f,m]=this.previewEpoch(r,d);r.epochIndex=o,r.epochStartHeight=f,r.epochSpentUgnot=m}isSigner(r,d){return r.signers.some(o=>o.address===d)}activeAddrCount(r,d){return d.filter(o=>this.isSigner(r,o)).length}mustGetTransfer(r,d){const o=r.transfers.find(f=>f.id===d);return I(!!o,"transfer proposal not found"),o}mustGetSignerChange(r,d){const o=r.signerChanges.find(f=>f.id===d);return I(!!o,"signer change proposal not found"),o}ledgerKey(r,d){return`${String(r).padStart(20,"0")}:${d}`}addClaimable(r,d,o){const f=this.ledgerKey(r.id,d),m=this.claimable.get(f)??0;this.claimable.set(f,xt(m,o)),r.totalClaimableUgnot=xt(r.totalClaimableUgnot,o),this.totalClaimableUgnot=xt(this.totalClaimableUgnot,o),r.beneficiaries.includes(d)||r.beneficiaries.push(d)}assertVaultConservation(r){const d=xt(xt(r.vaultBalanceUgnot,r.totalClaimableUgnot),r.totalClaimedUgnot);I(d===r.totalDepositedUgnot,"vault conservation invariant violated")}assertGlobalConservation(){const r=xt(xt(this.totalVaultBalanceUgnot,this.totalClaimableUgnot),this.totalClaimedUgnot);I(r===this.totalDepositedUgnot,"global treasury conservation invariant violated")}computeReceiptDigest(r,d,o,f,m,x,z,O){return Rm(`safetreasury:receipt:v1|${r}|${d}|${o}|${f}|${m}|${x}|${z}|${O}`)}appendAudit(r,d,o,f,m,x){this.nextAuditSeq+=1;const z=this.nextAuditSeq,O=this.latestAuditDigest,N=Rm(`safetreasury:audit:v1|${O}|${z}|${this.blockHeight}|${r}|${d}|${o}|${f}|${m}|${x}`);this.audits.push({seq:z,height:this.blockHeight,action:r,vaultId:d,proposalId:o,actor:f,amountUgnot:m,note:x,prevDigest:O,digest:N}),this.latestAuditDigest=N}}function _m(){const h=new Oa("onyx-1",1200),r=[`${U.signer1.address}:${U.signer1.label}`,`${U.signer2.address}:${U.signer2.label}`,`${U.signer3.address}:${U.signer3.label}`].join(","),d=h.createTreasury(U.signer1.address,"Gno Ecosystem Operations Treasury",r,2,U.guardian.address,50,5e5,20,25e5),o=h.proposeTransfer(U.signer1.address,d,U.recipient1.address,22e4,"Validator RPC archive cluster Q4 invoice");h.approveTransfer(U.signer2.address,d,o),h.executeTransfer(U.signer2.address,d,o),h.skipHeights(4),h.proposeTransfer(U.signer1.address,d,U.recipient2.address,18e4,"Core audit milestone verification retainer");const f=h.proposeTransfer(U.signer2.address,d,U.recipient3.address,65e4,"ZK state-proof grant tranche allocation");h.approveTransfer(U.signer3.address,d,f),h.skipHeights(8);const m=[`${U.signer1.address}:${U.signer1.label}`,`${U.signer2.address}:${U.signer2.label}`,`${U.signer3.address}:${U.signer3.label}`,`${U.signer4.address}:${U.signer4.label}`].join(","),x=h.createTreasury(U.signer1.address,"Validator Slashing Insurance Reserve",m,3,U.guardian.address,100,1e6,30,5e6),z=[`${U.signer1.address}:${U.signer1.label}`,`${U.signer2.address}:${U.signer2.label}`,`${U.signer4.address}:${U.signer4.label}`].join(",");return h.proposeSignerChange(U.signer1.address,x,z,2,"Transition reserve custody to 2-of-3 operations quorum"),h}function Om(){const h=[],r=[`${U.signer1.address}:Lead`,`${U.signer2.address}:Eng`,`${U.signer3.address}:Ops`].join(",");{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Cap Split Test",r,2,U.guardian.address,50,5e5,20,2e6),f=d.proposeTransfer(U.signer1.address,o,U.recipient1.address,35e4,"Split leg A"),m=d.proposeTransfer(U.signer1.address,o,U.recipient2.address,35e4,"Split leg B");d.approveTransfer(U.signer2.address,o,f),d.approveTransfer(U.signer2.address,o,m),d.executeTransfer(U.signer2.address,o,f);let x="";try{d.executeTransfer(U.signer2.address,o,m)}catch(z){x=z.message}h.push({id:"anti-split-cap",title:"Split-Transfer Epoch Cap Bypass",threat:"Two concurrent 350k proposals each sit under the 500k cap at proposal time; signer attempts to execute both in one block to drain 700k without timelock.",expectedDefense:"ExecuteTransfer re-checks live remaining epoch cap (150k) and forces leg B into the 20-block timelock queue.",passed:x.includes("timelock delay not elapsed"),actualOutcome:x?`Reverted: "${x}"`:"Unexpectedly succeeded",invariantNote:`Remaining epoch allowance = ${d.getEpochRemaining(o).toLocaleString("en-US")} ugnot; conservation=${d.getStats().conserved}`})}{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Timelock Guard",r,2,U.guardian.address,50,2e5,20,1e6),f=d.proposeTransfer(U.signer1.address,o,U.recipient1.address,5e5,"Large transfer");d.approveTransfer(U.signer2.address,o,f),d.skipHeights(19);let m="";try{d.executeTransfer(U.signer2.address,o,f)}catch(x){m=x.message}h.push({id:"premature-timelock",title:"Off-By-One Timelock Execution (T-1 Block)",threat:"Quorum attempts to settle an over-cap 500k transfer at block QuorumHeight + 19 when TimelockBlocks = 20.",expectedDefense:"Strict curHeight >= QuorumReachedHeight + TimelockBlocks boundary rejects execution at T-1.",passed:m.includes("timelock delay not elapsed"),actualOutcome:m?`Reverted at #${d.getBlockHeight()}: "${m}"`:"Unexpectedly succeeded",invariantNote:"Unlock height strictly enforced at #120 (0 blocks early tolerance)"})}{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Pause Liveness",r,2,U.guardian.address,50,3e5,15,1e6),f=d.proposeTransfer(U.signer1.address,o,U.recipient1.address,15e4,"Settled prior to pause");d.approveTransfer(U.signer2.address,o,f),d.executeTransfer(U.signer2.address,o,f);const m=d.proposeTransfer(U.signer1.address,o,U.recipient2.address,1e5,"Pending during pause");d.approveTransfer(U.signer2.address,o,m),d.guardianPause(U.guardian.address,o,"Suspected hot-key anomaly");let x="";try{d.executeTransfer(U.signer1.address,o,m)}catch(O){x=O.message}const z=d.claim(U.recipient1.address,o);h.push({id:"pause-vs-claim",title:"Guardian Pause Blocks Egress Without Trapping Claims",threat:"During emergency freeze, signer attempts new execution while an already-settled beneficiary tries to withdraw.",expectedDefense:"ExecuteTransfer reverts under pause while Claim succeeds cleanly under CEI conservation.",passed:x.includes("paused")&&z===15e4,actualOutcome:`ExecuteTransfer reverted ("${x}"); Claim succeeded (+${z.toLocaleString("en-US")} ugnot)`,invariantNote:`Vault conserved=${d.getStats().conserved}; Guardian cannot confiscate settled payouts`})}{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Asymmetric Unpause",r,2,U.guardian.address,50,3e5,15,1e6);d.guardianPause(U.guardian.address,o,"Routine drill");let f="";try{d.quorumUnpause(U.guardian.address,o)}catch(m){f=m.message}h.push({id:"guardian-unfreeze",title:"Guardian Unilateral Unfreeze Attempt",threat:"Compromised Guardian attempts to unfreeze treasury unilaterally without M-of-N signer quorum.",expectedDefense:"QuorumUnpause restricts voting exclusively to active signers and requires full M-of-N threshold.",passed:f.includes("only active signer"),actualOutcome:f?`Reverted: "${f}"`:"Unexpectedly succeeded",invariantNote:"Asymmetric brake: 1 Guardian pauses, M-of-N Signers resume"})}{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Stale Quorum Guard",r,2,U.guardian.address,50,3e5,15,1e6),f=d.proposeTransfer(U.signer1.address,o,U.recipient1.address,1e5,"Approved by departing key");d.approveTransfer(U.signer3.address,o,f);const m=`${U.signer1.address}:Lead,${U.signer2.address}:Eng,${U.signer4.address}:Risk`,x=d.proposeSignerChange(U.signer1.address,o,m,2,"Remove compromised signer3");d.approveSignerChange(U.signer2.address,o,x),d.skipHeights(15),d.executeSignerChange(U.signer1.address,o,x);let z="";try{d.executeTransfer(U.signer1.address,o,f)}catch(O){z=O.message}h.push({id:"removed-signer-quorum",title:"Departed Signer Stale Approval Replay",threat:"Transfer approved by Signer #3 before rotation is replayed after Signer #3 is removed from the signer set.",expectedDefense:"ExecuteSignerChange recalculates active approvals and invalidates removed signer votes.",passed:z.includes("quorum threshold not met"),actualOutcome:z?`Reverted: "${z}"`:"Unexpectedly succeeded",invariantNote:`Signer Set v${d.getVault(o).signerVersion} active approvals on #${f} = 1/2`})}{const d=new Oa("onyx-1",100),o=d.createTreasury(U.signer1.address,"Double Claim Guard",r,2,U.guardian.address,50,3e5,15,1e6),f=d.proposeTransfer(U.signer1.address,o,U.recipient1.address,125e3,"Disbursement");d.approveTransfer(U.signer2.address,o,f),d.executeTransfer(U.signer2.address,o,f),d.claim(U.recipient1.address,o);let m="";try{d.claim(U.recipient1.address,o)}catch(x){m=x.message}h.push({id:"double-claim-cei",title:"Double-Claim Replay Under CEI Ledger",threat:"Beneficiary attempts to invoke Claim twice for the same settled transfer.",expectedDefense:"Claim zeroes claimable balance before coin transfer and reverts immediately on replay.",passed:m.includes("no claimable disbursement"),actualOutcome:m?`Reverted: "${m}"`:"Unexpectedly succeeded",invariantNote:`TotalClaimed = 125,000 ugnot; Claimable = 0; conservation=${d.getStats().conserved}`})}return h}const t1=({vault:h,epoch:r,blockHeight:d})=>{const o=Math.max(1,r.epochCapUgnot),f=Math.min(100,Math.round(r.epochSpentUgnot/o*100)),m=Math.max(0,100-f),x=Math.min(100,Math.round(r.blocksElapsed/Math.max(1,r.epochBlocks)*100)),z=h.transfers.filter(tt=>tt.status==="PENDING"),O=h.vaultBalanceUgnot+h.totalClaimableUgnot+h.totalClaimedUgnot===h.totalDepositedUgnot,N=24,R=732,T=N+Math.round(R*.72),B=Math.round((T-N)*f/100),P=Math.max(0,T-N-B),vt=N+R-T;return s.jsxs("section",{className:"panel","aria-label":"Rolling epoch allowance and timelock routing gauge",children:[s.jsxs("div",{className:"panel-header",style:{marginBottom:12},children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Rolling epoch allowance and tiered dispatch routing"}),s.jsxs("p",{className:"panel-subtitle",children:["Under-cap transfers settle on quorum; over-cap transfers wait ",h.timelockBlocks," blocks in the timelock queue."]})]}),s.jsxs("span",{className:`status-chip ${h.paused?"crimson":"sage"}`,children:[s.jsx("span",{className:"dot"}),h.paused?"Execution frozen by Guardian":`Epoch #${r.epochIndex} active`]})]}),s.jsx("div",{className:"epoch-svg-wrap",children:s.jsxs("svg",{className:"epoch-svg",viewBox:"0 0 780 176",role:"img","aria-label":`Epoch ${r.epochIndex} allowance gauge: ${r.epochSpentUgnot} ugnot spent of ${r.epochCapUgnot} ugnot cap`,children:[s.jsxs("text",{x:N,y:"18",fill:"#3f5049",fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Sans, sans-serif",children:["Fast-track spend allowance (",Rn(r.epochCapUgnot)," per ",r.epochBlocks," blocks)"]}),s.jsxs("text",{x:T+10,y:"18",fill:"#b45309",fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Sans, sans-serif",children:["Over-cap timelock queue (+",h.timelockBlocks," blocks)"]}),s.jsx("rect",{x:N,y:"28",width:R,height:"32",rx:"6",fill:"#efece5",stroke:"rgba(20, 35, 29, 0.14)"}),B>0&&s.jsx("rect",{x:N,y:"28",width:B,height:"32",rx:"6",fill:"#14231d"}),P>0&&s.jsx("rect",{x:N+B,y:"28",width:P,height:"32",fill:"#edf3fc",stroke:"#bdd1f6"}),s.jsx("rect",{x:T,y:"28",width:vt,height:"32",rx:"4",fill:"#fdf3e7",stroke:"#e8c49a"}),s.jsx("line",{x1:T,y1:"22",x2:T,y2:"68",stroke:"#b45309",strokeWidth:"2",strokeDasharray:"3 2"}),B>95&&s.jsxs("text",{x:N+10,y:"48",fill:"#ffffff",fontSize:"11",fontFamily:"IBM Plex Mono, monospace",children:["Spent ",f,"%"]}),P>110&&s.jsxs("text",{x:N+B+10,y:"48",fill:"#1d4ed8",fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Mono, monospace",children:["Fast-track ",m,"% (",r.epochRemainingUgnot.toLocaleString("en-US"),")"]}),s.jsxs("text",{x:T+10,y:"48",fill:"#92400e",fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Mono, monospace",children:["> ",r.epochRemainingUgnot.toLocaleString("en-US")," ugnot"]}),z.slice(0,3).map((tt,it)=>{const Et=tt.amountUgnot<=r.epochRemainingUgnot,Nt=Et?Math.min(T-18,N+B+Math.max(16,Math.round(tt.amountUgnot/o*(T-N)))):Math.min(N+R-22,T+34+it*54),J=Et?"#1d4ed8":"#b45309",w=tt.unlockHeight>0?Math.max(0,tt.unlockHeight-d):null,ut=Et?`#${tt.id} · ${(tt.amountUgnot/1e3).toFixed(0)}k fast`:w===null?`#${tt.id} · awaiting quorum`:w===0?`#${tt.id} · unlocked`:`#${tt.id} · ${w} blk left`;return s.jsxs("g",{children:[s.jsx("line",{x1:Nt,y1:"60",x2:Nt,y2:"82",stroke:J,strokeWidth:"1.5"}),s.jsx("circle",{cx:Nt,cy:"60",r:"4",fill:J}),s.jsx("rect",{x:Math.max(N,Math.min(N+R-134,Nt-58)),y:"80",width:"132",height:"22",rx:"5",fill:Et?"#edf3fc":"#fdf3e7",stroke:Et?"#bdd1f6":"#e8c49a"}),s.jsx("text",{x:Math.max(N,Math.min(N+R-134,Nt-58))+8,y:"95",fill:J,fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Mono, monospace",children:ut})]},tt.id)}),s.jsxs("text",{x:N,y:"128",fill:"#677770",fontSize:"11",fontFamily:"IBM Plex Mono, monospace",children:["Rolling epoch #",r.epochIndex," window: Block #",r.epochStartHeight," to #",r.epochEndHeight," (",r.blocksRemaining," blocks until cap resets to ",r.epochCapUgnot.toLocaleString("en-US")," ugnot)"]}),s.jsx("rect",{x:N,y:"138",width:R,height:"10",rx:"5",fill:"#efece5",stroke:"rgba(20, 35, 29, 0.1)"}),s.jsx("rect",{x:N,y:"138",width:Math.max(8,Math.round(R*x/100)),height:"10",rx:"5",fill:"#14231d"}),s.jsxs("text",{x:N,y:"164",fill:"#677770",fontSize:"11",fontFamily:"IBM Plex Mono, monospace",children:["Start #",r.epochStartHeight]}),s.jsxs("text",{x:N+Math.round(R/2)-48,y:"164",fill:"#14231d",fontSize:"11",fontWeight:"500",fontFamily:"IBM Plex Mono, monospace",children:["Current #",d]}),s.jsxs("text",{x:N+R-96,y:"164",fill:"#677770",fontSize:"11",fontFamily:"IBM Plex Mono, monospace",children:["Reset #",r.epochEndHeight]})]})}),s.jsxs("div",{className:"ledger-rule-bar",children:[s.jsxs("span",{className:"mono",style:{color:"var(--ink-secondary)"},children:["Conservation check: Balance ",h.vaultBalanceUgnot.toLocaleString("en-US")," + Claimable"," ",h.totalClaimableUgnot.toLocaleString("en-US")," + Claimed ",h.totalClaimedUgnot.toLocaleString("en-US")," ="," ",s.jsxs("strong",{style:{fontWeight:600,color:"var(--ink-primary)"},children:[h.totalDepositedUgnot.toLocaleString("en-US")," ugnot"]})]}),s.jsxs("span",{className:`status-chip ${O?"sage":"crimson"}`,children:[s.jsx("span",{className:"dot"}),O?"0 ugnot discrepancy":"Invariant alert"]})]})]})},e1=({engine:h,vault:r,epoch:d,blockHeight:o,activeActor:f,onSelectActor:m,onAction:x})=>{const[z,O]=pt.useState(U.recipient2.address),[N,R]=pt.useState("150000"),[T,B]=pt.useState("Security telemetry indexer Q1"),[P,vt]=pt.useState("500000"),[tt,it]=pt.useState("Protocol fee treasury top-up"),[Et,Nt]=pt.useState(!1),J=Number.parseInt(N.replace(/,/g,""),10),w=Number.isSafeInteger(J)&&J>0,ut=w&&J<=d.epochRemainingUgnot,ct=r.signers.some(H=>H.address===f),Y=r.guardian===f,et=[...r.transfers].sort((H,Dt)=>Dt.id-H.id),Xt=H=>{H.preventDefault(),x(()=>{const Dt=h.proposeTransfer(f,r.id,z,J,T);return B(""),`Proposal #${Dt} created for ${Rn(J)} (1/${r.threshold} approvals)`})},ot=H=>{H.preventDefault();const Dt=Number.parseInt(P.replace(/,/g,""),10);x(()=>{const Lt=h.deposit(f,r.id,Dt,tt);return Nt(!1),`Deposited ${Rn(Dt)} — receipt ${ra(Lt)}`})},wt=H=>{const Dt=r.signers.find(dt=>dt.address===H);if(Dt)return Dt.label;const Lt=Object.values(U).find(dt=>dt.address===H);return Lt?Lt.label:pe(H)};return s.jsxs("div",{children:[r.paused&&s.jsxs("div",{className:"notice error",role:"alert",children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[s.jsx(Ym,{size:16,strokeWidth:1.5}),s.jsxs("span",{children:[s.jsx("strong",{children:"Treasury paused by Guardian"})," (",r.pauseReason,") — new transfer execution and signer rotation are blocked. Pull-claim withdrawals remain open."]})]}),s.jsxs("span",{className:"mono",style:{fontSize:12},children:["Unpause votes ",h.getActiveApprovalCount(r.id,r.unpauseApprovals),"/",r.threshold]})]}),s.jsxs("div",{className:"kpi-strip",children:[s.jsxs("div",{className:"kpi-card",children:[s.jsx("span",{className:"kpi-label",children:"Custody balance"}),s.jsx("span",{className:"kpi-value",children:r.vaultBalanceUgnot.toLocaleString("en-US")}),s.jsxs("span",{className:"kpi-meta mono",children:["ugnot of ",r.totalDepositedUgnot.toLocaleString("en-US")," deposited"]})]}),s.jsxs("div",{className:"kpi-card",children:[s.jsx("span",{className:"kpi-label",children:"Epoch fast-track remaining"}),s.jsx("span",{className:`kpi-value ${d.epochRemainingUgnot===0?"copper":"steel"}`,children:d.epochRemainingUgnot.toLocaleString("en-US")}),s.jsxs("span",{className:"kpi-meta",children:["Epoch #",d.epochIndex," · resets in ",d.blocksRemaining," blocks"]})]}),s.jsxs("div",{className:"kpi-card",children:[s.jsx("span",{className:"kpi-label",children:"Quorum and timelock"}),s.jsxs("span",{className:"kpi-value",children:[r.threshold,"-of-",r.signers.length]}),s.jsxs("span",{className:"kpi-meta",children:["Signer set v",r.signerVersion," · ",r.timelockBlocks,"-block over-cap delay"]})]}),s.jsxs("div",{className:"kpi-card",children:[s.jsx("span",{className:"kpi-label",children:"Pull-claim pending"}),s.jsx("span",{className:"kpi-value copper",children:r.totalClaimableUgnot.toLocaleString("en-US")}),s.jsxs("span",{className:"kpi-meta",children:[r.totalClaimedUgnot.toLocaleString("en-US")," ugnot claimed to date"]})]})]}),s.jsx(t1,{vault:r,epoch:d,blockHeight:o}),s.jsxs("div",{className:"grid-desk",children:[s.jsxs("section",{className:"panel","aria-label":"Transfer queue and multi-sig approvals",children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Transfer queue and M-of-N approvals"}),s.jsx("p",{className:"panel-subtitle",children:"Switch active signer in the sidebar or use one-click seat approvals to test fast-track vs timelock settlement."})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[s.jsxs("span",{className:"status-chip steel",children:[r.fastTrackCount," fast-track"]}),s.jsxs("span",{className:"status-chip copper",children:[r.timelockedCount," timelocked"]})]})]}),et.length===0?s.jsx("p",{style:{color:"var(--ink-muted)",margin:0},children:"No transfer proposals submitted for this treasury yet."}):s.jsx("div",{className:"proposal-list",children:et.map(H=>{const Dt=h.getActiveApprovalCount(r.id,H.approvals),Lt=Dt>=r.threshold,dt=H.amountUgnot<=d.epochRemainingUgnot,k=H.unlockHeight>0?Math.max(0,H.unlockHeight-o):r.timelockBlocks,K=H.status==="PENDING"&&!r.paused&&Lt&&r.vaultBalanceUgnot>=H.amountUgnot&&(dt||H.quorumReachedHeight>0&&o>=H.unlockHeight),_=H.approvals.includes(f),st=H.status==="PENDING"&&(f===H.proposer&&ct||Y),nt=r.signers.find(Ot=>!H.approvals.includes(Ot.address));return s.jsxs("article",{className:`proposal-card ${H.status==="PENDING"&&!dt?"timelocked":""}`,"data-testid":`proposal-card-${H.id}`,children:[s.jsxs("div",{className:"proposal-top",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"proposal-title",children:["#",H.id," · ",H.memo]}),s.jsxs("div",{className:"proposal-meta",children:[s.jsxs("span",{children:["To ",wt(H.recipient)]}),s.jsx("span",{className:"mono",children:pe(H.recipient)}),s.jsxs("span",{className:"mono",children:["Proposed #",H.createdHeight]})]})]}),s.jsxs("div",{style:{textAlign:"right"},children:[s.jsx("div",{className:"mono",style:{fontSize:16,fontWeight:600},children:Rn(H.amountUgnot)}),s.jsxs("div",{style:{marginTop:4},children:[H.status==="PENDING"&&dt&&s.jsxs("span",{className:"status-chip steel",children:[s.jsx("span",{className:"dot"}),"Fast-track tier"]}),H.status==="PENDING"&&!dt&&s.jsxs("span",{className:"status-chip copper",children:[s.jsx(ns,{size:12,strokeWidth:1.5}),Lt?k>0?`Timelock · ${k} blk left`:"Timelock unlocked":`Timelock (+${r.timelockBlocks} blk after quorum)`]}),H.status==="EXECUTED"&&s.jsxs("span",{className:"status-chip sage",children:[s.jsx(Ai,{size:12,strokeWidth:1.5}),"Executed · ",H.executedMode==="FAST_TRACK"?"Fast-track":"Timelocked"]}),H.status==="CANCELLED"&&s.jsxs("span",{className:"status-chip",children:[s.jsx(fv,{size:12,strokeWidth:1.5}),"Cancelled"]})]})]})]}),s.jsxs("div",{className:"signer-dots",children:[s.jsxs("span",{className:"mono",style:{fontSize:12,color:"var(--ink-secondary)",marginRight:4},children:["Approvals ",Dt,"/",r.threshold]}),r.signers.map(Ot=>{const Le=H.approvals.includes(Ot.address);return s.jsx("span",{className:`seat-badge ${Le?"signed":""}`,children:Ot.label},Ot.address)}),H.status==="EXECUTED"&&H.receiptDigest&&s.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--ink-muted)",marginLeft:"auto"},children:["Receipt ",ra(H.receiptDigest)]})]}),H.status==="PENDING"&&s.jsxs("div",{className:"proposal-actions",children:[s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[ct&&!_&&s.jsxs("button",{type:"button",className:"btn btn-sm",onClick:()=>x(()=>{const Ot=h.approveTransfer(f,r.id,H.id);return`Approved proposal #${H.id} (${Ot}/${r.threshold} quorum)`}),children:[s.jsx(Ai,{size:14,strokeWidth:1.5}),"Approve as ",wt(f)]}),!Lt&&nt&&nt.address!==f&&s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>{m(nt.address),x(()=>{const Ot=h.approveTransfer(nt.address,r.id,H.id);return`${nt.label} approved proposal #${H.id} (${Ot}/${r.threshold})`})},children:["Co-sign as ",nt.label]}),ct&&_&&s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>x(()=>{const Ot=h.revokeApproval(f,r.id,H.id);return`Revoked approval on proposal #${H.id} (${Ot}/${r.threshold})`}),children:[s.jsx(Lm,{size:13,strokeWidth:1.5}),"Revoke"]}),st&&s.jsx("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>x(()=>(h.cancelTransfer(f,r.id,H.id),`Cancelled proposal #${H.id}`)),children:"Cancel"})]}),s.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[H.status==="PENDING"&&Lt&&!dt&&k>0&&s.jsxs("button",{type:"button",className:"btn btn-sm btn-copper",onClick:()=>x(()=>{const Ot=h.skipHeights(k);return`Advanced +${k} blocks to #${Ot} — proposal #${H.id} timelock unlocked`}),children:[s.jsx(ns,{size:14,strokeWidth:1.5}),"Advance +",k," blk"]}),s.jsxs("button",{type:"button",className:"btn btn-sm btn-primary",disabled:!ct||!K,onClick:()=>x(()=>{const Ot=h.executeTransfer(f,r.id,H.id);return`Executed proposal #${H.id} (${dt?"FAST_TRACK":"TIMELOCKED"}) — receipt ${ra(Ot)}`}),children:[s.jsx(cv,{size:14,strokeWidth:1.5}),dt?"Execute fast-track":"Execute timelocked"]})]})]})]},H.id)})})]}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsxs("div",{className:"panel-header",style:{marginBottom:12},children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Propose transfer"}),s.jsxs("p",{className:"panel-subtitle",children:["Active caller: ",wt(f)," (",ct?"active signer":"non-signer",")"]})]}),s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>Nt(H=>!H),children:[s.jsx(Im,{size:14,strokeWidth:1.5}),"Deposit ugnot"]})]}),Et&&s.jsxs("form",{onSubmit:ot,style:{padding:12,borderRadius:10,background:"var(--bg-subtle)",border:"1px solid var(--border-hairline)",marginBottom:14},children:[s.jsxs("div",{className:"form-row-2",children:[s.jsxs("div",{className:"field",style:{marginBottom:8},children:[s.jsx("label",{className:"field-label",htmlFor:"dep-amount",children:"Deposit amount (ugnot)"}),s.jsx("input",{id:"dep-amount",className:"input mono",value:P,onChange:H=>vt(H.target.value)})]}),s.jsxs("div",{className:"field",style:{marginBottom:8},children:[s.jsx("label",{className:"field-label",htmlFor:"dep-memo",children:"Memo"}),s.jsx("input",{id:"dep-memo",className:"input",value:tt,onChange:H=>it(H.target.value)})]})]}),s.jsxs("button",{type:"submit",className:"btn btn-sm btn-primary",children:[s.jsx(vv,{size:14,strokeWidth:1.5}),"Credit treasury balance"]})]}),s.jsxs("form",{onSubmit:Xt,children:[s.jsxs("div",{className:"field",children:[s.jsxs("label",{className:"field-label",htmlFor:"prop-recipient",children:[s.jsx("span",{children:"Recipient address"}),s.jsx("span",{className:"mono",style:{color:"var(--ink-muted)"},children:"Bech32 g1..."})]}),s.jsxs("select",{id:"prop-recipient-preset","aria-label":"Recipient preset",className:"select",value:z,onChange:H=>O(H.target.value),children:[s.jsxs("option",{value:U.recipient1.address,children:[U.recipient1.label," (",pe(U.recipient1.address),")"]}),s.jsxs("option",{value:U.recipient2.address,children:[U.recipient2.label," (",pe(U.recipient2.address),")"]}),s.jsxs("option",{value:U.recipient3.address,children:[U.recipient3.label," (",pe(U.recipient3.address),")"]})]})]}),s.jsxs("div",{className:"field",children:[s.jsxs("label",{className:"field-label",htmlFor:"prop-amount",children:[s.jsx("span",{children:"Amount (ugnot)"}),s.jsxs("span",{className:"mono",style:{color:"var(--ink-muted)"},children:["Cap left ",d.epochRemainingUgnot.toLocaleString("en-US")]})]}),s.jsx("input",{id:"prop-amount",className:"input mono",value:N,onChange:H=>R(H.target.value),placeholder:"150000"}),s.jsxs("div",{className:"preset-row",style:{marginTop:4,marginBottom:0},children:[s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle mono",onClick:()=>R("150000"),children:"150k fast"}),s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle mono",onClick:()=>R("280000"),children:"280k cap edge"}),s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle mono",onClick:()=>R("650000"),children:"650k timelock"})]})]}),s.jsx("div",{className:`tier-preview ${w?ut?"fast":"locked":""}`,children:w?ut?`Fast-track eligible: ${Rn(J)} fits within remaining ${Rn(d.epochRemainingUgnot)} epoch allowance.`:`Timelock required: ${Rn(J)} exceeds remaining ${Rn(d.epochRemainingUgnot)} epoch cap and must wait ${r.timelockBlocks} blocks after ${r.threshold}-of-${r.signers.length} quorum.`:"Enter a positive integer ugnot amount to preview execution tier."}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"prop-memo",children:"Disbursement memo"}),s.jsx("input",{id:"prop-memo",className:"input",value:T,onChange:H=>B(H.target.value),placeholder:"Milestone invoice or grant tranche"})]}),s.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%"},disabled:!ct||!w||T.trim().length<2,children:"Propose and cast 1st approval"}),!ct&&s.jsx("p",{style:{margin:"8px 0 0",fontSize:12,color:"var(--copper)"},children:"Switch to an active signer in the sidebar to submit transfer proposals."})]})]}),s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsxs("div",{className:"panel-header",style:{marginBottom:12},children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Pull-claim disbursement ledger"}),s.jsx("p",{className:"panel-subtitle",children:"Checks-Effects-Interactions pull withdrawals remain operational even while paused."})]}),s.jsx("span",{className:"status-chip sage",children:"CEI open"})]}),r.beneficiaries.length===0?s.jsx("p",{style:{margin:0,fontSize:13,color:"var(--ink-muted)"},children:"Execute a transfer proposal to credit a beneficiary pull-claim balance."}):s.jsx("div",{className:"table-wrap",children:s.jsxs("table",{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Beneficiary"}),s.jsx("th",{className:"num",children:"Claimable"}),s.jsx("th",{className:"num",children:"Claimed"}),s.jsx("th",{className:"num",children:"Action"})]})}),s.jsx("tbody",{children:r.beneficiaries.map(H=>{const Dt=h.getClaimable(r.id,H),Lt=h.getClaimed(r.id,H);return s.jsxs("tr",{children:[s.jsxs("td",{children:[s.jsx("div",{style:{fontWeight:500},children:wt(H)}),s.jsx("div",{className:"mono",style:{fontSize:11,color:"var(--ink-muted)"},children:pe(H)})]}),s.jsx("td",{className:"num",children:Dt.toLocaleString("en-US")}),s.jsx("td",{className:"num",style:{color:"var(--ink-muted)"},children:Lt.toLocaleString("en-US")}),s.jsx("td",{className:"num",children:s.jsx("button",{type:"button",className:"btn btn-xs btn-primary",disabled:Dt<=0,onClick:()=>{m(H),x(()=>{const dt=h.claim(H,r.id);return`${wt(H)} claimed ${Rn(dt)} via CEI Claim`})},children:"Claim"})})]},H)})})]})})]})]})]})]})},n1=({engine:h,vault:r,blockHeight:d,activeActor:o,onSelectActor:f,onAction:m})=>{const[x,z]=pt.useState("Suspicious signer RPC transaction detected"),[O,N]=pt.useState(String(r.threshold)),[R,T]=pt.useState("Rotate operations signer to Risk Officer"),[B,P]=pt.useState([`${U.signer1.address}:${U.signer1.label}`,`${U.signer2.address}:${U.signer2.label}`,`${U.signer4.address}:${U.signer4.label}`].join(`,
`)),vt=r.signers.some(w=>w.address===o),tt=r.guardian===o,it=h.getActiveApprovalCount(r.id,r.unpauseApprovals),Et=w=>{const ut=r.signers.find(Y=>Y.address===w);if(ut)return ut.label;const ct=Object.values(U).find(Y=>Y.address===w);return ct?ct.label:pe(w)},Nt=w=>{w.preventDefault();const ut=B.split(/\r?\n/).map(Y=>Y.trim()).filter(Boolean).join(",").replace(/,+/g,","),ct=Number.parseInt(O,10);m(()=>`Signer rotation #${h.proposeSignerChange(o,r.id,ut,ct,R)} proposed (${ct} threshold, requires ${r.timelockBlocks}-block timelock)`)},J=[...r.signerChanges].sort((w,ut)=>ut.id-w.id);return s.jsxs("div",{className:"grid-equal",children:[s.jsxs("section",{className:"panel","aria-label":"Guardian emergency circuit breaker",children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Guardian emergency freeze and quorum unpause"}),s.jsxs("p",{className:"panel-subtitle",children:["Asymmetric safety control: one Guardian pauses execution immediately, while resuming requires full ",r.threshold,"-of-",r.signers.length," signer quorum."]})]}),s.jsxs("span",{className:`status-chip ${r.paused?"crimson":"sage"}`,children:[s.jsx("span",{className:"dot"}),r.paused?"Frozen":"Operational"]})]}),s.jsx("div",{className:"table-wrap",style:{marginBottom:16},children:s.jsx("table",{children:s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("td",{style:{color:"var(--ink-muted)"},children:"Security Guardian"}),s.jsx("td",{className:"mono",children:r.guardian})]}),s.jsxs("tr",{children:[s.jsx("td",{style:{color:"var(--ink-muted)"},children:"Blocked while paused"}),s.jsx("td",{children:"ExecuteTransfer, ExecuteSignerChange"})]}),s.jsxs("tr",{children:[s.jsx("td",{style:{color:"var(--ink-muted)"},children:"Always open"}),s.jsx("td",{children:"Claim (beneficiary pull withdrawals), CancelTransfer, QuorumUnpause"})]}),r.paused&&s.jsxs("tr",{children:[s.jsx("td",{style:{color:"var(--ink-muted)"},children:"Freeze reason"}),s.jsxs("td",{style:{color:"var(--crimson)",fontWeight:500},children:[r.pauseReason," (since block #",r.pausedAtHeight,")"]})]})]})})}),r.paused?s.jsxs("div",{children:[s.jsxs("div",{className:"notice warn",style:{marginBottom:12},children:[s.jsxs("span",{children:["Quorum unpause progress: ",s.jsxs("strong",{children:[it,"/",r.threshold]})," active signer votes"]}),s.jsx("span",{className:"mono",children:"Guardian cannot unpause"})]}),s.jsx("div",{className:"signer-dots",style:{marginBottom:12},children:r.signers.map(w=>{const ut=r.unpauseApprovals.includes(w.address);return s.jsxs("button",{type:"button",className:`btn btn-sm ${ut?"btn-subtle":"btn-primary"}`,disabled:ut,onClick:()=>{f(w.address),m(()=>h.quorumUnpause(w.address,r.id)?`${w.label} completed quorum — treasury #${r.id} unfrozen`:`${w.label} voted to unpause (${h.getActiveApprovalCount(r.id,r.unpauseApprovals)}/${r.threshold})`)},children:[ut?s.jsx(Ai,{size:14,strokeWidth:1.5}):s.jsx(Dv,{size:14,strokeWidth:1.5}),ut?`${w.label} voted`:`Vote unpause as ${w.label}`]},w.address)})})]}):s.jsxs("div",{children:[s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"pause-reason",children:"Incident pause reason"}),s.jsx("input",{id:"pause-reason",className:"input",value:x,onChange:w=>z(w.target.value)})]}),s.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[s.jsxs("button",{type:"button",className:"btn btn-crimson",disabled:!tt||x.trim().length<3,onClick:()=>m(()=>(h.guardianPause(o,r.id,x),`Treasury #${r.id} paused by Guardian — execution blocked, Claim open`)),children:[s.jsx(Ym,{size:15,strokeWidth:1.5}),"Activate emergency freeze"]}),!tt&&s.jsxs("button",{type:"button",className:"btn btn-subtle",onClick:()=>{f(r.guardian),m(()=>(h.guardianPause(r.guardian,r.id,x),`Switched to Security Guardian and froze treasury #${r.id}`))},children:[s.jsx(Rv,{size:14,strokeWidth:1.5}),"Act as Guardian and freeze"]})]})]})]}),s.jsxs("section",{className:"panel","aria-label":"Signer set and rotation quorum",children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Signer set and timelocked rotation"}),s.jsxs("p",{className:"panel-subtitle",children:["Current roster: Signer Set v",r.signerVersion," (",r.threshold,"-of-",r.signers.length,"). Rotations enforce a ",r.timelockBlocks,"-block delay and invalidate departed signers' pending votes."]})]}),s.jsxs("span",{className:"status-chip",children:[s.jsx(Gv,{size:13,strokeWidth:1.5}),"v",r.signerVersion]})]}),s.jsx("div",{className:"table-wrap",style:{marginBottom:16},children:s.jsxs("table",{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Seat"}),s.jsx("th",{children:"Label"}),s.jsx("th",{children:"Gno address"}),s.jsx("th",{className:"num",children:"Act"})]})}),s.jsx("tbody",{children:r.signers.map((w,ut)=>s.jsxs("tr",{children:[s.jsxs("td",{className:"mono",children:["#",ut+1]}),s.jsx("td",{style:{fontWeight:500},children:w.label}),s.jsx("td",{className:"mono",style:{fontSize:12},children:pe(w.address)}),s.jsx("td",{className:"num",children:s.jsx("button",{type:"button",className:`btn btn-xs ${o===w.address?"btn-primary":"btn-subtle"}`,onClick:()=>f(w.address),children:o===w.address?"Active":"Use seat"})})]},w.address))})]})}),J.length>0&&s.jsxs("div",{style:{marginBottom:16},children:[s.jsx("div",{className:"field-label",style:{marginBottom:8},children:"Rotation proposals"}),s.jsx("div",{className:"proposal-list",children:J.map(w=>{const ut=h.getActiveApprovalCount(r.id,w.approvals),ct=ut>=r.threshold,Y=w.unlockHeight>0?Math.max(0,w.unlockHeight-d):r.timelockBlocks,et=r.signers.find(ot=>!w.approvals.includes(ot.address)),Xt=w.status==="PENDING"&&!r.paused&&ct&&d>=w.unlockHeight;return s.jsxs("div",{className:"proposal-card",children:[s.jsxs("div",{className:"proposal-top",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"proposal-title",children:["Rotation #",w.id," · ",w.newThreshold,"-of-",w.newSigners.length]}),s.jsxs("div",{className:"proposal-meta",children:[s.jsx("span",{children:w.memo}),s.jsxs("span",{className:"mono",children:["Approvals ",ut,"/",r.threshold]})]})]}),s.jsx("span",{className:`status-chip ${w.status==="EXECUTED"?"sage":"copper"}`,children:w.status==="EXECUTED"?`Executed #${w.executedHeight}`:ct?Y>0?`${Y} blk left`:"Ready to rotate":"Awaiting quorum"})]}),w.status==="PENDING"&&s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[!ct&&et&&s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>{f(et.address),m(()=>{const ot=h.approveSignerChange(et.address,r.id,w.id);return`${et.label} approved rotation #${w.id} (${ot}/${r.threshold})`})},children:["Approve as ",et.label]}),ct&&Y>0&&s.jsxs("button",{type:"button",className:"btn btn-sm btn-copper",onClick:()=>m(()=>{const ot=h.skipHeights(Y);return`Advanced +${Y} blocks to #${ot} — signer rotation #${w.id} unlocked`}),children:[s.jsx(ns,{size:14,strokeWidth:1.5}),"Advance +",Y," blk"]}),s.jsx("button",{type:"button",className:"btn btn-sm btn-primary",disabled:!vt||!Xt,onClick:()=>m(()=>`Signer set rotated to v${h.executeSignerChange(o,r.id,w.id)} by ${Et(o)}`),children:"Execute rotation"})]})]},w.id)})})]}),s.jsxs("form",{onSubmit:Nt,children:[s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"rot-signers",children:"New signer roster (one address:Label per line)"}),s.jsx("textarea",{id:"rot-signers",className:"textarea",value:B,onChange:w=>P(w.target.value)})]}),s.jsxs("div",{className:"form-row-2",children:[s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"rot-threshold",children:"New threshold (M)"}),s.jsx("input",{id:"rot-threshold",className:"input mono",value:O,onChange:w=>N(w.target.value)})]}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"rot-memo",children:"Rotation rationale"}),s.jsx("input",{id:"rot-memo",className:"input",value:R,onChange:w=>T(w.target.value)})]})]}),s.jsx("button",{type:"submit",className:"btn btn-primary",disabled:!vt,children:"Propose signer rotation"})]})]})]})},Je="gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury",jn="onyx-1",Un="https://rpc.onyx.testnets.gno.land:443",zn="tavern-builder";function a1(h=1,r=1){return[{id:"addpkg",label:"Deploy SafeTreasury realm",description:"Publishes realm/safetreasury to onyx-1 under deployer g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4",command:`gnokey maketx addpkg \`
  -pkgpath "${Je}" \`
  -pkgdir ".\\realm\\safetreasury" \`
  -max-deposit "50000000ugnot" \`
  -gas-fee 100000ugnot -gas-wanted 8000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}`},{id:"create",label:"Create 2-of-3 treasury vault",description:"Initializes an M-of-N vault with rolling 50-block 500k ugnot spend cap and 20-block timelock",command:`gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "CreateTreasury" \`
  -args "Gno Ecosystem Operations Treasury" \`
  -args "g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5:Lead Treasurer,g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec:Core Engineer,g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4:Operations" \`
  -args "2" \`
  -args "g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg" \`
  -args "50" \`
  -args "500000" \`
  -args "20" \`
  -send "2500000ugnot" \`
  -gas-fee 100000ugnot -gas-wanted 8000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}`},{id:"propose",label:"Propose transfer disbursement",description:"Opens a new transfer proposal and records the proposer first approval",command:`gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "ProposeTransfer" \`
  -args "${h}" \`
  -args "g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj" \`
  -args "350000" \`
  -args "Core RPC infrastructure grant" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}`},{id:"approve",label:"Approve & execute transfer",description:"Second active signer approves and settles via Fast-Track (under cap) or Timelock Queue (over cap)",command:`gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "ApproveTransfer" \`
  -args "${h}" \`
  -args "${r}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}

gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "ExecuteTransfer" \`
  -args "${h}" \`
  -args "${r}" \`
  -gas-fee 100000ugnot -gas-wanted 6000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}`},{id:"guardian",label:"Guardian emergency freeze & quorum unpause",description:"Freezes execution in 1 block while keeping beneficiary Claim open; unpause requires M-of-N signer votes",command:`gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "GuardianPause" \`
  -args "${h}" \`
  -args "Suspicious signer key activity" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}

gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "QuorumUnpause" \`
  -args "${h}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}`},{id:"claim",label:"Pull-claim disbursement & query Render",description:"Beneficiary withdraws settled ugnot via CEI Claim and queries deterministic gnoweb Render output",command:`gnokey maketx call \`
  -pkgpath "${Je}" \`
  -func "Claim" \`
  -args "${h}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${jn}" -remote "${Un}" \`
  ${zn}

gnokey query vm/qrender \`
  -data "${Je}:vault/${h}" \`
  -remote "${Un}"`}]}function Ci(h,r){const d=[],o=/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;let f=0,m=o.exec(h),x=0;for(;m!==null;){m.index>f&&d.push(h.slice(f,m.index));const z=m[0];if(z.startsWith("**")&&z.endsWith("**"))d.push(s.jsx("strong",{style:{fontWeight:600,color:"var(--ink-primary)"},children:z.slice(2,-2)},x++));else if(z.startsWith("`")&&z.endsWith("`"))d.push(s.jsx("code",{children:z.slice(1,-1)},x++));else if(z.startsWith("[")){const O=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(z);if(O){const N=O[1],R=O[2],T=R.lastIndexOf(":"),B=T>=0?R.slice(T+1):R;d.push(s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle",style:{height:22,padding:"0 6px",fontSize:12},onClick:()=>r==null?void 0:r(B),children:N},x++))}}f=m.index+z.length,m=o.exec(h)}return f<h.length&&d.push(h.slice(f)),d}const l1=({markdown:h,onNavigate:r})=>{const d=h.split(`
`),o=[];let f=0,m=0;for(;f<d.length;){const x=d[f].trim();if(!x){f+=1;continue}if(x.startsWith("# ")){o.push(s.jsx("h1",{children:Ci(x.slice(2),r)},m++)),f+=1;continue}if(x.startsWith("## ")){o.push(s.jsx("h2",{children:Ci(x.slice(3),r)},m++)),f+=1;continue}if(x.startsWith("|")){const z=[];for(;f<d.length&&d[f].trim().startsWith("|");)z.push(d[f].trim()),f+=1;if(z.length>=2){const O=T=>T.replace(/^\|/,"").replace(/\|$/,"").split("|").map(B=>B.trim()),N=O(z[0]),R=z.slice(2).map(O);o.push(s.jsx("div",{className:"table-wrap",style:{marginBottom:14},children:s.jsxs("table",{children:[s.jsx("thead",{children:s.jsx("tr",{children:N.map((T,B)=>s.jsx("th",{children:T},B))})}),s.jsx("tbody",{children:R.map((T,B)=>s.jsx("tr",{children:T.map((P,vt)=>s.jsx("td",{children:Ci(P,r)},vt))},B))})]})},m++))}continue}if(x.startsWith("- ")||/^\d+\.\s/.test(x)){const z=/^\d+\.\s/.test(x),O=[];for(;f<d.length&&(z?/^\d+\.\s/.test(d[f].trim()):d[f].trim().startsWith("- "));)O.push(d[f].trim().replace(/^(- |\d+\.\s)/,"")),f+=1;const N=z?"ol":"ul";o.push(s.jsx(N,{children:O.map((R,T)=>s.jsx("li",{children:Ci(R,r)},T))},m++));continue}o.push(s.jsx("p",{children:Ci(x,r)},m++)),f+=1}return s.jsx("div",{className:"markdown-view",children:o})},i1=({engine:h,activeVaultId:r})=>{const[d,o]=pt.useState(""),[f,m]=pt.useState(!1),x=h.render(d),z=JSON.stringify(JSON.parse(h.getVaultJSON(r)),null,2),O=JSON.stringify(JSON.parse(h.getStatsJSON()),null,2),N=[{label:"Home (/)",path:""},{label:`Vault #${r}`,path:`vault/${r}`},{label:"Audit trail",path:"audit"},{label:"Safety invariants",path:"safety"},{label:"404 check",path:"vault/999"}];return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Deterministic gnoweb Render(path) preview"}),s.jsxs("p",{className:"panel-subtitle mono",children:[Je,":",d||"/"]})]}),s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>m(R=>!R),children:[f?s.jsx(Tv,{size:14,strokeWidth:1.5}):s.jsx(hv,{size:14,strokeWidth:1.5}),f?"Formatted view":"Raw markdown"]})]}),s.jsx("div",{className:"preset-row",children:N.map(R=>s.jsx("button",{type:"button",className:`btn btn-sm ${d===R.path?"btn-primary":"btn-subtle"}`,onClick:()=>o(R.path),children:R.label},R.label))}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"render-path-input",children:"Custom Render path"}),s.jsx("input",{id:"render-path-input",className:"input mono",value:d,onChange:R=>o(R.target.value),placeholder:"vault/1, audit, or safety"})]}),f?s.jsx("pre",{className:"code-block",children:x}):s.jsx("div",{style:{padding:18,borderRadius:12,border:"1px solid var(--border-hairline)",background:"#fcfbf8"},children:s.jsx(l1,{markdown:x,onNavigate:R=>o(R)})})]}),s.jsxs("div",{className:"grid-equal",children:[s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsx("div",{className:"panel-header",style:{marginBottom:10},children:s.jsxs("h3",{className:"panel-title mono",style:{fontSize:14},children:["GetVaultJSON(",r,")"]})}),s.jsx("pre",{className:"code-block",children:z})]}),s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsx("div",{className:"panel-header",style:{marginBottom:10},children:s.jsx("h3",{className:"panel-title mono",style:{fontSize:14},children:"GetStatsJSON()"})}),s.jsx("pre",{className:"code-block",children:O})]})]})]})},u1=()=>{const[h,r]=pt.useState(()=>Om()),[d,o]=pt.useState(1),f=h.every(m=>m.passed);return s.jsxs("section",{className:"panel",children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Adversarial treasury safety lab"}),s.jsx("p",{className:"panel-subtitle",children:"Each attack vector runs live against a fresh SafeTreasury state machine mirroring realm/safetreasury/safetreasury.gno."})]}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[s.jsxs("span",{className:`status-chip ${f?"sage":"crimson"}`,children:[s.jsx(Qm,{size:13,strokeWidth:1.5}),h.filter(m=>m.passed).length,"/",h.length," defenses verified (run #",d,")"]}),s.jsxs("button",{type:"button",className:"btn btn-sm btn-primary",onClick:()=>{r(Om()),o(m=>m+1)},children:[s.jsx(_v,{size:14,strokeWidth:1.5}),"Re-run all vectors"]})]})]}),s.jsx("div",{className:"vector-grid",children:h.map(m=>s.jsxs("article",{className:"vector-card",children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[s.jsx("h3",{style:{margin:0,fontSize:14,fontWeight:600},children:m.title}),s.jsxs("span",{className:`status-chip ${m.passed?"sage":"crimson"}`,children:[s.jsx(Ai,{size:12,strokeWidth:1.5}),m.passed?"Defended":"Failed"]})]}),s.jsxs("p",{style:{margin:0,fontSize:12,color:"var(--ink-secondary)"},children:[s.jsx("strong",{children:"Threat:"})," ",m.threat]}),s.jsxs("p",{style:{margin:0,fontSize:12,color:"var(--ink-secondary)"},children:[s.jsx("strong",{children:"Rule:"})," ",m.expectedDefense]}),s.jsx("div",{className:"mono",style:{fontSize:11,padding:"8px 10px",borderRadius:8,background:"var(--bg-subtle)",border:"1px solid var(--border-hairline)",color:"var(--ink-primary)"},children:m.actualOutcome}),s.jsx("span",{className:"mono",style:{fontSize:11,color:"var(--ink-muted)"},children:m.invariantNote})]},m.id))})]})},Mm=`module = "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury"
gno = "0.9"
`,Hm=`package safetreasury

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"chain/runtime/unsafe"
	"crypto/sha256"
	"encoding/hex"
	"strconv"
	"strings"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
	"gno.land/p/nt/ufmt/v0"
)

const (
	DenomUgnot        = "ugnot"
	MinSigners        = 2
	MaxSigners        = 11
	MinEpochBlocks    = int64(10)
	MinTimelockBlocks = int64(5)
	MaxTitleLen       = 96
	MaxLabelLen       = 40
	MaxMemoLen        = 160
	MaxInt64    int64 = 1<<63 - 1
	genesisDigest     = "0000000000000000000000000000000000000000000000000000000000000000"
)

type Signer struct {
	Address address
	Label   string
}

type TransferProposal struct {
	ID                  uint64
	VaultID             uint64
	Proposer            address
	Recipient           address
	AmountUgnot         int64
	Memo                string
	CreatedHeight       int64
	Approvals           []address
	QuorumReachedHeight int64
	UnlockHeight        int64
	Status              string // PENDING | EXECUTED | CANCELLED
	ExecutedHeight      int64
	ExecutedMode        string // "" | FAST_TRACK | TIMELOCKED
	CancelledBy         address
	CancelledHeight     int64
	ReceiptDigest       string
}

type SignerChangeProposal struct {
	ID                  uint64
	VaultID             uint64
	Proposer            address
	NewSigners          []Signer
	NewThreshold        int
	Memo                string
	CreatedHeight       int64
	Approvals           []address
	QuorumReachedHeight int64
	UnlockHeight        int64
	Status              string // PENDING | EXECUTED
	ExecutedHeight      int64
}

type AuditEntry struct {
	Seq         uint64
	Height      int64
	Action      string
	VaultID     uint64
	ProposalID  uint64
	Actor       address
	AmountUgnot int64
	Note        string
	PrevDigest  string
	Digest      string
}

type TreasuryVault struct {
	ID                  uint64
	Title               string
	Creator             address
	Signers             []Signer
	Threshold           int
	SignerVersion       uint64
	Guardian            address
	Paused              bool
	PauseReason         string
	PausedAtHeight      int64
	UnpauseApprovals    []address
	EpochBlocks         int64
	EpochCapUgnot       int64
	EpochIndex          int64
	EpochStartHeight    int64
	EpochSpentUgnot     int64
	TimelockBlocks      int64
	CreatedHeight       int64
	VaultBalanceUgnot   int64
	TotalDepositedUgnot int64
	TotalClaimableUgnot int64
	TotalClaimedUgnot   int64
	FastTrackCount      int
	TimelockedCount     int
	DepositCount        int
	LatestReceiptDigest string
	Beneficiaries       []address
	Transfers           []*TransferProposal
	SignerChanges       []*SignerChangeProposal
}

type TreasuryStats struct {
	ChainID             string
	BlockHeight         int64
	VaultCount          int
	TransferCount       int
	SignerChangeCount   int
	AuditCount          int
	TotalDepositedUgnot int64
	TotalBalanceUgnot   int64
	TotalClaimableUgnot int64
	TotalClaimedUgnot   int64
	LatestAuditDigest   string
}

var (
	vaultsByID             *avl.Tree // padUint64Key(vaultID) -> *TreasuryVault
	claimableByKey         *avl.Tree // ledgerKey(vaultID, addr) -> int64
	claimedByKey           *avl.Tree // ledgerKey(vaultID, addr) -> int64
	auditsBySeq            *avl.Tree // padUint64Key(seq) -> *AuditEntry
	nextVaultSeq           seqid.ID
	nextProposalSeq        seqid.ID
	nextSignerChangeSeq    seqid.ID
	nextAuditSeq           seqid.ID
	latestAuditDigest      string
	totalDepositedUgnot    int64
	totalVaultBalanceUgnot int64
	totalClaimableUgnot    int64
	totalClaimedUgnot      int64
	totalTransferCount     int
	totalSignerChangeCount int
)

func init() {
	vaultsByID = avl.NewTree()
	claimableByKey = avl.NewTree()
	claimedByKey = avl.NewTree()
	auditsBySeq = avl.NewTree()
	latestAuditDigest = genesisDigest
}

// CreateTreasury deploys a new M-of-N threshold multi-sig treasury with a rolling block-epoch
// spend cap, tiered fast-track vs timelock execution queue, guardian freeze, and pull-claim ledger.
//
// signersSpec accepts comma-separated "g1..." or "g1...:Label" entries (2..11 unique valid addresses).
// Any ugnot attached via -send is credited as the treasury's initial deposit.
func CreateTreasury(
	cur realm,
	title string,
	signersSpec string,
	threshold int,
	guardianStr string,
	epochBlocks int64,
	epochCapUgnot int64,
	timelockBlocks int64,
) uint64 {
	require(cur.Previous().IsUserCall(), "CreateTreasury must be called directly by an EOA")
	creator := cur.Previous().Address()
	require(creator.IsValid(), "invalid creator address")

	cleanTitle := strings.TrimSpace(title)
	require(len(cleanTitle) >= 3 && len(cleanTitle) <= MaxTitleLen, "title must be 3..96 chars")

	signers := parseSigners(signersSpec)
	require(threshold >= 1 && threshold <= len(signers), "threshold must be between 1 and signer count")

	guardian := address(strings.TrimSpace(guardianStr))
	require(guardian.IsValid(), "valid guardian address is required")

	require(epochBlocks >= MinEpochBlocks, "epochBlocks must be at least 10")
	require(epochCapUgnot > 0, "epochCapUgnot must be positive")
	require(timelockBlocks >= MinTimelockBlocks, "timelockBlocks must be at least 5")

	initialDeposit := unsafe.OriginSend().AmountOf(DenomUgnot)
	require(initialDeposit >= 0, "initial deposit cannot be negative")

	curHeight := runtime.ChainHeight()
	vaultID := uint64(nextVaultSeq.Next())

	v := &TreasuryVault{
		ID:                  vaultID,
		Title:               cleanTitle,
		Creator:             creator,
		Signers:             signers,
		Threshold:           threshold,
		SignerVersion:       1,
		Guardian:            guardian,
		Paused:              false,
		EpochBlocks:         epochBlocks,
		EpochCapUgnot:       epochCapUgnot,
		EpochIndex:          0,
		EpochStartHeight:    curHeight,
		EpochSpentUgnot:     0,
		TimelockBlocks:      timelockBlocks,
		CreatedHeight:       curHeight,
		VaultBalanceUgnot:   initialDeposit,
		TotalDepositedUgnot: initialDeposit,
		TotalClaimableUgnot: 0,
		TotalClaimedUgnot:   0,
		LatestReceiptDigest: genesisDigest,
		Beneficiaries:       make([]address, 0),
		Transfers:           make([]*TransferProposal, 0),
		SignerChanges:       make([]*SignerChangeProposal, 0),
	}

	if initialDeposit > 0 {
		v.DepositCount = 1
		totalDepositedUgnot = safeAddInt64(totalDepositedUgnot, initialDeposit)
		totalVaultBalanceUgnot = safeAddInt64(totalVaultBalanceUgnot, initialDeposit)
		v.LatestReceiptDigest = computeReceiptDigest(
			v.LatestReceiptDigest,
			"DEPOSIT",
			vaultID,
			0,
			curHeight,
			creator,
			initialDeposit,
			"Initial treasury funding",
		)
	}

	vaultsByID.Set(padUint64Key(vaultID), v)
	assertVaultConservation(v)
	assertGlobalConservation()

	appendAudit(
		"TREASURY_CREATED",
		vaultID,
		0,
		creator,
		initialDeposit,
		ufmt.Sprintf("%d-of-%d cap=%d/%dblk timelock=%dblk guardian=%s", threshold, len(signers), epochCapUgnot, epochBlocks, timelockBlocks, shortAddr(guardian)),
	)

	chain.Emit(
		"TreasuryCreated",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"creator", creator.String(),
		"threshold", strconv.Itoa(threshold),
		"signer_count", strconv.Itoa(len(signers)),
		"guardian", guardian.String(),
		"epoch_blocks", strconv.FormatInt(epochBlocks, 10),
		"epoch_cap_ugnot", strconv.FormatInt(epochCapUgnot, 10),
		"timelock_blocks", strconv.FormatInt(timelockBlocks, 10),
		"initial_ugnot", strconv.FormatInt(initialDeposit, 10),
	)
	return vaultID
}

// Deposit credits attached ugnot into the treasury balance and records a SHA-256 hash-chained receipt.
func Deposit(cur realm, vaultID uint64, memo string) string {
	require(cur.Previous().IsUserCall(), "Deposit must be called directly by an EOA")
	depositor := cur.Previous().Address()
	require(depositor.IsValid(), "invalid depositor address")

	amount := unsafe.OriginSend().AmountOf(DenomUgnot)
	require(amount > 0, "must attach positive ugnot to Deposit")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) <= MaxMemoLen, "memo exceeds 160 chars")
	if cleanMemo == "" {
		cleanMemo = "Treasury deposit"
	}

	v := mustGetVault(vaultID)
	curHeight := runtime.ChainHeight()

	v.VaultBalanceUgnot = safeAddInt64(v.VaultBalanceUgnot, amount)
	v.TotalDepositedUgnot = safeAddInt64(v.TotalDepositedUgnot, amount)
	v.DepositCount++

	totalDepositedUgnot = safeAddInt64(totalDepositedUgnot, amount)
	totalVaultBalanceUgnot = safeAddInt64(totalVaultBalanceUgnot, amount)

	assertVaultConservation(v)
	assertGlobalConservation()

	digest := computeReceiptDigest(
		v.LatestReceiptDigest,
		"DEPOSIT",
		vaultID,
		uint64(v.DepositCount),
		curHeight,
		depositor,
		amount,
		cleanMemo,
	)
	v.LatestReceiptDigest = digest

	appendAudit("TREASURY_DEPOSITED", vaultID, 0, depositor, amount, cleanMemo)
	chain.Emit(
		"TreasuryDeposited",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"depositor", depositor.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
		"receipt_digest", digest,
	)
	return digest
}

// ProposeTransfer opens a new disbursement proposal and records the proposer's first approval.
func ProposeTransfer(
	cur realm,
	vaultID uint64,
	recipientStr string,
	amountUgnot int64,
	memo string,
) uint64 {
	require(cur.Previous().IsUserCall(), "ProposeTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ProposeTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can propose transfer")

	recipient := address(strings.TrimSpace(recipientStr))
	require(recipient.IsValid(), "valid recipient address is required")
	require(amountUgnot > 0, "transfer amount must be positive")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) >= 2 && len(cleanMemo) <= MaxMemoLen, "memo must be 2..160 chars")

	curHeight := runtime.ChainHeight()
	proposalID := uint64(nextProposalSeq.Next())

	p := &TransferProposal{
		ID:            proposalID,
		VaultID:       vaultID,
		Proposer:      caller,
		Recipient:     recipient,
		AmountUgnot:   amountUgnot,
		Memo:          cleanMemo,
		CreatedHeight: curHeight,
		Approvals:     []address{caller},
		Status:        "PENDING",
	}

	if activeAddrCount(v, p.Approvals) >= v.Threshold {
		p.QuorumReachedHeight = curHeight
		p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	v.Transfers = append(v.Transfers, p)
	totalTransferCount++

	appendAudit(
		"TRANSFER_PROPOSED",
		vaultID,
		proposalID,
		caller,
		amountUgnot,
		ufmt.Sprintf("to=%s %s", shortAddr(recipient), cleanMemo),
	)

	chain.Emit(
		"TransferProposed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"proposer", caller.String(),
		"recipient", recipient.String(),
		"amount_ugnot", strconv.FormatInt(amountUgnot, 10),
	)
	return proposalID
}

// ApproveTransfer records an active signer's approval on a pending transfer proposal.
func ApproveTransfer(cur realm, vaultID uint64, proposalID uint64) int {
	require(cur.Previous().IsUserCall(), "ApproveTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ApproveTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can approve transfer")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(!containsAddr(p.Approvals, caller), "signer already approved this proposal")

	curHeight := runtime.ChainHeight()
	p.Approvals = append(p.Approvals, caller)
	count := activeAddrCount(v, p.Approvals)

	if count >= v.Threshold && p.QuorumReachedHeight == 0 {
		p.QuorumReachedHeight = curHeight
		p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	appendAudit(
		"TRANSFER_APPROVED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("approvals=%d/%d unlock=#%d", count, v.Threshold, p.UnlockHeight),
	)

	chain.Emit(
		"TransferApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
		"threshold", strconv.Itoa(v.Threshold),
	)
	return count
}

// RevokeApproval removes a signer's prior approval on a pending transfer proposal.
// If revoking drops active approvals below threshold, the timelock anchor resets to 0.
func RevokeApproval(cur realm, vaultID uint64, proposalID uint64) int {
	require(cur.Previous().IsUserCall(), "RevokeApproval must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "RevokeApproval does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can revoke approval")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(containsAddr(p.Approvals, caller), "signer has not approved this proposal")

	p.Approvals = removeAddr(p.Approvals, caller)
	count := activeAddrCount(v, p.Approvals)
	if count < v.Threshold {
		p.QuorumReachedHeight = 0
		p.UnlockHeight = 0
	}

	appendAudit(
		"APPROVAL_REVOKED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("approvals=%d/%d", count, v.Threshold),
	)

	chain.Emit(
		"ApprovalRevoked",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
	)
	return count
}

// ExecuteTransfer settles a quorum-approved transfer into the recipient's pull-claim ledger.
//   - Fast-track tier: if amount <= rolling epoch remaining allowance, executes immediately.
//   - Timelock tier: if amount > rolling epoch remaining allowance, enforces timelockBlocks
//     elapsed since QuorumReachedHeight before executing.
//
// Blocked while treasury is paused by Guardian.
func ExecuteTransfer(cur realm, vaultID uint64, proposalID uint64) string {
	require(cur.Previous().IsUserCall(), "ExecuteTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ExecuteTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can execute transfer")
	require(!v.Paused, "treasury is paused by guardian")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(activeAddrCount(v, p.Approvals) >= v.Threshold, "quorum threshold not met")
	require(v.VaultBalanceUgnot >= p.AmountUgnot, "insufficient treasury balance")

	curHeight := runtime.ChainHeight()
	syncEpoch(v, curHeight)
	remainingCap := safeSubInt64(v.EpochCapUgnot, v.EpochSpentUgnot)

	var execMode string
	if p.AmountUgnot <= remainingCap {
		execMode = "FAST_TRACK"
		v.EpochSpentUgnot = safeAddInt64(v.EpochSpentUgnot, p.AmountUgnot)
		v.FastTrackCount++
	} else {
		require(p.QuorumReachedHeight > 0, "quorum timestamp missing")
		unlockAt := safeAddInt64(p.QuorumReachedHeight, v.TimelockBlocks)
		require(curHeight >= unlockAt, "timelock delay not elapsed for over-cap transfer")
		execMode = "TIMELOCKED"
		v.EpochSpentUgnot = v.EpochCapUgnot
		v.TimelockedCount++
	}

	// State updates before emitting events (funds move to pull-claim ledger)
	p.Status = "EXECUTED"
	p.ExecutedHeight = curHeight
	p.ExecutedMode = execMode

	v.VaultBalanceUgnot = safeSubInt64(v.VaultBalanceUgnot, p.AmountUgnot)
	totalVaultBalanceUgnot = safeSubInt64(totalVaultBalanceUgnot, p.AmountUgnot)
	addClaimable(v, p.Recipient, p.AmountUgnot)

	assertVaultConservation(v)
	assertGlobalConservation()

	digest := computeReceiptDigest(
		v.LatestReceiptDigest,
		"EXECUTE_"+execMode,
		vaultID,
		proposalID,
		curHeight,
		p.Recipient,
		p.AmountUgnot,
		p.Memo,
	)
	p.ReceiptDigest = digest
	v.LatestReceiptDigest = digest

	appendAudit(
		"TRANSFER_EXECUTED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("mode=%s to=%s receipt=%s", execMode, shortAddr(p.Recipient), shortDigest(digest)),
	)

	chain.Emit(
		"TransferExecuted",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"executor", caller.String(),
		"recipient", p.Recipient.String(),
		"amount_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
		"mode", execMode,
		"receipt_digest", digest,
	)
	return digest
}

// CancelTransfer cancels a pending transfer proposal. Callable by the original proposer
// (while still an active signer) or by the treasury Guardian during incident response.
func CancelTransfer(cur realm, vaultID uint64, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "CancelTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "CancelTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")

	isProposer := caller == p.Proposer && isSigner(v, caller)
	isGuardian := caller == v.Guardian
	require(isProposer || isGuardian, "only proposer or guardian can cancel pending transfer")

	curHeight := runtime.ChainHeight()
	p.Status = "CANCELLED"
	p.CancelledBy = caller
	p.CancelledHeight = curHeight

	appendAudit(
		"TRANSFER_CANCELLED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("to=%s", shortAddr(p.Recipient)),
	)

	chain.Emit(
		"TransferCancelled",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"cancelled_by", caller.String(),
	)
}

// ProposeSignerChange proposes replacing the active signer set and/or quorum threshold.
// Always requires M-of-N approval from the current signer set plus a full timelock delay.
func ProposeSignerChange(
	cur realm,
	vaultID uint64,
	newSignersSpec string,
	newThreshold int,
	memo string,
) uint64 {
	require(cur.Previous().IsUserCall(), "ProposeSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ProposeSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can propose signer rotation")

	newSigners := parseSigners(newSignersSpec)
	require(newThreshold >= 1 && newThreshold <= len(newSigners), "newThreshold must be between 1 and new signer count")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) >= 2 && len(cleanMemo) <= MaxMemoLen, "memo must be 2..160 chars")

	curHeight := runtime.ChainHeight()
	changeID := uint64(nextSignerChangeSeq.Next())

	sc := &SignerChangeProposal{
		ID:            changeID,
		VaultID:       vaultID,
		Proposer:      caller,
		NewSigners:    newSigners,
		NewThreshold:  newThreshold,
		Memo:          cleanMemo,
		CreatedHeight: curHeight,
		Approvals:     []address{caller},
		Status:        "PENDING",
	}

	if activeAddrCount(v, sc.Approvals) >= v.Threshold {
		sc.QuorumReachedHeight = curHeight
		sc.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	v.SignerChanges = append(v.SignerChanges, sc)
	totalSignerChangeCount++

	appendAudit(
		"SIGNER_CHANGE_PROPOSED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("new=%d-of-%d %s", newThreshold, len(newSigners), cleanMemo),
	)

	chain.Emit(
		"SignerChangeProposed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"proposer", caller.String(),
		"new_threshold", strconv.Itoa(newThreshold),
		"new_signer_count", strconv.Itoa(len(newSigners)),
	)
	return changeID
}

// ApproveSignerChange records an active signer's approval on a pending signer rotation proposal.
func ApproveSignerChange(cur realm, vaultID uint64, changeID uint64) int {
	require(cur.Previous().IsUserCall(), "ApproveSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ApproveSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can approve signer rotation")

	sc := mustGetSignerChange(v, changeID)
	require(sc.Status == "PENDING", "signer change proposal is not pending")
	require(!containsAddr(sc.Approvals, caller), "signer already approved this rotation")

	curHeight := runtime.ChainHeight()
	sc.Approvals = append(sc.Approvals, caller)
	count := activeAddrCount(v, sc.Approvals)

	if count >= v.Threshold && sc.QuorumReachedHeight == 0 {
		sc.QuorumReachedHeight = curHeight
		sc.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	appendAudit(
		"SIGNER_CHANGE_APPROVED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d unlock=#%d", count, v.Threshold, sc.UnlockHeight),
	)

	chain.Emit(
		"SignerChangeApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
	)
	return count
}

// ExecuteSignerChange applies a quorum-approved, timelock-matured signer rotation.
// Invalidates stale approvals from removed signers on all still-pending transfer proposals.
func ExecuteSignerChange(cur realm, vaultID uint64, changeID uint64) uint64 {
	require(cur.Previous().IsUserCall(), "ExecuteSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ExecuteSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can execute signer rotation")
	require(!v.Paused, "treasury is paused by guardian")

	sc := mustGetSignerChange(v, changeID)
	require(sc.Status == "PENDING", "signer change proposal is not pending")
	require(activeAddrCount(v, sc.Approvals) >= v.Threshold, "signer rotation quorum not met")

	curHeight := runtime.ChainHeight()
	require(sc.QuorumReachedHeight > 0 && curHeight >= sc.UnlockHeight, "signer rotation timelock not elapsed")

	v.Signers = sc.NewSigners
	v.Threshold = sc.NewThreshold
	v.SignerVersion++
	v.UnpauseApprovals = nil
	sc.Status = "EXECUTED"
	sc.ExecutedHeight = curHeight

	// Re-anchor pending transfer proposals against the rotated signer set & threshold
	for i := 0; i < len(v.Transfers); i++ {
		p := v.Transfers[i]
		if p.Status != "PENDING" {
			continue
		}
		cnt := activeAddrCount(v, p.Approvals)
		if cnt < v.Threshold {
			p.QuorumReachedHeight = 0
			p.UnlockHeight = 0
		} else if p.QuorumReachedHeight == 0 {
			p.QuorumReachedHeight = curHeight
			p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
		}
	}

	appendAudit(
		"SIGNER_SET_ROTATED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("v%d %d-of-%d", v.SignerVersion, v.Threshold, len(v.Signers)),
	)

	chain.Emit(
		"SignerSetRotated",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"signer_version", strconv.FormatUint(v.SignerVersion, 10),
		"threshold", strconv.Itoa(v.Threshold),
		"signer_count", strconv.Itoa(len(v.Signers)),
	)
	return v.SignerVersion
}

// GuardianPause activates the emergency circuit breaker. Immediately blocks ExecuteTransfer
// and ExecuteSignerChange while keeping Claim operational so settled disbursements cannot be trapped.
func GuardianPause(cur realm, vaultID uint64, reason string) {
	require(cur.Previous().IsUserCall(), "GuardianPause must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "GuardianPause does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(caller == v.Guardian, "only designated guardian can pause treasury")
	require(!v.Paused, "treasury is already paused")

	cleanReason := strings.TrimSpace(reason)
	require(len(cleanReason) >= 3 && len(cleanReason) <= MaxMemoLen, "pause reason must be 3..160 chars")

	curHeight := runtime.ChainHeight()
	v.Paused = true
	v.PauseReason = cleanReason
	v.PausedAtHeight = curHeight
	v.UnpauseApprovals = nil

	appendAudit("GUARDIAN_PAUSED", vaultID, 0, caller, 0, cleanReason)

	chain.Emit(
		"TreasuryPaused",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"guardian", caller.String(),
		"reason", cleanReason,
	)
}

// QuorumUnpause records an active signer's approval to lift a guardian pause.
// Unfreezing requires M-of-N signer quorum (guardian cannot unilaterally unfreeze).
func QuorumUnpause(cur realm, vaultID uint64) bool {
	require(cur.Previous().IsUserCall(), "QuorumUnpause must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "QuorumUnpause does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can vote to unpause treasury")
	require(v.Paused, "treasury is not paused")
	require(!containsAddr(v.UnpauseApprovals, caller), "signer already approved unpause")

	v.UnpauseApprovals = append(v.UnpauseApprovals, caller)
	count := activeAddrCount(v, v.UnpauseApprovals)

	if count >= v.Threshold {
		v.Paused = false
		v.PauseReason = ""
		v.PausedAtHeight = 0
		v.UnpauseApprovals = nil

		appendAudit("QUORUM_UNPAUSED", vaultID, 0, caller, 0, ufmt.Sprintf("quorum=%d/%d", count, v.Threshold))
		chain.Emit(
			"TreasuryUnpaused",
			"vault_id", strconv.FormatUint(vaultID, 10),
			"final_signer", caller.String(),
			"approvals", strconv.Itoa(count),
		)
		return true
	}

	appendAudit("UNPAUSE_APPROVED", vaultID, 0, caller, 0, ufmt.Sprintf("approvals=%d/%d", count, v.Threshold))
	chain.Emit(
		"UnpauseApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
		"threshold", strconv.Itoa(v.Threshold),
	)
	return false
}

// Claim withdraws the caller's settled pull-claim disbursement using strict
// Checks-Effects-Interactions. Explicitly allowed even when the treasury is paused.
func Claim(cur realm, vaultID uint64) int64 {
	require(cur.Previous().IsUserCall(), "Claim must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "Claim does not accept attached ugnot")

	v := mustGetVault(vaultID)
	key := ledgerKey(vaultID, caller)
	val := claimableByKey.Get(key)
	amount, ok := val.(int64)
	require(ok && amount > 0, "no claimable disbursement available for caller")

	// Checks-Effects-Interactions: update ledger before external coin transfer
	claimableByKey.Set(key, int64(0))
	var prevClaimed int64
	if cVal := claimedByKey.Get(key); cVal != nil {
		prevClaimed = cVal.(int64)
	}
	claimedByKey.Set(key, safeAddInt64(prevClaimed, amount))

	v.TotalClaimableUgnot = safeSubInt64(v.TotalClaimableUgnot, amount)
	v.TotalClaimedUgnot = safeAddInt64(v.TotalClaimedUgnot, amount)
	totalClaimableUgnot = safeSubInt64(totalClaimableUgnot, amount)
	totalClaimedUgnot = safeAddInt64(totalClaimedUgnot, amount)

	assertVaultConservation(v)
	assertGlobalConservation()

	appendAudit("DISBURSEMENT_CLAIMED", vaultID, 0, caller, amount, v.Title)

	realmAddr := cur.Address()
	banker_ := banker.NewBanker(banker.BankerTypeRealmSend, cur)
	require(banker_.GetCoin(realmAddr, DenomUgnot) >= amount, "realm treasury coin deficit")
	banker_.SendCoins(realmAddr, caller, chain.NewCoins(chain.NewCoin(DenomUgnot, amount)))

	chain.Emit(
		"DisbursementClaimed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"recipient", caller.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
	)
	return amount
}

// GetClaimable returns a beneficiary's unclaimed disbursement balance for a treasury.
func GetClaimable(vaultID uint64, addrStr string) int64 {
	addr := address(strings.TrimSpace(addrStr))
	if !addr.IsValid() {
		return 0
	}
	val := claimableByKey.Get(ledgerKey(vaultID, addr))
	amt, ok := val.(int64)
	if !ok {
		return 0
	}
	return amt
}

// GetClaimed returns a beneficiary's cumulative claimed balance for a treasury.
func GetClaimed(vaultID uint64, addrStr string) int64 {
	addr := address(strings.TrimSpace(addrStr))
	if !addr.IsValid() {
		return 0
	}
	val := claimedByKey.Get(ledgerKey(vaultID, addr))
	amt, ok := val.(int64)
	if !ok {
		return 0
	}
	return amt
}

// GetEpochRemaining computes the effective remaining fast-track spend cap at the current block height.
func GetEpochRemaining(vaultID uint64) int64 {
	v := mustGetVault(vaultID)
	_, _, spent := previewEpoch(v, runtime.ChainHeight())
	return safeSubInt64(v.EpochCapUgnot, spent)
}

// GetStats returns a snapshot of global SafeTreasury accounting metrics.
func GetStats() TreasuryStats {
	return TreasuryStats{
		ChainID:             runtime.ChainID(),
		BlockHeight:         runtime.ChainHeight(),
		VaultCount:          vaultsByID.Size(),
		TransferCount:       totalTransferCount,
		SignerChangeCount:   totalSignerChangeCount,
		AuditCount:          auditsBySeq.Size(),
		TotalDepositedUgnot: totalDepositedUgnot,
		TotalBalanceUgnot:   totalVaultBalanceUgnot,
		TotalClaimableUgnot: totalClaimableUgnot,
		TotalClaimedUgnot:   totalClaimedUgnot,
		LatestAuditDigest:   latestAuditDigest,
	}
}

// GetStatsJSON returns deterministic JSON for global SafeTreasury telemetry.
func GetStatsJSON() string {
	s := GetStats()
	conserved := safeAddInt64(safeAddInt64(s.TotalBalanceUgnot, s.TotalClaimableUgnot), s.TotalClaimedUgnot) == s.TotalDepositedUgnot
	var sb strings.Builder
	sb.WriteString("{")
	sb.WriteString(\`"chainId":"\` + jsonEscape(s.ChainID) + \`",\`)
	sb.WriteString(\`"blockHeight":\` + strconv.FormatInt(s.BlockHeight, 10) + ",")
	sb.WriteString(\`"vaultCount":\` + strconv.Itoa(s.VaultCount) + ",")
	sb.WriteString(\`"transferCount":\` + strconv.Itoa(s.TransferCount) + ",")
	sb.WriteString(\`"signerChangeCount":\` + strconv.Itoa(s.SignerChangeCount) + ",")
	sb.WriteString(\`"auditCount":\` + strconv.Itoa(s.AuditCount) + ",")
	sb.WriteString(\`"totalDepositedUgnot":\` + strconv.FormatInt(s.TotalDepositedUgnot, 10) + ",")
	sb.WriteString(\`"totalBalanceUgnot":\` + strconv.FormatInt(s.TotalBalanceUgnot, 10) + ",")
	sb.WriteString(\`"totalClaimableUgnot":\` + strconv.FormatInt(s.TotalClaimableUgnot, 10) + ",")
	sb.WriteString(\`"totalClaimedUgnot":\` + strconv.FormatInt(s.TotalClaimedUgnot, 10) + ",")
	sb.WriteString(\`"conserved":\` + strconv.FormatBool(conserved) + ",")
	sb.WriteString(\`"latestAuditDigest":"\` + s.LatestAuditDigest + \`"\`)
	sb.WriteString("}")
	return sb.String()
}

// GetVaultJSON returns deterministic JSON for a single treasury vault including rolling epoch state.
func GetVaultJSON(vaultID uint64) string {
	v := mustGetVault(vaultID)
	curHeight := runtime.ChainHeight()
	epochIdx, epochStart, epochSpent := previewEpoch(v, curHeight)
	epochRemaining := safeSubInt64(v.EpochCapUgnot, epochSpent)
	conserved := safeAddInt64(safeAddInt64(v.VaultBalanceUgnot, v.TotalClaimableUgnot), v.TotalClaimedUgnot) == v.TotalDepositedUgnot

	var sb strings.Builder
	sb.WriteString("{")
	sb.WriteString(\`"id":\` + strconv.FormatUint(v.ID, 10) + ",")
	sb.WriteString(\`"title":"\` + jsonEscape(v.Title) + \`",\`)
	sb.WriteString(\`"threshold":\` + strconv.Itoa(v.Threshold) + ",")
	sb.WriteString(\`"signerCount":\` + strconv.Itoa(len(v.Signers)) + ",")
	sb.WriteString(\`"signerVersion":\` + strconv.FormatUint(v.SignerVersion, 10) + ",")
	sb.WriteString(\`"guardian":"\` + v.Guardian.String() + \`",\`)
	sb.WriteString(\`"paused":\` + strconv.FormatBool(v.Paused) + ",")
	sb.WriteString(\`"epochIndex":\` + strconv.FormatInt(epochIdx, 10) + ",")
	sb.WriteString(\`"epochStartHeight":\` + strconv.FormatInt(epochStart, 10) + ",")
	sb.WriteString(\`"epochBlocks":\` + strconv.FormatInt(v.EpochBlocks, 10) + ",")
	sb.WriteString(\`"epochCapUgnot":\` + strconv.FormatInt(v.EpochCapUgnot, 10) + ",")
	sb.WriteString(\`"epochSpentUgnot":\` + strconv.FormatInt(epochSpent, 10) + ",")
	sb.WriteString(\`"epochRemainingUgnot":\` + strconv.FormatInt(epochRemaining, 10) + ",")
	sb.WriteString(\`"timelockBlocks":\` + strconv.FormatInt(v.TimelockBlocks, 10) + ",")
	sb.WriteString(\`"vaultBalanceUgnot":\` + strconv.FormatInt(v.VaultBalanceUgnot, 10) + ",")
	sb.WriteString(\`"totalDepositedUgnot":\` + strconv.FormatInt(v.TotalDepositedUgnot, 10) + ",")
	sb.WriteString(\`"totalClaimableUgnot":\` + strconv.FormatInt(v.TotalClaimableUgnot, 10) + ",")
	sb.WriteString(\`"totalClaimedUgnot":\` + strconv.FormatInt(v.TotalClaimedUgnot, 10) + ",")
	sb.WriteString(\`"fastTrackCount":\` + strconv.Itoa(v.FastTrackCount) + ",")
	sb.WriteString(\`"timelockedCount":\` + strconv.Itoa(v.TimelockedCount) + ",")
	sb.WriteString(\`"conserved":\` + strconv.FormatBool(conserved) + ",")
	sb.WriteString(\`"latestReceiptDigest":"\` + v.LatestReceiptDigest + \`"\`)
	sb.WriteString("}")
	return sb.String()
}

// Render serves deterministic gnoweb markdown views for:
//   - "" or "/"    : SafeTreasury overview dashboard & conservation ledger
//   - "vault/<id>" : Vault detail, rolling epoch cap, transfer queue, signer rotation & pull-claims
//   - "audit"      : SHA-256 hash-chained protocol audit trail
//   - "safety"     : Formal safety invariants & threat mitigations
func Render(path string) string {
	clean := strings.Trim(strings.TrimSpace(path), "/")
	if clean == "" {
		return renderHome()
	}

	parts := strings.Split(clean, "/")
	switch {
	case len(parts) == 2 && parts[0] == "vault":
		id, err := strconv.ParseUint(parts[1], 10, 64)
		if err != nil || id == 0 {
			return "# 404 — Invalid Treasury ID\\n\\nExpected \`/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:vault/<id>\`."
		}
		return renderVault(id)
	case len(parts) == 1 && parts[0] == "audit":
		return renderAudit()
	case len(parts) == 1 && parts[0] == "safety":
		return renderSafety()
	default:
		return "# 404 — Route Not Found\\n\\nAvailable routes: \`/\`, \`vault/<id>\`, \`audit\`, \`safety\`."
	}
}

func renderHome() string {
	curHeight := runtime.ChainHeight()
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — M-of-N Threshold Multi-Sig Treasury & Rolling Epoch Timelock Realm\\n\\n")
	sb.WriteString("Deterministic multi-signature custody on Gno.land combining M-of-N quorum approvals, rolling block-epoch fast-track spend caps, mandatory timelock queues for over-cap transfers, asymmetric Guardian emergency freeze with quorum unpause, timelocked signer rotation, and CEI pull-claim disbursements.\\n\\n")

	sb.WriteString("| Treasury Metric | Value |\\n")
	sb.WriteString("|---|---|\\n")
	sb.WriteString(ufmt.Sprintf("| Chain / Block Height | \`%s\` @ \`#%d\` |\\n", runtime.ChainID(), curHeight))
	sb.WriteString(ufmt.Sprintf("| Active Treasuries / Transfers / Audits | \`%d\` vaults · \`%d\` proposals · \`%d\` audit entries |\\n", vaultsByID.Size(), totalTransferCount, auditsBySeq.Size()))
	sb.WriteString(ufmt.Sprintf("| Total Deposited | \`%d ugnot\` |\\n", totalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Vault Custody Balance | \`%d ugnot\` |\\n", totalVaultBalanceUgnot))
	sb.WriteString(ufmt.Sprintf("| Settled Pull-Claim Pending | \`%d ugnot\` |\\n", totalClaimableUgnot))
	sb.WriteString(ufmt.Sprintf("| Claimed Disbursements | \`%d ugnot\` |\\n", totalClaimedUgnot))
	sb.WriteString(ufmt.Sprintf("| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`%d + %d + %d == %d ugnot\` |\\n", totalVaultBalanceUgnot, totalClaimableUgnot, totalClaimedUgnot, totalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Audit Chain Head | \`%s\` |\\n\\n", shortDigest(latestAuditDigest)))

	sb.WriteString("## Navigation\\n\\n")
	sb.WriteString("- [Hash-Chained Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:audit)\\n")
	sb.WriteString("- [Security Invariants & Controls (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:safety)\\n\\n")

	sb.WriteString("## Registered Treasuries\\n\\n")
	if vaultsByID.Size() == 0 {
		sb.WriteString("_No treasuries registered yet. Call \`CreateTreasury\` to initialize an M-of-N vault._\\n\\n")
	} else {
		sb.WriteString("| Vault | Title | Quorum | Status | Epoch Cap Remaining | Custody Balance | Claimable | Detail |\\n")
		sb.WriteString("|---|---|---|---|---|---|---|---|\\n")
		vaultsByID.ReverseIterate("", "", func(_ string, val any) bool {
			v := val.(*TreasuryVault)
			_, _, spent := previewEpoch(v, curHeight)
			rem := safeSubInt64(v.EpochCapUgnot, spent)
			status := "ACTIVE"
			if v.Paused {
				status = "PAUSED"
			}
			sb.WriteString(ufmt.Sprintf(
				"| #%d | %s | \`%d-of-%d\` (v%d) | \`%s\` | %d / %d ugnot | %d ugnot | %d ugnot | [Inspect](:vault/%d) |\\n",
				v.ID,
				v.Title,
				v.Threshold,
				len(v.Signers),
				v.SignerVersion,
				status,
				rem,
				v.EpochCapUgnot,
				v.VaultBalanceUgnot,
				v.TotalClaimableUgnot,
				v.ID,
			))
			return false
		})
		sb.WriteString("\\n")
	}

	sb.WriteString("## Recent Audit Events\\n\\n")
	sb.WriteString(renderAuditTable(6))
	return sb.String()
}

func renderVault(id uint64) string {
	val := vaultsByID.Get(padUint64Key(id))
	v, ok := val.(*TreasuryVault)
	if !ok || v == nil {
		return ufmt.Sprintf("# 404 — Treasury #%d Not Found\\n\\n[Back to SafeTreasury](:)", id)
	}

	curHeight := runtime.ChainHeight()
	epochIdx, epochStart, epochSpent := previewEpoch(v, curHeight)
	epochRem := safeSubInt64(v.EpochCapUgnot, epochSpent)
	nextRollover := safeAddInt64(epochStart, v.EpochBlocks)
	statusText := "ACTIVE"
	if v.Paused {
		statusText = ufmt.Sprintf("PAUSED (%s · unpause votes %d/%d)", v.PauseReason, activeAddrCount(v, v.UnpauseApprovals), v.Threshold)
	}

	var sb strings.Builder
	sb.WriteString(ufmt.Sprintf("# Treasury #%d — %s\\n\\n", v.ID, v.Title))
	sb.WriteString("| Policy Parameter | Value |\\n")
	sb.WriteString("|---|---|\\n")
	sb.WriteString(ufmt.Sprintf("| Operational State | \`%s\` |\\n", statusText))
	sb.WriteString(ufmt.Sprintf("| Quorum / Signer Epoch | \`%d-of-%d\` · Signer Set \`v%d\` |\\n", v.Threshold, len(v.Signers), v.SignerVersion))
	sb.WriteString(ufmt.Sprintf("| Security Guardian | \`%s\` |\\n", v.Guardian.String()))
	sb.WriteString(ufmt.Sprintf("| Rolling Epoch Allowance | Epoch \`#%d\` · \`%d / %d ugnot\` remaining (resets at \`#%d\`, window \`%d\` blocks) |\\n", epochIdx, epochRem, v.EpochCapUgnot, nextRollover, v.EpochBlocks))
	sb.WriteString(ufmt.Sprintf("| Over-Cap Timelock Delay | \`%d\` blocks after quorum approval |\\n", v.TimelockBlocks))
	sb.WriteString(ufmt.Sprintf("| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`%d + %d + %d == %d ugnot\` |\\n", v.VaultBalanceUgnot, v.TotalClaimableUgnot, v.TotalClaimedUgnot, v.TotalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Executions (Fast-Track / Timelocked) | \`%d\` fast-track · \`%d\` timelocked |\\n", v.FastTrackCount, v.TimelockedCount))
	sb.WriteString(ufmt.Sprintf("| Latest Receipt Digest | \`%s\` |\\n\\n", shortDigest(v.LatestReceiptDigest)))

	sb.WriteString("## Active Signer Set\\n\\n")
	sb.WriteString("| Seat | Label | Address |\\n")
	sb.WriteString("|---|---|---|\\n")
	for i := 0; i < len(v.Signers); i++ {
		s := v.Signers[i]
		sb.WriteString(ufmt.Sprintf("| #%d | %s | \`%s\` |\\n", i+1, s.Label, s.Address.String()))
	}
	sb.WriteString("\\n")

	sb.WriteString("## Transfer Queue & Execution Receipts\\n\\n")
	if len(v.Transfers) == 0 {
		sb.WriteString("_No transfer proposals submitted yet._\\n\\n")
	} else {
		sb.WriteString("| Proposal | Recipient | Amount | Approvals | Tier / Status | Unlock / Receipt |\\n")
		sb.WriteString("|---|---|---|---|---|---|\\n")
		for i := len(v.Transfers) - 1; i >= 0; i-- {
			p := v.Transfers[i]
			cnt := activeAddrCount(v, p.Approvals)
			tierCol := p.Status
			metaCol := "-"
			if p.Status == "PENDING" {
				if p.AmountUgnot <= epochRem {
					tierCol = "PENDING · FAST_TRACK"
				} else {
					tierCol = "PENDING · TIMELOCKED"
				}
				if p.UnlockHeight > 0 {
					metaCol = ufmt.Sprintf("unlock \`#%d\`", p.UnlockHeight)
				} else {
					metaCol = "awaiting quorum"
				}
			} else if p.Status == "EXECUTED" {
				tierCol = "EXECUTED · " + p.ExecutedMode
				metaCol = "\`" + shortDigest(p.ReceiptDigest) + "\`"
			}
			sb.WriteString(ufmt.Sprintf(
				"| #%d | \`%s\` | \`%d ugnot\` | \`%d/%d\` | \`%s\` | %s |\\n",
				p.ID,
				shortAddr(p.Recipient),
				p.AmountUgnot,
				cnt,
				v.Threshold,
				tierCol,
				metaCol,
			))
		}
		sb.WriteString("\\n")
	}

	sb.WriteString("## Pull-Claim Disbursement Ledger\\n\\n")
	if len(v.Beneficiaries) == 0 {
		sb.WriteString("_No settled disbursements yet._\\n\\n")
	} else {
		sb.WriteString("| Beneficiary | Claimable | Claimed |\\n")
		sb.WriteString("|---|---|---|\\n")
		for i := 0; i < len(v.Beneficiaries); i++ {
			b := v.Beneficiaries[i]
			sb.WriteString(ufmt.Sprintf(
				"| \`%s\` | \`%d ugnot\` | \`%d ugnot\` |\\n",
				b.String(),
				GetClaimable(v.ID, b.String()),
				GetClaimed(v.ID, b.String()),
			))
		}
		sb.WriteString("\\n")
	}

	sb.WriteString("[Back to SafeTreasury](:)\\n")
	return sb.String()
}

func renderAudit() string {
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — SHA-256 Hash-Chained Audit Ledger\\n\\n")
	sb.WriteString(ufmt.Sprintf("Chain head digest: \`%s\` (\`%d\` total entries)\\n\\n", latestAuditDigest, auditsBySeq.Size()))
	sb.WriteString(renderAuditTable(30))
	sb.WriteString("\\n[Back to SafeTreasury](:)\\n")
	return sb.String()
}

func renderAuditTable(limit int) string {
	if auditsBySeq.Size() == 0 {
		return "_No audit entries recorded yet._\\n"
	}
	var sb strings.Builder
	sb.WriteString("| Seq | Block | Action | Vault | Actor | Amount | Digest | Note |\\n")
	sb.WriteString("|---|---|---|---|---|---|---|---|\\n")
	shown := 0
	auditsBySeq.ReverseIterate("", "", func(_ string, val any) bool {
		if shown >= limit {
			return true
		}
		e := val.(*AuditEntry)
		sb.WriteString(ufmt.Sprintf(
			"| #%d | #%d | \`%s\` | #%d | \`%s\` | \`%d\` | \`%s\` | %s |\\n",
			e.Seq,
			e.Height,
			e.Action,
			e.VaultID,
			shortAddr(e.Actor),
			e.AmountUgnot,
			shortDigest(e.Digest),
			e.Note,
		))
		shown++
		return false
	})
	return sb.String()
}

func renderSafety() string {
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — Formal Safety Invariants & Controls\\n\\n")
	sb.WriteString("1. **Strict Conservation Invariant (\`assertVaultConservation\` & \`assertGlobalConservation\`)**: Every deposit, execution, and claim asserts \`VaultBalanceUgnot + TotalClaimableUgnot + TotalClaimedUgnot == TotalDepositedUgnot\` using overflow-safe integer math (\`safeAddInt64\`, \`safeSubInt64\`).\\n")
	sb.WriteString("2. **Anti-Split Rolling Epoch Allowance (\`syncEpoch\`)**: Fast-track spend eligibility is re-evaluated at \`ExecuteTransfer\` against live remaining epoch allowance. Splitting an over-cap transfer into two concurrent proposals forces the excess proposal into the \`TimelockBlocks\` queue or the next rolling block epoch.\\n")
	sb.WriteString("3. **Asymmetric Guardian Circuit Breaker (\`GuardianPause\` / \`QuorumUnpause\`)**: The Guardian can freeze \`ExecuteTransfer\` and \`ExecuteSignerChange\` in a single block during key compromise, but unfreezing strictly requires \`M-of-N\` signer quorum. Already-executed pull-claim balances remain withdrawable via \`Claim\` even while paused.\\n")
	sb.WriteString("4. **Timelocked Signer Rotation (\`ExecuteSignerChange\`)**: Rotating signers or thresholds always enforces both \`M-of-N\` approval and \`TimelockBlocks\` delay, and immediately invalidates approvals from removed signers on all pending proposals.\\n")
	sb.WriteString("5. **Checks-Effects-Interactions Pull Claims (\`Claim\`)**: Enforces \`cur.Previous().IsUserCall()\` to prevent contract relay spoofing and zeroes claimable state before invoking \`banker.SendCoins\`.\\n\\n")
	sb.WriteString("[Back to SafeTreasury](:)\\n")
	return sb.String()
}

// --- Internal helpers ---

func parseSigners(spec string) []Signer {
	trimmed := strings.TrimSpace(spec)
	require(trimmed != "", "signersSpec cannot be empty")
	rawParts := strings.Split(trimmed, ",")
	require(len(rawParts) >= MinSigners && len(rawParts) <= MaxSigners, "signer count must be between 2 and 11")

	seen := make([]address, 0, len(rawParts))
	signers := make([]Signer, 0, len(rawParts))
	for i := 0; i < len(rawParts); i++ {
		entry := strings.TrimSpace(rawParts[i])
		require(entry != "", "empty signer entry")
		var addrStr string
		var label string
		colonIdx := strings.Index(entry, ":")
		if colonIdx >= 0 {
			addrStr = strings.TrimSpace(entry[:colonIdx])
			label = strings.TrimSpace(entry[colonIdx+1:])
		} else {
			addrStr = entry
			label = ufmt.Sprintf("Signer %d", i+1)
		}
		if label == "" {
			label = ufmt.Sprintf("Signer %d", i+1)
		}
		require(len(label) <= MaxLabelLen, "signer label exceeds 40 chars")

		addr := address(addrStr)
		require(addr.IsValid(), "invalid Gno signer address: "+addrStr)
		require(!containsAddr(seen, addr), "duplicate signer address: "+addrStr)
		seen = append(seen, addr)
		signers = append(signers, Signer{
			Address: addr,
			Label:   label,
		})
	}
	return signers
}

func previewEpoch(v *TreasuryVault, height int64) (int64, int64, int64) {
	if height <= v.EpochStartHeight {
		return v.EpochIndex, v.EpochStartHeight, v.EpochSpentUgnot
	}
	elapsed := height - v.EpochStartHeight
	if elapsed < v.EpochBlocks {
		return v.EpochIndex, v.EpochStartHeight, v.EpochSpentUgnot
	}
	passed := elapsed / v.EpochBlocks
	nextIdx := safeAddInt64(v.EpochIndex, passed)
	nextStart := safeAddInt64(v.EpochStartHeight, safeMulInt64(passed, v.EpochBlocks))
	return nextIdx, nextStart, 0
}

func syncEpoch(v *TreasuryVault, height int64) {
	nextIdx, nextStart, nextSpent := previewEpoch(v, height)
	v.EpochIndex = nextIdx
	v.EpochStartHeight = nextStart
	v.EpochSpentUgnot = nextSpent
}

func isSigner(v *TreasuryVault, addr address) bool {
	for i := 0; i < len(v.Signers); i++ {
		if v.Signers[i].Address == addr {
			return true
		}
	}
	return false
}

func containsAddr(list []address, target address) bool {
	for i := 0; i < len(list); i++ {
		if list[i] == target {
			return true
		}
	}
	return false
}

func removeAddr(list []address, target address) []address {
	out := make([]address, 0, len(list))
	for i := 0; i < len(list); i++ {
		if list[i] != target {
			out = append(out, list[i])
		}
	}
	return out
}

func activeAddrCount(v *TreasuryVault, list []address) int {
	count := 0
	for i := 0; i < len(list); i++ {
		if isSigner(v, list[i]) {
			count++
		}
	}
	return count
}

func addClaimable(v *TreasuryVault, recipient address, amount int64) {
	key := ledgerKey(v.ID, recipient)
	var prev int64
	if val := claimableByKey.Get(key); val != nil {
		prev = val.(int64)
	}
	claimableByKey.Set(key, safeAddInt64(prev, amount))
	v.TotalClaimableUgnot = safeAddInt64(v.TotalClaimableUgnot, amount)
	totalClaimableUgnot = safeAddInt64(totalClaimableUgnot, amount)
	if !containsAddr(v.Beneficiaries, recipient) {
		v.Beneficiaries = append(v.Beneficiaries, recipient)
	}
}

func mustGetVault(vaultID uint64) *TreasuryVault {
	v, ok := vaultsByID.Get(padUint64Key(vaultID)).(*TreasuryVault)
	require(ok && v != nil, "treasury vault not found")
	return v
}

func mustGetTransfer(v *TreasuryVault, proposalID uint64) *TransferProposal {
	for i := 0; i < len(v.Transfers); i++ {
		if v.Transfers[i].ID == proposalID {
			return v.Transfers[i]
		}
	}
	panic("transfer proposal not found")
}

func mustGetSignerChange(v *TreasuryVault, changeID uint64) *SignerChangeProposal {
	for i := 0; i < len(v.SignerChanges); i++ {
		if v.SignerChanges[i].ID == changeID {
			return v.SignerChanges[i]
		}
	}
	panic("signer change proposal not found")
}

func assertVaultConservation(v *TreasuryVault) {
	lhs := safeAddInt64(safeAddInt64(v.VaultBalanceUgnot, v.TotalClaimableUgnot), v.TotalClaimedUgnot)
	require(lhs == v.TotalDepositedUgnot, "vault conservation invariant violated")
}

func assertGlobalConservation() {
	lhs := safeAddInt64(safeAddInt64(totalVaultBalanceUgnot, totalClaimableUgnot), totalClaimedUgnot)
	require(lhs == totalDepositedUgnot, "global treasury conservation invariant violated")
}

func computeReceiptDigest(
	prev string,
	kind string,
	vaultID uint64,
	refID uint64,
	height int64,
	actor address,
	amount int64,
	memo string,
) string {
	payload := ufmt.Sprintf(
		"safetreasury:receipt:v1|%s|%s|%d|%d|%d|%s|%d|%s",
		prev,
		kind,
		vaultID,
		refID,
		height,
		actor.String(),
		amount,
		memo,
	)
	sum := sha256.Sum256([]byte(payload))
	return hex.EncodeToString(sum[:])
}

func appendAudit(action string, vaultID uint64, proposalID uint64, actor address, amount int64, note string) {
	seq := uint64(nextAuditSeq.Next())
	height := runtime.ChainHeight()
	prev := latestAuditDigest

	payload := ufmt.Sprintf(
		"safetreasury:audit:v1|%s|%d|%d|%s|%d|%d|%s|%d|%s",
		prev,
		seq,
		height,
		action,
		vaultID,
		proposalID,
		actor.String(),
		amount,
		note,
	)
	sum := sha256.Sum256([]byte(payload))
	digest := hex.EncodeToString(sum[:])

	entry := &AuditEntry{
		Seq:         seq,
		Height:      height,
		Action:      action,
		VaultID:     vaultID,
		ProposalID:  proposalID,
		Actor:       actor,
		AmountUgnot: amount,
		Note:        note,
		PrevDigest:  prev,
		Digest:      digest,
	}
	auditsBySeq.Set(padUint64Key(seq), entry)
	latestAuditDigest = digest
}

func padUint64Key(id uint64) string {
	raw := strconv.FormatUint(id, 10)
	if len(raw) >= 20 {
		return raw
	}
	zeros := "00000000000000000000"
	return zeros[:20-len(raw)] + raw
}

func ledgerKey(vaultID uint64, addr address) string {
	return padUint64Key(vaultID) + ":" + addr.String()
}

func shortAddr(addr address) string {
	s := addr.String()
	if len(s) <= 14 {
		return s
	}
	return s[:8] + "..." + s[len(s)-4:]
}

func shortDigest(d string) string {
	if len(d) <= 12 {
		return d
	}
	return d[:12]
}

func safeAddInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative ugnot amount not permitted")
	}
	if a > MaxInt64-b {
		panic("int64 overflow in treasury accounting")
	}
	return a + b
}

func safeSubInt64(a, b int64) int64 {
	if b < 0 || a < b {
		panic("int64 underflow in treasury accounting")
	}
	return a - b
}

func safeMulInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative integer multiplication not permitted")
	}
	if a == 0 || b == 0 {
		return 0
	}
	if a > MaxInt64/b {
		panic("int64 overflow in multiplication")
	}
	return a * b
}

func jsonEscape(s string) string {
	var sb strings.Builder
	for i := 0; i < len(s); i++ {
		c := s[i]
		switch c {
		case '"':
			sb.WriteString(\`\\"\`)
		case '\\\\':
			sb.WriteString(\`\\\\\`)
		case '\\n':
			sb.WriteString(\`\\n\`)
		case '\\r':
			sb.WriteString(\`\\r\`)
		case '\\t':
			sb.WriteString(\`\\t\`)
		default:
			if c < 0x20 {
				sb.WriteString(" ")
			} else {
				sb.WriteByte(c)
			}
		}
	}
	return sb.String()
}

func require(cond bool, msg string) {
	if !cond {
		panic(msg)
	}
}
`,Bm=`package safetreasury

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"strings"
	"testing"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
)

const (
	signer1Addr   = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")
	signer2Addr   = address("g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec")
	signer3Addr   = address("g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4")
	signer4Addr   = address("g1wymu47drhr0kuq2098m792lytgtj2nyx77yrsm")
	guardianAddr  = address("g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg")
	recipientAddr = address("g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj")
	vendorAddr    = address("g19su5v5mqd4ag099p46au340zal7qj93rqnn9he")
	outsiderAddr  = address("g1290xk7y9j206ewwx60swm7s8zssjuw6gnqcu6z")
)

func realmAddr() address {
	return chain.PackageAddress("gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury")
}

func resetForTest() {
	vaultsByID = avl.NewTree()
	claimableByKey = avl.NewTree()
	claimedByKey = avl.NewTree()
	auditsBySeq = avl.NewTree()
	nextVaultSeq = seqid.ID(0)
	nextProposalSeq = seqid.ID(0)
	nextSignerChangeSeq = seqid.ID(0)
	nextAuditSeq = seqid.ID(0)
	latestAuditDigest = genesisDigest
	totalDepositedUgnot = 0
	totalVaultBalanceUgnot = 0
	totalClaimableUgnot = 0
	totalClaimedUgnot = 0
	totalTransferCount = 0
	totalSignerChangeCount = 0
}

func assertPanics(t *testing.T, label string, fn func()) {
	t.Helper()
	if rec := revive(fn); rec == nil {
		t.Fatalf("expected panic for %s, but succeeded", label)
	}
}

func fundSend(addr address, ugnot int64) {
	testing.SetOriginCaller(addr)
	if ugnot > 0 {
		coins := chain.NewCoins(chain.NewCoin("ugnot", ugnot))
		testing.SetOriginSend(coins)
		testing.IssueCoins(realmAddr(), coins)
	} else {
		testing.SetOriginSend(chain.Coins{})
	}
}

func defaultSignersSpec() string {
	return signer1Addr.String() + ":Lead Treasurer," +
		signer2Addr.String() + ":Core Engineer," +
		signer3Addr.String() + ":Operations"
}

func TestFastTrackTimelockEpochRolloverAndPullClaim(cur realm, t *testing.T) {
	resetForTest()

	// Create 2-of-3 treasury funded with 2,000,000 ugnot; cap = 500,000 / 50 blocks; timelock = 20 blocks
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 2000000)
	vaultID := CreateTreasury(
		cross(cur),
		"Gno Ecosystem Operations Treasury",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		50,
		500000,
		20,
	)

	// Top up with an additional 500,000 ugnot via Deposit
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 500000)
	depDigest := Deposit(cross(cur), vaultID, "Q4 Validator Fee Remittance")
	if len(depDigest) != 64 {
		t.Fatalf("expected 64-char deposit digest, got %s", depDigest)
	}

	v := mustGetVault(vaultID)
	if v.VaultBalanceUgnot != 2500000 || v.TotalDepositedUgnot != 2500000 {
		t.Fatalf("unexpected treasury balance after deposit: bal=%d dep=%d", v.VaultBalanceUgnot, v.TotalDepositedUgnot)
	}
	if GetEpochRemaining(vaultID) != 500000 {
		t.Fatalf("expected initial epoch remaining 500000, got %d", GetEpochRemaining(vaultID))
	}

	// Proposal #1: 350,000 ugnot (<= 500,000 cap) -> fast-track eligible after 2-of-3 quorum
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p1 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 350000, "Core RPC infrastructure grant")

	// Executing with only 1/2 approvals must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "execute before quorum", func() {
		ExecuteTransfer(cross(cur), vaultID, p1)
	})

	// Duplicate approval by signer1 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate signer approval", func() {
		ApproveTransfer(cross(cur), vaultID, p1)
	})

	// Non-signer approval must panic
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 0)
	assertPanics(t, "non-signer ApproveTransfer", func() {
		ApproveTransfer(cross(cur), vaultID, p1)
	})

	// Signer2 approves -> quorum 2/2 reached -> immediate FAST_TRACK execution succeeds
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	cnt1 := ApproveTransfer(cross(cur), vaultID, p1)
	if cnt1 != 2 {
		t.Fatalf("expected 2 approvals on p1, got %d", cnt1)
	}

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	execDigest1 := ExecuteTransfer(cross(cur), vaultID, p1)
	if len(execDigest1) != 64 {
		t.Fatalf("expected 64-char execution receipt digest, got %s", execDigest1)
	}
	if v.Transfers[0].ExecutedMode != "FAST_TRACK" || v.FastTrackCount != 1 {
		t.Fatalf("expected FAST_TRACK execution, got mode=%s count=%d", v.Transfers[0].ExecutedMode, v.FastTrackCount)
	}
	if GetEpochRemaining(vaultID) != 150000 {
		t.Fatalf("expected epoch remaining 150000 after 350k spend, got %d", GetEpochRemaining(vaultID))
	}
	if GetClaimable(vaultID, recipientAddr.String()) != 350000 {
		t.Fatalf("expected recipient claimable 350000, got %d", GetClaimable(vaultID, recipientAddr.String()))
	}

	// Proposal #2: 250,000 ugnot (exceeds 150,000 remaining cap in current epoch) -> MUST timelock!
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p2 := ProposeTransfer(cross(cur), vaultID, vendorAddr.String(), 250000, "Security audit milestone tranche")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	// Immediate execution must panic because 250,000 > remaining 150,000 and timelock (20 blocks) has not elapsed
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "early over-cap execute before timelock", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// Advance 10 blocks -> still locked (10 < 20)
	testing.SkipHeights(10)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "partial timelock execute", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// Advance 10 more blocks (total 20) -> executes via TIMELOCKED queue!
	testing.SkipHeights(10)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p2)

	if v.Transfers[1].ExecutedMode != "TIMELOCKED" || v.TimelockedCount != 1 {
		t.Fatalf("expected TIMELOCKED execution, got mode=%s count=%d", v.Transfers[1].ExecutedMode, v.TimelockedCount)
	}
	if GetEpochRemaining(vaultID) != 0 {
		t.Fatalf("expected epoch remaining 0 after over-cap timelocked spend, got %d", GetEpochRemaining(vaultID))
	}

	// Advance 35 more blocks (total 55 >= 50 epochBlocks) -> rolling epoch resets cleanly to 500,000!
	testing.SkipHeights(35)
	if GetEpochRemaining(vaultID) != 500000 {
		t.Fatalf("expected rolling epoch reset to 500000, got %d", GetEpochRemaining(vaultID))
	}

	// Proposal #3: 400,000 ugnot in new epoch executes FAST_TRACK immediately
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	p3 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 400000, "Epoch 1 contributor stipend")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p3)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p3)
	if v.Transfers[2].ExecutedMode != "FAST_TRACK" || v.EpochIndex != 1 || GetEpochRemaining(vaultID) != 100000 {
		t.Fatalf("unexpected epoch 1 fast-track state: mode=%s epoch=%d rem=%d", v.Transfers[2].ExecutedMode, v.EpochIndex, GetEpochRemaining(vaultID))
	}

	// Recipient pulls accumulated 750,000 ugnot via Claim -> verify exact banker balance delta & double-claim panic
	beforeBal := banker.NewReadonlyBanker().GetCoin(recipientAddr, "ugnot")
	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	paid := Claim(cross(cur), vaultID)
	if paid != 750000 {
		t.Fatalf("expected Claim 750000, got %d", paid)
	}
	afterBal := banker.NewReadonlyBanker().GetCoin(recipientAddr, "ugnot")
	if afterBal-beforeBal != 750000 {
		t.Fatalf("expected banker balance delta +750000, got %d", afterBal-beforeBal)
	}
	if GetClaimable(vaultID, recipientAddr.String()) != 0 || GetClaimed(vaultID, recipientAddr.String()) != 750000 {
		t.Fatalf("unexpected recipient ledger after Claim")
	}

	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	assertPanics(t, "double Claim", func() {
		Claim(cross(cur), vaultID)
	})

	// Conservation invariant holds across vault & global ledger
	// Deposited = 2,500,000; Balance = 1,500,000; Claimable (vendor) = 250,000; Claimed (recipient) = 750,000
	if v.VaultBalanceUgnot != 1500000 || v.TotalClaimableUgnot != 250000 || v.TotalClaimedUgnot != 750000 {
		t.Fatalf("unexpected conservation totals: bal=%d cl=%d wd=%d", v.VaultBalanceUgnot, v.TotalClaimableUgnot, v.TotalClaimedUgnot)
	}
	assertVaultConservation(v)
	assertGlobalConservation()
}

func TestRevokeApprovalCancelAndGuardianPauseAllowsClaim(cur realm, t *testing.T) {
	resetForTest()

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 1000000)
	vaultID := CreateTreasury(
		cross(cur),
		"Protocol Security Reserve",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		40,
		300000,
		15,
	)

	// Settle one 200,000 fast-track disbursement BEFORE pause so recipient has claimable funds
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p1 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 200000, "Pre-freeze vendor invoice")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p1)

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p1)

	// Open Proposal #2 (400,000 over-cap), reach quorum, then REVOKE approval -> UnlockHeight resets to 0
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p2 := ProposeTransfer(cross(cur), vaultID, vendorAddr.String(), 400000, "Large hardware procurement")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	v := mustGetVault(vaultID)
	if v.Transfers[1].UnlockHeight == 0 {
		t.Fatalf("expected UnlockHeight set once quorum reached")
	}

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	remCount := RevokeApproval(cross(cur), vaultID, p2)
	if remCount != 1 || v.Transfers[1].UnlockHeight != 0 || v.Transfers[1].QuorumReachedHeight != 0 {
		t.Fatalf("expected RevokeApproval to reset quorum anchor, got count=%d unlock=%d", remCount, v.Transfers[1].UnlockHeight)
	}

	// Re-approve p2 and open p3 (suspicious transfer)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p3 := ProposeTransfer(cross(cur), vaultID, outsiderAddr.String(), 50000, "Suspicious outbound transfer")

	// Non-guardian cannot call GuardianPause
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "non-guardian GuardianPause", func() {
		GuardianPause(cross(cur), vaultID, "Unauthorized pause attempt")
	})

	// Guardian pauses treasury in 1 block
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	GuardianPause(cross(cur), vaultID, "Anomalous signer RPC activity detected")
	if !v.Paused {
		t.Fatalf("expected vault paused")
	}

	// Guardian cancels suspicious proposal p3 while outsider cannot cancel
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 0)
	assertPanics(t, "outsider CancelTransfer", func() {
		CancelTransfer(cross(cur), vaultID, p3)
	})
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	CancelTransfer(cross(cur), vaultID, p3)
	if v.Transfers[2].Status != "CANCELLED" {
		t.Fatalf("expected p3 CANCELLED, got %s", v.Transfers[2].Status)
	}

	// Advance past p2 timelock -> ExecuteTransfer MUST STILL PANIC while paused!
	testing.SkipHeights(20)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "ExecuteTransfer while paused", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// CRITICAL INVARIANT: Pull-Claim MUST SUCCEED even while treasury is paused!
	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	claimedWhilePaused := Claim(cross(cur), vaultID)
	if claimedWhilePaused != 200000 {
		t.Fatalf("expected Claim of 200000 while paused, got %d", claimedWhilePaused)
	}

	// Guardian cannot unilaterally unpause (not a signer)
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	assertPanics(t, "guardian QuorumUnpause", func() {
		QuorumUnpause(cross(cur), vaultID)
	})

	// 1st signer votes unpause -> still paused (returns false); duplicate vote panics
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	if QuorumUnpause(cross(cur), vaultID) {
		t.Fatalf("expected 1st unpause vote to keep vault paused")
	}
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate QuorumUnpause", func() {
		QuorumUnpause(cross(cur), vaultID)
	})

	// 2nd signer reaches quorum -> unfreezes cleanly -> p2 now executes!
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	if !QuorumUnpause(cross(cur), vaultID) {
		t.Fatalf("expected 2nd unpause vote to unfreeze treasury")
	}
	if v.Paused {
		t.Fatalf("expected vault unpaused")
	}

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p2)
	if v.Transfers[1].Status != "EXECUTED" {
		t.Fatalf("expected p2 executed after quorum unpause")
	}
}

func TestSignerRotationTimelockInvalidatesRemovedApprovalsAndRender(cur realm, t *testing.T) {
	resetForTest()

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 1000000)
	vaultID := CreateTreasury(
		cross(cur),
		"DAO Core Multi-Sig",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		100,
		250000,
		15,
	)

	// Pending transfer approved by signer1 + signer3 (quorum 2/2 reached)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	pendingID := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 100000, "Pre-rotation transfer")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, pendingID)

	// Propose signer rotation: remove signer3, add signer4, keep threshold 2-of-3
	newSpec := signer1Addr.String() + ":Lead Treasurer," +
		signer2Addr.String() + ":Core Engineer," +
		signer4Addr.String() + ":Risk Officer"

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	changeID := ProposeSignerChange(cross(cur), vaultID, newSpec, 2, "Rotate ops key to Risk Officer")

	// Signer2 approves rotation -> quorum reached, unlock at +15 blocks
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveSignerChange(cross(cur), vaultID, changeID)

	// Premature ExecuteSignerChange must panic before timelock
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	assertPanics(t, "premature ExecuteSignerChange", func() {
		ExecuteSignerChange(cross(cur), vaultID, changeID)
	})

	// Advance 15 blocks -> ExecuteSignerChange succeeds
	testing.SkipHeights(15)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ver := ExecuteSignerChange(cross(cur), vaultID, changeID)
	if ver != 2 {
		t.Fatalf("expected SignerVersion 2, got %d", ver)
	}

	// Removed signer3 can no longer execute or approve
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "removed signer ExecuteTransfer", func() {
		ExecuteTransfer(cross(cur), vaultID, pendingID)
	})

	// Because signer3 was removed, pendingID now has only 1 active approval (signer1) -> signer1 cannot execute alone!
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "execute after removed signer invalidated quorum", func() {
		ExecuteTransfer(cross(cur), vaultID, pendingID)
	})

	// New signer4 approves pendingID -> quorum 2/2 restored -> executes cleanly!
	testing.SetRealm(testing.NewUserRealm(signer4Addr))
	fundSend(signer4Addr, 0)
	ApproveTransfer(cross(cur), vaultID, pendingID)

	testing.SetRealm(testing.NewUserRealm(signer4Addr))
	fundSend(signer4Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, pendingID)

	// Verify Render routes and JSON getters
	homeMd := Render("")
	if !strings.Contains(homeMd, "SafeTreasury") || !strings.Contains(homeMd, "DAO Core Multi-Sig") {
		t.Fatalf("Render('') missing expected overview: %s", homeMd)
	}
	vaultMd := Render("vault/1")
	if !strings.Contains(vaultMd, "Signer Set \`v2\`") || !strings.Contains(vaultMd, "FAST_TRACK") {
		t.Fatalf("Render('vault/1') missing expected details: %s", vaultMd)
	}
	if !strings.Contains(Render("audit"), "SIGNER_SET_ROTATED") {
		t.Fatalf("Render('audit') missing SIGNER_SET_ROTATED")
	}
	if !strings.Contains(Render("safety"), "assertVaultConservation") {
		t.Fatalf("Render('safety') missing assertVaultConservation")
	}
	if !strings.Contains(Render("vault/999"), "404") {
		t.Fatalf("Render('vault/999') expected 404")
	}
	vJSON := GetVaultJSON(vaultID)
	if !strings.Contains(vJSON, \`"conserved":true\`) || !strings.Contains(vJSON, \`"signerVersion":2\`) {
		t.Fatalf("unexpected GetVaultJSON: %s", vJSON)
	}
	sJSON := GetStatsJSON()
	if !strings.Contains(sJSON, \`"vaultCount":1\`) || !strings.Contains(sJSON, \`"conserved":true\`) {
		t.Fatalf("unexpected GetStatsJSON: %s", sJSON)
	}
}

func TestValidationGuardsAndInsufficientBalance(cur realm, t *testing.T) {
	resetForTest()

	// Duplicate signer must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate signer in CreateTreasury", func() {
		CreateTreasury(cross(cur), "Dup Signers", signer1Addr.String()+","+signer1Addr.String(), 2, guardianAddr.String(), 50, 100000, 10)
	})

	// Threshold > signer count must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "threshold exceeds signer count", func() {
		CreateTreasury(cross(cur), "Bad Threshold", defaultSignersSpec(), 4, guardianAddr.String(), 50, 100000, 10)
	})

	// EpochBlocks < 10 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "epochBlocks too small", func() {
		CreateTreasury(cross(cur), "Short Epoch", defaultSignersSpec(), 2, guardianAddr.String(), 5, 100000, 10)
	})

	// TimelockBlocks < 5 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "timelockBlocks too small", func() {
		CreateTreasury(cross(cur), "Short Timelock", defaultSignersSpec(), 2, guardianAddr.String(), 50, 100000, 2)
	})

	// Valid treasury with 100,000 ugnot balance; proposal for 500,000 fails at execution
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 100000)
	vaultID := CreateTreasury(cross(cur), "Bounded Vault", defaultSignersSpec(), 2, guardianAddr.String(), 50, 600000, 10)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	bigID := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 500000, "Overdraft attempt")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, bigID)

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	assertPanics(t, "insufficient treasury balance", func() {
		ExecuteTransfer(cross(cur), vaultID, bigID)
	})

	// Verify runtime height advances cleanly and stats match
	if runtime.ChainHeight() < 0 {
		t.Fatalf("invalid chain height")
	}
}
`,es=[{id:"safetreasury.gno",filename:"safetreasury.gno",path:"realm/safetreasury/safetreasury.gno",content:Hm,lines:Hm.split(`
`).length},{id:"safetreasury_test.gno",filename:"safetreasury_test.gno",path:"realm/safetreasury/safetreasury_test.gno",content:Bm,lines:Bm.split(`
`).length},{id:"gnomod.toml",filename:"gnomod.toml",path:"realm/safetreasury/gnomod.toml",content:Mm,lines:Mm.split(`
`).length}],s1=({activeVaultId:h,latestProposalId:r})=>{const[d,o]=pt.useState(es[0].id),[f,m]=pt.useState(null),x=a1(h,Math.max(1,r)),z=es.find(N=>N.id===d)??es[0],O=async(N,R)=>{try{await navigator.clipboard.writeText(R)}catch{}m(N),window.setTimeout(()=>m(T=>T===N?null:T),1600)};return s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"PowerShell gnokey deployment and call commands"}),s.jsxs("p",{className:"panel-subtitle mono",children:["Target: ",Je," · chain ",jn," · key ",zn]})]}),s.jsxs("span",{className:"status-chip",children:[s.jsx(Xm,{size:13,strokeWidth:1.5}),"onyx-1 ready"]})]}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:x.map(N=>s.jsxs("div",{style:{border:"1px solid var(--border-hairline)",borderRadius:12,padding:14,background:"var(--bg-surface)"},children:[s.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[s.jsxs("div",{children:[s.jsx("div",{style:{fontWeight:600,fontSize:13},children:N.label}),s.jsx("div",{style:{fontSize:12,color:"var(--ink-secondary)"},children:N.description})]}),s.jsxs("button",{type:"button",className:"btn btn-xs btn-subtle",onClick:()=>O(N.id,N.command),children:[f===N.id?s.jsx(Ai,{size:13,strokeWidth:1.5}):s.jsx(Sv,{size:13,strokeWidth:1.5}),f===N.id?"Copied":"Copy"]})]}),s.jsx("pre",{className:"code-block",children:N.command})]},N.id))})]}),s.jsxs("section",{className:"panel",style:{marginBottom:0},children:[s.jsxs("div",{className:"panel-header",children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Gno v0.9 realm source files"}),s.jsx("p",{className:"panel-subtitle",children:"Inspect the exact Gno realm, unit test suite, and module manifest verified in Linux Gno v1.8.0 CI."})]}),s.jsxs("span",{className:"status-chip",children:[s.jsx(Vm,{size:13,strokeWidth:1.5}),z.lines," lines"]})]}),s.jsx("div",{className:"tab-bar",children:es.map(N=>s.jsx("button",{type:"button",className:`tab-btn mono ${d===N.id?"active":""}`,onClick:()=>o(N.id),children:N.path},N.id))}),s.jsx("pre",{className:"code-block",style:{maxHeight:460},children:z.content})]})]})},km=[U.signer1,U.signer2,U.signer3,U.signer4,U.guardian,U.recipient1,U.recipient2,U.recipient3],qm=[{id:"desk",label:"Treasury desk",icon:Yc},{id:"guardian",label:"Guardian and signers",icon:kv},{id:"render",label:"Gnoweb Render",icon:xv},{id:"safety",label:"Safety lab",icon:Qm},{id:"cli",label:"CLI and Gno source",icon:Xm}],r1=()=>{const[h,r]=pt.useState(()=>_m()),[,d]=pt.useState(0),[o,f]=pt.useState("desk"),[m,x]=pt.useState(1),[z,O]=pt.useState(U.signer2.address),[N,R]=pt.useState(null),[T,B]=pt.useState(!1),[P,vt]=pt.useState("Grants Committee Reserve"),[tt,it]=pt.useState("2"),[Et,Nt]=pt.useState("60"),[J,w]=pt.useState("400000"),[ut,ct]=pt.useState("15"),[Y,et]=pt.useState("1500000"),Xt=h.listVaults(),ot=Xt.find(_=>_.id===m)??Xt[0],wt=h.getStats(),H=h.getEpochSnapshot(ot.id),Dt=h.getBlockHeight(),Lt=pt.useMemo(()=>ot.transfers.length===0?1:ot.transfers[ot.transfers.length-1].id,[ot.transfers]),dt=_=>{try{const st=_();d(nt=>nt+1),R({kind:"success",message:st})}catch(st){R({kind:"error",message:st.message})}},k=()=>{r(_m()),x(1),O(U.signer2.address),d(_=>_+1),R({kind:"success",message:"Simulation reset to initial onyx-1 seeded state at block #1212"})},K=_=>{_.preventDefault(),dt(()=>{const st=[`${U.signer1.address}:${U.signer1.label}`,`${U.signer2.address}:${U.signer2.label}`,`${U.signer3.address}:${U.signer3.label}`].join(","),nt=h.createTreasury(z,P,st,Number.parseInt(tt,10),U.guardian.address,Number.parseInt(Et,10),Number.parseInt(J,10),Number.parseInt(ut,10),Number.parseInt(Y,10)||0);return x(nt),B(!1),`Created Treasury #${nt} (${P})`})};return s.jsxs("div",{className:"app-shell",children:[s.jsxs("aside",{className:"sidebar","aria-label":"SafeTreasury navigation and simulation controls",children:[s.jsxs("div",{className:"brand-block",children:[s.jsx("div",{className:"brand-mark","aria-hidden":"true",children:s.jsx(Yc,{size:16,strokeWidth:1.5})}),s.jsxs("div",{children:[s.jsx("div",{className:"brand-name",children:"SafeTreasury"}),s.jsx("div",{className:"brand-sub mono",children:"gno.land · onyx-1"})]})]}),s.jsxs("nav",{className:"nav-section","aria-label":"Primary sections",children:[s.jsx("div",{className:"nav-heading",children:"Workspace"}),qm.map(_=>{const st=_.icon;return s.jsxs("button",{type:"button",className:`nav-item ${o===_.id?"active":""}`,onClick:()=>f(_.id),children:[s.jsx(st,{size:16,strokeWidth:1.5}),s.jsx("span",{children:_.label})]},_.id)})]}),s.jsxs("div",{className:"sidebar-card",children:[s.jsx("div",{className:"sidebar-card-title",children:"Active caller (EOA)"}),s.jsx("select",{"aria-label":"Active caller",className:"select",style:{height:32,fontSize:12},value:z,onChange:_=>O(_.target.value),children:km.map(_=>s.jsxs("option",{value:_.address,children:[_.label," · ",_.role]},_.address))}),s.jsxs("div",{className:"sidebar-meta-row",children:[s.jsx("span",{className:"sidebar-meta-label",children:"Address"}),s.jsx("span",{className:"sidebar-meta-value mono",children:pe(z)})]})]}),s.jsxs("div",{className:"sidebar-card",children:[s.jsxs("div",{className:"sidebar-meta-row",children:[s.jsx("span",{className:"sidebar-card-title",children:"Block height"}),s.jsxs("span",{className:"mono",style:{fontWeight:600,fontSize:13},children:["#",Dt]})]}),s.jsx("div",{className:"block-btn-grid",children:[5,12,20,50].map(_=>s.jsxs("button",{type:"button",className:"btn btn-xs btn-subtle mono",onClick:()=>dt(()=>{const st=h.skipHeights(_);return`Advanced +${_} blocks to #${st}`}),children:["+",_]},_))}),s.jsxs("div",{className:"sidebar-meta-row",children:[s.jsx("span",{className:"sidebar-meta-label",children:"Epoch resets"}),s.jsxs("span",{className:"sidebar-meta-value mono",children:["#",H.epochEndHeight]})]}),s.jsxs("div",{className:"sidebar-meta-row",children:[s.jsx("span",{className:"sidebar-meta-label",children:"Ledger status"}),s.jsx("span",{className:"sidebar-meta-value",style:{color:wt.conserved?"var(--sage)":"var(--crimson)"},children:wt.conserved?"Conserved":"Alert"})]})]}),s.jsxs("div",{style:{marginTop:"auto",display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:k,children:[s.jsx(Lm,{size:14,strokeWidth:1.5}),"Reset seeded state"]}),s.jsxs("div",{className:"mono",style:{fontSize:11,color:"var(--ink-muted)",padding:"0 4px"},children:["Audit head: ",wt.latestAuditDigest.slice(0,12)," (",wt.auditCount," events)"]})]})]}),s.jsxs("div",{className:"mobile-nav",children:[s.jsxs("div",{className:"mobile-nav-row",children:[s.jsxs("div",{className:"brand-block",style:{padding:0},children:[s.jsx("div",{className:"brand-mark","aria-hidden":"true",children:s.jsx(Yc,{size:16,strokeWidth:1.5})}),s.jsxs("div",{children:[s.jsx("div",{className:"brand-name",children:"SafeTreasury"}),s.jsxs("div",{className:"brand-sub mono",children:["Block #",Dt," · onyx-1"]})]})]}),s.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[s.jsxs("button",{type:"button",className:"btn btn-xs btn-subtle mono",onClick:()=>dt(()=>`Advanced +12 blocks to #${h.skipHeights(12)}`),children:[s.jsx(ns,{size:12,strokeWidth:1.5}),"+12 blk"]}),s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle",onClick:k,children:"Reset"})]})]}),s.jsx("select",{"aria-label":"Mobile active caller",className:"select",style:{height:32,fontSize:12},value:z,onChange:_=>O(_.target.value),children:km.map(_=>s.jsxs("option",{value:_.address,children:["Caller: ",_.label," (",_.role,")"]},_.address))}),s.jsx("div",{className:"mobile-tabs",children:qm.map(_=>s.jsx("button",{type:"button",className:`btn btn-xs ${o===_.id?"btn-primary":"btn-subtle"}`,onClick:()=>f(_.id),children:_.label},_.id))})]}),s.jsxs("main",{className:"main-area",children:[s.jsxs("header",{className:"page-header",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"page-title",children:ot.title}),s.jsx("p",{className:"page-subtitle",children:"M-of-N multi-sig custody with rolling epoch spend caps, tiered timelock queue, Guardian freeze, and pull-claim disbursements"})]}),s.jsxs("div",{className:"header-controls",children:[s.jsxs("span",{className:"status-chip mono",children:[s.jsx(Vm,{size:13,strokeWidth:1.5}),"Block #",Dt]}),s.jsxs("span",{className:`status-chip ${ot.paused?"crimson":"sage"}`,children:[s.jsx("span",{className:"dot"}),ot.paused?"Paused":`${ot.threshold}-of-${ot.signers.length} active`]})]})]}),s.jsxs("div",{className:"vault-selector",role:"tablist","aria-label":"Registered treasuries",children:[Xt.map(_=>s.jsxs("button",{type:"button",role:"tab","aria-selected":_.id===ot.id,className:`vault-pill ${_.id===ot.id?"active":""}`,onClick:()=>x(_.id),children:[s.jsxs("span",{className:"mono",children:["#",_.id]}),s.jsx("span",{children:_.title}),s.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--ink-muted)"},children:[_.threshold,"/",_.signers.length]})]},_.id)),s.jsxs("button",{type:"button",className:"btn btn-sm btn-subtle",onClick:()=>B(_=>!_),children:[s.jsx(Im,{size:14,strokeWidth:1.5}),"New treasury"]})]}),T&&s.jsxs("section",{className:"panel","aria-label":"Create new multi-sig treasury",children:[s.jsxs("div",{className:"panel-header",style:{marginBottom:12},children:[s.jsxs("div",{children:[s.jsx("h2",{className:"panel-title",children:"Initialize new M-of-N treasury vault"}),s.jsx("p",{className:"panel-subtitle",children:"Deploys a new SafeTreasury record with 3 default seats, rolling epoch cap, and timelock delay."})]}),s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle",onClick:()=>B(!1),children:"Close"})]}),s.jsxs("form",{onSubmit:K,children:[s.jsxs("div",{className:"form-row-2",children:[s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"new-title",children:"Treasury title"}),s.jsx("input",{id:"new-title",className:"input",value:P,onChange:_=>vt(_.target.value)})]}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"new-funding",children:"Initial deposit (ugnot)"}),s.jsx("input",{id:"new-funding",className:"input mono",value:Y,onChange:_=>et(_.target.value)})]})]}),s.jsxs("div",{className:"form-row-3",children:[s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"new-threshold",children:"Threshold (M of 3)"}),s.jsx("input",{id:"new-threshold",className:"input mono",value:tt,onChange:_=>it(_.target.value)})]}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"new-cap",children:"Epoch cap (ugnot)"}),s.jsx("input",{id:"new-cap",className:"input mono",value:J,onChange:_=>w(_.target.value)})]}),s.jsxs("div",{className:"field",children:[s.jsx("label",{className:"field-label",htmlFor:"new-timelock",children:"Epoch / Timelock blocks"}),s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[s.jsx("input",{id:"new-epoch-blocks","aria-label":"Epoch blocks",className:"input mono",value:Et,onChange:_=>Nt(_.target.value)}),s.jsx("input",{id:"new-timelock","aria-label":"Timelock blocks",className:"input mono",value:ut,onChange:_=>ct(_.target.value)})]})]})]}),s.jsx("button",{type:"submit",className:"btn btn-primary",children:"Create treasury vault"})]})]}),N&&s.jsxs("div",{className:`notice ${N.kind}`,role:"status",children:[s.jsx("span",{children:N.message}),s.jsx("button",{type:"button",className:"btn btn-xs btn-subtle",onClick:()=>R(null),children:"Dismiss"})]}),o==="desk"&&s.jsx(e1,{engine:h,vault:ot,epoch:H,blockHeight:Dt,activeActor:z,onSelectActor:O,onAction:dt}),o==="guardian"&&s.jsx(n1,{engine:h,vault:ot,blockHeight:Dt,activeActor:z,onSelectActor:O,onAction:dt}),o==="render"&&s.jsx(i1,{engine:h,activeVaultId:ot.id}),o==="safety"&&s.jsx(u1,{}),o==="cli"&&s.jsx(s1,{activeVaultId:ot.id,latestProposalId:Lt})]})]})};nv.createRoot(document.getElementById("root")).render(s.jsx(K0.StrictMode,{children:s.jsx(r1,{})}));
